from flask import Flask, render_template, jsonify, request
from time import time
from threading import Lock

app = Flask(__name__)
# Active browser sessions seen in the last 45 seconds.
# For multi-instance hosting, replace this in-memory store with Redis/database.
visitors = {}
visitors_lock = Lock()
ACTIVE_WINDOW = 45

@app.get("/")
def home():
    return render_template("index.html")

@app.post("/api/presence")
def presence():
    payload = request.get_json(silent=True) or {}
    session_id = str(payload.get("sid", ""))[:80]
    if not session_id:
        return jsonify(error="session id required"), 400
    now = time()
    with visitors_lock:
        visitors[session_id] = now
        active = [sid for sid, seen in visitors.items() if now - seen <= ACTIVE_WINDOW]
        for sid in list(visitors):
            if now - visitors[sid] > ACTIVE_WINDOW:
                visitors.pop(sid, None)
    return jsonify(active_users=len(active)), 200

@app.get("/healthz")
def health():
    return jsonify(status="ok"), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
