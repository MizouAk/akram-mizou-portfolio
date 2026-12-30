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

  // Resolve strings at open time so a language switch also applies to later visits.
  const t = (english, french) => document.documentElement.lang === 'fr' ? french : english;
  const stageList = () => [
    ['Wiki', 'table', t('Identify the source table', 'Repérer le tableau source'),
      t('I located the table on the Wikipedia page and identified which HTML elements contained the headers and data cells.',
        'J’ai repéré le tableau sur la page Wikipédia et identifié les éléments HTML contenant les en-têtes et les cellules de données.')],
    ['Python', 'code', t('Extract the cells', 'Extraire les cellules'),
      t('I used Beautiful Soup to read the HTML in Python. The script extracts each row and its cell values instead of relying on manual entry.',
        'Avec Python et Beautiful Soup, j’ai automatisé la lecture du HTML. Le script extrait les valeurs des cellules ligne par ligne, sans saisie manuelle.')],
    ['pandas', 'transform', t('Structure the rows', 'Structurer les lignes'),
      t('I put the extracted rows into a pandas DataFrame to work with individual columns before loading the table into Snowflake.',
        'J’ai regroupé les lignes extraites dans un DataFrame pandas pour travailler colonne par colonne avant le chargement dans Snowflake.')],
    ['SQL', 'database', t('Aggregate in Snowflake', 'Agréger dans Snowflake'),
      t('I loaded the table into Snowflake and wrote SQL queries to group the records and calculate the aggregates for the dashboard.',
        'J’ai chargé la table dans Snowflake et écrit des requêtes SQL pour regrouper les lignes et calculer les agrégats du tableau de bord.')],
    ['Power BI', 'chart', t('Build the dashboard', 'Créer le tableau de bord'),
      t('I built charts in Power BI from the SQL query results. The dashboard presents the values aggregated in Snowflake.',
        'J’ai construit les graphiques de Power BI à partir des résultats des requêtes SQL. Le tableau de bord présente les valeurs agrégées dans Snowflake.')]
  ];

  // SnowGames demo catalog, April 2026. PC components only, units then SKUs.
  const inventory = () => [
    [t('Storage', 'Stockage'), 125, 7], [t('Memory', 'Mémoire vive'), 80, 4],
    [t('Processors', 'Processeurs'), 64, 6], [t('Graphics cards', 'Cartes graphiques'), 59, 8],
    [t('Motherboards', 'Cartes mères'), 30, 3], [t('Power supplies', 'Alimentations'), 28, 3],
    [t('Cases', 'Boîtiers'), 27, 3], [t('Cooling', 'Refroidissement'), 19, 2]
  ];

  const projects = {
    etl: () => ({
      category: t('Data engineering', 'Ingénierie des données'),
      date: t('Sep 2026', 'Sept. 2026'),
      title: t('Wikipedia to Power BI', 'De Wikipédia à Power BI'),
      question: t('How can I turn a Wikipedia table into a dashboard without copying the data by hand?',
        'Comment passer d’un tableau Wikipédia à un tableau de bord sans recopier les données à la main ?'),
      approach: t('I automated the extraction with Python and Beautiful Soup, prepared the rows in pandas and wrote SQL queries in Snowflake.',
        'J’ai automatisé l’extraction avec Python et Beautiful Soup, préparé les données avec pandas et écrit les requêtes SQL dans Snowflake.'),
      result: t('I built a Power BI dashboard that visualizes the aggregates calculated in Snowflake.',
        'J’ai créé un tableau de bord Power BI qui présente les agrégats calculés dans Snowflake.'),
      stages: stageList()
    }),
    nhanes: () => ({
      category: t('Statistical analysis', 'Analyse statistique'),
      date: t('Dec 2026', 'Déc. 2026'),
      title: t('Blood pressure in NHANES', 'La pression artérielle dans NHANES'),
      question: t('Which has a stronger association with systolic blood pressure, age or body mass index (BMI)?',
        'La pression artérielle systolique est-elle plus liée à l’âge ou à l’indice de masse corporelle (IMC) ?'),
      approach: t('I randomly sampled 400 of the 4,654 adults retained after cleaning. I compared correlations and three linear models using the 382 complete records.',
        'J’ai tiré au sort 400 des 4 654 adultes retenus après nettoyage. Sur les 382 dossiers complets, j’ai comparé les corrélations et trois modèles linéaires.'),
      tools: ['R', 'dplyr', 'ggplot2'],
      download: ['assets/NHANES_Portfolio_R.zip', t('R code and results', 'Code R et résultats'), 'ZIP'],
      source: t('NHANES 2009–2012 · Unweighted sample', 'NHANES 2009–2012 · Échantillon non pondéré'),
      // Q8_2_Correlations.csv and Q8_5_Comparaison_modeles.csv, labels rounded for display.
      views: [
        {
          label: t('Correlations', 'Corrélations'),
          title: t('Correlation with systolic pressure', 'Corrélation avec la pression systolique'),
          caption: t('Pearson correlation coefficient (r)', 'Coefficient de Pearson (r)'),
          rows: [[t('Age', 'Âge'), 0.39883879, t('0.40', '0,40')], [t('BMI', 'IMC'), 0.09569389, t('0.10', '0,10')]],
          max: 0.5,
          summary: t('In this sample, age correlated more strongly with systolic blood pressure than BMI did. The correlations alone cannot establish causation.',
            'Dans cet échantillon, la pression systolique était plus fortement corrélée à l’âge qu’à l’IMC. Ces corrélations ne permettent pas d’établir un lien de causalité.')
        },
        {
          label: t('Regressions', 'Régressions'),
          title: t('Three linear models', 'Trois modèles linéaires'),
          caption: t('Variance explained (adjusted R²)', 'Part de la variance expliquée (R² ajusté)'),
          rows: [[t('Age', 'Âge'), 15.69, t('15.69%', '15,69 %')], [t('Age, BMI, sex', 'Âge, IMC et sexe'), 17.45, t('17.45%', '17,45 %')], [t('Full model', 'Modèle complet'), 17.55, t('17.55%', '17,55 %')]],
          max: 20,
          summary: t('I chose the model with age, BMI and sex. Adding cholesterol, pulse and sleep duration improved adjusted R² by only 0.10 percentage points.',
            'J’ai retenu le modèle avec l’âge, l’IMC et le sexe. Ajouter le cholestérol, le pouls et la durée du sommeil n’améliorait le R² ajusté que de 0,10 point de pourcentage.')
        }
      ]
    }),
    snow: () => ({
      category: t('Full-stack capstone', 'PFE full-stack'),
      date: t('Feb – Apr 2026', 'Fév. – avr. 2026'),
      title: 'SnowGames',
      question: t('How can a store track orders and answer customer questions about prices and stock?',
        'Comment suivre les commandes d’une boutique et répondre aux questions sur les prix et les stocks ?'),
      approach: t('I built an admin dashboard in React and Chart.js to track orders. My Laravel REST API manages inventory in MySQL and supplies prices and availability to a chatbot for 58 products.',
        'J’ai créé un tableau de bord de suivi des commandes avec React et Chart.js. Mon API REST Laravel gère les stocks dans MySQL et fournit au chatbot les prix et la disponibilité de 58 produits.'),
      download: ['assets/Akram_Mizou_SnowGames.pdf', t('Project brief', 'Fiche du projet'), 'PDF'],
      source: t('Demo catalog · April 2026 export', 'Catalogue de démonstration · Avril 2026'),
      views: [
        {
          label: 'Stock',
          title: t('Units in stock by category', 'Unités en stock par famille'),
          caption: t('PC components · 432 units', 'Composants PC · 432 unités'),
          rows: inventory().map(([name, units]) => [name, units]),
          max: 125,
          summary: t('Storage had the most units in stock, with 125 spread across seven products.',
            'Le stockage représentait le plus grand volume disponible avec 125 unités réparties entre 7 références.')
        },
        {
          label: t('Products', 'Références'),
          title: t('Distinct products by category', 'Références par famille'),
          caption: t('PC components · 36 products', 'Composants PC · 36 références'),
          rows: inventory().map(([name, , refs]) => [name, refs]).sort((a, b) => b[1] - a[1]),
          max: 8,
          summary: t('Graphics cards offered the widest selection, with eight distinct products and 59 units in stock.',
            'Les cartes graphiques offraient le choix le plus large, avec 8 références et 59 unités disponibles.')
        }
      ]
    })
  };

  function pipeline(stages) {
    return `<div class="d-steps" role="group" aria-label="${t('Pipeline steps', 'Étapes du pipeline')}">
      ${stages.map(([tool, shape, name], i) => `<button type="button" data-step="${i}" aria-label="${tool} · ${name}" aria-controls="detail-panel"><span>${icon(shape)}</span>${tool}</button>`).join('')}
    </div>
    <div id="detail-panel" aria-live="polite" aria-atomic="true"></div>
    <div class="d-controls">
      <button type="button" data-prev>${icon('arrow')}${t('Previous', 'Précédent')}</button>
      <button type="button" data-next>${t('Next', 'Suivant')}${icon('arrow')}</button>
    </div>`;
  }

  function architecture() {
    const layers = [
      ['browser', t('Frontend', 'Interface'), 'React'],
      ['server', t('REST API', 'API REST'), 'Laravel'],
      ['database', t('Database', 'Base SQL'), 'MySQL']
    ];
    return `<ol class="d-stack" aria-label="${t('SnowGames architecture', 'Architecture de SnowGames')}">
      ${layers.map(([shape, layer, tool]) => `<li>
        <span>${icon(shape)}</span><div><small>${layer}</small><strong>${tool}</strong></div>
      </li>`).join('')}
    </ol>`;
  }

  function charts(project) {
    const [path, text, format] = project.download;
    return `<div class="d-switch" role="group" aria-label="${t('Chart to display', 'Graphique à afficher')}">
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
          <span class="d-label">${t('Step', 'Étape')} ${index + 1} / ${stages.length}</span>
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
    const tools = project.tools?.map(tool => `<li>${tool}</li>`).join('');
    return `<div class="d-story">
      <h2 id="detail-title">${project.title}</h2>
      <p class="d-question">${project.question}</p>
      <h3 class="d-label">${t('My approach', 'Ma démarche')}</h3>
      <p>${project.approach}</p>
      ${tools ? `<ul class="d-tools" aria-label="${t('Tools', 'Outils')}">${tools}</ul>` : ''}
      ${key === 'snow' ? architecture() + `
        <a class="d-source-link" href="https://github.com/MizouAk/pfe-e-commerce-chatbot/tree/backend-akram" target="_blank" rel="noopener noreferrer">
          ${t('Laravel API on GitHub', 'API Laravel sur GitHub')}${icon('arrow')}
        </a>` : ''}
      ${project.result ? `<h3 class="d-label">${t('Result', 'Résultat')}</h3><p>${project.result}</p>` : ''}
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
      <button type="button" data-close aria-label="${t('Close project', 'Fermer la fiche')}" autofocus>${icon('close')}</button>
    </div>
    <div class="d-body">
      ${story(current, projectKey)}
      <div class="d-explore">
        ${current.views ? charts(current) : pipeline(current.stages)}
      </div>
    </div>`;
    const start = Number(button.dataset.pipelineStep || 0);
    show(current.stages?.[start] ? start : 0);
    oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    if (button.hasAttribute('data-pipeline-step')) {
      dialog.querySelector('.d-explore').scrollIntoView({block: 'nearest', behavior: 'instant'});
    }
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
