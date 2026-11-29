// 1. Live search: hide game cards that don't match the typed text
const searchBox = document.getElementById("searchBox");
const cards = document.querySelectorAll(".game-card");
const noResult = document.getElementById("noResult");

searchBox.addEventListener("input", () => {
  const term = searchBox.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const show = card.textContent.toLowerCase().includes(term);
    card.classList.toggle("d-none", !show);
    if (show) visible++;
  });
  noResult.classList.toggle("d-none", visible > 0);
});

// 2. Form validation using Bootstrap's is-invalid / is-valid classes
const form = document.getElementById("joinForm");
const success = document.getElementById("success");

form.addEventListener("submit", event => {
  event.preventDefault();
  let ok = true;
  form.querySelectorAll("input[required], select[required]").forEach(field => {
    const valid = field.checkValidity();
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    if (!valid) ok = false;
  });
  success.classList.toggle("d-none", !ok);
  if (ok) { form.reset(); form.querySelectorAll(".is-valid").forEach(f => f.classList.remove("is-valid")); }
});
