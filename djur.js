/* Atlas-relative lesson data for the four-animal reference sheet. */
const animalLessons = [
  {
    id: 'hund', title: 'Sittande hund', level: 'Nybörjare',
    region: [121, 105, 434, 484],
    faceZones: [[254, 124, 25, 29], [152, 125, 26, 29], [180, 151, 72, 51]],
    shapes: {
      ellipses: [[216, 166, 116, 99, 0], [216, 321, 102, 128, 0], [159, 423, 39, 28, 0], [273, 423, 39, 28, 0]],
      lines: [
        [[113, 91], [72, 142], [64, 210], [95, 239]],
        [[319, 91], [359, 139], [368, 207], [337, 239]],
        [[315, 333], [372, 350], [390, 299]],
        [[216, 82], [216, 286]]
      ]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Följ det runda huvudet, de hängande öronen och svansen som sticker ut åt sidan.' },
      { title: 'Lägg till innerlinjer', description: 'Markera var öronen möter huvudet. Rita frambenen och de små tåstrecken.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, en oval nos och en glad liten mun.' },
      { title: 'Färglägg', description: 'Färglägg pälsen gyllenbrun och lämna bröst och nos ljusare.' }
    ]
  },
  {
    id: 'kanin', title: 'Sittande kanin', level: 'Nybörjare',
    region: [733, 57, 401, 529],
    faceZones: [[70, 228, 21, 25], [147, 241, 23, 26], [87, 258, 46, 32], [186, 271, 35, 11], [183, 287, 30, 19]],
    shapes: {
      ellipses: [[163, 267, 95, 82, -7], [260, 368, 112, 113, 8], [145, 103, 31, 91, -10], [252, 112, 39, 94, 35], [119, 439, 36, 25, 0], [194, 447, 39, 25, 0]],
      lines: [
        [[169, 190], [164, 270], [158, 356]],
        [[105, 384], [119, 444]],
        [[210, 370], [194, 448]],
        [[284, 303], [339, 365], [370, 410]],
        [[71, 267], [163, 267], [245, 267]]
      ]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett runt huvud, en sittande kropp och två långa öron.' },
      { title: 'Lägg till innerlinjer', description: 'Rita där huvudet möter kroppen. Lägg till bakbenets båge och de små tåstrecken.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, liten nos, mun och korta morrhår.' },
      { title: 'Färglägg', description: 'Färglägg kaninen varm beige med rosa inneröron och kinder.' }
    ]
  },
  {
    id: 'rav', title: 'Sittande räv', level: 'Lite svårare',
    region: [135, 657, 406, 543],
    faceZones: [[232, 173, 25, 28], [127, 174, 26, 29], [167, 210, 62, 39]],
    shapes: {
      ellipses: [[202, 191, 128, 95, 0], [199, 344, 111, 145, 0], [285, 420, 112, 83, 12], [137, 438, 37, 31, 0], [223, 438, 37, 31, 0]],
      lines: [
        [[98, 119], [68, 28], [151, 88]],
        [[255, 88], [339, 28], [320, 126]],
        [[155, 268], [137, 444]],
        [[237, 268], [223, 444]],
        [[218, 384], [304, 350], [375, 395], [327, 480]]
      ]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita huvudet som en mjuk triangel, en sittande kropp och två spetsiga öron.' },
      { title: 'Lägg till innerlinjer', description: 'Rita linjerna för frambenen, tassarna och den stora svansen framför kroppen.' },
      { title: 'Gör ansiktet', description: 'Lägg till två ögon, mörk nos och en liten mun mitt på nospartiet.' },
      { title: 'Färglägg', description: 'Färglägg räven orange och gör kinder, bröst och svansspets krämvita.' }
    ]
  },
  {
    id: 'uggla', title: 'Uggla framifrån', level: 'Nybörjare',
    region: [721, 701, 424, 477],
    faceZones: [[145, 138, 29, 33], [252, 138, 29, 33], [194, 159, 38, 47]],
    shapes: {
      ellipses: [[212, 153, 145, 108, 0], [212, 304, 151, 143, 0], [160, 183, 66, 59, 0], [265, 183, 66, 59, 0], [212, 423, 35, 21, 0]],
      lines: [
        [[90, 118], [72, 45], [150, 78]],
        [[275, 78], [353, 45], [335, 118]],
        [[95, 264], [85, 353], [125, 393]],
        [[329, 264], [339, 353], [299, 393]],
        [[144, 302], [170, 320], [194, 301], [218, 320], [244, 301], [270, 320]]
      ]
    },
    steps: [
      { title: 'Rita ytterformen', description: 'Rita ett brett huvud med örontofsar och en stor äggformad kropp.' },
      { title: 'Lägg till innerlinjer', description: 'Rita de böjda linjerna mellan vingarna och magen. Markera klorna längst ner.' },
      { title: 'Gör ansiktet', description: 'Lägg till två runda ögon och en liten trekantig näbb mellan dem.' },
      { title: 'Färglägg', description: 'Färglägg ugglan varmbrun med ljus mage, ljusa fält runt ögonen och rosa kinder.' }
    ]
  }
];
