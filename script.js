document.addEventListener("DOMContentLoaded", () => {
  // Navigation Highlighting
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -75% 0px",
    threshold: 0,
  };

  const baseTitle = document.title;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;

        navLinks.forEach((link) => {
          link.removeAttribute("aria-current");
          if (link.getAttribute("href").substring(1) === sectionId) {
            link.setAttribute("aria-current", "page");
          }
        });

        // Update Document Title and URL Hash
        if (sectionId === "hero") {
          document.title = baseTitle;
          history.replaceState(
            null,
            null,
            window.location.pathname + window.location.search,
          );
        } else {
          const heading = entry.target.querySelector("h2");
          if (heading) {
            // Get text content without the permalink '#'
            const sectionName = heading.childNodes[0].textContent.trim();
            document.title = `${sectionName} | Umrbek Obdullayev`;
            history.replaceState(null, null, `#${sectionId}`);
          }
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));

  // Email Copy Feature
  const copyButton = document.getElementById("copy-email");
  const email = "umrbek@example.com";

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      const originalHTML = copyButton.innerHTML;
      copyButton.innerHTML = '<span aria-hidden="true">✅</span> Nusxalandi!';
      copyButton.classList.add("success");
      copyButton.setAttribute("aria-label", "Email nusxalandi");

      setTimeout(() => {
        copyButton.innerHTML = originalHTML;
        copyButton.classList.remove("success");
        copyButton.removeAttribute("aria-label");
      }, 2000);
    } catch (err) {
      console.error("Nusxalashda xatolik:", err);
    }
  });

  // Permalink Copy Feature
  const permalinks = document.querySelectorAll(".permalink");
  permalinks.forEach((link) => {
    link.addEventListener("click", async (e) => {
      e.preventDefault();
      const url =
        window.location.origin +
        window.location.pathname +
        link.getAttribute("href");
      try {
        await navigator.clipboard.writeText(url);
        const originalTitle = link.getAttribute("aria-label");
        link.setAttribute("aria-label", "Havola nusxalandi! ✅");
        link.classList.add("copied");

        setTimeout(() => {
          link.setAttribute("aria-label", originalTitle);
          link.classList.remove("copied");
        }, 2000);
        window.location.hash = link.getAttribute("href");
      } catch (err) {
        console.error("Havolani nusxalashda xatolik:", err);
      }
    });
  });

  // Reading Progress Bar
  const progressContainer = document.getElementById(
    "reading-progress-container",
  );
  const progressBar = document.getElementById("reading-progress-bar");

  const updateReadingProgress = () => {
    const scrollTotal =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrollProgress = scrollTotal > 0 ? window.scrollY / scrollTotal : 0;
    const percentage = Math.min(Math.max(scrollProgress * 100, 0), 100);

    progressBar.style.width = `${percentage}%`;
    progressContainer.setAttribute("aria-valuenow", Math.round(percentage));

    if (percentage >= 99) {
      progressContainer.classList.add("complete");
    } else {
      progressContainer.classList.remove("complete");
    }
  };

  progressContainer.addEventListener("click", (e) => {
    const scrollTotal =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const clickPosition = e.clientX / window.innerWidth;
    const scrollTo = clickPosition * scrollTotal;

    window.scrollTo({
      top: scrollTo,
      behavior: "smooth",
    });
  });

  // Back to Top functionality
  const backToTopBtn = document.getElementById("back-to-top");
  const progressCircle = document.querySelector(".progress-ring__circle");
  const radius = progressCircle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
  progressCircle.style.strokeDashoffset = circumference;

  const updateProgress = () => {
    const scrollTotal =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrollProgress = scrollTotal > 0 ? window.scrollY / scrollTotal : 0;
    const offset = circumference - scrollProgress * circumference;

    progressCircle.style.strokeDashoffset = offset;

    // Show/hide button
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }

    // Toggle complete state
    if (scrollProgress >= 0.99) {
      backToTopBtn.classList.add("is-complete");
    } else {
      backToTopBtn.classList.remove("is-complete");
    }

    // Update ARIA label with percentage
    const percentage = Math.round(scrollProgress * 100);
    const accessibleLabel = `Yuqoriga qaytish (${percentage}%)`;
    backToTopBtn.setAttribute("aria-label", accessibleLabel);
    backToTopBtn.setAttribute("title", accessibleLabel);
  };

  window.addEventListener("scroll", () => {
    updateProgress();
    updateReadingProgress();
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Initial check
  updateProgress();
  updateReadingProgress();
});
