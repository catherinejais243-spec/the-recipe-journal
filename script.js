const grid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const count = document.getElementById("recipeCount");
const empty = document.getElementById("emptyState");
const dialog = document.getElementById("recipeDialog");
const dialogContent = document.getElementById("dialogContent");
let activeCategory = "All";

function renderRecipes() {
  const term = searchInput.value.trim().toLowerCase();
  const shown = recipes.filter(recipe => {
    const categoryMatch = activeCategory === "All" || recipe.category === activeCategory;
    const textMatch = `${recipe.title} ${recipe.description} ${recipe.category}`.toLowerCase().includes(term);
    return categoryMatch && textMatch;
  });
  count.textContent = `${shown.length} ${shown.length === 1 ? "RECIPE" : "RECIPES"}`;
  empty.hidden = shown.length !== 0;
  grid.innerHTML = shown.map(recipe => {
    const index = recipes.indexOf(recipe);
    return `<article class="recipe-card" tabindex="0" role="button" aria-label="Open ${escapeHTML(recipe.title)}" data-index="${index}">
      <div class="card-image"><img src="${escapeHTML(recipe.image)}" alt="${escapeHTML(recipe.title)}" loading="lazy"></div>
      <div class="card-meta">${escapeHTML(recipe.category)} · ${escapeHTML(recipe.time)}</div>
      <h3>${escapeHTML(recipe.title)}</h3><p>${escapeHTML(recipe.description)}</p>
    </article>`;
  }).join("");
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function openRecipe(index) {
  const recipe = recipes[index];
  dialogContent.innerHTML = `<div class="dialog-body">
    <img src="${escapeHTML(recipe.image)}" alt="${escapeHTML(recipe.title)}">
    <p class="eyebrow">${escapeHTML(recipe.category)} · ${escapeHTML(recipe.time)}</p>
    <h2>${escapeHTML(recipe.title)}</h2>
    <p class="description">${escapeHTML(recipe.description)}</p>
    <div class="dialog-columns">
      <div><h3>Ingredients</h3><ul>${recipe.ingredients.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></div>
      <div><h3>Method</h3><ol>${recipe.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("")}</ol></div>
    </div></div>`;
  dialog.showModal();
}
grid.addEventListener("click", event => {
  const card = event.target.closest(".recipe-card");
  if (card) openRecipe(Number(card.dataset.index));
});
grid.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest(".recipe-card");
    if (card) { event.preventDefault(); openRecipe(Number(card.dataset.index)); }
  }
});
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderRecipes();
});
searchInput.addEventListener("input", renderRecipes);
document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
renderRecipes();
