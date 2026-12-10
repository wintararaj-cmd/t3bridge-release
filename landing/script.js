// Inline vector t3Bridge logo (zero external requests, works across all browsers & Render CDN)
const T3_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><defs><linearGradient id="t3Blue" x1="12" y1="24" x2="64" y2="104" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#245BFF"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient><linearGradient id="t3Pink" x1="40" y1="20" x2="104" y2="96" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F472B6"/><stop offset="50%" stop-color="#EC4899"/><stop offset="100%" stop-color="#7C3AED"/></linearGradient><linearGradient id="t3Cyan" x1="64" y1="24" x2="116" y2="104" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#67E8F9"/><stop offset="50%" stop-color="#245BFF"/><stop offset="100%" stop-color="#1E40AF"/></linearGradient></defs><path d="M14 106 L24 68 L42 74 L34 106 C33 109 30 110 26 110 H18 C15 110 13 108 14 106 Z" fill="url(#t3Blue)"/><path d="M114 106 L104 68 L86 74 L94 106 C95 109 98 110 102 110 H110 C113 110 115 108 114 106 Z" fill="url(#t3Cyan)"/><path d="M26 70 C24 44 46 24 68 28 C82 30 92 42 100 62 L84 68 C78 52 72 44 62 43 C48 42 40 54 42 70 Z" fill="url(#t3Pink)"/><path d="M52 44 C64 44 74 58 84 72 C94 84 104 82 106 66 L116 68 C113 94 94 100 76 84 C64 73 54 58 44 56 Z" fill="url(#t3Pink)"/><path d="M38 88 C20 88 10 72 10 54 C10 34 24 22 42 22 C54 22 62 30 68 40 L56 49 C51 41 47 37 40 37 C30 37 24 45 24 55 C24 66 31 73 40 73 C49 73 56 64 62 54 L73 62 C64 76 53 88 38 88 Z" fill="url(#t3Blue)"/><path d="M90 88 C108 88 118 72 118 54 C118 34 104 22 86 22 C74 22 66 30 60 40 L72 49 C77 41 81 37 88 37 C98 37 104 45 104 55 C104 66 97 73 88 73 C79 73 72 64 66 54 L55 62 C64 76 75 88 90 88 Z" fill="url(#t3Cyan)"/></svg>`;
const T3_LOGO_DATA_URI = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(T3_LOGO_SVG);

document.querySelectorAll("img.brand-logo").forEach((img) => {
  img.src = T3_LOGO_DATA_URI;
});
document.querySelectorAll("image.svg-brand-logo").forEach((el) => {
  el.setAttribute("href", T3_LOGO_DATA_URI);
  el.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", T3_LOGO_DATA_URI);
});
const fav = document.querySelector('link[rel="icon"]');
if (fav) fav.href = T3_LOGO_DATA_URI;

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
