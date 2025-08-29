async function loadData() {
  const res = await fetch("scp_data.json");
  data = await res.json();
  renderCatalogue(data);
}

function renderCatalogue(list) {
  catalogue.innerHTML = "";
  list.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.images[0] || ''}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p><strong>Class:</strong> ${item.objectClass}</p>
      <p>${item.description.substring(0, 80)}...</p>
    `;
    card.addEventListener("click", () => showDetail(item));
    catalogue.appendChild(card);
  });
}

function showDetail(item) {
  titleEl.textContent = item.title;
  classEl.textContent = item.objectClass;
  containmentEl.textContent = item.containment;
  descEl.textContent = item.description;
  imagesEl.innerHTML = item.images.map(img => `<img src="${img}" alt="">`).join("");
  modal.classList.remove("hidden");
  catalogue.style.display = "none";
}

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  catalogue.style.display = "grid";
});

backBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  catalogue.style.display = "grid";
});

searchBox.addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  const filtered = data.filter(d =>
    d.title.toLowerCase().includes(q) ||
    d.objectClass.toLowerCase().includes(q) ||
    d.description.toLowerCase().includes(q)
  );
  renderCatalogue(filtered);
});

loadData();
