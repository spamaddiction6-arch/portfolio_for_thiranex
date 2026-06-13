const heroLocation = document.getElementById("hero-location");
const heroTitle = document.getElementById("hero-title");
const heroIntro = document.getElementById("hero-intro");
const heroHeadline = document.getElementById("hero-headline");
const heroBio = document.getElementById("hero-bio");
const resumeLink = document.getElementById("resume-link");
const heroStats = document.getElementById("hero-stats");
const socialLinks = document.getElementById("social-links");
const aboutCopy = document.getElementById("about-copy");
const projectGrid = document.getElementById("project-grid");
const skillsGrid = document.getElementById("skills-grid");
const timelineList = document.getElementById("timeline-list");
const contactEmail = document.getElementById("contact-email");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function createStatCard(stat) {
  const card = document.createElement("article");
  card.className = "stat-pill";
  card.innerHTML = `
    <strong>${stat.value}</strong>
    <span>${stat.label}</span>
  `;
  return card;
}

function createSkillCard(skill) {
  const card = document.createElement("article");
  card.className = "skill-card";
  card.innerHTML = `
    <div>
      <p class="panel-label">${skill.category}</p>
      <h3>${skill.category}</h3>
    </div>
    <div class="tag-list">
      ${skill.items.map((item) => `<span>${item}</span>`).join("")}
    </div>
  `;
  return card;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = `project-card${project.featured ? " featured" : ""}`;

  const projectLinks = [];
  if (project.links?.live) {
    projectLinks.push(
      `<a href="${project.links.live}" target="_blank" rel="noreferrer">Live site</a>`,
    );
  }
  if (project.links?.code) {
    projectLinks.push(
      `<a href="${project.links.code}" target="_blank" rel="noreferrer">Code</a>`,
    );
  }

  card.innerHTML = `
    <div class="project-meta">
      <span>${project.year}</span>
      ${project.featured ? '<span class="badge">Featured</span>' : ""}
    </div>
    <div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
    </div>
    <div class="tag-list">
      ${project.stack.map((item) => `<span>${item}</span>`).join("")}
    </div>
    <div class="project-links">
      ${projectLinks.join("")}
    </div>
  `;

  return card;
}

function createTimelineItem(entry) {
  const item = document.createElement("article");
  item.className = "timeline-item";
  item.innerHTML = `
    <div class="timeline-year">${entry.year}</div>
    <div>
      <h3>${entry.title}</h3>
      <p>${entry.description}</p>
    </div>
  `;
  return item;
}

function renderSocialLinks(links) {
  socialLinks.innerHTML = links
    .map(
      (link) => `
        <a href="${link.href}" target="${link.href.startsWith("mailto:") ? "_self" : "_blank"}" rel="noreferrer">
          ${link.label}
        </a>
      `,
    )
    .join("");
}

function initializeRevealAnimations() {
  const revealNodes = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
    },
  );

  revealNodes.forEach((node) => observer.observe(node));
}

async function loadPortfolio() {
  try {
    const [profileResponse, projectsResponse] = await Promise.all([
      fetch("/api/profile"),
      fetch("/api/projects"),
    ]);

    if (!profileResponse.ok || !projectsResponse.ok) {
      throw new Error("Unable to load portfolio content.");
    }

    const profile = await profileResponse.json();
    const projects = await projectsResponse.json();

    heroLocation.textContent = profile.location;
    heroTitle.textContent = `Building web experiences that look sharp and work hard.`;
    heroIntro.textContent = profile.intro;
    heroHeadline.textContent = profile.role;
    heroBio.textContent = profile.headline;
    resumeLink.href = profile.resumeUrl;
    contactEmail.textContent = profile.email;
    contactEmail.href = `mailto:${profile.email}`;
    aboutCopy.textContent = profile.about;

    heroStats.replaceChildren(...profile.stats.map(createStatCard));
    renderSocialLinks(profile.socialLinks);
    projectGrid.replaceChildren(...projects.map(createProjectCard));
    skillsGrid.replaceChildren(...profile.skills.map(createSkillCard));
    timelineList.replaceChildren(...profile.timeline.map(createTimelineItem));
  } catch (error) {
    console.error(error);
    formStatus.textContent =
      "Content failed to load. Check the backend connection and refresh the page.";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  formStatus.textContent = "Sending message...";

  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to send message.");
    }

    form.reset();
    formStatus.textContent = result.message;
  } catch (error) {
    formStatus.textContent = error.message;
  }
});

initializeRevealAnimations();
loadPortfolio();
