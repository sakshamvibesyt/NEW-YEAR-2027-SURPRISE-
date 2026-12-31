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
