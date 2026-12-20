# À LIRE EN PREMIER — méthode, règles et état du suivi

> **Ce fichier prime sur toute autre description** (README, anciens docs du projet Claude, mémoire).
> Il remplace depuis le 13 décembre 2026 le doc projet Claude
> `claude/A-LIRE-EN-PREMIER-deploiement-vercel.md`, que les sessions automatiques ne pouvaient ni lire
> ni écrire. Les docs `claude/…` du projet « Suivi Presidentielles » (dont le bundle
> `claude/presidentielle-2027-app-source.md`, figé au 15 nov.) ne sont **plus maintenus** : ne pas s'y
> fier. Le suivi détaillé (liste des sondages, estimations, pistes à retenter) est dans
> [`suivi-sondages-2027.md`](suivi-sondages-2027.md), dans ce même dossier.
>
> Contenu reconstruit le 13 déc. 2026 à partir de la consigne de la tâche planifiée, du README et des
> sessions des 6 et 13 déc. : l'ancien doc projet n'était pas lisible depuis la session, son texte
> exact (notamment l'ancien « plan de secours » par morceaux) n'a donc pas été recopié.

## Principes

- L'utilisateur ne doit **jamais** avoir à manipuler Vercel, npm, git ou SQL.
- **Source de vérité : ce dépôt GitHub**, branche `main`, connecté au projet Vercel
  `presidentielle-2027` (`prj_MsImhGPr8661TQIodM7L8SQARz3p`, équipe `team_ad6cIybm1EurSUcEHi3qLEIU`).
  Un push sur `main` déploie la production : https://presidentielle-2027-brown.vercel.app/
- Les données sont les fichiers `db/*.sql` ; le site `dist/` est généré en local et **commité**
  (Vercel ne fait que `scripts/check-dist.mjs`, voir `vercel.json`).
- Un Artifact Claude miroir est republié à chaque mise à jour :
  https://claude.ai/code/artifact/d59f1f66-e16b-404c-ac1e-3602e57815c4

## Cycle de mise à jour (session automatique hebdomadaire)

1. Lire ce fichier puis `docs/suivi-sondages-2027.md`.
2. Postgres local (`/usr/lib/postgresql/16/bin`, `initdb` + `pg_ctl` sous un utilisateur non-root,
   port 5433, auth trust) ; charger `db/schema.sql`, `db/views.sql`, `db/seed.sql`, puis tous les
   `db/insert_2026*.sql` par ordre alphabétique. Vérifier les comptes `polls` / `poll_results`
   contre `docs/suivi-sondages-2027.md`.
3. npm est bloqué dans le bac à sable : remplacer **temporairement** `scripts/db.mjs` par
   `scripts/db.psql-version.mjs` (sauvegarder l'original), `DATABASE_URL=postgresql://postgres@localhost:5433/<base>`.
   **Ne jamais committer cette substitution** ; restaurer et vérifier `git status` après génération.
4. Recherche des sondages (règles ci-dessous), un fichier `db/insert_<AAAAMMJJ>_<description>.sql`
   par session sur le modèle de `db/insert_poll_template.sql`.
5. `npm test`, `node scripts/generate.mjs` (même sans nouveau sondage), `node scripts/check-dist.mjs` → OK.
6. Commit de `db/` et `dist/` (« Sondages au JJ/MM/AAAA (+N) »), `git push origin main`.
7. Vérifier le déploiement : `mcp__Vercel__list_deployments` (projectId, teamId, sha) ; s'il n'y en a
   pas, `mcp__Vercel__create_deployment` avec `gitSource` (org `gregfs21-blip`, repo
   `etude-sondages-presidentielle-2027`, ref `main`, sha complet), `target: "production"`. En cas
   d'échec : `mcp__Vercel__list_deployment_events` (builds: 1). Puis comparer **par script** le HTML
   renvoyé par `mcp__Vercel__web_fetch_vercel_url` (champ `text`) avec `dist/index.html` : il doit être
   identique. Sinon `mcp__Vercel__request_rollback` vers le dernier bon déploiement.
8. Republier l'Artifact avec un fragment extrait **par script** de `dist/index.html` :
   `<title>` + `<style>` + contenu du body (bornes `</head>\n<body>\n` et `\n</body>\n</html>`).
   L'outil exige de lire d'abord la version en ligne puis toutes les lignes du fichier sauvegardé.
9. **Toujours**, même en cas d'échec : mettre à jour `docs/suivi-sondages-2027.md` et la section
   « État » ci-dessous, puis les committer et pousser.

### Plan de secours (seulement si le push GitHub est impossible) — non testé

Déployer directement `dist/` avec `mcp__Vercel__create_deployment` en fichiers inline
(`dist/index.html`, `dist/data.json`, `vercel.json`, `scripts/check-dist.mjs`), `target: "production"`,
puis vérifier le HTML comme à l'étape 7. Le dépôt n'est alors plus à jour : le signaler clairement
(notification) et rattraper au prochain passage.

## Règles de saisie des sondages

- **Sources** : uniquement des sondages correctement sourcés (institut, commanditaire, URL directe du
  PDF institut ou de la notice de la commission des sondages, chiffres explicites par candidat et
  hypothèse). Un agrégateur seul ne suffit jamais. En cas de doute, ne pas ajouter.
- **Toujours parcourir la liste complète des notices** « 2027-Presidentielle » de la commission
  (https://www.commission-des-sondages.fr/medias/fichiers/bytag/14/2027-Presidentielle) et la recouper
  avec la base : les recherches web seules ont fait rater une dizaine de sondages.
- **Pas de sondage dont le terrain est antérieur au 20 mai 2026** (début de la base) : trop éloignés de
  l'échéance (décision de l'utilisateur, 13 déc. 2026).
- Blocs : `rn` (Le Pen ou Bardella) ; `centre` (Philippe s'il est testé, sinon Attal, sinon Lagarde —
  l'autre figure du centre testée en même temps n'est pas saisie) ; `lfi` (Mélenchon) ; `gauche`
  (Glucksmann seul) ; `droite` (Retailleau seul) ; `lisnard` (Lisnard, une ligne par hypothèse, bloc
  propre depuis le 16 nov. 2026) ; `autres` (tous les autres : Hollande, Royal, Faure, Ruffin, Villepin,
  Riner, Zemmour, Le Maire…).
- Une figure principale par bloc et par scénario ; libellés « Nom (H1) », « Nom (H2) »… ;
  « <1 % » saisi 0,5 ; « - » non saisi.
- Même terrain et même échantillon publiés pour deux médias (ex. OpinionWay CNews / PrésiTrack) :
  hypothèses supplémentaires du sondage existant, pas un nouveau sondage.
- Date de publication inconnue : date du titre de la notice, sinon lendemain du terrain, en le
  notant (le filtre date les sondages au milieu du terrain).
- Accès aux notices : préférer les URL `https://…/notices/add/NNNN`,
  `https://…/notices/medias/fichiers/add/NNNN` ou `https://…/files/notices/AAAA/mois/…` ; les URL
  `http://…/notices/files/notices/…` bouclent en redirection. L'outil de lecture refuse une URL qui
  n'est pas d'abord apparue dans un résultat de recherche web.
- Méthode qui marche (20 déc. 2026) pour la liste des notices : une recherche web
  « commission-des-sondages.fr medias fichiers bytag 14 2027-Presidentielle » fait apparaître l'URL de
  la page liste, qui devient alors lisible ; elle donne pour chaque notice un lien
  `https://www.commission-des-sondages.fr/notices/add/NNNN`, lisible directement (PDF).
- Notices OpinionWay : le tableau « Publié » a 9 valeurs par ligne ; la 1re (publiée) est identique à la
  dernière (colonne de référence socio-démo + présid. 2022 + légis. 2024) : saisir celle-là.

## État

- **Dernière mise à jour : 20 décembre 2026.**
- Dernier commit de données : `aba90ffcd0f2b20579c7c41c8cdf56e721d22a21` (« Sondages au 20/12/2026
  (+3, +1 hypothèse RCF-La Vie sur id 32) ») ; déploiement `dpl_6vbbrV8Kyhs3fUPnB2JNU7PqmRtm`, READY,
  HTML vérifié identique à `dist/index.html`. Les commits suivants ne touchent que la documentation.
- Base : 53 sondages / 2 071 lignes `poll_results`.
- Artifact : version 23.
