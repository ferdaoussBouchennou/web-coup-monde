// Données des actualités (structure complète)
const newsData = {
    // Toutes les actualités paginées (2 pages)
    all: [
        // Page 1 - Tableau de 9 actualités
        [
            {
                id: 1, // Identifiant unique
                category: "results", // Catégorie
                title: "Maroc 3-1 Côte d'Ivoire : Hakimi étincelant", // Titre
                excerpt: "Un triplé du latéral droit offre une victoire convaincante aux Lions", // Résumé
                date: "21 décembre 2025", // Date
                image: "news-images/image1.jpg", //Image
                // Contenu HTML complet
                content: `
                    <p>Dans une ambiance électrique au Stade Adrar d'Agadir, le Maroc a dominé la Côte d'Ivoire (3-1) grâce à un triplé historique d'Achraf Hakimi. Dès la 12e minute, le latéral droit a ouvert le score d'un coup franc magistral (20m), battant le gardien ivoirien Badra Sangaré d'une frappe enroulée en lucarne droite.</p>
                    <p>La première mi-temps a vu les Lions contrôler les débats (65% de possession, 8 tirs cadrés contre 2) avec une défense solide menée par Aguerd et Saïss, et un milieu à trois (Amrabat, Ounahi, Ziyech) dominant les échanges. En seconde période, Hakimi a confirmé sa grande forme : doublé à la 58e sur contre-attaque (passe de Ziyech) puis triplé sur penalty à la 72e (faute sur En-Nesyri), marquant ainsi le premier triplé de sa carrière en sélection.</p>
                    <p>Points clés du match :
                    <ul>
                        <li>Domination marocaine : 65% possession, 18 tirs contre 7</li>
                        <li>Hakimi décisif : 3 buts (coup franc, contre, penalty)</li>
                        <li>Réponse ivoirienne : But d'honneur de Haller (81e)</li>
                        <li>Impact tactique : Système en 4-3-3 parfaitement exécuté</li>
                    </ul>
                    </p>
                    <p>Conséquences de la victoire :
                    <ul>
                        <li>Le Maroc prend la tête du Groupe D (6 points)</li>
                        <li>Qualification mathématique pour les 8èmes</li>
                        <li>Série invaincue portée à 10 matches</li>
                        <li>Prochain match contre l'Afrique du Sud</li>
                    </ul>
                    </p>
                    <p>"Hakimi était irrésistible", a admis le coach ivoirien Gasset. "C'est le fruit de notre travail", a commenté Regragui, "mais le plus important reste à venir." Les Lions ont ainsi envoyé un message fort à leurs concurrents pour le titre.</p>
                `
            },
            {
                id: 2,
                category: "injuries",
                title: "CAN 2025 : Sadio Mané déclaré forfait",
                excerpt: "Le capitaine sénégalais souffre d'une déchirure musculaire et quitte la compétition",
                date: "20 décembre 2025",
                image: "news-images/image2.jpg",                
                content: `
                    <p>Le Sénégal subit un coup dur majeur avec l'annonce du forfait de Sadio Mané pour le reste de la CAN 2025. L'attaquant star a subi une déchirure musculaire de grade 2 aux ischio-jambiers droits lors de la séance d'entraînement d'hier. L'IRM pratiquée ce matin à l'hôpital Ibn Rochd de Casablanca a confirmé les craintes du staff médical.</p>
                    <p>Détails de la blessure :
                    <ul>
                        <li>Type : Déchirure partielle (grade 2) du muscle ischio-jambier</li>
                        <li>Délai de récupération : 6 semaines minimum</li>
                        <li>Mécanisme : Blessure sans contact lors d'un changement de direction</li>
                        <li>Traitement : Repos complet puis rééducation progressive</li>
                    </ul>
                    </p>
                    <p>"C'est une perte immense pour nous", a déclaré Aliou Cissé, visiblement ému. "Sadio est notre leader et notre meilleur joueur, mais nous devons trouver des solutions." Le sélectionneur devrait opter pour une attaque composée de : Ismaila Sarr (pointe), Nicolas Jackson (ailier gauche) et Iliman Ndiaye (ailier droit).</p>
                    <p>Conséquences immédiates :
                    <ul>
                        <li>Mané rate les quarts contre le Maroc prévus dans 5 jours</li>
                        <li>Perte du meilleur buteur sénégalais en activité (37 buts)</li>
                        <li>Problème de leadership dans le groupe</li>
                    </ul>
                    </p>
                    <p>Ce forfait relance également des questions sur :
                    <ul>
                        <li>La préparation physique de Mané avec Al-Nassr</li>
                        <li>Son avenir en sélection (33 ans en avril)</li>
                        <li>L'équilibre offensif des Lions de la Téranga</li>
                    </ul>
                    </p>
                    <p>Le staff médical a précisé que le joueur resterait avec le groupe pour soutenir ses coéquipiers avant de rejoindre Riyad pour sa rééducation. Un coup dur pour les ambitions sénégalaises de conserver leur titre continental.</p>
                `
            },
            {
                id: 3,
                category: "incidents",
                title: "Altercation entre les sélectionneurs du Congo et du Burkina Faso",
                excerpt: "Les deux techniciens en viennent aux mains après un penalty contesté en fin de match",
                date: "19 décembre 2025",
                image: "news-images/image3.jpg",                
                content: `
                    <p>Le match tendu entre le Congo et le Burkina Faso (1-1) a dégénéré en véritable pugilat entre les deux sélectionneurs à l'issue de la rencontre. Le Français Sébastien Desabre (Congo) et le Burkinabè Brama Traoré en sont venus aux mains après un penalty sifflé dans les arrêts de jeu.</p>
                    <p>L'incident s'est produit lorsque :
                    <ul>
                        <li>L'arbitre accorde un penalty controversé au Burkina à la 93e minute</li>
                        <li>Bertrand Traoré transforme le tir et sauve le match nul</li>
                        <li>Desabre accuse ouvertement Traoré d'avoir simulé</li>
                        <li>Les techniciens s'invectivent puis en viennent aux poussades</li>
                    </ul>
                    </p>
                    <p>"C'était une décision scandaleuse qui a volé notre victoire", a tempêté Desabre, encore visiblement furieux en conférence de presse. Son homologue burkinabè a rétorqué : "Il ferait mieux de se remettre en question plutôt que d'insulter mes joueurs."</p>
                    <p>La CAF a immédiatement réagi :
                    <ul>
                        <li>Ouverture d'une enquête disciplinaire</li>
                        <li>Audition des deux techniciens prévue sous 48h</li>
                        <li>Risque de suspension pour les prochains matches</li>
                    </ul>
                    </p>
                    <p>Les images montrent clairement Desabre donner un coup d'épaule à Traoré avant que les staffs ne interviennent pour séparer les deux hommes. Plusieurs joueurs ont dû jouer les médiateurs pour éviter que la situation ne dégénère davantage.</p>
                    <p>Ce nouvel incident ternit l'image de la CAN 2025, après plusieurs altercations similaires en phase de groupes. Le président de la CAF a prévenu qu'il "sanctionnerait sévèrement tout comportement antisportif".</p>
                    <p>Sur le plan sportif, ce résultat laisse les deux équipes en mauvaise position pour la qualification, rendant la tension encore plus palpable. Le Congo devra affronter le Maroc et le Burkina le Sénégal pour leur dernier match de poule.</p>
                `
            },
            {
                id: 4,
                category: "teams",
                title: "Révolution tactique : Le Maroc adopte le 3-5-2 avant les quarts",
                excerpt: "Regragui surprend avec une nouvelle disposition à trois défenseurs pour affronter le Sénégal",
                date: "18 décembre 2025",
                image: "news-images/image4.jpg",                
                content: `
                    <p>À trois jours du choc contre le Sénégal en quarts de finale de la CAN 2025, Walid Regragui a créé la surprise lors de la séance d'entraînement à huis clos ce matin en testant une formation en 3-5-2. Cette disposition marque un changement radical après le 4-3-3 utilisé jusqu'ici dans le tournoi.</p>
                    <p>Selon nos informations, le trio défensif serait composé de Romain Saïss (capitaine), Nayef Aguerd et Chadi Riad. La grande nouveauté concerne Achraf Hakimi, qui évoluerait en piston droit avec une liberté offensive accrue, tandis que Noussair Mazraoui serait repositionné en milieu axial aux côtés de Sofyan Amrabat et Azzedine Ounahi.</p>
                    <p>"Nous devons nous adapter à chaque adversaire", a expliqué Regragui aux journalistes. "Le 3-5-2 nous donne plus de stabilité défensive contre les attaques sénégalaises tout en permettant à Hakimi d'exprimer tout son potentiel offensif." Cette configuration permettrait également d'optimiser les montées des latéraux, point fort du jeu marocain.</p>
                    <p>Les observateurs présents ont noté plusieurs points clés lors de la séance :
                    <ul>
                        <li>Rotation rapide du ballon entre les trois défenseurs centraux</li>
                        <li>Montées synchronisées des pistons Hakimi et Ziyech</li>
                        <li>Nouvelle association Amrabat-Mazraoui en récupération</li>
                    </ul>
                    </p>
                    <p>Cette évolution tactique intervient alors que le Maroc n'a encaissé qu'un seul but en trois matches. "C'est une solution intéressante contre les équipes qui utilisent des attaquants rapides comme Ismaïla Sarr", analyse l'ex-international marocain Mustapha Hadji.</p>
                    <p>Reste à savoir si cette nouvelle disposition sera maintenue pour le match. Plusieurs joueurs, dont Hakimi, l'ont déjà expérimentée en club. Un atout précieux pour appréhender ce changement stratégique à un stade aussi avancé de la compétition.</p>
                `
            },
            {
                id: 5,
                category: "transfers",
                title: "Hakimi dans le viseur du Real Madrid : Un retour aux sources ?",
                excerpt: "Le latéral marocain, en pleine CAN, suscite l'intérêt de son ancien club pour un transfert record",
                date: "17 décembre 2025",
                image: "news-images/image5.jpg",                
                content: `
                    <p>Alors qu'il brille avec le Maroc en CAN 2025, Achraf Hakimi fait l'objet d'un intérêt marqué du Real Madrid, selon plusieurs sources proches du club espagnol. Les Merengues envisageraient un offre avoisinant les 80 millions d'euros pour rapatrier l'international marocain, formé à La Fabrica entre 2006 et 2016 avant de quitter le club faute de temps de jeu.</p>
                    <p>"C'est un dossier que nous suivons avec attention", a confié un émissaire madrilène présent à Rabat. Le président Florentino Pérez verrait en Hakimi (26 ans) la solution idéale pour remplacer Dani Carvajal (33 ans), dont le contrat expire en 2026. Le latéral droit, sous contrat avec le PSG jusqu'en 2026, aurait déjà fait part de son intérêt pour un retour dans son club formateur.</p>
                    <p>Interrogé en conférence de presse après le match contre la Côte d'Ivoire, Hakimi est resté évasif : "Je suis 100% concentré sur la CAN et l'objectif de remporter le titre avec le Maroc. Les discussions concernant mon avenir auront lieu au bon moment, avec mon agent et ma famille." Des propos qui n'ont pas éteint les rumeurs.</p>
                    <p>Ce possible transfert créerait une situation inédite : Hakimi deviendrait le premier joueur marocain à rejoindre le Real Madrid depuis Mehdi Nafti en 2000. Selon le journal Marca, les négociations pourraient s'accélérer après la CAN, avec un salaire annuel estimé à 9 millions d'euros net.</p>
                    <p>Plusieurs observateurs soulignent cependant les obstacles potentiels : le PSG ne souhaiterait pas se séparer d'un élément clé de son effectif, et la clause de départ pourrait atteindre les 100 millions. Par ailleurs, Manchester City et Bayern Munich suivraient également le dossier de près.</p>
                    <p>Une chose est sûre : les performances tonitruantes d'Hakimi en CAN (3 buts en 2 matchs) n'ont fait qu'attiser les convoitises. Le latéral, meilleur joueur africain en 2024, semble au sommet de son art et pourrait vivre un mercato mouvementé.</p>
                `
            },
            {
                id: 6,
                category: "results",
                title: "Sénégal 2-0 Burkina Faso : Les Lions qualifiés sans trembler",
                excerpt: "Malgré l'absence de Mané, le Sénégal domine et se qualifie pour les quarts",
                date: "16 décembre 2025",
                image: "news-images/image6.jpg",                
                content: `
                    <p>Dans un match maîtrisé de bout en bout, le Sénégal s'est imposé 2-0 face au Burkina Faso au Stade de Marrakech, validant ainsi son ticket pour les quarts de finale de la CAN 2025. Privés de leur capitaine Sadio Mané (blessé), les Lions de la Téranga ont montré une belle solidarité collective devant 45,000 spectateurs.</p>
                    <p>Le premier but est venu à la 53e minute sur une contre-attaque fulgurante : Ismaïla Sarr a conclu une action démarrée dans sa propre surface par Edouard Mendy, profitant d'un centre millimétré de Krépin Diatta pour tromper Hervé Koffi d'une frappe croisée du gauche. "C'est le genre d'action qu'on travaille à l'entraînement", a commenté Sarr après le match.</p>
                    <p>La victoire a été scellée à la 78e minute par Nicolas Jackson, qui a repris de la tête un corner bien tiré par Pape Matar Sarr. Le jeune attaquant de Chelsea, aligné en pointe à la place de Mané, a ainsi marqué son premier but en compétition internationale. "C'était important de montrer qu'on peut gagner sans Sadio", a souligné le sélectionneur Aliou Cissé.</p>
                    <p>Statistiquement, le Sénégal a dominé son sujet avec 62% de possession, 14 tirs dont 6 cadrés, contre seulement 3 tentatives burkinabés. Les Stallions n'ont d'ailleurs jamais inquiété sérieusement Edouard Mendy, auteur d'une sortie décisive à la 32e minute sur Bertrand Traoré.</p>
                    <p>Avec cette victoire, le Sénégal termine en tête du Groupe C avec 7 points et affrontera en quarts le deuxième du Groupe D. Le Burkina Faso, troisième avec 4 points, devra attendre les autres résultats pour savoir s'il se qualifie parmi les meilleurs troisièmes.</p>
                    <p>"Nous progressons match après match", a analysé Aliou Cissé. "Maintenant, l'objectif est clair : défendre notre titre jusqu'au bout." La route semble ouverte pour les champions en titre, qui n'ont toujours pas encaissé le moindre but dans ce tournoi.</p>
                `
            },
            {
                id: 7,
                category: "injuries",
                title: "Nigeria en alerte : Osimhen victime d'une entorse grave",
                excerpt: "L'attaquant phare des Super Eagles pourrait manquer le quart de finale décisif",
                date: "15 décembre 2025",
                image: "news-images/image7.jpg",                
                content: `
                    <p>Coup de tonnerre dans la sélection nigériane : Victor Osimhen, meilleur buteur des éliminatoires de la CAN, a subi une entorse de grade 2 à la cheville droite lors de la dernière séance d'entraînement. L'incident s'est produit lors d'un duel aérien avec son coéquipier William Troost-Ekong, obligeant le Ballon d'Or africain 2024 à quitter le terrain immédiatement.</p>
                    <p>Les examens IRM réalisés ce matin à l'hôpital militaire de Rabat ont confirmé les craintes du staff médical. "Le ligament latéral externe est partiellement rompu", a révélé le Dr. Ibrahim Mustapha, médecin de l'équipe. "Le délai de récupération est estimé entre 10 et 15 jours, ce qui le rend très incertain pour le quart de finale contre le Maroc."</p>
                    <p>Cette blessure intervient au pire moment pour les Super Eagles, alors qu'Osimhen (26 ans) venait d'inscrire un doublé contre l'Égypte (3-1). En son absence, le sélectionneur José Peseiro devrait opter pour un duo Terem Moffi - Ademola Lookman en attaque, avec Samuel Chukwueze en appui.</p>
                    <p>"C'est un coup dur psychologiquement", a admis Peseiro lors de la conférence de presse. "Victor est notre leader offensif, mais nous avons d'autres solutions. Nous allons revoir notre dispositif tactique en conséquence." Des propos qui masquent mal l'inquiétude nigériane à l'approche du choc face aux Lions de l'Atlas.</p>
                    <p>Plusieurs spécialistes soulignent l'impact considérable de cette absence :
                    <ul>
                        <li>Osimhen a marqué 8 des 12 buts nigérians en 2025</li>
                        <li>Taux de conversion exceptionnel (35% de ses tirs cadrés)</li>
                        <li>Présence aérienne irremplaçable (1.86m, 78kg)</li>
                    </ul>
                    </p>
                    <p>La Fédération nigériane a néanmoins tenu à rassurer les supporters : "Nous mettons tout en œuvre pour optimiser sa récupération. Des spécialistes en physiothérapie arrivent ce soir de Naples", club où évolue habituellement Osimhen.</p>
                    <p>Dans le pire des scénarios, le Nigeria pourrait devoir se passer de son attaquant star pour le reste de la compétition. Une perspective qui modifierait considérablement les pronostics pour le titre.</p>
                `
            },
            {
                id: 8,
                category: "incidents",
                title: "Le Cameroun-Mali interrompu 23 minutes",
                excerpt: "Un incident technique rare force l'arrêt du match dans des conditions exceptionnelles",
                date: "14 décembre 2025",
                image: "news-images/image8.jpg",                
                content: `
                    <p>Le choc entre le Cameroun et le Mali (0-0) a connu un épisode insolite à la 63e minute lorsque trois des quatre tours d'éclairage du Stade de Marrakech se sont brutalement éteints, plongeant près de 60% de la pelouse dans l'obscurité. L'arbitre Janny Sikazwe a immédiatement suspendu la rencontre pour des raisons de sécurité, déclenchant une interruption de 23 minutes qui a profondément modifié le rythme du match.</p>
                    <p>Selon le directeur technique du stade, Mohamed El Kaabi, une surtension dans le transformateur principal serait à l'origine de cette panne inédite depuis l'inauguration du stade en 2011. "Le système de secours s'est activé automatiquement, mais ne couvrait que 40% de l'aire de jeu", a-t-il expliqué aux médias. "Nous avons dû procéder à un redémarrage complet du réseau."</p>
                    <p>Pendant l'interruption, les 45,000 spectateurs ont vécu des moments de tension :
                    <ul>
                        <li>Les joueurs sont retournés aux vestiaires par mesure de précaution</li>
                        <li>Le staff malien a protesté contre la reprise du match</li>
                        <li>Des supporters ont entamé des chants pour maintenir l'ambiance</li>
                    </ul>
                    </p>
                    <p>Le président de la CAF, Patrice Motsepe, présent dans les tribunes, a immédiatement ordonné une enquête technique. "Ce type d'incident est inacceptable dans une compétition de ce niveau", a-t-il déclaré. Des sanctions pourraient être prises contre l'organisateur local, bien que le match ait finalement pu se terminer.</p>
                    <p>Sur le plan sportif, cet incident a complètement coupé l'élan des Lions Indomptables qui dominaient alors les débats. "C'est comme si on avait joué deux matches différents", a regretté le capitaine camerounais Vincent Aboubakar. Le sélectionneur malien Éric Chelle a quant à lui dénoncé "des conditions inéquitables".</p>
                    <p>La CAF a confirmé qu'une inspection technique approfondie aurait lieu dans les 48 heures, tandis que le prochain match prévu dans ce stade (Maroc-Afrique du Sud) est maintenu. Cet incident relance cependant le débat sur les infrastructures en Afrique, six ans après des problèmes similaires lors de la CAN 2019 en Égypte.</p>
                `
            },
            {
                id: 9,
                category: "teams",
                title: "Algérie : Cinq changements majeurs pour le match décisif",
                excerpt: "Le sélectionneur algérien modifie profondément son équipe avant la rencontre contre le Cameroun",
                date: "13 décembre 2025",
                image: "news-images/image9.jpg",                
                content: `
                    <p>À la veille du match crucial contre le Cameroun, le sélectionneur algérien Djamel Belmadi a surpris en annonçant cinq modifications dans son onze de départ. Cette décision fait suite aux performances décevantes contre l'Angola (0-0) et le Burkina Faso (1-1) qui placent les Fennecs dans une situation délicate pour la qualification.</p>
                    <p>Les principaux changements concernent :
                    <ul>
                        <li>Le retour d'Youcef Atal comme latéral droit</li>
                        <li>La première titularisation du jeune milieu Ahmed Kendouci</li>
                        <li>L'alignement d'Amine Gouiri en attaque</li>
                        <li>La confiance accordée à Anthony Mandrea dans les buts</li>
                        <li>Le repositionnement de Ismaël Bennacer en meneur de jeu</li>
                    </ul>
                    </p>
                    <p>"Nous devons trouver un nouvel équilibre", a expliqué Belmadi lors de sa conférence de presse. "Ces ajustements répondent à des besoins tactiques précis pour faire face au Cameroun." Le technicien a notamment souligné la nécessité de "plus de créativité et de mobilité" dans le jeu algérien.</p>
                    <p>Ces modifications s'accompagnent d'une évolution du schéma tactique, avec un passage à un 4-2-3-1 qui devrait permettre :
                    <ul>
                        <li>Une meilleure occupation du terrain</li>
                        <li>Plus de variété offensive</li>
                        <li>Une couverture défensive renforcée</li>
                    </ul>
                    </p>
                    <p>La presse algérienne relève que trois des nouveaux titulaires n'ont jamais commencé un match dans cette CAN, ce qui représente un pari audacieux pour Belmadi. "Nous avons pleinement confiance dans ce groupe", a insisté le capitaine Riyad Mahrez, qui devrait cette fois commencer la rencontre sur le banc.</p>
                    <p>Avec cette nouvelle configuration, l'Algérie espère retrouver son efficacité devant le but et se qualifier pour les quarts de finale. Le dernier match de poule, prévu au Stade Nelson Mandela, s'annonce décisif pour l'avenir des Fennecs dans la compétition.</p>
                `
            }
        ],
        // Page 2 - Tableau de 7 actualités
        [
            {
                id: 10,
                category: "transfers",
                title: "PSG prêt à activer la clause libératoire d'Osimhen",
                excerpt: "Le club parisien prépare une offre de 120M€ pour l'attaquant nigérian après ses exploits en CAN",
                date: "12 décembre 2025",
                image: "news-images/image10.jpg",                
                content: `
                    <p>Le Paris Saint-Germain s'apprêterait à lancer une offre de 120 millions d'euros pour activer la clause libératoire de Victor Osimhen au Napoli, selon plusieurs sources proches du dossier. L'attaquant nigérian (26 ans) est devenu la priorité absolue du club parisien après ses performances remarquées à la CAN 2025, où il a déjà marqué 4 buts en 3 matches avec les Super Eagles.</p>
                    <p>Détails clés du transfert potentiel :
                    <ul>
                        <li>Clause de départ : 120M€ valable jusqu'au 15 janvier</li>
                        <li>Contrat proposé : 5 ans à 12M€ net par an</li>
                        <li>Calendrier : PSG veut boucler l'affaire avant les phases finales de la CAN</li>
                        <li>Concurrence : Chelsea surveille mais privilégie Ivan Toney</li>
                    </ul>
                    </p>
                    <p>Le directeur sportif Luis Campos serait en contact direct avec l'agent d'Osimhen, Roberto Calenda, depuis lundi. Une source proche du dossier confie : "L'intérêt est réciproque. Victor voit le PSG comme la plateforme idéale pour viser le Ballon d'Or tout en jouant chaque année la Ligue des Champions."</p>
                    <p>Situation actuelle du joueur à Naples :
                    <ul>
                        <li>Contrat jusqu'en 2026 mais relations tendues depuis l'affaire TikTok</li>
                        <li>A déjà refusé deux propositions d'extension</li>
                        <li>Le président De Laurentiis pourrait préférer encaisser plutôt que risquer une dépréciation</li>
                    </ul>
                    </p>
                    <p>L'impact potentiel d'Osimhen au PSG :
                    <ul>
                        <li>Deviendrait le joueur africain le mieux payé de l'histoire de la Ligue 1</li>
                        <li>Remplaçant idéal pour Kylian Mbappé vieillissant</li>
                        <li>Parle déjà français après son passage à Lille (2019-2020)</li>
                    </ul>
                    </p>
                    <p>Les examens médicaux pourraient être organisés au Maroc si nécessaire, le PSG souhaitant finaliser l'opération avant que d'éventuels succès du Nigeria en CAN ne compliquent la donne. L'entourage du joueur insiste qu'aucune décision ne sera prise avant la fin du tournoi, mais des sources évoquent une probabilité de "85% que le transfert se concrétise".</p>
                `
            },
            {
                id: 11,
                category: "results",
                title: "Tunisie 1-0 Mali : Qualification arrachée in extremis",
                excerpt: "Khazri offre la victoire aux Aigles de Carthage sur penalty dans les arrêts de jeu",
                date: "11 décembre 2025",
                image: "news-images/image11.jpg",
                content: `
                    <p>Dans un match haletant au Stade Olympique de Sousse, la Tunisie s'est qualifiée pour les quarts de finale de la CAN 2025 grâce à une victoire 1-0 contre le Mali, obtenue dans les derniers instants de la rencontre. Le capitaine Wahbi Khazri a transformé un penalty crucial à la 92e minute, offrant aux Aigles de Carthage une qualification qui semblait compromise pendant près de 90 minutes.</p>
                    <p>Le penalty a été sifflé après une main évidente du défenseur malien Moussa Sissako dans la surface, suite à un corner bien tiré par Anis Ben Slimane. Khazri, froid comme un glacier, a envoyé le gardien malien Djigui Diarra sur la fausse piste avant de placer le ballon dans le petit filet droit.</p>
                    <p>Le match, très équilibré statistiquement, a vu :
                    <ul>
                        <li>58% de possession pour le Mali contre 42% pour la Tunisie</li>
                        <li>12 tirs cadrés (7 pour le Mali, 5 pour la Tunisie)</li>
                        <li>Une défense tunisienne héroïque avec 23 tacles réussis</li>
                        <li>3 arrêts décisifs du gardien tunisien Bechir Ben Saïd</li>
                    </ul>
                    </p>
                    <p>"C'est le résultat d'un immense travail collectif", a déclaré le sélectionneur tunisien Jalel Kadri, visiblement ému. "Nous avons souffert mais montré le caractère nécessaire. Ce penalty en fin de match est la récompense de notre persévérance."</p>
                    <p>Du côté malien, la déception était immense. "Nous dominons le match mais ne marquons pas, c'est le football", a regretté Éric Chelle, le coach des Aigles. Le Mali, pourtant favori, quitte la compétition prématurément malgré ses bonnes intentions.</p>
                    <p>Avec cette victoire, la Tunisie termine deuxième de son groupe et affrontera en quarts le vainqueur du groupe D. Les supporters tunisiens, venus en masse malgré le froid hivernal, ont célébré tard dans la nuit cette qualification obtenue dans des conditions dramatiques.</p>
                `
            },
            {
                id: 12,
                category: "injuries",
                title: "CAN 2025 : André Onana victime d'une commotion cérébrale",
                excerpt: "Le gardien camerounais hospitalisé après un choc violent en match",
                date: "10 décembre 2025",
                image: "news-images/image12.jpg",                
                content: `
                    <p>Scène d'inquiétude lors du Cameroun-Mali : André Onana a été évacué sur civière à la 34e minute après un violent choc avec l'attaquant malien El Bilal Touré. Transporté directement à l'hôpital universitaire de Yaoundé, le portier international présente selon les premiers diagnostics une commotion cérébrale et un traumatisme facial.</p>
                    <p>Détails médicaux :
                    <ul>
                        <li>Commotion cérébrale confirmée par scanner</li>
                        <li>Traumatisme maxillo-facial sans fracture détectée</li>
                        <li>Perte de connaissance initiale de 30 secondes</li>
                        <li>Pronostic vital non engagé mais indisponibilité minimum de 10 jours</li>
                    </ul>
                    </p>
                    <p>Conséquences sportives :
                    <ul>
                        <li>Forfait certain pour le quart de finale contre l'Algérie</li>
                        <li>Devis Mouko (31 ans) prendrait le relais dans les buts</li>
                        <li>Répercussions sur le mercato hivernal (intérêt de Manchester United)</li>
                    </ul>
                    </p>
                    <p>"André est conscient et stable", a rassuré le Dr. Nkongo, médecin de l'équipe. "Le protocole commotion sera strictement appliqué." La Fécafoot a annoncé qu'il resterait sous surveillance 48h avant un nouveau bilan.</p>
                `
            },
            {
                id: 13,
                category: "incidents",
                title: "Arbitrage controversé favorise l'Égypte face au Ghana",
                excerpt: "Une décision VAR litigieuse provoque l'indignation générale et une enquête de la CAF",
                date: "9 décembre 2025",
                image: "news-images/image13.jpg",                
                content: `
                    <p>Le match crucial entre l'Égypte et le Ghana (1-0) a été marqué par une décision arbitrale hautement controversée à la 78e minute. Alors que le score était toujours vierge, Mohamed Salah a marqué après un corner, mais les images montrent clairement que Mostafa Mohamed avait commis une faute évidente sur le gardien ghanéen Richard Ofori, le poussant violemment alors qu'il tentait d'intervenir. Malgré la consultation du VAR, l'arbitre zambien Janny Sikazwe a maintenu sa décision, déclenchant la colère des joueurs ghanéens et de leur staff technique.</p>
                    <p>"C'est une décision inacceptable à ce niveau de compétition", a tempêté Chris Hughton, le sélectionneur du Ghana, après le match. "Nous avons envoyé toutes les preuves vidéo à la CAF. Le gardien était clairement gêné dans son action." Les images montrent en effet un contact manifeste, avec une poussée de l'attaquant égyptien qui a déséquilibré Ofori l'empêchant de jouer le ballon.</p>
                    <p>La Confédération Africaine de Football a réagi promptement en annonçant l'ouverture d'une enquête approfondie. Le président de la CAF, Patrice Motsepe, a déclaré : "Nous examinons toutes les décisions litigieuses avec la plus grande attention. La crédibilité de notre compétition est en jeu." Des sources internes indiquent que l'arbitre pourrait être suspendu pour les prochains matches de la compétition.</p>
                    <p>Sur le plan sportif, cette victoire permet à l'Égypte de se qualifier pour les quarts de finale au détriment du Ghana. Les Black Stars, double finalistes en 2010 et 2015, quittent ainsi prématurément la compétition dans une ambiance électrique. Plusieurs incidents ont éclaté après le match, nécessitant l'intervention des forces de sécurité.</p>
                    <p>Cette polémique relance le débat sur la qualité de l'arbitrage en Afrique, alors que la CAF avait pourtant mis en place un programme de formation spécifique pour cette CAN 2025. L'instance continentale devrait rendre sa décision dans les 48 heures, mais le résultat du match ne sera vraisemblablement pas remis en cause.</p>
                `
            },
            {
                id: 14,
                category: "teams",
                title: "La Côte d'Ivoire change tout",
                excerpt: "5 nouveaux titulaires pour le dernier match de poule.",
                date: "8 décembre 2025",
                image: "news-images/image14.jpg",                
                "content": `
                    <p>Face à la menace d'une élimination précoce, le sélectionneur ivoirien Jean-Louis Gasset a opéré une véritable révolution tactique en annonçant cinq changements dans son onze de départ pour le match crucial contre le Maroc. Parmi les nouveaux titulaires figurent le jeune milieu de 22 ans Kader Keïta et l'arrière gauche Ghislain Konan, qui n'avaient encore joué aucun minute dans le tournoi.</p>
                    <p>"Après deux performances en dessous de nos standards, nous devons tout repenser", a expliqué Gasset lors de la conférence de presse d'avant-match. "Ces changements ne sont pas une punition mais une nécessité sportive." Le technicien français a notamment pointé du doigt le manque de créativité en milieu de terrain et une défense trop passive.</p>
                    <p>Les principaux changements :
                    <ul>
                        <li>Simon Deli remplace Eric Bailly en défense centrale</li>
                        <li>Kader Keïta prend la place de Franck Kessié au milieu</li>
                        <li>Maxwel Cornet et Nicolas Pépé retournent sur les ailes</li>
                        <li>Sébastien Haller remplace Jean-Philippe Krasso en attaque</li>
                    </ul>
                    </p>
                    <p>Cette refonte intervient après un nul décevant contre la Namibie (0-0) et une défaite serrée contre le Sénégal (1-0). Les Éléphants, finalistes en 2023, doivent absolument gagner contre le Maroc pour espérer se qualifier comme meilleurs troisièmes.</p>
                    <p>"Nous connaissons la pression, mais ces changements vont apporter de la fraîcheur", a assuré Serge Aurier, le capitaine. Le latéral droit, l'un des seuls à conserver sa place, devra composer avec une toute nouvelle charnière centrale.</p>
                    <p>Face à eux, le Maroc alignera quant à lui une équipe type, Walid Regragui ayant annoncé qu'il "ne changerait pas une équipe qui gagne". Le choc des philosophies promet d'être passionnant ce soir au Stade Alassane Ouattara.</p>
                `
            },
            {
                id: 15,
                category: "results",
                title: "Maroc 2-0 Afrique du Sud : Les Lions dominent sans partage",
                excerpt: "Ziyech et Ounahi scellent une qualification maîtrisée pour les quarts de finale",
                date: "7 décembre 2025",
                image: "news-images/image15.jpg",                
                content: `
                    <p>Dans un Stade Mohammed V en ébullition, le Maroc a validé son ticket pour les quarts de finale de la CAN 2025 avec une victoire sans appel 2-0 contre l'Afrique du Sud. Hakim Ziyech (53e) et Azzedine Ounahi (72e) ont offert aux Lions de l'Atlas une qualification méritée, confirmant leur statut de favori de la compétition.</p>
                    <p>Le match a basculé en seconde période sur une action magistrale du duo Ziyech-En-Nesyri : le joueur du Galatasaray a crucifié le gardien Ronwen Williams d'une frappe enroulée après un une-deux parfait avec son attaquant. Ounahi a doublé la mise vingt minutes plus tard en exploitant un rebond après une frappe de Amine Adli, scellant le destin des Bafana Bafana.</p>
                    <p>Principaux enseignements tactiques :
                    <ul>
                        <li>70% de possession pour le Maroc (record du tournoi)</li>
                        <li>16 tirs dont 7 cadrés contre seulement 3 pour l'Afrique du Sud</li>
                        <li>Une défense marocaine imprenable (0 but encaissé en 3 matches)</li>
                        <li>5 corners bien exploités par les Lions</li>
                    </ul>
                    </p>
                    <p>"Cette équipe grandit match après match", a souligné Walid Regragui, le sélectionneur marocain. "Contrôler un adversaire aussi dangereux que l'Afrique du Sud avec cette autorité, c'est la preuve que notre préparation porte ses fruits." Le technicien a particulièrement salué la performance de Sofyan Amrabat, auteur de 12 récupérations balle au milieu.</p>
                    <p>Du côté sud-africain, l'amertume était palpable. "Nous avons été punis pour nos erreurs défensives", a reconnu Hugo Broos, le coach des Bafana Bafana. Percy Tau, pourtant dangereux en contre, n'a pas trouvé la faille face à Yassine Bounou, auteur d'un arrêt décisif à la 34e minute sur une frappe en pivot de l'attaquant de Al Ahly.</p>
                    <p>Cette victoire permet au Maroc :
                    <ul>
                        <li>D'égaler son meilleur départ en CAN (3 victoires en 3 matches)</li>
                        <li>De maintenir sa série invaincue contre l'Afrique du Sud depuis 2019</li>
                        <li>D'attendre sereinement son adversaire en quarts (Sénégal ou Cap-Vert)</li>
                    </ul>
                    </p>
                    <p>Les supporters marocains, qui ont rempli le stade à 95%, ont réservé une ovation debout à leurs joueurs à la fin de la rencontre. Prochain rendez-vous le 14 décembre pour un quart de finale qui s'annonce déjà historique.</p>
                `
            },
            {
                id: 16,
                category: "teams",
                title: "Le Nigeria mise sur sa jeunesse face à la crise des blessures",
                excerpt: "Trois espoirs appelés en urgence avant le choc contre le Sénégal",
                date: "6 décembre 2025",
                image: "news-images/image16.jpg",                
                content: `
                    <p>Le sélectionneur nigérian José Peseiro a été contraint de revoir ses plans après une vague de blessures touchant trois titulaires. En réponse à cette crise, il a convoqué trois jeunes espoirs du championnat local pour le match décisif contre le Sénégal : Ibrahim Mohammed (19 ans, milieu), Adebayo Johnson (20 ans, attaquant) et Chinedu Okeke (20 ans, défenseur).</p>
                    <p>"Ces jeunes ont démontré qu'ils avaient la qualité nécessaire pour ce niveau de compétition", a déclaré Peseiro lors d'une conférence de presse tendue. "Ibrahim Mohammed est probablement le plus grand talent que le Nigeria ait produit depuis Jay-Jay Okocha."</p>
                    <p>Les blessures concernent :
                    <ul>
                        <li>Victor Osimhen (attaque) - blessure à la cuisse</li>
                        <li>Wilfred Ndidi (milieu) - entorse cheville</li>
                        <li>William Troost-Ekong (défense) - claquage musculaire</li>
                    </ul>
                    </p>
                    <p>Mohammed, formé à l'académie de Lagos, a déjà attiré l'attention des grands clubs européens. "C'est un milieu complet, à la fois récupérateur et créatif", analyse Sunday Oliseh, ancien capitaine des Super Eagles. "Son appel n'est pas un coup de poker mais la reconnaissance de son immense talent."</p>
                    <p>Cette décision audacieuse intervient à deux jours seulement du choc contre le Sénégal, où le Nigeria doit au moins un point pour assurer sa qualification. "Nous n'avons pas le choix, ces jeunes vont devoir assumer", a reconnu le capitaine Ahmed Musa, chargé de les intégrer rapidement au groupe.</p>
                    <p>Les observateurs notent que cette génération dorée a remporté la dernière Coupe d'Afrique des Nations U20, où Mohammed avait été élu meilleur joueur du tournoi. Un atout psychologique non négligeable selon l'équipe technique.</p>
                    <p>Face à eux, le Sénégal alignera une équipe expérimentée, ce qui promet un fascinant duel des générations. Le sélectionneur Aliou Cissé a d'ailleurs déclaré : "Nous les prendrons très au sérieux, la jeunesse n'excuse pas le talent."</p>
                `
            }
        ]
    ],
    // Actualités par catégorie (références par ID)
    categories: {
        results: [1, 6, 11, 15], // IDs des actualités de résultats
        injuries: [2, 7, 12], // IDs des actualités de blessures
        incidents: [3, 8, 13], // IDs des actualités d'incidents
        teams: [4, 9, 14, 16], // IDs des actualités d'équipes
        transfers: [5, 10] // IDs des actualités de transferts
    }
};

// Fonction utilitaire pour trouver une actualité par son ID
function findNewsById(id) {
    for (const page of newsData.all) { // Parcours toutes les pages
        for (const item of page) { // Parcours toutes les actualités de la page
            if (item.id === id) return item; // Retourne si l'ID correspond
        }
    }
    return null; // Retourne null si non trouvé
}

// Affiche les détails d'une actualité
function showNewsDetails(newsId) {
    const newsItem = findNewsById(newsId); // Trouve l'actualité correspondante
    if (!newsItem) return; // Sort si non trouvé

    // Masque la navigation par catégories
    document.getElementById('categories-nav-container').style.display = 'none';

    // Masque tous les conteneurs d'actualités
    document.querySelectorAll('[id$="-container"]').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.pagination').forEach(el => el.style.display = 'none');
    
    // Affiche le conteneur des détails
    const detailsContainer = document.getElementById('news-details-container');
    detailsContainer.classList.remove('news-details-hidden');
    detailsContainer.classList.add('visible');
    
    // Remplit le contenu des détails
    const detailsContent = document.querySelector('.news-details-content');
    detailsContent.innerHTML = `
        <div class="news-details-meta">
            <span class="news-details-category">${getCategoryName(newsItem.category)}</span>
            <span class="news-details-date">${newsItem.date}</span>
        </div>
        <h1 class="news-details-title">${newsItem.title}</h1>
        <img src="${newsItem.image}" alt="${newsItem.title}" class="news-details-image">
        <div class="news-details-text">
            ${newsItem.content}
        </div>
    `;
    
    // Fait défiler jusqu'aux détails
    detailsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Masque les détails d'une actualité
function hideNewsDetails() {
    // Affiche la navigation par catégories
    document.getElementById('categories-nav-container').style.display = 'block';

    // Affiche tous les conteneurs d'actualités
    document.querySelectorAll('[id$="-container"]').forEach(el => el.style.display = 'flex');
    
    // Affiche la pagination si sur l'onglet "Toutes"
    if (document.querySelector('#all-tab').classList.contains('active')) {
        document.querySelectorAll('.pagination').forEach(el => el.style.display = 'flex');
    }
    
    // Masque le conteneur des détails et vide son contenu
    const detailsContainer = document.getElementById('news-details-container');
    detailsContainer.classList.remove('visible');
    detailsContainer.classList.add('news-details-hidden');
    document.querySelector('.news-details-content').innerHTML = '';
    
    // Fait défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Affiche les cartes d'actualités
function renderNewsCards(pageNumber, category = 'all') {
    // Récupère le conteneur approprié
    const containerId = `${category}-container`;
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = ''; // Vide le conteneur
    
    // Récupère les actualités à afficher
    let newsToShow = [];
    if (category === 'all') {
        // Prend la page demandée pour "Toutes"
        newsToShow = newsData.all[pageNumber - 1] || [];
    } else {
        // Prend les IDs de la catégorie et trouve les actualités correspondantes
        const ids = newsData.categories[category] || [];
        newsToShow = ids.map(id => findNewsById(id)).filter(Boolean);
    }
    
    // Crée les cartes pour chaque actualité
    newsToShow.forEach(newsItem => {
        const card = document.createElement('div');
        card.className = 'col-lg-4 col-md-6 my-3';
        card.innerHTML = `
            <div class="news-card" onclick="showNewsDetails(${newsItem.id})">
                <img src="${newsItem.image}" alt="${newsItem.title}" class="news-card-img">
                <div class="news-card-body">
                    <span class="news-card-category">${getCategoryName(newsItem.category)}</span>
                    <h3 class="news-card-title">${newsItem.title}</h3>
                    <p class="news-card-excerpt">${newsItem.excerpt}</p>
                    <div class="news-card-footer">
                        <span class="news-card-date">${newsItem.date}</span>
                        <a href="#" class="news-card-read-more" onclick="event.stopPropagation(); showNewsDetails(${newsItem.id})">Lire plus <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    
    // Gère l'affichage de la pagination
    const pagination = document.querySelector(`#${category} .pagination`);
    if (pagination) {
        pagination.style.display = category === 'all' ? 'flex' : 'none';
    }
}

// Retourne le nom d'affichage d'une catégorie
function getCategoryName(category) {
    const names = {
        'all': 'Toutes',
        'results': 'Résultats',
        'injuries': 'Blessures',
        'incidents': 'Incidents',
        'teams': 'Équipes',
        'transfers': 'Transferts'
    };
    return names[category] || category;
}

// Configure la pagination
function setupPagination() {
    document.querySelectorAll('.page-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageNumber = parseInt(this.getAttribute('data-page'));
            
            // Met à jour l'état actif
            document.querySelectorAll('.page-item').forEach(item => item.classList.remove('active'));
            this.parentElement.classList.add('active');
            
            // Affiche les actualités de la page
            renderNewsCards(pageNumber, 'all');
        });
    });
}

// Configure les onglets
function setupTabs() {
    document.querySelectorAll('.nav-link').forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.id.replace('-tab', '');
            
            // Affiche la première page de la catégorie
            renderNewsCards(1, category === 'all' ? 'all' : category);
            
            // Réinitialise la pagination si "Toutes"
            if (category === 'all') {
                document.querySelectorAll('.page-item').forEach(item => item.classList.remove('active'));
                document.querySelector('.page-link[data-page="1"]').parentElement.classList.add('active');
            }
        });
    });
}

// Configure la recherche
function setupSearch() {
    const searchInput = document.getElementById('news-search');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;
    // Écoute les changements dans l'input
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
    
        // Masque les résultats si vide
        if (query === '') {
            searchResults.style.display = 'none';
            return;
        }

        // Filtre les actualités
        const allNews = [...newsData.all[0], ...newsData.all[1]];
        const filteredNews = allNews.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.excerpt.toLowerCase().includes(query)
        );
    
        // Affiche les résultats
        if (filteredNews.length > 0) {
            searchResults.innerHTML = '';
            
            // Crée un élément pour chaque résultat
            filteredNews.forEach(news => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-result-item';
                resultItem.innerHTML = `
                    <img src="${news.image}" alt="${news.title}" class="search-result-flag">
                    <div class="search-result-name">${news.title}</div>
                    <div class="search-result-group">${news.date}</div>
                `;
                
                // Gère le clic sur un résultat
                resultItem.addEventListener('click', function() {
                    showNewsDetails(news.id);
                    searchInput.value = '';
                    searchResults.style.display = 'none';
                });
                
                searchResults.appendChild(resultItem);
            });
            
            searchResults.style.display = 'block';
        } else {
            // Affiche un message si aucun résultat
            searchResults.innerHTML = '<div class="no-results">Aucune actualité trouvée</div>';
            searchResults.style.display = 'block';
        }
    });
    
    // Masque les résultats quand on clique ailleurs
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Ensure details container is hidden
    const detailsContainer = document.getElementById('news-details-container');
    detailsContainer.classList.add('news-details-hidden');
    detailsContainer.classList.remove('visible');
    
    // Make sure all news containers are visible
    document.querySelectorAll('[id$="-container"]').forEach(el => {
        el.style.display = 'flex';
    });
    
    renderNewsCards(1); // Affiche les actualités initiales
    setupPagination(); // Configure la pagination
    setupTabs(); // Configure les onglets
    setupSearch(); // Configure la recherche
});