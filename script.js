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
      const url =
        window.location.origin +
        window.location.pathname +
        link.getAttribute("href");
      try {
        await navigator.clipboard.writeText(url);
        const originalTitle = link.getAttribute("aria-label");
        link.setAttribute("aria-label", "Havola nusxalandi! ✅");
        setTimeout(() => {
          link.setAttribute("aria-label", originalTitle);
        }, 2000);
        window.location.hash = link.getAttribute("href");
      } catch (err) {
        console.error("Havolani nusxalashda xatolik:", err);
      }
    });
  });
});
