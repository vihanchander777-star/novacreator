
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("generateBtn");
  const topicInput = document.getElementById("topic");
  const formatInput = document.getElementById("format");
  const results = document.getElementById("results");

  const templates = [
    topic => `5 surprising facts about ${topic}`,
    topic => `A beginner's guide to ${topic}`,
    topic => `The biggest mistakes people make with ${topic}`,
    topic => `What happens when you try ${topic} for 7 days?`,
    topic => `Myth vs reality: ${topic}`,
    topic => `Things nobody tells you about ${topic}`,
    topic => `The ultimate ${topic} challenge`,
    topic => `3 ways to improve at ${topic}`,
    topic => `Why everyone is talking about ${topic}`,
    topic => `I tried something unusual with ${topic}`
  ];

  button.addEventListener("click", () => {
    const topic = topicInput.value.trim();
    const format = formatInput.value;

    if (!topic) {
      results.textContent = "Please enter your channel topic first.";
      topicInput.focus();
      return;
    }

    button.disabled = true;
    button.textContent = "Generating...";

    results.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Your video ideas";
    results.appendChild(heading);

    templates.forEach((template, index) => {
      const card = document.createElement("article");
      card.className = "feature-card";

      const title = document.createElement("h3");
      title.textContent = `${index + 1}. ${template(topic)}`;

      const description = document.createElement("p");
      description.textContent = `Format: ${format}`;

      card.append(title, description);
      results.appendChild(card);
    });

    button.disabled = false;
    button.textContent = "Generate ideas →";
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
