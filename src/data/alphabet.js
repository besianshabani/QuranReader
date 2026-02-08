// Arabic Alphabet Data
// Each letter includes: name, transliteration, all 4 forms, and audio path

export const arabicAlphabet = [
  {
    id: 1,
    name: 'Alif',
    arabic: 'أَلِف',
    isolated: 'ا',
    initial: 'ا',
    medial: 'ـا',
    final: 'ـا',
    audio: '/assets/audio/alif.mp3',
    description: 'The first letter. Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 2,
    name: 'Ba',
    arabic: 'بَاء',
    isolated: 'ب',
    initial: 'بـ',
    medial: 'ـبـ',
    final: 'ـب',
    audio: '/assets/audio/ba.mp3',
    description: 'Pronounced like English "b".',
    connectorType: 'connector'
  },
  {
    id: 3,
    name: 'Ta',
    arabic: 'تَاء',
    isolated: 'ت',
    initial: 'تـ',
    medial: 'ـتـ',
    final: 'ـت',
    audio: '/assets/audio/ta.mp3',
    description: 'Pronounced like English "t".',
    connectorType: 'connector'
  },
  {
    id: 4,
    name: 'Tha',
    arabic: 'ثَاء',
    isolated: 'ث',
    initial: 'ثـ',
    medial: 'ـثـ',
    final: 'ـث',
    audio: '/assets/audio/tha.mp3',
    description: 'Pronounced like "th" in "think".',
    connectorType: 'connector'
  },
  {
    id: 5,
    name: 'Jeem',
    arabic: 'جِيم',
    isolated: 'ج',
    initial: 'جـ',
    medial: 'ـجـ',
    final: 'ـج',
    audio: '/assets/audio/jeem.mp3',
    description: 'Pronounced like English "j".',
    connectorType: 'connector'
  },
  {
    id: 6,
    name: 'Ha',
    arabic: 'حَاء',
    isolated: 'ح',
    initial: 'حـ',
    medial: 'ـحـ',
    final: 'ـح',
    audio: '/assets/audio/ha.mp3',
    description: 'A breathy "h" from the throat.',
    connectorType: 'connector'
  },
  {
    id: 7,
    name: 'Kha',
    arabic: 'خَاء',
    isolated: 'خ',
    initial: 'خـ',
    medial: 'ـخـ',
    final: 'ـخ',
    audio: '/assets/audio/kha.mp3',
    description: 'Like the "ch" in Scottish "loch".',
    connectorType: 'connector'
  },
  {
    id: 8,
    name: 'Dal',
    arabic: 'دَال',
    isolated: 'د',
    initial: 'د',
    medial: 'ـد',
    final: 'ـد',
    audio: '/assets/audio/dal.mp3',
    description: 'Pronounced like English "d". Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 9,
    name: 'Dhal',
    arabic: 'ذَال',
    isolated: 'ذ',
    initial: 'ذ',
    medial: 'ـذ',
    final: 'ـذ',
    audio: '/assets/audio/dhal.mp3',
    description: 'Pronounced like "th" in "this". Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 10,
    name: 'Ra',
    arabic: 'رَاء',
    isolated: 'ر',
    initial: 'ر',
    medial: 'ـر',
    final: 'ـر',
    audio: '/assets/audio/ra.mp3',
    description: 'A rolled "r". Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 11,
    name: 'Zay',
    arabic: 'زَاي',
    isolated: 'ز',
    initial: 'ز',
    medial: 'ـز',
    final: 'ـز',
    audio: '/assets/audio/zay.mp3',
    description: 'Pronounced like English "z". Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 12,
    name: 'Seen',
    arabic: 'سِين',
    isolated: 'س',
    initial: 'سـ',
    medial: 'ـسـ',
    final: 'ـس',
    audio: '/assets/audio/seen.mp3',
    description: 'Pronounced like English "s".',
    connectorType: 'connector'
  },
  {
    id: 13,
    name: 'Sheen',
    arabic: 'شِين',
    isolated: 'ش',
    initial: 'شـ',
    medial: 'ـشـ',
    final: 'ـش',
    audio: '/assets/audio/sheen.mp3',
    description: 'Pronounced like English "sh".',
    connectorType: 'connector'
  },
  {
    id: 14,
    name: 'Sad',
    arabic: 'صَاد',
    isolated: 'ص',
    initial: 'صـ',
    medial: 'ـصـ',
    final: 'ـص',
    audio: '/assets/audio/sad.mp3',
    description: 'An emphatic "s" sound.',
    connectorType: 'connector'
  },
  {
    id: 15,
    name: 'Dad',
    arabic: 'ضَاد',
    isolated: 'ض',
    initial: 'ضـ',
    medial: 'ـضـ',
    final: 'ـض',
    audio: '/assets/audio/dad.mp3',
    description: 'An emphatic "d" sound. Unique to Arabic.',
    connectorType: 'connector'
  },
  {
    id: 16,
    name: 'Tah',
    arabic: 'طَاء',
    isolated: 'ط',
    initial: 'طـ',
    medial: 'ـطـ',
    final: 'ـط',
    audio: '/assets/audio/tah.mp3',
    description: 'An emphatic "t" sound.',
    connectorType: 'connector'
  },
  {
    id: 17,
    name: 'Dhah',
    arabic: 'ظَاء',
    isolated: 'ظ',
    initial: 'ظـ',
    medial: 'ـظـ',
    final: 'ـظ',
    audio: '/assets/audio/dhah.mp3',
    description: 'An emphatic "th" sound (like in "this").',
    connectorType: 'connector'
  },
  {
    id: 18,
    name: 'Ain',
    arabic: 'عَين',
    isolated: 'ع',
    initial: 'عـ',
    medial: 'ـعـ',
    final: 'ـع',
    audio: '/assets/audio/ain.mp3',
    description: 'A deep guttural sound from the throat.',
    connectorType: 'connector'
  },
  {
    id: 19,
    name: 'Ghain',
    arabic: 'غَين',
    isolated: 'غ',
    initial: 'غـ',
    medial: 'ـغـ',
    final: 'ـغ',
    audio: '/assets/audio/ghain.mp3',
    description: 'Similar to French "r" or gargling sound.',
    connectorType: 'connector'
  },
  {
    id: 20,
    name: 'Fa',
    arabic: 'فَاء',
    isolated: 'ف',
    initial: 'فـ',
    medial: 'ـفـ',
    final: 'ـف',
    audio: '/assets/audio/fa.mp3',
    description: 'Pronounced like English "f".',
    connectorType: 'connector'
  },
  {
    id: 21,
    name: 'Qaf',
    arabic: 'قَاف',
    isolated: 'ق',
    initial: 'قـ',
    medial: 'ـقـ',
    final: 'ـق',
    audio: '/assets/audio/qaf.mp3',
    description: 'A deep "k" sound from the back of the throat.',
    connectorType: 'connector'
  },
  {
    id: 22,
    name: 'Kaf',
    arabic: 'كَاف',
    isolated: 'ك',
    initial: 'كـ',
    medial: 'ـكـ',
    final: 'ـك',
    audio: '/assets/audio/kaf.mp3',
    description: 'Pronounced like English "k".',
    connectorType: 'connector'
  },
  {
    id: 23,
    name: 'Lam',
    arabic: 'لَام',
    isolated: 'ل',
    initial: 'لـ',
    medial: 'ـلـ',
    final: 'ـل',
    audio: '/assets/audio/lam.mp3',
    description: 'Pronounced like English "l".',
    connectorType: 'connector'
  },
  {
    id: 24,
    name: 'Meem',
    arabic: 'مِيم',
    isolated: 'م',
    initial: 'مـ',
    medial: 'ـمـ',
    final: 'ـم',
    audio: '/assets/audio/meem.mp3',
    description: 'Pronounced like English "m".',
    connectorType: 'connector'
  },
  {
    id: 25,
    name: 'Noon',
    arabic: 'نُون',
    isolated: 'ن',
    initial: 'نـ',
    medial: 'ـنـ',
    final: 'ـن',
    audio: '/assets/audio/noon.mp3',
    description: 'Pronounced like English "n".',
    connectorType: 'connector'
  },
  {
    id: 26,
    name: 'Ha',
    arabic: 'هَاء',
    isolated: 'ه',
    initial: 'هـ',
    medial: 'ـهـ',
    final: 'ـه',
    audio: '/assets/audio/ha2.mp3',
    description: 'Pronounced like English "h".',
    connectorType: 'connector'
  },
  {
    id: 27,
    name: 'Waw',
    arabic: 'وَاو',
    isolated: 'و',
    initial: 'و',
    medial: 'ـو',
    final: 'ـو',
    audio: '/assets/audio/waw.mp3',
    description: 'Pronounced like English "w" or long "oo". Does not connect to the following letter.',
    connectorType: 'non-connector'
  },
  {
    id: 28,
    name: 'Ya',
    arabic: 'يَاء',
    isolated: 'ي',
    initial: 'يـ',
    medial: 'ـيـ',
    final: 'ـي',
    audio: '/assets/audio/ya.mp3',
    description: 'Pronounced like English "y" or long "ee".',
    connectorType: 'connector'
  }
];

// Harakat (Vowel Marks)
export const harakat = [
  {
    id: 'fatha',
    name: 'Fatha',
    arabic: 'فَتْحَة',
    symbol: 'ـَ',
    sound: 'a',
    description: 'Short "a" sound, like in "cat". Placed above the letter.',
    audio: '/assets/audio/fatha.mp3'
  },
  {
    id: 'kasra',
    name: 'Kasra',
    arabic: 'كَسْرَة',
    symbol: 'ـِ',
    sound: 'i',
    description: 'Short "i" sound, like in "sit". Placed below the letter.',
    audio: '/assets/audio/kasra.mp3'
  },
  {
    id: 'damma',
    name: 'Damma',
    arabic: 'ضَمَّة',
    symbol: 'ـُ',
    sound: 'u',
    description: 'Short "u" sound, like in "put". Placed above the letter.',
    audio: '/assets/audio/damma.mp3'
  },
  {
    id: 'sukun',
    name: 'Sukun',
    arabic: 'سُكُون',
    symbol: 'ـْ',
    sound: '',
    description: 'No vowel sound - the letter is "silent" or stops. Placed above the letter.',
    audio: '/assets/audio/sukun.mp3'
  },
  {
    id: 'shadda',
    name: 'Shadda',
    arabic: 'شَدَّة',
    symbol: 'ـّ',
    sound: '',
    description: 'Doubles/emphasizes the consonant. Placed above the letter.',
    audio: '/assets/audio/shadda.mp3'
  },
  {
    id: 'tanween-fath',
    name: 'Tanween Fath',
    arabic: 'تَنْوِين فَتْح',
    symbol: 'ـً',
    sound: 'an',
    description: 'Produces "an" sound at the end of a word.',
    audio: '/assets/audio/tanween-fath.mp3'
  },
  {
    id: 'tanween-kasr',
    name: 'Tanween Kasr',
    arabic: 'تَنْوِين كَسْر',
    symbol: 'ـٍ',
    sound: 'in',
    description: 'Produces "in" sound at the end of a word.',
    audio: '/assets/audio/tanween-kasr.mp3'
  },
  {
    id: 'tanween-damm',
    name: 'Tanween Damm',
    arabic: 'تَنْوِين ضَمّ',
    symbol: 'ـٌ',
    sound: 'un',
    description: 'Produces "un" sound at the end of a word.',
    audio: '/assets/audio/tanween-damm.mp3'
  }
];

// Example combinations of letters with harakat for practice
export const letterWithHarakat = [
  { letter: 'ب', haraka: 'fatha', combined: 'بَ', sound: 'ba' },
  { letter: 'ب', haraka: 'kasra', combined: 'بِ', sound: 'bi' },
  { letter: 'ب', haraka: 'damma', combined: 'بُ', sound: 'bu' },
  { letter: 'ت', haraka: 'fatha', combined: 'تَ', sound: 'ta' },
  { letter: 'ت', haraka: 'kasra', combined: 'تِ', sound: 'ti' },
  { letter: 'ت', haraka: 'damma', combined: 'تُ', sound: 'tu' },
  // Add more combinations as needed
];

export default arabicAlphabet;
