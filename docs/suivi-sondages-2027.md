# État du suivi — mis à jour le 20 décembre 2026 (session automatique)

> **Doc de suivi de référence** (remplace depuis le 13 déc. 2026 le doc projet Claude
> `claude/suivi-sondages-2027.md`, inaccessible aux sessions automatiques et désormais non maintenu).
> Méthode et règles : [`A-LIRE-EN-PREMIER.md`](A-LIRE-EN-PREMIER.md). À mettre à jour à chaque session,
> même en cas d'échec. Le site déployé n'utilise pas ce fichier.

## Dernière vérification

- **Date de dernière vérification des sondages : 20 décembre 2026** — liste COMPLÈTE des notices
  « 2027-Presidentielle » de la commission des sondages relue (page bytag/14, **303 notices**, la plus
  récente = **10439** du 17 déc. ; la 10437 n'apparaît pas sur la page) et recoupée avec la base ;
  recherches web jusqu'au 20 déc.
- Commit des sondages : `aba90ffcd0f2b20579c7c41c8cdf56e721d22a21` (« Sondages au 20/12/2026 (+3, +1 hypothèse RCF-La Vie sur id 32) »).
- Déploiement de production correspondant : `dpl_6vbbrV8Kyhs3fUPnB2JNU7PqmRtm` — READY (déclenché par
  le push) ; HTML servi par https://presidentielle-2027-brown.vercel.app/ vérifié **identique octet pour
  octet** à `dist/index.html` (175 994 caractères). Le commit qui suit (docs seuls) redéploie le même `dist/`.
- Artifact Claude mis à jour (**version 23**) avec le fragment extrait par script de `dist/index.html`.
- Base : **53 sondages / 2 071 lignes `poll_results`** (50 / 1 943 avant cette session).
- `npm test` : 13/13 ; `scripts/check-dist.mjs` : OK ; `scripts/db.mjs` restauré (version pg), non commité.

## Ajouts du 20 décembre 2026 (`db/insert_20261220_ifop_opinionway_yougov_rcf.sql`)

| id | Sondage | Terrain | Publication | Source lue | Hyp. |
|---|---|---|---|---|---|
| 51 | Ifop-Fiducial (LCI, Le Figaro, Sud Radio), baromètre vague 9, étude 123025, notice 10434 | 14-16 déc. | 16 déc. | PDF Ifop (Sud Radio) + notice `notices/add/2467` | 4 |
| 52 | OpinionWay (CNews), notice 10433 | 14-15 déc. | 15 déc. | notice PDF commission | 1 |
| 53 | YouGov (Le HuffPost), notice 10436 | 9-15 déc. | 17 déc. (titre de la notice ; non imprimée) | notice `notices/add/2464` | 6 |
| 32 (complété) | OpinionWay pour RCF-La Vie, « Baromètre élection présidentielle 2027 » vague 1, notice 10406 — même terrain (25-26 nov.) et même échantillon (912 inscrits / 1 020) que l'OpinionWay CNews id 32 | 25-26 nov. | 2 déc. | notice `notices/add/2432` | +1 (libellé RCF-H) |

Remarques de saisie :
- Ifop 123025 : H1 offre élargie et H2 Philippe + Lisnard lues en clair ; H3 (Philippe candidat unique)
  et H4 (Lisnard candidat unique) lues dans le récapitulatif p. 6 et dans la notice, avec la même
  attribution par l'ensemble des candidats testés (sans Lisnard = H3, sans Philippe = H4) ; sommes = 100.
  Les tableaux détaillés p. 21 et 24 n'ont pas été lus en texte intégral.
- OpinionWay (10433 et 10406) : le tableau « Publié » des notices a 9 valeurs par ligne ; la 1re
  (publiée) est **identique à la dernière** (colonne de référence) sur toutes les lignes, somme 100 :
  c'est elle qui est saisie (même convention que pour id 32 et id 40).
- YouGov : scores pondérés (base votants décidés) ; sommes 99-101 (arrondis).

## Ajouts du 13 décembre 2026

### Nouveaux sondages (`db/insert_20261213_ipsos_odoxa_ifop_opinionway_elabe.sql`)

| id | Sondage | Terrain | Publication | Source lue | Hyp. |
|---|---|---|---|---|---|
| 37 | Ipsos bva-CESI, Enquête électorale française v4 (Le Monde, CEVIPOF, FJJ, Institut Montaigne), notice 10415 | 26 nov.-3 déc. | 6 déc. | notice commission (tableau récap. verbatim) + page Ipsos | 5 |
| 38 | Odoxa (Presse régionale, Public Sénat, Le Nouvel Obs), notice 10419 — nouvel institut « Odoxa » (pas de partenaire nommé) | 2-3 déc. | 8 déc. | PDF Odoxa + notice | 3 |
| 39 | Ifop-Fiducial (LCI, Sud Radio), étude 123014, notice 10423 | 7-9 déc. | 10 déc. | PDF Ifop + notice | 5 |
| 40 | OpinionWay PrésiTrack v5 (Les Echos, Radio Classique), notice 10424 | 8-9 déc. | 10 déc. | notice (notices/add/2455) ; PDF institut non lu | 3 |
| 41 | Elabe (BFMTV, La Tribune Dimanche), notice 10430 | 10-11 déc. | 12 déc. | notice (notices/add/2459) | 5 |

### Rattrapage de sondages manqués (`db/insert_20261213b_rattrapage_juin_novembre.sql`)

Repérés en recoupant **toute** la liste des notices avec la base (les sessions précédentes ne
regardaient que les notices récentes) :

| id | Sondage | Terrain | Source lue | Hyp. saisies |
|---|---|---|---|---|
| 42 | Ifop-Fiducial (LCI, Le Figaro, Sud Radio), mai | 26-28 mai | PDF Ifop 122550 | 3 sur 11 (les 8 autres vues seulement via résumé automatique) |
| 43 | Ifop-Fiducial baromètre v3 (≈ notice 10211) | 22-24 juin | PDF Ifop 122607 | 4 sur 8 (idem) |
| 44 | Toluna Harris Interactive v3 (M6, RTL), notice 10223 | 7-8 juil. | rapport Toluna | 5 (H3-H5 : correspondance par ordre d'extraction) |
| 45 | OpinionWay PrésiTrack v1 (Les Echos, Radio Classique), notice 10224 | 8-9 juil. | notice | 3 |
| 46 | Verian (L'Hémicycle), notice 10225 — nouvel institut « Verian » | 8-10 juil. | notice | 1 |
| 47 | Ifop-Fiducial baromètre v5, notice 10242 | 24-25 août | notice | 7 |
| 48 | Elabe (BFMTV, LTD), notice 10245 — jusque-là représenté seulement par l'agrégat EPOC (id 5, exclu du filtre) | 26-28 août | notice | 6 |
| 49 | OpinionWay (CNews), notice 10260 | 9-10 sept. | PDF OpinionWay | 3 |
| 50 | Ifop-Fiducial (Sud Radio), notice 10392 | 2-4 nov. | notice | 4 |

### Correctifs

- **id 7** (2-3 sept., 929 inscrits) était saisi « OpinionWay / CNews » d'après un article Europe 1 avec
  des lignes incomplètes : c'est le sondage **OpinionWay pour le JDD** (notice 10252). Commanditaire,
  source et notes corrigés ; lignes remplacées par les 3 hypothèses complètes de la notice.
- **id 19** (OpinionWay/CNews, 13-14 oct., 978 inscrits) : le **PrésiTrack v3** (notice 10318) a le même
  terrain et le même échantillon → ajouté comme hypothèses supplémentaires PT-H1 à PT-H3 (pas de nouveau
  sondage), selon la règle déjà appliquée pour l'OpinionWay RCF/La Vie.

## Dernières estimations du modèle (au 20 décembre 2026)

Projection au jour de génération (dernier sondage : 17 déc., milieu de terrain YouGov le 12 déc.,
Ifop le 15 déc.).

| Bloc | Estimation | ± (≈95 %, bande affichée) | N sondages | (13 déc.) |
|---|---|---|---|---|
| RN | 32,8 % | 2,8 | 52 | 32,9 |
| LFI | 18,4 % | 1,4 | 51 | 18,3 |
| Lisnard | 18,3 % | 4,4 | 35 | 17,7 |
| Gauche mod. / écolo (Glucksmann) | 12,5 % | 2,0 | 51 | 12,2 |
| Centre (Philippe, sinon Attal) | 7,7 % | 2,2 | 51 | 8,4 |
| LR (Retailleau) | 2,7 % | 2,5 | 49 | 2,5 |
| Autres | 1,8 % | 0,9 | 48 | 2,0 |

Somme des 7 blocs : 94,2 %. Lecture critique : rien ne bouge de façon significative en une semaine
(tous les écarts sont très inférieurs aux bandes). LFI et Lisnard restent **non départagés** (18,4 contre
18,3, la bande de Lisnard fait ±4,4) : la « 2e place » n'est pas mesurable à ce stade. La baisse du
Centre (−0,7) se poursuit, portée par les hypothèses où Philippe coexiste avec Lisnard (6-8 %). Les
bandes s'élargissent légèrement par rapport au 13 déc. parce que la projection court sur 3 à 8 jours
sans nouveau sondage.

## Pistes à retenter à la prochaine session

1. **Notices encore jamais lues** (redirection https→http en boucle ou refus d'accès lors des sessions
   précédentes ; non retentées le 20 déc.) : 10222 (Ifop / Le Figaro, 8 juil.), 10259 (PrésiTrack v2,
   10 sept.), 10270 (YouGov / HuffPost, 23 sept.). Méthode qui a marché le 20 déc. : faire d'abord
   apparaître l'URL dans une recherche web (ex. requête « commission-des-sondages.fr medias fichiers
   bytag 14 2027-Presidentielle » pour la page liste), puis lire la page liste : elle donne pour chaque
   notice un lien `https://www.commission-des-sondages.fr/notices/add/NNNN`, lisible directement.
   **10406 (OpinionWay RCF-La Vie) : traitée le 20 déc.** (hypothèse RCF-H de id 32).
2. **Hypothèses non saisies** des Ifop de mai (H4-H11) et juin (H5-H8) : vues seulement via un résumé
   automatique ; à saisir si le PDF est relu en texte intégral.
3. **Règle de l'utilisateur (13 déc. 2026) : pas de sondages au terrain antérieur au 20 mai 2026.**
   10166A (OpinionWay / L'Opinion, 30 mars) et 10168 (Ipsos-BVA / Le Monde, 13 avril) restent hors base —
   ne pas les retenter.
4. **Enquête électorale Ipsos** : seules les vagues de sept. (id 8) et de déc. (id 37, « V4 ») sont en
   base ; vérifier s'il existe des vagues 2-3 publiées sous un autre intitulé.
5. Notices commission vues jusqu'au n° **10439** (17 déc.). Sans intentions de 1er tour (d'après leur
   titre) : 10401-10403, 10407-10413, 10416-10418, 10420-10422, 10425-10429, 10431, 10432 (Ifop, « le
   regard des Français sur David Lisnard »), 10435 (CSA / CNews, déchéance de nationalité), 10438,
   10439. **10437 absente de la page tag** : vérifier au prochain passage si c'est une notice
   d'intentions de vote ajoutée plus tard.
6. Ifop 123025 (id 51) : si possible, confirmer H3/H4 sur les tableaux détaillés p. 21 et 24 du PDF.
7. Rappel de saisie : Bruno Le Maire (Ifop août H7) rangé dans Autres, faute de règle pour lui dans le
   bloc Centre.

## Liste complète des sondages en base (au 20 décembre 2026)

Colonne « hyp. » = nombre de lignes RN/LFI du sondage (≈ nombre d'hypothèses ; 1 pour les anciennes
saisies en fourchettes). Généré par script depuis la base locale.

| id | publication | institut | commanditaire | terrain | n | type | hyp. |
|---|---|---|---|---|---|---|---|
| 1 | 2026-05-26 | Odoxa-Mascaret | Public Sénat | 2026-05-20 → 2026-05-21 | 1005 | raw | 1 |
| 42 | 2026-05-29 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-05-26 → 2026-05-28 | 1368 | raw | 3 |
| 2 | 2026-06-01 | Ipsos | Le Parisien | 2026-05-27 → 2026-05-28 | 1500 | raw | 2 |
| 3 | 2026-06-15 | OpinionWay | Le JDD | ? → ? | ? | raw | 1 |
| 43 | 2026-06-25 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-06-22 → 2026-06-24 | 1415 | raw | 4 |
| 44 | 2026-07-08 | Toluna | M6 / RTL | 2026-07-07 → 2026-07-08 | 1592 | raw | 5 |
| 45 | 2026-07-09 | OpinionWay | Les Echos / Radio Classique | 2026-07-08 → 2026-07-09 | 963 | raw | 3 |
| 46 | 2026-07-10 | Verian | L'Hémicycle | 2026-07-08 → 2026-07-10 | 987 | raw | 1 |
| 4 | 2026-08-24 | Toluna | M6 / RTL | 2026-08-18 → 2026-08-19 | 1764 | raw | 1 |
| 47 | 2026-08-26 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-08-24 → 2026-08-25 | 1598 | raw | 7 |
| 5 | 2026-08-29 | Elabe (agrégat EPOC Info) |  | 2026-02-01 → 2026-08-29 | ? | aggregate_reference | 2 |
| 48 | 2026-08-29 | Elabe | BFMTV / La Tribune Dimanche | 2026-08-26 → 2026-08-28 | 1378 | raw | 6 |
| 6 | 2026-09-05 | Ipsos | Le Parisien | 2026-08-31 → 2026-09-02 | 1500 | raw | 1 |
| 9 | 2026-09-05 | Cluster17 | Le Point | 2026-08-31 → 2026-09-01 | 1628 | raw | 3 |
| 7 | 2026-09-07 | OpinionWay | JDD | 2026-09-02 → 2026-09-03 | 929 | raw | 3 |
| 49 | 2026-09-11 | OpinionWay | CNews | 2026-09-09 → 2026-09-10 | 935 | raw | 3 |
| 8 | 2026-09-13 | Ipsos | Le Monde (Enquête Électorale Française : Ipsos-BVA/CESI, CEVIPOF, Fondation Jean Jaurès, Institut Montaigne) | 2026-09-03 → 2026-09-09 | 13060 | raw | 1 |
| 10 | 2026-09-14 | Toluna | M6 / RTL | 2026-09-08 → 2026-09-10 | 2052 | raw | 1 |
| 11 | 2026-09-24 | Cluster17 | Politico | 2026-09-15 → 2026-09-16 | 1943 | raw | 3 |
| 12 | 2026-09-28 | Toluna | M6 / RTL | 2026-09-22 → 2026-09-24 | 1974 | raw | 5 |
| 13 | 2026-09-30 | IFOP | LCI / Le Figaro / Sud Radio | 2026-09-25 → 2026-09-29 | 1393 | raw | 10 |
| 15 | 2026-10-12 | Toluna | M6 / RTL | 2026-10-05 → 2026-10-08 | 2004 | raw | 5 |
| 14 | 2026-10-15 | Odoxa-Backbone | Public Sénat / presse régionale / Le Nouvel Obs | 2026-09-24 → 2026-10-07 | 12005 | raw | 2 |
| 19 | 2026-10-15 | OpinionWay | CNews | 2026-10-13 → 2026-10-14 | 978 | raw | 4 |
| 18 | 2026-10-17 | Elabe | BFMTV / La Tribune Dimanche | 2026-10-14 → 2026-10-16 | 1553 | raw | 6 |
| 20 | 2026-10-18 | YouGov | Le HuffPost | 2026-10-12 → 2026-10-15 | 976 | raw | 5 |
| 16 | 2026-10-20 | IFOP | LCI / Le Figaro / Sud Radio | 2026-10-17 → 2026-10-19 | 1928 | raw | 8 |
| 22 | 2026-10-22 | OpinionWay | CNews | 2026-10-21 → 2026-10-22 | 973 | raw | 1 |
| 21 | 2026-10-23 | Toluna | M6 / RTL | 2026-10-19 → 2026-10-21 | 2094 | raw | 5 |
| 23 | 2026-10-24 | Ipsos | Le Parisien (Ipsos bva / CESI) | 2026-10-21 → 2026-10-22 | 1500 | raw | 4 |
| 17 | 2026-10-26 | Cluster17 | Politico | 2026-10-19 → 2026-10-22 | 2817 | raw | 3 |
| 24 | 2026-11-03 | IFOP | LCI | 2026-10-27 → 2026-10-29 | 1501 | raw | 4 |
| 25 | 2026-11-09 | Toluna | M6 / RTL | 2026-11-03 → 2026-11-05 | 2101 | raw | 5 |
| 26 | 2026-11-11 | Cluster17 | Politico | 2026-11-09 → 2026-11-10 | 1164 | raw | 4 |
| 27 | 2026-11-11 | OpinionWay | Les Echos / Radio Classique | 2026-11-09 → 2026-11-10 | 982 | raw | 3 |
| 33 | 2026-11-12 | OpinionWay | CNews | 2026-11-10 → 2026-11-12 | 964 | raw | 2 |
| 28 | 2026-11-14 | Elabe | BFMTV / La Tribune Dimanche | 2026-11-12 → 2026-11-13 | 1391 | raw | 6 |
| 29 | 2026-11-18 | IFOP | TF1 / LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-11-13 → 2026-11-16 | 1690 | raw | 6 |
| 30 | 2026-11-19 | YouGov | Le HuffPost | 2026-11-12 → 2026-11-17 | 952 | raw | 5 |
| 50 | 2026-11-20 | IFOP | Sud Radio (Ifop-Fiducial) | 2026-11-02 → 2026-11-04 | 1834 | raw | 4 |
| 31 | 2026-11-23 | Toluna | M6 / RTL / L'Express | 2026-11-18 → 2026-11-19 | 2088 | raw | 3 |
| 32 | 2026-11-26 | OpinionWay | CNews | 2026-11-25 → 2026-11-26 | 912 | raw | 2 |
| 34 | 2026-11-30 | Cluster17 | Politico | 2026-11-24 → 2026-11-26 | 1534 | raw | 5 |
| 35 | 2026-12-01 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-11-27 → 2026-11-30 | 1694 | raw | 7 |
| 36 | 2026-12-06 | Toluna | M6 / RTL / L'Express | 2026-12-02 → 2026-12-03 | 2103 | raw | 6 |
| 37 | 2026-12-06 | Ipsos | Le Monde / CEVIPOF / Fondation Jean Jaurès / Institut Montaigne (Ipsos bva-CESI, Enquête électorale française vague 4) | 2026-11-26 → 2026-12-03 | 12490 | raw | 5 |
| 38 | 2026-12-08 | Odoxa | Public Sénat / Presse régionale / Le Nouvel Obs | 2026-12-02 → 2026-12-03 | 1202 | raw | 3 |
| 39 | 2026-12-10 | IFOP | LCI / Sud Radio (Ifop-Fiducial) | 2026-12-07 → 2026-12-09 | 1884 | raw | 5 |
| 40 | 2026-12-10 | OpinionWay | Les Echos / Radio Classique | 2026-12-08 → 2026-12-09 | 944 | raw | 3 |
| 41 | 2026-12-12 | Elabe | BFMTV / La Tribune Dimanche | 2026-12-10 → 2026-12-11 | 1420 | raw | 5 |
| 52 | 2026-12-15 | OpinionWay | CNews | 2026-12-14 → 2026-12-15 | 1001 | raw | 1 |
| 51 | 2026-12-16 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-12-14 → 2026-12-16 | 1605 | raw | 4 |
| 53 | 2026-12-17 | YouGov | Le HuffPost | 2026-12-09 → 2026-12-15 | 1045 | raw | 6 |
