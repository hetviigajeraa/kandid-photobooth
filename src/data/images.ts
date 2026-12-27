/**
 * PLACEHOLDER PHOTOGRAPHY (Unsplash).
 * None of these show real Kandid events. Replace with your own photos:
 * put files in public/photos/ and change a value to e.g. '/photos/wedding.webp'.
 */
export const photos = {
  weddingConfetti: { id: '1583939003579-730e3918a45a', alt: 'Newlyweds kissing as friends throw confetti' },
  weddingWalk: { id: '1606216794074-735e91aa2c92', alt: 'A couple laughing as they walk together on their wedding day' },
  weddingHands: { id: '1465495976277-4387d4b0b4c6', alt: 'A couple’s hands with wedding rings and a bouquet' },
  weddingChairs: { id: '1522673607200-164d1b6ce486', alt: 'Two flower-dressed chairs on a lawn' },
  weddingAisle: { id: '1469371670807-013ccf25f16a', alt: 'A flower-lined ceremony aisle' },
  tableFlowers: { id: '1511795409834-ef04bbd61622', alt: 'A long dinner table dressed with flowers and glassware' },
  balloons: { id: '1530103862676-de8c9debad1d', alt: 'Colourful balloons with ribbons' },
  cake: { id: '1558636508-e0db3814bd1d', alt: 'A sprinkle-covered birthday cake with one slice cut' },
  partyPineapples: { id: '1513151233558-d860c5398176', alt: 'Bright confetti drifting through the air' },
  fruitParty: { id: '1496843916299-590492c751f4', alt: 'Pineapples wearing party hats and sunglasses' },
  toast: { id: '1527529482837-4698179dc6ce', alt: 'Friends raising a toast under string lights' },
  gardenParty: { id: '1523301343968-6a6ebf63c672', alt: 'A poolside garden party at golden hour' },
  festivalCrowd: { id: '1533174072545-7a4b6ad7a6c3', alt: 'A festival crowd under a shower of confetti' },
  stageLights: { id: '1501281668745-f7f57925c3b4', alt: 'Hands holding a phone up to a glowing stage' },
  confettiNight: { id: '1492684223066-81342ee5ff30', alt: 'Confetti falling over a crowd at night' },
  friendsView: { id: '1529156069898-49953e39b3ac', alt: 'A row of friends with arms around each other' },
  friendsSunset: { id: '1511632765486-a01980e01a18', alt: 'Friends embracing at sunset' },
  friendsTable: { id: '1543269865-cbf427effbad', alt: 'Friends chatting and smiling around a table' },
  gathering: { id: '1517457373958-b7bdd4587205', alt: 'A busy evening gathering under warm lights' },
  corporateHall: { id: '1511578314322-379afb476865', alt: 'A conference hall set with round tables' },
  corporateGroup: { id: '1515187029135-18ee286d815b', alt: 'Colleagues gathered in a creative space' },
  conference: { id: '1540575467063-178a50c2df87', alt: 'An audience at a corporate presentation' },
  expo: { id: '1531058020387-3be344556be6', alt: 'Guests filling a bright event venue' },
  brandMic: { id: '1475721027785-f74eccf877e2', alt: 'A microphone in front of an event audience' },
  cameraFlatlay: { id: '1452587925148-ce544e77e70d', alt: 'A vintage camera beside instant prints on a map' },
  instantCamera: { id: '1526170375885-4d8ecf77b99f', alt: 'A white instant camera on a pale backdrop' },
  lenses: { id: '1516035069371-29a1b244cc32', alt: 'A camera and lenses laid out on a dark surface' },
  photographer: { id: '1542038784456-1ea8e935640e', alt: 'A photographer tossing a camera in an autumn wood' },
  faceLaugh: { id: '1494790108377-be9c29b29330', alt: 'A person laughing in a red top' },
  faceSmile: { id: '1500648767791-00dcc994a43e', alt: 'A person smiling softly at the camera' },
  faceDenim: { id: '1517841905240-472988babdf9', alt: 'A person in a hoodie glancing aside' },
  facePink: { id: '1524504388940-b1c1722653e1', alt: 'A portrait of a person with long hair' },
  faceHat: { id: '1539571696357-5a69c17a67c6', alt: 'A smiling person in a wide-brim hat' },
  faceStudio: { id: '1534528741775-53994a69daeb', alt: 'A studio portrait in violet light' },
  faceBeanie: { id: '1521119989659-a83eee488004', alt: 'A person in a beanie with folded arms' },
  faceBlush: { id: '1488426862026-3ee34a7d66df', alt: 'A portrait against a blush wall' },
} as const

export type PhotoKey = keyof typeof photos

export function src(key: PhotoKey, w = 800, ratio?: number): string {
  const id: string = photos[key].id
  if (id.startsWith('/') || id.startsWith('data:')) return id
  const crop = ratio ? `&h=${Math.round(w / ratio)}&fit=crop&crop=faces,center` : ''
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format${crop}`
}

export const stripSets: PhotoKey[][] = [
  ['faceLaugh', 'faceHat', 'friendsTable', 'faceSmile'],
  ['facePink', 'faceBeanie', 'faceBlush', 'faceDenim'],
  ['weddingConfetti', 'weddingHands', 'weddingWalk', 'weddingChairs'],
  ['balloons', 'cake', 'toast', 'fruitParty'],
]
