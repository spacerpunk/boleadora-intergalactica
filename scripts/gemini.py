"""Shared helpers for the Gemini image scripts ("Nano Banana").

Needs GEMINI_API_KEY as an environment variable, or a line GEMINI_API_KEY=...
in .env.local (git ignores it). Also needs ffmpeg for resizing.
"""
from pathlib import Path
import base64
import json
import os
import subprocess
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
API = 'https://generativelanguage.googleapis.com/v1beta'
DEFAULT_MODEL = 'gemini-3.1-flash-image'  # Nano Banana 2


def api_key():
    if key := os.environ.get('GEMINI_API_KEY'):
        return key
    env = ROOT / '.env.local'
    if env.exists():
        for line in env.read_text(encoding='utf-8').splitlines():
            name, _, value = line.partition('=')
            if name.strip() == 'GEMINI_API_KEY':
                return value.strip().strip('"\'')
    raise SystemExit('Missing GEMINI_API_KEY (environment or .env.local)')


def call(path, body=None):
    request = urllib.request.Request(
        f'{API}/{path}',
        data=json.dumps(body).encode() if body else None,
        headers={'x-goog-api-key': api_key(), 'Content-Type': 'application/json'},
    )
    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        raise SystemExit(f'Gemini API {error.code}: {error.read().decode()[:800]}')


def list_image_models():
    for m in call('models?pageSize=1000')['models']:
        if 'image' in m['name']:
            print(m['name'].removeprefix('models/'), '-', m.get('displayName', ''))


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)


def jpeg_part(path, tmp, vf='scale=768:-2'):
    """An image as an inline JPEG request part, resized with an ffmpeg filter."""
    small = Path(tmp) / f'{Path(path).stem}.jpg'
    ffmpeg('-i', str(path), '-vf', vf, '-q:v', '3', str(small))
    data = base64.b64encode(small.read_bytes()).decode()
    return {'inline_data': {'mime_type': 'image/jpeg', 'data': data}}


def generate_image(parts, aspect, size='2K', model=DEFAULT_MODEL):
    """Send text and image parts; return the first generated image's bytes."""
    result = call(f'models/{model}:generateContent', {
        'contents': [{'parts': parts}],
        'generationConfig': {
            'responseModalities': ['IMAGE'],
            'imageConfig': {'aspectRatio': aspect, 'imageSize': size},
        },
    })
    images = [p['inlineData'] for c in result.get('candidates', [])
              for p in c.get('content', {}).get('parts', []) if 'inlineData' in p]
    if not images:
        raise SystemExit(f'No image returned: {json.dumps(result)[:800]}')
    return base64.b64decode(images[0]['data'])
