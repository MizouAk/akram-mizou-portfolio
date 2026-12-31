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

const botUrl = 'https://github.com/MizouAk/snowgames-donnees/blob/main/chatbot/app.py';
  // Each entry pairs the implementation with its purpose. Optional integrations
  // are identified separately from the publicly available version.
  const technology = {
    snow: {
      title: 'SnowGames',
      intro: 'J’ai relié la boutique React, le tableau de bord et le chatbot Python à la même API Laravel pour qu’ils utilisent le même catalogue.',
      link: ['Voir le code du chatbot', botUrl],
      groups: [
        ['code', 'Chatbot multilingue', 'Python · Flask · Flask-CORS · Gunicorn · Requests',
          'Le chatbot détecte le français, l’arabe ou l’anglais. Il récupère les prix et les stocks depuis l’API Laravel et peut répondre à partir du catalogue local.'],
        ['database', 'Cache et recherche de réponses', 'Redis · RapidFuzz · Google Gemini',
          'Le chatbot vérifie le cache de l’utilisateur, puis recherche une question similaire avec RapidFuzz. Si le catalogue ne suffit pas, le service peut interroger Gemini dans la limite des quotas gérés par Redis.'],
        ['server', 'Catalogue et API REST', 'PHP 8.2 · Laravel 12 · Eloquent · MySQL · Artisan',
          'Une commande Artisan importe un fichier CSV et met à jour les prix et les quantités par identifiant. Le catalogue de démonstration contient 58 références réparties en 19 catégories.'],
        ['transform', 'Commandes et stocks', 'SQL · Transactions · Verrouillage de lignes',
          'Je verrouille les lignes concernées avant de vérifier les quantités et de déduire le stock. L’annulation d’une commande en attente restitue les unités. Les montants sont calculés en centimes.'],
        ['chart', 'Tableau de bord des ventes', 'SQL · Chart.js · react-chartjs-2',
          'Les requêtes comptent les commandes par mois, excluent les annulations du montant des ventes et classent les huit produits les plus commandés en quantité.'],
        ['browser', 'Boutique en trois langues', 'React 19 · JavaScript · React Router · Context API · Fetch · i18next',
          'J’ai relié le catalogue, le panier et les commandes à l’API. Les clients peuvent parcourir la boutique en français, en arabe ou en anglais.'],
        ['browser', 'Configurateur PC', 'HTML · CSS · Material UI · Emotion · Bootstrap · Framer Motion',
          'Le configurateur vérifie le socket du processeur, le type de mémoire et la puissance de l’alimentation. Une galerie animée permet de revoir les composants choisis.'],
        ['download', 'Achat et reçu PDF', 'jsPDF · html2canvas',
          'La boutique propose le paiement à la livraison et un parcours de paiement en ligne simulé. Le client peut télécharger son reçu au format PDF.'],
        ['server', 'Suivi des commandes', 'Laravel Echo · Pusher JS · WebSocket · Brevo',
          'Les événements de la boutique signalent les changements de statut et les offres. Brevo prend en charge les courriels transactionnels quand le service est configuré.'],
        ['code', 'Comptes et accès au chatbot', 'Sanctum · Socialite · Google OAuth · JWT · PyJWT · firebase/php-jwt',
          'Laravel gère l’authentification et la connexion avec Google. Le service Flask vérifie le jeton signé par Laravel avant de traiter une question.'],
        ['code', 'Développement et tests', 'Composer · npm · PHPUnit',
          'Les tests PHP couvrent notamment le calcul des prix et la mise à jour programmée des statuts de commande.'],
        ['server', 'Configuration du serveur', 'Railway · Nixpacks · Caddy · Gunicorn',
          'Les fichiers de configuration décrivent la construction de la boutique et le lancement des services PHP et Python.']
      ]
    },
    glpi: {
      title: 'GLPI · Suivi des tickets',
      intro: 'À la Préfecture d’Agadir Ida-Outanane, j’ai relié l’application mobile aux tickets GLPI. Le dépôt public montre la première version. Les détails techniques ci-dessous incluent les évolutions de ma version de travail.',
      link: ['Voir la première version sur GitHub', 'https://github.com/MizouAk/GLPI_Notifications/tree/push-fixes'],
      groups: [
        ['browser', 'Application mobile', 'Flutter · Dart · Material · Riverpod · GoRouter · HTTP · SharedPreferences',
          'J’ai développé les écrans de création, d’affectation et de suivi des tickets. Riverpod gère l’état des écrans et GoRouter la navigation entre le catalogue de services, les demandes et les commentaires.'],
        ['transform', 'Synchronisation hors ligne', 'SQLite · sqlite3 · connectivity_plus',
          'SQLite conserve les actions en attente. Au retour du réseau, la file réessaie les opérations dans l’ordre de leurs dépendances. Le serveur renvoie les changements par date et identifiant.'],
        ['server', 'API de gestion des tickets', 'Java 21 · Spring Boot 3.4 · Spring Web · Jackson · Bean Validation · OpenAPI · Swagger UI',
          'Les routes REST traitent les demandes, leur priorité et les commentaires. L’API contrôle les champs reçus et filtre les tickets selon le rôle de la personne connectée.'],
        ['database', 'Accès aux données GLPI', 'SQL · MySQL · MariaDB · JDBC · JdbcTemplate · Spring Data JPA · Flyway',
          'Une jointure entre glpi_tickets, glpi_tickets_users et glpi_users retrouve le technicien affecté. Flyway versionne les modifications du schéma de l’application.'],
        ['transform', 'Traitement des événements', 'RabbitMQ · Spring AMQP · CQRS · Outbox',
          'Le serveur sépare les lectures des écritures et conserve les notifications à envoyer. La file relance les envois en échec et isole les messages qui restent bloqués.'],
        ['server', 'Notifications et alertes', 'Firebase Cloud Messaging (FCM) · Firebase Admin · flutter_local_notifications · WebSocket · STOMP · SMTP',
          'Le serveur diffuse les changements de statut par WebSocket et STOMP. Il peut aussi envoyer une notification mobile ou un courriel. Les règles tiennent compte des préférences et des plages de silence.'],
        ['database', 'Cache et sessions', 'Spring Cache · Caffeine · Redis · Resilience4j',
          'Le cache peut être local avec Caffeine ou partagé avec Redis. Redis sert aussi à limiter la fréquence des requêtes et à révoquer des sessions. Resilience4j permet de basculer vers une limite locale si Redis devient indisponible.'],
        ['code', 'Sécurité et accès mobile', 'Spring Security · JWT · JJWT · TOTP · flutter_secure_storage · local_auth · screen_protector',
          'Le serveur contrôle les rôles et prévoit une vérification en deux étapes. L’application protège les jetons sur le téléphone et propose le déverrouillage biométrique.'],
        ['chart', 'Suivi du serveur', 'Spring Boot Actuator · Micrometer · Prometheus · Grafana · OpenTelemetry · Logback',
          'Les métriques exposent l’activité de l’API. Le projet inclut des tableaux de bord Grafana et une configuration facultative d’export des traces via OTLP.'],
        ['chart', 'Diagnostic mobile en option', 'Sentry · Firebase Crashlytics · PostHog',
          'La version de travail prévoit le suivi des erreurs et des incidents sur mobile. La collecte des événements d’usage dépend de la configuration et du consentement.'],
        ['code', 'Tests et couverture', 'JUnit 5 · Mockito · Testcontainers · JaCoCo · flutter_test · k6',
          'Le projet réunit des tests Java et Flutter, des tests d’intégration avec Redis et des scénarios de charge pour l’API.'],
        ['server', 'Environnement et intégration continue', 'Maven · Docker Compose · GitHub Actions · CycloneDX',
          'Docker Compose réunit MariaDB, Redis et RabbitMQ. Les tâches automatisées prévoient les tests et la construction de l’APK Android. CycloneDX inventorie les dépendances.'],
        ['database', 'Gestion de plusieurs organisations', 'Spring Security · Contexte par organisation',
          'Dans la version étendue, chaque requête est associée à une organisation. Le serveur utilise ce contexte pour délimiter les accès aux données.'],
        ['browser', 'Abonnements en option', 'Stripe Checkout · Billing Portal · Webhooks',
          'Une extension distincte du suivi des tickets prévoit la souscription à un abonnement, son suivi et la réception des événements Stripe. Elle nécessite une configuration spécifique.']
      ]
    },
    etl: {
      title: 'Pipeline bancaire',
      intro: 'Le projet initial utilisait Snowflake et Power BI. J’ai reconstruit la chaîne de traitement avec SQLite pour permettre de reproduire les calculs en local.',
      groups: [
        ['table', 'Extraction des tableaux', 'Python · Requests · Beautiful Soup · html.parser',
          'Je repère les deux tableaux par leurs en-têtes et lis le pays dans le texte alternatif des drapeaux. Je traite aussi les cellules qui couvrent plusieurs rangs.'],
        ['transform', 'Contrôle des données', 'pandas · Python Decimal · CSV',
          'Je convertis les montants en millions de dollars entiers et je contrôle les doublons et les valeurs manquantes. Je vérifie les effectifs des 24 pays à partir du second tableau.'],
        ['database', 'Calcul des parts par pays', 'SQL · SQLite · Snowflake',
          'Je regroupe les 100 banques par pays et calcule leur part des actifs. Le dépôt contient le traitement SQLite et un script de chargement pour Snowflake.'],
        ['chart', 'Visualisation', 'Power BI · DAX',
          'Le graphique de la fiche reprend les résultats SQL. Le dépôt fournit le CSV, les mesures DAX et un guide pour recréer le rapport Power BI.']
      ]
    },
    nhanes: {
      title: 'Étude NHANES',
      intro: 'J’ai étudié les liens entre l’âge, l’indice de masse corporelle et la pression artérielle systolique sur un échantillon non pondéré.',
      groups: [
        ['table', 'Préparation de l’échantillon', 'R · NHANES · dplyr',
          'Après dédoublonnage et filtrage des 10 000 lignes, j’ai tiré au sort 400 personnes parmi les 4 654 adultes retenus. Les analyses portent sur 382 dossiers complets.'],
        ['chart', 'Exploration statistique', 'R · moments · ggplot2',
          'J’ai examiné la distribution des variables et leur dispersion avant de comparer leurs relations avec la pression systolique.'],
        ['transform', 'Corrélations', 'R · corrplot · Coefficient de Pearson',
          'Dans cet échantillon, la pression systolique est davantage corrélée à l’âge (r = 0,40) qu’à l’IMC (r = 0,10).'],
        ['code', 'Comparaison des modèles', 'R · Régression linéaire · R² ajusté',
          'J’ai comparé trois régressions. Le modèle avec l’âge, l’IMC et le sexe atteint un R² ajusté de 17,45 %, à 0,10 point du modèle complet.']
      ]
    }
  };

  function technicalDetails(project, key) {
    const { title, intro, link, groups } = technology[key];
    const [label, url] = link || ['Voir le code sur GitHub', 'https://github.com/MizouAk/' + project.repo];
    return `<section class="d-tech" id="project-tech" aria-labelledby="tech-title" tabindex="0" hidden>
      <div class="d-tech-head">
        <h2 id="tech-title">${title}<span class="sr-only"> · Technologies</span></h2>
        <a class="d-source-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow')}</a>
      </div>
      <p class="tech-intro">${intro}</p>
      <div class="tech-grid">
        ${groups.map(([shape, name, stack, description]) => `<section class="tech-part">
          <h3>${icon(shape)}${name}</h3>
          <p class="tech-names">${stack}</p>
          <p>${description}</p>
        </section>`).join('')}
      </div>
    </section>`;
  }

  function selectPane(tech) {
    dialog.querySelector('.d-body').hidden = tech;
    dialog.querySelector('.d-tech').hidden = !tech;
    dialog.setAttribute('aria-labelledby', tech ? 'tech-title' : 'detail-title');
    for (const button of dialog.querySelectorAll('[data-pane]')) {
      button.setAttribute('aria-pressed', String(tech === (button.dataset.pane === 'tech')));
    }
  }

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
    ['Hors ligne', 'transform', 'Reprendre après une coupure', 'Sur mobile, SQLite conserve les opérations en attente. Le module connectivity_plus signale le retour du réseau. Au retour du réseau, le mécanisme de synchronisation gère les tentatives et les dépendances entre opérations.'],
    ['Suivi', 'table', 'Récupérer les changements', 'La synchronisation récupère les changements par date et identifiant. Ce double repère permet de traiter plusieurs tickets modifiés au même instant sans perdre de mise à jour entre deux lots.']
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
      approach: 'À la Préfecture d’Agadir Ida-Outanane, j’ai relié Flutter à une API Java avec Spring Boot. Une jointure SQL entre trois tables GLPI récupère le statut du ticket et le technicien affecté.',
      tools: ['Flutter', 'Dart', 'Java', 'Spring Boot', 'SQL', 'SQLite', 'Redis', 'RabbitMQ', 'Firebase'],
      result: 'Un utilisateur peut créer un ticket, suivre son affectation et lire les échanges sur mobile. Dans ma version de travail, SQLite conserve les actions hors ligne et les synchronise à la reconnexion. RabbitMQ et Firebase prennent en charge les notifications mobiles.',
      stages: mobileStages
    }),
    snow: () => ({
      repo: 'snowgames-donnees',
      proof: 'Commandes de mars 2026 · Extrait anonymisé',
      category: 'Projet de fin d’études · Full stack',
      date: 'Fév. – avr. 2026',
      title: 'SnowGames',
      question: 'Comment donner aux clients, au chatbot et à l’équipe de vente les mêmes informations sur les prix et les stocks ?',
      approach: 'J’ai relié la boutique React et le chatbot Python à la même API Laravel. Un import CSV actualise les prix et les stocks. Les transactions MySQL déduisent les quantités à l’achat et les rétablissent en cas d’annulation d’une commande en attente.',
      result: 'Le tableau de bord Chart.js affiche les commandes par mois, les ventes hors annulations et les huit produits les plus commandés. Le chatbot renseigne les clients sur les prix et les stocks des 58 références du catalogue de démonstration.',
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

  const servicePaths = {
    snow: {
      title: 'Comment répond le chatbot ?',
      intro: 'Le service Python reçoit la question avec Flask et détecte la langue utilisée, en français, en arabe ou en anglais.',
      steps: [
        ['Redis et RapidFuzz', 'Le chatbot cherche une réponse en cache pour cet utilisateur, puis compare sa question aux formulations déjà traitées.'],
        ['Catalogue Laravel', 'Sans réponse en cache, il recherche les produits par mots-clés dans les données de prix et de stock fournies par l’API.'],
        ['Gemini en option', 'Si la recherche locale échoue, le service peut interroger Gemini. Redis contrôle les quotas d’appels.']
      ]
    },
    glpi: {
      title: 'Du ticket à la notification',
      intro: 'Dans ma version de travail, le serveur envoie les notifications après la mise à jour du ticket.',
      steps: [
        ['Spring Boot', 'Le serveur enregistre l’événement à transmettre et tient compte des préférences du destinataire.'],
        ['RabbitMQ', 'Une file gère les envois. Si l’un d’eux échoue, le service le réessaie, puis isole le message en cas d’échecs répétés.'],
        ['Firebase Cloud Messaging', 'Quand les notifications mobiles sont activées, Firebase relaie l’alerte vers l’application Flutter.']
      ]
    }
  };

  function servicePath(key) {
    const path = servicePaths[key];
    if (!path) return '';
    return `<section class="d-path">
      <h3>${path.title}</h3>
      <p>${path.intro}</p>
      <ol>${path.steps.map(([label, info], order) => `<li>
        <span aria-hidden="true">0${order+1}</span>
        <div><strong>${label}</strong><p>${info}</p></div>
      </li>`).join('')}</ol>
      ${key === 'snow' ? `<a class="d-source-link" href="${botUrl}" target="_blank" rel="noopener noreferrer">Voir le code du chatbot${icon('arrow')}</a>` : ''}
    </section>`;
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
        <img src="${picture.dataset.proofSrc}" alt="${picture.dataset.proofAlt}" width="640" height="320">
        <span>${project.proof}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></span>
      </button>
      ${key === 'etl' ? '<p class="d-note">Reconstruction exécutée sur SQLite · <a href="https://en.wikipedia.org/w/index.php?title=List_of_largest_banks&amp;oldid=1391705966" rel="noopener noreferrer" target="_blank">Source Wikipédia ↗</a></p>' : ''}
      ${key === 'nhanes' ? '<a class="d-source-link" href="https://github.com/MizouAk/nhanes-analyse-r/blob/main/figures/Q8_2_01_Matrice_correlations_Pearson.png" target="_blank" rel="noopener noreferrer">Matrice de Pearson d’origine' + icon('arrow') + '</a>' : ''}
      ${key === 'glpi' ? '<p class="d-note">Le dépôt public présente la première version. La fiche couvre aussi la synchronisation et les notifications de ma version de travail.</p>' : ''}
      <h3 class="d-label">Ma démarche</h3>
      <p>${project.approach}</p>
      ${tools ? `<ul class="d-tools" aria-label="Outils">${tools}</ul>` : ''}
      ${key === 'snow' ? `
        <h3 class="d-label">Du configurateur à la livraison</h3>
        <p>Le configurateur vérifie le processeur, la mémoire et l’alimentation avant l’ajout au panier. Une galerie animée en React et CSS présente les composants. Le client peut choisir le paiement à la livraison ou simuler un paiement en ligne, suivre sa commande et télécharger son reçu PDF.</p>
        <a class="d-source-link" href="https://github.com/MizouAk/snowgames-donnees/blob/main/app/Services/CompatibilityService.php" target="_blank" rel="noopener noreferrer">
          Règles de compatibilité PC${icon('arrow')}
        </a>` : ''}
      ${project.result ? `<h3 class="d-label">Résultat</h3><p>${project.result}</p>` : ''}
    </div>`;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-project], [data-pipeline-step], [data-tools]');
    if (!button || dialog.open) return;
    const projectKey = button.dataset.project || button.dataset.tools || 'etl';
    if (!Object.hasOwn(projects, projectKey)) return;
    opener = button;
    current = projects[projectKey]();
    index = undefined;
    dialog.dataset.case = projectKey;
    dialog.innerHTML = `<div class="d-header">
      <div><span class="d-label">${current.category}</span><span>${current.date}</span></div>
      <span class="d-nav" role="group" aria-label="Contenu de la fiche">
        <button type="button" data-pane="main" aria-controls="project-main">Présentation</button>
        <button type="button" data-pane="tech" aria-controls="project-tech">${icon('code')}Technologies</button>
      </span>
      <button type="button" data-close aria-label="Fermer la fiche" autofocus>${icon('close')}</button>
    </div>
    <div class="d-body" id="project-main">
      ${story(current, projectKey)}
      <div class="d-explore">
        ${current.views ? charts(current) : pipeline(current.stages)}
        ${servicePath(projectKey)}
      </div>
    </div>
    ${technicalDetails(current, projectKey)}`;
    selectPane(button.hasAttribute('data-tools'));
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
    if ('pane' in data) selectPane(data.pane === 'tech');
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
