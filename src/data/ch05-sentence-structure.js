export default {
  id: 'ch05',
  sections: [
    {
      id: 'ch05-s01',
      type: 'lesson',
      title: 'Korean Word Order: Subject → Object → Verb',
      content: [
        {
          type: 'prose',
          text: 'The biggest structural difference from English: in Korean, the verb ALWAYS comes last. This is called SOV (Subject-Object-Verb) order.',
        },
        {
          type: 'table',
          headers: ['English (SVO)', 'Korean (SOV)'],
          rows: [
            ['I eat rice.', '저는 밥을 먹어요. (I rice eat.)'],
            ['She drinks water.', '그녀는 물을 마셔요. (She water drinks.)'],
            ['He studies Korean.', '그는 한국어를 공부해요. (He Korean studies.)'],
          ],
        },
        {
          type: 'prose',
          text: 'Think of it like Yoda-speak: "The apple I eat." Once you internalize this, reading Korean becomes much faster because you know the verb is always at the end.',
        },
      ],
    },
    {
      id: 'ch05-s02',
      type: 'lesson',
      title: 'Particles — The Grammar Glue',
      content: [
        {
          type: 'prose',
          text: 'Korean uses particles — small syllables attached to nouns — to show their role in the sentence. English uses word order ("I see her" vs "She sees me"). Korean uses particles instead.',
        },
        {
          type: 'table',
          headers: ['Particle', 'Role', 'Use after...', 'Example'],
          rows: [
            ['은 / 는', 'Topic marker', '은 after consonant, 는 after vowel', '저는 (As for me...), 학교는 (As for school...)'],
            ['이 / 가', 'Subject marker', '이 after consonant, 가 after vowel', '친구가 (friend [does something])'],
            ['을 / 를', 'Object marker', '을 after consonant, 를 after vowel', '밥을 (rice [is eaten]), 물을 (water [is drunk])'],
            ['의', 'Possessive (\'s)', 'after any noun', '선생님의 책 (teacher\'s book)'],
          ],
        },
        {
          type: 'prose',
          text: 'The 은/는 vs 이/가 distinction is subtle and confuses learners for years — don\'t sweat it yet. The simple rule: 은/는 sets the topic ("As for X..."), 이/가 marks the grammatical subject.',
        },
        {
          type: 'example',
          korean: '저는 학생이에요.',
          romanization: 'jeo-neun hak-saeng-i-e-yo.',
          english: 'I am a student. (저는 = as for me; 학생이에요 = am a student)',
        },
      ],
    },
    {
      id: 'ch05-s03',
      type: 'quiz',
      label: 'Quick Check — Particles',
      quizItems: [
        {
          id: 'q-ch05-s03-01',
          type: 'multiple-choice',
          prompt: 'Korean word order is:',
          options: ['Subject-Verb-Object', 'Object-Subject-Verb', 'Subject-Object-Verb', 'Verb-Subject-Object'],
          answer: 'Subject-Object-Verb',
          explanation: 'SOV: the verb always comes LAST. "I rice eat." Yoda was speaking Korean!',
        },
        {
          id: 'q-ch05-s03-02',
          type: 'multiple-choice',
          prompt: 'Which particle marks the object of a verb (the thing being acted on)?',
          options: ['은/는', '이/가', '을/를', '의'],
          answer: '을/를',
          explanation: '을/를 = object marker. "밥을 먹어요" = rice (object) eat. Use 을 after a consonant, 를 after a vowel.',
        },
        {
          id: 'q-ch05-s03-03',
          type: 'fill-in-the-blank',
          prompt: 'Complete: 저___ 학생이에요. (I am a student.) — use 는 or 은?',
          answer: '저는',
          hint: '저 ends in a vowel (ㅓ), so use 는.',
          explanation: '저는 — 저 ends in a vowel, so the topic marker is 는 (not 은). 저는 = "as for me..."',
        },
      ],
    },
    {
      id: 'ch05-s04',
      type: 'lesson',
      title: 'The Verb 이다 — "To Be"',
      content: [
        {
          type: 'prose',
          text: '이다 means "to be" (identity: X is Y). It attaches directly to the noun, unlike English "to be" which is a separate word.',
        },
        {
          type: 'table',
          headers: ['Sentence', 'Structure', 'Meaning'],
          rows: [
            ['학생이에요.', '학생 + 이에요 (이다 polite)', 'I am a student.'],
            ['선생님이에요.', '선생님 + 이에요', 'I/He/She is a teacher.'],
            ['한국 사람이에요.', '한국 사람 + 이에요', 'I am Korean.'],
            ['학생이 아니에요.', '학생 + 이 + 아니에요', 'I am NOT a student. (negation: 아니에요)'],
          ],
        },
        {
          type: 'prose',
          text: 'Polite form: after a consonant → 이에요. After a vowel → 예요. "의사예요" = (I am) a doctor. "선생님이에요" = (I am) a teacher.',
        },
        {
          type: 'example',
          korean: '저는 미국 사람이에요.',
          romanization: 'jeo-neun mi-guk sa-ram-i-e-yo.',
          english: 'I am American.',
        },
      ],
    },
    {
      id: 'ch05-end',
      type: 'quiz',
      label: 'Chapter 5 Quiz — Sentence Structure',
      isChapterEnd: true,
      quizItems: [
        {
          id: 'q-ch05-end-01',
          type: 'multiple-choice',
          prompt: '"저는 커피를 마셔요" — what does 를 tell us about 커피?',
          options: ['커피 is the subject', '커피 is the topic', '커피 is the object being drunk', '커피 is possessive'],
          answer: '커피 is the object being drunk',
          explanation: '를 = object marker. 커피를 마셔요 = (I) drink coffee. 커피 is what\'s being drunk.',
        },
        {
          id: 'q-ch05-end-02',
          type: 'multiple-choice',
          prompt: 'How do you say "I am NOT a student" in Korean?',
          options: ['저는 학생이에요.', '저는 학생이 아니에요.', '저는 학생 없어요.', '학생은 저예요.'],
          answer: '저는 학생이 아니에요.',
          explanation: 'Negation of 이다: add 이 아니에요 (if after consonant) or 가 아니에요 (after vowel). 학생이 아니에요 = not a student.',
        },
        {
          id: 'q-ch05-end-03',
          type: 'fill-in-the-blank',
          prompt: 'Rearrange these to Korean SOV order: "book / she / reads" → write the Korean word for this structure (just describe the order with English words)',
          answer: 'she book reads',
          hint: 'The verb always goes last in Korean.',
          explanation: 'Korean SOV: subject first, object second, verb last. "She book reads" → 그녀는 책을 읽어요.',
        },
        {
          id: 'q-ch05-end-04',
          type: 'multiple-choice',
          prompt: 'If a noun ends in a vowel, which form of the topic marker do you use?',
          options: ['은', '는', '이', '가'],
          answer: '는',
          explanation: 'Topic marker: 은 after consonant, 는 after vowel. 저는 (저 ends in vowel ㅓ → 는). 학교는 (학교 ends in vowel ㅛ → 는).',
        },
        {
          id: 'q-ch05-end-05',
          type: 'multiple-choice',
          prompt: '"의사예요" — why is the ending 예요 instead of 이에요?',
          options: [
            '의사 ends in a consonant',
            '의사 ends in a vowel',
            'This is incorrect — it should be 이에요',
            '예요 is only for names',
          ],
          answer: '의사 ends in a vowel',
          explanation: '의사 ends in 아 (a vowel) → use 예요. After consonant → 이에요. Same rule as 은/는 and 이/가!',
        },
      ],
    },
  ],
}
