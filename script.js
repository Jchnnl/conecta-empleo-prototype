const segmentData = {
  student: {
    title: "Da el primer paso en tu carrera",
    welcome: "Encuentra prácticas y oportunidades para comenzar tu vida profesional.",
    quick: [
      ["▤", "Mejorar mi CV", "Prepara un perfil atractivo"],
      ["⌕", "Buscar prácticas", "Explora puestos iniciales"],
      ["☆", "Preparar entrevista", "Practica antes de postular"]
    ],
    listTitle: "Oportunidades para comenzar",
    aiTitle: "Asistente para tu CV",
    aiDescription: "Recibe sugerencias para presentar mejor tus conocimientos y experiencias.",
    suggestion: "Tu perfil puede destacar más si resaltas tus proyectos académicos, herramientas que dominas y habilidades transferibles.",
    jobs: [
      ["Practicante de Marketing", "Impulsa Digital", "Remoto · Medio tiempo", "Sin experiencia", "Marketing"],
      ["Asistente de Diseño UX", "Nexo Creativo", "Híbrido · Prácticas", "Portafolio deseable", "Diseño"],
      ["Auxiliar de Datos", "DataLab", "Presencial · Prácticas", "Excel básico", "Tecnología"]
    ]
  },
  professional: {
    title: "Encuentra una oportunidad a tu nivel",
    welcome: "Compara propuestas laborales y prioriza lo que más valoras en tu carrera.",
    quick: [
      ["▤", "Comparar ofertas", "Evalúa condiciones laborales"],
      ["▣", "Actualizar perfil", "Destaca tu experiencia"],
      ["↗", "Explorar liderazgo", "Descubre nuevos retos"]
    ],
    listTitle: "Oportunidades destacadas",
    aiTitle: "Comparador inteligente",
    aiDescription: "Analiza oportunidades según tus prioridades profesionales.",
    suggestion: "Al comparar ofertas, considera remuneración, beneficios, modalidad, responsabilidades y posibilidades de crecimiento.",
    jobs: [
      ["Product Manager", "Norte Digital", "Híbrido · Tiempo completo", "5 años de experiencia", "Producto"],
      ["Jefe de Operaciones", "Grupo Horizonte", "Presencial · Tiempo completo", "Liderazgo de equipos", "Operaciones"],
      ["Consultor Senior", "Soluciones Andinas", "Remoto · Tiempo completo", "Gestión de proyectos", "Consultoría"]
    ]
  },
  career: {
    title: "Tu experiencia puede abrir nuevos caminos",
    welcome: "Identifica tus habilidades y descubre cómo llevarlas a un nuevo sector.",
    quick: [
      ["◎", "Identificar habilidades", "Reconoce lo que ya sabes"],
      ["▣", "Explorar cursos", "Cierra brechas de conocimiento"],
      ["⌁", "Crear ruta profesional", "Organiza tu transición"]
    ],
    listTitle: "Rutas y oportunidades sugeridas",
    aiTitle: "Asistente de transición",
    aiDescription: "Descubre cómo aprovechar tus habilidades en un nuevo campo.",
    suggestion: "Tus capacidades de organización, comunicación y análisis pueden ser útiles en distintos sectores. Identifica cuáles quieres fortalecer.",
    jobs: [
      ["Analista de Experiencia", "Conecta Servicios", "Híbrido · Tiempo completo", "Habilidades transferibles", "Servicio"],
      ["Coordinador de Proyectos", "Progreso Perú", "Remoto · Tiempo completo", "Organización y liderazgo", "Proyectos"],
      ["Asistente de Operaciones Digitales", "NovaTech", "Híbrido · Tiempo completo", "Capacitación disponible", "Tecnología"]
    ]
  }
};

const quickGrid = document.getElementById("quickGrid");
const opportunityList = document.getElementById("opportunityList");
const segmentSelect = document.getElementById("segmentSelect");
const toast = document.getElementById("toast");
let activeSegment = "student";
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderSegment(key) {
  activeSegment = key;
  const data = segmentData[key];
  document.getElementById("welcomeTitle").textContent = data.title;
  document.getElementById("welcomeText").textContent = data.welcome;
  document.getElementById("listTitle").textContent = data.listTitle;
  document.getElementById("aiTitle").textContent = data.aiTitle;
  document.getElementById("aiDescription").textContent = data.aiDescription;
  document.getElementById("aiSuggestion").textContent = data.suggestion;

  quickGrid.innerHTML = data.quick.map((item, index) => `
    <button class="quick-card" type="button" data-quick="${index}">
      <span class="quick-icon" aria-hidden="true">${item[0]}</span>
      <span><strong>${item[1]}</strong><small>${item[2]}</small></span>
    </button>`).join("");

  opportunityList.innerHTML = data.jobs.map((job, index) => `
    <article class="job-card">
      <div class="job-main">
        <div class="company-logo" aria-hidden="true">${job[0].charAt(0)}</div>
        <div>
          <h3>${job[0]}</h3>
          <div class="job-meta">${job[1]}<br>${job[2]}</div>
          <div class="tag-row"><span class="tag">${job[3]}</span><span class="tag">${job[4]}</span></div>
        </div>
      </div>
      <div class="job-side">
        <button class="save-btn" type="button" aria-label="Guardar ${job[0]}" title="Guardar oportunidad">♡</button>
        <button class="btn btn-outline apply-btn" type="button" data-job="${index}">Ver detalle</button>
      </div>
    </article>`).join("");
}

segmentSelect.addEventListener("change", event => renderSegment(event.target.value));

quickGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-quick]");
  if (!button) return;
  const item = segmentData[activeSegment].quick[Number(button.dataset.quick)];
  notify(`Has seleccionado: ${item[1]}. Esta acción es una demostración del prototipo.`);
});

opportunityList.addEventListener("click", event => {
  const save = event.target.closest(".save-btn");
  const detail = event.target.closest(".apply-btn");
  if (save) {
    save.classList.toggle("saved");
    save.textContent = save.classList.contains("saved") ? "♥" : "♡";
    notify(save.classList.contains("saved") ? "Oportunidad guardada." : "Oportunidad quitada de guardados.");
  }
  if (detail) notify("Detalle de oportunidad: prototipo de navegación.");
});

document.getElementById("recommendButton").addEventListener("click", () => {
  notify("Recomendación mostrada. Revísala y decide si deseas utilizarla.");
});

const dialog = document.getElementById("criteriaDialog");
document.getElementById("editButton").addEventListener("click", () => dialog.showModal());
document.getElementById("criteriaForm").addEventListener("submit", event => {
  if (event.submitter && event.submitter.id === "saveCriteria") {
    event.preventDefault();
    const interest = document.getElementById("interestInput").value.trim();
    const modality = document.getElementById("modalitySelect").value;
    dialog.close();
    notify(`Preferencias guardadas: ${interest || "sin área especificada"} · ${modality}.`);
  }
});

document.getElementById("searchButton").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  notify(query ? `Buscando: ${query} (demostración).` : "Escribe algo para comenzar la búsqueda.");
});
document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("searchButton").click();
});
document.getElementById("showAllButton").addEventListener("click", () => notify("Mostrando las oportunidades disponibles en este prototipo."));
document.querySelector(".profile-chip").addEventListener("click", () => notify("Sección de perfil: demostración."));
document.querySelector(".icon-btn[aria-label='Notificaciones']").addEventListener("click", () => notify("No tienes notificaciones nuevas."));

renderSegment(activeSegment);
