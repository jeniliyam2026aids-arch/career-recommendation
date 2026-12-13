from career_data import CAREERS

def recommend_careers(selected_skills, selected_interests):
    """Score each career using selected skills and interests."""
    selected_skills = set(selected_skills)
    selected_interests = set(selected_interests)
    results = []

    for career in CAREERS:
        required_skills = set(career["skills"])
        related_interests = set(career["interests"])
        skill_matches = selected_skills & required_skills
        interest_matches = selected_interests & related_interests

        # Skills contribute 65% and interests contribute 35%.
        skill_score = len(skill_matches) / max(len(required_skills), 1)
        interest_score = (
            len(interest_matches) / max(len(related_interests), 1)
            if selected_interests else 0
        )
        if selected_interests:
            score = (0.65 * skill_score) + (0.35 * interest_score)
        else:
            score = skill_score

        # Do not show unrelated careers when at least one skill is selected.
        if score > 0:
            missing = [s for s in career["learn"] if s not in selected_skills]
            results.append({
                "title": career["title"],
                "description": career["description"],
                "match": round(score * 100),
                "skills_have": sorted(skill_matches),
                "skills_learn": missing[:4],
                "courses": career["courses"]
            })

    results.sort(key=lambda item: item["match"], reverse=True)
    return results[:5]
