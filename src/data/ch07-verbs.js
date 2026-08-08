export default {
  id: 'ch07',
  sections: [
    {
      id: 'ch07-s01',
      type: 'lesson',
      title: 'How Korean Verbs Work',
      content: [
        {
          type: 'prose',
          text: 'In dictionaries, Korean verbs end in 다 (da). To use a verb in a sentence, you remove 다 and add an ending. The most important ending for everyday speech is the polite present tense: -아요 or -어요.',
        },
        {
          type: 'table',
          headers: ['Step', 'Example', 'Result'],
          rows: [
            ['1. Find the verb stem', '먹다 (to eat) → remove 다 → 먹', '먹 (eat stem)'],
            ['2. Check the last vowel', '먹 — the vowel is ㅓ (dark vowel)', '→ use 어요'],
            ['3. Add the ending', '먹 + 어요', '먹어요 (eat / am eating)'],
          ],
        },
        {
          type: 'prose',
          text: 'The 아/어 choice follows vowel harmony: bright vowels (ㅏ ㅗ) → 아요; dark vowels (everything else) → 어요. This is called "vowel harmony" and it runs through Korean grammar.',
        },
        {
          type: 'table',
          headers: ['Bright vowels (→ 아요)', 'Dark vowels (→ 어요)'],
          rows: [
            ['ㅏ (a) — 가다 → 가요', 'ㅓ (eo) — 먹다 → 먹어요'],
            ['ㅗ (o) — 오다 → 와요', 'ㅜ (u) — 주다 → 줘요'],
          ],
        },
      ],
    },
    {
      id: 'ch07-s02',
      type: 'lesson',
      title: 'Essential Verbs to Know',
      content: [
        {
          type: 'table',
          headers: ['Dictionary form', 'Meaning', 'Polite present', 'Memory hook'],
          rows: [
            ['가다', 'to go', '가요', 'GA — GO! Same starting sound.'],
            ['오다', 'to come', '와요', 'O-da → WA-yo (irregular: ㅗ+아 blends to 와)'],
            ['먹다', 'to eat', '먹어요', 'MEOK — munch! Eat!'],
            ['마시다', 'to drink', '마셔요', 'MA-shi → MA-shyo (이 stem → 여요)'],
            ['보다', 'to see/watch', '봐요', 'BO — BOO at a movie'],
            ['하다', 'to do', '해요', 'HA-da → HAE-yo (하다 verbs are irregular)'],
            ['있다', 'to exist / to have', '있어요', 'IS-da → IS-eoyo. "There IS something."'],
            ['없다', 'to not exist / to not have', '없어요', 'EOP-da → EOP-eoyo. "There isn\'t." The opposite of 있다.'],
            ['알다', 'to know', '알아요', 'AL-da → ARA-yo (ㄹ irregular: drop before certain endings)'],
            ['모르다', 'to not know', '몰라요', 'MO-reuda → MOLLA-yo. "No-know."'],
          ],
        },
        {
          type: 'example',
          korean: '저는 한국어를 공부해요.',
          romanization: 'jeo-neun han-gu-geo-reul gong-bu-hae-yo.',
          english: 'I study Korean. (공부하다 = to study → 공부해요)',
        },
      ],
    },
    {
      id: 'ch07-s03',
      type: 'quiz',
      label: 'Quick Check — Verb Conjugation',
      quizItems: [
        {
          id: 'q-ch07-s03-01',
          type: 'multiple-choice',
          prompt: 'The polite present tense of 먹다 (to eat) is:',
          options: ['먹아요', '먹어요', '먹해요', '먹이요'],
          answer: '먹어요',
          explanation: '먹 has the dark vowel ㅓ → add 어요. 먹어요 = (I/you/they) eat.',
        },
        {
          id: 'q-ch07-s03-02',
          type: 'multiple-choice',
          prompt: 'Which verbs use -아요 (not -어요)?',
          options: [
            'Verbs whose stem vowel is ㅏ or ㅗ',
            'Verbs whose stem vowel is ㅜ or ㅣ',
            'All verbs with 하다',
            'Verbs with two syllables',
          ],
          answer: 'Verbs whose stem vowel is ㅏ or ㅗ',
          explanation: 'Bright vowels (ㅏ ㅗ) → 아요. Dark vowels (everything else) → 어요. This is vowel harmony.',
        },
        {
          id: 'q-ch07-s03-03',
          type: 'fill-in-the-blank',
          prompt: 'Conjugate 가다 (to go) into polite present tense:',
          answer: '가요',
          hint: '가 has bright vowel ㅏ → add 아요, then contract: 가+아요 = 가요',
          explanation: '가다 → 가 + 아요 → 가아요 → 가요 (the two ㅏ sounds merge). So 가요 = go/am going.',
        },
      ],
    },
    {
      id: 'ch07-s04',
      type: 'lesson',
      title: 'Negation — How to Say "Don\'t" and "Isn\'t"',
      content: [
        {
          type: 'prose',
          text: 'Two ways to negate a verb in Korean. The short negation is more common in speech.',
        },
        {
          type: 'table',
          headers: ['Method', 'Pattern', 'Example'],
          rows: [
            ['Short negation (안)', '안 + verb', '안 먹어요 = don\'t eat / not eating'],
            ['Long negation (-지 않다)', 'verb stem + 지 않아요', '먹지 않아요 = don\'t eat (more emphatic)'],
            ['Cannot (못)', '못 + verb', '못 먹어요 = can\'t eat'],
          ],
        },
        {
          type: 'example',
          korean: '저는 커피를 안 마셔요.',
          romanization: 'jeo-neun keo-pi-reul an ma-shyeo-yo.',
          english: 'I don\'t drink coffee.',
        },
      ],
    },
    {
      id: 'ch07-end',
      type: 'quiz',
      label: 'Chapter 7 Quiz — Core Verbs',
      isChapterEnd: true,
      quizItems: [
        {
          id: 'q-ch07-end-01',
          type: 'multiple-choice',
          prompt: 'To conjugate a Korean verb into polite present tense, you first:',
          options: [
            'Add 요 to the full dictionary form',
            'Remove 다 to get the stem',
            'Add 합니다 to the noun',
            'Double the first consonant',
          ],
          answer: 'Remove 다 to get the stem',
          explanation: 'Step 1: remove 다. Step 2: check the stem vowel (bright/dark). Step 3: add 아요 or 어요.',
        },
        {
          id: 'q-ch07-end-02',
          type: 'fill-in-the-blank',
          prompt: 'Conjugate 보다 (to see) into polite present tense:',
          answer: '봐요',
          hint: 'ㅗ is a bright vowel → 아요. ㅗ + 아 blends into ㅘ.',
          explanation: '보 + 아요 → 보아요 → 봐요 (ㅗ+ㅏ blends to ㅘ). A common contraction.',
        },
        {
          id: 'q-ch07-end-03',
          type: 'multiple-choice',
          prompt: '"저는 고기를 못 먹어요" means:',
          options: [
            'I don\'t want to eat meat',
            'I can\'t eat meat',
            'I don\'t eat meat (by choice)',
            'I ate too much meat',
          ],
          answer: 'I can\'t eat meat',
          explanation: '못 = can\'t (inability). 안 = don\'t (choice). 못 먹어요 = can\'t eat. 안 먹어요 = don\'t eat (choosing not to).',
        },
        {
          id: 'q-ch07-end-04',
          type: 'multiple-choice',
          prompt: '있어요 and 없어요 are opposites. What do they mean?',
          options: [
            'Happy / sad',
            'Big / small',
            'Exist-have / not exist-not have',
            'Come / go',
          ],
          answer: 'Exist-have / not exist-not have',
          explanation: '있어요 = there is / I have. 없어요 = there isn\'t / I don\'t have. "돈이 없어요" = I don\'t have money.',
        },
        {
          id: 'q-ch07-end-05',
          type: 'fill-in-the-blank',
          prompt: 'How do you say "I don\'t know" using the short negation pattern?',
          answer: '몰라요',
          hint: '모르다 is the verb for "to not know" — it\'s already negative!',
          explanation: '모르다 → 몰라요. This verb is already negative ("to not-know"). You don\'t need to add 안.',
        },
      ],
    },
  ],
}
