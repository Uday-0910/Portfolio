gsap.registerPlugin(ScrollTrigger);

/* HERO TEXT */
gsap.from(".reveal", {
  opacity: 0,
  y: 70,
  duration: 1.2,
  stagger: 0.2,
  ease: "power4.out"
});

/* SECTIONS */
gsap.utils.toArray("section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%"
    },
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out"
  });
});

/* SKILLS */
gsap.from(".skill-card", {
  scrollTrigger: {
    trigger: "#skills",
    start: "top 75%"
  },
  opacity: 0,
  y: 50,
  stagger: 0.1,
  duration: 0.8
});

/* PROJECTS */
gsap.from(".project", {
  scrollTrigger: {
    trigger: "#projects",
    start: "top 75%"
  },
  opacity: 0,
  y: 70,
  stagger: 0.15,
  duration: 1
});

/* 3D TILT IMAGE */
const profile = document.getElementById("profile-img");

profile.addEventListener("mousemove", (e) => {
  const rect = profile.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  gsap.to(profile, {
    rotateY: x / 12,
    rotateX: -y / 12,
    duration: 0.3
  });
});

profile.addEventListener("mouseleave", () => {
  gsap.to(profile, {
    rotateX: 0,
    rotateY: 0,
    duration: 0.6
  });
});
