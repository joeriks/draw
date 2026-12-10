/* One sweeping action line per atlas-relative lesson crop. */
const gestureGuides = {
  sittande: { points: [[160, 45], [160, 128], [160, 265], [160, 360]], description: 'Dra en mjuk lodrät linje genom huvudet och den runda kroppen. Bygg sedan två enkla ovaler.' },
  liggande: { points: [[68, 105], [135, 130], [265, 155], [408, 188]], description: 'Svep en låg båge från ansiktet längs den vilande ryggen. Lägg huvud och kropp som två ovaler.' },
  stracker: { points: [[118, 269], [188, 245], [275, 189], [347, 191], [382, 327]], description: 'Börja lågt vid huvudet och dra en båge upp över ryggen. Lägg en oval för huvudet och en större för kroppen.' },
  gaende: { points: [[70, 160], [170, 190], [280, 220], [395, 250]], description: 'Dra en framåtlutad båge genom huvudet och ryggen. Sätt två enkla ovaler runt linjen.' },
  boll: { points: [[90, 190], [165, 177], [270, 180], [355, 238]], description: 'Dra en rund båge som visar den hoprullade riktningen. Bygg huvud och kropp av två cirklar.' },

  hund: { points: [[216, 92], [216, 175], [216, 320], [216, 430]], description: 'Dra en stadig mittlinje genom hundens huvud och sittande kropp. Lägg två runda former runt den.' },
  kanin: { points: [[145, 100], [160, 255], [248, 370], [355, 420]], description: 'Dra en mjuk S-båge från huvudet genom den sittande kroppen. Bygg med två enkla ovaler.' },
  rav: { points: [[202, 135], [202, 220], [205, 337], [275, 430]], description: 'Dra en mjuk lodrät båge från rävens nos ner genom kroppen. Lägg till huvud och kropp som ovaler.' },
  uggla: { points: [[212, 78], [212, 153], [212, 302], [212, 424]], description: 'Dra en rak mittlinje från tofsarna ner till fötterna. Bygg först huvud och kropp som stora ovaler.' },

  'hund-liggande': { points: [[95, 143], [180, 154], [300, 175], [445, 170]], description: 'Svep en låg linje från huvudet längs den vilande ryggen. Lägg huvud och kropp som två mjuka ovaler.' },
  'hund-gaende': { points: [[80, 147], [170, 184], [300, 217], [420, 246]], description: 'Dra en framåtlutad rörelselinje genom hundens rygg. Bygg huvud och lång kropp ovanpå den.' },
  'hund-bugar': { points: [[150, 268], [225, 248], [320, 225], [365, 130]], description: 'Dra en uppåtgående båge från huvudet till den höga bakdelen. Lägg in två runda kroppsmassor.' },
  'hund-sover': { points: [[125, 180], [210, 175], [300, 202], [362, 260]], description: 'Dra en rund båge genom den hoprullade sovställningen. Bygg med två överlappande ovaler.' },

  'kanin-uppratt': { points: [[145, 84], [145, 245], [145, 380], [145, 485]], description: 'Dra en stadig mittlinje från öronen ner till tassarna. Lägg huvud och kropp som två ovaler.' },
  'kanin-hoppar': { points: [[80, 188], [160, 200], [270, 226], [390, 275]], description: 'Dra en flygande båge från nos till bakben. Bygg huvud och lång kropp längs linjen.' },
  'kanin-liggande': { points: [[90, 230], [180, 250], [300, 280], [420, 280]], description: 'Dra en låg, avslappnad linje från huvudet längs kroppen. Lägg två enkla ovaler runt den.' },
  'kanin-sover': { points: [[85, 204], [150, 198], [248, 190], [330, 220]], description: 'Dra en rundad linje som följer den hoprullade kaninen. Bygg huvud och kropp av mjuka ovaler.' },

  'rav-gaende': { points: [[65, 166], [160, 190], [275, 225], [440, 205]], description: 'Dra en lång, låg båge genom rävens huvud, rygg och svans. Lägg huvud och kropp som två ovaler.' },
  'rav-hoppar': { points: [[62, 154], [160, 180], [275, 202], [455, 165]], description: 'Dra en flygande båge från nosen genom kroppen till svansen. Bygg två långa ovaler längs den.' },
  'rav-ligger': { points: [[60, 166], [155, 195], [270, 245], [430, 281]], description: 'Dra en låg båge från huvudet längs den vilande kroppen. Lägg enkla ovaler för huvud och rygg.' },
  'rav-sover': { points: [[120, 175], [205, 190], [285, 210], [340, 260]], description: 'Dra en rund båge genom den sovande rävens kropp och svans. Bygg med två överlappande ovaler.' },

  'uggla-sidan': { points: [[145, 75], [148, 165], [168, 300], [170, 395]], description: 'Dra en mjuk lodrät båge genom huvud och stående kropp. Lägg två äggformade ovaler runt den.' },
  'uggla-flyger': { points: [[52, 121], [132, 144], [230, 197], [285, 202], [340, 197], [437, 144], [518, 121]], description: 'Dra en båge som går ner mot kroppen och upp mot båda vingspetsarna. Lägg ovaler för huvud och kropp.' },
  'uggla-bakom': { points: [[148, 72], [150, 160], [173, 305], [173, 398]], description: 'Dra en stadig mittlinje längs ryggens riktning. Bygg huvud och kropp av två stora ovaler.' },
  'uggla-sover': { points: [[190, 75], [190, 165], [190, 305], [190, 432]], description: 'Dra en lugn mittlinje genom den sovande ugglan. Bygg huvud och kropp som runda ovaler.' }
};
