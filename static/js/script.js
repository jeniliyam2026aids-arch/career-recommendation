const recommendButton = document.getElementById("recommend-btn");
const message = document.getElementById("message");
const resultsSection = document.getElementById("results-section");
const resultsList = document.getElementById("results-list");
const selectionCount = document.getElementById("selection-count");

function selectedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
    .map((input) => input.value);
}

function updateCount() {
  const count = selectedValues("skills").length + selectedValues("interests").length;
  selectionCount.textContent = `${count} selected`;
}

document.querySelectorAll('input[type="checkbox"]').forEach((input) => {
  input.addEventListener("change", updateCount);
});

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function detail(label, values) {
  const content = values && values.length
    ? values.map(safeText).join(", ")
    : '<span class="empty">No specific items yet</span>';
  return `<p class="detail-line"><strong>${label}:</strong> ${content}</p>`;
}

function renderResults(careers) {
  resultsList.innerHTML = "";
  careers.forEach((career, index) => {
    const card = document.createElement("article");
    card.className = "career-card";
    card.innerHTML = `
      <div class="career-top">
        <h3 class="career-title">${index + 1}. ${safeText(career.title)}</h3>
        <span class="match">${career.match}% match</span>
      </div>
      <div class="progress-track" aria-label="${career.match}% match">
        <div class="progress-fill" style="width:${career.match}%"></div>
      </div>
      <p class="career-description">${safeText(career.description)}</p>
      ${detail("Skills you have", career.skills_have)}
      ${detail("Skills to learn", career.skills_learn)}
      ${detail("Suggested courses", career.courses)}
    `;
    resultsList.appendChild(card);
  });
}

recommendButton.addEventListener("click", async () => {
  const skills = selectedValues("skills");
  const interests = selectedValues("interests");
  message.textContent = "";

  if (!skills.length && !interests.length) {
    message.textContent = "Please select at least one skill or interest.";
    resultsSection.hidden = true;
    return;
  }

  recommendButton.disabled = true;
  recommendButton.innerHTML = 'Finding your matches <span>…</span>';

  try {
    const response = await fetch("/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills, interests })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    if (!data.recommendations.length) {
      message.textContent = "No matching careers found. Try selecting a few more skills or interests.";
      resultsSection.hidden = true;
      return;
    }
    renderResults(data.recommendations);
    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    message.textContent = error.message || "Unable to get recommendations. Please try again.";
  } finally {
    recommendButton.disabled = false;
    recommendButton.innerHTML = 'Recommend careers <span aria-hidden="true">→</span>';
  }
});
