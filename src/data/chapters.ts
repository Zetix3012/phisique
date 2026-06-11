export interface Formula {
  name: string;
  formula: string;
  description: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KeyPoint {
  title: string;
  content: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  keyPoints: KeyPoint[];
  formulas: Formula[];
  quiz: QuizQuestion[];
}

export const chapters: Chapter[] = [
  {
    id: "energie",
    number: 1,
    title: "Énergie et Puissance",
    icon: "⚡",
    color: "from-yellow-400 to-orange-500",
    gradient: "bg-gradient-to-br from-yellow-400/10 to-orange-500/10",
    description:
      "Les différentes formes d'énergie, les conversions, la puissance et le rendement énergétique.",
    keyPoints: [
      {
        title: "Formes d'énergie",
        content:
          "L'énergie existe sous plusieurs formes : cinétique (Ec = ½mv²), potentielle de pesanteur (Epp = mgh), électrique, thermique, chimique, nucléaire et rayonnante. L'énergie se conserve mais se transforme d'une forme à une autre.",
      },
      {
        title: "Puissance et énergie",
        content:
          "La puissance P est le taux de transfert d'énergie : P = E/t (en Watts). L'énergie E = P × t. En électricité : P = U × I. Le kilowatt-heure (kWh) est une unité d'énergie : 1 kWh = 3,6 × 10⁶ J.",
      },
      {
        title: "Rendement",
        content:
          "Le rendement η = Eutile / Etotale (sans unité, entre 0 et 1). Il traduit l'efficacité d'une conversion énergétique. Les pertes sont souvent sous forme de chaleur (effet Joule).",
      },
      {
        title: "Chaîne énergétique",
        content:
          "Une chaîne énergétique représente les conversions d'énergie dans un système. On identifie les sources, les convertisseurs et les récepteurs. Les flèches représentent les flux d'énergie.",
      },
    ],
    formulas: [
      {
        name: "Énergie cinétique",
        formula: "Ec = ½ × m × v²",
        description: "m en kg, v en m/s, Ec en Joules",
      },
      {
        name: "Énergie potentielle",
        formula: "Epp = m × g × h",
        description: "m en kg, g ≈ 9,81 m/s², h en m",
      },
      {
        name: "Puissance",
        formula: "P = E / t",
        description: "P en Watts, E en Joules, t en secondes",
      },
      {
        name: "Puissance électrique",
        formula: "P = U × I",
        description: "U en Volts, I en Ampères",
      },
      {
        name: "Rendement",
        formula: "η = E_utile / E_totale",
        description: "η sans unité (entre 0 et 1)",
      },
    ],
    quiz: [
      {
        question: "Quelle est l'unité de la puissance ?",
        options: ["Le Joule (J)", "Le Watt (W)", "Le Newton (N)", "Le Volt (V)"],
        correctIndex: 1,
        explanation:
          "La puissance s'exprime en Watts (W). P = E/t, c'est l'énergie par unité de temps.",
      },
      {
        question: "Un moteur a un rendement de 0,8. Que signifie cela ?",
        options: [
          "Il perd 80% de l'énergie",
          "Il convertit 80% de l'énergie en énergie utile",
          "Il consomme 0,8 kWh",
          "Sa puissance est de 0,8 W",
        ],
        correctIndex: 1,
        explanation:
          "Un rendement de 0,8 signifie que 80% de l'énergie consommée est convertie en énergie utile. Les 20% restants sont perdus (chaleur, frottements...).",
      },
      {
        question: "Quelle est l'énergie cinétique d'un objet de 2 kg à 3 m/s ?",
        options: ["6 J", "9 J", "18 J", "3 J"],
        correctIndex: 1,
        explanation: "Ec = ½ × m × v² = ½ × 2 × 3² = ½ × 2 × 9 = 9 J",
      },
      {
        question: "1 kWh correspond à combien de Joules ?",
        options: ["1 000 J", "3 600 J", "3,6 × 10⁶ J", "1 × 10⁶ J"],
        correctIndex: 2,
        explanation:
          "1 kWh = 1000 W × 3600 s = 3 600 000 J = 3,6 × 10⁶ J",
      },
    ],
  },
  {
    id: "transport",
    number: 2,
    title: "Transport et Stockage de l'Énergie",
    icon: "🔋",
    color: "from-green-400 to-emerald-600",
    gradient: "bg-gradient-to-br from-green-400/10 to-emerald-600/10",
    description:
      "Le transport de l'énergie électrique, les pertes en ligne, le stockage par batteries et autres systèmes.",
    keyPoints: [
      {
        title: "Transport de l'électricité",
        content:
          "L'électricité est transportée à haute tension pour limiter les pertes en ligne (effet Joule). Les transformateurs permettent d'élever ou d'abaisser la tension. Pertes : P_pertes = R × I².",
      },
      {
        title: "Effet Joule",
        content:
          "Quand un courant traverse un conducteur, de l'énergie est dissipée sous forme de chaleur : E_Joule = R × I² × t. Pour réduire les pertes, on augmente la tension (ce qui diminue I à puissance constante).",
      },
      {
        title: "Stockage de l'énergie",
        content:
          "Batteries (énergie chimique → électrique), condensateurs (énergie électrostatique), barrages (énergie potentielle), volants d'inertie (énergie cinétique), hydrogène (énergie chimique).",
      },
      {
        title: "Transformateur",
        content:
          "Un transformateur modifie la tension : U2/U1 = N2/N1 (rapport de transformation). Si N2 > N1, c'est un élévateur de tension. Un transformateur idéal conserve la puissance : U1×I1 = U2×I2.",
      },
    ],
    formulas: [
      {
        name: "Pertes en ligne",
        formula: "P_pertes = R × I²",
        description: "R résistance du câble (Ω), I intensité (A)",
      },
      {
        name: "Rapport de transformation",
        formula: "U₂/U₁ = N₂/N₁",
        description: "N = nombre de spires",
      },
      {
        name: "Énergie Joule",
        formula: "E = R × I² × t",
        description: "Énergie dissipée par effet Joule",
      },
      {
        name: "Résistance d'un fil",
        formula: "R = ρ × L / S",
        description: "ρ résistivité, L longueur, S section",
      },
    ],
    quiz: [
      {
        question: "Pourquoi transporte-t-on l'électricité à haute tension ?",
        options: [
          "Pour aller plus vite",
          "Pour réduire les pertes par effet Joule",
          "Pour augmenter la puissance",
          "Par tradition",
        ],
        correctIndex: 1,
        explanation:
          "À puissance constante P = U×I, augmenter U diminue I. Les pertes P = R×I² diminuent donc fortement.",
      },
      {
        question:
          "Un transformateur a N1=100 spires et N2=500 spires. Si U1=230V, que vaut U2 ?",
        options: ["46 V", "1150 V", "230 V", "500 V"],
        correctIndex: 1,
        explanation:
          "U2/U1 = N2/N1 → U2 = 230 × 500/100 = 1150 V. C'est un élévateur de tension.",
      },
      {
        question: "Quel type de stockage utilise un barrage hydraulique ?",
        options: [
          "Énergie cinétique",
          "Énergie chimique",
          "Énergie potentielle de pesanteur",
          "Énergie nucléaire",
        ],
        correctIndex: 2,
        explanation:
          "L'eau retenue en hauteur possède de l'énergie potentielle Epp = mgh. En la relâchant, on la convertit en énergie cinétique puis électrique.",
      },
    ],
  },
  {
    id: "habitat",
    number: 3,
    title: "Énergie Thermique et Habitat",
    icon: "🏠",
    color: "from-red-400 to-rose-600",
    gradient: "bg-gradient-to-br from-red-400/10 to-rose-600/10",
    description:
      "Transferts thermiques, isolation, résistance thermique et bilan énergétique d'un habitat.",
    keyPoints: [
      {
        title: "Modes de transfert thermique",
        content:
          "3 modes : Conduction (dans les solides, de proche en proche), Convection (dans les fluides, par mouvement de matière), Rayonnement (par ondes électromagnétiques, sans support matériel).",
      },
      {
        title: "Flux thermique",
        content:
          "Le flux thermique Φ (en W) mesure la puissance thermique traversant une paroi : Φ = (T_chaud - T_froid) / R_th. Plus R_th est grand, meilleure est l'isolation.",
      },
      {
        title: "Résistance thermique",
        content:
          "R_th = e / (λ × S) pour une paroi. e = épaisseur (m), λ = conductivité thermique (W/(m·K)), S = surface (m²). Les isolants ont un λ faible.",
      },
      {
        title: "Bilan énergétique",
        content:
          "Pour un habitat : E_chauffage = Pertes par les parois + Pertes par ventilation - Apports gratuits (soleil, occupants). Le DPE (Diagnostic de Performance Énergétique) classe les bâtiments de A à G.",
      },
    ],
    formulas: [
      {
        name: "Flux thermique",
        formula: "Φ = ΔT / R_th",
        description: "Φ en W, ΔT en K ou °C",
      },
      {
        name: "Résistance thermique",
        formula: "R_th = e / (λ × S)",
        description: "e épaisseur (m), λ conductivité, S surface (m²)",
      },
      {
        name: "Énergie thermique",
        formula: "Q = m × c × ΔT",
        description: "m masse (kg), c capacité thermique (J/(kg·K))",
      },
      {
        name: "R_th en série",
        formula: "R_total = R₁ + R₂ + R₃ + ...",
        description: "Les résistances thermiques s'ajoutent en série",
      },
    ],
    quiz: [
      {
        question: "Quel transfert thermique ne nécessite pas de support matériel ?",
        options: ["Conduction", "Convection", "Rayonnement", "Conduction et convection"],
        correctIndex: 2,
        explanation:
          "Le rayonnement se propage par ondes électromagnétiques et ne nécessite pas de milieu matériel (ex: le Soleil nous chauffe à travers le vide spatial).",
      },
      {
        question:
          "Un bon isolant thermique a :",
        options: [
          "Un λ élevé",
          "Un λ faible",
          "Une épaisseur faible",
          "Une surface grande",
        ],
        correctIndex: 1,
        explanation:
          "Un bon isolant a une conductivité thermique λ faible, ce qui donne une grande résistance thermique R_th = e/(λ×S).",
      },
      {
        question: "Quelle énergie faut-il pour chauffer 2 kg d'eau de 20°C à 70°C ? (c_eau = 4180 J/(kg·K))",
        options: ["418 000 J", "83 600 J", "167 200 J", "836 000 J"],
        correctIndex: 0,
        explanation:
          "Q = m × c × ΔT = 2 × 4180 × (70-20) = 2 × 4180 × 50 = 418 000 J",
      },
    ],
  },
  {
    id: "ondes",
    number: 4,
    title: "Ondes et Signaux",
    icon: "🌊",
    color: "from-blue-400 to-indigo-600",
    gradient: "bg-gradient-to-br from-blue-400/10 to-indigo-600/10",
    description:
      "Ondes mécaniques et électromagnétiques, son, lumière, fréquence, longueur d'onde et spectre.",
    keyPoints: [
      {
        title: "Qu'est-ce qu'une onde ?",
        content:
          "Une onde est la propagation d'une perturbation sans transport de matière. Ondes mécaniques (besoin d'un milieu : son, vagues) et ondes électromagnétiques (pas besoin de milieu : lumière, radio, Wi-Fi).",
      },
      {
        title: "Grandeurs caractéristiques",
        content:
          "Fréquence f (Hz) : nombre d'oscillations par seconde. Période T = 1/f (s). Longueur d'onde λ = v × T = v/f (m). Vitesse de propagation v (m/s). Pour la lumière dans le vide : c = 3 × 10⁸ m/s.",
      },
      {
        title: "Le son",
        content:
          "Onde mécanique longitudinale. Vitesse dans l'air ≈ 340 m/s. Domaine audible : 20 Hz à 20 000 Hz. Infrasons < 20 Hz, Ultrasons > 20 kHz. Le niveau sonore L (dB) = 10 × log(I/I₀).",
      },
      {
        title: "Spectre électromagnétique",
        content:
          "Du plus énergétique au moins : rayons γ, rayons X, UV, lumière visible (400-800 nm), IR, micro-ondes, ondes radio. E = h × f (énergie d'un photon, h = 6,63 × 10⁻³⁴ J·s).",
      },
    ],
    formulas: [
      {
        name: "Relation fondamentale",
        formula: "λ = v / f = v × T",
        description: "λ longueur d'onde (m), v vitesse (m/s), f fréquence (Hz)",
      },
      {
        name: "Période-Fréquence",
        formula: "T = 1 / f",
        description: "T en secondes, f en Hertz",
      },
      {
        name: "Énergie d'un photon",
        formula: "E = h × f = h × c / λ",
        description: "h = 6,63 × 10⁻³⁴ J·s",
      },
      {
        name: "Niveau sonore",
        formula: "L = 10 × log(I / I₀)",
        description: "L en dB, I₀ = 10⁻¹² W/m²",
      },
    ],
    quiz: [
      {
        question: "Quelle est la vitesse de la lumière dans le vide ?",
        options: ["340 m/s", "3 × 10⁸ m/s", "3 × 10⁶ m/s", "300 m/s"],
        correctIndex: 1,
        explanation:
          "La vitesse de la lumière dans le vide est c = 3 × 10⁸ m/s = 300 000 km/s.",
      },
      {
        question: "Une onde sonore de fréquence 1700 Hz se propage à 340 m/s. Quelle est sa longueur d'onde ?",
        options: ["0,2 m", "2 m", "5 m", "0,5 m"],
        correctIndex: 0,
        explanation: "λ = v/f = 340/1700 = 0,2 m = 20 cm",
      },
      {
        question: "Le domaine du visible correspond à des longueurs d'onde de :",
        options: ["1 à 10 nm", "400 à 800 nm", "1 à 10 μm", "1 à 100 mm"],
        correctIndex: 1,
        explanation:
          "La lumière visible va d'environ 400 nm (violet) à 800 nm (rouge).",
      },
    ],
  },
  {
    id: "chimie",
    number: 5,
    title: "Chimie et Matériaux",
    icon: "🧪",
    color: "from-purple-400 to-violet-600",
    gradient: "bg-gradient-to-br from-purple-400/10 to-violet-600/10",
    description:
      "Structure de la matière, tableau périodique, liaisons chimiques, réactions et matériaux.",
    keyPoints: [
      {
        title: "Structure de l'atome",
        content:
          "L'atome : noyau (protons Z + neutrons N) + électrons. Nombre de masse A = Z + N. Les électrons se répartissent en couches (K, L, M). La couche externe détermine les propriétés chimiques.",
      },
      {
        title: "Tableau périodique",
        content:
          "Les éléments sont classés par Z croissant. Ligne = période (couche externe). Colonne = famille (même nombre d'électrons externes). Les propriétés chimiques dépendent de la colonne.",
      },
      {
        title: "Liaisons chimiques",
        content:
          "Liaison covalente : partage d'électrons entre atomes. Liaison ionique : transfert d'électrons (entre métal et non-métal). Liaison métallique : mise en commun d'électrons. Les liaisons déterminent les propriétés des matériaux.",
      },
      {
        title: "Matériaux",
        content:
          "4 grandes familles : métaux (conducteurs, malléables), céramiques (dures, isolantes), polymères/plastiques (légers, isolants), composites (combinaison de matériaux). Choix selon les propriétés recherchées.",
      },
    ],
    formulas: [
      {
        name: "Nombre de masse",
        formula: "A = Z + N",
        description: "Z protons, N neutrons",
      },
      {
        name: "Quantité de matière",
        formula: "n = m / M",
        description: "n en mol, m en g, M masse molaire (g/mol)",
      },
      {
        name: "Nombre d'Avogadro",
        formula: "Nₐ = 6,022 × 10²³ mol⁻¹",
        description: "Nombre d'entités par mole",
      },
      {
        name: "Concentration",
        formula: "C = n / V",
        description: "C en mol/L, V en L",
      },
    ],
    quiz: [
      {
        question: "Un atome de carbone ¹²C possède combien de neutrons ?",
        options: ["6", "12", "18", "0"],
        correctIndex: 0,
        explanation: "A = Z + N → N = A - Z = 12 - 6 = 6 neutrons",
      },
      {
        question: "Quelle est la quantité de matière de 36 g d'eau (M = 18 g/mol) ?",
        options: ["0,5 mol", "2 mol", "18 mol", "36 mol"],
        correctIndex: 1,
        explanation: "n = m/M = 36/18 = 2 mol",
      },
      {
        question: "La liaison covalente correspond à :",
        options: [
          "Un transfert d'électrons",
          "Un partage d'électrons",
          "Une mise en commun de protons",
          "Une attraction gravitationnelle",
        ],
        correctIndex: 1,
        explanation:
          "La liaison covalente est un partage d'une ou plusieurs paires d'électrons entre deux atomes.",
      },
    ],
  },
  {
    id: "electricite",
    number: 6,
    title: "Électricité et Circuits",
    icon: "💡",
    color: "from-amber-400 to-yellow-600",
    gradient: "bg-gradient-to-br from-amber-400/10 to-yellow-600/10",
    description:
      "Lois des circuits, loi d'Ohm, associations de résistances, condensateurs et courant alternatif.",
    keyPoints: [
      {
        title: "Loi d'Ohm",
        content:
          "Pour un conducteur ohmique : U = R × I. R est la résistance en Ohms (Ω), U la tension en Volts (V), I l'intensité en Ampères (A). La caractéristique U = f(I) est une droite passant par l'origine.",
      },
      {
        title: "Lois de Kirchhoff",
        content:
          "Loi des nœuds : la somme des courants entrant = somme des courants sortant. Loi des mailles : la somme des tensions le long d'une maille fermée est nulle.",
      },
      {
        title: "Association de résistances",
        content:
          "En série : R_eq = R₁ + R₂ + ... (les intensités sont les mêmes). En parallèle : 1/R_eq = 1/R₁ + 1/R₂ + ... (les tensions sont les mêmes).",
      },
      {
        title: "Condensateur",
        content:
          "Stocke de l'énergie sous forme électrostatique. Q = C × U (charge). Énergie : E = ½ × C × U². Capacité C en Farads (F). Lors de la charge : tension exponentielle croissante avec constante de temps τ = R × C.",
      },
    ],
    formulas: [
      {
        name: "Loi d'Ohm",
        formula: "U = R × I",
        description: "U en V, R en Ω, I en A",
      },
      {
        name: "Résistances en série",
        formula: "R_eq = R₁ + R₂ + ...",
        description: "Les résistances s'ajoutent",
      },
      {
        name: "Résistances en parallèle",
        formula: "1/R_eq = 1/R₁ + 1/R₂ + ...",
        description: "Les inverses s'ajoutent",
      },
      {
        name: "Énergie d'un condensateur",
        formula: "E = ½ × C × U²",
        description: "C en Farads, U en Volts",
      },
      {
        name: "Constante de temps RC",
        formula: "τ = R × C",
        description: "τ en secondes, R en Ω, C en F",
      },
    ],
    quiz: [
      {
        question: "Un résistor de 100 Ω est traversé par un courant de 0,5 A. Quelle est la tension à ses bornes ?",
        options: ["200 V", "50 V", "0,5 V", "100 V"],
        correctIndex: 1,
        explanation: "U = R × I = 100 × 0,5 = 50 V",
      },
      {
        question: "Deux résistances de 100 Ω en parallèle donnent :",
        options: ["200 Ω", "100 Ω", "50 Ω", "25 Ω"],
        correctIndex: 2,
        explanation:
          "1/R_eq = 1/100 + 1/100 = 2/100 → R_eq = 50 Ω",
      },
      {
        question: "La constante de temps d'un circuit RC avec R = 1 kΩ et C = 10 μF vaut :",
        options: ["10 ms", "0,1 s", "10 s", "0,01 ms"],
        correctIndex: 0,
        explanation:
          "τ = R × C = 1000 × 10 × 10⁻⁶ = 0,01 s = 10 ms",
      },
    ],
  },
  {
    id: "nucleaire",
    number: 7,
    title: "Énergie Nucléaire",
    icon: "☢️",
    color: "from-lime-400 to-green-600",
    gradient: "bg-gradient-to-br from-lime-400/10 to-green-600/10",
    description:
      "Radioactivité, fission, fusion, décroissance radioactive et équivalence masse-énergie.",
    keyPoints: [
      {
        title: "Radioactivité",
        content:
          "Transformation spontanée d'un noyau instable. 3 types : α (émission ⁴₂He), β⁻ (émission d'un électron, un neutron → proton), β⁺ (émission d'un positron). + émission γ (photon, pas de changement de noyau).",
      },
      {
        title: "Fission nucléaire",
        content:
          "Un noyau lourd (uranium 235, plutonium 239) se casse en 2 noyaux plus légers + neutrons + énergie. Réaction en chaîne possible. Utilisée dans les centrales nucléaires.",
      },
      {
        title: "Fusion nucléaire",
        content:
          "Deux noyaux légers (deutérium, tritium) fusionnent en un noyau plus lourd + énergie. C'est la réaction du Soleil. Nécessite des conditions extrêmes (T > 100 millions °C).",
      },
      {
        title: "Décroissance radioactive",
        content:
          "N(t) = N₀ × e^(-λt). La demi-vie t₁/₂ = ln(2)/λ est le temps pour que la moitié des noyaux se désintègre. L'activité A = λ × N (en Becquerels).",
      },
    ],
    formulas: [
      {
        name: "Équivalence masse-énergie",
        formula: "E = Δm × c²",
        description: "E en J, Δm en kg, c = 3×10⁸ m/s",
      },
      {
        name: "Décroissance radioactive",
        formula: "N(t) = N₀ × e^(-λt)",
        description: "λ constante radioactive (s⁻¹)",
      },
      {
        name: "Demi-vie",
        formula: "t₁/₂ = ln(2) / λ",
        description: "t₁/₂ en secondes",
      },
      {
        name: "Activité",
        formula: "A = λ × N",
        description: "A en Becquerels (Bq)",
      },
    ],
    quiz: [
      {
        question: "La fission nucléaire consiste à :",
        options: [
          "Fusionner deux noyaux légers",
          "Casser un noyau lourd en noyaux plus légers",
          "Émettre un photon gamma",
          "Capturer un électron",
        ],
        correctIndex: 1,
        explanation:
          "La fission est la cassure d'un noyau lourd (ex: uranium 235) en noyaux plus légers, libérant de l'énergie et des neutrons.",
      },
      {
        question: "Après 3 demi-vies, quelle fraction de noyaux reste-t-il ?",
        options: ["1/2", "1/4", "1/8", "1/16"],
        correctIndex: 2,
        explanation:
          "Après chaque demi-vie, la moitié des noyaux se désintègre : 1 → 1/2 → 1/4 → 1/8. Après 3 demi-vies : 1/2³ = 1/8.",
      },
      {
        question: "Quelle est la réaction qui a lieu dans le Soleil ?",
        options: ["Fission", "Fusion", "Radioactivité α", "Combustion"],
        correctIndex: 1,
        explanation:
          "Le Soleil fonctionne par fusion nucléaire : des noyaux d'hydrogène fusionnent pour former de l'hélium, libérant une énergie considérable.",
      },
    ],
  },
  {
    id: "developpement-durable",
    number: 8,
    title: "Développement Durable et Éco-conception",
    icon: "🌍",
    color: "from-teal-400 to-cyan-600",
    gradient: "bg-gradient-to-br from-teal-400/10 to-cyan-600/10",
    description:
      "Sources d'énergie renouvelables, impact environnemental, cycle de vie et empreinte carbone.",
    keyPoints: [
      {
        title: "Sources d'énergie",
        content:
          "Renouvelables : solaire, éolien, hydraulique, biomasse, géothermie. Non renouvelables : fossiles (charbon, pétrole, gaz) et fissile (uranium). Le mix énergétique varie selon les pays.",
      },
      {
        title: "Effet de serre",
        content:
          "Les gaz à effet de serre (CO₂, CH₄, N₂O) piègent le rayonnement infrarouge terrestre. L'augmentation des GES due aux activités humaines provoque le réchauffement climatique.",
      },
      {
        title: "Analyse du Cycle de Vie (ACV)",
        content:
          "Évalue l'impact environnemental d'un produit de sa fabrication à sa fin de vie : extraction des matières premières → fabrication → transport → utilisation → fin de vie (recyclage, incinération, enfouissement).",
      },
      {
        title: "Éco-conception",
        content:
          "Concevoir un produit en minimisant son impact environnemental : choix des matériaux (recyclables, biosourcés), efficacité énergétique, durabilité, réparabilité, recyclabilité.",
      },
    ],
    formulas: [
      {
        name: "Émissions CO₂",
        formula: "m_CO₂ = E × facteur d'émission",
        description: "Facteur en g CO₂/kWh selon la source",
      },
      {
        name: "Puissance éolienne",
        formula: "P = ½ × ρ × S × v³",
        description: "ρ densité air, S surface balayée, v vitesse vent",
      },
      {
        name: "Rendement panneau solaire",
        formula: "η = P_elec / (E_solaire × S)",
        description: "E_solaire ≈ 1000 W/m² (ensoleillement max)",
      },
    ],
    quiz: [
      {
        question: "Lequel n'est PAS une source d'énergie renouvelable ?",
        options: ["Solaire", "Éolien", "Gaz naturel", "Géothermie"],
        correctIndex: 2,
        explanation:
          "Le gaz naturel est une énergie fossile (non renouvelable). Sa combustion émet du CO₂.",
      },
      {
        question: "L'ACV évalue :",
        options: [
          "Seulement la fabrication",
          "Seulement l'utilisation",
          "Tout le cycle de vie du produit",
          "Seulement le recyclage",
        ],
        correctIndex: 2,
        explanation:
          "L'Analyse du Cycle de Vie évalue l'impact environnemental à toutes les étapes : extraction, fabrication, transport, utilisation et fin de vie.",
      },
      {
        question: "Le principal gaz à effet de serre émis par les activités humaines est :",
        options: ["O₂", "N₂", "CO₂", "H₂"],
        correctIndex: 2,
        explanation:
          "Le CO₂ (dioxyde de carbone) est le principal GES d'origine anthropique, émis par la combustion des énergies fossiles.",
      },
    ],
  },
  {
    id: "mecanique",
    number: 9,
    title: "Mécanique et Mouvements",
    icon: "⚙️",
    color: "from-slate-400 to-gray-600",
    gradient: "bg-gradient-to-br from-slate-400/10 to-gray-600/10",
    description:
      "Cinématique, forces, lois de Newton, énergie mécanique et principe d'inertie.",
    keyPoints: [
      {
        title: "Cinématique",
        content:
          "Vitesse moyenne : v = d/t. Vitesse instantanée : dérivée de la position. Accélération : a = Δv/Δt. Mouvement rectiligne uniforme (MRU) : v = constante, a = 0. Mouvement rectiligne uniformément accéléré (MRUA) : a = constante.",
      },
      {
        title: "Les forces",
        content:
          "Force = action mécanique modélisée par un vecteur (direction, sens, norme en Newtons). Forces principales : poids P = m×g, réaction du support, tension d'un fil, frottements, poussée d'Archimède.",
      },
      {
        title: "Lois de Newton",
        content:
          "1ère loi (inertie) : si ΣF = 0, le mouvement est rectiligne uniforme ou le corps est immobile. 2ème loi : ΣF = m × a. 3ème loi : toute action a une réaction égale et opposée.",
      },
      {
        title: "Énergie mécanique",
        content:
          "Em = Ec + Epp = ½mv² + mgh. Sans frottements, Em se conserve. Avec frottements, Em diminue (l'énergie est transférée en chaleur). Le théorème de l'énergie cinétique : ΔEc = somme des travaux des forces.",
      },
    ],
    formulas: [
      {
        name: "2ème loi de Newton",
        formula: "ΣF = m × a",
        description: "F en N, m en kg, a en m/s²",
      },
      {
        name: "Poids",
        formula: "P = m × g",
        description: "g ≈ 9,81 m/s²",
      },
      {
        name: "Énergie mécanique",
        formula: "Em = ½mv² + mgh",
        description: "Conservation si pas de frottements",
      },
      {
        name: "Vitesse",
        formula: "v = d / t",
        description: "v en m/s, d en m, t en s",
      },
      {
        name: "MRUA",
        formula: "v = v₀ + a×t | x = x₀ + v₀t + ½at²",
        description: "Équations du mouvement uniformément accéléré",
      },
    ],
    quiz: [
      {
        question: "Si la somme des forces sur un objet est nulle, alors :",
        options: [
          "L'objet est forcément immobile",
          "L'objet est en MRU ou immobile",
          "L'objet accélère",
          "L'objet tourne",
        ],
        correctIndex: 1,
        explanation:
          "1ère loi de Newton : si ΣF = 0, l'objet garde son état de mouvement (immobile ou MRU).",
      },
      {
        question: "Un objet de 5 kg est soumis à une force résultante de 20 N. Son accélération vaut :",
        options: ["100 m/s²", "4 m/s²", "25 m/s²", "0,25 m/s²"],
        correctIndex: 1,
        explanation: "ΣF = m × a → a = F/m = 20/5 = 4 m/s²",
      },
      {
        question: "Dans un mouvement de chute libre (sans frottements) :",
        options: [
          "L'énergie cinétique se conserve",
          "L'énergie potentielle se conserve",
          "L'énergie mécanique se conserve",
          "Aucune énergie ne se conserve",
        ],
        correctIndex: 2,
        explanation:
          "Sans frottements, l'énergie mécanique Em = Ec + Epp est constante. Epp se transforme en Ec lors de la chute.",
      },
    ],
  },
  {
    id: "signaux",
    number: 10,
    title: "Information et Signaux Numériques",
    icon: "📡",
    color: "from-pink-400 to-fuchsia-600",
    gradient: "bg-gradient-to-br from-pink-400/10 to-fuchsia-600/10",
    description:
      "Numérisation, conversion analogique-numérique, codage de l'information et transmission de données.",
    keyPoints: [
      {
        title: "Signal analogique vs numérique",
        content:
          "Signal analogique : varie de façon continue dans le temps. Signal numérique : suite de valeurs discrètes (0 et 1). La numérisation convertit un signal analogique en numérique par échantillonnage et quantification.",
      },
      {
        title: "Échantillonnage",
        content:
          "On prélève des valeurs du signal à intervalles réguliers. Fréquence d'échantillonnage fₑ. Théorème de Shannon : fₑ ≥ 2 × f_max pour éviter la perte d'information (aliasing).",
      },
      {
        title: "Quantification et codage",
        content:
          "Chaque échantillon est arrondi à la valeur la plus proche sur n bits. Résolution = plage / 2ⁿ. Plus n est grand, meilleure est la qualité. Le pas de quantification q = (V_max - V_min) / 2ⁿ.",
      },
      {
        title: "Transmission de données",
        content:
          "Débit binaire D = nombre de bits / temps (en bits/s). Taille d'un fichier : nombre d'échantillons × nombre de bits par échantillon. Compression pour réduire la taille (avec ou sans perte).",
      },
    ],
    formulas: [
      {
        name: "Théorème de Shannon",
        formula: "fₑ ≥ 2 × f_max",
        description: "fₑ fréquence d'échantillonnage",
      },
      {
        name: "Pas de quantification",
        formula: "q = (V_max - V_min) / 2ⁿ",
        description: "n nombre de bits",
      },
      {
        name: "Débit binaire",
        formula: "D = N_bits / t",
        description: "D en bits/s",
      },
      {
        name: "Nombre de valeurs sur n bits",
        formula: "N = 2ⁿ",
        description: "Ex: 8 bits → 256 valeurs possibles",
      },
    ],
    quiz: [
      {
        question: "Selon le théorème de Shannon, pour numériser un signal de fréquence max 10 kHz, il faut une fréquence d'échantillonnage d'au moins :",
        options: ["5 kHz", "10 kHz", "20 kHz", "40 kHz"],
        correctIndex: 2,
        explanation:
          "Shannon impose fₑ ≥ 2 × f_max = 2 × 10 000 = 20 000 Hz = 20 kHz.",
      },
      {
        question: "Avec un codage sur 8 bits, combien de valeurs peut-on coder ?",
        options: ["8", "16", "128", "256"],
        correctIndex: 3,
        explanation: "2⁸ = 256 valeurs possibles (de 0 à 255).",
      },
      {
        question: "Un signal numérique est :",
        options: [
          "Continu dans le temps",
          "Une suite de valeurs discrètes",
          "Toujours sinusoïdal",
          "Impossible à transmettre",
        ],
        correctIndex: 1,
        explanation:
          "Un signal numérique est une suite de valeurs discrètes, codées en binaire (0 et 1).",
      },
    ],
  },
];
