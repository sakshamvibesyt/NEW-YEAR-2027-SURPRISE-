# New Year 2027 Surprise

A responsive, personalized New Year greeting website built with Flask.

## Run locally
```bash
pip install -r requirements.txt
python app.py
```
Open http://localhost:5000

## Deploy on Render
1. Create a new GitHub repository and upload all files in this folder.
2. In Render, choose **New + → Blueprint** and connect that repository.
3. Render detects `render.yaml` and creates the web service.
4. Deploy. Your page will be available at `https://<service-name>.onrender.com`.

No environment variables or database are required. Friend names and wishes are used in the browser only and are not saved.


## Live Vibe indicator
The top-right LIVE VIBE number is a decorative animated counter between 500 and 999. It is **not a real live visitor count**. Real visitor analytics requires shared server-side storage or an analytics service; a random number must not be presented as actual people online.

## Uptime monitoring
Monitor `https://YOUR-SERVICE.onrender.com/healthz` with an HTTP uptime monitor for availability alerts. A monitor ping does not guarantee that a Render Free Web Service stays awake. Render's free instance may spin down after inactivity; guaranteed always-on hosting requires a plan that includes always-on instances.

## Premium animation + live users
The page now includes ambient sky-shoot rockets, animated trails, multi-color fireworks bursts after the surprise reveal, panel entrance motion, and a server-reported active-user counter. Browsers send a heartbeat every 12 seconds; sessions count as active for 45 seconds. This is a real active-session estimate, not a random decorative counter.

The presence store is in process memory. It works for a single Render web-service instance; if you scale to multiple instances or need durable analytics, use a shared Redis/database store.

## Optional Instagram username avatar
The login form now accepts an optional Instagram username (never ask for an Instagram password). It tries to load a public profile avatar through the third-party Unavatar service; Instagram access restrictions mean this lookup can fail or be rate-limited. On failure, a built-in cute animated-style SVG avatar is shown instead. Avatar is previewed and displayed in the reveal card, with a glowing ring and sparkle/boom animations. This is best-effort and not an official Instagram API integration.
