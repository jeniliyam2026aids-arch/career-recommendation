from flask import Flask, render_template, request, jsonify
from career_data import CAREERS, SKILLS, INTERESTS
from recommender import recommend_careers

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html", skills=SKILLS, interests=INTERESTS)

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json(silent=True) or {}
    selected_skills = data.get("skills", [])
    selected_interests = data.get("interests", [])

    if not selected_skills and not selected_interests:
        return jsonify({"error": "Please select at least one skill or interest."}), 400

    results = recommend_careers(selected_skills, selected_interests)
    return jsonify({"recommendations": results})

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
