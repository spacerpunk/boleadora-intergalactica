"""Generate missing turntable angles of a digital clone with Gemini image
generation ("Nano Banana"). Requires ffmpeg and GEMINI_API_KEY (environment
variable, or a line GEMINI_API_KEY=... in .env.local, which git ignores);
the API helpers live in scripts/gemini.py.

    python scripts/generate-angles.py --list                 # image models
    python scripts/generate-angles.py Ruidito 210 240 300 330
    python scripts/generate-angles.py Ruidito 150 --force    # redo one

New frames land next to the originals as assets/DigitalClones/<Name>/<deg>.png.
Then run scripts/build-clone.py <Name> and add the angles in src/data/clone.js.
"""
from pathlib import Path
import argparse
import tempfile

from gemini import DEFAULT_MODEL, ROOT, ffmpeg, generate_image, jpeg_part, list_image_models

PROMPT = """These are studio turntable photographs of one product, each labelled
with its rotation angle. The product sits on a turntable and rotates around
its vertical axis; the camera, lights and background never move.

Generate the photograph at {deg} degrees. It lies between the {before} and
{after} degree references, so the faces visible at those angles tell you which
panels of the bag face the camera now.

Keep everything else identical to the references: the same bag, shape, folds,
colours, label design and printed text, the same soft studio lighting, pure
white seamless background, camera height, lens, framing, scale and position of
the product in the frame. The bag stands directly on the white floor exactly as
in the references: no visible turntable, platform, plinth or base, and the
bag is the same height in the frame. Only the rotation changes. Photorealistic
packshot, no added objects, no text overlays, no watermark."""


def generate(name, deg, model, size, force):
    folder = ROOT / 'assets' / 'DigitalClones' / name
    out = folder / f'{deg}.png'
    if out.exists() and not force:
        print(f'  {deg} deg: already exists (use --force to redo)')
        return
    frames = {int(p.stem): p for p in folder.glob('*.png') if p.stem.isdigit() and int(p.stem) != deg}
    angles = sorted(frames)
    before = max((a for a in angles if a < deg), default=angles[-1])
    after = min((a for a in angles if a > deg), default=angles[0])
    # Neighbours first, then the four faces for consistency.
    picks = list(dict.fromkeys([before, after, *(a for a in (0, 90, 180, 270) if a in frames)]))
    with tempfile.TemporaryDirectory() as tmp:
        parts = [{'text': PROMPT.format(deg=deg, before=before, after=after)}]
        for a in picks:
            parts.append({'text': f'Reference: {a} degrees'})
            parts.append(jpeg_part(frames[a], tmp))
        raw = Path(tmp) / 'raw'
        raw.write_bytes(generate_image(parts, '4:5', size, model))
        # Match the originals' size so frames swap without a jump.
        ffmpeg('-i', str(raw), '-vf', 'scale=1856:2304:flags=lanczos', str(out))
    print(f'  {deg} deg: {out.relative_to(ROOT)} (refs {picks})')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('name', nargs='?')
    parser.add_argument('angles', nargs='*', type=int)
    parser.add_argument('--model', default=DEFAULT_MODEL)
    parser.add_argument('--size', default='2K', help='1K, 2K or 4K')
    parser.add_argument('--force', action='store_true', help='overwrite existing frames')
    parser.add_argument('--list', action='store_true', help='list image-capable models')
    args = parser.parse_args()
    if args.list:
        list_image_models()
    elif args.name and args.angles:
        for deg in args.angles:
            generate(args.name, deg, args.model, args.size, args.force)
    else:
        parser.print_help()
