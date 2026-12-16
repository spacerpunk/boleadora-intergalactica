"""Generate the team's AI alter egos (shown on hover in /nosotros) with Gemini
("Nano Banana 2"), editing each real portrait as little as possible.

    python scripts/generate-alter-egos.py                    # both styles, everyone
    python scripts/generate-alter-egos.py --style doodles --only ceci
    python scripts/generate-alter-egos.py --apply doodles    # publish one style

Each portrait is first cropped like its team card (3:4, same focus and zoom)
so the alter ego lines up when the card cross-fades. Candidates land in
tmp/alter-egos/<style>/<id>.png (git ignores tmp/); --apply converts a style
into public/imgs/alter-egos/<id>.webp. Needs ffmpeg and GEMINI_API_KEY (see
scripts/gemini.py).
"""
from pathlib import Path
import argparse
import json
import subprocess
import tempfile

from gemini import DEFAULT_MODEL, ROOT, ffmpeg, generate_image, jpeg_part

OUT = ROOT / 'tmp' / 'alter-egos'

# Card crop: object-position (x, y as 0-1) and zoom, as in studio.css.
TEAM = {
    'benja': {
        'portrait': 'public/imgs/benja-portrait.png', 'focus': (0.5, 0.4), 'zoom': 1,
        'job': 'a designer, illustrator and front-end developer',
        'motifs': 'a vector pen-tool curve with square anchor points, a mouse '
                  'cursor arrow, a </> code bracket symbol, a small colour swatch',
    },
    'nico': {
        'portrait': 'public/imgs/nico-portrait.jpg', 'focus': (0.5, 0.5), 'zoom': 1,
        'job': 'a creative technologist: sound engineer, music producer and 3D/VFX artist',
        'motifs': 'an audio waveform, a tiny synth keyboard, a 3D wireframe cube, '
                  'a couple of music notes',
    },
    'palo': {
        'portrait': 'public/imgs/palo-portrait.jpg', 'focus': (0.5, 0.35), 'zoom': 1.23,
        'job': 'a post-production and motion graphics designer',
        'motifs': 'a film-strip frame, a bouncy motion path with keyframe diamonds, '
                  'a 3D wireframe sphere, a play button',
    },
    'ceci': {
        'portrait': 'public/imgs/ceci-portrait.jpg', 'focus': (0.5, 0.5), 'zoom': 1,
        'job': 'a sound editor who does post-production sound and foley',
        'motifs': 'over-ear headphones drawn on her head where her hands are, an '
                  'audio waveform, a boom microphone, a pair of little footprints (foley)',
    },
    'matias': {
        'portrait': 'public/imgs/matias-portrait.jpg', 'focus': (0.5, 0.5), 'zoom': 1,
        'job': 'a video editor and motion grapher who also automates work with AI',
        'motifs': 'an editing timeline with clip blocks, keyframe diamonds, a REC dot '
                  'with viewfinder corner marks, a small sparkle for AI',
    },
    'nadina': {
        'portrait': 'public/imgs/nadina-portrait.jpg', 'focus': (0.5, 0.5), 'zoom': 1,
        'job': 'a video editor and motion grapher who edits ads and UGC',
        'motifs': 'a phone with a vertical video and a play button, a motion path with '
                  'keyframe diamonds, a pair of scissors, a film-strip frame',
    },
}

KEEP = """This is a photo of a real person, {job}. Edit it into a modern, Gen Z
social-media portrait while changing the photo as little as possible. Keep the
person exactly as they are: same face and identity, expression, hair, glasses,
pose, hands, clothes, framing and background. Do not redraw, beautify, slim,
age or restyle the person, and do not move the camera."""

STYLES = {
    'doodles': KEEP + """

Give it a direct on-camera flash snapshot look: bright flash highlights, a crisp
shadow, subtle film grain, punchy but natural colour. Then add hand-drawn
doodles in thick white marker, like scribbles on a printed photo, loosely placed
around the person and never over the face: {motifs}. One or two doodles may be
celeste blue (#74ACDF) or sun yellow (#F2B01E). Keep it sparse and playful: four
or five small doodles. No words, no letters, no logos, no watermark.""",
    'stickers': KEEP + """

Keep the photo's colour natural with only a light, clean grade. Add three or
four glossy die-cut stickers with thick white borders and a soft shadow, stuck
around the edges of the photo and never covering the face: {motifs}. The
stickers are flat Y2K-style illustrations in celeste blue (#74ACDF), sun yellow
(#F2B01E), white and dark navy. No words, no letters, no logos, no watermark.""",
}


def card_crop(path, focus, zoom):
    """ffmpeg crop filter reproducing the card: 3:4 cover at `focus`, then zoom."""
    probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                            'stream=width,height', '-of', 'json', str(path)],
                           capture_output=True, text=True, check=True)
    stream = json.loads(probe.stdout)['streams'][0]
    w, h = stream['width'], stream['height']
    cw, ch = (h * 3 / 4, h) if w / h > 3 / 4 else (w, w * 4 / 3)
    x, y = (w - cw) * focus[0], (h - ch) * focus[1]
    zw, zh = cw / zoom, ch / zoom
    x, y = x + (cw - zw) / 2, y + (ch - zh) / 2
    return f'crop={int(zw)}:{int(zh)}:{int(x)}:{int(y)}'


def generate(member, style, model, size):
    info = TEAM[member]
    out = OUT / style / f'{member}.png'
    out.parent.mkdir(parents=True, exist_ok=True)
    source = ROOT / info['portrait']
    with tempfile.TemporaryDirectory() as tmp:
        crop = card_crop(source, info['focus'], info['zoom'])
        # Keep the card-cropped original too, for side-by-side review.
        ffmpeg('-i', str(source), '-vf', f'{crop},scale=-2:1200', str(OUT / f'{member}-original.png'))
        prompt = STYLES[style].format(job=info['job'], motifs=info['motifs'])
        image = jpeg_part(source, tmp, f'{crop},scale=-2:1024')
        raw = Path(tmp) / 'raw'
        raw.write_bytes(generate_image([{'text': prompt}, image], '3:4', size, model))
        ffmpeg('-i', str(raw), '-vf', 'scale=900:1200:flags=lanczos', str(out))
    print(f'  {style}/{member}: {out.relative_to(ROOT)}')


def apply(style):
    target = ROOT / 'public' / 'imgs' / 'alter-egos'
    for member in TEAM:
        src = OUT / style / f'{member}.png'
        if not src.exists():
            raise SystemExit(f'Missing {src.relative_to(ROOT)}: generate it first')
        dst = target / f'{member}.webp'
        ffmpeg('-i', str(src), '-vf', 'scale=720:960:flags=lanczos', '-c:v', 'libwebp',
               '-quality', '82', str(dst))
        print(f'  {dst.relative_to(ROOT)}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--style', choices=[*STYLES, 'both'], default='both')
    parser.add_argument('--only', choices=list(TEAM), nargs='*')
    parser.add_argument('--model', default=DEFAULT_MODEL)
    parser.add_argument('--size', default='2K', help='1K, 2K or 4K')
    parser.add_argument('--apply', choices=list(STYLES), help='publish a generated style')
    args = parser.parse_args()
    if args.apply:
        apply(args.apply)
    else:
        styles = list(STYLES) if args.style == 'both' else [args.style]
        for member in args.only or TEAM:
            for style in styles:
                generate(member, style, args.model, args.size)
