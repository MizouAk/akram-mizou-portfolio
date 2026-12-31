# Akram Mizou · Portfolio

[Consulter le site](https://mizouak.github.io/akram-mizou-portfolio/) · [Télécharger le CV en PDF](https://mizouak.github.io/akram-mizou-portfolio/assets/Akram_Mizou_CV_Stage_Data.pdf) · [LinkedIn](https://www.linkedin.com/in/akram-mizou-07a396373/)

Je présente mes projets d’ingénierie des données, d’analyse statistique et de développement web et mobile. Chaque fiche donne accès au code, aux choix techniques et à un résultat ou à un schéma de fonctionnement.

| Projet | Travail présenté | Code |
| --- | --- | --- |
| [Pipeline bancaire](https://mizouak.github.io/akram-mizou-portfolio/#pipeline) | Rapprochement de deux tableaux Wikipédia, contrôles avec pandas et agrégations SQL. | [Python et SQL](https://github.com/MizouAk/wikipedia-extraction-python) |
| [Étude NHANES](https://mizouak.github.io/akram-mizou-portfolio/#nhanes) | Corrélations et comparaison de trois modèles sur 382 dossiers complets. | [R](https://github.com/MizouAk/nhanes-analyse-r) |
| [SnowGames](https://mizouak.github.io/akram-mizou-portfolio/#snowgames) | Import CSV, transactions de stock, tableau de bord et chatbot multilingue. | [Laravel, React et Flask](https://github.com/MizouAk/snowgames-donnees) |
| [GLPI](https://mizouak.github.io/akram-mizou-portfolio/#glpi) | Consultation et suivi des tickets sur mobile avec une API REST. | [Flutter et Spring Boot](https://github.com/MizouAk/GLPI_Notifications/tree/push-fixes) |

## Consulter le site en local

Le site est statique, sans compilation ni dépendances à installer. Ouvrir `index.html` dans un navigateur ou lancer ce serveur depuis la racine du dépôt avec Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrir [le site local](http://127.0.0.1:8000). Les fiches sont définies dans `details.js`, les animations dans `motion.js` et les documents téléchargeables dans `assets/`. Le site respecte la préférence de réduction des animations.
