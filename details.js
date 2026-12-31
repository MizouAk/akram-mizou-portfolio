(() => {
  'use strict';

  const dialog = document.getElementById('detail');
  if (!dialog) return;

  const shapes = {
    arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
    close: '<path d="M6 6l12 12M6 18L18 6"/>',
    browser: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 8h20m-16-2.5h.2m2.5 0h.2"/><path class="d-trace" d="m6 17 4-4 3 2 5-5"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M6 6.5h.5M6 17.5h.5M12 10v4"/><path class="d-trace" d="M13 6.5h5m-5 11h5"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14.5h18M9 9v11"/>',
    code: '<path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
    transform: '<path d="M4 5h16l-6 8v5l-4 2v-7z"/>',
    database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',
    chart: '<path d="M4 4v16h16M9 15v-4m5 4V5m5 10V8"/>'
  };

  const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${shapes[key]}</svg>`;

  const stageList = () => [
    ['Wikipédia', 'table', 'Comparer deux tableaux',
      'La reconstruction utilise les actifs des 100 premières banques en avril 2026 et un second tableau qui donne leur répartition par pays. Le script d’origine repérait les tableaux HTML de la page.'],
    ['Python', 'code', 'Retrouver le pays de chaque banque',
      'Beautiful Soup identifie les tableaux par leurs en-têtes. Le pays est indiqué dans le texte alternatif du drapeau. Les rangs ex æquo du second tableau occupent parfois une seule cellule sur plusieurs lignes.'],
    ['pandas', 'transform', 'Contrôler les 100 lignes',
      'Les montants sont convertis en millions de dollars entiers. Le chargement est bloqué en cas de doublon ou de valeur invalide. Les effectifs calculés concordent pour les 24 pays.'],
    ['SQL', 'database', 'Calculer les parts par pays',
      'Une requête SQL regroupe les actifs par pays et calcule leur part dans le total. La reconstruction a été exécutée sur SQLite. Un script de chargement Snowflake est fourni pour reproduire cette étape.'],
    ['Power BI', 'chart', 'Préparer le rapport',
      'Le projet initial utilisait Snowflake et Power BI. Pour la reconstruction, le dépôt fournit le CSV, les mesures DAX et un guide de création du rapport. Le graphique affiché ici reprend le résultat SQL.']
  ];

  const mobileStages = [
    ['Ticket', 'browser', 'Signaler un incident', 'Dans Flutter, le formulaire associe un titre et une description au ticket. L’utilisateur peut préciser la catégorie et le matériel concerné.'],
    ['API', 'server', 'Traiter la demande', 'L’API Spring Boot traite la création, la consultation et les commentaires. Elle limite les tickets accessibles selon le rôle et le compte connecté.'],
    ['SQL', 'database', 'Retrouver le technicien', 'La requête relie glpi_tickets à glpi_tickets_users puis à glpi_users pour retrouver la personne affectée. Le statut et le technicien sont renvoyés à l’application.'],
    ['Hors ligne', 'transform', 'Reprendre après une coupure', 'Une file locale conserve les opérations en attente. Au retour du réseau, le mécanisme de synchronisation gère les tentatives et les dépendances entre opérations.'],
    ['Suivi', 'table', 'Récupérer les changements', 'Le service de synchronisation utilise la date de modification et l’identifiant du ticket pour parcourir les changements par lots, même si plusieurs tickets partagent le même horodatage.']
  ];

  // SnowGames demo catalog, April 2026. PC components only, units then SKUs.
  const inventory = () => [
    ['Stockage', 125, 7], ['Mémoire vive', 80, 4],
    ['Processeurs', 64, 6], ['Cartes graphiques', 59, 8],
    ['Cartes mères', 30, 3], ['Alimentations', 28, 3],
    ['Boîtiers', 27, 3], ['Refroidissement', 19, 2]
  ];

  const projects = {
    etl: () => ({
      repo: 'wikipedia-extraction-python',
      proof: 'Actifs par pays · Reconstitution SQL',
      category: 'Ingénierie des données',
      date: 'Sept. 2026',
      title: 'De Wikipédia à Power BI',
      question: 'Quels pays concentrent les actifs des 100 banques du classement d’avril 2026 ?',
      approach: 'Le projet initial reliait Wikipédia à Power BI via Python et Snowflake. La version publiée reconstruit le traitement sur les grandes banques à partir du prototype conservé.',
      result: 'Les 21 banques chinoises du classement représentent 34,16 % des actifs cumulés, contre 14,54 % pour les 12 banques américaines. Ces proportions concernent les 100 banques étudiées.',
      stages: stageList()
    }),
    nhanes: () => ({
      repo: 'nhanes-analyse-r',
      proof: 'Corrélations calculées sous R',
      category: 'Analyse statistique',
      date: 'Déc. 2026',
      title: 'La pression artérielle dans NHANES',
      question: 'La pression artérielle systolique est-elle plus liée à l’âge ou à l’indice de masse corporelle (IMC) ?',
      approach: 'Après dédoublonnage de 10 000 lignes et sélection des adultes, j’ai tiré au sort 400 personnes parmi les 4 654 retenues. Sur les 382 dossiers complets, j’ai comparé les corrélations et trois modèles linéaires.',
      tools: ['R', 'dplyr', 'ggplot2'],
      download: ['assets/NHANES_Portfolio_R.zip', 'Code R et résultats', 'ZIP'],
      source: 'NHANES 2009–2012 · Échantillon non pondéré',
      // Q8_2_Correlations.csv and Q8_5_Comparaison_modeles.csv, labels rounded for display.
      views: [
        {
          label: 'Corrélations',
          title: 'Corrélation avec la pression systolique',
          caption: 'Coefficient de Pearson (r)',
          rows: [['Âge', 0.39883879, '0,40'], ['IMC', 0.09569389, '0,10']],
          max: 0.5,
          summary: 'Dans cet échantillon, la pression systolique était plus fortement corrélée à l’âge qu’à l’IMC. Ces corrélations ne permettent pas d’établir un lien de causalité.'
        },
        {
          label: 'Régressions',
          title: 'Trois modèles linéaires',
          caption: 'Part de la variance expliquée (R² ajusté)',
          rows: [['Âge', 15.69, '15,69 %'], ['Âge, IMC et sexe', 17.45, '17,45 %'], ['Modèle complet', 17.55, '17,55 %']],
          max: 20,
          summary: 'J’ai retenu le modèle avec l’âge, l’IMC et le sexe. Ajouter le cholestérol, le pouls et la durée du sommeil n’améliorait le R² ajusté que de 0,10 point de pourcentage.'
        }
      ]
    }),
    glpi: () => ({
      repo: 'GLPI_Notifications/tree/push-fixes',
      proof: 'Parcours d’un ticket · Schéma illustratif',
      category: 'Stage en développement mobile',
      date: 'Avr. – juin 2026',
      title: 'GLPI · Suivi des tickets',
      question: 'Comment suivre une demande d’assistance sur mobile, même après une coupure réseau ?',
      approach: 'À la Préfecture d’Agadir Ida-Outanane, j’ai relié une application Flutter à une API Spring Boot. La version de travail comprend une file SQLite et une synchronisation des modifications par lots.',
      tools: ['Flutter', 'Dart', 'Java', 'Spring Boot', 'SQL', 'SQLite'],
      result: 'La fiche du ticket réunit son état, le technicien affecté et les échanges. Les utilisateurs peuvent créer une demande et consulter son évolution sur mobile.',
      stages: mobileStages
    }),
    snow: () => ({
      repo: 'snowgames-donnees',
      proof: 'Commandes de mars 2026 · Extrait anonymisé',
      category: 'Projet de fin d’études · Full stack',
      date: 'Fév. – avr. 2026',
      title: 'SnowGames',
      question: 'Comment synchroniser le catalogue, contrôler les stocks et suivre les commandes d’une boutique en ligne ?',
      approach: 'L’import CSV met à jour les prix et les stocks par identifiant. Une transaction SQL vérifie puis déduit les quantités à l’achat. L’annulation d’une commande en attente les rétablit.',
      result: 'Les requêtes comptent les commandes par mois, calculent les montants hors annulations et classent les huit produits les plus commandés. React et Chart.js affichent ces résultats. L’API renseigne aussi le chatbot sur les prix et le stock des 58 références du catalogue de démonstration.',
      download: ['assets/Akram_Mizou_SnowGames.pdf', 'Fiche du projet', 'PDF'],
      source: 'Catalogue de démonstration · Avril 2026',
      views: [
        {
          label: 'Stock',
          title: 'Unités en stock par famille',
          caption: 'Composants PC · 432 unités',
          rows: inventory().map(([name, units]) => [name, units]),
          max: 125,
          summary: 'Le stockage représentait le plus grand volume disponible avec 125 unités réparties entre 7 références.'
        },
        {
          label: 'Références',
          title: 'Références par famille',
          caption: 'Composants PC · 36 références',
          rows: inventory().map(([name, , refs]) => [name, refs]).sort((a, b) => b[1] - a[1]),
          max: 8,
          summary: 'Les cartes graphiques offraient le choix le plus large, avec 8 références et 59 unités disponibles.'
        }
      ]
    })
  };

  function pipeline(stages) {
    return `<div class="d-steps" role="group" aria-label="Étapes du projet">
      ${stages.map(([tool, shape, name], i) => `<button type="button" data-step="${i}" aria-label="${tool} · ${name}" aria-controls="detail-panel"><span>${icon(shape)}</span>${tool}</button>`).join('')}
    </div>
    <div id="detail-panel" aria-live="polite" aria-atomic="true"></div>
    <div class="d-controls">
      <button type="button" data-prev>${icon('arrow')}Précédent</button>
      <button type="button" data-next>Suivant${icon('arrow')}</button>
    </div>`;
  }

  function architecture() {
    const layers = [
      ['browser', 'Interface', 'React'],
      ['server', 'API REST', 'Laravel'],
      ['database', 'Base SQL', 'MySQL']
    ];
    return `<ol class="d-stack" aria-label="Architecture de SnowGames">
      ${layers.map(([shape, layer, tool]) => `<li>
        <span>${icon(shape)}</span><div><small>${layer}</small><strong>${tool}</strong></div>
      </li>`).join('')}
    </ol>`;
  }

  function charts(project) {
    const [path, text, format] = project.download;
    return `<div class="d-switch" role="group" aria-label="Graphique à afficher">
      ${project.views.map((view, i) => `<button type="button" data-view="${i}" aria-controls="detail-panel">${view.label}</button>`).join('')}
    </div>
    <div id="detail-panel" aria-live="polite" aria-atomic="true"></div>
    <div class="d-credits">
      <small>${project.source}</small>
      <a href="${path}" download>${icon('download')}${text} (${format})</a>
    </div>`;
  }

  let current, index, opener, oldOverflow;

  function motionOn() {
    return document.documentElement.dataset.motion !== 'off' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function show(position) {
    const { stages } = current;
    const views = current.views || stages;
    if (!views[position] || index === position) return;
    const previous = index;
    index = position;
    dialog.querySelectorAll('[data-step],[data-view]').forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
    const panel = dialog.querySelector('#detail-panel');
    panel.style.setProperty('--enter-y', position < previous ? '-8px' : '8px');
    if (!current.views) {
      const [, , title, description] = stages[index];
      dialog.querySelector('.d-steps').style.setProperty('--progress', index / (stages.length - 1));
      panel.innerHTML = `<div class="d-step-content">
          <span class="d-label">Étape ${index + 1} / ${stages.length}</span>
          <h3>${title}</h3><p>${description}</p>
        </div>`;
      dialog.querySelector('[data-prev]').disabled = index === 0;
      dialog.querySelector('[data-next]').disabled = index === stages.length - 1;
      return;
    }
    // Track each family across both sort orders, relative to the chart rather than the viewport.
    const from = new Map();
    if (dialog.dataset.case === 'snow' && previous !== undefined && motionOn()) {
      const prior = views[previous];
      panel.querySelectorAll('.d-bars li').forEach((row, i) => {
        from.set(row.firstElementChild.textContent, {
          top: row.offsetTop, ratio: prior.rows[i][1] / prior.max
        });
      });
    }
    const { title, caption, rows, max, summary } = views[index];
    panel.innerHTML = `<figure>
        <figcaption><h3>${title}</h3><span>${caption}</span></figcaption>
        <ul class="d-bars">
          ${rows.map(([name, amount, label], i) => `<li style="--i:${i}"><span>${name}</span>
            <span class="d-track" aria-hidden="true"><span style="width:${100 * amount / max}%"></span></span>
            <strong>${label ?? amount}</strong></li>`).join('')}
        </ul>
      </figure>
      <p class="d-summary">${summary}</p>`;
    const bars = panel.querySelector('.d-bars');
    if (from.size) {
      const cells = Array.from(bars.children, (row, i) => ({
        row, start: from.get(rows[i][0]), top: row.offsetTop, ratio: rows[i][1] / max
      }));
      for (const { row, start, top, ratio } of cells) {
        row.style.setProperty('--jump-y', (start.top - top) + 'px');
        row.style.setProperty('--start-width', start.ratio / ratio);
      }
      bars.classList.add('d-sorting');
    }
  }

  function story(project, key) {
    const picture = document.querySelector('[data-category="' + key + '"] .cover img');
    const tools = project.tools?.map(tool => `<li>${tool}</li>`).join('');
    return `<div class="d-story">
      <h2 id="detail-title">${project.title}</h2>
      <p class="d-question">${project.question}</p>
      <a class="d-source-link principal" href="https://github.com/MizouAk/${project.repo}" target="_blank" rel="noopener noreferrer">Voir le code sur GitHub${icon('arrow')}</a>
      <button type="button" class="d-proof" aria-haspopup="dialog" aria-label="Agrandir · ${project.proof}">
        <img src="${picture.src}" alt="${picture.alt}" width="640" height="320">
        <span>${project.proof}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></span>
      </button>
      ${key === 'etl' ? '<p class="d-note">Reconstruction exécutée sur SQLite · <a href="https://en.wikipedia.org/w/index.php?title=List_of_largest_banks&amp;oldid=1391705966" rel="noopener noreferrer" target="_blank">Source Wikipédia ↗</a></p>' : ''}
      ${key === 'nhanes' ? '<a class="d-source-link" href="https://github.com/MizouAk/nhanes-analyse-r/blob/main/figures/Q8_2_01_Matrice_correlations_Pearson.png" target="_blank" rel="noopener noreferrer">Matrice de Pearson d’origine' + icon('arrow') + '</a>' : ''}
      ${key === 'glpi' ? '<p class="d-note">Le dépôt public présente la première version. La synchronisation avancée est décrite à partir du code local du stage.</p>' : ''}
      <h3 class="d-label">Ma démarche</h3>
      <p>${project.approach}</p>
      ${tools ? `<ul class="d-tools" aria-label="Outils">${tools}</ul>` : ''}
      ${key === 'snow' ? architecture() + `
        <a class="d-source-link" href="https://github.com/MizouAk/snowgames-donnees/blob/main/app/Services/CompatibilityService.php" target="_blank" rel="noopener noreferrer">
          Règles de compatibilité PC${icon('arrow')}
        </a>` : ''}
      ${key === 'snow' ? '<h3 class="d-label">Du configurateur à la livraison</h3><p>Le configurateur vérifie la compatibilité du processeur, de la mémoire et de l’alimentation avant l’ajout au panier. React et Three.js affichent la configuration en 3D. La boutique propose le paiement à la livraison et une simulation de paiement en ligne, puis le suivi des statuts et un reçu PDF.</p>' : ''}
      ${project.result ? `<h3 class="d-label">Résultat</h3><p>${project.result}</p>` : ''}
    </div>`;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-project], [data-pipeline-step]');
    if (!button || dialog.open) return;
    const projectKey = button.dataset.project || 'etl';
    if (!Object.hasOwn(projects, projectKey)) return;
    opener = button;
    current = projects[projectKey]();
    index = undefined;
    dialog.dataset.case = projectKey;
    dialog.innerHTML = `<div class="d-header">
      <div><span class="d-label">${current.category}</span><span>${current.date}</span></div>
      <button type="button" data-close aria-label="Fermer la fiche" autofocus>${icon('close')}</button>
    </div>
    <div class="d-body">
      ${story(current, projectKey)}
      <div class="d-explore">
        ${current.views ? charts(current) : pipeline(current.stages)}
      </div>
    </div>`;
    dialog.querySelector('.d-proof').addEventListener('click', openProof);
    const start = Number(button.dataset.pipelineStep || 0);
    show(current.stages?.[start] ? start : 0);
    oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    if (button.hasAttribute('data-pipeline-step')) {
      dialog.querySelector('.d-explore').scrollIntoView({block: 'nearest', behavior: 'instant'});
    }
  });

  const proof = document.getElementById('preuve');
  function openProof() {
    const img = dialog.querySelector('.d-proof img');
    proof.querySelector('h2').textContent = current.proof;
    const frame = proof.querySelector('.cadre-preuve');
    frame.replaceChildren(img.cloneNode(true));
    setZoom(false);
    proof.showModal();
    frame.scrollLeft = 0;
  }
  const zoom = proof.querySelector('[data-zoom]');
  function setZoom(enlarged) {
    proof.classList.toggle('zoom', enlarged);
    zoom.textContent = enlarged ? 'Réduire' : 'Agrandir';
  }
  zoom.addEventListener('click', () => setZoom(!proof.classList.contains('zoom')));
  proof.querySelector('[autofocus]').addEventListener('click', () => proof.close());
  proof.addEventListener('click', e => { if (e.target === proof) proof.close(); });

  let backdrop = false;
  dialog.addEventListener('pointerdown', event => { backdrop = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if ((backdrop && event.target === dialog) || event.target.closest('[data-close]')) {
      dialog.close();
      return;
    }
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    if ('step' in data || 'view' in data) show(Number(data.step ?? data.view));
    if ('next' in data || 'prev' in data) {
      show(index + ('next' in data ? 1 : -1));
      if (button.disabled) dialog.querySelector('[data-step][aria-pressed="true"]').focus({ preventScroll: true });
    }
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = oldOverflow;
    opener?.focus({ preventScroll: true });
  });
})();
