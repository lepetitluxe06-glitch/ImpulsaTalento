(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     A. BASE DE DATOS SIMULADA PARA LOS 3 PERFILES Y CATÁLOGO
     ---------------------------------------------------------------------- */
  const PROFILES_DATA = {
    student: {
      id: "student",
      initials: "CM",
      name: "Camila Mendoza",
      badge: "Perfil 1 • Alumno Universitario",
      aiTitle: "IA Recomendadora Académica",
      aiModeDesc: "Cruza tu ciclo académico, carrera y cursos actuales con vacantes trainee/prácticas.",
      fields: {
        career: {
          label: "Carrera universitaria",
          type: "select",
          value: "Ingeniería de Sistemas",
          options: ["Ingeniería de Sistemas", "Administración y Negocios", "Diseño Digital"]
        },
        cycle: {
          label: "Ciclo académico actual",
          type: "select",
          value: "7° Ciclo",
          options: ["5° Ciclo", "7° Ciclo", "9° Ciclo"]
        },
        availability: {
          label: "Disponibilidad horaria (estudio/familia)",
          type: "select",
          value: "Tardes (30h/sem) • Flexible en exámenes",
          options: [
            "Tardes (30h/sem) • Flexible en exámenes",
            "Mañanas (20h/sem) • Híbrido",
            "Fines de semana y asíncrono"
          ]
        }
      },
      baseSkills: ["SQL Básico", "Python", "Excel Intermedio", "Trabajo en equipo"],
      roadmap: [
        {
          step: 1,
          tag: "Empieza por aquí",
          title: "Modelado de Datos y SQL Aplicado",
          why: "Cubre el 80% de pruebas técnicas en prácticas de analítica y desarrollo."
        },
        {
          step: 2,
          tag: "Luego esto",
          title: "Control de Versiones (Git) y Metodologías Ágiles",
          why: "Requisito indispensable para integrarte a células de trabajo junior."
        },
        {
          step: 3,
          tag: "Consolidación",
          title: "Portafolio con 1 Proyecto Integrador Real",
          why: "Compensa la falta de experiencia laboral previa frente a reclutadores."
        }
      ]
    },

    pro: {
      id: "pro",
      initials: "DR",
      name: "Diego Rojas",
      badge: "Perfil 2 • Profesional Activo",
      aiTitle: "IA Filtradora por Nivel y Trayectoria",
      aiModeDesc: "Filtra roles y certificaciones según tu seniority, experiencia acumulada y proyección salarial.",
      fields: {
        career: {
          label: "Especialidad / Carrera",
          type: "select",
          value: "Analista de Operaciones y Procesos",
          options: [
            "Analista de Operaciones y Procesos",
            "Desarrollo de Software",
            "Marketing y Producto Digital"
          ]
        },
        seniority: {
          label: "Nivel y experiencia laboral",
          type: "select",
          value: "Semi-Senior (4 años de exp.)",
          options: [
            "Junior (1-2 años de exp.)",
            "Semi-Senior (4 años de exp.)",
            "Senior (7+ años de exp.)"
          ]
        },
        availability: {
          label: "Disponibilidad para formación/rol",
          type: "select",
          value: "Nocturno (19:00 - 21:30) y Sábados",
          options: [
            "Nocturno (19:00 - 21:30) y Sábados",
            "100% Asíncrono a tu ritmo",
            "Jornada completa con modalidad remota"
          ]
        }
      },
      baseSkills: ["Gestión de KPIs", "Lean Six Sigma Yellow", "Power BI", "Liderazgo de células"],
      roadmap: [
        {
          step: 1,
          tag: "Empieza por aquí",
          title: "Certificación en Product Ownership & Gestión Ágil",
          why: "Te habilita para saltar de ejecución operativa a liderazgo de producto."
        },
        {
          step: 2,
          tag: "Luego esto",
          title: "Analítica Prescriptiva para Toma de Decisiones",
          why: "Diferenciador clave evaluado en promociones a nivel Senior."
        },
        {
          step: 3,
          tag: "Proyección",
          title: "Gestión Presupuestaria y ROI de Proyectos",
          why: "Cierra la brecha ejecutiva para jefaturas de área."
        }
      ]
    },

    pivot: {
      id: "pivot",
      initials: "LV",
      name: "Lucía Valdivia",
      badge: "Perfil 3 • Cambio de Trayectoria",
      aiTitle: "IA de Transferencia de Competencias",
      aiModeDesc: "Detecta habilidades que ya dominas en tu ocupación actual y las conecta con nuevas carreras.",
      fields: {
        career: {
          label: "Carrera o trabajo previo realizado",
          type: "select",
          value: "Docencia y Coordinación Educativa (6 años)",
          options: [
            "Docencia y Coordinación Educativa (6 años)",
            "Atención al Cliente y Ventas Retail (5 años)",
            "Contabilidad y Auditoría Administrativa (7 años)"
          ]
        },
        targetArea: {
          label: "Ruta destino de interés",
          type: "select",
          value: "Diseño UX / Investigación de Usuarios",
          options: [
            "Diseño UX / Investigación de Usuarios",
            "Gestión de Talento y Capacitación Corporativa",
            "Analítica de Negocios (BI)"
          ]
        },
        availability: {
          label: "Conciliación laboral y familiar",
          type: "select",
          value: "Fines de semana + 6h asíncronas",
          options: [
            "Fines de semana + 6h asíncronas",
            "Tardes después de las 18:00h",
            "Dedicación intensiva medio tiempo"
          ]
        }
      },
      baseSkills: ["Comunicación empática", "Síntesis de información", "Facilitación de grupos", "Planificación curricular"],
      roadmap: [
        {
          step: 1,
          tag: "Empieza por aquí",
          title: "Fundamentos de UX Research y Arquitectura de Información",
          why: "Aprovecha directamente tu experiencia entrevistando y evaluando personas."
        },
        {
          step: 2,
          tag: "Luego esto",
          title: "Prototipado Interactivo y Pruebas de Usabilidad",
          why: "Traduce tu capacidad didáctica en flujos digitales claros."
        },
        {
          step: 3,
          tag: "Inserción",
          title: "Caso de Estudio Aplicado (Reconversión)",
          why: "Demuestra competencias transferibles sin empezar desde cero."
        }
      ]
    }
  };

  /* Catálogo unificado de Puestos y Certificaciones adaptables por perfil */
  const CATALOG_ITEMS = [
    // --- ITEMS PERFIL 1: ALUMNO UNIVERSITARIO ---
    {
      id: "st-job-1",
      profile: "student",
      type: "job",
      typeLabel: "Puesto • Prácticas Preprofesionales",
      title: "Practicante de Analítica de Datos y BI",
      org: "Banco Pacífico Digital • Área de Inteligencia Comercial",
      duration: "6 meses (renovable)",
      modality: "Híbrido (2 días oficina / 3 remoto)",
      cost: "Subvención: $480 / mes + seguro",
      recognition: "Convenio universitario oficial + línea de carrera",
      schedule: "Lun a Vie • 14:00 a 19:00 (30h/sem, permiso en parciales)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (4/4)",
      reqDetail: "Tu 7° ciclo en Ingeniería de Sistemas y SQL Básico cubren el perfil.",
      matchScore: 94,
      aiReason: "Encaje 94%: Tu curso actual de Base de Datos y dominio de SQL/Excel permiten cubrir el 100% de las tareas de reportería desde la semana 1.",
      transferSkills: ["SQL Básico", "Excel Intermedio", "Capacidad analítica"]
    },
    {
      id: "st-cert-1",
      profile: "student",
      type: "cert",
      typeLabel: "Certificación • Puente Técnico",
      title: "Certificación en Cloud & DevOps Fundamentals",
      org: "Instituto Tecnológico Alianza & AWS Academy",
      duration: "8 semanas (48 horas)",
      modality: "100% Online (Clases grabadas + mentoría)",
      cost: "Beca 80% estudiante: $45 pago único",
      recognition: "Insignia digital verificable + 2 créditos electivos",
      schedule: "Asíncrono + Sábados 10:00 a 12:00 (Compatible con clases)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (Sin brecha)",
      reqDetail: "Requiere fundamentos de programación (ya aprobados en tu ciclo).",
      matchScore: 89,
      aiReason: "Recomendado para tu 7° ciclo: Cierra la brecha de despliegue en la nube antes de postular a puestos Trainee en 8° ciclo.",
      transferSkills: ["Python", "Lógica de programación"]
    },
    {
      id: "st-job-2",
      profile: "student",
      type: "job",
      typeLabel: "Puesto • Trainee Junior",
      title: "Trainee de Desarrollo Full-Stack",
      org: "NubeSoluciones Tech",
      duration: "12 meses (Contrato de formación)",
      modality: "Remoto",
      cost: "Remuneración: $720 / mes",
      recognition: "Certificación interna Full-Stack + contratación indefinida",
      schedule: "Lun a Vie • 09:00 a 17:00 (Requiere disponibilidad completa)",
      reqStatus: "gap",
      reqLabel: "Te falta 1 requisito: Disponibilidad / React",
      reqDetail: "Exige 8° ciclo concluido o disponibilidad de 40h semanales.",
      matchScore: 76,
      aiReason: "Buen encaje técnico (76%), pero el horario cruza con tus clases actuales. Sugerimos postular al finalizar el ciclo.",
      transferSkills: ["Python", "SQL Básico"]
    },

    // --- ITEMS PERFIL 2: PROFESIONAL ---
    {
      id: "pr-job-1",
      profile: "pro",
      type: "job",
      typeLabel: "Puesto • Nivel Semi-Senior / Lead",
      title: "Product Owner de Operaciones Digitales",
      org: "Logística Andina Corp",
      duration: "Contrato indefinido",
      modality: "Híbrido (Flexible por objetivos)",
      cost: "Salario: $2,400 - $2,850 / mes + bono",
      recognition: "Posición de liderazgo con equipo de 6 personas",
      schedule: "Lun a Vie • 09:00 a 18:00 (Horario flexible de entrada)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (Perfil compatible)",
      reqDetail: "Tus 4 años en Operaciones, KPIs y Power BI coinciden con el rol.",
      matchScore: 92,
      aiReason: "Filtrado por nivel Semi-Senior: Incremento salarial estimado del +28% capitalizando tu experiencia previa en procesos Lean.",
      transferSkills: ["Gestión de KPIs", "Lean Six Sigma Yellow", "Power BI"]
    },
    {
      id: "pr-cert-1",
      profile: "pro",
      type: "cert",
      typeLabel: "Certificación • Especialización Ejecutiva",
      title: "Certificación Internacional en Agile Product Management",
      org: "Escuela de Posgrado & Scrum Alliance",
      duration: "10 semanas (60 horas)",
      modality: "Online en vivo (Sesiones grabadas)",
      cost: "$390 (Financiable en 3 cuotas sin interés)",
      recognition: "Acreditación internacional con examen incluido",
      schedule: "Martes y Jueves • 19:30 a 21:30 (Ideal post-jornada laboral)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (Experiencia validada)",
      reqDetail: "Exige mínimo 2 años de experiencia laboral (tienes 4 años).",
      matchScore: 95,
      aiReason: "Alta prioridad para tu ascenso a Senior: Horario nocturno sin cruce laboral y valida formalmente tu liderazgo de células.",
      transferSkills: ["Liderazgo de células", "Gestión de KPIs"]
    },
    {
      id: "pr-job-2",
      profile: "pro",
      type: "job",
      typeLabel: "Puesto • Nivel Senior",
      title: "Gerente de Transformación y Arquitectura de Procesos",
      org: "Grupo Financiero Horizonte",
      duration: "Contrato indefinido",
      modality: "Presencial / Híbrido ejecutivo",
      cost: "Salario: $3,600 / mes",
      recognition: "Dirección de área corporativa",
      schedule: "Lun a Vie • Tiempo completo + disponibilidad viajes",
      reqStatus: "gap",
      reqLabel: "Te falta 1 requisito: 6+ años de experiencia",
      reqDetail: "Solicita 6 años liderando presupuestos y certificación PMP o Agile.",
      matchScore: 78,
      aiReason: "Compatible con tu carrera, pero requiere 2 años adicionales de experiencia o completar la Certificación Agile primero.",
      transferSkills: ["Lean Six Sigma Yellow", "Gestión de KPIs"]
    },

    // --- ITEMS PERFIL 3: CAMBIO DE TRAYECTORIA ---
    {
      id: "pv-cert-1",
      profile: "pivot",
      type: "cert",
      typeLabel: "Certificación • Reconversión Acelerada",
      title: "Programa de Especialización en UX Research & Diseño Centrado en Personas",
      org: "Academia de Diseño & Innovación Pública",
      duration: "12 semanas (72 horas)",
      modality: "Online + Taller práctico sabatino",
      cost: "$280 (Fondo de reconversión laboral disponible)",
      recognition: "Certificado profesional + 2 proyectos reales en portafolio",
      schedule: "Sábados 09:00 a 13:00 + 4h asíncronas (Conciliación familiar)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (Sin código previo)",
      reqDetail: "Valida tu experiencia en comunicación, diagnóstico y facilitación.",
      matchScore: 96,
      aiReason: "Puente de habilidades 96%: Tu experiencia en docencia equivale directamente a entrevistas de usuario, síntesis de hallazgos y testeo.",
      transferSkills: ["Comunicación empática", "Facilitación de grupos", "Síntesis de información"]
    },
    {
      id: "pv-job-1",
      profile: "pivot",
      type: "job",
      typeLabel: "Puesto • Inserción por Competencias Transferibles",
      title: "Especialista Junior en UX Research & Service Design",
      org: "SaludConecta Digital",
      duration: "Contrato indefinido (con mentoría inicial)",
      modality: "Remoto (4 días/semana opción flexible)",
      cost: "Salario: $1,350 / mes",
      recognition: "Programa oficial de talento diverso y reconversión",
      schedule: "Lun a Vie • 09:00 a 16:30 (Horario continuo compatible con familia)",
      reqStatus: "ok",
      reqLabel: "Cumples requisitos (Perfil transferible)",
      reqDetail: "Valoran trayectoria previa en educación o salud por empatía con usuarios.",
      matchScore: 91,
      aiReason: "No partes de cero: 4 de tus 5 habilidades docentes actuales (escucha activa, estructuración y evaluación) son el núcleo de este puesto.",
      transferSkills: ["Planificación curricular", "Comunicación empática", "Síntesis de información"]
    },
    {
      id: "pv-job-2",
      profile: "pivot",
      type: "job",
      typeLabel: "Puesto • Ruta Alternativa Afín",
      title: "Learning Experience Designer (Diseño Instruccional Digital)",
      org: "EdTech Latinoamérica",
      duration: "Contrato indefinido",
      modality: "100% Remoto",
      cost: "Salario: $1,500 / mes",
      recognition: "Rol puente entre educación y tecnología",
      schedule: "Asíncrono por entregables (Alta flexibilidad horaria)",
      reqStatus: "gap",
      reqLabel: "Te falta 1 requisito: Herramienta de autoría (Articulate/Figma)",
      reqDetail: "Dominas la pedagogía, solo falta acreditar manejo básico de Figma.",
      matchScore: 88,
      aiReason: "Transición natural con 88% de coincidencia: Aprovecha el 100% de tus 6 años en educación sumando herramientas digitales.",
      transferSkills: ["Planificación curricular", "Facilitación de grupos"]
    }
  ];

  /* ----------------------------------------------------------------------
     B. ESTADO CENTRAL DE LA APLICACIÓN
     ---------------------------------------------------------------------- */
  const state = {
    activeProfile: "student",
    filterType: "all",
    selectedForCompare: ["st-job-1", "st-cert-1"],
    showCompareTable: true,
    aiConsent: true,
    enrollment: {
      itemId: "st-job-1",
      step: 1,
      totalSteps: 4,
      completed: false,
      formData: {
        scheduleChoice: "",
        motivation: "",
        acknowledgeGap: false
      }
    }
  };

  /* ----------------------------------------------------------------------
     C. UTILIDADES DE ACCESIBILIDAD Y RENDERIZADO
     ---------------------------------------------------------------------- */
  function announce(message) {
    const el = document.getElementById("live-announcer");
    if (el) {
      el.textContent = "";
      setTimeout(() => { el.textContent = message; }, 50);
    }
  }

  function getCurrentItems() {
    return CATALOG_ITEMS.filter(item => item.profile === state.activeProfile);
  }

  /* ----------------------------------------------------------------------
     D. RENDERIZADO COLUMNA IZQUIERDA (PERFIL + RUTA PRIORIZADA)
     ---------------------------------------------------------------------- */
  function renderLeftColumn() {
    const profile = PROFILES_DATA[state.activeProfile];
    const container = document.getElementById("profile-panel-body");

    let fieldsHtml = "";
    Object.entries(profile.fields).forEach(([key, field]) => {
      const optionsHtml = field.options.map(opt =>
        `<option value="${opt}" ${opt === field.value ? "selected" : ""}>${opt}</option>`
      ).join("");

      fieldsHtml += `
        <div class="form-group">
          <label for="field-${key}">${field.label}</label>
          <select id="field-${key}" class="form-control" data-field-key="${key}">
            ${optionsHtml}
          </select>
        </div>
      `;
    });

    const skillsHtml = profile.baseSkills.map(s => `<span class="chip">✓ ${s}</span>`).join("");

    container.innerHTML = `
      <div class="user-summary">
        <div class="avatar-circle" aria-hidden="true">${profile.initials}</div>
        <div class="user-meta">
          <h2>${profile.name}</h2>
          <span class="user-role-tag">${profile.badge}</span>
        </div>
      </div>
      ${fieldsHtml}
      <div class="form-group">
        <label>Competencias base validadas</label>
        <div class="skills-chips">${skillsHtml}</div>
      </div>
    `;

    container.querySelectorAll("select").forEach(select => {
      select.addEventListener("change", (e) => {
        const key = e.target.dataset.fieldKey;
        PROFILES_DATA[state.activeProfile].fields[key].value = e.target.value;
        renderRightAI();
        renderCenterCatalog();
        announce(`Perfil actualizado: ${e.target.value}. Recomendaciones recalculadas.`);
      });
    });

    const roadmapList = document.getElementById("priority-roadmap-list");
    roadmapList.innerHTML = profile.roadmap.map(r => `
      <li class="roadmap-step" data-step="${r.step}">
        <span class="roadmap-badge">${r.tag}</span>
        <p class="roadmap-title">${r.title}</p>
        <p class="roadmap-why">${r.why}</p>
      </li>
    `).join("");
  }

  /* ----------------------------------------------------------------------
     E. RENDERIZADO ZONA CENTRAL (TARJETAS + COMPARADOR MULTICRITERIO)
     ---------------------------------------------------------------------- */
  function renderCenterCatalog() {
    const items = getCurrentItems();
    const filtered = state.filterType === "all"
      ? items
      : items.filter(i => i.type === state.filterType);

    document.getElementById("compare-count").textContent = state.selectedForCompare.length;

    const grid = document.getElementById("opportunities-container");
    grid.innerHTML = filtered.map(item => {
      const isCompared = state.selectedForCompare.includes(item.id);
      const isEnrolling = state.enrollment.itemId === item.id;

      const aiBlock = state.aiConsent
        ? `<div class="ai-inline-reason" role="note">
             <strong>✨ Sugerencia asistida por IA (${item.matchScore}% encaje):</strong> ${item.aiReason}
           </div>`
        : "";

      return `
        <article class="opp-card ${isCompared ? "selected-compare" : ""}" aria-labelledby="title-${item.id}">
          <div class="opp-top">
            <div>
              <span class="opp-type-tag ${item.type === "cert" ? "cert" : ""}">${item.typeLabel}</span>
              <h3 class="opp-title" id="title-${item.id}">${item.title}</h3>
              <div class="opp-org">${item.org}</div>
            </div>
            <span class="req-badge ${item.reqStatus === "ok" ? "ok" : "gap"}">
              ${item.reqStatus === "ok" ? "✅" : "⚠️"} ${item.reqLabel}
            </span>
          </div>

          <div class="schedule-highlight">
            🕒 Horario y conciliación: ${item.schedule}
          </div>

          <div class="opp-meta-grid">
            <div class="meta-item">
              <span class="meta-label">Duración</span>
              <span class="meta-value">${item.duration}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Modalidad</span>
              <span class="meta-value">${item.modality}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Inversión / Beneficio</span>
              <span class="meta-value">${item.cost}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Reconocimiento</span>
              <span class="meta-value">${item.recognition}</span>
            </div>
          </div>

          <p class="req-detail-line">
            <strong>Validación previa:</strong> ${item.reqDetail}
          </p>

          ${aiBlock}

          <div class="opp-actions">
            <button type="button" class="btn-secondary-navy btn-compare-item" data-id="${item.id}" aria-pressed="${isCompared}">
              ${isCompared ? "☑ En comparador" : "☐ Comparar opción"}
            </button>

            <button type="button" class="btn-cta-black btn-start-enroll" data-id="${item.id}">
              ${isEnrolling ? "Continuar inscripción activa →" : (item.type === "job" ? "Postular con guía paso a paso →" : "Inscribirme con guía paso a paso →")}
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".btn-compare-item").forEach(btn => {
      btn.addEventListener("click", () => toggleCompareItem(btn.dataset.id));
    });

    grid.querySelectorAll(".btn-start-enroll").forEach(btn => {
      btn.addEventListener("click", () => startEnrollment(btn.dataset.id));
    });

    renderCompareTable();
  }

  function toggleCompareItem(itemId) {
    const idx = state.selectedForCompare.indexOf(itemId);
    if (idx > -1) {
      if (state.selectedForCompare.length > 1) {
        state.selectedForCompare.splice(idx, 1);
      } else {
        announce("Mantén al menos 1 opción en el comparador.");
        return;
      }
    } else {
      if (state.selectedForCompare.length >= 3) {
        state.selectedForCompare.shift();
      }
      state.selectedForCompare.push(itemId);
    }
    state.showCompareTable = true;
    document.getElementById("compare-panel").style.display = "block";
    renderCenterCatalog();
    announce("Tabla comparativa actualizada.");
  }

  function renderCompareTable() {
    const panel = document.getElementById("compare-panel");
    panel.style.display = state.showCompareTable ? "block" : "none";

    const selectedItems = CATALOG_ITEMS.filter(i => state.selectedForCompare.includes(i.id));
    const container = document.getElementById("compare-table-container");

    if (!selectedItems.length) {
      container.innerHTML = "<p>Selecciona al menos una tarjeta para comparar.</p>";
      return;
    }

    const headers = selectedItems.map(i => `<th>${i.title}<br><small>${i.typeLabel}</small></th>`).join("");

    const rows = [
      { label: "Duración", key: "duration" },
      { label: "Modalidad", key: "modality" },
      { label: "Inversión / Remuneración", key: "cost" },
      { label: "Reconocimiento Institucional", key: "recognition" },
      { label: "Horarios y Conciliación", key: "schedule" },
      { label: "Requisitos Previos", key: "reqLabel" }
    ];

    const bodyHtml = rows.map(row => `
      <tr>
        <td class="compare-criteria-col">${row.label}</td>
        ${selectedItems.map(item => `<td>${item[row.key]}</td>`).join("")}
      </tr>
    `).join("");

    container.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th class="compare-criteria-col">Criterio de Decisión</th>
            ${headers}
          </tr>
        </thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    `;
  }

  /* ----------------------------------------------------------------------
     F. RENDERIZADO COLUMNA DERECHA: IA EXPLICABLE + STEPPER DE INSCRIPCIÓN
     ---------------------------------------------------------------------- */
  function renderRightAI() {
    const profile = PROFILES_DATA[state.activeProfile];
    const container = document.getElementById("ai-assistant-body");

    if (!state.aiConsent) {
      container.innerHTML = `
        <div class="alert-box warn" style="margin-bottom:0;">
          <strong>Recomendaciones personalizadas pausadas</strong><br>
          Has desactivado el análisis asistido por IA en tus preferencias de privacidad. Puedes reactivarlo en <em>"¿Cómo usamos tus datos?"</em>.
        </div>
      `;
      return;
    }

    const topItem = getCurrentItems()[0];
    let specificDetail = "";

    if (state.activeProfile === "student") {
      const career = profile.fields.career.value;
      const cycle = profile.fields.cycle.value;
      specificDetail = `
        <p class="ai-detail-copy">
          <strong>Variables analizadas:</strong> ${career} (${cycle}) + disponibilidad vespertina.
        </p>
        <ul class="ai-transfer-list">
          <li><strong>Puesto óptimo:</strong> ${topItem.title} (${topItem.matchScore}% compatibilidad).</li>
          <li><strong>Cobertura curricular:</strong> Tus materias actuales ya cubren SQL y análisis básico.</li>
        </ul>
      `;
    } else if (state.activeProfile === "pro") {
      const seniority = profile.fields.seniority.value;
      const career = profile.fields.career.value;
      specificDetail = `
        <p class="ai-detail-copy">
          <strong>Filtro de trayectoria:</strong> ${career} • Nivel ${seniority}.
        </p>
        <ul class="ai-transfer-list">
          <li><strong>Ordenamiento aplicado:</strong> Se priorizan certificaciones nocturnas y roles con salto salarial sin requerir dedicación diurna extra.</li>
          <li><strong>Brecha detectada:</strong> Formalizar gestión ágil habilita puestos Senior en 3 meses.</li>
        </ul>
      `;
    } else {
      const prevWork = profile.fields.career.value;
      const target = profile.fields.targetArea.value;
      specificDetail = `
        <p class="ai-detail-copy">
          <strong>Puente detectado:</strong> De <em>${prevWork}</em> hacia <em>${target}</em>.
        </p>
        <ul class="ai-transfer-list">
          <li><strong>Habilidades transferibles aprovechadas:</strong> ${topItem.transferSkills.join(", ")}.</li>
          <li><strong>Ahorro de tiempo:</strong> No necesitas cursar módulos introductorios de comunicación ni diagnóstico.</li>
        </ul>
      `;
    }

    container.innerHTML = `
      <div class="ai-box-insight">
        <strong class="ai-insight-title">${profile.aiTitle}</strong>
        <p class="ai-insight-desc">${profile.aiModeDesc}</p>
        <div class="ai-score-meta">
          <span>Compatibilidad con tu perfil actual</span>
          <span>${topItem.matchScore}%</span>
        </div>
        <div class="ai-score-bar" role="progressbar" aria-valuenow="${topItem.matchScore}" aria-valuemin="0" aria-valuemax="100">
          <div class="ai-score-fill" style="width: ${topItem.matchScore}%;"></div>
        </div>
        ${specificDetail}
      </div>
      <p class="ai-disclaimer">
        ℹ️ Simulación transparente: Las sugerencias se calculan únicamente con los parámetros visibles en tu panel izquierdo.
      </p>
    `;
  }

  function startEnrollment(itemId) {
    state.enrollment.itemId = itemId;
    state.enrollment.step = 1;
    state.enrollment.completed = false;
    state.enrollment.formData.acknowledgeGap = false;
    renderEnrollmentStepper();
    const card = document.getElementById("enrollment-card");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce("Iniciado flujo de inscripción guiado en el panel derecho.");
  }

  function renderEnrollmentStepper() {
    const container = document.getElementById("enrollment-stepper-body");
    const item = CATALOG_ITEMS.find(i => i.id === state.enrollment.itemId) || getCurrentItems()[0];
    const profile = PROFILES_DATA[state.activeProfile];
    const { step, totalSteps, completed } = state.enrollment;
    const percent = completed ? 100 : Math.round((step / totalSteps) * 100);

    if (completed) {
      container.innerHTML = `
        <div class="alert-box success">
          <strong>🎉 ¡Solicitud registrada con éxito!</strong><br>
          Código de seguimiento: <strong>#IMP-${Math.floor(1000 + Math.random() * 9000)}</strong>
        </div>
        <p class="stepper-step-copy">
          Hemos enviado el resumen de tu postulación a <strong>${item.title}</strong> junto con el horario seleccionado.
        </p>
        <button type="button" class="btn-secondary-navy btn-full" id="btn-reset-enroll">
          Iniciar otra inscripción o postulación
        </button>
      `;
      document.getElementById("btn-reset-enroll").addEventListener("click", () => {
        state.enrollment.step = 1;
        state.enrollment.completed = false;
        renderEnrollmentStepper();
      });
      return;
    }

    let stepContent = "";
    if (step === 1) {
      stepContent = `
        <h3 class="stepper-step-title">1. Verificación de Requisitos</h3>
        <p class="stepper-step-copy">
          Opción seleccionada: <strong>${item.title}</strong>
        </p>
        ${item.reqStatus === "ok"
          ? `<div class="alert-box success">✅ <strong>Sin bloqueos:</strong> ${item.reqDetail}</div>`
          : `<div class="alert-box warn">
               ⚠️ <strong>Advertencia preventiva:</strong> ${item.reqDetail}<br><br>
               <label class="stepper-gap-label">
                 <input type="checkbox" id="chk-gap" ${state.enrollment.formData.acknowledgeGap ? "checked" : ""}>
                 <span>Entiendo la brecha de requisitos y deseo postular igualmente.</span>
               </label>
             </div>`
        }
      `;
    } else if (step === 2) {
      stepContent = `
        <h3 class="stepper-step-title">2. Confirmación de Horario y Modalidad</h3>
        <div class="form-group">
          <label for="enroll-schedule">Franja horaria confirmada</label>
          <select id="enroll-schedule" class="form-control">
            <option value="${item.schedule}">${item.schedule}</option>
            <option value="Solicitar flexibilidad adicional por estudio/familia">Solicitar flexibilidad adicional por estudio/familia</option>
          </select>
        </div>
        <p class="stepper-meta-note">
          Modalidad: <strong>${item.modality}</strong> • ${item.cost}
        </p>
      `;
    } else if (step === 3) {
      stepContent = `
        <h3 class="stepper-step-title">3. Competencias que Aportas</h3>
        <p class="stepper-skills-note">
          Se adjuntarán automáticamente tus habilidades validadas: <strong>${profile.baseSkills.join(", ")}</strong>.
        </p>
        <div class="form-group">
          <label for="enroll-note">Nota breve opcional para el evaluador</label>
          <input type="text" id="enroll-note" class="form-control" placeholder="Ej. Disponibilidad inmediata en turno tarde" value="${state.enrollment.formData.motivation}">
        </div>
      `;
    } else if (step === 4) {
      stepContent = `
        <h3 class="stepper-step-title">4. Revisión Final antes de Enviar</h3>
        <div class="stepper-summary-box">
          <div><strong>Postulante:</strong> ${profile.name}</div>
          <div><strong>Programa/Puesto:</strong> ${item.title}</div>
          <div><strong>Horario:</strong> ${item.schedule}</div>
          <div><strong>Estado requisitos:</strong> ${item.reqLabel}</div>
        </div>
        <p class="stepper-back-note">
          Puedes retroceder a cualquier paso anterior sin perder tus datos.
        </p>
      `;
    }

    container.innerHTML = `
      <div class="stepper-progress">
        <div class="stepper-header-info">
          <span>Paso ${step} de ${totalSteps}</span>
          <span>${percent}% completado</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width: ${percent}%;"></div>
        </div>
      </div>

      ${stepContent}

      <div class="stepper-actions">
        <button type="button" class="btn-secondary-navy" id="btn-step-prev" ${step === 1 ? "disabled" : ""}>
          ← Anterior
        </button>
        <button type="button" class="btn-cta-black" id="btn-step-next">
          ${step === totalSteps ? "Confirmar y enviar ✓" : "Siguiente paso →"}
        </button>
      </div>
    `;

    const prevBtn = document.getElementById("btn-step-prev");
    const nextBtn = document.getElementById("btn-step-next");

    if (prevBtn && step > 1) {
      prevBtn.addEventListener("click", () => {
        state.enrollment.step -= 1;
        renderEnrollmentStepper();
      });
    }

    nextBtn.addEventListener("click", () => {
      if (step === 1 && item.reqStatus === "gap") {
        const chk = document.getElementById("chk-gap");
        if (chk && !chk.checked) {
          announce("Por favor confirma que comprendes la brecha de requisitos antes de continuar.");
          chk.focus();
          return;
        }
        state.enrollment.formData.acknowledgeGap = true;
      }
      if (step === 3) {
        const noteInput = document.getElementById("enroll-note");
        if (noteInput) state.enrollment.formData.motivation = noteInput.value;
      }
      if (step < totalSteps) {
        state.enrollment.step += 1;
      } else {
        state.enrollment.completed = true;
      }
      renderEnrollmentStepper();
      announce(`Paso ${state.enrollment.step} de ${totalSteps}`);
    });
  }

  /* ----------------------------------------------------------------------
     G. INICIALIZACIÓN Y EVENTOS GLOBALES (PERFILES, A11Y Y MODAL PRIVACIDAD)
     ---------------------------------------------------------------------- */
  function switchProfile(profileId) {
    state.activeProfile = profileId;
    state.filterType = "all";

    document.querySelectorAll(".profile-tab").forEach(tab => {
      const isSelected = tab.dataset.profile === profileId;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    document.querySelectorAll(".btn-filter").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    const items = getCurrentItems();
    state.selectedForCompare = items.slice(0, 2).map(i => i.id);
    state.enrollment.itemId = items[0].id;
    state.enrollment.step = 1;
    state.enrollment.completed = false;

    renderLeftColumn();
    renderCenterCatalog();
    renderRightAI();
    renderEnrollmentStepper();

    announce(`Cambiado al perfil ${PROFILES_DATA[profileId].badge}`);
  }

  document.querySelectorAll(".profile-tab").forEach(tab => {
    tab.addEventListener("click", () => switchProfile(tab.dataset.profile));
  });

  document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      state.filterType = btn.dataset.filter;
      document.querySelectorAll(".btn-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCenterCatalog();
    });
  });

  document.getElementById("btn-toggle-compare").addEventListener("click", () => {
    state.showCompareTable = !state.showCompareTable;
    renderCompareTable();
  });

  document.getElementById("btn-hide-compare").addEventListener("click", () => {
    state.showCompareTable = false;
    renderCompareTable();
  });

  const btnFont = document.getElementById("btn-font-size");
  btnFont.addEventListener("click", () => {
    const isLarge = document.documentElement.classList.toggle("font-large");
    btnFont.setAttribute("aria-pressed", isLarge ? "true" : "false");
    announce(isLarge ? "Tamaño de texto ampliado activado" : "Tamaño de texto estándar");
  });

  const btnContrast = document.getElementById("btn-contrast");
  btnContrast.addEventListener("click", () => {
    const isHC = document.documentElement.classList.toggle("high-contrast");
    btnContrast.setAttribute("aria-pressed", isHC ? "true" : "false");
    announce(isHC ? "Modo de alto contraste activado" : "Modo de contraste estándar");
  });

  const privacyModal = document.getElementById("privacy-modal");
  const openPrivacyBtn = document.getElementById("btn-open-privacy");
  const closePrivacyBtn = document.getElementById("btn-close-privacy");
  const savePrivacyBtn = document.getElementById("btn-save-privacy");
  const consentCheckbox = document.getElementById("consent-ai-toggle");

  function openPrivacyModal() {
    privacyModal.classList.add("open");
    closePrivacyBtn.focus();
  }

  function closePrivacyModal() {
    privacyModal.classList.remove("open");
    openPrivacyBtn.focus();
  }

  openPrivacyBtn.addEventListener("click", openPrivacyModal);
  closePrivacyBtn.addEventListener("click", closePrivacyModal);

  savePrivacyBtn.addEventListener("click", () => {
    state.aiConsent = consentCheckbox.checked;
    renderCenterCatalog();
    renderRightAI();
    closePrivacyModal();
    announce("Preferencias de privacidad guardadas.");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && privacyModal.classList.contains("open")) {
      closePrivacyModal();
    }
  });

  switchProfile("student");
})();
