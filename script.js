document.addEventListener("DOMContentLoaded", () => {
  // Navigation Highlighting
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -75% 0px",
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.removeAttribute("aria-current");
          if (link.getAttribute("href").substring(1) === id) {
            link.setAttribute("aria-current", "page");
          }
        });

        // Update Title and URL Hash
        const sectionTitle =
          id === "hero"
            ? ""
            : document
                .querySelector(`#${id} h2`)
                ?.textContent.split("#")[0]
                .trim();
        const baseTitle = "Umrbek Obdullayev | Senior Software Engineer";
        document.title = sectionTitle
          ? `${sectionTitle} | ${baseTitle}`
          : baseTitle;

        if (window.location.hash !== `#${id}`) {
          history.replaceState(null, null, `#${id}`);
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Scroll Reveal Animation
  const revealObserverOptions = {
    threshold: 0.15,
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  const revealElements = document.querySelectorAll(".reveal");
  revealElements.forEach((el) => revealObserver.observe(el));

  // Scroll Progress and Back to Top
  const backToTopButton = document.getElementById("back-to-top");
  const progressCircle = document.querySelector(".progress-ring__circle");
  const radius = progressCircle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  progressCircle.style.strokeDasharray = `${circumference}`;
  progressCircle.style.strokeDashoffset = `${circumference}`;

  const setProgress = (percent) => {
    const offset = circumference - (percent / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
  };

  const handleScroll = () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    let progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progress = Math.min(100, Math.max(0, progress));

    // Update reading progress bar
    const readingProgress = document.getElementById("reading-progress");
    const progressContainer = document.getElementById(
      "reading-progress-container",
    );
    if (readingProgress) {
      readingProgress.style.width = `${progress}%`;
    }

    if (progressContainer) {
      progressContainer.setAttribute("aria-valuenow", Math.round(progress));
      if (progress >= 99) {
        progressContainer.classList.add("complete");
      } else {
        progressContainer.classList.remove("complete");
      }
    }

    setProgress(progress);

    const scrollPercent = Math.min(100, Math.max(0, Math.round(progress)));
    const label = `Yuqoriga qaytish (${scrollPercent}%)`;
    backToTopButton.setAttribute("aria-label", label);
    backToTopButton.setAttribute("title", label);

    if (window.scrollY > 300) {
      backToTopButton.classList.add("visible");
    } else {
      backToTopButton.classList.remove("visible");
    }

    if (progress >= 98) {
      backToTopButton.classList.add("complete");
    } else {
      backToTopButton.classList.remove("complete");
    }
  };

  window.addEventListener("scroll", handleScroll);

  // Click to Scroll on Progress Bar
  const progressContainer = document.getElementById(
    "reading-progress-container",
  );
  if (progressContainer) {
    progressContainer.addEventListener("click", (e) => {
      const clickX = e.clientX;
      const width = window.innerWidth;
      const scrollPercent = clickX / width;
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      const scrollTo = scrollPercent * totalHeight;

      window.scrollTo({
        top: scrollTo,
        behavior: "smooth",
      });
    });
  }

  // Email Copy Feature
  const copyButton = document.getElementById("copy-email");

  copyButton.addEventListener("click", async () => {
    if (copyButton.classList.contains("success")) return;

    const email = copyButton.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyButton.textContent;
      copyButton.textContent = `✅ Nusxalandi: ${email}`;
      copyButton.classList.add("success");
      copyButton.setAttribute("aria-label", `Email nusxalandi: ${email}`);

      setTimeout(() => {
        copyButton.textContent = originalText;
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

      if (link.dataset.copying) return;

      const url =
        window.location.origin +
        window.location.pathname +
        link.getAttribute("href");
      try {
        await navigator.clipboard.writeText(url);
        link.dataset.copying = "true";

        const originalTitle = link.getAttribute("aria-label");
        const originalText = link.textContent;

        link.setAttribute("aria-label", "Havola nusxalandi! ✅");
        link.textContent = "✅";

        setTimeout(() => {
          link.setAttribute("aria-label", originalTitle);
          link.textContent = originalText;
          delete link.dataset.copying;
        }, 2000);
        window.location.hash = link.getAttribute("href");
      } catch (err) {
        console.error("Havolani nusxalashda xatolik:", err);
      }
    });
  });

  backToTopButton.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    // Focus the skip link to reset keyboard focus to the top
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) {
      skipLink.focus({ preventScroll: true });
    }
  });
});
