# app.py
fmt = format_id if format_id else "bestvideo+bestaudio/best"
filepath, filename, mimetype, tmpdir = _download_to_file(url, fmt, audio_mp3=False)
response = send_file(filepath, as_attachment=True, download_name=filename, mimetype=mimetype)
# Clean up after sending
@response.call_on_close
def cleanup():
try:
shutil.rmtree(tmpdir, ignore_errors=True)
except Exception:
pass
return response
except Exception as e:
abort(400, f"Download failed: {e}")




@app.route("/api/audio")


def download_audio():
url = request.args.get("url", "").strip()
quality = request.args.get("quality", "192").strip()
if not url:
abort(400, "Missing url")
try:
filepath, filename, mimetype, tmpdir = _download_to_file(url, fmt="bestaudio/best", audio_mp3=True, mp3_quality=quality)
# Ensure .mp3 extension on filename for browsers
base, _ = os.path.splitext(filename)
download_name = f"{base}.mp3"
response = send_file(filepath, as_attachment=True, download_name=download_name, mimetype=mimetype)
@response.call_on_close
def cleanup():
try:
shutil.rmtree(tmpdir, ignore_errors=True)
except Exception:
pass
return response
except Exception as e:
abort(400, f"Audio conversion failed: {e}")




# ---- Error handling --------------------------------------------------------


@app.errorhandler(HTTPException)
def handle_http_error(e: HTTPException):
return jsonify({"error": e.description}), e.code




@app.errorhandler(Exception)
def handle_any_error(e: Exception):
return jsonify({"error": str(e)}), 500




if __name__ == "__main__":
# For local dev only; behind a reverse proxy in production
app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)