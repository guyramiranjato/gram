(function () {
  var lang = document.documentElement.lang === 'en' ? 'en' : 'fr';

  var SERVICES = {
    fr: [
      {
        id: 'Audit & Durcissement Infrastructure',
        tag: 'Sécurité & Gouvernance',
        title: 'Audit & Durcissement Infrastructure',
        desc: 'Cartographie des accès, revue Active Directory, durcissement serveurs Linux/Windows et plan de remédiation priorisé.',
        deliverables: [
          "Rapport d'audit & matrice de risques",
          'Scripts PowerShell / Bash de remédiation',
          "Restitution DSI & feuille de route"
        ]
      },
      {
        id: 'Déploiement, Migration & PRA/PCA',
        tag: 'Architecture & MCO',
        title: 'Déploiement, Migration & PRA/PCA',
        desc: 'Virtualisation, conteneurs, messagerie Exchange/Postfix et automatisation des sauvegardes avec bascule contrôlée.',
        deliverables: [
          "Dossier d'architecture technique (DAT)",
          'Cahier de recette & plan de bascule',
          'Procédures de restauration testées'
        ]
      },
      {
        id: 'Supervision, ITSM & Support N3',
        tag: 'Exploitation',
        title: 'Supervision, ITSM & Support N3',
        desc: 'Déploiement de métrologie, centralisation de logs, portail ticketing OTOBO/GLPI et renfort N3 sur incidents critiques.',
        deliverables: [
          'Tableaux de bord & alertes ciblées',
          'Intégration annuaire LDAP / relais SMTP',
          'Procédures XWiki & transfert de compétences'
        ]
      }
    ],
    en: [
      {
        id: 'Infrastructure Audit & Hardening',
        tag: 'Security & Governance',
        title: 'Infrastructure Audit & Hardening',
        desc: 'Access mapping, Active Directory review, Linux/Windows server hardening, and prioritized remediation roadmap.',
        deliverables: [
          'Audit report & risk matrix',
          'PowerShell / Bash remediation scripts',
          'IT leadership readout & action plan'
        ]
      },
      {
        id: 'Deployment, Migration & DR/BCP',
        tag: 'Architecture & Ops',
        title: 'Deployment, Migration & DR/BCP',
        desc: 'Virtualization, containers, Exchange/Postfix messaging, and backup automation with controlled cutover.',
        deliverables: [
          'Technical architecture document (TAD)',
          'UAT & cutover runbook',
          'Verified restore procedures'
        ]
      },
      {
        id: 'Monitoring, ITSM & L3 Support',
        tag: 'Operations',
        title: 'Monitoring, ITSM & L3 Support',
        desc: 'Metrics setup, centralized logging, OTOBO/GLPI ticketing workflows, and L3 escalation support.',
        deliverables: [
          'Dashboards & actionable alerts',
          'Directory / SMTP integration',
          'XWiki runbooks & knowledge transfer'
        ]
      }
    ]
  };

  var PROJECTS = [
    {
      id: 'ad-exchange',
      cat: 'systems',
      title_fr: 'Active Directory et Exchange 2016',
      title_en: 'Active Directory and Exchange 2016',
      stack: ['Windows Server', 'Active Directory', 'Exchange 2016', 'PowerShell'],
      short_fr: "Mise en place complète d'une architecture Active Directory et d'un serveur Exchange 2016 sécurisé.",
      short_en: 'Full implementation of a hardened Active Directory architecture and Exchange 2016 server.',
      context_fr: "Structuration de l'annuaire central et modernisation de la messagerie d'entreprise sur un périmètre multi-sites.",
      context_en: 'Structuring the central directory and modernizing enterprise messaging across a multi-site scope.',
      exec_fr: 'Déploiement des contrôleurs de domaine et serveurs Exchange, nettoyage des délégations ACL, contrôle de réplication et scripts PowerShell.',
      exec_en: 'Domain controller and Exchange deployment, ACL delegation cleanup, replication checks, and PowerShell auditing scripts.',
      impact_fr: 'Messagerie haute disponibilité, gouvernance des droits clarifiée et reporting automatisé.',
      impact_en: 'High-availability messaging, clearer access governance, and automated reporting.'
    },
    {
      id: 'kubernetes',
      cat: 'cloud',
      title_fr: 'Kubernetes — Déploiement Applicatif',
      title_en: 'Kubernetes — Application Delivery',
      stack: ['Kubernetes', 'Docker', 'Jenkins', 'CI/CD'],
      short_fr: 'Conteneurisation et mise en ligne reproductible des applications internes.',
      short_en: 'Containerization and reproducible production deployment of internal applications.',
      context_fr: 'Fiabiliser la mise en production des applications métiers tout en isolant les environnements.',
      context_en: 'Making internal business application releases reliable while isolating workloads.',
      exec_fr: 'Packaging Docker, manifests Kubernetes, pipelines Jenkins et sondes de disponibilité.',
      exec_en: 'Docker packaging, Kubernetes manifests, Jenkins pipelines, and health checks.',
      impact_fr: 'Déploiements accélérés et réduction nette des dérives de configuration.',
      impact_en: 'Faster releases and sharply reduced configuration drift.'
    },
    {
      id: 'graylog',
      cat: 'security',
      title_fr: 'Graylog — Audit & Centralisation des Logs',
      title_en: 'Graylog — Log Centralization & Access Audit',
      stack: ['Graylog', 'Syslog', 'Linux / Windows', 'Alerting'],
      short_fr: 'Audit des accès serveurs et centralisation temps réel des journaux systèmes.',
      short_en: 'Server access auditing and real-time centralization of system logs.',
      context_fr: 'Besoin de visibilité unifiée sur les connexions serveurs et les événements critiques.',
      context_en: 'Need for unified visibility into server logins and critical security events.',
      exec_fr: 'Déploiement des collecteurs, normalisation des flux Syslog/Winlogbeat et tableaux de bord de suivi.',
      exec_en: 'Collector setup, Syslog/Winlogbeat stream normalization, and security dashboards.',
      impact_fr: 'Diagnostic N3 plus rapide et piste d’audit centralisée pour la conformité.',
      impact_en: 'Faster L3 root-cause analysis and a centralized audit trail.'
    },
    {
      id: 'itsm',
      cat: 'itsm',
      title_fr: 'OTOBO & GLPI — ITSM et Inventaire Parc',
      title_en: 'OTOBO & GLPI — ITSM and Asset Inventory',
      stack: ['OTOBO', 'GLPI', 'LDAP / SMTP', 'Agents'],
      short_fr: 'Ticketing structuré, intégration annuaire/messagerie et inventaire automatisé via agent GLPI.',
      short_en: 'Structured ticketing, directory/mail integration, and automated inventory via GLPI agent.',
      context_fr: 'Industrialiser le suivi des demandes utilisateurs et fiabiliser le référentiel matériel/logiciel.',
      context_en: 'Standardizing user ticket tracking and maintaining an accurate hardware/software baseline.',
      exec_fr: 'Déploiement OTOBO et GLPI, authentification LDAP, notifications SMTP et généralisation des agents clients.',
      exec_en: 'OTOBO and GLPI deployment, LDAP auth, SMTP notifications, and client agent rollout.',
      impact_fr: 'Traçabilité complète des incidents et inventaire parc exploitable par la DSI.',
      impact_en: 'End-to-end incident traceability and an actionable asset inventory.'
    },
    {
      id: 'wsus',
      cat: 'security',
      title_fr: 'WSUS — Gestion Automatisée des Correctifs',
      title_en: 'WSUS — Automated Patch Management',
      stack: ['WSUS', 'GPO', 'Windows Server', 'Clients'],
      short_fr: 'Déploiement planifié des mises à jour de sécurité pour les PC clients et serveurs.',
      short_en: 'Scheduled rollout of security updates for client PCs and servers.',
      context_fr: 'Maintenir un niveau homogène de correctifs sans redémarrages intempestifs en production.',
      context_en: 'Keeping consistent patch levels without unexpected production reboots.',
      exec_fr: 'Segmentation par groupes pilotes/production, règles d’approbation et stratégies GPO dédiées.',
      exec_en: 'Pilot/production ring segmentation, approval rules, and dedicated GPO policies.',
      impact_fr: 'Réduction de la surface d’attaque et fenêtres de maintenance maîtrisées.',
      impact_en: 'Reduced attack surface and predictable maintenance windows.'
    },
    {
      id: 'xwiki',
      cat: 'systems',
      title_fr: 'Plateforme XWiki & Documentation PRA',
      title_en: 'XWiki Platform & DR Documentation',
      stack: ['XWiki', 'Runbooks', 'PRA / PCA', 'Veeam'],
      short_fr: 'Base de connaissances technique pour les procédures d’exploitation et guides de reprise.',
      short_en: 'Technical knowledge base for operational runbooks and disaster recovery guides.',
      context_fr: 'Capitaliser le savoir-faire infrastructure et sécuriser la continuité opérationnelle.',
      context_en: 'Capturing infrastructure know-how and safeguarding operational continuity.',
      exec_fr: 'Mise en place de XWiki, structuration des fiches d’architecture et procédures de restauration.',
      exec_en: 'XWiki rollout, architecture sheets, and verified restore procedures.',
      impact_fr: 'Autonomie renforcée des équipes et transfert de compétences durable.',
      impact_en: 'Stronger team autonomy and durable knowledge transfer.'
    }
  ];

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navLinks.classList.remove('open'); });
    });
  }

  // Render Freelance Services
  var servicesGrid = document.getElementById('services-grid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES[lang].map(function (s) {
      return '<div class="card service-card">' +
        '<span class="service-tag">' + s.tag + '</span>' +
        '<h4>' + s.title + '</h4>' +
        '<p>' + s.desc + '</p>' +
        '<ul class="service-list">' +
        s.deliverables.map(function (d) { return '<li><i class="fas fa-check"></i>' + d + '</li>'; }).join('') +
        '</ul>' +
        '<button type="button" class="btn-quote" data-service="' + s.id + '">' +
        (lang === 'en' ? 'Request this service <i class="fas fa-arrow-right"></i>' : 'Demander un cadrage <i class="fas fa-arrow-right"></i>') +
        '</button>' +
        '</div>';
    }).join('');

    servicesGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-quote');
      if (!btn) return;
      var sel = document.getElementById('service-select');
      var contact = document.getElementById('contact');
      if (sel) sel.value = btn.dataset.service;
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Render Projects + Filter + Search + Modal
  var projectsGrid = document.getElementById('projects-grid');
  var filterGroup = document.getElementById('filter-group');
  var searchInput = document.getElementById('project-search');
  var modal = document.getElementById('case-modal');
  var currentCat = 'all';
  var searchTerm = '';

  function renderProjects() {
    if (!projectsGrid) return;
    var filtered = PROJECTS.filter(function (p) {
      var okCat = currentCat === 'all' || p.cat === currentCat;
      var blob = [p.title_fr, p.title_en, p.short_fr, p.short_en, p.stack.join(' ')].join(' ').toLowerCase();
      var okQ = !searchTerm || blob.indexOf(searchTerm) !== -1;
      return okCat && okQ;
    });

    if (!filtered.length) {
      projectsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#64748b;">' +
        (lang === 'en' ? 'No matching project found.' : 'Aucune réalisation trouvée pour ce filtre.') + '</p>';
      return;
    }

    projectsGrid.innerHTML = filtered.map(function (p) {
      var title = lang === 'en' ? p.title_en : p.title_fr;
      var shortDesc = lang === 'en' ? p.short_en : p.short_fr;
      var impact = lang === 'en' ? p.impact_en : p.impact_fr;
      return '<div class="card projet-card">' +
        '<h4>' + title + '</h4>' +
        '<div class="projet-stack">' + p.stack.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '<p>' + shortDesc + '</p>' +
        '<div class="projet-impact"><strong>' + (lang === 'en' ? 'Impact:' : 'Impact :') + '</strong> ' + impact + '</div>' +
        '<button type="button" class="btn-detail" data-id="' + p.id + '">' +
        (lang === 'en' ? '<i class="fas fa-diagram-project"></i> Architecture & details' : '<i class="fas fa-diagram-project"></i> Architecture & détails') +
        '</button>' +
        '</div>';
    }).join('');
  }

  if (filterGroup) {
    filterGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      currentCat = btn.dataset.filter;
      filterGroup.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderProjects();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      searchTerm = e.target.value.trim().toLowerCase();
      renderProjects();
    });
  }

  if (projectsGrid && modal) {
    projectsGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn-detail');
      if (!btn) return;
      var p = PROJECTS.find(function (item) { return item.id === btn.dataset.id; });
      if (!p) return;
      document.getElementById('modal-title').textContent = lang === 'en' ? p.title_en : p.title_fr;
      document.getElementById('modal-stack').innerHTML = p.stack.map(function (t) { return '<span>' + t + '</span>'; }).join('');
      document.getElementById('modal-context').textContent = lang === 'en' ? p.context_en : p.context_fr;
      document.getElementById('modal-exec').textContent = lang === 'en' ? p.exec_en : p.exec_fr;
      document.getElementById('modal-impact').textContent = lang === 'en' ? p.impact_en : p.impact_fr;
      modal.classList.add('open');
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('.modal-close')) {
        modal.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') modal.classList.remove('open');
    });
  }

  renderProjects();

  // Copy email
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText('guyramiranjato@gmail.com');
      var prev = copyBtn.textContent;
      copyBtn.textContent = lang === 'en' ? 'Copied!' : 'Copié !';
      setTimeout(function () { copyBtn.textContent = prev; }, 1800);
    });
  }

  // Contact form
  var form = document.getElementById('contact-form');
  if (!form) return;
  var EMAIL = 'guyramiranjato@gmail.com';
  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.textContent;

  function show(text, type) {
    status.textContent = text;
    status.className = type || '';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = lang === 'en' ? 'Sending…' : 'Envoi…';
    show('');

    fetch('https://formsubmit.co/ajax/' + EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (String(res.success) !== 'true') throw new Error(res.message);
        form.reset();
        show(lang === 'en' ? 'Thank you, your message has been sent.' : 'Merci, votre message a bien été envoyé.', 'ok');
      })
      .catch(function () {
        show(lang === 'en' ? 'Direct sending unavailable. ' : "L'envoi direct est indisponible. ", 'err');
        var link = document.createElement('a');
        link.href = 'mailto:' + EMAIL +
          '?subject=' + encodeURIComponent('Mission IT - ' + (data.service || 'Contact') + ' (' + data.name + ')') +
          '&body=' + encodeURIComponent('Prestation : ' + (data.service || '-') + '\n\n' + data.message + '\n\n' + data.name + ' (' + data.email + ')');
        link.textContent = lang === 'en' ? 'Send via email app' : 'Envoyer par e-mail';
        link.style.color = 'var(--primary)';
        status.appendChild(link);
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = label;
      });
  });
})();
