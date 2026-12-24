"""
Sets the sound of a full video to about -14 LUFS (the level phones and social apps expect), with true
peaks no higher than -1 dB.

It turns the whole track up by one fixed amount, so quiet parts and background hiss rise exactly as much
as the voice and no more. Nothing is compressed. Only the very loudest peaks are held back so they do not
distort. The picture is copied untouched.

Use it on a fresh export, not on a file it has already processed:
  python3 scripts/loudness.py path/to/export.mp4 public/work/slug.mp4
Needs ffmpeg.
"""
import re
import subprocess
import sys

TARGET, CEILING = -14.0, -1.0


def measure(path, filters=None):
    """Loudness (LUFS) and true peak (dB) of a file, optionally after some filters."""
    chain = (filters + "," if filters else "") + "ebur128=peak=true"
    log = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", chain, "-f", "null", "-"], capture_output=True, text=True).stderr
    summary = log[log.rindex("Summary:") :]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", summary).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", summary).group(1))


def chain(gain, limit):
    # The limiter works on a finer copy of the sound, so it catches peaks that fall between samples.
    return f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={10 ** (limit / 20):.4f}:attack=3:release=60:level=false,aresample=48000"


def main(source, target):
    loudness, peak = measure(source)
    gain, limit = TARGET - loudness, CEILING - 0.5
    for _ in range(6):
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", source, "-map", "0:v", "-map", "0:a", "-c:v", "copy", "-af", chain(gain, limit), "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", target],
            check=True,
        )
        now, top = measure(target)
        if abs(now - TARGET) <= 0.3 and top <= CEILING:
            break
        gain += TARGET - now
        if top > CEILING:
            limit -= top - CEILING + 0.1
    held = max(0.0, peak + gain - CEILING)
    print(f"{target}: was {loudness:.1f} LUFS, peak {peak:.1f} dB. Turned up {gain:.1f} dB. Now {now:.1f} LUFS, peak {top:.1f} dB. Loudest peaks held back by up to {held:.1f} dB.")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
