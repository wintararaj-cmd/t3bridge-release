// Transparent t3Bridge logo (PNG works in <img>, SVG <image>, and Render CDN without nested SVG restrictions)
const T3_LOGO_LOCAL = "https://raw.githubusercontent.com/wintararaj-cmd/t3bridge/main/landing/logo.png";

document.querySelectorAll("img.brand-logo").forEach((img) => {
  img.src = T3_LOGO_LOCAL;
});

document.querySelectorAll("image.svg-brand-logo").forEach((el) => {
  el.setAttribute("href", T3_LOGO_LOCAL);
  el.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", T3_LOGO_LOCAL);
});

const fav = document.querySelector('link[rel="icon"]');
if (fav) fav.href = T3_LOGO_LOCAL;

// Mobile navigation toggle
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Copy T3 Hub repository URL button
const copyUrlBtn = document.getElementById("copyUrlBtn");
const t3hubUrl = document.getElementById("t3hubUrl");

if (copyUrlBtn && t3hubUrl) {
  copyUrlBtn.addEventListener("click", async () => {
    const text = t3hubUrl.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      copyUrlBtn.textContent = "Copied!";
      setTimeout(() => {
        copyUrlBtn.textContent = "Copy";
      }, 1800);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(t3hubUrl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
      copyUrlBtn.textContent = "Copied!";
      setTimeout(() => {
        copyUrlBtn.textContent = "Copy";
      }, 1800);
    }
  });
}
