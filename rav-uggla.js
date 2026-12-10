/* Atlas-relative lessons for the four fox and four owl poses. */
const foxLessons = [
  {
    id: 'rav-gaende', title: 'Gående räv', level: 'Lite svårare',
    region: [55, 110, 550, 420],
    faceZones: [[72, 150, 29, 31], [25, 180, 57, 37]],
    shapes: {
      ellipses: [[119, 166, 87, 71, -8], [250, 230, 145, 78, 2], [430, 199, 107, 64, 5], [111, 338, 40, 22, -12], [235, 355, 39, 22, -7], [356, 352, 37, 22, -6]],
      lines: [[[102, 123], [127, 32], [170, 110]], [[169, 113], [211, 38], [218, 143]], [[164, 217], [137, 275], [91, 323]], [[237, 246], [251, 360], [225, 375]], [[327, 242], [370, 354], [350, 373]], [[321, 194], [415, 171], [524, 211]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita det spetsiga huvudet, den långa kroppen, fyra ben och den stora svansen.' },
      { title: 'Lägg till innerlinjer', description: 'Markera öron, bröstpäls, benens böjar och den ljusa svansspetsen.' },
      { title: 'Gör ansiktet', description: 'Rita det synliga ögat, den lilla nosen och den leende munnen i profil.' },
      { title: 'Färglägg', description: 'Färglägg räven orange och gör kinder, mage och svansspets krämvita.' }
    ]
  },
  {
    id: 'rav-hoppar', title: 'Hoppande räv', level: 'Lite svårare',
    region: [675, 110, 540, 350],
    faceZones: [[70, 119, 29, 31], [24, 145, 58, 36]],
    shapes: {
      ellipses: [[116, 154, 83, 68, -13], [274, 202, 151, 65, 4], [435, 154, 109, 65, 4], [93, 255, 55, 25, -18], [385, 276, 48, 24, 25]],
      lines: [[[102, 108], [128, 19], [171, 93]], [[170, 97], [207, 19], [218, 133]], [[153, 195], [74, 256], [33, 257]], [[300, 217], [396, 286], [434, 302]], [[341, 185], [439, 158], [528, 166]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita huvudet framåt, den utdragna kroppen, flygande ben och en hög svans.' },
      { title: 'Lägg till innerlinjer', description: 'Lägg in öronens insidor, bröstpälsen, tassarna och svansens sicksackspets.' },
      { title: 'Gör ansiktet', description: 'Rita ögat, nosen och den lilla munnen som pekar åt vänster.' },
      { title: 'Färglägg', description: 'Färglägg räven varmt orange med ljus mage, kinder och svansspets.' }
    ]
  },
  {
    id: 'rav-ligger', title: 'Liggande räv', level: 'Nybörjare',
    region: [70, 740, 520, 360],
    faceZones: [[70, 140, 29, 31], [25, 164, 58, 37]],
    shapes: {
      ellipses: [[115, 166, 85, 69, -7], [269, 251, 151, 58, 0], [420, 278, 107, 55, 14], [95, 320, 61, 20, 0]],
      lines: [[[99, 121], [128, 26], [169, 106]], [[169, 110], [207, 29], [219, 137]], [[162, 205], [126, 292], [27, 321]], [[251, 220], [244, 313], [152, 326]], [[272, 230], [354, 244], [477, 294]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett lågt huvud, en avlång vilande kropp, tassar fram och en rund svans.' },
      { title: 'Lägg till innerlinjer', description: 'Rita öron, den mjuka bröstpälsen, tassarnas streck och svansspetsen.' },
      { title: 'Gör ansiktet', description: 'Lägg till ett öga, en liten nos och en glad mun i profil.' },
      { title: 'Färglägg', description: 'Färglägg räven orange med krämvita kinder, mage och svansspets.' }
    ]
  },
  {
    id: 'rav-sover', title: 'Sovande räv', level: 'Nybörjare',
    region: [745, 760, 430, 375],
    faceZones: [[154, 154, 38, 30], [244, 154, 37, 30], [188, 185, 47, 40]],
    shapes: {
      ellipses: [[206, 174, 106, 74, 0], [274, 197, 109, 108, 0], [214, 272, 151, 65, -8]],
      lines: [[[152, 154], [118, 76], [176, 113]], [[213, 118], [228, 35], [258, 125]], [[130, 217], [228, 232], [311, 219]], [[155, 259], [278, 308], [382, 234]], [[188, 224], [175, 248], [145, 257]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita en rund hoprullad kropp med huvudet vilande ovanpå den stora svansen.' },
      { title: 'Lägg till innerlinjer', description: 'Lägg till öron, framtass och svansens böj runt kroppen.' },
      { title: 'Gör ansiktet', description: 'Rita två slutna ögon, en liten nos och en kort sömnig mun.' },
      { title: 'Färglägg', description: 'Färglägg räven orange och gör kinder, nosparti och svansspets ljusa.' }
    ]
  }
];

const owlLessons = [
  {
    id: 'uggla-sidan', title: 'Uggla från sidan', level: 'Nybörjare',
    region: [145, 80, 350, 475],
    faceZones: [[42, 125, 31, 36], [121, 135, 34, 36], [49, 155, 53, 55]],
    shapes: {
      ellipses: [[145, 169, 105, 103, -5], [169, 307, 116, 145, -7], [83, 391, 34, 19, 0], [184, 394, 35, 19, 0]],
      lines: [[[92, 105], [64, 24], [135, 70]], [[171, 64], [244, 21], [257, 102]], [[125, 224], [101, 357], [130, 399]], [[205, 225], [278, 328], [256, 381]], [[92, 304], [130, 318], [167, 300]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett runt huvud med två tofsar och en stående äggformad kropp.' },
      { title: 'Lägg till innerlinjer', description: 'Rita den stora vingen, ljusa magen och små klor längst ner.' },
      { title: 'Gör ansiktet', description: 'Lägg till de två ögonen och den lilla trekantiga näbben som tittar åt vänster.' },
      { title: 'Färglägg', description: 'Färglägg ugglan varmbrun med krämfärgade ansiktsfält och mage.' }
    ]
  },
  {
    id: 'uggla-flyger', title: 'Flygande uggla', level: 'Lite svårare',
    region: [650, 100, 570, 400],
    faceZones: [[210, 110, 36, 39], [309, 110, 36, 39], [260, 135, 43, 55]],
    shapes: {
      ellipses: [[285, 159, 119, 102, 0], [285, 252, 103, 117, 0], [240, 338, 34, 22, 0], [330, 338, 34, 22, 0]],
      lines: [[[212, 100], [173, 27], [242, 74]], [[328, 74], [398, 25], [359, 101]], [[198, 177], [102, 127], [27, 121]], [[372, 177], [468, 127], [543, 121]], [[190, 178], [61, 111], [22, 174], [104, 251]], [[380, 178], [510, 111], [549, 174], [466, 252]], [[239, 224], [255, 258], [285, 269], [316, 258], [332, 224]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett runt huvud, en liten kropp och två stora utsträckta vingar.' },
      { title: 'Lägg till innerlinjer', description: 'Rita fjäderspetsarna i vingarna, magen och de två små klorna.' },
      { title: 'Gör ansiktet', description: 'Lägg till två runda ögon och en tydlig trekantig näbb mitt emellan.' },
      { title: 'Färglägg', description: 'Färglägg vingarna och huvudet varmt bruna, med en ljus mage.' }
    ]
  },
  {
    id: 'uggla-bakom', title: 'Uggla bakifrån', level: 'Lite svårare',
    region: [145, 700, 350, 475],
    faceZones: [[60, 130, 31, 35], [25, 140, 32, 43]],
    shapes: {
      ellipses: [[149, 158, 100, 100, 5], [173, 307, 128, 143, 0], [88, 396, 33, 19, 0], [231, 396, 33, 19, 0]],
      lines: [[[104, 106], [79, 17], [145, 68]], [[175, 63], [242, 27], [256, 109]], [[145, 157], [105, 147], [74, 153]], [[103, 241], [48, 341], [80, 392]], [[214, 237], [285, 339], [252, 393]], [[120, 293], [152, 326], [184, 294], [215, 326]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita en rund rygg, huvudets tofsar och två vingar som ses bakifrån.' },
      { title: 'Lägg till innerlinjer', description: 'Lägg till vingarnas fjäderbågar, den böjda ryggen och små klor.' },
      { title: 'Gör ansiktet', description: 'Visa den lilla profil som tittar bakåt med ett öga och en näbb.' },
      { title: 'Färglägg', description: 'Färglägg ryggen och vingarna gyllenbruna och lämna den lilla ansiktssidan ljus.' }
    ]
  },
  {
    id: 'uggla-sover', title: 'Sovande uggla', level: 'Nybörjare',
    region: [760, 700, 380, 480],
    faceZones: [[80, 145, 56, 28], [225, 145, 56, 28], [150, 160, 42, 48]],
    shapes: {
      ellipses: [[190, 164, 119, 103, 0], [190, 306, 122, 151, 0], [100, 307, 52, 98, 5], [280, 307, 52, 98, -5], [136, 433, 35, 20, 0], [244, 433, 35, 20, 0]],
      lines: [[[119, 105], [85, 26], [153, 70]], [[227, 70], [295, 25], [261, 105]], [[102, 255], [77, 349], [111, 391]], [[278, 255], [303, 349], [269, 391]], [[143, 295], [162, 318], [190, 295], [218, 318], [237, 295]]]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett brett huvud med tofsar och en stor rund kropp som står stilla.' },
      { title: 'Lägg till innerlinjer', description: 'Rita de två vingarna, magens fjädrar och klorna längst ner.' },
      { title: 'Gör ansiktet', description: 'Rita två slutna ögon och en liten trekantig näbb mellan dem.' },
      { title: 'Färglägg', description: 'Färglägg ugglan varmt brun med ljus mage, ansikte och rosiga kinder.' }
    ]
  }
];
