# New Year 2027 · Drama Team

A premium, responsive New Year greeting experience built on the original Flask project structure.

## Run locally
```bash
pip install -r requirements.txt
python app.py
```
Open http://localhost:5000

## Render Web Service
Keep this project as a **Web Service** (not Static Site).

- Runtime: Python 3
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app --workers 1 --threads 8 --timeout 120`
- Health check path: `/healthz`

The included `render.yaml` preserves the Web Service deployment setup. No database or environment variables are required. Visitor names and wishes stay in the browser and are not saved.

## Uptime monitoring
The `/healthz` endpoint returns HTTP 200 and is intended for health monitoring. Add an HTTP(s) monitor in an uptime-monitoring service using your deployed URL plus `/healthz`.

**Important:** Monitoring is for availability alerts. Do not rely on periodic pings as a guaranteed way to keep a Render Free instance awake; Render controls free-instance spin-down and wake-up behavior. If guaranteed always-on operation is required, use an always-on paid instance or another hosting plan that explicitly includes it.
