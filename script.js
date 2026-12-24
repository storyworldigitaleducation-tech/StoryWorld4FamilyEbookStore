const books = [...document.querySelectorAll(".book-card")];
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");
const emptyState = document.getElementById("emptyState");

function filterBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const type = typeFilter.value;
  let visible = 0;
  books.forEach(card => {
    const matchesText = card.dataset.title.toLowerCase().includes(query) ||
      card.innerText.toLowerCase().includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesType = type === "all" || card.dataset.type === type;
    const show = matchesText && matchesCategory && matchesType;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}
[searchInput, categoryFilter, typeFilter].forEach(el => el.addEventListener("input", filterBooks));

document.querySelectorAll("[data-jump-category]").forEach(link => {
  link.addEventListener("click", () => {
    categoryFilter.value = link.dataset.jumpCategory;
    filterBooks();
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("subscribeForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("subscriberEmail").value.trim();
  const subject = encodeURIComponent("StoryWorld newsletter subscription");
  const body = encodeURIComponent("Please add me to StoryWorld updates. My email address is: " + email);
  document.getElementById("subscribeMessage").textContent = "Your email app will open so you can send your subscription request.";
  window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
});
