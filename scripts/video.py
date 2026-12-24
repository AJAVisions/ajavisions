"""
Turns one export from the editor into the three files the site needs for a video:

  public/work/slug.mp4        the full video, 720x1280, about 1.8 Mbps, sound at about -14 LUFS
  public/work/slug-loop.mp4   a silent 6 second preview, 540x960, under 700 kbps
  public/work/slug.webp       a still, 540x960, shown before the preview loads

To replace a video, run this with the same slug it has now and nothing else needs to change:
  python3 scripts/video.py path/to/export.mp4 beauty

To pick where the preview starts and which moment the still shows (both in seconds):
  python3 scripts/video.py path/to/export.mp4 beauty --loop-from 3 --still-at 4.5

A new slug also needs a line in src/lib/work.ts. The export should be vertical (9:16). Needs ffmpeg.
"""
import argparse
import os
import subprocess
import tempfile

import loudness

FULL = "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280"
SMALL = "scale=540:960:force_original_aspect_ratio=increase,crop=540:960"


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def has_sound(path):
    found = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", path], capture_output=True, text=True)
    return bool(found.stdout.strip())


def main():
    parser = argparse.ArgumentParser(description="Prepare a video for the site.")
    parser.add_argument("export")
    parser.add_argument("slug")
    parser.add_argument("--loop-from", type=float, default=0.0, help="second the 6 second preview starts at")
    parser.add_argument("--still-at", type=float, default=None, help="second the still is taken from (default: start of the preview)")
    parser.add_argument("--out", default="public/work", help="folder to write to")
    args = parser.parse_args()
    still_at = args.loop_from if args.still_at is None else args.still_at
    full, loop, still = (os.path.join(args.out, args.slug + end) for end in (".mp4", "-loop.mp4", ".webp"))
    picture = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]

    if has_sound(args.export):
        # Resize first, then set the sound level. The loudness step copies the picture untouched.
        with tempfile.TemporaryDirectory() as tmp:
            sized = os.path.join(tmp, "sized.mp4")
            ffmpeg("-i", args.export, "-vf", FULL, *picture, "-b:v", "1800k", "-maxrate", "2200k", "-bufsize", "3600k", "-c:a", "aac", "-b:a", "256k", sized)
            loudness.main(sized, full)
    else:
        ffmpeg("-i", args.export, "-vf", FULL, *picture, "-b:v", "1800k", "-maxrate", "2200k", "-bufsize", "3600k", "-an", full)
        print(f"{full}: the export has no sound, so there was no level to set.")

    ffmpeg("-ss", str(args.loop_from), "-t", "6", "-i", args.export, "-an", "-vf", SMALL, *picture, "-b:v", "600k", "-maxrate", "680k", "-bufsize", "1200k", loop)
    ffmpeg("-ss", str(still_at), "-i", args.export, "-frames:v", "1", "-vf", SMALL, "-c:v", "libwebp", "-quality", "80", still)
    for path in (full, loop, still):
        print(f"{path}: {os.path.getsize(path) / 1024:.0f} KB")


if __name__ == "__main__":
    main()
