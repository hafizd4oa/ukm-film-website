// Division data
const divisionsData = {
  directing: {
    title: "Directing",
    subtitle: "Visionaries who shape narrative and guide the creative vision",
    members: [
      {
        name: "Sarah Martinez",
        role: "Director",
        bio: "Specializes in character-driven narratives with a focus on intimate storytelling and emotional depth.",
      },
      {
        name: "Alex Chen",
        role: "Director",
        bio: "Known for experimental approaches and visual poetry, pushing the boundaries of conventional filmmaking.",
      },
      {
        name: "Maya Putri",
        role: "Assistant Director",
        bio: "Emerging voice in documentary filmmaking with a passion for social impact stories.",
      },
    ],
  },
  cinematography: {
    title: "Cinematography",
    subtitle:
      "Masters of light and composition who paint stories through the lens",
    members: [
      {
        name: "James Wong",
        role: "Director of Photography",
        bio: "Expert in natural lighting and atmospheric compositions with experience in festival-winning shorts.",
      },
      {
        name: "Lisa Kumar",
        role: "Cinematographer",
        bio: "Passionate about color theory and visual mood, bringing stories to life through carefully crafted frames.",
      },
      {
        name: "David Santos",
        role: "Camera Operator",
        bio: "Specializes in dynamic camera movement and creating visual rhythm that enhances narrative flow.",
      },
    ],
  },
  editing: {
    title: "Editing",
    subtitle: "Craftsmen of rhythm and pace who sculpt raw footage",
    members: [
      {
        name: "Hafiz Daffa",
        role: "Lead Editor",
        bio: "Master of pacing and emotional timing, with a keen eye for finding the story in the footage.",
      },
      {
        name: "Kevin Tan",
        role: "Editor",
        bio: "Specializes in sound design integration and creating seamless transitions between scenes.",
      },
    ],
  },
  scriptwriting: {
    title: "Scriptwriting",
    subtitle: "Architects of story who build worlds and characters",
    members: [
      {
        name: "Sofia Ahmad",
        role: "Head Writer",
        bio: "Crafts compelling dialogue and character arcs that resonate with diverse audiences.",
      },
      {
        name: "Michael Park",
        role: "Writer",
        bio: "Focuses on structure and thematic depth, bringing conceptual ideas to narrative life.",
      },
    ],
  },
  production: {
    title: "Production",
    subtitle: "The backbone of every project, managing logistics",
    members: [
      {
        name: "Rachel Kim",
        role: "Producer",
        bio: "Experienced in budget management and crew coordination, ensuring smooth production workflows.",
      },
      {
        name: "Omar Hassan",
        role: "Production Manager",
        bio: "Handles scheduling, location scouting, and resource allocation for all major projects.",
      },
      {
        name: "Nina Silva",
        role: "Production Assistant",
        bio: "Multi-tasker extraordinaire, supporting all aspects of production from pre to post.",
      },
    ],
  },
  creative: {
    title: "Creative & Media",
    subtitle: "Strategists who amplify our work through design and outreach",
    members: [
      {
        name: "Tyler Brooks",
        role: "Creative Director",
        bio: "Oversees visual identity and brand strategy, ensuring consistent aesthetic across all platforms.",
      },
      {
        name: "Aria Patel",
        role: "Social Media Manager",
        bio: "Builds community engagement and shares behind-the-scenes content with our audience.",
      },
    ],
  },
};

function openModal(division) {
  const modal = document.getElementById("divisionModal");
  const data = divisionsData[division];

  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalSubtitle").textContent = data.subtitle;

  const membersGrid = document.getElementById("membersGrid");
  membersGrid.innerHTML = "";

  data.members.forEach((member) => {
    const memberCard = document.createElement("div");
    memberCard.className = "member-card";
    memberCard.innerHTML = `
            <div class="member-image"></div>
            <h3 class="member-name">${member.name}</h3>
            <p class="member-role">${member.role}</p>
            <p class="member-bio">${member.bio}</p>
        `;
    membersGrid.appendChild(memberCard);
  });

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("divisionModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modal on outside click
document
  .getElementById("divisionModal")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

// Close modal on ESC key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(".project-card, .division-card, .timeline-item")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s ease";
    observer.observe(el);
  });
