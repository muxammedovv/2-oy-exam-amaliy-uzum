const cardBox = document.querySelector(".card-box");
const allCards = [...document.querySelectorAll(".card")];

function toggleMenu() {
  document.body.classList.toggle("menu-open");
}

function searchCards() {
  const input = document.querySelector(".inp-header").value.toLowerCase();
  let type = "";

  if (input === "telefon") type = "phone";
  else if (input === "kompyuter") type = "computer";
  else if (input === "mebel") type = "mebel";
  else if (input === "sport") type = "sport";

  const filtered = allCards.filter((card) =>
    card.outerHTML.includes(`${type}`),
  );

  cardBox.innerHTML = filtered.map((card) => card.outerHTML).join("");
}
