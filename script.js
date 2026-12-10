// === PERSONAL LINKS: update these two values before publishing ===
const SITE_CONFIG = {
  discordInvite: "https://discord.gg/aSVNeeAkpQ", // Example: "https://discord.gg/your-invite"
  email: "phnxcode@proton.me"          // Example: "you@example.com"
};

document.getElementById("year").textContent = new Date().getFullYear();

const discordLink = document.getElementById("discord-link");
const discordSocial = document.getElementById("discord-social");
if (SITE_CONFIG.discordInvite) {
  discordLink.href = SITE_CONFIG.discordInvite;
  discordLink.target = "_blank";
  discordLink.rel = "noreferrer";
  discordSocial.href = SITE_CONFIG.discordInvite;
  discordSocial.target = "_blank";
  discordSocial.rel = "noreferrer";
}
if (SITE_CONFIG.email) {
  const emailHref = `mailto:${SITE_CONFIG.email}`;
  document.getElementById("email-social").href = emailHref;
  document.getElementById("email-label").textContent = SITE_CONFIG.email;
}

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Back-to-top visibility
const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

// Interactive cosmic nebula: pointer-responsive on desktop, gently animated on touch.
(() => {
  const canvas = document.getElementById("nebula");
  const ctx = canvas.getContext("2d", { alpha: true });
  const glow = document.querySelector(".cursor-glow");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  let width = 0, height = 0, dpr = 1, frame = 0;
  const pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 };
  const blobs = [
    { x: .18, y: .26, r: .34, hue: 258, speed: .00017, phase: .2 },
    { x: .78, y: .32, r: .31, hue: 190, speed: .00013, phase: 2.4 },
    { x: .54, y: .78, r: .28, hue: 300, speed: .00011, phase: 4.1 }
  ];
  function resize() {
    width = window.innerWidth; height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function move(x, y) {
    pointer.tx = x / Math.max(width, 1);
    pointer.ty = y / Math.max(height, 1);
    if (glow && !coarse) {
      glow.style.left = x + "px";
      glow.style.top = y + "px";
      glow.style.opacity = ".85";
    }
  }
  if (!coarse) {
    window.addEventListener("pointermove", e => move(e.clientX, e.clientY), { passive: true });
    window.addEventListener("pointerleave", () => { if (glow) glow.style.opacity = ".2"; });
  } else {
    window.addEventListener("touchmove", e => {
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }
  function draw() {
    frame++;
    pointer.x += (pointer.tx - pointer.x) * .035;
    pointer.y += (pointer.ty - pointer.y) * .035;
    ctx.clearRect(0, 0, width, height);
    blobs.forEach((b, i) => {
      const drift = reduced ? 0 : Math.sin(frame * b.speed + b.phase) * .035;
      const px = (b.x + (pointer.x - .5) * (.12 + i * .025)) * width;
      const py = (b.y + (pointer.y - .5) * (.10 + i * .02) + drift) * height;
      const radius = Math.max(width, height) * b.r;
      const gradient = ctx.createRadialGradient(px, py, 0, px, py, radius);
      gradient.addColorStop(0, `hsla(${b.hue}, 90%, 65%, .115)`);
      gradient.addColorStop(.38, `hsla(${b.hue}, 85%, 55%, .055)`);
      gradient.addColorStop(1, `hsla(${b.hue}, 80%, 50%, 0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    });
    if (!reduced) requestAnimationFrame(draw);
  }
  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
  if (reduced) window.addEventListener("pointermove", () => { frame++; draw(); }, { passive: true });
})();
