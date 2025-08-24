> ⚠️ **Important:** Only download content that you own or is in the public domain, or where you have explicit permission. Comply with YouTube's Terms of Service and your local laws. This project does **not** circumvent DRM.


## Quick start


1. Install system dependencies:
- **Python 3.10+**
- **ffmpeg** (required by yt-dlp for merging/conversion)


2. Create a virtual environment and install packages:


```bash
python -m venv .venv
. .venv/bin/activate # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
```


3. Run the app:


```bash
python app.py
```


Open http://localhost:5000 in your browser.


## How it works
- `/api/info?url=…` returns metadata and available formats.
- `/api/download?url=…&format_id=…` downloads the chosen format (or best available).
- `/api/audio?url=…&quality=192` downloads and converts to MP3 at the selected bitrate.


## Deployment notes
- Behind a reverse proxy (Nginx/Caddy), disable buffering for large responses.
- Ensure adequate disk space for temporary files; the app cleans them after each download.
- For production, use Gunicorn or Uvicorn workers and set `debug=False`.


## Troubleshooting
- If you see merge or conversion errors, verify `ffmpeg` is installed and on your PATH.
- Some videos may have restricted playback or age/country restrictions; yt-dlp may not be able to download them without additional configuration.
- If a requested format lacks audio or video, the server falls back to yt-dlp's handling and will try to mux streams when possible.