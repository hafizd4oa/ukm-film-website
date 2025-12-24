// Division data
const divisionsData = {
  president: {
    title: "President & Vice President",
    subtitle: "Leading the vision",
    members: [
      {
        name: "Brilliant Habib",
        role: "President",
        bio: "Leads the organization, defines its direction, and coordinates all divisions toward shared goals.",
      },
      {
        name: "Zansen Santoso",
        role: "Vice President",
        bio: "Assists the President and maintains smooth coordination across all divisions.",
      },
    ],
    exhibition: {
      title: "Screening & Exhibition",
      subtitle: "Showcasing stories on the big screen",
      members: [
        {
          name: "Coming Soon!",
          role: "Director of Exhibitipn",
          bio: "Organizes film screenings, exhibitions, and public showcases of the organization’s works.",
        },
      ],
    },
  },
  directing: {
    title: "Directing and Producing",
    subtitle: "Visionaries who shape narrative and guide the creative vision",
    members: [
      {
        name: "Bimo Davin Wibisono",
        role: "Director",
        bio: "Specializes in character-driven narratives with a focus on intimate storytelling and emotional depth.",
      },
    ],
  },
  cinematography: {
    title: "Exhibition",
    subtitle: "Showcasing stories on the big screen",
    members: [
      {
        name: "Coming Soon!",
        role: "Director of Exhibition",
        bio: "Responsible for organizing film screenings, exhibitions, and public showcases of the organization’s works.",
      },
    ],
  },
  editing: {
    title: "Videography & Editing",
    subtitle: "Craftsmen of rhythm and pace who sculpt raw footage",
    members: [
      {
        name: "Hafiz Daffa",
        role: "Lead Editor",
        bio: "Master of pacing and emotional timing, with a keen eye for finding the story in the footage.",
      },
    ],
  },
  scriptwriting: {
    title: "Scriptwriting",
    subtitle: "Architects of story who build worlds and characters",
    members: [
      {
        name: "Coming Soon!",
        role: "Head Writer",
        bio: "Crafts compelling dialogue and character arcs that resonate with diverse audiences.",
      },
    ],
  },
  public: {
    title: "Public Relations & Sponsorship",
    subtitle: "Connecting films with the world",
    members: [
      {
        name: "Coming Soon!",
        role: "Public Relation Manager",
        bio: "Manages external communication, media relations, and strategic partnerships with sponsors and collaborators.",
      },
    ],
  },
  welfare: {
    title: "Member Welfare",
    subtitle: "Caring for the people behind the scenes",
    members: [
      {
        name: "Coming Soon!",
        role: "Head of Member Welfare",
        bio: "Ensures the well-being, comfort, and internal harmony of all organization members.",
      },
    ],
  },
  resource: {
    title: "Production Resources",
    subtitle: "Managing equipment and logistics",
    members: [
      {
        name: "Achmad Zaky",
        role: "Head of Production Resources",
        bio: "Oversees equipment, logistics, and production resources for all filmmaking activities.",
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
