// Georgian Alphabet Learning App - Lesson Data
// All content from lessons 1-11

const LESSONS_DATA = {
    1: {
        title: "Leçon 1",
        subtitle: "Premières lettres",
        letters: [
            { georgian: "ა", romanization: "a", pronunciation: "comme le 'a' français" },
            { georgian: "ი", romanization: "i", pronunciation: "comme le 'i' français" },
            { georgian: "ლ", romanization: "l", pronunciation: "comme le 'l' français" },
            { georgian: "მ", romanization: "m", pronunciation: "comme le 'm' français" }
        ],
        exercises: [
            { georgian: "მამა", hint: "Membre de la famille (père)", romanization: "mama" },
            { georgian: "აი", hint: "Voici", romanization: "ai" },
            { georgian: "ია", hint: "Violette (fleur)", romanization: "ia" },
            { georgian: "ალი", hint: "Flamme / prénom masculin", romanization: "ali" },
            { georgian: "ლამა", hint: "Animal d'Amérique du Sud", romanization: "lama" },
            { georgian: "ლალი", hint: "Rubis (pierre précieuse)", romanization: "lali" },
            { georgian: "მალი", hint: "Pays d'Afrique", romanization: "mali" },
            { georgian: "ლიმა", hint: "Capitale du Pérou", romanization: "lima" },
            { georgian: "მაიამი", hint: "Ville des États-Unis", romanization: "maiami" }
        ]
    },
    2: {
        title: "Leçon 2",
        subtitle: "Voyelles et consonnes",
        letters: [
            { georgian: "ე", romanization: "e", pronunciation: "comme le 'è' français" },
            { georgian: "ო", romanization: "o", pronunciation: "comme le 'o' français" },
            { georgian: "ნ", romanization: "n", pronunciation: "comme le 'n' français" },
            { georgian: "ს", romanization: "s", pronunciation: "comme le 's' de 'sa' (jamais comme dans 'rose')" }
        ],
        exercises: [
            { georgian: "ანა", hint: "Prénom féminin", romanization: "ana" },
            { georgian: "მაისი", hint: "Mois de l'année", romanization: "maisi" },
            { georgian: "ოსლო", hint: "Capitale de Norvège", romanization: "oslo" },
            { georgian: "სნო", hint: "Marque d'eau minérale géorgienne", romanization: "sno" },
            { georgian: "მე", hint: "Je (pronom)", romanization: "me" },
            { georgian: "ან", hint: "Ou (conjonction)", romanization: "an" },
            { georgian: "ესი", hint: "Ceci", romanization: "esi" },
            { georgian: "ინო", hint: "Prénom (comme Ino)", romanization: "ino" },
            { georgian: "ნინო", hint: "Prénom féminin géorgien", romanization: "nino" },
            { georgian: "სიმონ", hint: "Prénom masculin", romanization: "simon" }
        ]
    },
    3: {
        title: "Leçon 3",
        subtitle: "Nouvelles consonnes",
        letters: [
            { georgian: "უ", romanization: "u", pronunciation: "comme le 'ou' français" },
            { georgian: "ვ", romanization: "v", pronunciation: "comme 'v' ou parfois 'w'" },
            { georgian: "რ", romanization: "r", pronunciation: "roulé, comme en italien ou en russe" }
        ],
        exercises: [
            { georgian: "რომი", hint: "Capitale de l'Italie", romanization: "romi" },
            { georgian: "ერევანი", hint: "Capitale de l'Arménie", romanization: "erevani" },
            { georgian: "ირანი", hint: "Pays du Moyen-Orient", romanization: "irani" },
            { georgian: "ევრო", hint: "Monnaie européenne", romanization: "evro" },
            { georgian: "ივნისი", hint: "Mois de l'année (juin)", romanization: "ivnisi" },
            { georgian: "ვანი", hint: "Ville de Géorgie", romanization: "vani" },
            { georgian: "ორი", hint: "Nombre (deux)", romanization: "ori" },
            { georgian: "სამი", hint: "Nombre (trois)", romanization: "sami" },
            { georgian: "ვინ", hint: "Qui?", romanization: "vin" },
            { georgian: "რა", hint: "Quoi?", romanization: "ra" },
            { georgian: "სულ", hint: "Tout/toujours", romanization: "sul" },
            { georgian: "ისე", hint: "Ainsi", romanization: "ise" }
        ]
    },
    4: {
        title: "Leçon 4",
        subtitle: "Consonnes aspirées",
        letters: [
            { georgian: "თ", romanization: "t", pronunciation: "aspiré" },
            { georgian: "ქ", romanization: "k", pronunciation: "aspiré" },
            { georgian: "ფ", romanization: "p", pronunciation: "aspiré (utilisé aussi pour le 'f' étranger)" }
        ],
        exercises: [
            { georgian: "ფოთი", hint: "Ville portuaire de Géorgie", romanization: "poti" },
            { georgian: "თელავი", hint: "Ville de Géorgie (Kakhétie)", romanization: "telavi" },
            { georgian: "ქუთაისი", hint: "Deuxième ville de Géorgie", romanization: "kutaisi" },
            { georgian: "რუსთავი", hint: "Ville industrielle de Géorgie", romanization: "rustavi" },
            { georgian: "საქართველო", hint: "La Géorgie (pays)", romanization: "sakartvelo" },
            { georgian: "იქ", hint: "Là-bas", romanization: "ik" },
            { georgian: "ქვა", hint: "Pierre", romanization: "kva" },
            { georgian: "ათი", hint: "Nombre (dix)", romanization: "ati" },
            { georgian: "მთა", hint: "Montagne", romanization: "mta" },
            { georgian: "მეფე", hint: "Roi", romanization: "mepe" },
            { georgian: "ერთი", hint: "Nombre (un)", romanization: "erti" },
            { georgian: "ფული", hint: "Argent", romanization: "puli" },
            { georgian: "ოქრო", hint: "Or (métal)", romanization: "okro" },
            { georgian: "საათი", hint: "Heure / montre", romanization: "saati" },
            { georgian: "თქვენ", hint: "Vous", romanization: "tkven" },
            { georgian: "ექვსი", hint: "Nombre (six)", romanization: "ekvsi" },
            { georgian: "თეთრი", hint: "Blanc", romanization: "tetri" },
            { georgian: "თოვლი", hint: "Neige", romanization: "tovli" },
            { georgian: "ქალაქი", hint: "Ville", romanization: "kalaki" },
            { georgian: "მთვარე", hint: "Lune", romanization: "mtvare" }
        ]
    },
    5: {
        title: "Leçon 5",
        subtitle: "Consonnes éjectives",
        letters: [
            { georgian: "ტ", romanization: "t'", pronunciation: "éjectif" },
            { georgian: "კ", romanization: "k'", pronunciation: "éjectif" },
            { georgian: "პ", romanization: "p'", pronunciation: "éjectif" }
        ],
        exercises: [
            { georgian: "კორეა", hint: "Pays d'Asie", romanization: "k'orea" },
            { georgian: "მალტა", hint: "Île méditerranéenne", romanization: "malta" },
            { georgian: "კენია", hint: "Pays d'Afrique", romanization: "k'enia" },
            { georgian: "მონაკო", hint: "Principauté européenne", romanization: "monak'o" },
            { georgian: "იაპონია", hint: "Pays du Soleil Levant", romanization: "iap'onia" },
            { georgian: "ამერიკა", hint: "Continent", romanization: "amerik'a" },
            { georgian: "მეტრო", hint: "Transport souterrain", romanization: "met'ro" },
            { georgian: "ტექსტი", hint: "Texte", romanization: "t'ekst'i" },
            { georgian: "ოკეანე", hint: "Grande étendue d'eau", romanization: "ok'eane" },
            { georgian: "მუსიკა", hint: "Art des sons", romanization: "musik'a" },
            { georgian: "კომპიუტერი", hint: "Ordinateur", romanization: "k'omp'iut'eri" },
            { georgian: "აეროპორტი", hint: "Aéroport", romanization: "aerop'ort'i" },
            { georgian: "ინტერნეტი", hint: "Réseau mondial", romanization: "int'ernet'i" },
            { georgian: "ტელეფონი", hint: "Téléphone", romanization: "t'eleponi" },
            { georgian: "კილომეტრი", hint: "Unité de distance", romanization: "k'ilomet'ri" }
        ]
    },
    6: {
        title: "Leçon 6",
        subtitle: "Consonnes sonores",
        letters: [
            { georgian: "ბ", romanization: "b", pronunciation: "comme le 'b' français" },
            { georgian: "გ", romanization: "g", pronunciation: "comme 'g' de 'garçon' (jamais comme 'géant')" },
            { georgian: "დ", romanization: "d", pronunciation: "comme le 'd' français" },
            { georgian: "ზ", romanization: "z", pronunciation: "comme le 'z' français" }
        ],
        exercises: [
            { georgian: "და", hint: "Et / sœur", romanization: "da" },
            { georgian: "ბუ", hint: "Hibou", romanization: "bu" },
            { georgian: "მზე", hint: "Soleil", romanization: "mze" },
            { georgian: "გზა", hint: "Chemin / route", romanization: "gza" },
            { georgian: "ზეგ", hint: "Après-demain", romanization: "zeg" },
            { georgian: "დიდი", hint: "Grand", romanization: "didi" },
            { georgian: "გული", hint: "Cœur", romanization: "guli" },
            { georgian: "დედა", hint: "Mère", romanization: "deda" },
            { georgian: "გოგო", hint: "Fille", romanization: "gogo" },
            { georgian: "ზმნა", hint: "Verbe (grammaire)", romanization: "zmna" },
            { georgian: "ლობიო", hint: "Haricot", romanization: "lobio" },
            { georgian: "კბილი", hint: "Dent", romanization: "k'bili" },
            { georgian: "თევზი", hint: "Poisson", romanization: "tevzi" },
            { georgian: "იმედი", hint: "Espoir", romanization: "imedi" },
            { georgian: "გუგული", hint: "Coucou (oiseau)", romanization: "guguli" },
            { georgian: "ზამთარი", hint: "Hiver", romanization: "zamtari" },
            { georgian: "საფრანგეთი", hint: "France", romanization: "saprangeti" },
            { georgian: "თავისუფლება", hint: "Liberté", romanization: "tavisupleba" }
        ]
    },
    7: {
        title: "Leçon 7",
        subtitle: "Chuintantes et affriquées",
        letters: [
            { georgian: "შ", romanization: "sh", pronunciation: "comme le 'ch' français" },
            { georgian: "ც", romanization: "ts", pronunciation: "comme 'ts' (aspiré)" },
            { georgian: "ჩ", romanization: "ch", pronunciation: "comme 'tch' français (aspiré)" }
        ],
        exercises: [
            { georgian: "ცა", hint: "Ciel", romanization: "tsa" },
            { georgian: "შენ", hint: "Tu/toi", romanization: "shen" },
            { georgian: "ჩაი", hint: "Thé", romanization: "chai" },
            { georgian: "ქუჩა", hint: "Rue", romanization: "kucha" },
            { georgian: "კაცი", hint: "Homme", romanization: "k'atsi" },
            { georgian: "შვიდი", hint: "Nombre (sept)", romanization: "shvidi" },
            { georgian: "შვილი", hint: "Enfant", romanization: "shvili" },
            { georgian: "რვა", hint: "Nombre (huit)", romanization: "rva" },
            { georgian: "ცხრა", hint: "Nombre (neuf)", romanization: "tsxra" },
            { georgian: "ოცი", hint: "Nombre (vingt)", romanization: "otsi" },
            { georgian: "ცივი", hint: "Froid", romanization: "tsivi" },
            { georgian: "ცხელი", hint: "Chaud", romanization: "tsxeli" },
            { georgian: "შავი", hint: "Noir", romanization: "shavi" },
            { georgian: "შატილი", hint: "Village montagnard de Géorgie", romanization: "shatili" },
            { georgian: "მეცნიერება", hint: "Science", romanization: "metsniereba" }
        ]
    },
    8: {
        title: "Leçon 8",
        subtitle: "Sons spéciaux",
        letters: [
            { georgian: "ხ", romanization: "kh", pronunciation: "comme la 'jota' espagnole ou le 'ch' allemand de 'Bach'" },
            { georgian: "ჯ", romanization: "j", pronunciation: "comme le 'j' de 'jazz' (dj)" },
            { georgian: "ჟ", romanization: "zh", pronunciation: "comme le 'j' français" }
        ],
        exercises: [
            { georgian: "ხე", hint: "Arbre", romanization: "khe" },
            { georgian: "ხარ", hint: "Tu es", romanization: "khar" },
            { georgian: "ჯუჯა", hint: "Nain", romanization: "juja" },
            { georgian: "ჯაზი", hint: "Genre musical", romanization: "jazi" },
            { georgian: "ჟირაფი", hint: "Animal à long cou", romanization: "zhirapi" },
            { georgian: "სახლი", hint: "Maison", romanization: "sakhli" },
            { georgian: "ხინკალი", hint: "Ravioli géorgien", romanization: "khink'ali" },
            { georgian: "სომხეთი", hint: "Arménie", romanization: "somkheti" },
            { georgian: "სამხრეთი", hint: "Sud", romanization: "samkhreti" },
            { georgian: "გამარჯობა", hint: "Bonjour", romanization: "gamarjoba" },
            { georgian: "ალჟირი", hint: "Pays d'Afrique du Nord", romanization: "alzhiri" },
            { georgian: "ჯუნგლი", hint: "Forêt tropicale", romanization: "jungli" }
        ]
    },
    9: {
        title: "Leçon 9",
        subtitle: "Dernières consonnes",
        letters: [
            { georgian: "ღ", romanization: "gh", pronunciation: "équivalent sonore de ხ, similaire au 'r' français" },
            { georgian: "ძ", romanization: "dz", pronunciation: "comme 'dz' (pizza à la française)" },
            { georgian: "ჰ", romanization: "h", pronunciation: "h expiré, comme en anglais ou allemand" }
        ],
        exercises: [
            { georgian: "ძმა", hint: "Frère", romanization: "dzma" },
            { georgian: "რძე", hint: "Lait", romanization: "rdze" },
            { georgian: "დღე", hint: "Jour", romanization: "dghe" },
            { georgian: "ბიძა", hint: "Oncle", romanization: "bidza" },
            { georgian: "დღეს", hint: "Aujourd'hui", romanization: "dghes" },
            { georgian: "ღამე", hint: "Nuit", romanization: "ghame" },
            { georgian: "ძილი", hint: "Sommeil", romanization: "dzili" },
            { georgian: "ჰავა", hint: "Climat", romanization: "hava" },
            { georgian: "ზღვა", hint: "Mer", romanization: "zghva" },
            { georgian: "ძაღლი", hint: "Chien", romanization: "dzaghli" },
            { georgian: "ძროხა", hint: "Vache", romanization: "dzrokha" },
            { georgian: "ჰაერი", hint: "Air", romanization: "haeri" },
            { georgian: "ძვალი", hint: "Os", romanization: "dzvali" },
            { georgian: "ძნელი", hint: "Difficile", romanization: "dzneli" },
            { georgian: "ღმერთი", hint: "Dieu", romanization: "ghmerti" },
            { georgian: "მაღაზია", hint: "Magasin", romanization: "maghazia" }
        ]
    },
    10: {
        title: "Leçon 10",
        subtitle: "Éjectives avancées",
        letters: [
            { georgian: "წ", romanization: "ts'", pronunciation: "ts éjectif" },
            { georgian: "ჭ", romanization: "ch'", pronunciation: "tch éjectif" },
            { georgian: "ყ", romanization: "q'", pronunciation: "son le plus inhabituel du géorgien, similaire au qāf arabe" }
        ],
        exercises: [
            { georgian: "ყავა", hint: "Café", romanization: "q'ava" },
            { georgian: "წყალი", hint: "Eau", romanization: "ts'q'ali" },
            { georgian: "ხაჭაპური", hint: "Pain au fromage géorgien", romanization: "khach'ap'uri" },
            { georgian: "წიწილა", hint: "Poulet", romanization: "ts'its'ila" },
            { georgian: "ბაყაყი", hint: "Grenouille", romanization: "baq'aq'i" },
            { georgian: "წიგნი", hint: "Livre", romanization: "ts'igni" },
            { georgian: "წვიმა", hint: "Pluie", romanization: "ts'vima" },
            { georgian: "მწვანე", hint: "Vert", romanization: "mts'vane" },
            { georgian: "წითელი", hint: "Rouge", romanization: "ts'iteli" },
            { georgian: "ქვეყანა", hint: "Pays", romanization: "kveq'ana" },
            { georgian: "ყვავი", hint: "Corbeau", romanization: "q'vavi" },
            { georgian: "ჭადრაკი", hint: "Échecs (jeu)", romanization: "ch'adrak'i" },
            { georgian: "წელი", hint: "Année", romanization: "ts'eli" },
            { georgian: "ყველი", hint: "Fromage", romanization: "q'veli" }
        ]
    },
    11: {
        title: "Leçon 11",
        subtitle: "Variantes et révision",
        letters: [
            { georgian: "წ", romanization: "ts'", pronunciation: "variante à base triangulaire ou arrondie" },
            { georgian: "ტ", romanization: "t'", pronunciation: "variante avec cercle ou queue en 8" },
            { georgian: "ლ", romanization: "l", pronunciation: "variante à une ou trois boucles" },
            { georgian: "რ", romanization: "r", pronunciation: "variante à une ou deux boucles" }
        ],
        exercises: [
            { georgian: "რუსთაველი", hint: "Poète national géorgien", romanization: "rustaveli" },
            { georgian: "ნარიყალა", hint: "Forteresse à Tbilissi", romanization: "narik'ala" },
            { georgian: "სამება", hint: "Trinité (cathédrale)", romanization: "sameba" },
            { georgian: "თბილისი", hint: "Capitale de la Géorgie", romanization: "tbilisi" },
            { georgian: "ბათუმი", hint: "Ville côtière de Géorgie", romanization: "batumi" },
            { georgian: "კახეთი", hint: "Région viticole de Géorgie", romanization: "k'akheti" },
            { georgian: "სვანეთი", hint: "Région montagneuse de Géorgie", romanization: "svaneti" },
            { georgian: "მესტია", hint: "Ville principale de Svanétie", romanization: "mest'ia" },
            { georgian: "ქართული", hint: "Géorgien (langue)", romanization: "kartuli" },
            { georgian: "საქართველო", hint: "Géorgie (pays)", romanization: "sakartvelo" },
            { georgian: "მადლობა", hint: "Merci", romanization: "madloba" },
            { georgian: "ნახვამდის", hint: "Au revoir", romanization: "nakhvamdis" }
        ]
    }
};

// Complete Georgian Alphabet for reference
const GEORGIAN_ALPHABET = [
    { georgian: "ა", romanization: "a", pronunciation: "a" },
    { georgian: "ბ", romanization: "b", pronunciation: "b" },
    { georgian: "გ", romanization: "g", pronunciation: "g" },
    { georgian: "დ", romanization: "d", pronunciation: "d" },
    { georgian: "ე", romanization: "e", pronunciation: "e" },
    { georgian: "ვ", romanization: "v", pronunciation: "v" },
    { georgian: "ზ", romanization: "z", pronunciation: "z" },
    { georgian: "თ", romanization: "t", pronunciation: "t aspiré" },
    { georgian: "ი", romanization: "i", pronunciation: "i" },
    { georgian: "კ", romanization: "k'", pronunciation: "k éjectif" },
    { georgian: "ლ", romanization: "l", pronunciation: "l" },
    { georgian: "მ", romanization: "m", pronunciation: "m" },
    { georgian: "ნ", romanization: "n", pronunciation: "n" },
    { georgian: "ო", romanization: "o", pronunciation: "o" },
    { georgian: "პ", romanization: "p'", pronunciation: "p éjectif" },
    { georgian: "ჟ", romanization: "zh", pronunciation: "j français" },
    { georgian: "რ", romanization: "r", pronunciation: "r roulé" },
    { georgian: "ს", romanization: "s", pronunciation: "s" },
    { georgian: "ტ", romanization: "t'", pronunciation: "t éjectif" },
    { georgian: "უ", romanization: "u", pronunciation: "ou" },
    { georgian: "ფ", romanization: "p", pronunciation: "p aspiré / f" },
    { georgian: "ქ", romanization: "k", pronunciation: "k aspiré" },
    { georgian: "ღ", romanization: "gh", pronunciation: "r grasseyé" },
    { georgian: "ყ", romanization: "q'", pronunciation: "q éjectif" },
    { georgian: "შ", romanization: "sh", pronunciation: "ch français" },
    { georgian: "ჩ", romanization: "ch", pronunciation: "tch aspiré" },
    { georgian: "ც", romanization: "ts", pronunciation: "ts aspiré" },
    { georgian: "ძ", romanization: "dz", pronunciation: "dz" },
    { georgian: "წ", romanization: "ts'", pronunciation: "ts éjectif" },
    { georgian: "ჭ", romanization: "ch'", pronunciation: "tch éjectif" },
    { georgian: "ხ", romanization: "kh", pronunciation: "jota espagnole" },
    { georgian: "ჯ", romanization: "j", pronunciation: "dj" },
    { georgian: "ჰ", romanization: "h", pronunciation: "h expiré" }
];

// Get all letters learned up to a specific lesson
function getLearnedLetters(lessonNumber) {
    const letters = new Set();
    for (let i = 1; i <= lessonNumber; i++) {
        if (LESSONS_DATA[i]) {
            LESSONS_DATA[i].letters.forEach(l => letters.add(l.georgian));
        }
    }
    return Array.from(letters);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LESSONS_DATA, GEORGIAN_ALPHABET, getLearnedLetters };
}
