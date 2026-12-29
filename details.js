(() => {
  'use strict';

  const dialog = document.getElementById('detail');
  if (!dialog) return;

  const shapes = {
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

  const stages = [
    ['Wiki', 'table', 'Repérer les tableaux sur Wikipédia',
      'Les données de départ sont des tableaux publiés sur Wikipédia. Pour les exploiter dans un tableau de bord, il faut d’abord isoler leurs lignes et leurs colonnes.'],
    ['Python', 'code', 'Extraire les données avec Beautiful Soup',
      'J’ai automatisé la lecture du HTML avec Python et Beautiful Soup. Le script extrait le contenu des cellules du tableau, ce qui évite de recopier les valeurs à la main.'],
    ['pandas', 'transform', 'Structurer les données avec pandas',
      'J’ai regroupé les lignes extraites dans un DataFrame pandas. Cette structure permet de travailler colonne par colonne avant le chargement dans Snowflake.'],
    ['SQL', 'database', 'Charger et agréger dans Snowflake',
      'J’ai chargé les données préparées dans Snowflake, puis écrit des requêtes SQL pour regrouper les lignes et calculer les agrégats du tableau de bord.'],
    ['Power BI', 'chart', 'Visualiser les résultats dans Power BI',
      'J’ai utilisé les résultats des requêtes SQL pour construire un tableau de bord dans Power BI. Les graphiques reprennent les valeurs agrégées dans Snowflake.']
  ];

  // Export du catalogue de démonstration, avril 2026. Unités puis références.
  const components = [
    ['Stockage', 125, 7], ['Mémoire vive', 80, 4], ['Processeurs', 64, 6],
    ['Cartes graphiques', 59, 8], ['Cartes mères', 30, 3], ['Alimentations', 28, 3],
    ['Boîtiers', 27, 3], ['Refroidissement', 19, 2]
  ];

  const projects = {
    etl: {
      category: 'Pipeline ETL · Septembre 2026',
      title: 'De Wikipédia à Power BI',
      intro: 'Comment passer d’un tableau HTML à un tableau de bord ? Suivez le parcours des données à chaque étape de mon pipeline.'
    },
    nhanes: {
      category: 'Statistiques sous R · Décembre 2026',
      title: 'Âge, IMC et pression artérielle',
      intro: 'Dans l’enquête NHANES, j’ai tiré au sort <strong>400 personnes</strong> parmi les <strong>4 654 adultes</strong> retenus après nettoyage. J’ai analysé les <strong>382 dossiers complets</strong> de cet échantillon sous R.',
      download: ['assets/NHANES_Portfolio_R.zip', 'Code R et résultats', 'ZIP'],
      source: 'NHANES 2009–2012 · Échantillon non pondéré',
      // Résultats de Q8_2_Correlations.csv et Q8_5_Comparaison_modeles.csv.
      views: [
        {
          label: 'Corrélations',
          title: 'Corrélation avec la pression systolique',
          caption: 'Coefficient de Pearson (r)',
          rows: [['Âge', 0.39883879, '0,40'], ['IMC', 0.09569389, '0,10']],
          max: 0.5,
          summary: 'Dans cet échantillon, la pression systolique était plus fortement corrélée à l’âge qu’à l’indice de masse corporelle (IMC). Cette association ne prouve pas un lien de cause à effet.'
        },
        {
          label: 'Régressions',
          title: 'Comparaison de trois modèles linéaires',
          caption: 'Part de la variance expliquée (R² ajusté)',
          rows: [['Âge', 15.69, '15,69 %'], ['Âge, IMC et sexe', 17.45, '17,45 %'], ['Modèle complet', 17.55, '17,55 %']],
          max: 20,
          summary: 'J’ai retenu le modèle avec l’âge, l’IMC et le sexe. Ajouter le cholestérol, le pouls et la durée du sommeil n’améliore le R² ajusté que de 0,10 point de pourcentage.'
        }
      ]
    },
    snow: {
      category: 'PFE full-stack · Février – Avril 2026',
      title: 'SnowGames',
      intro: 'J’ai développé un tableau de bord avec React et Chart.js pour suivre les commandes. Mon API REST Laravel gère les stocks dans MySQL et fournit au chatbot Python (Flask) les prix et la disponibilité de <strong>58 produits</strong>.',
      download: ['assets/Akram_Mizou_SnowGames.pdf', 'Fiche du projet', 'PDF'],
      source: 'Catalogue de démonstration · Export d’avril 2026',
      views: [
        {
          label: 'Stock',
          title: 'Unités en stock par famille',
          caption: 'Composants PC · 432 unités en stock',
          rows: components.map(([name, units]) => [name, units]),
          max: 125,
          summary: 'Avec 125 unités réparties entre 7 références, les disques de stockage représentent le plus grand volume disponible.'
        },
        {
          label: 'Références',
          title: 'Références par famille',
          caption: 'Composants PC · 36 références',
          rows: components.map(([name, , refs]) => [name, refs]).sort((a, b) => b[1] - a[1]),
          max: 8,
          summary: 'Les cartes graphiques offrent le choix le plus large, avec 8 références pour 59 unités disponibles.'
        }
      ]
    }
  };

  function pipeline() {
    return `<div class="d-steps" role="group" aria-label="Étapes du pipeline">
      ${stages.map(([tool, shape, name], i) => `<button type="button" data-step="${i}" aria-label="${tool} · ${name}" aria-controls="detail-panel"><span>${icon(shape)}</span>${tool}</button>`).join('')}
    </div>
    <div id="detail-panel" aria-live="polite" aria-atomic="true"></div>
    <div class="d-controls">
      <button type="button" data-prev>Précédent</button>
      <button type="button" data-next>Suivant</button>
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
    return `${project === projects.snow ? architecture() : ''}
    <div class="d-switch" role="group" aria-label="Graphique à afficher">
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
    if (current === projects.snow && previous !== undefined && motionOn()) {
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

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-project], [data-pipeline-step]');
    if (!button || dialog.open) return;
    const projectKey = button.dataset.project || 'etl';
    if (!Object.hasOwn(projects, projectKey)) return;
    opener = button;
    current = projects[projectKey];
    index = undefined;
    dialog.innerHTML = `<div class="d-header">
      <span class="d-label">${current.category}</span>
      <button type="button" data-close aria-label="Fermer la fiche" autofocus>${icon('close')}</button>
    </div>
    <div class="d-body">
      <h2 id="detail-title">${current.title}</h2>
      <p class="d-intro">${current.intro}</p>
      ${current.views ? charts(current) : pipeline()}
    </div>`;
    const start = Number(button.dataset.pipelineStep || 0);
    show(projectKey === 'etl' && stages[start] ? start : 0);
    oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
  });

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
