import type { Island } from '../../types/game';

export const ENGLISH_EXPRESSIONS_ISLAND: Island = {
  id: 'eng-expressions',
  name: 'Dialog Harbor',
  shortName: 'Expressions',
  description: 'Pelajari ungkapan percakapan sopan, bertanya informasi, meminta izin, dan menawarkan bantuan.',
  landmark: 'Dialog Harbor',
  themeColor: '#9A3412',
  surfaceTint: '#FFEDD5',
  unlockRequirement: {
    requiredIslandId: 'eng-vocabulary',
    minCompletedLevels: 2,
  },
  levels: [
    {
      id: 'eng-expr-1',
      islandId: 'eng-expressions',
      order: 1,
      title: 'Level 1: Asking for and Giving Information',
      subtitle: 'WH-Questions & Bertanya Informasi Sopan',
      isPlayable: true,
      rewardCoins: 140,
      monster: {
        name: 'Riddle Beacon',
        title: 'Keeper of Inquiries',
        maxHp: 8,
        accentColor: '#9A3412',
      },
      briefingCards: [
        {
          id: 'brief-eng-info-1',
          title: '8 Kata Tanya Kunci (WH-Questions)',
          summary: [
            '• What (apa) | Who (siapa) | Where (di mana/ke mana) | When (kapan)',
            '• Why (mengapa, dijawab dengan "Because...") | Which (yang mana)',
            '• How (bagaimana) | Whose (milik siapa).',
            '• Variasi "How": How old (umur), How much (harga/uncountable), How many (jumlah countable), How far (jarak), How long (lama waktu).',
          ].join('\n'),
          keyTip: 'Cocokkan kata tanya dengan jenis jawabannya: Where -> tempat, Why -> Because, How much -> harga.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-info-2',
          title: 'Cara Sopan Bertanya Informasi (Asking for Information)',
          summary: [
            '• "Excuse me, could you tell me where the library is?" (Permisi, bisakah Anda beri tahu di mana perpustakaan?)',
            '• "Do you know what time the bus leaves?" (Tahukah kamu jam berapa bus berangkat?)',
            '• "Can you tell me how much this notebook costs?" (Berapa harga buku catatan ini?)',
          ].join('\n'),
          keyTip: 'Awali pertanyaan kepada orang lain dengan "Excuse me, could you tell me...?" agar sopan.',
          energyGain: 33,
        },
        {
          id: 'brief-eng-info-3',
          title: 'Cara Memberi Informasi (Giving Information)',
          summary: [
            '• Jika tahu jawabannya:',
            '  - "Sure! It is next to the teacher\'s room."',
            '  - "Yes, the bus leaves at 8:00 AM."',
            '  - "It costs ten thousand rupiahs."',
            '• Jika tidak tahu jawabannya (tetap sopan!):',
            '  - "I\'m sorry, I don\'t know." / "Sorry, I have no idea. Maybe you can ask the security guard."',
          ].join('\n'),
          keyTip: 'Jika tidak tahu informasi yang ditanyakan, minta maaf dengan sopan ("I\'m sorry, I\'m not sure...").',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-info-1',
          prompt:
            'Tourist: "Excuse me, ___ is the nearest post office?"\nDika: "Go straight and turn left at the traffic light. It\'s next to the bank."',
          options: ['Who', 'When', 'Where', 'Why'],
          correctIndex: 2,
          explanation:
            'Jawaban Dika berupa petunjuk arah dan lokasi ("next to the bank"), sehingga kata tanya yang tepat adalah "Where" (di mana).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-2',
          prompt: 'Sinta: "___ does the English Olympiad start?"\nBudi: "It starts at 8:00 AM sharp."',
          options: ['What time', 'How many', 'Who', 'Whose'],
          correctIndex: 0,
          explanation: 'Jawaban Budi menyebutkan jam ("at 8:00 AM"), jadi pertanyaan yang tepat adalah "What time" (jam berapa).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-3',
          prompt: 'Buyer: "Excuse me, ___ is this pencil case?"\nSeller: "It is twenty-five thousand rupiahs."',
          options: ['how many', 'how much', 'how old', 'how far'],
          correctIndex: 1,
          explanation: 'Untuk menanyakan harga barang dalam bahasa Inggris, kita selalu menggunakan "How much".',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-4',
          prompt: 'Teacher: "___ didn\'t Raka come to school yesterday?"\nAlya: "Because he had a stomachache, Ma\'am."',
          options: ['Where', 'When', 'Why', 'Who'],
          correctIndex: 2,
          explanation:
            'Jawaban Alya diawali kata "Because..." (karena), yang merupakan jawaban khas untuk pertanyaan "Why" (mengapa).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-5',
          prompt: 'New Student: "Excuse me, could you tell me where the school canteen is?"\nRino: "___"',
          options: [
            'Yes, I am hungry too.',
            'Sure! Walk down this hallway and it is on your right.',
            'Thank you very much.',
            'You are welcome.',
          ],
          correctIndex: 1,
          explanation:
            'Respon yang memberikan informasi lokasi secara jelas dan sopan adalah "Sure! Walk down this hallway and it is on your right."',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-6',
          prompt:
            'Ani: "___ is that tall man standing next to the principal?"\nDina: "Oh, that is Mr. Arif, our new science teacher."',
          options: ['What', 'Who', 'Where', 'When'],
          correctIndex: 1,
          explanation:
            'Jawaban Dina menyebutkan identitas orang ("Mr. Arif, our new science teacher"), sehingga kata tanya yang tepat adalah "Who" (siapa).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-7',
          prompt:
            'Stranger: "Do you know what time the museum closes today?"\nFajar does not know the answer. What is the MOST POLITE response?',
          options: [
            "I don't care!",
            "Don't ask me.",
            "I'm sorry, I'm not sure. Maybe you can ask the ticket officer.",
            'Yes, I like museums.',
          ],
          correctIndex: 2,
          explanation:
            'Jika tidak mengetahui informasi yang ditanyakan, cara paling sopan adalah meminta maaf dan menyarankan sumber lain ("I\'m sorry, I\'m not sure...").',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-8',
          prompt: 'Nadia: "___ brothers and sisters do you have?"\nLina: "I have one older brother and one younger sister."',
          options: ['How much', 'How many', 'How long', 'How old'],
          correctIndex: 1,
          explanation: '"Brothers and sisters" dapat dihitung (countable plural), sehingga kata tanya jumlahnya adalah "How many".',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-9',
          prompt:
            'Visitor: "___ does it take to walk from the station to the town square?"\nLocal: "It takes about ten minutes on foot."',
          options: ['How long', 'How many', 'Who', 'Whose'],
          correctIndex: 0,
          explanation: 'Jawaban menyebutkan durasi waktu ("about ten minutes"), sehingga pertanyaan yang tepat adalah "How long" (berapa lama).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-10',
          prompt: 'Teacher: "___ umbrella is this? Someone left it in the classroom."\nBima: "Oh, that\'s mine! Thank you, Sir."',
          options: ['Who', 'Whose', 'Which', 'Where'],
          correctIndex: 1,
          explanation: '"Whose" digunakan untuk menanyakan kepemilikan ("Milik siapa payung ini?").',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-11',
          prompt: 'Which sentence is an expression of ASKING FOR INFORMATION?',
          options: [
            'Please open the window.',
            'Could you tell me when the train to Malang arrives?',
            'Let me carry your heavy bag.',
            'May I go to the restroom?',
          ],
          correctIndex: 1,
          explanation:
            '"Could you tell me when...?" adalah ungkapan sopan untuk meminta informasi jadwal. (Opsi C = offering help, D = asking permission).',
          topicTag: 'Asking & Giving Info',
        },
        {
          id: 'q-eng-info-12',
          prompt: 'Raka: "Excuse me, do you know ___?"\nLibrarian: "Yes, you can borrow up to three books for one week."',
          options: [
            'how many books I can borrow',
            'where is my house',
            'what is your favorite food',
            'who painted this wall',
          ],
          correctIndex: 0,
          explanation:
            'Jawaban pustakawan memberi info jumlah buku yang boleh dipinjam ("up to three books"), sehingga pertanyaan yang cocok adalah "how many books I can borrow".',
          topicTag: 'Asking & Giving Info',
        },
      ],
    },
    {
      id: 'eng-expr-2',
      islandId: 'eng-expressions',
      order: 2,
      title: 'Level 2: Asking for and Giving Permission',
      subtitle: 'Meminta, Memberi & Menolak Izin Sopan',
      isPlayable: true,
      rewardCoins: 150,
      monster: {
        name: 'Gatekeeper of Etiquette',
        title: 'Warden of Polite Requests',
        maxHp: 8,
        accentColor: '#C2410C',
      },
      briefingCards: [
        {
          id: 'brief-eng-perm-1',
          title: 'Cara Meminta Izin (Asking for Permission)',
          summary: [
            '• Santai (ke teman/keluarga): "Can I borrow your eraser?"',
            '• Sopan/Formal (ke guru/orang lebih tua):',
            '  - "May I go to the restroom, please?" (Bolehkah saya ke toilet?)',
            '  - "Could I use your dictionary for a minute?"',
            '  - "Do you mind if I open the window?" (Apakah kamu keberatan jika saya membuka jendela?)',
          ].join('\n'),
          keyTip: 'Gunakan "May I...?" atau "Could I...?" saat meminta izin secara sopan.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-perm-2',
          title: 'Memberi Izin (Giving Permission): Awas Jebakan "Do you mind"!',
          summary: [
            '• Respon mengizinkan biasa: "Yes, sure." / "Of course, you may." / "Sure, go ahead." / "Yes, please do." / "Here you are" (sambil menyerahkan barang).',
            '• JEBAKAN OLIMPIADE: Jika ditanya "Do you mind if I...?" (= Apakah kamu KEBERATAN?):',
            '  - Mengizinkan = "NO, not at all." / "No, I don\'t mind. Go ahead!" (Artinya: TIDAK keberatan -> BOLEH!).',
            '  - Menolak = "Yes, I do mind..." (Artinya: Ya, saya keberatan -> TIDAK BOLEH).',
          ].join('\n'),
          keyTip: 'Untuk "Do you mind if...?", menjawab "No, not at all" artinya MENGIZINKAN!',
          energyGain: 33,
        },
        {
          id: 'brief-eng-perm-3',
          title: 'Menolak Izin dengan Sopan (Refusing Permission)',
          summary: [
            '• Jangan kasar ("No!"), gunakan penolakan sopan disertai alasan:',
            '  - "I\'m sorry, you can\'t. I am using it right now."',
            '  - "I\'m afraid not. It\'s almost time for the test."',
            '  - "Sorry, that\'s not allowed here."',
          ].join('\n'),
          keyTip: 'Penolakan izin yang sopan selalu diawali "I\'m sorry..." atau "I\'m afraid not..." disertai alasan.',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-perm-1',
          prompt:
            'Student: "Excuse me, Ma\'am. ___ I go to the restroom, please?"\nTeacher: "Yes, of course. Don\'t take too long."',
          options: ['Do', 'May', 'Am', 'Are'],
          correctIndex: 1,
          explanation: '"May I...?" adalah ungkapan paling sopan dan umum digunakan murid saat meminta izin kepada guru.',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-2',
          prompt: 'Rina: "Can I borrow your colored pencils for art class?"\nSari: "___ Here you are!"',
          options: ["I'm sorry, you can't.", 'Sure, go ahead!', 'No, thank you.', "You're welcome."],
          correctIndex: 1,
          explanation:
            'Kalimat "Here you are!" (Ini silakan) menandakan Sari mengizinkan dan menyerahkan pensil warnanya, jadi pasangannya adalah "Sure, go ahead!".',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-3',
          prompt:
            'Dika: "Could I use your sharpener for a second?"\nBudi wants to REFUSE politely because he is still using it. What should Budi say?',
          options: [
            'Yes, certainly!',
            "I'm sorry, I'm using it right now. You can use it in a minute.",
            'Go away!',
            'Of course, here it is.',
          ],
          correctIndex: 1,
          explanation:
            'Menolak izin dengan sopan dilakukan dengan meminta maaf ("I\'m sorry...") dan memberi alasan yang jelas ("I\'m using it right now").',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-4',
          prompt:
            'Alya: "Do you mind if I open the window? It\'s a bit warm in here."\nLina agrees and lets Alya open the window. What should Lina say?',
          options: [
            'Yes, I mind.',
            'No, not at all. Please go ahead!',
            "I'm afraid you can't.",
            'Sorry, please keep it closed.',
          ],
          correctIndex: 1,
          explanation:
            '"Do you mind...?" artinya "Apakah kamu keberatan?". Jadi untuk MENGIZINKAN, jawabannya adalah "No, not at all" (Tidak keberatan sama sekali).',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-5',
          prompt: 'Son: "Mom, ___ I play football in the yard after I finish my homework?"\nMom: "Yes, you may. Be home before Maghrib."',
          options: ['may', 'did', 'was', 'am'],
          correctIndex: 0,
          explanation: 'Jawaban ibu memakai "Yes, you may", yang berpasangan langsung dengan permintaan izin "May I...?".',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-6',
          prompt: 'Which of the following expressions is used for ASKING FOR PERMISSION?',
          options: [
            'Would you like some tea?',
            'Could I sit next to you?',
            'Let me open the door for you.',
            'What is your hobby?',
          ],
          correctIndex: 1,
          explanation: '"Could I sit next to you?" (Bolehkah saya duduk di sebelahmu?) adalah kalimat meminta izin.',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-7',
          prompt:
            'Visitor: "Excuse me, am I allowed to take photos inside this museum room?"\nGuard: "___ Flash photography can damage the old paintings."',
          options: [
            'Sure, take as many as you want!',
            "I'm afraid not. Taking photos is not allowed in this room.",
            'Yes, please go ahead.',
            'No, not at all.',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat alasan petugas ("Flash photography can damage...") menunjukkan pelarangan, sehingga penolakan sopan "I\'m afraid not..." paling tepat.',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-8',
          prompt:
            'Raka: "Is it okay if I leave my backpack on this chair while I wash my hands?"\nFajar: "___ I\'ll watch it for you."',
          options: [
            'No problem! Go right ahead.',
            "I'm sorry, you can't.",
            "That's not allowed.",
            "Please don't do that.",
          ],
          correctIndex: 0,
          explanation:
            'Kalimat "I\'ll watch it for you" (Aku akan menjaganya untukmu) menandakan Fajar memberi izin dengan ramah ("No problem! Go right ahead.").',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-9',
          prompt:
            'Look at the dialogue:\nNina: "May I borrow your umbrella? It\'s raining outside."\nTia: "I\'m sorry, Nina. I\'m going home right now too."\nWhat does Tia\'s response mean?',
          options: [
            'Tia gives Nina permission to borrow the umbrella.',
            "Tia politely refuses Nina's request because she needs the umbrella herself.",
            'Tia offers to buy a new umbrella for Nina.',
            'Tia asks Nina for information about the rain.',
          ],
          correctIndex: 1,
          explanation:
            '"I\'m sorry..." diikuti alasan bahwa Tia juga mau pulang menunjukkan penolakan izin secara sopan (refusing permission).',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-10',
          prompt: 'Which response is an expression of GIVING PERMISSION?',
          options: [
            "I'm afraid you can't.",
            'Sorry, I need it right now.',
            'Yes, certainly. Feel free to use it.',
            "Please don't touch that.",
          ],
          correctIndex: 2,
          explanation: '"Yes, certainly. Feel free to use it" artinya "Ya, tentu saja. Silakan pakai." yang merupakan ungkapan memberi izin.',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-11',
          prompt:
            'Student: "Excuse me, Sir. ___ I turn on the fan? The classroom is very hot."\nTeacher: "Yes, please do."',
          options: ['Could', 'Does', 'Was', 'Have'],
          correctIndex: 0,
          explanation: '"Could I...?" adalah ungkapan sopan untuk meminta izin kepada guru, dan diikuti Verb 1 "turn on".',
          topicTag: 'Asking & Giving Permission',
        },
        {
          id: 'q-eng-perm-12',
          prompt:
            'Nadia: "Do you mind if I borrow your science notes for tonight?"\nSinta: "Actually, yes, I do mind. I need them to study for tomorrow\'s quiz."\nBased on the dialogue, can Nadia borrow Sinta\'s notes tonight?',
          options: [
            'Yes, she can.',
            'No, she cannot.',
            'Yes, Sinta gave them to her.',
            "Sinta doesn't have any science notes.",
          ],
          correctIndex: 1,
          explanation:
            'Jawaban "Yes, I do mind" (Ya, saya keberatan) karena Sinta juga membutuhkannya untuk belajar berarti Nadia TIDAK bisa meminjam catatan itu malam ini.',
          topicTag: 'Asking & Giving Permission',
        },
      ],
    },
    {
      id: 'eng-expr-3',
      islandId: 'eng-expressions',
      order: 3,
      title: 'Level 3: Offering Help and Asking for Help',
      subtitle: 'Menawarkan & Meminta Bantuan dengan Sopan',
      isPlayable: true,
      rewardCoins: 160,
      monster: {
        name: 'Grand Dialog Kraken',
        title: 'Guardian of Polite Help',
        maxHp: 8,
        accentColor: '#EA580C',
      },
      briefingCards: [
        {
          id: 'brief-eng-help-1',
          title: 'Menawarkan Bantuan (Offering Help)',
          summary: [
            '• Ungkapan menawarkan bantuan:',
            '  - "Can I help you?" / "May I help you?" (Bolehkah saya membantu?)',
            '  - "Would you like me to carry your bag?" (Maukah Anda saya bawakan tasnya?)',
            '  - "Shall I open the door for you?" (Perlukah saya bukakan pintunya?)',
            '  - "Let me help you clean the whiteboard." (Biar saya bantu menghapus papan tulis.)',
            '  - "Do you need a hand?" (Apakah kamu butuh bantuan?)',
          ].join('\n'),
          keyTip: 'Offering Help ditandai oleh penawaran aksi dari pembicara ("May I help you?", "Shall I...?", "Let me...").',
          energyGain: 34,
        },
        {
          id: 'brief-eng-help-2',
          title: 'Menerima & Menolak Tawaran Bantuan',
          summary: [
            '• Menerima (Accepting an offer):',
            '  - "Yes, please. Thank you so much!"',
            '  - "That\'s very kind of you. Thanks!"',
            '  - "Yes, that would be great!"',
            '• Menolak dengan sopan (Declining an offer):',
            '  - "No, thank you. I can manage by myself."',
            '  - "That\'s very kind of you, but I\'m okay. Thanks!"',
          ].join('\n'),
          keyTip: 'Terima tawaran dengan "Yes, please", tolak sopan dengan "No, thank you. I can manage by myself."',
          energyGain: 33,
        },
        {
          id: 'brief-eng-help-3',
          title: 'Meminta Bantuan (Asking for Help)',
          summary: [
            '• Ungkapan meminta bantuan:',
            '  - "Can you help me, please?" / "Could you help me lift this desk?"',
            '  - "Could you give me a hand?" (Bisakah kamu membantuku?)',
            '  - "Would you mind helping me with this math problem?" (Jika mau bantu, jawab "Not at all! I\'d be happy to help.")',
            '  - "Could you do me a favor?" (Bisakah kamu menolongku?)',
          ].join('\n'),
          keyTip: 'Idiom penting Olimpiade: "give me a hand" dan "do me a favor" artinya meminta bantuan.',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-help-1',
          prompt: 'Raka sees his teacher carrying a big stack of heavy notebooks. What should Raka say to OFFER HELP?',
          options: [
            'Give me those books now!',
            'May I help you carry those books, Sir?',
            'Could you carry my bag, Sir?',
            'Where are you taking those books?',
          ],
          correctIndex: 1,
          explanation:
            '"May I help you carry those books, Sir?" adalah ungkapan menawarkan bantuan (offering help) yang sangat sopan kepada guru.',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-2',
          prompt: 'Shopkeeper: "Good morning! ___"\nCustomer: "Yes, please. I am looking for a blue backpack."',
          options: ['Can I help you?', 'Could you help me?', 'What time is it?', 'May I borrow your pen?'],
          correctIndex: 0,
          explanation: 'Penjual menawarkan bantuan kepada pembeli dengan ungkapan "Can I help you?" atau "May I help you?".',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-3',
          prompt:
            'Lina: "Would you like me to help you water the flowers, Mom?"\nMom wants to ACCEPT Lina\'s offer warmly. What should Mom say?',
          options: [
            'No, thanks. I can do it alone.',
            "Yes, please. That's very kind of you, dear!",
            "I'm sorry, you can't.",
            'Never mind.',
          ],
          correctIndex: 1,
          explanation: '"Yes, please. That\'s very kind of you!" adalah cara hangat untuk menerima tawaran bantuan (accepting an offer).',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-4',
          prompt:
            'Budi: "Shall I help you carry that suitcase upstairs?"\nGrandpa wants to DECLINE politely because the suitcase is actually light. What should Grandpa say?',
          options: [
            'Go away!',
            'Yes, take it quickly!',
            "No, thank you, Budi. It's very light, I can manage it myself.",
            'Could you give me a hand?',
          ],
          correctIndex: 2,
          explanation:
            'Menolak tawaran bantuan secara sopan selalu diawali "No, thank you..." disertai penjelasan singkat ("I can manage it myself").',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-5',
          prompt:
            'Dina cannot reach a storybook on the top shelf. What should she say to ASK FOR HELP from her older brother?',
          options: [
            'Can I help you reach that book?',
            'Could you help me get that book on the top shelf, please?',
            'Would you like me to read that book?',
            'Let me help you right now.',
          ],
          correctIndex: 1,
          explanation:
            'Karena Dina yang membutuhkan pertolongan, ia memakai ungkapan asking for help: "Could you help me...?".',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-6',
          prompt: 'Bima: "This wooden box is really heavy. Could you ___?"\nReno: "Sure! Let\'s lift it together."',
          options: ['give me a hand', 'take a rest', 'have a seat', 'make a wish'],
          correctIndex: 0,
          explanation:
            'Idiom "give me a hand" berarti "membantuku" (help me), sangat sering muncul dalam soal Olimpiade Bahasa Inggris SD.',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-7',
          prompt:
            'Alya: "Would you mind helping me spell this difficult English word?"\nSinta is happy to help. What is the BEST response?',
          options: ['Yes, I would mind.', 'Not at all! Let me see the word.', 'No, thank you.', "I'm sorry, I can't swim."],
          correctIndex: 1,
          explanation:
            'Untuk pertanyaan "Would you mind helping me...?" (Apakah kamu keberatan membantuku?), jawaban bersedia membantu adalah "Not at all!" (Tidak keberatan sama sekali!).',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-8',
          prompt: 'Which sentence is an expression of OFFERING HELP?',
          options: [
            'Could you do me a favor?',
            'Can you pass me the salt, please?',
            'Let me help you fix your bicycle chain.',
            'Would you mind opening the door for me?',
          ],
          correctIndex: 2,
          explanation:
            '"Let me help you..." (Biar saya bantu...) adalah menawarkan bantuan. Sedangkan opsi A, B, dan D adalah meminta bantuan (asking for help).',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-9',
          prompt: 'Which sentence is an expression of ASKING FOR HELP?',
          options: [
            'Shall I get you a glass of water?',
            'Do you need a hand with your homework?',
            'Could you do me a favor and hold this umbrella?',
            'May I assist you with your luggage?',
          ],
          correctIndex: 2,
          explanation:
            '"Could you do me a favor...?" (Bisakah kamu menolongku...?) adalah ungkapan meminta bantuan; opsi lainnya menawarkan bantuan.',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-10',
          prompt:
            'Sinta: "You look confused with that puzzle. ___"\nDika: "Oh, yes, please! I can\'t find the corner pieces."',
          options: ['Do you need any help?', 'Can you help me?', 'Where did you buy it?', 'May I go home now?'],
          correctIndex: 0,
          explanation:
            'Respon Dika ("Oh, yes, please!") menunjukkan ia menerima tawaran bantuan, jadi kalimat Sinta sebelumnya adalah "Do you need any help?".',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-11',
          prompt:
            'Father: "Rino, can you help me wash the car this morning?"\nRino: "___ Let me grab the bucket and sponge."',
          options: [
            "I'm sorry, I'm busy.",
            "Of course, Dad! I'd be glad to help.",
            'No, thank you.',
            "I'm afraid not.",
          ],
          correctIndex: 1,
          explanation:
            'Kalimat lanjutan "Let me grab the bucket and sponge" menunjukkan Rino bersedia membantu ayahnya ("Of course, Dad! I\'d be glad to help.").',
          topicTag: 'Offering & Asking Help',
        },
        {
          id: 'q-eng-help-12',
          prompt:
            'Ani: "Could you help me tie this ribbon on my gift box, Sari?"\nSari is currently busy helping her mother cook, so she must refuse politely. What should Sari say?',
          options: [
            'No, do it yourself!',
            'Sure, give it to me right now.',
            "I'm really sorry, Ani. I'm helping Mom cook right now. Can I help you in five minutes?",
            'Yes, please. Thank you!',
          ],
          correctIndex: 2,
          explanation:
            'Saat tidak bisa langsung membantu, etika terbaik adalah meminta maaf, menjelaskan kesibukan, dan menawarkan solusi waktu ("I\'m really sorry... Can I help you in five minutes?").',
          topicTag: 'Offering & Asking Help',
        },
      ],
    },
    {
      id: 'eng-expr-4',
      islandId: 'eng-expressions',
      order: 4,
      title: 'Level 4: Olympiad Expressions Challenge (Final Boss)',
      subtitle: 'Final Boss English Olympiad • Indirect Questions & Dialog HOTS',
      isPlayable: true,
      rewardCoins: 260,
      monster: {
        name: 'Sovereign of Dialogs',
        title: 'Final Boss English Olympiad',
        maxHp: 8,
        accentColor: '#991B1B',
      },
      briefingCards: [
        {
          id: 'brief-eng-expr4-1',
          title: 'Bedakan 4 Fungsi Ungkapan dengan Cepat',
          summary: [
            '• Asking for Information: menanyakan info (Could you tell me where...?, Do you know what time...?).',
            '• Asking for Permission: meminta izin (May I...?, Do you mind if I...?, Is it okay if I...?).',
            '• Offering Help: menawarkan bantuan KITA ke orang lain (Can I help you...?, Shall I...?, Let me...).',
            '• Asking for Help: meminta bantuan ORANG LAIN untuk kita (Can you help me...?, Could you give me a hand?, Could you do me a favor?).',
          ].join('\n'),
          keyTip: 'Bedakan "Can I help you?" (menawarkan bantuan) dengan "Can you help me?" (meminta bantuan).',
          energyGain: 34,
        },
        {
          id: 'brief-eng-expr4-2',
          title: 'Jebakan Indirect Questions & Pola "Mind"',
          summary: [
            '• INDIRECT QUESTIONS (langganan Olimpiade!): Setelah "Could you tell me..." atau "Do you know...", susunan kalimat balik menjadi S + V (JANGAN pakai do/does atau membalik to be!):',
            '  - BENAR: "Could you tell me where the hospital IS?" (SALAH: where IS the hospital?)',
            '  - BENAR: "Do you know what time the train LEAVES?"',
            '• POLA "MIND" ("Do you mind...?" / "Would you mind...?"): Artinya "Apakah kamu KEBERATAN?". Jadi jika SETUJU/BOLEH, jawab: "No, not at all!" / "Of course not!".',
          ].join('\n'),
          keyTip: 'Indirect Question selalu memakai urutan S + V ("where the hospital is", "what time the train leaves").',
          energyGain: 33,
        },
        {
          id: 'brief-eng-expr4-3',
          title: 'Cek Kesopanan & Logika Dialog Panjang',
          summary: [
            '• Saat membaca dialog panjang, perhatikan siapa yang butuh bantuan dan siapa yang menawarkan bantuan.',
            '• Penolakan izin/bantuan yang baik selalu sopan ("I\'m sorry...", "I\'m afraid not...", "No, thank you...") dan sering disertai alasan atau solusi.',
          ].join('\n'),
          keyTip: 'Perhatikan konteks dialog secara utuh agar respon nyambung dan sopan.',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-expr4-1',
          prompt: 'Tourist: "Excuse me, could you tell me ___?"\nBudi: "Sure! It is right across from the city park."',
          options: [
            'where is the nearest hospital',
            'where the nearest hospital is',
            'is where the nearest hospital',
            'where does the nearest hospital',
          ],
          correctIndex: 1,
          explanation:
            'Dalam Indirect Question setelah "Could you tell me...", urutan kalimat kembali normal (Subject + Verb), yaitu "where the nearest hospital is".',
          topicTag: 'Indirect Questions',
        },
        {
          id: 'q-eng-expr4-2',
          prompt: 'Passenger: "Excuse me, do you know ___?"\nOfficer: "Yes, it leaves at half past nine."',
          options: [
            'what time does the train leave',
            'what time the train leaves',
            'what time is the train leave',
            'when leaves the train',
          ],
          correctIndex: 1,
          explanation:
            'Setelah frasa pembuka "Do you know...", tidak memakai "does" lagi melainkan langsung pola pernyataan Subject + Verb ("what time the train leaves").',
          topicTag: 'Indirect Questions',
        },
        {
          id: 'q-eng-expr4-3',
          prompt:
            'Read these two sentences carefully:\n(1) "Can I help you carry those grocery bags?"\n(2) "Can you help me carry these grocery bags?"\nWhat is the difference between sentence (1) and sentence (2)?',
          options: [
            'Sentence (1) asks for help, while sentence (2) offers help.',
            'Sentence (1) offers help, while sentence (2) asks for help.',
            'Both sentences are asking for permission.',
            'Both sentences are asking for information.',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat (1) memakai "Can I help you...?" yang berarti menawarkan bantuan (offering help), sedangkan kalimat (2) memakai "Can you help me...?" yang berarti meminta bantuan (asking for help).',
          topicTag: 'Expression Function',
        },
        {
          id: 'q-eng-expr4-4',
          prompt:
            'Riko: "Do you mind if I turn off the air conditioner? I\'m freezing."\nDina: "Actually, I\'m feeling very hot right now. Could we just raise the temperature a little instead?"\nWhat is Dina doing in the dialogue?',
          options: [
            'Giving full permission to turn off the air conditioner',
            'Politely refusing the request and suggesting a fair compromise',
            'Offering to buy Riko a thick winter jacket',
            'Asking Riko for information about the weather',
          ],
          correctIndex: 1,
          explanation:
            'Dina menolak permintaan mematikan AC dengan halus karena ia kepanasan, lalu menawarkan jalan tengah menaikkan suhunya sedikit.',
          topicTag: 'Dialog Comprehension',
        },
        {
          id: 'q-eng-expr4-5',
          prompt:
            'Teacher: "Would you mind handing out these worksheets to your classmates, Sinta?"\nSinta wants to AGREE happily. Which response is the BEST?',
          options: [
            'Yes, I would mind.',
            "Not at all, Ma'am! I'd be happy to.",
            'No, thank you. I can manage myself.',
            "I'm afraid you can't.",
          ],
          correctIndex: 1,
          explanation:
            'Karena "Would you mind...?" artinya "Apakah kamu keberatan...?", jawaban bersedia membantu adalah "Not at all!" (Tidak keberatan sama sekali!).',
          topicTag: 'Polite Responses',
        },
        {
          id: 'q-eng-expr4-6',
          prompt:
            'Shop Assistant: "Good afternoon! May I help you find something?"\nCustomer: "No, thank you. I\'m just looking around for now. Oh, actually, could you tell me where the children\'s books are?"\nShop Assistant: "___"',
          options: [
            "You're welcome! Have a nice day.",
            'Certainly! They are on the second floor, right next to the stationery section.',
            "I'm sorry, you may not look around here.",
            'Sure, I can help you read them right now.',
          ],
          correctIndex: 1,
          explanation:
            'Di akhir kalimatnya, pembeli meminta informasi lokasi buku anak-anak, sehingga respon terbaik pegawai toko adalah memberi informasi lokasi dengan sopan.',
          topicTag: 'Dialog Comprehension',
        },
        {
          id: 'q-eng-expr4-7',
          prompt:
            'Grandma: "Oh dear, I can\'t read these tiny letters on the medicine bottle."\nAlya: "Let me read them out loud for you, Grandma!"\nWhat expression does Alya use?',
          options: ['Asking for permission', 'Asking for information', 'Offering help', 'Asking for help'],
          correctIndex: 2,
          explanation:
            'Ungkapan "Let me ... for you" (Biar aku bacakan untukmu) adalah bentuk menawarkan bantuan (offering help) secara hangat.',
          topicTag: 'Expression Function',
        },
        {
          id: 'q-eng-expr4-8',
          prompt:
            'You arrived five minutes late to the library because your teacher asked you to carry some books. What is the MOST POLITE way to ask the librarian for permission to enter?',
          options: [
            'Open the door, I need to come in now!',
            "Excuse me, Ma'am. May I come in? I'm sorry I'm a little late.",
            'Can you tell me why the library is full today?',
            'Shall I enter the library right now?',
          ],
          correctIndex: 1,
          explanation:
            'Meminta izin masuk kepada orang yang lebih tua/petugas paling tepat diawali "Excuse me, Ma\'am. May I come in?" diikuti permintaan maaf.',
          topicTag: 'Polite Etiquette',
        },
        {
          id: 'q-eng-expr4-9',
          prompt:
            'Kevin: "Could you give me a hand with this heavy science poster? I need to hang it high on the wall."\nLina has a hurt arm and cannot lift anything heavy. What is the BEST response?',
          options: [
            'Sure, hand it over right now!',
            "I'm really sorry, Kevin. My arm is hurt today, so I can't lift heavy things. Let's ask Raka to help us!",
            'No, thank you. I can manage it myself.',
            'Yes, please do. Go ahead!',
          ],
          correctIndex: 1,
          explanation:
            'Opsi B menolak permintaan bantuan dengan sopan, menjelaskan alasannya (tangan sedang sakit), dan tetap memberi solusi mengajak Raka membantu.',
          topicTag: 'Polite Responses',
        },
        {
          id: 'q-eng-expr4-10',
          prompt:
            'Maya: "Would you like me to hold your umbrella while you tie your shoelaces?"\nNadia: "That\'s very kind of you, Maya, thanks!"\nBased on the dialogue, what will happen right after they speak?',
          options: [
            "Nadia will decline Maya's help and hold the umbrella herself.",
            "Maya will hold Nadia's umbrella while Nadia ties her shoelaces.",
            "Maya will borrow Nadia's umbrella to walk home.",
            'Nadia will ask Maya where she bought the umbrella.',
          ],
          correctIndex: 1,
          explanation:
            'Respon "That\'s very kind of you, thanks!" artinya Nadia menerima tawaran bantuan Maya untuk memegangkan payungnya.',
          topicTag: 'Dialog Inference',
        },
        {
          id: 'q-eng-expr4-11',
          prompt: 'Three of the sentences below express OFFERING HELP. Which ONE does NOT?',
          options: [
            'Shall I carry that box to your desk?',
            'Do you need a hand with your suitcase?',
            'Would you like me to pour you some warm tea?',
            'Could you do me a favor and close the window?',
          ],
          correctIndex: 3,
          explanation:
            '"Could you do me a favor...?" (Bisakah kamu menolongku...?) adalah meminta bantuan (asking for help), sedangkan A, B, dan C adalah menawarkan bantuan.',
          topicTag: 'Expression Function',
        },
        {
          id: 'q-eng-expr4-12',
          prompt: 'Three of the sentences below express ASKING FOR PERMISSION. Which ONE does NOT?',
          options: [
            'May I borrow your ruler for a moment?',
            'Do you mind if I charge my tablet here?',
            'Could you tell me how far the train station is?',
            'Is it okay if I leave my raincoat near the door?',
          ],
          correctIndex: 2,
          explanation:
            '"Could you tell me how far...?" adalah meminta informasi jarak (asking for information), sedangkan A, B, dan D adalah meminta izin.',
          topicTag: 'Expression Function',
        },
        {
          id: 'q-eng-expr4-13',
          prompt:
            'Fajar: "I forgot my dictionary at home. ___"\nReno: "Of course! You can share mine during English class."\nFajar: "Thank you so much, Reno!"',
          options: [
            'Could I share your dictionary today, please?',
            'May I help you carry your dictionary?',
            'How much is your dictionary?',
            'Do you know where my home is?',
          ],
          correctIndex: 0,
          explanation:
            'Jawaban Reno ("Of course! You can share mine...") adalah pemberian izin yang cocok dengan permintaan izin "Could I share your dictionary today, please?".',
          topicTag: 'Dialog Completion',
        },
        {
          id: 'q-eng-expr4-14',
          prompt: 'Which pair of question and response matches CORRECTLY and naturally?',
          options: [
            'Q: "May I open the door?" | A: "Yes, it costs ten thousand rupiahs."',
            'Q: "Can I help you with those bags?" | A: "Yes, please! They are really heavy."',
            'Q: "Could you tell me what time it is?" | A: "No, not at all. Go ahead!"',
            'Q: "Could you help me lift this chair?" | A: "No, thank you. I can manage myself."',
          ],
          correctIndex: 1,
          explanation:
            'Hanya opsi B yang nyambung (menawarkan bantuan -> menerima tawaran). Opsi A (izin dijawab harga), C (tanya jam dijawab izin), dan D (dimintai tolong malah menolak tawaran).',
          topicTag: 'Dialog Logic',
        },
        {
          id: 'q-eng-expr4-15',
          prompt:
            'Dina: "Excuse me, Sir. Do you know if the school bookstore is still open?"\nGuard: "I\'m afraid it closed ten minutes ago, at 2:00 PM. It will open again tomorrow at 7:30 AM."\nDina: "Oh, I see. Thank you for the information, Sir!"\nWhat time did Dina talk to the security guard?',
          options: ['At 1:50 PM', 'At 2:00 PM', 'At 2:10 PM', 'At 7:30 AM'],
          correctIndex: 2,
          explanation:
            'Penjaga berkata toko tutup 10 menit yang lalu pada pukul 2:00 PM ("closed ten minutes ago, at 2:00 PM"), berarti percakapan itu terjadi pada pukul 2:10 PM.',
          topicTag: 'Dialog Inference',
        },
      ],
    },
  ],
};
