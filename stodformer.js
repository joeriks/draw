/* Source-pixel construction guides for the crops in kattposer.png.
   Ellipses: [centreX, centreY, radiusX, radiusY, rotationDegrees]. */
const constructionShapes = {
  sittande: {
    ellipses: [
      [160, 126, 100, 94, 0],  // head
      [160, 273, 122, 112, 0], // chest and seated body
      [112, 350, 32, 35, 0],   // left paw mass
      [208, 350, 32, 35, 0]    // right paw mass
    ],
    lines: [
      [[160, 34], [160, 210], [160, 359]], // face and body centre
      [[223, 215], [285, 248], [292, 323], [255, 359]], // tail direction
      [[108, 319], [102, 370]],
      [[212, 319], [218, 370]]
    ]
  },
  liggande: {
    ellipses: [
      [133, 129, 96, 82, -7],  // lowered head
      [301, 160, 140, 70, 3],  // long resting body
      [105, 218, 43, 22, 0],   // front paws
      [181, 220, 49, 22, 0]
    ],
    lines: [
      [[70, 72], [135, 128], [195, 183]], // face cross, tilted with head
      [[81, 130], [183, 130]],
      [[336, 198], [395, 217], [429, 202]], // tucked rear/tail direction
      [[50, 196], [95, 215], [147, 220]]
    ]
  },
  stracker: {
    ellipses: [
      [153, 221, 84, 70, -15], // lowered head
      [301, 242, 124, 91, 10], // raised hindquarters/body
      [84, 351, 63, 18, -12],  // long front paw mass
      [346, 354, 35, 42, 0]
    ],
    lines: [
      [[95, 268], [28, 366], [104, 374]], // near front leg
      [[169, 276], [142, 356], [210, 360]], // far front leg
      [[360, 223], [415, 164], [417, 70], [363, 32]], // lifted tail
      [[100, 223], [204, 223]]
    ]
  },
  gaende: {
    ellipses: [
      [99, 162, 70, 63, -8],   // forward-facing head
      [265, 220, 145, 74, 4],  // walking body
      [111, 346, 31, 18, -18], // lifted front paw
      [287, 324, 34, 48, -6],
      [389, 325, 32, 45, -8]
    ],
    lines: [
      [[47, 163], [99, 162], [148, 172]], // face direction
      [[174, 246], [151, 280], [132, 320], [111, 346]], // lifted front leg: shoulder, elbow, paw
      [[231, 254], [249, 335], [215, 354]], // grounded front leg
      [[358, 270], [397, 359], [431, 363]], // rear step
      [[329, 174], [404, 125], [416, 57], [353, 28]] // curled tail
    ]
  },
  boll: {
    ellipses: [
      [293, 163, 132, 108, 4], // curled body
      [158, 193, 94, 78, -8],  // head resting in front
      [133, 263, 43, 25, 0],
      [204, 267, 43, 24, 0]
    ],
    lines: [
      [[81, 187], [158, 194], [229, 202]], // face direction
      [[208, 252], [286, 283], [377, 267]], // tail wrapped across front
      [[176, 113], [184, 191]], // gentle head cross
      [[104, 193], [216, 193]]
    ]
  }
};
