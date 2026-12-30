(function () {
  const lang = document.documentElement.lang === "en" ? "en" : "fr";
  const servicesGrid = document.getElementById("services-grid");
  const projectsGrid = document.getElementById("projects-grid");
  const filterBar = document.getElementById("project-filters");

  let allProjects = [];
  let activeFilter = "all";

  function renderServices(items) {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = items.map(s => `
      <article class="card">
        <span class="card-tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.summary}</p>
        <ul class="deliverables">
          ${s.deliverables.map(d => `<li>${d}</li>`).join("")}
        </ul>
      </article>
    `).join("");
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered = activeFilter === "all"
      ? allProjects
      : allProjects.filter(p => p.category === activeFilter);

    projectsGrid.innerHTML = filtered.map(p => {
      const title = lang === "en" ? p.title_en : p.title_fr;
      const context = lang === "en" ? p.context_en : p.context_fr;
      const execution = lang === "en" ? p.execution_en : p.execution_fr;
      const impact = lang === "en" ? p.impact_en : p.impact_fr;
      return `
        <article class="card">
          <h3>${title}</h3>
          <div class="stack">
            ${p.stack.map(t => `<span class="chip">${t}</span>`).join("")}
          </div>
          <div class="case-steps">
            <div><strong>${lang === "en" ? "Context:" : "Contexte :"}</strong> ${context}</div>
            <div><strong>${lang === "en" ? "Execution:" : "Mise en œuvre :"}</strong> ${execution}</div>
            <div><strong>${lang === "en" ? "Impact:" : "Impact :"}</strong> ${impact}</div>
          </div>
        </article>
      `;
    }).join("");
  }

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  }

  fetch("data/projects.json")
    .then(r => r.json())
    .then(data => {
      renderServices(data.services[lang] || data.services.fr);
      allProjects = data.projects || [];
      renderProjects();
    })
    .catch(() => {
      if (projectsGrid) {
        projectsGrid.innerHTML = `<p class="muted">${lang === "en" ? "Unable to load case studies." : "Impossible de charger les réalisations."}</p>`;
      }
    });

  // Contact form handler (FormSubmit with personal email + mailto fallback)
  const form = document.getElementById("contact-form");
  if (!form) return;
  const EMAIL = "guyramiranjato@gmail.com";
  const status = document.getElementById("form-status");
  const button = form.querySelector("button[type='submit']");
  const origLabel = button.textContent;

  function setStatus(msg, type) {
    status.textContent = msg;
    status.className = type || "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = lang === "en" ? "Sending…" : "Envoi…";
    setStatus("", "");

    fetch("https://formsubmit.co/ajax/" + EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(res => {
        if (String(res.success) !== "true") throw new Error(res.message || "Error");
        form.reset();
        setStatus(lang === "en" ? "Message sent. Thank you." : "Message envoyé. Merci pour votre prise de contact.", "ok");
      })
      .catch(() => {
        const subject = encodeURIComponent("Mission IT / Portfolio - " + (data.name || ""));
        const body = encodeURIComponent((data.message || "") + "\n\n" + (data.name || "") + " (" + (data.email || "") + ")");
        setStatus(lang === "en" ? "Direct send unavailable. " : "Envoi direct indisponible. ", "err");
        const a = document.createElement("a");
        a.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
        a.textContent = lang === "en" ? "Open email client" : "Envoyer par messagerie";
        a.style.textDecoration = "underline";
        status.appendChild(a);
      })
      .finally(() => {
        button.disabled = false;
        button.textContent = origLabel;
      });
  });
})();
