# AI Career Recommendation System

A beginner-friendly Python + Flask web project. Users select skills and interests, then the backend scores career profiles and displays the top matches, skills to improve and suggested courses.

## Features

- Responsive webpage inspired by the attached reference screenshots.
- Selectable skill and interest chips.
- Python backend recommendation engine.
- Match percentage and progress bar for each career.
- Displays matching skills, skills to learn and suggested courses.
- Validation message when nothing is selected.
- Ready for GitHub and deployment on Render.

## Project structure

```text
ai_career_recommendation_system/
├── app.py
├── career_data.py
├── recommender.py
├── requirements.txt
├── Procfile
├── render.yaml
├── .gitignore
├── README.md
├── templates/
│   └── index.html
├── static/
│   ├── css/style.css
│   └── js/script.js
└── design_references/
    └── (your four reference screenshots)
```

## Run on your computer

1. Install Python 3.10 or newer.
2. Extract this ZIP file.
3. Open the extracted project folder in VS Code.
4. Open the VS Code terminal in that folder.
5. Create and activate a virtual environment (recommended):

   **Windows**
   ```bash
   python -m venv venv
   venv\\Scripts\\activate
   ```

   **macOS / Linux**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

6. Install the required package:

   ```bash
   pip install -r requirements.txt
   ```

7. Start the Flask application:

   ```bash
   python app.py
   ```

8. Open this address in your browser:

   http://127.0.0.1:5000

Keep the terminal running while you use the webpage. Press `Ctrl + C` to stop the server.

## Upload to GitHub

1. Sign in to GitHub and create a new repository, for example `ai-career-recommendation-system`.
2. Extract the ZIP and open the project folder.
3. In the VS Code terminal, run:

   ```bash
   git init
   git add .
   git commit -m "Add AI Career Recommendation System"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ai-career-recommendation-system.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to sign in.

## Run it online

**Important:** GitHub stores your code, but GitHub Pages does not run a Python Flask backend. To make this full-stack project work online:

1. Push the project to GitHub.
2. Sign in to [Render](https://render.com/).
3. Choose **New + → Web Service** and connect your GitHub repository.
4. Render should detect `render.yaml`. If it asks for commands, use:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
5. Deploy and open the public URL Render provides.

## How the recommendation works

The backend compares the user's selections with each career profile:
- Skills have a weight of 65%.
- Interests have a weight of 35% when interests are selected.
- If only skills are selected, the score is based on skill matches.
- The five highest-scoring careers are displayed.

This is a simple rule-based academic project, not a validated professional career assessment. Career suggestions are starting points for exploration.
