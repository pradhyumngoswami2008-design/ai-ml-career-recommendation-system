const form = document.getElementById("careerForm");
const result = document.getElementById("result");
const level = document.getElementById("level");
const levelValue = document.getElementById("levelValue");

level.addEventListener("input", () => levelValue.textContent = `${level.value} / 5`);

const careerData = {
  "AI Engineer": {
    icon: "✧",
    description: "You may enjoy building intelligent applications that can understand information, recognise patterns and assist people with complex tasks.",
    interests: ["AI", "Machine Learning"],
    steps: ["Learn Python fundamentals and problem-solving.", "Study basic statistics, data handling and machine-learning concepts.", "Try a beginner project such as a simple image or text classifier."]
  },
  "Data Scientist": {
    icon: "▥",
    description: "Your interests point towards finding useful patterns in information and turning data into clear insights that support decisions.",
    interests: ["Data Science", "Machine Learning"],
    steps: ["Practise Python and spreadsheets.", "Learn statistics, data visualisation and SQL basics.", "Explore a small public dataset and create charts from it."]
  },
  "Robotics Engineer": {
    icon: "⌬",
    description: "You may enjoy combining software, electronics and intelligent systems to create machines that interact with the physical world.",
    interests: ["Robotics", "AI"],
    steps: ["Build a foundation in programming and basic electronics.", "Explore sensors, microcontrollers and automation concepts.", "Try a beginner simulation or simple robotics project."]
  },
  "Cybersecurity Analyst": {
    icon: "⬡",
    description: "You seem interested in protecting digital systems, understanding how technology works and solving security-focused problems.",
    interests: ["Cybersecurity"],
    steps: ["Learn networking and operating-system fundamentals.", "Study safe, ethical cybersecurity principles.", "Practise with beginner-friendly security labs designed for learning."]
  },
  "Web Developer": {
    icon: "⌘",
    description: "You may enjoy creating useful digital experiences and turning ideas into interactive websites and applications.",
    interests: ["Web Development"],
    steps: ["Strengthen HTML, CSS and JavaScript basics.", "Build a responsive personal portfolio website.", "Learn version control with Git and explore a front-end framework."]
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const interests = [...document.querySelectorAll("#interestChoices input:checked")].map(x => x.value);
  const skills = [...document.querySelectorAll("#skillChoices input:checked")].map(x => x.value);
  if (!interests.length) {
    alert("Please select at least one interest so we can suggest a career path.");
    return;
  }

  const scores = Object.entries(careerData).map(([career, data]) => {
    let score = data.interests.reduce((total, interest) => total + (interests.includes(interest) ? 2 : 0), 0);
    if (career === "Web Developer" && skills.includes("HTML/CSS")) score += 1;
    if (career === "AI Engineer" && skills.includes("Python")) score += 1;
    if (career === "Data Scientist" && skills.includes("Python")) score += 1;
    if (career === "Robotics Engineer" && (skills.includes("C") || skills.includes("C++"))) score += 1;
    return {career, score, data};
  }).sort((a,b) => b.score - a.score);

  const best = scores[0];
  const maxScore = Math.max(...scores.map(x => x.score), 1);
  const alignment = Math.min(96, Math.max(55, Math.round((best.score / maxScore) * 88 + Number(level.value) * 2)));
  document.getElementById("resultIcon").textContent = best.data.icon;
  document.getElementById("careerTitle").textContent = best.career;
  document.getElementById("careerDescription").textContent = best.data.description;
  document.getElementById("matchPercent").textContent = `${alignment}%`;
  document.getElementById("matchFill").style.width = `${alignment}%`;
  const steps = document.getElementById("nextSteps");
  steps.replaceChildren(...best.data.steps.map(step => {
    const li = document.createElement("li");
    li.textContent = step;
    return li;
  }));

  document.querySelector(".privacy").classList.add("hidden");
  document.getElementById("restartBtn").classList.remove("hidden");
  result.classList.remove("hidden");
  result.scrollIntoView({behavior:"smooth", block:"nearest"});
});

document.getElementById("editBtn").addEventListener("click", () => {
  result.classList.add("hidden");
  document.querySelector(".privacy").classList.remove("hidden");
  form.scrollIntoView({behavior:"smooth", block:"center"});
});
document.getElementById("restartBtn").addEventListener("click", () => {
  form.reset();
  levelValue.textContent = "3 / 5";
  document.getElementById("matchFill").style.width = "0";
  result.classList.add("hidden");
  document.querySelector(".privacy").classList.remove("hidden");
  form.scrollIntoView({behavior:"smooth", block:"center"});
});

