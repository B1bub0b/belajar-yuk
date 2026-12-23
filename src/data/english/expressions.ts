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
    minCompletedLevels: 1,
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
      title: 'Level 3: Offering Help and Asking for Help (Final Boss)',
      subtitle: 'Final Boss Dialog Harbor • Menawarkan & Meminta Bantuan',
      isPlayable: true,
      rewardCoins: 250,
      monster: {
        name: 'Grand Dialog Kraken',
        title: 'Final Boss Dialog Harbor',
        maxHp: 8,
        accentColor: '#991B1B',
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
  ],
};
