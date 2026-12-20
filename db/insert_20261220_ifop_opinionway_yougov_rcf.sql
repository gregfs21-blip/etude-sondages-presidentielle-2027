-- Session automatique du 20 déc. 2026 : notices commission 10433 (OpinionWay/CNews), 10434 (Ifop-Fiducial), 10436 (YouGov/HuffPost),
-- et notice 10406 (OpinionWay RCF-La Vie) ajoutée en hypothèse supplémentaire du sondage id 32 (même terrain, même échantillon).
begin;

insert into polls (pollster_id, sponsor, field_start, field_end, published_date, sample_size, poll_type, source_url, notes)
values ((select id from pollsters where name = 'IFOP'), 'LCI / Le Figaro / Sud Radio (Ifop-Fiducial)', '2026-12-14', '2026-12-16', '2026-12-16', 1605, 'raw', 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf',
  'Ifop-Fiducial pour LCI, Le Figaro et Sud Radio, baromètre vague 9 (étude n° 123025 ; notice commission 10434 « Pres IV IFOP 16 decembre », https://www.commission-des-sondages.fr/notices/add/2467, concordante). PDF institut (récapitulatif p. 6, H1-H2 aussi en tableaux détaillés) et notice lus le 20 déc. 2026 (session automatique) ; 4 hypothèses = 100. H3/H4 : correspondance par l''ensemble des candidats testés (sans Lisnard = Philippe candidat unique ; sans Philippe = Lisnard candidat unique), identique dans les deux lectures. 1 605 inscrits sur 1 703. Date de publication : 16 déc. (date du PDF et de la notice). H1 offre élargie : Attal (co-candidat du centre face à Philippe) non saisi ; H2 : Philippe + Lisnard (Arthaud « - » non saisi) ; H3 : Philippe candidat unique de la droite et du centre ; H4 : Lisnard candidat unique. Villepin, Polony, Riner -> autres.');

insert into poll_results (poll_id, bloc_id, candidate_label, low_pct, high_pct, point_pct)
select id, 'autres', 'Arthaud (H1)', 0.5, 0.5, 0.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lfi', 'Mélenchon (H1)', 19, 19, 19 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Roussel (H1)', 2, 2, 2 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'gauche', 'Glucksmann (H1)', 11.5, 11.5, 11.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'centre', 'Philippe (H1)', 6, 6, 6 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Villepin (H1)', 1.5, 1.5, 1.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'droite', 'Retailleau (H1)', 2.5, 2.5, 2.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lisnard', 'Lisnard (H1)', 17, 17, 17 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Dupont-Aignan (H1)', 1, 1, 1 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'rn', 'Le Pen (H1)', 31.5, 31.5, 31.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Zemmour (H1)', 2.5, 2.5, 2.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Polony (H1)', 1, 1, 1 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Riner (H1)', 1, 1, 1 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lfi', 'Mélenchon (H2)', 20, 20, 20 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Roussel (H2)', 2.5, 2.5, 2.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'gauche', 'Glucksmann (H2)', 12, 12, 12 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'centre', 'Philippe (H2)', 8, 8, 8 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Villepin (H2)', 2, 2, 2 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lisnard', 'Lisnard (H2)', 18.5, 18.5, 18.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Dupont-Aignan (H2)', 1, 1, 1 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'rn', 'Le Pen (H2)', 33, 33, 33 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Zemmour (H2)', 3, 3, 3 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Arthaud (H3)', 0.5, 0.5, 0.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lfi', 'Mélenchon (H3)', 21.5, 21.5, 21.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Roussel (H3)', 3, 3, 3 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'gauche', 'Glucksmann (H3)', 15.5, 15.5, 15.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'centre', 'Philippe (H3)', 16.5, 16.5, 16.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Dupont-Aignan (H3)', 2.5, 2.5, 2.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'rn', 'Le Pen (H3)', 35.5, 35.5, 35.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Zemmour (H3)', 5, 5, 5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lfi', 'Mélenchon (H4)', 21.5, 21.5, 21.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Roussel (H4)', 3, 3, 3 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'gauche', 'Glucksmann (H4)', 15, 15, 15 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'lisnard', 'Lisnard (H4)', 23, 23, 23 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Dupont-Aignan (H4)', 2, 2, 2 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'rn', 'Le Pen (H4)', 33, 33, 33 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf'
union all select id, 'autres', 'Zemmour (H4)', 2.5, 2.5, 2.5 from polls where source_url = 'https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf';

insert into polls (pollster_id, sponsor, field_start, field_end, published_date, sample_size, poll_type, source_url, notes)
values ((select id from pollsters where name = 'OpinionWay'), 'CNews', '2026-12-14', '2026-12-15', '2026-12-15', 1001, 'raw', 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf',
  'OpinionWay pour CNews (notice commission 10433 « Pres IV OPINIONWAY Cnews 15 decembre », https://www.commission-des-sondages.fr/notices/add/2462), lue le 20 déc. 2026 (session automatique). 1 hypothèse ; colonne « Publié » (1re valeur, identique à la colonne de référence socio-démo + présid. 2022 + légis. 2024, base certains d''aller voter : 757, 703 exprimés). 1 001 inscrits sur 1 032. Arthaud <1 % saisi 0,5. Attal (co-candidat du centre face à Philippe) non saisi. Villepin, Riner -> autres.');

insert into poll_results (poll_id, bloc_id, candidate_label, low_pct, high_pct, point_pct)
select id, 'autres', 'Arthaud (H)', 0.5, 0.5, 0.5 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'lfi', 'Mélenchon (H)', 19, 19, 19 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'autres', 'Roussel (H)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'gauche', 'Glucksmann (H)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'autres', 'Villepin (H)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'centre', 'Philippe (H)', 7, 7, 7 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'autres', 'Riner (H)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'droite', 'Retailleau (H)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'lisnard', 'Lisnard (H)', 18, 18, 18 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'autres', 'Dupont-Aignan (H)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'autres', 'Zemmour (H)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf'
union all select id, 'rn', 'Le Pen (H)', 32, 32, 32 from polls where source_url = 'https://www.commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf';

insert into polls (pollster_id, sponsor, field_start, field_end, published_date, sample_size, poll_type, source_url, notes)
values ((select id from pollsters where name = 'YouGov'), 'Le HuffPost', '2026-12-09', '2026-12-15', '2026-12-17', 1045, 'raw', 'https://www.commission-des-sondages.fr/notices/add/2464',
  'YouGov pour Le HuffPost, intentions de vote décembre 2026 (notice commission 10436 « Pres IV YOUGOV Le HuffPost 17 décembre »), lue le 20 déc. 2026 (session automatique) via le lien notices/add/2464. Date de publication non imprimée : 17 déc. (titre de la notice). 6 hypothèses (scores pondérés, base votants décidés, 670 à 712 pondérés) ; sommes 99-101 (arrondis). 1 045 inscrits sur 1 135. H1/H6 : Attal (co-candidat du centre face à Philippe) non saisi ; H2 : Attal sans Philippe -> centre ; H3 : Philippe + Lisnard ; H4 : ni Philippe ni Attal (pas de centre) ; H5 : Philippe sans Lisnard. Tondelier, Villepin, Riner, Polony -> autres.');

insert into poll_results (poll_id, bloc_id, candidate_label, low_pct, high_pct, point_pct)
select id, 'droite', 'Retailleau (H1)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'centre', 'Philippe (H1)', 5, 5, 5 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H1)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H1)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H1)', 15, 15, 15 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H1)', 31, 31, 31 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Tondelier (H1)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H1)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H1)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H1)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lisnard', 'Lisnard (H1)', 15, 15, 15 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H1)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H2)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H2)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'centre', 'Attal (H2)', 5, 5, 5 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H2)', 15, 15, 15 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H2)', 34, 34, 34 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Tondelier (H2)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H2)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H2)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H2)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lisnard', 'Lisnard (H2)', 18, 18, 18 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H2)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H3)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H3)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'centre', 'Philippe (H3)', 7, 7, 7 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H3)', 14, 14, 14 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H3)', 33, 33, 33 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Tondelier (H3)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H3)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H3)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H3)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lisnard', 'Lisnard (H3)', 17, 17, 17 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H3)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H4)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H4)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H4)', 16, 16, 16 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H4)', 35, 35, 35 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H4)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H4)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H4)', 14, 14, 14 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lisnard', 'Lisnard (H4)', 20, 20, 20 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H4)', 5, 5, 5 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H5)', 5, 5, 5 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H5)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'centre', 'Philippe (H5)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H5)', 16, 16, 16 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H5)', 39, 39, 39 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H5)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H5)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H5)', 15, 15, 15 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H5)', 5, 5, 5 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'droite', 'Retailleau (H6)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'centre', 'Philippe (H6)', 6, 6, 6 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Zemmour (H6)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Roussel (H6)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lfi', 'Mélenchon (H6)', 13, 13, 13 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'rn', 'Le Pen (H6)', 32, 32, 32 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Tondelier (H6)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Arthaud (H6)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Dupont-Aignan (H6)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'gauche', 'Glucksmann (H6)', 12, 12, 12 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'lisnard', 'Lisnard (H6)', 14, 14, 14 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Villepin (H6)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Riner (H6)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464'
union all select id, 'autres', 'Polony (H6)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/add/2464';

update polls set notes = notes || ' Complété le 20 déc. 2026 par l''hypothèse du Baromètre élection présidentielle 2027 vague 1 d''OpinionWay pour RCF-La Vie (notice 10406, https://www.commission-des-sondages.fr/notices/add/2432 ; terrain 25-26 nov., 912 inscrits sur 1 020 : même terrain et même échantillon), libellée RCF-H : colonne « Publié » (1re valeur, identique à la dernière colonne ; somme 100) ; Attal (co-candidat du centre face à Philippe) non saisi ; Tondelier, Villepin, Riner -> autres.' where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf';

insert into poll_results (poll_id, bloc_id, candidate_label, low_pct, high_pct, point_pct)
select id, 'autres', 'Arthaud (RCF-H)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'lfi', 'Mélenchon (RCF-H)', 16, 16, 16 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Roussel (RCF-H)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Tondelier (RCF-H)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'gauche', 'Glucksmann (RCF-H)', 10, 10, 10 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Villepin (RCF-H)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'centre', 'Philippe (RCF-H)', 7, 7, 7 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Riner (RCF-H)', 2, 2, 2 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'droite', 'Retailleau (RCF-H)', 4, 4, 4 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'lisnard', 'Lisnard (RCF-H)', 11, 11, 11 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Dupont-Aignan (RCF-H)', 1, 1, 1 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'autres', 'Zemmour (RCF-H)', 3, 3, 3 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf'
union all select id, 'rn', 'Le Pen (RCF-H)', 33, 33, 33 from polls where source_url = 'https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10400-pres-iv-vague-5-opinionway-26-novembre.pdf';

commit;
