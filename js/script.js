// Create anything
const featureSection = document.querySelector('.feature-container');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            featureSection.classList.add('show');
        }
    });
}, { threshold: 0.2 });

observer.observe(featureSection);

// solutin part start
const solSection = document.querySelector('.solutions-container');

const solObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            solSection.classList.add('show');
        }
    });
}, { threshold: 0.2 });

solObserver.observe(solSection);

// Application part start
const appsSection = document.querySelector('.apps-container');

const appsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      appsSection.classList.add('show');
    }
  });
}, { threshold: 0.2 });

appsObserver.observe(appsSection);

// success part start

const stories = document.querySelector('.stories-container');

const storyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      stories.classList.add('show');
    }
  });
}, { threshold: 0.2 });

storyObserver.observe(stories);

// Ai part start
document.addEventListener("DOMContentLoaded", function () {

  const aiRevealTargets = document.querySelectorAll(".ai-reveal-trigger");

  const aiScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("ai-visible");
      }
    });
  }, {
    threshold: 0.25
  });

  aiRevealTargets.forEach((el) => {
    aiScrollObserver.observe(el);
  });

});

// security and leader part start
