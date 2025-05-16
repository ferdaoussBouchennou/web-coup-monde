// Team data
const teamsData = {
    'maroc': {
    name: 'Maroc',// Nom de l'équipe
    flag: 'https://flagcdn.com/w320/ma.png',// URL du drapeau du pays
    fifaRank: 13,// Classement FIFA de l'équipe
    coach: 'Walid Regragui',
    captain: 'Achraf Hakimi',
    starPlayer: 'Hakim Ziyech',
    bestResult: 'Champions (1976)',
    group: 'A',
    players: [
        { number: 1, name: 'Yassine Bounou', position: 'Gardien', club: 'Al Hilal' },
        { number: 2, name: 'Achraf Hakimi', position: 'Défenseur', club: 'Paris Saint-Germain' },
        { number: 5, name: 'Nayef Aguerd', position: 'Défenseur', club: 'West Ham United' },
        { number: 6, name: 'Sofyan Amrabat', position: 'Milieu', club: 'Manchester United' },
        { number: 7, name: 'Hakim Ziyech', position: 'Milieu', club: 'Galatasaray' },
        { number: 8, name: 'Azzedine Ounahi', position: 'Milieu', club: 'Olympique de Marseille' },
        { number: 9, name: 'Youssef En-Nesyri', position: 'Attaquant', club: 'Sevilla FC' },
        { number: 10, name: 'Sofiane Boufal', position: 'Attaquant', club: 'Al-Rayyan' },
        { number: 11, name: 'Abde Ezzalzouli', position: 'Attaquant', club: 'Real Betis' },
        { number: 14, name: 'Bilal El Khannouss', position: 'Milieu', club: 'Genk' },
        { number: 17, name: 'Romain Saïss', position: 'Défenseur', club: 'Al Sadd' },
        { number: 21, name: 'Noussair Mazraoui', position: 'Défenseur', club: 'Bayern Munich' }
    ]
},
'mali': {
    name: 'Mali',
    flag: 'https://flagcdn.com/w320/ml.png',
    fifaRank: 47,
    coach: 'Éric Chelle',
    captain: 'Hamari Traoré',
    starPlayer: 'Yves Bissouma',
    bestResult: 'Finalistes (1972)',
    group: 'A',
    players: [
        { number: 1, name: 'Djigui Diarra', position: 'Gardien', club: 'Young Africans' },
        { number: 2, name: 'Hamari Traoré', position: 'Défenseur', club: 'Real Sociedad' },
        { number: 5, name: 'Mamadou Fofana', position: 'Défenseur', club: 'Amiens SC' },
        { number: 6, name: 'Yves Bissouma', position: 'Milieu', club: 'Tottenham Hotspur' },
        { number: 7, name: 'Adama Traoré', position: 'Milieu', club: 'Ferencváros' },
        { number: 8, name: 'Amadou Haidara', position: 'Milieu', club: 'RB Leipzig' },
        { number: 9, name: 'Lassine Sinayoko', position: 'Attaquant', club: 'AJ Auxerre' },
        { number: 10, name: 'Moussa Djenepo', position: 'Attaquant', club: 'Standard Liège' },
        { number: 11, name: 'Ibrahima Koné', position: 'Attaquant', club: 'Almería' },
        { number: 14, name: 'Aliou Dieng', position: 'Milieu', club: 'Al Ahly' },
        { number: 17, name: 'Falaye Sacko', position: 'Défenseur', club: 'Montpellier HSC' },
        { number: 21, name: 'Boubakar Kouyaté', position: 'Défenseur', club: 'Metz' }
    ]
},
'zambie': {
    name: 'Zambie',
    flag: 'https://flagcdn.com/w320/zm.png',
    fifaRank: 87,
    coach: 'Avram Grant',
    captain: 'Stopilla Sunzu',
    starPlayer: 'Patson Daka',
    bestResult: 'Champions (2012)',
    group: 'A',
    players: [
        { number: 1, name: 'Toaster Nsabata', position: 'Gardien', club: 'Sekhukhune United' },
        { number: 2, name: 'Stopilla Sunzu', position: 'Défenseur', club: 'Cangzhou Mighty Lions' },
        { number: 5, name: 'Tandi Mwape', position: 'Défenseur', club: 'TP Mazembe' },
        { number: 6, name: 'Benson Sakala', position: 'Milieu', club: 'FK Mladá Boleslav' },
        { number: 7, name: 'Clatous Chama', position: 'Milieu', club: 'Simba SC' },
        { number: 8, name: 'Enock Mwepu', position: 'Milieu', club: 'Brighton & Hove Albion' },
        { number: 9, name: 'Patson Daka', position: 'Attaquant', club: 'Leicester City' },
        { number: 10, name: 'Fashion Sakala', position: 'Attaquant', club: 'Rangers FC' },
        { number: 11, name: 'Lameck Banda', position: 'Attaquant', club: 'Lecce' },
        { number: 14, name: 'Augustine Mulenga', position: 'Milieu', club: 'AmaZulu FC' },
        { number: 17, name: 'Kelvin Kampamba', position: 'Milieu', club: 'ZESCO United' },
        { number: 21, name: 'Emmanuel Banda', position: 'Milieu', club: 'Djurgårdens IF' }
    ]
},
'comores': {
    name: 'Comores',
    flag: 'https://flagcdn.com/w320/km.png',
    fifaRank: 119,
    coach: 'Younes Zerdouk',
    captain: 'Nadjim Abdou',
    starPlayer: 'El Fardou Ben Nabouhane',
    bestResult: 'Huitièmes de finale (2021)',
    group: 'A',
    players: [
        { number: 1, name: 'Ali Ahamada', position: 'Gardien', club: 'Kongsvinger IL' },
        { number: 2, name: 'Nadjim Abdou', position: 'Défenseur', club: 'Martigues' },
        { number: 5, name: 'Chaker Alhadhur', position: 'Défenseur', club: 'AC Ajaccio' },
        { number: 6, name: 'Youssouf M\'Changama', position: 'Milieu', club: 'AJ Auxerre' },
        { number: 7, name: 'El Fardou Ben Nabouhane', position: 'Attaquant', club: 'Red Star Belgrade' },
        { number: 8, name: 'Faïz Selemani', position: 'Milieu', club: 'Kortrijk' },
        { number: 9, name: 'Ibroihim Youssouf', position: 'Attaquant', club: 'Volcan Club' },
        { number: 10, name: 'Nassim Ahamadi', position: 'Milieu', club: 'US Granville' },
        { number: 11, name: 'Ali M\'Madi', position: 'Attaquant', club: 'Annecy FC' },
        { number: 14, name: 'Yacine Bourhane', position: 'Milieu', club: 'Go Ahead Eagles' },
        { number: 17, name: 'Mohamed Youssouf', position: 'Défenseur', club: 'SC Bastia' },
        { number: 21, name: 'Saïd Bakari', position: 'Défenseur', club: 'RKC Waalwijk' }
    ]
},
'egypte': {
    name: 'Égypte',
    flag: 'https://flagcdn.com/w320/eg.png',
    fifaRank: 33,
    coach: 'Hossam Hassan',
    captain: 'Mohamed Salah',
    starPlayer: 'Mohamed Salah',
    bestResult: 'Champions (1957, 1959, 1986, 1998, 2006, 2008, 2010)',
    group: 'B',
    players: [
        { number: 1, name: 'Mohamed El Shenawy', position: 'Gardien', club: 'Al Ahly' },
        { number: 3, name: 'Mohamed Hany', position: 'Défenseur', club: 'Al Ahly' },
        { number: 5, name: 'Rami Rabia', position: 'Défenseur', club: 'Al Ahly' },
        { number: 6, name: 'Mohamed Abdelmonem', position: 'Défenseur', club: 'Al Ahly' },
        { number: 10, name: 'Mohamed Salah', position: 'Attaquant', club: 'Liverpool' },
        { number: 11, name: 'Mostafa Mohamed', position: 'Attaquant', club: 'Nantes' },
        { number: 12, name: 'Mohamed Hamdy', position: 'Défenseur', club: 'Pyramids FC' },
        { number: 14, name: 'Hamdi Fathy', position: 'Milieu', club: 'Al Ahly' },
        { number: 19, name: 'Marwan Attia', position: 'Milieu', club: 'Al Ahly' },
        { number: 21, name: 'Ahmed Sayed Zizo', position: 'Milieu', club: 'Zamalek' },
        { number: 22, name: 'Omar Marmoush', position: 'Attaquant', club: 'Eintracht Francfort' }
    ]
},
'afrique_du_sud': {
    name: 'Afrique du Sud',
    flag: 'https://flagcdn.com/w320/za.png',
    fifaRank: 71,
    coach: 'Hugo Broos',
    captain: 'Ronwen Williams',
    starPlayer: 'Percy Tau',
    bestResult: 'Champions (1996)',
    group: 'B',
    players: [
        { number: 1, name: 'Ronwen Williams', position: 'Gardien', club: 'Mamelodi Sundowns' },
        { number: 2, name: 'Thapelo Morena', position: 'Défenseur', club: 'Mamelodi Sundowns' },
        { number: 3, name: 'Innocent Maela', position: 'Défenseur', club: 'Orlando Pirates' },
        { number: 4, name: 'Siyanda Xulu', position: 'Défenseur', club: 'Hapoel Tel Aviv' },
        { number: 5, name: 'Teboho Mokoena', position: 'Milieu', club: 'Mamelodi Sundowns' },
        { number: 6, name: 'Bongani Zungu', position: 'Milieu', club: 'Mamelodi Sundowns' },
        { number: 7, name: 'Percy Tau', position: 'Attaquant', club: 'Al Ahly' },
        { number: 8, name: 'Themba Zwane', position: 'Milieu', club: 'Mamelodi Sundowns' },
        { number: 9, name: 'Lyle Foster', position: 'Attaquant', club: 'Burnley' },
        { number: 10, name: 'Keagan Dolly', position: 'Attaquant', club: 'Kaizer Chiefs' },
        { number: 11, name: 'Kermit Erasmus', position: 'Attaquant', club: 'Orlando Pirates' },
        { number: 12, name: 'Thulani Serero', position: 'Milieu', club: 'Al Jazira' }
    ]
},
'angola': {
    name: 'Angola',
    flag: 'https://flagcdn.com/w320/ao.png',
    fifaRank: 121,
    coach: 'Pedro Gonçalves',
    captain: 'Fredy',
    starPlayer: 'Gelson Dala',
    bestResult: 'Quarts de finale (2008, 2010)',
    group: 'B',
    players: [
        { number: 1, name: 'Neblú', position: 'Gardien', club: 'Petro de Luanda' },
        { number: 2, name: 'Bastos', position: 'Défenseur', club: 'Al-Ahli' },
        { number: 3, name: 'Clinton Mata', position: 'Défenseur', club: 'Lyon' },
        { number: 4, name: 'David Carmo', position: 'Défenseur', club: 'Porto' },
        { number: 5, name: 'Pedro Bondo', position: 'Défenseur', club: 'Petro de Luanda' },
        { number: 6, name: 'Kialonda Gaspar', position: 'Défenseur', club: 'Estrela da Amadora' },
        { number: 10, name: 'Gelson Dala', position: 'Attaquant', club: 'Al-Wakrah' },
        { number: 11, name: 'Manuel Benson', position: 'Attaquant', club: 'Burnley' },
        { number: 14, name: 'Pedro Bondo', position: 'Défenseur', club: 'Petro de Luanda' },
        { number: 16, name: 'Fredy', position: 'Milieu', club: 'Belenenses SAD' },
        { number: 17, name: 'Randy Nteka', position: 'Milieu', club: 'Elche' },
        { number: 19, name: 'Mabululu', position: 'Attaquant', club: 'Al Ittihad Alexandria' },
        { number: 21, name: 'Benson Manuel', position: 'Attaquant', club: 'Burnley' },
        { number: 22, name: 'Neblú', position: 'Gardien', club: 'Petro de Luanda' },
        { number: 23, name: 'Show', position: 'Milieu', club: 'Ludogorets' }
    ]
},
'zimbabwe': {
    name: 'Zimbabwe',
    flag: 'https://flagcdn.com/w320/zw.png',
    fifaRank: 129,
    coach: 'Michael Nees',
    captain: 'Knowledge Musona',
    starPlayer: 'Khama Billiat',
    bestResult: 'Phase de groupes',
    group: 'B',
    players: [
        { number: 1, name: 'Talbert Shumba', position: 'Gardien', club: 'Chapungu United' },
        { number: 2, name: 'Divine Lunga', position: 'Défenseur', club: 'Golden Arrows' },
        { number: 3, name: 'Teenage Hadebe', position: 'Défenseur', club: 'Houston Dynamo' },
        { number: 4, name: 'Alec Mudimu', position: 'Défenseur', club: 'Torpedo Kutaisi' },
        { number: 5, name: 'Marshall Munetsi', position: 'Milieu', club: 'Reims' },
        { number: 6, name: 'Marvelous Nakamba', position: 'Milieu', club: 'Luton Town' },
        { number: 7, name: 'Khama Billiat', position: 'Attaquant', club: 'Kaizer Chiefs' },
        { number: 8, name: 'Knowledge Musona', position: 'Attaquant', club: 'Al-Tai' },
        { number: 9, name: 'Tino Kadewere', position: 'Attaquant', club: 'Lyon' },
        { number: 10, name: 'Kudakwashe Mahachi', position: 'Attaquant', club: 'SuperSport United' },
        { number: 11, name: 'Ovidy Karuru', position: 'Milieu', club: 'Stellenbosch FC' },
        { number: 12, name: 'Kuda Mahachi', position: 'Attaquant', club: 'SuperSport United' }
    ]
},
'senegal': {
    name: 'Sénégal',
    flag: 'https://flagcdn.com/w320/sn.png',
    fifaRank: 18,
    coach: 'Aliou Cissé',
    captain: 'Kalidou Koulibaly',
    starPlayer: 'Sadio Mané',
    bestResult: 'Champions (2021)',
    group: 'A',
    players: [
        { number: 1, name: 'Édouard Mendy', position: 'Gardien', club: 'Al Ahli' },
        { number: 3, name: 'Kalidou Koulibaly', position: 'Défenseur', club: 'Al Hilal' },
        { number: 5, name: 'Idrissa Gueye', position: 'Milieu', club: 'Everton' },
        { number: 9, name: 'Boulaye Dia', position: 'Attaquant', club: 'Salernitana' },
        { number: 10, name: 'Sadio Mané', position: 'Attaquant', club: 'Al Nassr' },
        { number: 11, name: 'Ismaïla Sarr', position: 'Attaquant', club: 'Marseille' },
        { number: 13, name: 'Iliman Ndiaye', position: 'Attaquant', club: 'Marseille' },
        { number: 14, name: 'Pape Matar Sarr', position: 'Milieu', club: 'Tottenham' },
        { number: 16, name: 'Moustapha Name', position: 'Milieu', club: 'Paphos FC' },
        { number: 17, name: 'Pape Gueye', position: 'Milieu', club: 'Marseille' },
        { number: 18, name: 'Ismaïla Jakobs', position: 'Défenseur', club: 'Monaco' },
        { number: 20, name: 'Habib Diallo', position: 'Attaquant', club: 'Al Shabab' }
        ]
    },
    'cote-ivoire': {
        name: 'Côte d\'Ivoire',
        flag: 'https://flagcdn.com/w320/ci.png',
        fifaRank: 62,
        coach: 'Jean-Louis Gasset',
        captain: 'Serge Aurier',
        starPlayer: 'Sébastien Haller',
        bestResult: 'Champions (1992, 2015)',
        group: 'A',
        players: [
            { number: 1, name: 'Badra Ali Sangaré', position: 'Gardien', club: 'JDR Stars' },
            { number: 4, name: 'Serge Aurier', position: 'Défenseur', club: 'Nottingham Forest' },
            { number: 5, name: 'Wilfried Singo', position: 'Défenseur', club: 'Monaco' },
            { number: 6, name: 'Seko Fofana', position: 'Milieu', club: 'Al Nassr' },
            { number: 7, name: 'Nicolas Pépé', position: 'Attaquant', club: 'Trabzonspor' },
            { number: 8, name: 'Franck Kessié', position: 'Milieu', club: 'Al Ahli' },
            { number: 9, name: 'Sébastien Haller', position: 'Attaquant', club: 'Dortmund' },
            { number: 10, name: 'Jean Michaël Seri', position: 'Milieu', club: 'Hull City' },
            { number: 11, name: 'Max Gradel', position: 'Attaquant', club: 'Gaziantep' },
            { number: 14, name: 'Simon Deli', position: 'Défenseur', club: 'Adana Demirspor' },
            { number: 15, name: 'Maxwel Cornet', position: 'Attaquant', club: 'West Ham' },
            { number: 22, name: 'Oumar Diakité', position: 'Attaquant', club: 'Reims' }
        ]
    },
    'ouganda': {
    name: 'Ouganda',
    flag: 'https://flagcdn.com/w320/ug.png',
    fifaRank: 88,
    coach: 'Paul Put',
    captain: 'Emmanuel Okwi',
    starPlayer: 'Farouk Miya',
    bestResult: 'Finaliste (1978)',
    group: 'C',
    players: [
        { number: 1, name: 'Charles Lukwago', position: 'Gardien', club: 'Saint George SC' },
        { number: 2, name: 'Bevis Mugabi', position: 'Défenseur', club: 'Motherwell' },
        { number: 3, name: 'Isaac Muleme', position: 'Défenseur', club: 'FK Viktoria Žižkov' },
        { number: 4, name: 'Timothy Awany', position: 'Défenseur', club: 'Ashdod' },
        { number: 6, name: 'Khalid Aucho', position: 'Milieu', club: 'Young Africans' },
        { number: 7, name: 'Farouk Miya', position: 'Milieu', club: 'Çaykur Rizespor' },
        { number: 8, name: 'Moses Waiswa', position: 'Milieu', club: 'SuperSport United' },
        { number: 9, name: 'Emmanuel Okwi', position: 'Attaquant', club: 'Al Ittihad' },
        { number: 10, name: 'Allan Okello', position: 'Milieu', club: 'Paradou AC' },
        { number: 11, name: 'Abdu Lumala', position: 'Attaquant', club: 'Pyramids FC' },
        { number: 17, name: 'Joseph Ochaya', position: 'Défenseur', club: 'TP Mazembe' },
        { number: 20, name: 'Derrick Nsibambi', position: 'Attaquant', club: 'Smouha SC' }
    ]
},
'tanzanie': {
    name: 'Tanzanie',
    flag: 'https://flagcdn.com/w320/tz.png',
    fifaRank: 82,
    coach: 'Hamed Suleiman',
    captain: 'Mbwana Samatta',
    starPlayer: 'Simon Msuva',
    bestResult: 'Phase de groupes (1980, 2019)',
    group: 'C',
    players: [
        { number: 1, name: 'Aishi Manula', position: 'Gardien', club: 'Simba SC' },
        { number: 2, name: 'Shomari Kapombe', position: 'Défenseur', club: 'Simba SC' },
        { number: 3, name: 'Erasto Nyoni', position: 'Défenseur', club: 'Simba SC' },
        { number: 4, name: 'Kelvin Yondani', position: 'Défenseur', club: 'Young Africans' },
        { number: 6, name: 'Feisal Salum', position: 'Milieu', club: 'Young Africans' },
        { number: 7, name: 'Simon Msuva', position: 'Attaquant', club: 'Wydad AC' },
        { number: 9, name: 'Mbwana Samatta', position: 'Attaquant', club: 'Genk' },
        { number: 10, name: 'John Bocco', position: 'Attaquant', club: 'Simba SC' },
        { number: 11, name: 'Himid Mao', position: 'Milieu', club: 'Azam FC' },
        { number: 14, name: 'Salum Abubakar', position: 'Milieu', club: 'Azam FC' },
        { number: 17, name: 'Abdi Banda', position: 'Défenseur', club: 'Baroka FC' },
        { number: 20, name: 'Shiza Kichuya', position: 'Milieu', club: 'Simba SC' }
    ]
},
'rdcongo': {
    name: 'RD Congo',
    flag: 'https://flagcdn.com/w320/cd.png',
    fifaRank: 68,
    coach: 'Sébastien Desabre',
    captain: 'Chancel Mbemba',
    starPlayer: 'Cédric Bakambu',
    bestResult: 'Champions (1968, 1974)',
    group: 'D',
    players: [
        { number: 1, name: 'Lionel Mpasi', position: 'Gardien', club: 'Rodez AF' },
        { number: 2, name: 'Chancel Mbemba', position: 'Défenseur', club: 'Olympique de Marseille' },
        { number: 4, name: 'Arthur Masuaku', position: 'Défenseur', club: 'Beşiktaş' },
        { number: 6, name: 'Samuel Moutoussamy', position: 'Milieu', club: 'FC Nantes' },
        { number: 7, name: 'Yoane Wissa', position: 'Attaquant', club: 'Brentford' },
        { number: 9, name: 'Cédric Bakambu', position: 'Attaquant', club: 'Galatasaray' },
        { number: 10, name: 'Gaël Kakuta', position: 'Milieu', club: 'Amiens SC' },
        { number: 11, name: 'Théo Bongonda', position: 'Attaquant', club: 'Cádiz CF' },
        { number: 14, name: 'Neeskens Kebano', position: 'Milieu', club: 'Fulham' },
        { number: 17, name: 'Dieumerci Mbokani', position: 'Attaquant', club: 'Kuwait SC' },
        { number: 20, name: 'Marcel Tisserand', position: 'Défenseur', club: 'Al-Ettifaq' },
        { number: 23, name: 'Joël Kiassumbua', position: 'Gardien', club: 'FC Lugano' }
    ]
},
'benin': {
    name: 'Bénin',
    flag: 'https://flagcdn.com/w320/bj.png',
    fifaRank: 85,
    coach: 'Gernot Rohr',
    captain: 'Steve Mounié',
    starPlayer: 'Steve Mounié',
    bestResult: 'Quarts de finale (2019)',
    group: 'D',
    players: [
        { number: 1, name: 'Saturnin Allagbé', position: 'Gardien', club: 'Dijon FCO' },
        { number: 2, name: 'Yohan Roche', position: 'Défenseur', club: 'Adanaspor' },
        { number: 4, name: 'Cédric Hountondji', position: 'Défenseur', club: 'Angers SCO' },
        { number: 6, name: 'Jordan Adéoti', position: 'Milieu', club: 'Stade Lavallois' },
        { number: 7, name: 'Jodel Dossou', position: 'Attaquant', club: 'Clermont Foot' },
        { number: 9, name: 'Steve Mounié', position: 'Attaquant', club: 'Stade Brestois' },
        { number: 10, name: 'Sessi D\'Almeida', position: 'Milieu', club: 'Valenciennes FC' },
        { number: 11, name: 'David Kiki', position: 'Défenseur', club: 'FC Olexandriya' },
        { number: 14, name: 'Mama Seibou', position: 'Milieu', club: 'US Créteil' },
        { number: 17, name: 'Rudy Gestede', position: 'Attaquant', club: 'Melbourne Victory' },
        { number: 20, name: 'Olivier Verdon', position: 'Défenseur', club: 'Ludogorets Razgrad' },
        { number: 23, name: 'Fabien Farnolle', position: 'Gardien', club: 'Yeni Malatyaspor' }
    ]
},
'botswana': {
    name: 'Botswana',
    flag: 'https://flagcdn.com/w320/bw.png',
    fifaRank: 150,
    coach: 'Morena Ramoreboli',
    captain: 'Thatayaone Ditlhokwe',
    starPlayer: 'Thatayaone Ditlhokwe',
    bestResult: 'Phase de groupes (2012)',
    group: 'D',
    players: [
        { number: 1, name: 'Kabelo Dambe', position: 'Gardien', club: 'Township Rollers' },
        { number: 2, name: 'Simisani Mathumo', position: 'Défenseur', club: 'Free State Stars' },
        { number: 3, name: 'Thatayaone Ditlhokwe', position: 'Défenseur', club: 'SuperSport United' },
        { number: 5, name: 'Mothusi Cooper', position: 'Milieu', club: 'Township Rollers' },
        { number: 6, name: 'Lebogang Ditsele', position: 'Milieu', club: 'Gaborone United' },
        { number: 7, name: 'Kabelo Seakanyeng', position: 'Attaquant', club: 'Chippa United' },
        { number: 9, name: 'Tumisang Orebonye', position: 'Attaquant', club: 'USM Alger' },
        { number: 10, name: 'Mogakolodi Ngele', position: 'Milieu', club: 'TS Galaxy' },
        { number: 11, name: 'Segolame Boy', position: 'Attaquant', club: 'Township Rollers' },
        { number: 14, name: 'Olebogeng Ramotse', position: 'Défenseur', club: 'Extension Gunners' },
        { number: 17, name: 'Thabang Sesinyi', position: 'Attaquant', club: 'Jwaneng Galaxy' },
        { number: 20, name: 'Goitseone Phoko', position: 'Gardien', club: 'Gaborone United' }
    ]
},
    'algerie': {
        name: 'Algérie',
        flag: 'https://flagcdn.com/w320/dz.png',
        fifaRank: 35,
        coach: 'Djamel Belmadi',
        captain: 'Riyad Mahrez',
        starPlayer: 'Riyad Mahrez',
        bestResult: 'Champions (1990, 2019)',
        group: 'B',
        players: [
            { number: 1, name: 'Anthony Mandrea', position: 'Gardien', club: 'Caen' },
            { number: 2, name: 'Aïssa Mandi', position: 'Défenseur', club: 'Villarreal' },
            { number: 5, name: 'Ahmed Touba', position: 'Défenseur', club: 'Lecce' },
            { number: 6, name: 'Ramiz Zerrouki', position: 'Milieu', club: 'Feyenoord' },
            { number: 7, name: 'Riyad Mahrez', position: 'Attaquant', club: 'Al Ahli' },
            { number: 8, name: 'Houssem Aouar', position: 'Milieu', club: 'Roma' },
            { number: 9, name: 'Baghdad Bounedjah', position: 'Attaquant', club: 'Al Sadd' },
            { number: 10, name: 'Sofiane Feghouli', position: 'Milieu', club: 'Fatih Karagümrük' },
            { number: 11, name: 'Yacine Brahimi', position: 'Attaquant', club: 'Al Rayyan' },
            { number: 14, name: 'Islam Slimani', position: 'Attaquant', club: 'Coritiba' },
            { number: 17, name: 'Farid Boulaya', position: 'Milieu', club: 'Metz' },
            { number: 21, name: 'Ramy Bensebaini', position: 'Défenseur', club: 'Dortmund' }
        ]
    },
    'burkinafaso': {
    name: 'Burkina Faso',
    flag: 'https://flagcdn.com/w320/bf.png',
    fifaRank: 59,
    coach: 'Brama Traoré',
    captain: 'Bertrand Traoré',
    starPlayer: 'Bertrand Traoré',
    bestResult: 'Finaliste (2013)',
    group: 'E',
    players: [
        { number: 1, name: 'Hervé Koffi', position: 'Gardien', club: 'Charleroi' },
        { number: 2, name: 'Issa Kaboré', position: 'Défenseur', club: 'Marseille' },
        { number: 3, name: 'Steeve Yago', position: 'Défenseur', club: 'Aris Limassol' },
        { number: 4, name: 'Edmond Tapsoba', position: 'Défenseur', club: 'Bayer Leverkusen' },
        { number: 5, name: 'Adama Guira', position: 'Milieu', club: 'Lens' },
        { number: 6, name: 'Abdou Razack Traoré', position: 'Milieu', club: 'Sivasspor' },
        { number: 7, name: 'Bertrand Traoré', position: 'Attaquant', club: 'Aston Villa' },
        { number: 8, name: 'Charles Kaboré', position: 'Milieu', club: 'Dynamo Moscou' },
        { number: 9, name: 'Lassina Traoré', position: 'Attaquant', club: 'Shakhtar Donetsk' },
        { number: 10, name: 'Alain Traoré', position: 'Milieu', club: 'RS Berkane' },
        { number: 11, name: 'Préjuce Nakoulma', position: 'Attaquant', club: 'Nantes' },
        { number: 12, name: 'Bakary Koné', position: 'Défenseur', club: 'Strasbourg' }
    ]
},
'guinee_equatoriale': {
    name: 'Guinée équatoriale',
    flag: 'https://flagcdn.com/w320/gq.png',
    fifaRank: 103,
    coach: 'Juan Micha',
    captain: 'Emilio Nsue',
    starPlayer: 'Emilio Nsue',
    bestResult: 'Demi-finaliste (2015)',
    group: 'E',
    players: [
        { number: 1, name: 'Jesús Owono', position: 'Gardien', club: 'Alavés' },
        { number: 2, name: 'Carlos Akapo', position: 'Défenseur', club: 'Cádiz' },
        { number: 3, name: 'Saúl Coco', position: 'Défenseur', club: 'Las Palmas' },
        { number: 4, name: 'José Machín', position: 'Milieu', club: 'Monza' },
        { number: 5, name: 'Pablo Ganet', position: 'Milieu', club: 'Real Murcia' },
        { number: 6, name: 'Iban Salvador', position: 'Attaquant', club: 'Fuenlabrada' },
        { number: 7, name: 'Emilio Nsue', position: 'Attaquant', club: 'Apollon Limassol' },
        { number: 8, name: 'Luis Nlavo', position: 'Milieu', club: 'Atlético Madrid B' },
        { number: 9, name: 'Freddy Nguema', position: 'Attaquant', club: 'Deportivo Mongomo' },
        { number: 10, name: 'Jannick Buyla', position: 'Milieu', club: 'Real Zaragoza' },
        { number: 11, name: 'Pedro Obiang', position: 'Milieu', club: 'Sassuolo' },
        { number: 12, name: 'Nico Kata', position: 'Défenseur', club: 'Albacete' }
    ]
},
'soudan': {
    name: 'Soudan',
    flag: 'https://flagcdn.com/w320/sd.png',
    fifaRank: 126,
    coach: 'James Kwesi Appiah',
    captain: 'Mohamed Abdelrahman',
    starPlayer: 'Mohamed Abdelrahman',
    bestResult: 'Champions (1970)',
    group: 'E',
    players: [
        { number: 1, name: 'Ali Abu Eshrein', position: 'Gardien', club: 'Al-Merrikh' },
        { number: 2, name: 'Mustafa Karshoum', position: 'Défenseur', club: 'Al-Merrikh' },
        { number: 3, name: 'Abdelrahman Ali', position: 'Défenseur', club: 'Al-Hilal Omdurman' },
        { number: 4, name: 'Bakhit Khamis', position: 'Défenseur', club: 'Al-Hilal Omdurman' },
        { number: 5, name: 'Walieldin Khidir', position: 'Milieu', club: 'Al-Merrikh' },
        { number: 6, name: 'Abu Agla Abdalla', position: 'Milieu', club: 'Al-Hilal Omdurman' },
        { number: 7, name: 'Ramadan Agab', position: 'Milieu', club: 'Al-Merrikh' },
        { number: 8, name: 'Abdel Raouf Yagoub', position: 'Milieu', club: 'Al-Hilal Omdurman' },
        { number: 9, name: 'Saif Terry', position: 'Attaquant', club: 'Al-Merrikh' },
        { number: 10, name: 'Yasir Mozamil', position: 'Attaquant', club: 'Al-Hilal Omdurman' },
        { number: 11, name: 'Mohamed Abdelrahman', position: 'Attaquant', club: 'Al-Hilal Omdurman' },
        { number: 12, name: 'Mohamed Al Mustafa', position: 'Gardien', club: 'Al-Merrikh' }
    ]
},
    'nigeria': {
        name: 'Nigeria',
        flag: 'https://flagcdn.com/w320/ng.png',
        fifaRank: 32,
        coach: 'José Peseiro',
        captain: 'William Troost-Ekong',
        starPlayer: 'Victor Osimhen',
        bestResult: 'Champions (1980, 1994, 2013)',
        group: 'B',
        players: [
            { number: 1, name: 'Francis Uzoho', position: 'Gardien', club: 'Omonia' },
            { number: 2, name: 'Bright Osayi-Samuel', position: 'Défenseur', club: 'Fenerbahçe' },
            { number: 4, name: 'Calvin Bassey', position: 'Défenseur', club: 'Fulham' },
            { number: 5, name: 'William Troost-Ekong', position: 'Défenseur', club: 'PAOK' },
            { number: 6, name: 'Frank Onyeka', position: 'Milieu', club: 'Brentford' },
            { number: 7, name: 'Ahmed Musa', position: 'Attaquant', club: 'Sivasspor' },
            { number: 8, name: 'Joe Aribo', position: 'Milieu', club: 'Southampton' },
            { number: 9, name: 'Victor Osimhen', position: 'Attaquant', club: 'Napoli' },
            { number: 10, name: 'Alex Iwobi', position: 'Milieu', club: 'Fulham' },
            { number: 11, name: 'Samuel Chukwueze', position: 'Attaquant', club: 'Milan' },
            { number: 14, name: 'Kelechi Iheanacho', position: 'Attaquant', club: 'Leicester' },
            { number: 15, name: 'Moses Simon', position: 'Attaquant', club: 'Nantes' }
        ]
    },
    'ghana': {
        name: 'Ghana',
        flag: 'https://flagcdn.com/w320/gh.png',
        fifaRank: 60,
        coach: 'Chris Hughton',
        captain: 'André Ayew',
        starPlayer: 'Mohammed Kudus',
        bestResult: 'Champions (1963, 1965, 1978, 1982)',
        group: 'B',
        players: [
            { number: 1, name: 'Lawrence Ati-Zigi', position: 'Gardien', club: 'St. Gallen' },
            { number: 2, name: 'Tariq Lamptey', position: 'Défenseur', club: 'Brighton' },
            { number: 4, name: 'Mohammed Salisu', position: 'Défenseur', club: 'Monaco' },
            { number: 5, name: 'Thomas Partey', position: 'Milieu', club: 'Arsenal' },
            { number: 7, name: 'Abdul Fatawu Issahaku', position: 'Milieu', club: 'Leicester' },
            { number: 9, name: 'Jordan Ayew', position: 'Attaquant', club: 'Crystal Palace' },
            { number: 10, name: 'André Ayew', position: 'Attaquant', club: 'Le Havre' },
            { number: 11, name: 'Mohammed Kudus', position: 'Milieu', club: 'West Ham' },
            { number: 13, name: 'Daniel Amartey', position: 'Défenseur', club: 'Leicester' },
            { number: 14, name: 'Gideon Mensah', position: 'Défenseur', club: 'Auxerre' },
            { number: 18, name: 'Joseph Paintsil', position: 'Attaquant', club: 'Genk' },
            { number: 20, name: 'Inaki Williams', position: 'Attaquant', club: 'Athletic Bilbao' }
        ]
    },
    'guinee-bissau': {
        name: 'Guinée-Bissau',
        flag: 'https://flagcdn.com/w320/gw.png',
        fifaRank: 118,
        coach: 'Baciro Candé',
        captain: 'Jonas Mendes',
        starPlayer: 'Piqueti',
        bestResult: '1er tour (2017, 2019, 2021)',
        group: 'B',
        players: [
            { number: 1, name: 'Jonas Mendes', position: 'Gardien', club: 'UD Oliveirense' },
            { number: 2, name: 'Fali Candé', position: 'Défenseur', club: 'Portimonense' },
            { number: 3, name: 'Jefferson Encada', position: 'Défenseur', club: 'Anadia' },
            { number: 5, name: 'Edgar Ié', position: 'Défenseur', club: 'Slovan Bratislava' },
            { number: 6, name: 'Sori Mané', position: 'Milieu', club: 'Moreirense' },
            { number: 7, name: 'Dálcio', position: 'Milieu', club: 'Alanyaspor' },
            { number: 8, name: 'Alfa Semedo', position: 'Milieu', club: 'Al-Tai' },
            { number: 9, name: 'Carlos Mané', position: 'Attaquant', club: 'Kayserispor' },
            { number: 10, name: 'Piqueti', position: 'Attaquant', club: 'Al-Tai' },
            { number: 11, name: 'Jorginho', position: 'Attaquant', club: 'Vizela' },
            { number: 14, name: 'Famana Quizera', position: 'Milieu', club: 'Estoril' },
            { number: 17, name: 'Mama Baldé', position: 'Attaquant', club: 'Lyon' }
        ]
    },
    'tunisie': {
        name: 'Tunisie',
        flag: 'https://flagcdn.com/w320/tn.png',
        fifaRank: 30,
        coach: 'Jalel Kadri',
        captain: 'Youssef Msakni',
        starPlayer: 'Ellyes Skhiri',
        bestResult: 'Champions (2004)',
        group: 'C',
        players: [
            { number: 1, name: 'Aymen Dahmen', position: 'Gardien', club: 'CS Sfaxien' },
            { number: 2, name: 'Ali Maâloul', position: 'Défenseur', club: 'Al Ahly' },
            { number: 3, name: 'Montassar Talbi', position: 'Défenseur', club: 'Lorient' },
            { number: 4, name: 'Yassine Meriah', position: 'Défenseur', club: 'Espérance' },
            { number: 5, name: 'Nader Ghandri', position: 'Défenseur', club: 'Club Africain' },
            { number: 7, name: 'Youssef Msakni', position: 'Attaquant', club: 'Al Arabi' },
            { number: 8, name: 'Aïssa Laïdouni', position: 'Milieu', club: 'Union Berlin' },
            { number: 10, name: 'Wahbi Khazri', position: 'Attaquant', club: 'Montpellier' },
            { number: 13, name: 'Ferjani Sassi', position: 'Milieu', club: 'Al Duhail' },
            { number: 14, name: 'Ellyes Skhiri', position: 'Milieu', club: 'Eintracht Frankfurt' },
            { number: 17, name: 'Anis Ben Slimane', position: 'Milieu', club: 'Sheffield United' },
            { number: 21, name: 'Seifeddine Jaziri', position: 'Attaquant', club: 'Zamalek' }
        ]
    },
    'cameroun': {
        name: 'Cameroun',
        flag: 'https://flagcdn.com/w320/cm.png',
        fifaRank: 50,
        coach: 'Rigobert Song',
        captain: 'Vincent Aboubakar',
        starPlayer: 'André-Frank Zambo Anguissa',
        bestResult: 'Champions (1984, 1988, 2000, 2002, 2017)',
        group: 'C',
        players: [
            { number: 1, name: 'André Onana', position: 'Gardien', club: 'Manchester United' },
            { number: 2, name: 'Nouhou Tolo', position: 'Défenseur', club: 'Seattle Sounders' },
            { number: 3, name: 'Christopher Wooh', position: 'Défenseur', club: 'Rennes' },
            { number: 5, name: 'Olivier Mbaizo', position: 'Défenseur', club: 'Philadelphia Union' },
            { number: 7, name: 'Georges-Kévin Nkoudou', position: 'Attaquant', club: 'Damac' },
            { number: 8, name: 'André-Frank Zambo Anguissa', position: 'Milieu', club: 'Napoli' },
            { number: 9, name: 'Vincent Aboubakar', position: 'Attaquant', club: 'Beşiktaş' },
            { number: 10, name: 'Karl Toko Ekambi', position: 'Attaquant', club: 'Abha' },
            { number: 11, name: 'Christian Bassogog', position: 'Attaquant', club: 'Shanghai Shenhua' },
            { number: 13, name: 'Eric Maxim Choupo-Moting', position: 'Attaquant', club: 'Bayern Munich' },
            { number: 14, name: 'Samuel Gouet', position: 'Milieu', club: 'Mechelen' },
            { number: 17, name: 'Olivier Ntcham', position: 'Milieu', club: 'Swansea' }
        ]
    },
    'gambie': {
        name: 'Gambie',
        flag: 'https://flagcdn.com/w320/gm.png',
        fifaRank: 120,
        coach: 'Tom Saintfiet',
        captain: 'Omar Colley',
        starPlayer: 'Musa Barrow',
        bestResult: 'Quart de finale (2021)',
        group: 'C',
        players: [
            { number: 1, name: 'Modou Jobe', position: 'Gardien', club: 'Black Leopards' },
            { number: 2, name: 'Omar Colley', position: 'Défenseur', club: 'Besiktas' },
            { number: 3, name: 'James Gomez', position: 'Défenseur', club: 'Sparta Prague' },
            { number: 4, name: 'Dawda Ngum', position: 'Milieu', club: 'Neuchâtel Xamax' },
            { number: 5, name: 'Ebrima Adams', position: 'Milieu', club: 'Coventry City' },
            { number: 7, name: 'Musa Barrow', position: 'Attaquant', club: 'Al Taawoun' },
            { number: 8, name: 'Ebrima Colley', position: 'Attaquant', club: 'Young Boys' },
            { number: 9, name: 'Assan Ceesay', position: 'Attaquant', club: 'Damac' },
            { number: 10, name: 'Alieu Fadera', position: 'Attaquant', club: 'Zulte Waregem' },
            { number: 11, name: 'Modou Barrow', position: 'Attaquant', club: 'Jeonbuk Hyundai' },
            { number: 14, name: 'Hamza Barry', position: 'Milieu', club: 'Maccabi Haifa' },
            { number: 17, name: 'Ablie Jallow', position: 'Attaquant', club: 'Metz' }
        ]
    },
    'gabon': {
    name: 'Gabon',
    flag: 'https://flagcdn.com/w320/ga.png',
    fifaRank: 81,
    coach: 'Thierry Mouyouma',
    captain: 'Pierre-Emerick Aubameyang',
    starPlayer: 'Pierre-Emerick Aubameyang',
    bestResult: 'Quart de finale (1996, 2012)',
    group: 'F',
    players: [
        { number: 1, name: 'Didier Ovono', position: 'Gardien', club: 'Libreville FC' },
        { number: 2, name: 'Bruno Ecuélé Manga', position: 'Défenseur', club: 'Dijon FCO' },
        { number: 3, name: 'Aaron Appindangoyé', position: 'Défenseur', club: 'Sivasspor' },
        { number: 4, name: 'Lloyd Palun', position: 'Défenseur', club: 'Bastia' },
        { number: 5, name: 'André Biyogo Poko', position: 'Milieu', club: 'Göztepe' },
        { number: 6, name: 'Mario Lemina', position: 'Milieu', club: 'Wolverhampton' },
        { number: 7, name: 'Denis Bouanga', position: 'Attaquant', club: 'Los Angeles FC' },
        { number: 8, name: 'Jim Allevinah', position: 'Milieu', club: 'Clermont Foot' },
        { number: 9, name: 'Aaron Boupendza', position: 'Attaquant', club: 'Al-Shabab' },
        { number: 10, name: 'Pierre-Emerick Aubameyang', position: 'Attaquant', club: 'Al-Qadsiah' },
        { number: 11, name: 'Didier Ndong', position: 'Milieu', club: 'Dijon FCO' },
        { number: 12, name: 'Anthony Oyono', position: 'Défenseur', club: 'Frosinone' }
    ]
},
    'mozambique': {
    name: 'Mozambique',
    flag: 'https://flagcdn.com/w320/mz.png',
    fifaRank: 119,
    coach: 'Chiquinho Conde',
    captain: 'Mexer',
    starPlayer: 'Geny Catamo',
    bestResult: 'Phase de groupes (1986, 1996, 1998, 2010, 2023)',
    group: 'F',
    players: [
        { number: 1, name: 'Ernan Siluane', position: 'Gardien', club: 'UD Songo' },
        { number: 2, name: 'Edmilson Dove', position: 'Défenseur', club: 'Kaizer Chiefs' },
        { number: 3, name: 'Mexer', position: 'Défenseur', club: 'Estoril Praia' },
        { number: 4, name: 'Reinildo Mandava', position: 'Défenseur', club: 'Atlético Madrid' },
        { number: 5, name: 'Domingues Pelembe', position: 'Milieu', club: 'Bidvest Wits' },
        { number: 6, name: 'Witi', position: 'Milieu', club: 'Nacional' },
        { number: 7, name: 'Geny Catamo', position: 'Attaquant', club: 'Sporting CP' },
        { number: 8, name: 'Clésio Bauque', position: 'Milieu', club: 'Marítimo' },
        { number: 9, name: 'Telinho', position: 'Attaquant', club: 'UD Songo' },
        { number: 10, name: 'Luis Miquissone', position: 'Attaquant', club: 'Simba SC' },
        { number: 11, name: 'Dayo António', position: 'Milieu', club: 'Ferroviário Beira' },
        { number: 12, name: 'Shaquille Momad', position: 'Défenseur', club: 'Costa do Sol' }
    ]
}
};

// Fonction pour afficher les détails d'une équipe sélectionnée
function showTeamDetails(teamId) {
    const team = teamsData[teamId]; // Récupère les données de l'équipe à partir de son ID
    const container = document.getElementById('team-details-container');// Récupère le conteneur HTML où afficher les détails
    
    if (!team) {  // Vérifie si les données de l'équipe existent
        container.innerHTML = '<div class="alert alert-danger">Informations sur l\'équipe non disponibles</div>';// Message d'erreur si aucune donnée trouvée
        container.classList.add('active');// Ajoute la classe 'active' pour afficher le conteneur
        return;// Arrête l'exécution de la fonction
    }
    
    // Génère le HTML pour la liste des joueurs
    let playersHtml = '';
    team.players.forEach(player => {// Pour chaque joueur dans l'équipe
        playersHtml += `
            <div class="player-card">  <!-- Crée une carte pour chaque joueur -->
                <div class="player-number">${player.number}</div>   <!-- Affiche le numéro du joueur -->
                <div class="player-name">${player.name}</div>  <!-- Affiche le nom du joueur -->
                <div class="player-position">${player.position}</div>
                <div class="player-club">${player.club}</div>
            </div>
        `;
    });
    
    // Génère le HTML pour les détails de l'équipe
    container.innerHTML = `
        <div class="team-details-header">                           <!-- En-tête avec drapeau et nom de l'équipe -->
            <img src="${team.flag}" alt="Drapeau ${team.name}" class="team-details-flag"> <!-- Drapeau de l'équipe -->
            <div class="team-details-title">
                <h3>${team.name}</h3>                                <!-- Nom de l'équipe -->
                <p>Groupe ${team.group} • Classement FIFA: ${team.fifaRank}</p> <!-- Groupe et classement FIFA -->
            </div>
        </div>
        
        <div class="team-stats">                                     <!-- Section des statistiques de l'équipe -->
            <div class="stat-item">
                <i class="fas fa-user-tie stat-icon"></i>            <!-- Icône pour l'entraîneur -->
                <div>
                    <div class="stat-label">Entraîneur</div>         <!-- Étiquette pour l'entraîneur -->
                    <div class="stat-value">${team.coach}</div>      <!-- Nom de l'entraîneur -->
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-star stat-icon"></i>                <!-- Icône pour le capitaine -->
                <div>
                    <div class="stat-label">Capitaine</div>          <!-- Étiquette pour le capitaine -->
                    <div class="stat-value">${team.captain}</div>    <!-- Nom du capitaine -->
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-trophy stat-icon"></i>              <!-- Icône pour le meilleur résultat -->
                <div>
                    <div class="stat-label">Meilleur résultat</div>  <!-- Étiquette pour le meilleur résultat -->
                    <div class="stat-value">${team.bestResult}</div> <!-- Meilleur résultat de l'équipe -->
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-medal stat-icon"></i>               <!-- Icône pour le joueur clé -->
                <div>
                    <div class="stat-label">Joueur clé</div>         <!-- Étiquette pour le joueur clé -->
                    <div class="stat-value">${team.starPlayer}</div> <!-- Nom du joueur vedette -->
                </div>
            </div>
        </div>
        
        <h4>Effectif</h4>                                           <!-- Titre de la section effectif -->
        <div class="players-list">                                  <!-- Conteneur pour la liste des joueurs -->
            ${playersHtml}                                          <!-- Insère le HTML généré pour les joueurs -->
        </div>
        
        <button class="btn btn-outline-secondary mt-3" onclick="hideTeamDetails()"> <!-- Bouton de retour -->
            <i class="fas fa-arrow-left me-2"></i> Retour aux groupes <!-- Texte du bouton avec icône -->
        </button>
    `;
    
    container.classList.add('active');   // Ajoute la classe 'active' pour afficher le conteneur
    
    // Fait défiler jusqu'aux détails de l'équipe avec animation fluide
    container.scrollIntoView({ behavior: 'smooth' });
}

// Fonction pour masquer les détails d'une équipe
function hideTeamDetails() {
    document.getElementById('team-details-container').classList.remove('active'); // Retire la classe 'active' pour cacher le conteneur
}

// Initialise les tooltips (infobulles) Bootstrap
document.addEventListener('DOMContentLoaded', function() {  // Exécuté quand le DOM est entièrement chargé
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]')); // Sélectionne tous les éléments avec attribut tooltip
    tooltipTriggerList.map(function (tooltipTriggerEl) {  // Pour chaque élément tooltip
        return new bootstrap.Tooltip(tooltipTriggerEl); // Initialise l'infobulle Bootstrap
    });
});

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', function() {
    // Définition des données des équipes (groupe, nom, drapeau)
    const teams = [
        // Groupe A - Liste des équipes du groupe A avec leurs informations
        { name: 'Maroc', group: 'A', flag: 'https://flagcdn.com/w80/ma.png', fifa: 13 },
        { name: 'Mali', group: 'A', flag: 'https://flagcdn.com/w80/ml.png', fifa: 47 },
        { name: 'Zambie', group: 'A', flag: 'https://flagcdn.com/w80/zm.png', fifa: 87 },
        { name: 'Comores', group: 'A', flag: 'https://flagcdn.com/w80/km.png', fifa: 119 },
        
        // Groupe B - Liste des équipes du groupe B avec leurs informations
        { name: 'Égypte', group: 'B', flag: 'https://flagcdn.com/w80/eg.png', fifa: 33 },
        { name: 'Afrique du Sud', group: 'B', flag: 'https://flagcdn.com/w80/za.png', fifa: 71 },
        { name: 'Angola', group: 'B', flag: 'https://flagcdn.com/w80/ao.png', fifa: 121 },
        { name: 'Zimbabwe', group: 'B', flag: 'https://flagcdn.com/w80/zw.png', fifa: 129 },
        
        // Groupe C - Liste des équipes du groupe C avec leurs informations
        { name: 'Nigeria', group: 'C', flag: 'https://flagcdn.com/w80/ng.png', fifa: 32 },
        { name: 'Tunisie', group: 'C', flag: 'https://flagcdn.com/w80/tn.png', fifa: 30 },
        { name: 'Ouganda', group: 'C', flag: 'https://flagcdn.com/w80/ug.png', fifa: 88 },
        { name: 'Tanzanie', group: 'C', flag: 'https://flagcdn.com/w80/tz.png', fifa: 82 },
        
        // Groupe D - Liste des équipes du groupe D avec leurs informations
        { name: 'Sénégal', group: 'D', flag: 'https://flagcdn.com/w80/sn.png', fifa: 18 },
        { name: 'RD Congo', group: 'D', flag: 'https://flagcdn.com/w80/cd.png', fifa: 68 },
        { name: 'Bénin', group: 'D', flag: 'https://flagcdn.com/w80/bj.png', fifa: 85 },
        { name: 'Botswana', group: 'D', flag: 'https://flagcdn.com/w80/bw.png', fifa: 150 },
        
        // Groupe E - Liste des équipes du groupe E avec leurs informations
        { name: 'Algérie', group: 'E', flag: 'https://flagcdn.com/w80/dz.png', fifa: 35 },
        { name: 'Burkina Faso', group: 'E', flag: 'https://flagcdn.com/w80/bf.png', fifa: 59 },
        { name: 'Guinée équatoriale', group: 'E', flag: 'https://flagcdn.com/w80/gq.png', fifa: 103 },
        { name: 'Soudan', group: 'E', flag: 'https://flagcdn.com/w80/sd.png', fifa: 126 },
        
        // Groupe F - Liste des équipes du groupe F avec leurs informations
        { name: 'Côte d\'Ivoire', group: 'F', flag: 'https://flagcdn.com/w80/ci.png', fifa: 62 },
        { name: 'Cameroun', group: 'F', flag: 'https://flagcdn.com/w80/cm.png', fifa: 50 },
        { name: 'Gabon', group: 'F', flag: 'https://flagcdn.com/w80/ga.png', fifa: 81 },
        { name: 'Mozambique', group: 'F', flag: 'https://flagcdn.com/w80/mz.png', fifa: 119 }
    ];
    
    // Mapping pour convertir les noms d'équipes en IDs utilisables dans le HTML
    const teamNameToId = {
        'Maroc': 'maroc',
        'Mali': 'mali',
        'Zambie': 'zambie',
        'Comores': 'comores',
        'Égypte': 'egypte',
        'Afrique du Sud': 'afrique_du_sud',
        'Angola': 'angola',
        'Zimbabwe': 'zimbabwe',
        'Nigeria': 'nigeria',
        'Tunisie': 'tunisie',
        'Ouganda': 'ouganda',
        'Tanzanie': 'tanzanie',
        'Sénégal': 'senegal',
        'RD Congo': 'rdcongo',
        'Bénin': 'benin',
        'Botswana': 'botswana',
        'Algérie': 'algerie',
        'Burkina Faso': 'burkinafaso',
        'Guinée équatoriale': 'guinee_equatoriale',
        'Soudan': 'soudan',
        'Côte d\'Ivoire': 'cote-ivoire',
        'Cameroun': 'cameroun',
        'Gabon': 'gabon',
        'Mozambique': 'mozambique'
    };
    
    // Récupération des éléments HTML pour la recherche
    const searchInput = document.getElementById('team-search');      // Champ de recherche
    const searchResults = document.getElementById('search-results');  // Conteneur des résultats de recherche
    
    // Fonction pour convertir un nom d'équipe en ID utilisable dans le HTML
    function getTeamIdFromName(teamName) {
        // Utilise d'abord le mapping prédéfini si disponible
        if (teamNameToId[teamName]) {
            return teamNameToId[teamName];  // Retourne l'ID prédéfini s'il existe
        }
        
        // Sinon, crée un ID à partir du nom (conversion pour URL)
        return teamName.toLowerCase()   // Convertit en minuscules
            .replace(/\s+/g, '-')      // Remplace les espaces par des tirets
            .replace(/'/g, '')        // Supprime les apostrophes
            .normalize('NFD')        // Normalise les caractères (décompose les accents)
            .replace(/[\u0300-\u036f]/g, ''); // Supprime les accents
    }
    
    // Fonction de recherche activée lors de la saisie dans le champ de recherche
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim(); // Récupère et nettoie la requête de recherche
    
        // Cache les résultats si le champ est vide
        if (query === '') {
            searchResults.style.display = 'none'; // Masque les résultats
            return;  // Arrête l'exécution de la fonction
        }
    
        // Filtre les équipes selon la requête
        const filteredTeams = teams.filter(team => 
            team.name.toLowerCase().includes(query) // Cherche les équipes dont le nom contient la requête
        );
    
        // Affiche les résultats
        if (filteredTeams.length > 0) {  // Si des équipes correspondent à la recherche
            searchResults.innerHTML = '';// Vide les résultats précédents
            
            filteredTeams.forEach(team => {  // Pour chaque équipe trouvée
                const resultItem = document.createElement('div');    // Crée un élément div pour le résultat
                resultItem.className = 'search-result-item';         // Ajoute une classe CSS
                resultItem.innerHTML = `
                    <img src="${team.flag}" alt="${team.name}" class="search-result-flag"> <!-- Drapeau de l'équipe -->
                    <div class="search-result-name">${team.name}</div> <!-- Nom de l'équipe -->
                    <div class="search-result-group">Groupe ${team.group}</div> <!-- Groupe de l'équipe -->
                `;
                
                // Action lors du clic sur un résultat
                resultItem.addEventListener('click', function() {
                    // Active l'onglet du groupe correspondant
                    document.querySelector(`#group-${team.group.toLowerCase()}-tab`).click();
                    
                    // Obtient l'ID correct de l'équipe
                    const teamId = getTeamIdFromName(team.name);
                    
                    // Affiche les détails de l'équipe si la fonction existe
                    if (typeof showTeamDetails === 'function') {
                        showTeamDetails(teamId); // Appelle la fonction d'affichage des détails
                    }
                    
                    // Vide le champ de recherche et cache les résultats
                    searchInput.value = '';  // Efface le champ de recherche
                    searchResults.style.display = 'none'; // Masque les résultats
                    
                    // Fait défiler jusqu'à l'équipe avec un délai pour permettre le changement d'onglet
                    setTimeout(() => {
                        // Essaie plusieurs sélecteurs possibles pour trouver l'élément de l'équipe
                        let teamElement = document.getElementById(`team-${teamId}`); // Essaie avec l'ID
                        
                        if (!teamElement) {
                            teamElement = document.querySelector(`.team-card[data-team="${teamId}"]`); // Essaie avec l'attribut data-team
                        }
                        
                        if (!teamElement) {
                            // Essaie avec l'attribut onclick contenant le nom de l'équipe
                            teamElement = document.querySelector(`.team-card[onclick*="${teamId}"]`);
                        }
    
                        if (!teamElement) {
                            // Dernier recours: cherche tous les éléments qui pourraient correspondre par contenu textuel
                            const possibleElements = document.querySelectorAll('.team-card');
                            for (let el of possibleElements) {
                                if (el.textContent.includes(team.name)) { // Vérifie si le texte contient le nom
                                    teamElement = el;
                                    break;
                                }
                            }
                        }
                        
                        if (teamElement) { // Si l'élément est trouvé
                            // S'assure que le conteneur parent (groupe) est visible
                            const groupContainer = document.querySelector(`#group-${team.group.toLowerCase()}`);
                            if (groupContainer && window.getComputedStyle(groupContainer).display === 'none') {
                                groupContainer.style.display = 'block'; // Rend le conteneur visible
                            }
                            
                            // Fait défiler vers l'équipe avec animation
                            teamElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            
                            // Ajoute l'effet de surbrillance temporaire
                            teamElement.classList.add('highlight');  // Ajoute la classe pour l'animation
                            setTimeout(() => {
                                teamElement.classList.remove('highlight'); // Retire la classe après 2 secondes
                            }, 2000);
                        } else {
                            console.error(`Élément d'équipe non trouvé pour: ${team.name} (ID: ${teamId})`); // Message d'erreur si l'élément n'est pas trouvé
                        }
                    }, 300); // Délai de 300ms pour permettre les transitions
                });
                
                searchResults.appendChild(resultItem); // Ajoute l'élément de résultat à la liste
            });
            
            searchResults.style.display = 'block'; // Affiche le conteneur de résultats
        } else {
            // Message si aucune équipe n'est trouvée
            searchResults.innerHTML = '<div class="no-results">Aucune équipe trouvée</div>';
            searchResults.style.display = 'block'; // Affiche le message
        }
    });
    
    // Masque les résultats lorsqu'on clique ailleurs sur la page
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) { // Si le clic n'est ni sur l'input ni sur les résultats
            searchResults.style.display = 'none'; // Cache les résultats
        }
    });
    
    // Ajoute des styles CSS pour l'animation de surbrillance
    const style = document.createElement('style'); // Crée un élément style
    style.textContent = `
    .highlight {
        animation: highlight-pulse 2s ease; // Définit l'animation de pulsation
    }
    
    @keyframes highlight-pulse {
        0% { background-color: transparent; }            // Début: transparent
        25% { background-color: rgba(212, 175, 55, 0.2); } // À 25%: légère couleur dorée
        50% { background-color: rgba(212, 175, 55, 0.3); } // À 50%: couleur dorée plus prononcée
        100% { background-color: transparent; }           // Fin: retour à transparent
    }
    `;
    document.head.appendChild(style); // Ajoute les styles au head de la page
});