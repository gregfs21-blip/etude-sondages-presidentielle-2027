# État du suivi — mis à jour le 6 décembre 2026 (session automatique)

> **Pourquoi ce fichier existe.** Les sessions automatiques sont censées tenir à jour les docs du
> projet Claude « Suivi Presidentielles » (`claude/suivi-sondages-2027.md` et
> `claude/A-LIRE-EN-PREMIER-deploiement-vercel.md`). La session du 6 décembre 2026 **n'avait aucun
> outil d'accès à ces fichiers projet** (ni lecture ni écriture) : elle n'a donc pas pu les lire ni les
> mettre à jour. Ce fichier, versionné dans le dépôt, sert de relais : **il est plus récent que les
> docs projet tant que ceux-ci n'ont pas été recopiés à partir de lui.** Le site déployé ne l'utilise pas.

## Dernière vérification

- **Date de dernière vérification des sondages : 6 décembre 2026** (liste des notices de la
  commission des sondages consultée jusqu'à la notice 10408, copie du 3 déc. ; + recherches web
  jusqu'au 6 déc.).
- Commit des sondages : `e819acb6a6bc528d7bd296ee61ba1e32ec570947` (« Sondages au 06/12/2026 (+4) »).
- Déploiement de production correspondant : `dpl_9CqBQyrqx9owpkSWURnAukEgJfKV` — READY ;
  HTML servi par https://presidentielle-2027-brown.vercel.app/ vérifié **identique octet pour octet**
  à `dist/index.html` (136 670 caractères).
- Artifact Claude republié (version 21) avec le fragment extrait par script de `dist/index.html`.
- Base : 36 sondages / 1 314 lignes `poll_results` (32 / 1 090 avant cette session).

## Ajouts du 6 décembre 2026 (`db/insert_20261206_opinionway_cluster17_ifop_toluna.sql`)

| Sondage | Terrain | Publication | Source vérifiée | Hypothèses |
|---|---|---|---|---|
| OpinionWay / CNews, vague 4 (notice 10371) — **rattrapage** : manqué par les sessions précédentes | 10-12 nov. | 12 nov. | notice commission (lien medias/fichiers/add/2393) | 2 |
| Cluster17 / Politico (notice 10404) | 24-26 nov. | 30 nov. | PDF institut cluster17.com | 5 |
| Ifop-Fiducial / LCI-Le Figaro-Sud Radio, vague 8 (notice 10405) | 27-30 nov. | 1er déc. | PDF Ifop hébergé par sudradio.fr (n° 122961) | 7 |
| Toluna Harris Interactive / M6-RTL-L'Express, vague 11 | 2-3 déc. | 6 déc. (RTL) ; couverture datée 7 déc. | rapport institut tolunacorporate.com | 6 |

## Dernières estimations du modèle (au 6 décembre 2026)

| Bloc | Estimation | ± (≈95 %) | N sondages |
|---|---|---|---|
| RN | 32,6 % | 2,8 | 35 |
| LFI | 18,1 % | 1,5 | 34 |
| Lisnard | 15,8 % | 3,2 | 24 |
| Gauche mod. / écolo (Glucksmann) | 10,4 % | 2,0 | 34 |
| Centre (Philippe, sinon Attal) | 7,5 % | 2,1 | 34 |
| LR (Retailleau) | 4,4 % | 1,3 | 33 |
| Autres | 2,0 % | 1,3 | 30 |

Somme des 7 blocs : 90,8 %.

## Pistes à retenter à la prochaine session

1. **Notice 10406 « Baromètre de l'élection vague 1 OPINIONWAY 2 décembre » (RCF-La Vie)** : même
   terrain (25-26 nov.) et même échantillon (912 inscrits sur 1 020) que la vague 5 CNews (notice
   10400, déjà en base, poll id 32), mais hypothèse différente (Attal 5, Villepin 3, sans Bouamrane ;
   extraction automatique tierce : Le Pen 33, Mélenchon 16, Lisnard 11, Glucksmann 10, Philippe 7,
   Retailleau 4…). **Non saisi** : PDF de la notice inaccessible (redirection en boucle sur
   files/notices, erreur sur medias/fichiers/add/2432) et chiffres vus seulement via une extraction
   tierce. Si le PDF est lu : l'ajouter comme **hypothèse supplémentaire du sondage id 32** (même
   échantillon), pas comme nouveau sondage.
2. **Toluna vague 11** : vérifier la notice commission (attendue après le 7 déc.) et la date de
   publication retenue (6 déc.).
3. Liste des notices commission vue jusqu'au n° 10408 (copie du 3 déc.) : relire la page à partir de
   10409. Les notices 10401 (Odoxa/Backbone/Le Figaro, duel Philippe-Lisnard), 10402, 10403, 10407,
   10408 ne contiennent pas d'intentions de vote au 1er tour.
4. Méthode d'accès qui a marché le 6 déc. : les PDF `commission-des-sondages.fr/notices/files/...`
   bouclent en redirection ; les liens `.../notices/medias/fichiers/add/NNNN` listés sur
   https://www.commission-des-sondages.fr/notices/ fonctionnent parfois (2393 oui, 2430/2432 non).
   Les URL ne sont lisibles que si elles sont apparues dans un résultat de recherche web.

## Liste complète des sondages en base (au 6 décembre 2026)

| id | publication | institut | commanditaire | terrain | n | type | nb hypothèses |
|---|---|---|---|---|---|---|---|
| 1 | 2026-05-26 | Odoxa-Mascaret | Public Sénat | 2026-05-20 → 2026-05-21 | 1005 | raw | 4 |
| 2 | 2026-06-01 | Ipsos | Le Parisien | 2026-05-27 → 2026-05-28 | 1500 | raw | 9 |
| 3 | 2026-06-15 | OpinionWay | Le JDD | ? → ? | ? | raw | 1 |
| 4 | 2026-08-24 | Toluna | M6 / RTL | 2026-08-18 → 2026-08-19 | 1764 | raw | 11 |
| 5 | 2026-08-29 | Elabe (agrégat EPOC Info) |  | 2026-02-01 → 2026-08-29 | ? | aggregate_reference | 5 |
| 6 | 2026-09-05 | Ipsos | Le Parisien | 2026-08-31 → 2026-09-02 | 1500 | raw | 7 |
| 9 | 2026-09-05 | Cluster17 | Le Point | 2026-08-31 → 2026-09-01 | 1628 | raw | 3 |
| 7 | 2026-09-06 | OpinionWay | CNews | 2026-09-02 → 2026-09-03 | 929 | raw | 3 |
| 8 | 2026-09-13 | Ipsos | Le Monde (Enquête Électorale Française : Ipsos-BVA/CESI, CEVIPOF, Fondation Jean Jaurès, Institut Montaigne) | 2026-09-03 → 2026-09-09 | 13060 | raw | 6 |
| 10 | 2026-09-14 | Toluna | M6 / RTL | 2026-09-08 → 2026-09-10 | 2052 | raw | 11 |
| 11 | 2026-09-24 | Cluster17 | Politico | 2026-09-15 → 2026-09-16 | 1943 | raw | 7 |
| 12 | 2026-09-28 | Toluna | M6 / RTL | 2026-09-22 → 2026-09-24 | 1974 | raw | 5 |
| 13 | 2026-09-30 | IFOP | LCI / Le Figaro / Sud Radio | 2026-09-25 → 2026-09-29 | 1393 | raw | 10 |
| 15 | 2026-10-12 | Toluna | M6 / RTL | 2026-10-05 → 2026-10-08 | 2004 | raw | 5 |
| 14 | 2026-10-15 | Odoxa-Backbone | Public Sénat / presse régionale / Le Nouvel Obs | 2026-09-24 → 2026-10-07 | 12005 | raw | 2 |
| 19 | 2026-10-15 | OpinionWay | CNews | 2026-10-13 → 2026-10-14 | 978 | raw | 1 |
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
| 31 | 2026-11-23 | Toluna | M6 / RTL / L'Express | 2026-11-18 → 2026-11-19 | 2088 | raw | 3 |
| 32 | 2026-11-26 | OpinionWay | CNews | 2026-11-25 → 2026-11-26 | 912 | raw | 1 |
| 34 | 2026-11-30 | Cluster17 | Politico | 2026-11-24 → 2026-11-26 | 1534 | raw | 5 |
| 35 | 2026-12-01 | IFOP | LCI / Le Figaro / Sud Radio (Ifop-Fiducial) | 2026-11-27 → 2026-11-30 | 1694 | raw | 7 |
| 36 | 2026-12-06 | Toluna | M6 / RTL / L'Express | 2026-12-02 → 2026-12-03 | 2103 | raw | 6 |
