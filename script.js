// ETERNAL - Animated Background

const effects = document.createElement("div");
effects.className = "eternal-effects";
document.body.prepend(effects);

const colors = ["#ff4568", "#ff963d", "#ad70ff", "#ff80b5"];

for (let i = 0; i < 55; i++) {
  const particle = document.createElement("span");
  particle.className = "eternal-particle";

  const size = Math.random() * 4 + 2;

  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = Math.random() * 100 + "%";
  particle.style.width = size + "px";
  particle.style.height = size + "px";
  particle.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  particle.style.animationDuration =
    (Math.random() * 9 + 6) + "s";

  particle.style.animationDelay =
    (Math.random() * 8) + "s";

  effects.appendChild(particle);
}

// نجوم زخرفية
const symbols = ["✦", "✧", "✶", "❀", "✺"];

for (let i = 0; i < 18; i++) {
  const star = document.createElement("span");

  star.className = "eternal-star";
  star.textContent = symbols[i % symbols.length];

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 5 + "s";

  effects.appendChild(star);
}

// ظهور البطاقات تدريجيًا
const cards = document.querySelectorAll(
  ".home-card, .member, .links-list a"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("eternal-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach(card => {
  card.classList.add("eternal-hidden");
  observer.observe(card);
});
// ===== ETERNAL NAVIGATION =====

// زر العودة للأعلى
const topButton = document.createElement("button");

topButton.className = "eternal-top";
topButton.innerHTML = "↑";
topButton.setAttribute("aria-label", "العودة للأعلى");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
  topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// شريط معلومات متحرك
const ribbon = document.createElement("div");
ribbon.className = "eternal-ribbon";
ribbon.innerHTML = `
  <span>✦ ETERNAL ORGANIZATION</span>
  <span>✧ VAYKON KINGDOM</span>
  <span>❀ FOREVER REMEMBERED</span>
`;

const header = document.querySelector("header");

if (header) {
  header.after(ribbon);
}
// ===== ETERNAL QUICK NAVIGATION =====

const sections = [
  { name: "الرئيسية", icon: "🏠", url: "index.html" },
  { name: "الإمبراطورية", icon: "👑", url: "empire.html" },
  { name: "الإدارة", icon: "⚖️", url: "admin.html" },
  { name: "النقابة", icon: "🛡️", url: "guild.html" },
  { name: "الملوك", icon: "⭐", url: "kings.html" },
  { name: "المسؤولون", icon: "🎗️", url: "officials.html" },
  { name: "الفروع", icon: "🔗", url: "links.html" }
];

const quickNav = document.createElement("nav");
quickNav.className = "eternal-quick-nav";

sections.forEach(section => {
  const link = document.createElement("a");
  link.href = section.url;
  link.innerHTML = `<span>${section.icon}</span><small>${section.name}</small>`;
  quickNav.appendChild(link);
});

const mainContent = document.querySelector("main");

if (mainContent) {
  mainContent.before(quickNav);
}
// ETERNAL PAGE TRANSITION

document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);

    if (
        url.origin === location.origin &&
        url.pathname !== location.pathname &&
        !link.target &&
        !link.hasAttribute('download')
    ) {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const destination = this.href;

            document.body.classList.add('page-exit');

            setTimeout(() => {
                location.href = destination;
            }, 250);
        });
    }
});
// ETERNAL LOADING INDICATOR

document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);

    if (
        url.origin === location.origin &&
        url.pathname !== location.pathname &&
        !link.target &&
        !link.hasAttribute('download')
    ) {
        link.addEventListener('click', function () {
            const loader = document.createElement('div');
            loader.id = 'eternal-loader';
            document.body.appendChild(loader);
        });
    }
});
// ETERNAL GLOBAL RANK POPUP SYSTEM

function createRankPopup() {
    if (document.getElementById("rankPopup")) return;

    const popup = document.createElement("div");
    popup.id = "rankPopup";
    popup.className = "rank-popup";

    popup.innerHTML = `
        <div class="rank-popup-box">
            <button class="rank-close" onclick="closeRank()">✕</button>
            <div id="popupIcon" class="popup-icon"></div>
            <h2 id="popupName"></h2>
            <h3 id="popupOwner"></h3>
            <p id="popupDescription"></p>
            <div class="popup-decoration">✦ ETERNAL ✦</div>
        </div>
    `;

    popup.addEventListener("click", function(event) {
        if (event.target === popup) closeRank();
    });

    document.body.appendChild(popup);
}

function showRank(card) {
    createRankPopup();

    const icon = card.querySelector("span")?.textContent || "✦";
    const name = card.querySelector("h3")?.textContent || "";
    const owner = card.querySelector("b")?.textContent || "";
    const description = card.querySelector("p")?.textContent || "";

    document.getElementById("popupIcon").textContent = icon;
    document.getElementById("popupName").textContent = name;
    document.getElementById("popupOwner").textContent = owner;
    document.getElementById("popupDescription").textContent = description;

    document.getElementById("rankPopup").classList.add("active");
}

function closeRank() {
    document.getElementById("rankPopup")?.classList.remove("active");
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closeRank();
});
// ETERNAL SIDE MENU SYSTEM

function toggleMenu() {
    const menu = document.getElementById("sideMenu");
    const overlay = document.getElementById("menuOverlay");

    if (!menu || !overlay) return;

    menu.classList.toggle("active");
    overlay.classList.toggle("active");
}
