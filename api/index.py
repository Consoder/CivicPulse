import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'backend'))
os.environ['DEMO_MODE'] = 'true'
for name in ('GROQ_API_KEY','FIREBASE_PROJECT_ID','FIREBASE_PRIVATE_KEY','FIREBASE_CLIENT_EMAIL'):
    os.environ.setdefault(name, 'demo')

from app.main import app
