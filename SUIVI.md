# État du suivi — mis à jour le 13 décembre 2026 (session automatique)

> **Pourquoi ce fichier existe.** Les sessions automatiques sont censées tenir à jour les docs du
> projet Claude « Suivi Presidentielles » (`claude/suivi-sondages-2027.md` et
> `claude/A-LIRE-EN-PREMIER-deploiement-vercel.md`, + le bundle `claude/presidentielle-2027-app-source.md`).
> Les sessions automatiques du 6 et du 13 décembre 2026 **n'avaient aucun outil d'accès à ces fichiers
> projet** (ni lecture ni écriture) : elles n'ont pu ni les lire ni les mettre à jour, ni réécrire le
> bundle. Ce fichier, versionné dans le dépôt, sert de relais : **il est plus récent que les docs projet
> tant que ceux-ci n'ont pas été recopiés à partir de lui** (y compris la section « état » du doc
> A-LIRE-EN-PREMIER : voir « Dernière vérification » ci-dessous). Le site déployé ne l'utilise pas.
> Le bundle projet (15 nov.) est très en retard : la source de vérité est ce dépôt.

## Dernière vérification

- **Date de dernière vérification des sondages : 13 décembre 2026** — liste COMPLÈTE des notices
  « 2027-Presidentielle » de la commission des sondages relue (page bytag/14, 293 notices, la plus
  récente = 10430 du 12 déc.) et recoupée avec la base ; recherches web jusqu'au 13 déc.
- Commit des sondages : `777780dc30dae888a42189b1b0c885ee6b2ce52d` (« Sondages au 13/12/2026 (+5 nouveaux, +9 en rattrapage) »).
- Déploiement de production correspondant : `dpl_ABb3KzMaWcfKDor9SreSPoNZkhS4` — READY (déclenché par
  le push) ; HTML servi par https://presidentielle-2027-brown.vercel.app/ vérifié **identique octet pour
  octet** à `dist/index.html` (168 882 caractères). Le commit qui suit (ce fichier seul) redéploie le
  même `dist/`.
- Artifact Claude republié (version 22) avec le fragment extrait par script de `dist/index.html`.
- Base : **50 sondages / 1 943 lignes `poll_results`** (36 / 1 314 avant cette session).
- `npm test` : 13/13 ; `scripts/check-dist.mjs` : OK ; `scripts/db.mjs` restauré (version pg), non commité.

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

## Dernières estimations du modèle (au 13 décembre 2026)

| Bloc | Estimation | ± (≈95 %, bande affichée) | N sondages | (6 déc.) |
|---|---|---|---|---|
| RN | 32,9 % | 2,6 | 49 | 32,6 |
| LFI | 18,3 % | 1,3 | 48 | 18,1 |
| Lisnard | 17,7 % | 3,9 | 32 | 15,8 |
| Gauche mod. / écolo (Glucksmann) | 12,2 % | 1,9 | 48 | 10,4 |
| Centre (Philippe, sinon Attal) | 8,4 % | 2,1 | 48 | 7,5 |
| LR (Retailleau) | 2,5 % | 2,2 | 46 | 4,4 |
| Autres | 2,0 % | 0,8 | 45 | 2,0 |

Somme des 7 blocs : 94,0 %. Lecture critique : la hausse de Glucksmann (+1,8) et la baisse de
Retailleau (−1,9) viennent surtout des sondages de décembre où Retailleau est à 2-3 % et des
hypothèses « candidat unique de la droite et du centre » où Glucksmann monte à 15-17 % ; le rattrapage
de l'été modifie l'historique plus que le point actuel. LFI et Lisnard restent non départagés.

## Pistes à retenter à la prochaine session

1. **Notices illisibles cette fois (redirection https→http en boucle ou accès refusé)** : 10222 (Ifop /
   Le Figaro, 8 juil., après la déclaration de candidature de Le Pen), 10259 (PrésiTrack v2, 10 sept.),
   10270 (YouGov / HuffPost, 23 sept.), et toujours 10406 (OpinionWay RCF-La Vie, à ajouter comme
   hypothèse du sondage id 32 si lu). Méthode qui marche : les liens `notices/add/NNNN` ou
   `notices/medias/fichiers/add/NNNN` et `files/notices/AAAA/mois/...` en **https** — mais seulement si
   l'URL est d'abord apparue dans un résultat de recherche web (sinon refus « PROVENANCE_REQUIRED ») ;
   les URL `http://…/notices/files/notices/…` bouclent.
2. **Hypothèses non saisies** des Ifop de mai (H4-H11) et juin (H5-H8) : vues seulement via un résumé
   automatique ; à saisir si le PDF est relu en texte intégral.
3. **Règle décidée par l'utilisateur le 13 déc. 2026 : ne pas ajouter de sondages antérieurs au début
   de la base (terrain avant le 20 mai 2026)**, trop éloignés de l'échéance. 10166A (OpinionWay /
   L'Opinion, 30 mars) et 10168 (Ipsos-BVA / Le Monde, 13 avril) restent donc hors base — ne pas les
   retenter.
4. **Enquête électorale Ipsos** : seules les vagues de sept. (id 8) et de déc. (id 37, « V4 ») sont en
   base ; vérifier s'il existe des vagues 2-3 publiées sous un autre intitulé.
5. Notices commission vues jusqu'au n° 10430 (12 déc.). Sans intentions de 1er tour : 10401-10403,
   10407-10413, 10416-10418, 10420-10422 (Odoxa 2nd tour uniquement), 10425-10428.
6. Nouvelle règle de saisie appliquée : Bruno Le Maire (« bloc central », Ifop août H7) rangé dans
   Autres, faute de règle pour lui dans le bloc Centre.

## Liste complète des sondages en base (au 13 décembre 2026)

Colonne « hyp. » = nombre de lignes RN/LFI du sondage (≈ nombre d'hypothèses ; 1 pour les anciennes
saisies en fourchettes).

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
| 32 | 2026-11-26 | OpinionWay | CNews | 2026-11-25 → 2026-11-26 | 912 | raw | 1 |
| 34 | 2026-11-30 | Cluster17 | Politico | 2026-11-24 → 2026-11-26 | 1534 | raw | 5 |
| 35 | 2026-12-01 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-11-27 → 2026-11-30 | 1694 | raw | 7 |
| 36 | 2026-12-06 | Toluna | M6 / RTL / L'Express | 2026-12-02 → 2026-12-03 | 2103 | raw | 6 |
| 37 | 2026-12-06 | Ipsos | Le Monde / CEVIPOF / Fondation Jean Jaurès / Institut Montaigne (Ipsos bva-CESI, Enquête électorale française vague 4) | 2026-11-26 → 2026-12-03 | 12490 | raw | 5 |
| 38 | 2026-12-08 | Odoxa | Public Sénat / Presse régionale / Le Nouvel Obs | 2026-12-02 → 2026-12-03 | 1202 | raw | 3 |
| 39 | 2026-12-10 | IFOP | LCI / Sud Radio (Ifop-Fiducial) | 2026-12-07 → 2026-12-09 | 1884 | raw | 5 |
| 40 | 2026-12-10 | OpinionWay | Les Echos / Radio Classique | 2026-12-08 → 2026-12-09 | 944 | raw | 3 |
| 41 | 2026-12-12 | Elabe | BFMTV / La Tribune Dimanche | 2026-12-10 → 2026-12-11 | 1420 | raw | 5 |
