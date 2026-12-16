const artworks = [
  {
    id: 1, title: "Chromatic Reverie", category: "Surreal", date: "2026.01.12",
    tool: "Midjourney", generator: "MIDJOURNEY · V6",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1100&q=85",
    description: "An abstract study of color, motion, and impossible geometry.",
    prompt: "An abstract dreamscape made of flowing iridescent liquid forms, translucent sculptural ribbons, electric violet and cyan lighting, intricate reflections, cinematic composition, ultra-detailed digital art."
  },
  {
    id: 2, title: "The Quiet Observer", category: "Portrait", date: "2026.01.08",
    tool: "DALL·E", generator: "DALL·E",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85",
    description: "A character portrait built around atmosphere and expression.",
    prompt: "A cinematic editorial portrait, thoughtful expression, dramatic soft lighting, deep indigo shadows, subtle cyan rim light, atmospheric background, refined details, contemporary digital photography."
  },
  {
    id: 3, title: "Beyond the Horizon", category: "Sci-fi", date: "2025.12.29",
    tool: "Stable Diffusion", generator: "STABLE DIFFUSION",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1100&q=85",
    description: "A distant world suspended in a vast cosmic landscape.",
    prompt: "A monumental alien planet rising above a luminous horizon, delicate rings, distant stars and nebulae, atmospheric perspective, deep blue and violet palette, cinematic science fiction concept art."
  },
  {
    id: 4, title: "Emerald Afterglow", category: "Nature", date: "2025.12.18",
    tool: "Midjourney", generator: "MIDJOURNEY",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1100&q=85",
    description: "A quiet forest scene with an almost otherworldly atmosphere.",
    prompt: "An enchanted forest after rainfall, shafts of emerald light passing through towering trees, fine mist, reflective water, rich organic textures, tranquil cinematic atmosphere."
  },
  {
    id: 5, title: "Neon District", category: "Sci-fi", date: "2025.12.10",
    tool: "DALL·E", generator: "DALL·E",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=85",
    description: "A futuristic cityscape glowing after dark.",
    prompt: "A futuristic city at blue hour, towering architecture, luminous signage, wet reflective streets, atmospheric haze, magenta and cyan neon, wide cinematic composition, highly detailed environment concept art."
  },
  {
    id: 6, title: "Sculpted Light", category: "Surreal", date: "2025.11.26",
    tool: "Leonardo AI", generator: "LEONARDO AI",
    image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&w=1100&q=85",
    description: "An exploration of impossible forms and soft illumination.",
    prompt: "A surreal minimal sculpture formed from flowing polished metal and soft translucent glass, suspended in a dark studio, dramatic violet and ice-blue lighting, elegant composition, fine material detail."
  }
];

/* incase if the links didn't work!

const artworks = [
  {
    id: 1, title: "Chromatic Reverie", category: "Surreal", date: "2026.01.12",
    tool: "Midjourney", generator: "MIDJOURNEY · V6",
    image: "assets/images/chromatic-reverie.jpg",
    description: "An abstract study of color, motion, and impossible geometry.",
    prompt: "An abstract dreamscape made of flowing iridescent liquid forms, translucent sculptural ribbons, electric violet and cyan lighting, intricate reflections, cinematic composition, ultra-detailed digital art."
  },
  {
    id: 2, title: "The Quiet Observer", category: "Portrait", date: "2026.01.08",
    tool: "DALL·E", generator: "DALL·E",
    image: "assets/images/quiet-observer.jpg",
    description: "A character portrait built around atmosphere and expression.",
    prompt: "A cinematic editorial portrait, thoughtful expression, dramatic soft lighting, deep indigo shadows, subtle cyan rim light, atmospheric background, refined details, contemporary digital photography."
  },
  {
    id: 3, title: "Beyond the Horizon", category: "Sci-fi", date: "2025.12.29",
    tool: "Stable Diffusion", generator: "STABLE DIFFUSION",
    image: "assets/images/beyond-the-horizon.jpg",
    description: "A distant world suspended in a vast cosmic landscape.",
    prompt: "A monumental alien planet rising above a luminous horizon, delicate rings, distant stars and nebulae, atmospheric perspective, deep blue and violet palette, cinematic science fiction concept art."
  },
  {
    id: 4, title: "Emerald Afterglow", category: "Nature", date: "2025.12.18",
    tool: "Midjourney", generator: "MIDJOURNEY",
    image: "assets/images/emerald-afterglow.jpg",
    description: "A quiet forest scene with an almost otherworldly atmosphere.",
    prompt: "An enchanted forest after rainfall, shafts of emerald light passing through towering trees, fine mist, reflective water, rich organic textures, tranquil cinematic atmosphere."
  },
  {
    id: 5, title: "Neon District", category: "Sci-fi", date: "2025.12.10",
    tool: "DALL·E", generator: "DALL·E",
    image: "assets/images/neon-district.jpg",
    description: "A futuristic cityscape glowing after dark.",
    prompt: "A futuristic city at blue hour, towering architecture, luminous signage, wet reflective streets, atmospheric haze, magenta and cyan neon, wide cinematic composition, highly detailed environment concept art."
  },
  {
    id: 6, title: "Sculpted Light", category: "Surreal", date: "2025.11.26",
    tool: "Leonardo AI", generator: "LEONARDO AI",
    image: "assets/images/sculpted-light.jpg",
    description: "An exploration of impossible forms and soft illumination.",
    prompt: "A surreal minimal sculpture formed from flowing polished metal and soft translucent glass, suspended in a dark studio, dramatic violet and ice-blue lighting, elegant composition, fine material detail."
  }
];
*/

const grid = document.getElementById("galleryGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("artModal");
let activeFilter = "All";
let activeArtwork = null;

function cardTemplate(art) {
  return `
    <article class="art-card" tabindex="0" role="button" aria-label="View ${art.title}" data-id="${art.id}">
      <div class="art-card-image">
        <img src="${art.image}" alt="${art.title}" loading="lazy">
        <span class="art-category">${art.category.toUpperCase()}</span>
        <span class="view-art" aria-hidden="true">↗</span>
      </div>
      <div class="art-card-info">
        <div class="art-card-top"><h3>${art.title}</h3><span class="art-card-date">${art.date}</span></div>
        <p>${art.description}</p>
        <div class="card-footer"><span>✳ ${art.tool.toUpperCase()}</span><span>VIEW PROMPT ↗</span></div>
      </div>
    </article>`;
}

function renderGallery() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = artworks.filter(art => {
    const matchesCategory = activeFilter === "All" || art.category === activeFilter;
    const matchesSearch = `${art.title} ${art.category} ${art.description} ${art.prompt} ${art.tool}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
  grid.innerHTML = filtered.map(cardTemplate).join("");
  emptyState.hidden = filtered.length !== 0;
  document.getElementById("artworkCount").textContent = String(filtered.length).padStart(2, "0");
}

function openArtwork(id) {
  const art = artworks.find(item => item.id === Number(id));
  if (!art) return;
  activeArtwork = art;
  document.getElementById("modalImage").src = art.image;
  document.getElementById("modalImage").alt = art.title;
  document.getElementById("modalCategory").textContent = art.category.toUpperCase() + " / ARTWORK";
  document.getElementById("modalTitle").textContent = art.title;
  document.getElementById("modalDescription").textContent = art.description;
  document.getElementById("modalPrompt").textContent = art.prompt;
  document.getElementById("modalGenerator").textContent = art.generator;
  document.getElementById("modalDate").textContent = art.date;
  document.getElementById("modalTool").textContent = art.tool;
  modal.showModal();
}

grid.addEventListener("click", event => {
  const card = event.target.closest(".art-card");
  if (card) openArtwork(card.dataset.id);
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".art-card")) {
    event.preventDefault();
    openArtwork(event.target.dataset.id);
  }
});
searchInput.addEventListener("input", renderGallery);
filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterList.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
  renderGallery();
});
document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
document.getElementById("copyPrompt").addEventListener("click", async () => {
  if (!activeArtwork) return;
  try {
    await navigator.clipboard.writeText(activeArtwork.prompt);
    showToast("Prompt copied to clipboard");
  } catch {
    showToast("Clipboard access is unavailable in this browser");
  }
});
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("mobile-open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("mobile-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderGallery();
