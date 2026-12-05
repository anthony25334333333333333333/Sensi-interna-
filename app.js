const products = [
  { id: "semana", title: "Plan semanal sin enredos", category: "Organización", type: "Plantilla editable", description: "Un espacio sencillo para ordenar prioridades, pendientes y tiempo de enfoque.", tone: "art-sage", label: "Organiza tu semana", tag: "PLAN DE 7 DÍAS", features: ["Plan semanal", "Lista de prioridades", "Editable"] },
  { id: "presupuesto", title: "Presupuesto para tu proyecto", category: "Negocio", type: "Hoja de cálculo", description: "Lleva tus costos, ingresos y próximos pasos en un mismo lugar.", tone: "art-peach", label: "Números más claros", tag: "EN ORDEN", features: ["Control de gastos", "Seguimiento mensual", "Editable"] },
  { id: "curriculum", title: "Currículum claro y directo", category: "Carrera", type: "Documento editable", description: "Una estructura limpia para presentar tu experiencia con confianza.", tone: "art-lavender", label: "Tu experiencia", tag: "A TU MANERA", features: ["Secciones guiadas", "Diseño legible", "Editable"] },
  { id: "reunion", title: "Reuniones que avanzan", category: "Organización", type: "Guía práctica", description: "Prepara objetivos, acuerdos y tareas para aprovechar cada reunión.", tone: "art-yellow", label: "Reunión útil", tag: "ENFOQUE", features: ["Agenda", "Acuerdos", "Seguimiento"] },
  { id: "marca", title: "Kit de inicio para tu negocio", category: "Negocio", type: "Guía + plantillas", description: "Ideas para ordenar lo esencial antes de dar el siguiente paso.", tone: "art-blue", label: "Tu negocio", tag: "PRIMEROS PASOS", features: ["Guía inicial", "Lista de tareas", "Editable"] },
  { id: "metas", title: "Metas pequeñas, avances reales", category: "Carrera", type: "Cuaderno digital", description: "Convierte una meta grande en pasos concretos que puedas sostener.", tone: "art-rose", label: "Un paso hoy", tag: "POCO A POCO", features: ["Plan de acción", "Revisión semanal", "Editable"] }
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#product-dialog");
let activeCategory = "Todos";

function artMarkup(product) {
  return `<div class="product-art ${product.tone}" aria-hidden="true"><div class="mini-sheet"><span>SENSI · RECURSOS</span><strong>${product.label}</strong><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line" style="width:68%"></div><div class="mini-tag">${product.tag}</div></div></div>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
    const searchable = `${product.title} ${product.category} ${product.type} ${product.description}`.toLocaleLowerCase("es");
    return matchesCategory && searchable.includes(query);
  });
  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      ${artMarkup(product)}
      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-title">${product.title}</h3>
        <p class="card-description">${product.description}</p>
        <div class="card-footer"><span class="file-type">${product.type}</span><button class="details-button" data-product="${product.id}" aria-label="Ver detalles de ${product.title}">Ver detalles <span aria-hidden="true">→</span></button></div>
      </div>
    </article>`).join("");
  emptyState.hidden = visible.length > 0;
}

function showProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  document.querySelector("#dialog-art").innerHTML = artMarkup(product);
  document.querySelector("#dialog-category").textContent = product.category;
  document.querySelector("#dialog-title").textContent = product.title;
  document.querySelector("#dialog-description").textContent = product.description;
  document.querySelector("#dialog-meta").innerHTML = product.features.map((feature) => `<span class="meta-pill">${feature}</span>`).join("");
  dialog.showModal();
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    renderProducts();
  });
});
searchInput.addEventListener("input", renderProducts);
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) showProduct(button.dataset.product);
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
