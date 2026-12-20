const tools = [
  ["Card Studio", "Design and export polished card collections.", "billing", "gold"],
  ["Payment Manager", "Manage payment methods, refunds, and invoices.", "billing", "blue"],
  ["Account Recovery", "Recover access and protect the primary account.", "business", "gold"],
  ["Campaign Boost", "Promote campaigns and improve conversion.", "business", "gold"],
  ["Team Admin", "Remove inactive users from managed workspaces.", "business", "blue"],
  ["Member Invite", "Invite teammates to your organization.", "business", "blue"],
  ["Profile Extractor", "Collect selected profile details from links.", "pages", "gold"],
  ["Location Shield", "Change region and privacy settings securely.", "pages", "purple"],
  ["Activity Monitor", "Review account activity and login signals.", "pages", "purple"],
  ["Page Builder", "Create responsive pages with reusable blocks.", "pages", "gold"],
  ["Media Switch", "Upload media and switch across profiles.", "design", "gold"],
  ["Workspace Setup", "Create a workspace and invite your team.", "business", "blue"],
];

const grid = document.querySelector("#toolGrid");
const search = document.querySelector("#toolSearch");
const tabs = [...document.querySelectorAll(".tab")];
const toast = document.querySelector("#toast");

function renderTools(filter = "all", query = "") {
  grid.innerHTML = tools.map((tool, index) => {
    const [title, description, category, color] = tool;
    const matchesFilter = filter === "all" || category === filter;
    const matchesQuery = `${title} ${description} ${category}`.toLowerCase().includes(query.toLowerCase());
    if (!matchesFilter || !matchesQuery) return "";
    return `
      <article class="tool-card">
        <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
        <div class="art"><div class="cube ${color}"></div></div>
        <h2>${title}</h2>
        <p>${description}</p>
        <div class="card-footer">
          <span class="category">${category === "pages" ? "Pages" : category[0].toUpperCase() + category.slice(1)}</span>
          <button class="open-button" data-tool="${title}">Open</button>
        </div>
      </article>
    `;
  }).join("");
}

let activeFilter = "all";
renderTools();

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    renderTools(activeFilter, search.value);
  });
});

search.addEventListener("input", () => renderTools(activeFilter, search.value));

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search.focus();
  }
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".open-button");
  if (!button) return;
  toast.textContent = `${button.dataset.tool} opened`;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
});
