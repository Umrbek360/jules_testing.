document.addEventListener("DOMContentLoaded", () => {
  // Navigation Highlighting
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.7,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.removeAttribute("aria-current");
          if (link.getAttribute("href").substring(1) === entry.target.id) {
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Scroll Progress Indicator
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
  });

  // Email Copy Feature
  const copyButton = document.getElementById("copy-email");

  copyButton.addEventListener("click", async () => {
    if (copyButton.classList.contains("success")) return;

    const emailMatch = copyButton.textContent.match(
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
    );
    const email = emailMatch ? emailMatch[0] : "";

    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyButton.textContent;
      copyButton.textContent = "✅ Nusxalandi!";
      copyButton.classList.add("success");
      copyButton.setAttribute("aria-label", "Email nusxalandi");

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

  // Back to Top Logic
  const backToTopButton = document.getElementById("back-to-top");

  const toggleBackToTop = () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("visible");
    } else {
      backToTopButton.classList.remove("visible");
    }
  };

  window.addEventListener("scroll", toggleBackToTop);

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
