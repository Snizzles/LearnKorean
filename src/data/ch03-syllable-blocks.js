export default {
  id: 'ch03',
  sections: [
    {
      id: 'ch03-s01',
      type: 'lesson',
      title: 'How Syllable Blocks Work',
      content: [
        {
          type: 'prose',
          text: 'Korean letters don\'t sit in a line like English letters. They cluster into square-shaped syllable blocks. Each block has exactly one vowel, one leading consonant (or silent ㅇ), and optionally a final consonant called batchim (받침).',
        },
        {
          type: 'table',
          headers: ['Structure', 'Example', 'Reading'],
          rows: [
            ['Consonant + Vertical Vowel', '가 = ㄱ + ㅏ', 'ga'],
            ['Consonant + Horizontal Vowel', '고 = ㄱ + ㅗ', 'go'],
            ['Vowel only (silent ㅇ + vowel)', '아 = ㅇ + ㅏ', 'a'],
            ['Consonant + Vowel + Batchim', '강 = ㄱ + ㅏ + ㅇ', 'gang'],
          ],
        },
        {
          type: 'prose',
          text: 'The layout rule: if the vowel is vertical (like ㅏ ㅓ ㅣ), the consonant goes on the LEFT. If the vowel is horizontal (like ㅗ ㅜ ㅡ), the consonant goes on TOP.',
        },
      ],
    },
    {
      id: 'ch03-s02',
      type: 'lesson',
      title: 'Building Your First Syllables',
      content: [
        {
          type: 'prose',
          text: 'Let\'s combine what you know from Chapters 1 and 2. Trace the pattern: consonant + vowel → syllable block.',
        },
        {
          type: 'table',
          headers: ['Block', 'Consonant', 'Vowel', 'Sound'],
          rows: [
            ['가', 'ㄱ (g)', 'ㅏ (a)', 'ga'],
            ['나', 'ㄴ (n)', 'ㅏ (a)', 'na'],
            ['다', 'ㄷ (d)', 'ㅏ (a)', 'da'],
            ['라', 'ㄹ (r)', 'ㅏ (a)', 'ra'],
            ['마', 'ㅁ (m)', 'ㅏ (a)', 'ma'],
            ['바', 'ㅂ (b)', 'ㅏ (a)', 'ba'],
            ['사', 'ㅅ (s)', 'ㅏ (a)', 'sa'],
            ['아', 'ㅇ (silent)', 'ㅏ (a)', 'a'],
          ],
        },
        {
          type: 'prose',
          text: 'You just read 가나다라마바사아 — the start of the Korean alphabet order! This is like the ABC song for Korean.',
        },
        {
          type: 'example',
          korean: '가나다라마바사아자차카타파하',
          romanization: 'ga-na-da-ra-ma-ba-sa-a-ja-cha-ka-ta-pa-ha',
          english: 'The Korean alphabet in order (like "ABCs")',
        },
      ],
    },
    {
      id: 'ch03-s03',
      type: 'quiz',
      label: 'Quick Check — Building Blocks',
      quizItems: [
        {
          id: 'q-ch03-s03-01',
          type: 'multiple-choice',
          prompt: 'In a syllable block, the vowel ㅗ (horizontal) means the consonant goes:',
          options: ['On the left', 'On top', 'On the right', 'Below'],
          answer: 'On top',
          explanation: 'Horizontal vowels (ㅗ ㅜ ㅡ) sit below — so the consonant goes on top.',
        },
        {
          id: 'q-ch03-s03-02',
          type: 'multiple-choice',
          prompt: 'How do you write "ga" in Korean?',
          options: ['기', '가', '고', '겨'],
          answer: '가',
          explanation: '가 = ㄱ (g) + ㅏ (a). Consonant on left, vertical vowel on right.',
        },
        {
          id: 'q-ch03-s03-03',
          type: 'multiple-choice',
          prompt: 'What is the romanization of 나?',
          options: ['na', 'ma', 'ra', 'da'],
          answer: 'na',
          explanation: '나 = ㄴ (n) + ㅏ (a) = na.',
        },
      ],
    },
    {
      id: 'ch03-s04',
      type: 'lesson',
      title: 'Batchim — Final Consonants',
      content: [
        {
          type: 'prose',
          text: 'Batchim (받침) means "support" — a consonant that sits beneath the vowel in a syllable block. It\'s the third piece of a full syllable.',
        },
        {
          type: 'table',
          headers: ['Block', 'Structure', 'Sound'],
          rows: [
            ['강', 'ㄱ + ㅏ + ㅇ', 'gang (like the gang of criminals)'],
            ['산', 'ㅅ + ㅏ + ㄴ', 'san (mountain)'],
            ['밥', 'ㅂ + ㅏ + ㅂ', 'bap (rice/meal)'],
            ['물', 'ㅁ + ㅜ + ㄹ', 'mul (water)'],
            ['한', 'ㅎ + ㅏ + ㄴ', 'han (Korean, as in 한국)'],
          ],
        },
        {
          type: 'prose',
          text: 'There are 7 batchim sound categories — many consonants reduce to the same sound at the end of a syllable. The most important ones to recognize: ㄱ (k), ㄴ (n), ㄹ (l), ㅁ (m), ㅂ (p), ㅅ (t), ㅇ (ng).',
        },
        {
          type: 'prose',
          text: 'Linking rule: when a batchim is followed by a syllable starting with silent ㅇ, the batchim sound slides over to the next syllable. 한국어 = han-gu-geo (not han-guk-eo). This is called liaison.',
        },
        {
          type: 'example',
          korean: '한국어',
          romanization: 'han-gu-geo',
          english: 'Korean language — the batchim ㄱ slides into the next syllable',
        },
      ],
    },
    {
      id: 'ch03-end',
      type: 'quiz',
      label: 'Chapter 3 Quiz — Syllable Blocks',
      isChapterEnd: true,
      quizItems: [
        {
          id: 'q-ch03-end-01',
          type: 'multiple-choice',
          prompt: 'Every Korean syllable block MUST contain:',
          options: [
            'Two consonants and a vowel',
            'At least one vowel',
            'A batchim consonant',
            'The letter ㅇ',
          ],
          answer: 'At least one vowel',
          explanation: 'Every syllable must have exactly one vowel. Consonants are optional (silent ㅇ fills the slot if there\'s no initial consonant). Batchim is optional.',
        },
        {
          id: 'q-ch03-end-02',
          type: 'multiple-choice',
          prompt: 'The Korean word for "rice/meal" is 밥. What is its romanization?',
          options: ['bap', 'bab', 'pap', 'map'],
          answer: 'bap',
          explanation: '밥 = ㅂ(b) + ㅏ(a) + ㅂ(p) = bap. ㅂ at the end sounds like p.',
        },
        {
          id: 'q-ch03-end-03',
          type: 'multiple-choice',
          prompt: 'What does 받침 (batchim) mean?',
          options: ['First consonant', 'The vowel', 'Final consonant in a syllable', 'A tense consonant'],
          answer: 'Final consonant in a syllable',
          explanation: 'Batchim = "support" — the consonant below the vowel, closing the syllable.',
        },
        {
          id: 'q-ch03-end-04',
          type: 'multiple-choice',
          prompt: 'In 강 (gang), what is the batchim?',
          options: ['ㄱ', 'ㅏ', 'ㅇ', 'ㄴ'],
          answer: 'ㅇ',
          explanation: '강 = ㄱ(g) + ㅏ(a) + ㅇ(ng). The ㅇ at the end makes the "ng" sound in "gang".',
        },
        {
          id: 'q-ch03-end-05',
          type: 'multiple-choice',
          prompt: 'When a batchim is followed by silent ㅇ (like in 한국어), what happens?',
          options: [
            'The batchim is silent',
            'The batchim sound slides into the next syllable',
            'The batchim doubles',
            'Nothing changes',
          ],
          answer: 'The batchim sound slides into the next syllable',
          explanation: 'Liaison: batchim + ㅇ = the batchim moves forward. 한국어 = han-gu-geo, not han-guk-eo.',
        },
      ],
    },
  ],
}
