/* Atlas-relative lessons for the four dog and four rabbit poses. */
const dogLessons = [
  {
    id: 'hund-liggande', title: 'Vilande hund', level: 'Nybörjare',
    region: [43, 196, 566, 299],
    faceZones: [[129, 115, 23, 26], [216, 115, 24, 26], [151, 138, 65, 46]],
    shapes: {
      ellipses: [[180, 139, 107, 75, 0], [356, 176, 133, 66, 5], [122, 226, 48, 24, 0], [222, 226, 48, 24, 0]],
      lines: [[[74, 104], [53, 161], [81, 213]], [[288, 107], [318, 162], [291, 211]], [[275, 172], [370, 180], [443, 168]], [[173, 74], [173, 207]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett lågt runt huvud, lång kropp och två hängande öron.' },
      { title: 'Lägg till inre linjer', description: 'Rita framtassar och en mjuk båge som visar bakdelen.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, en oval nos och en glad mun.' },
      { title: 'Färglägg', description: 'Färglägg hunden gyllene och gör nosparti och tassar krämfärgade.' }
    ]
  },
  {
    id: 'hund-gaende', title: 'Gående hund', level: 'Lite svårare',
    region: [685, 120, 511, 411],
    faceZones: [[96, 103, 23, 26]],
    shapes: {
      ellipses: [[167, 151, 93, 77, -12], [307, 218, 136, 77, 1], [99, 277, 32, 19, -16], [190, 330, 34, 19, 4], [293, 315, 34, 20, -10], [403, 316, 31, 20, -8]],
      lines: [[[59, 155], [130, 151], [204, 157]], [[154, 216], [132, 245], [112, 270], [99, 277]], [[211, 242], [195, 323], [170, 341]], [[340, 252], [385, 330], [420, 342]], [[398, 160], [445, 124], [451, 52], [410, 27]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita huvud, lång kropp och en svans som pekar uppåt.' },
      { title: 'Lägg till inre linjer', description: 'Rita fyra ben i olika steg och en böjd linje för örat.' },
      { title: 'Gör ansiktet', description: 'Rita det synliga ögat mellan nosen och örat.' },
      { title: 'Färglägg', description: 'Färglägg hunden gyllene och lämna mage och tassar ljusa.' }
    ]
  },
  {
    id: 'hund-bugar', title: 'Lekfull hund', level: 'Lite svårare',
    region: [53, 715, 519, 451],
    faceZones: [[130, 246, 24, 26], [219, 255, 23, 26], [147, 273, 64, 47]],
    shapes: {
      ellipses: [[179, 274, 108, 77, 0], [334, 231, 105, 121, 28], [112, 384, 50, 24, -8], [222, 382, 52, 25, -4]],
      lines: [[[71, 240], [51, 292], [79, 339]], [[284, 238], [313, 296], [285, 343]], [[257, 172], [296, 90], [345, 73], [386, 129]], [[83, 330], [50, 387], [151, 397]], [[214, 328], [190, 396], [273, 390]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett lågt huvud, hög bakdel och en glatt böjd svans.' },
      { title: 'Lägg till inre linjer', description: 'Rita långa framtassar, bakben och de två hängande öronen.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, nos och en glad mun nära marken.' },
      { title: 'Färglägg', description: 'Färglägg hunden varm gulbrun och lämna tassar och nosparti ljusa.' }
    ]
  },
  {
    id: 'hund-sover', title: 'Sovande hund', level: 'Nybörjare',
    region: [683, 795, 492, 355],
    faceZones: [[242, 132, 37, 21], [142, 156, 38, 21], [191, 164, 65, 50]],
    shapes: {
      ellipses: [[212, 180, 103, 73, 3], [325, 166, 116, 116, 0], [171, 258, 45, 25, 0], [251, 258, 45, 25, 0]],
      lines: [[[101, 153], [72, 216], [108, 253]], [[297, 151], [325, 204], [291, 244]], [[280, 214], [357, 246], [428, 223], [391, 303]], [[212, 114], [212, 224]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita två överlappande rundningar för huvud och hoprullad kropp.' },
      { title: 'Lägg till inre linjer', description: 'Rita öron, framtassar och svansen som vilar runt kroppen.' },
      { title: 'Gör ansiktet', description: 'Rita två slutna ögon, en nos och en liten sömnig mun.' },
      { title: 'Färglägg', description: 'Färglägg hunden gyllene med ljusa tassar och rosiga kinder.' }
    ]
  }
];

const rabbitLessons = [
  {
    id: 'kanin-uppratt', title: 'Upprätt kanin', level: 'Nybörjare',
    region: [164, 38, 296, 548],
    faceZones: [[68, 199, 19, 22], [135, 213, 21, 22], [80, 234, 41, 20], [168, 240, 30, 11], [164, 254, 26, 17]],
    shapes: {
      ellipses: [[144, 248, 74, 64, 0], [145, 388, 78, 126, 0], [109, 104, 29, 77, -8], [191, 122, 36, 79, 33], [91, 487, 39, 22, 0], [174, 487, 39, 22, 0]],
      lines: [[[102, 176], [144, 248], [185, 294]], [[106, 307], [91, 385]], [[182, 307], [174, 385]], [[211, 385], [252, 417], [254, 465]], [[69, 248], [144, 248], [218, 248]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Följ öronen, det runda huvudet och kroppen som står upp på baktassarna.' },
      { title: 'Lägg till inre linjer', description: 'Rita de små framtassarna framför bröstet och markera tårna på baktassarna.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, liten nos, mun och korta morrhår.' },
      { title: 'Färglägg', description: 'Färglägg kaninen beige med rosa inneröron och kinder.' }
    ]
  },
  {
    id: 'kanin-hoppar', title: 'Hoppande kanin', level: 'Lite svårare',
    region: [717, 119, 447, 382],
    faceZones: [[67, 146, 18, 20], [126, 164, 19, 20], [73, 181, 39, 20], [156, 190, 29, 11], [152, 203, 24, 16]],
    shapes: {
      ellipses: [[114, 188, 75, 62, 4], [271, 230, 135, 66, 8], [157, 94, 36, 85, 52], [240, 103, 31, 80, 65], [105, 271, 46, 22, -8], [365, 282, 49, 27, 25]],
      lines: [[[59, 188], [114, 188], [178, 204]], [[168, 181], [255, 229], [341, 242]], [[146, 226], [97, 275], [61, 274]], [[308, 248], [391, 303], [411, 337]], [[338, 187], [374, 154], [391, 181]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett huvud framåt, lång hoppande kropp och två öron bakåt.' },
      { title: 'Lägg till inre linjer', description: 'Rita utsträckta framtassar, ett bakben och den lilla runda svansen.' },
      { title: 'Gör ansiktet', description: 'Rita två ögon, nos, mun och resten av morrhåren.' },
      { title: 'Färglägg', description: 'Färglägg kaninen varm beige med rosa i öronen och på kinderna.' }
    ]
  },
  {
    id: 'kanin-liggande', title: 'Utsträckt kanin', level: 'Nybörjare',
    region: [59, 733, 501, 384],
    faceZones: [[69, 191, 18, 20], [130, 207, 20, 21], [76, 225, 41, 20], [161, 234, 30, 10], [157, 247, 25, 16]],
    shapes: {
      ellipses: [[120, 239, 72, 62, 0], [292, 282, 151, 64, 0], [121, 110, 28, 83, -9], [207, 124, 36, 83, 34], [84, 325, 47, 20, 0], [179, 325, 48, 20, 0]],
      lines: [[[50, 239], [120, 239], [190, 254]], [[186, 263], [287, 281], [401, 282]], [[115, 292], [80, 326], [48, 327]], [[201, 287], [178, 326], [232, 326]], [[344, 251], [384, 224], [414, 253]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett lågt huvud, lång mjuk kropp och två öron som lutar bakåt.' },
      { title: 'Lägg till inre linjer', description: 'Rita framtassar, magen, en bakfot och den runda svansen.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, liten nos, mun och morrhår.' },
      { title: 'Färglägg', description: 'Färglägg kaninen beige och lämna magen och tassarna ljusare.' }
    ]
  },
  {
    id: 'kanin-sover', title: 'Sovande kanin', level: 'Nybörjare',
    region: [730, 803, 425, 313],
    faceZones: [[134, 176, 33, 20], [173, 184, 26, 11], [59, 196, 31, 13], [175, 202, 26, 5], [95, 212, 44, 19]],
    shapes: {
      ellipses: [[130, 203, 79, 59, 0], [268, 167, 121, 110, 0], [176, 77, 37, 76, 55], [244, 88, 34, 77, 72], [113, 260, 39, 21, 0], [183, 263, 40, 21, 0]],
      lines: [[[56, 202], [130, 203], [201, 205]], [[159, 147], [196, 194], [180, 241]], [[202, 235], [275, 262], [344, 237]], [[101, 203], [130, 199], [160, 203]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita en låg huvudform mot en rund hoprullad kropp och två liggande öron.' },
      { title: 'Lägg till inre linjer', description: 'Rita framtassarna, den vikta bakdelen och en liten svans.' },
      { title: 'Gör ansiktet', description: 'Rita slutna ögon, nos, liten mun och mjuka morrhår.' },
      { title: 'Färglägg', description: 'Färglägg kaninen beige med rosa inneröron och kinder.' }
    ]
  }
];
