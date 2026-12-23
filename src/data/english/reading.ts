import type { Island } from '../../types/game';

const PASSAGE_MOCHI =
  'Mochi is my adorable pet cat. She is a small Persian cat with thick white fur and bright blue eyes. She has a tiny pink nose and a very fluffy tail. Every morning, Mochi loves sitting near the sunny window and chasing little butterflies in the garden. She is very playful, friendly, and likes sleeping on my soft pillow at night.';

const PASSAGE_BOROBUDUR =
  'Borobudur is the largest Buddhist temple in the world. It is located in Magelang, Central Java, Indonesia. Built in the ninth century, the temple has nine stacked platforms topped by a giant central dome. Its grey stone walls are decorated with thousands of detailed relief panels and hundreds of Buddha statues. Every year, many local and foreign tourists visit Borobudur to admire its beauty and watch the sunrise.';

const PASSAGE_MISS_CLARA =
  'Miss Clara is my favorite English teacher at school. She is tall, slim, and always wears round glasses. She has long straight black hair and a warm smile. In class, Miss Clara is patient and creative. She often uses fun games and songs so we can understand English easily. All students love her because she never gets angry when we make mistakes.';

const PASSAGE_ZOO =
  'Last Sunday, my family and I went to Batu Secret Zoo. We left home at 7:00 AM by car and arrived two hours later. First, we saw colorful birds and fed the hungry giraffes with fresh carrots. Then, we watched an exciting animal show and took lots of pictures near the tiger enclosure. Finally, we bought some cute keychains before going home at 4:00 PM. It was an unforgettable holiday!';

const PASSAGE_BREAKFAST =
  'Yesterday morning, I tried to cook breakfast for the first time. My mother was still tired, so I wanted to surprise her. First, I cracked two eggs into a bowl and added a pinch of salt. Next, I heated a little butter in a frying pan and poured the eggs in. Although the omelette broke slightly when I flipped it, it smelled delicious. My mother smiled proudly and said it was the best breakfast ever.';

const PASSAGE_QUIZ =
  'Two weeks ago, our school held an annual English Quiz Competition. I joined the contest with my teammates, Dika and Sari. In the first round, we felt nervous because the questions were tricky. However, we worked together calmly and answered almost every question correctly in the final round. In the end, our team won first place and received a shiny golden trophy. We were overjoyed!';

const PASSAGE_KOMODO =
  'The Komodo dragon is the largest living lizard on Earth. It lives natively on Komodo Island and a few neighboring islands in East Nusa Tenggara, Indonesia. An adult Komodo dragon can grow up to three meters long and weigh around seventy kilograms. It has rough dark scaly skin, sharp claws, and a long forked yellow tongue to smell prey from several kilometers away. Komodo dragons are fierce carnivores that hunt deer and wild pigs. Today, they are protected in Komodo National Park because they are an endangered species.';

const PASSAGE_BROMO =
  'Mount Bromo is one of the most famous active volcanoes in East Java, Indonesia. Standing 2,329 meters above sea level inside Bromo Tengger Semeru National Park, it is surrounded by a vast plain called the Sea of Sand. Every morning before dawn, tourists ride four-wheel-drive jeeps across the misty sand to watch a breathtaking sunrise. Afterward, visitors can hike or ride a horse and climb more than 250 concrete stairs to peer into the smoking crater. Because the mountain air is freezing cold, travelers always wear thick jackets, woolen hats, and scarves.';

const PASSAGE_HASAN =
  'Grandpa Hasan is a 68-year-old carpenter who owns a cozy wooden workshop behind his house. Whenever I step inside, the room smells wonderfully of fresh pine wood and varnish. Neat rows of hammers, saws, measuring tapes, and chisels hang carefully on the wooden wall. Even though his hair is silver and his hands are wrinkled, Grandpa Hasan works with great patience. Every weekend, he carves cute wooden trains and spinning tops to give for free to children in our neighborhood. Everyone admires his kindness and skill.';

const PASSAGE_CAMPING =
  'Last month, my scout troop went camping in Coban Rondo pine forest. On the first afternoon, we pitched our tents and collected dry twigs for a campfire. Suddenly, dark clouds covered the sky and heavy rain poured down for two hours. Water started leaking into our tents, so our scout leader quickly moved us into a wooden shelter nearby. Even though we could not light the campfire, we drank warm ginger tea, sang scout songs, and played riddles together. In the end, the unexpected rain made our friendship even stronger.';

const PASSAGE_SCIENCE_FAIR =
  "Three weeks ago, my partner Kevin and I joined our school's annual Science Fair. We spent a week building a mini robot from cardboard boxes, plastic bottle caps, and a small toy motor. Two days before the fair, one of the robot's wheels snapped while we were testing it on the floor. We felt panicked at first, but we stayed calm and replaced the broken wheel using a stronger plastic lid and hot glue. On competition day, our robot rolled smoothly across the table and picked up paper clips. The judges praised our creativity and awarded us second place!";

const PASSAGE_BOOK_FAIR =
  "Yesterday afternoon, I visited the City Book Fair with my older sister, Maya. The exhibition hall was packed with hundreds of excited visitors. While I was busy reading a colorful encyclopedia about planets, I turned around and realized Maya had disappeared! Instead of crying or running around aimlessly, I remembered my mother's advice. I walked straight to the Information Desk near the main entrance and politely told the staff my sister's name. Five minutes later, an announcement echoed through the speaker, and Maya hurried over looking deeply relieved. That day, I learned how important it is to stay calm in a crowd.";

export const ENGLISH_READING_ISLAND: Island = {
  id: 'eng-reading',
  name: 'Story Bay',
  shortName: 'Reading',
  description: 'Latih pemahaman teks bacaan pendek, ide pokok, dan pesan cerita dalam Bahasa Inggris.',
  landmark: 'Story Bay',
  themeColor: '#0B3954',
  surfaceTint: '#E9F2F8',
  unlockRequirement: {
    requiredIslandId: 'eng-grammar',
    minCompletedLevels: 3,
  },
  levels: [
    {
      id: 'eng-read-1',
      islandId: 'eng-reading',
      order: 1,
      title: 'Level 1: Descriptive Text',
      subtitle: 'Identification, Description & Scanning Teks',
      isPlayable: true,
      rewardCoins: 150,
      monster: {
        name: 'Keeper of Portraits',
        title: 'Guardian of Vivid Details',
        maxHp: 8,
        accentColor: '#0B3954',
      },
      briefingCards: [
        {
          id: 'brief-eng-desc-1',
          title: 'Pengertian & Tujuan (Social Function)',
          summary: [
            '• Descriptive Text adalah teks yang menggambarkan satu orang, hewan, tempat, atau benda secara KHUSUS dan rinci.',
            '• Tujuan utama (Social Function): "To describe a specific person, animal, place, or thing" (menggambarkan ciri fisik, sifat, dan keunikan objek tertentu).',
          ].join('\n'),
          keyTip: 'Tujuan Descriptive Text = To describe a specific person, animal, place, or thing.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-desc-2',
          title: 'Struktur Teks (Generic Structure)',
          summary: [
            'Descriptive Text hanya punya 2 bagian utama:',
            '1. IDENTIFICATION (Paragraf 1): Mengenalkan siapa atau apa objek yang akan diceritakan (nama, lokasi, atau hubungan dengan penulis).',
            '2. DESCRIPTION (Paragraf berikutnya): Menjelaskan ciri-ciri detailnya, seperti bentuk fisik, warna, sifat, kebiasaan, atau bagian-bagiannya.',
          ].join('\n'),
          keyTip: 'Ingat 2 struktur Descriptive Text: Identification (pembuka) -> Description (rincian ciri).',
          energyGain: 33,
        },
        {
          id: 'brief-eng-desc-3',
          title: 'Ciri Bahasa & Trik Menjawab Soal Reading',
          summary: [
            '• Ciri bahasa (Language Features): Memakai Simple Present Tense (is, are, has, lives, likes) dan banyak Kata Sifat / Adjectives (tall, fluffy, ancient, friendly, spacious).',
            '• Trik cepat Olimpiade: Baca pertanyaannya dulu baru cari kata kuncinya di dalam kotak teks (scanning). Perhatikan kata ganti seperti "it", "she", atau "its" mengacu ke siapa!',
          ].join('\n'),
          keyTip: 'Descriptive Text dominan memakai Simple Present Tense dan banyak Adjectives.',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-desc-1',
          passage: PASSAGE_MOCHI,
          prompt: "What color are Mochi's fur and eyes?",
          options: [
            'Black fur and green eyes',
            'White fur and blue eyes',
            'Brown fur and blue eyes',
            'White fur and brown eyes',
          ],
          correctIndex: 1,
          explanation: 'Pada kalimat kedua disebutkan "thick white fur and bright blue eyes" (bulu putih tebal dan mata biru cerah).',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc-2',
          passage: PASSAGE_MOCHI,
          prompt: 'What does Mochi love doing every morning?',
          options: [
            'Sleeping on the soft pillow',
            'Drinking milk in the kitchen',
            'Sitting near the sunny window and chasing butterflies',
            "Playing with the neighbor's dog",
          ],
          correctIndex: 2,
          explanation: 'Kalimat keempat menjelaskan aktivitas pagi Mochi: "Every morning, Mochi loves sitting near the sunny window and chasing little butterflies in the garden."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc-3',
          passage: PASSAGE_MOCHI,
          prompt: 'Based on the text, the word "adorable" in the first sentence is closest in meaning to...',
          options: ['Scary', 'Cute and lovable', 'Lazy', 'Noisy'],
          correctIndex: 1,
          explanation: '"Adorable" artinya menggemaskan/sangat disayangi, yang paling dekat maknanya dengan "cute and lovable".',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-desc-4',
          passage: PASSAGE_BOROBUDUR,
          prompt: 'Where is Borobudur Temple located?',
          options: [
            'In Bali, Indonesia',
            'In Magelang, Central Java',
            'In Surabaya, East Java',
            'In Bandung, West Java',
          ],
          correctIndex: 1,
          explanation: 'Kalimat kedua secara jelas menyebutkan "It is located in Magelang, Central Java, Indonesia."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc-5',
          passage: PASSAGE_BOROBUDUR,
          prompt: 'What decorates the grey stone walls of Borobudur Temple?',
          options: [
            'Colorful glass windows',
            'Thousands of detailed relief panels and hundreds of Buddha statues',
            'Wooden doors and golden roofs',
            'Tall green trees and fountains',
          ],
          correctIndex: 1,
          explanation: 'Pada kalimat keempat tertulis "Its grey stone walls are decorated with thousands of detailed relief panels and hundreds of Buddha statues."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc-6',
          passage: PASSAGE_BOROBUDUR,
          prompt: '"Its grey stone walls are decorated..." The word "Its" in that sentence refers to...',
          options: ['Magelang', 'The tourists', 'Borobudur Temple', 'The sunrise'],
          correctIndex: 2,
          explanation: 'Kata ganti kepemilikan "Its" (miliknya) pada kalimat tersebut mengacu kepada objek utama yang dibahas, yaitu Borobudur Temple.',
          topicTag: 'Pronoun Reference',
        },
        {
          id: 'q-eng-desc-7',
          passage: PASSAGE_MISS_CLARA,
          prompt: 'How does Miss Clara look physically according to the text?',
          options: [
            'Short with curly brown hair',
            'Tall, slim, with round glasses and long straight black hair',
            'Tall with short blonde hair',
            'Slim without glasses and always serious',
          ],
          correctIndex: 1,
          explanation: 'Kalimat kedua dan ketiga menggambarkan ciri fisik Miss Clara: "tall, slim, and always wears round glasses" serta "long straight black hair".',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc-8',
          passage: PASSAGE_MISS_CLARA,
          prompt: 'Why do all the students love Miss Clara?',
          options: [
            'Because she gives them candies every day',
            'Because she never gives any homework',
            'Because she is patient, creative, and never gets angry when students make mistakes',
            'Because she lets them play outside all day',
          ],
          correctIndex: 2,
          explanation: 'Dua kalimat terakhir menjelaskan bahwa Miss Clara sabar, kreatif memakai game dan lagu, dan tidak pernah marah saat murid berbuat salah.',
          topicTag: 'Cause & Reason',
        },
        {
          id: 'q-eng-desc-9',
          passage: PASSAGE_MISS_CLARA,
          prompt: 'What is the main purpose of the text above?',
          options: [
            "To tell a funny story about Miss Clara's holiday",
            "To describe Miss Clara, the writer's favorite English teacher",
            'To explain how to become an English teacher',
            'To invite students to join a singing club',
          ],
          correctIndex: 1,
          explanation: 'Teks tersebut adalah Descriptive Text yang bertujuan mendeskripsikan seseorang secara khusus ("To describe Miss Clara...").',
          topicTag: 'Social Function',
        },
        {
          id: 'q-eng-desc-10',
          prompt: 'What are the two parts of the generic structure of a Descriptive Text?',
          options: [
            'Orientation and Re-orientation',
            'Goal and Steps',
            'Identification and Description',
            'Complication and Resolution',
          ],
          correctIndex: 2,
          explanation: 'Struktur baku Descriptive Text ada 2: Identification (pengenalan objek) dan Description (penjelasan ciri-ciri rinci).',
          topicTag: 'Generic Structure',
        },
        {
          id: 'q-eng-desc-11',
          prompt: 'Which tense is MOSTLY used in a Descriptive Text to state facts and characteristics?',
          options: ['Simple Past Tense', 'Simple Present Tense', 'Simple Future Tense', 'Past Continuous Tense'],
          correctIndex: 1,
          explanation: 'Descriptive Text dominan menggunakan Simple Present Tense karena menggambarkan fakta dan ciri khas yang melekat pada suatu objek.',
          topicTag: 'Language Feature',
        },
        {
          id: 'q-eng-desc-12',
          prompt: 'In a Descriptive Text, the first paragraph that introduces the specific person, place, or thing to be described is called...',
          options: ['Identification', 'Description', 'Conclusion', 'Events'],
          correctIndex: 0,
          explanation: 'Identification adalah bagian pembuka yang memperkenalkan objek spesifik apa yang sedang dideskripsikan.',
          topicTag: 'Generic Structure',
        },
      ],
    },
    {
      id: 'eng-read-2',
      islandId: 'eng-reading',
      order: 2,
      title: 'Level 2: Recount Text',
      subtitle: 'Retelling Past Experiences',
      isPlayable: true,
      rewardCoins: 150,
      monster: {
        name: 'Chronicle Dragon',
        title: 'Guardian of Past Stories',
        maxHp: 8,
        accentColor: '#0369A1',
      },
      briefingCards: [
        {
          id: 'brief-eng-rec-1',
          title: 'Pengertian & Tujuan (Social Function)',
          summary: [
            '• Recount Text adalah teks yang menceritakan kembali pengalaman atau kejadian di MASA LAMPAU secara berurutan (kronologis).',
            '• Tujuan utama (Social Function): "To retell past events or personal experiences in chronological order."',
          ].join('\n'),
          keyTip: 'Tujuan Recount Text = To retell past events / personal experiences secara kronologis.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-rec-2',
          title: '3 Struktur Teks (Generic Structure)',
          summary: [
            '1. ORIENTATION (Pembuka): Mengenalkan siapa (Who), kapan (When), dan di mana (Where) peristiwa terjadi.',
            '2. EVENTS (Rangkaian Kejadian): Menceritakan urutan peristiwa dari awal hingga akhir (First..., Then..., Next..., After that...).',
            '3. RE-ORIENTATION (Penutup): Kesimpulan atau kesan perasaan penulis (Contoh: "It was an unforgettable holiday!").',
          ].join('\n'),
          keyTip: 'Ingat urutan 3 struktur Recount Text: Orientation -> Events -> Re-orientation.',
          energyGain: 33,
        },
        {
          id: 'brief-eng-rec-3',
          title: 'Ciri Bahasa (Language Features)',
          summary: [
            '• Dominan memakai SIMPLE PAST TENSE / Verb 2 (went, saw, cooked, arrived, won, felt).',
            '• Memakai kata penghubung urutan waktu (Time Connectives): First, Then, Next, After that, Finally, In the end.',
            '• Memakai kata ganti orang pertama (I, We) untuk pengalaman pribadi.',
          ].join('\n'),
          keyTip: 'Recount Text dominan memakai Simple Past Tense (Verb 2) dan Time Connectives (First, Then, Finally).',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-rec-1',
          passage: PASSAGE_ZOO,
          prompt: 'What time did the writer and family arrive at Batu Secret Zoo?',
          options: ['At 7:00 AM', 'At 8:00 AM', 'At 9:00 AM', 'At 4:00 PM'],
          correctIndex: 2,
          explanation: 'Mereka berangkat pukul 7:00 AM dan tiba dua jam kemudian ("arrived two hours later"), jadi 7:00 + 2 jam = 9:00 AM.',
          topicTag: 'Inference',
        },
        {
          id: 'q-eng-rec-2',
          passage: PASSAGE_ZOO,
          prompt: 'What did the writer feed to the giraffes?',
          options: ['Sweet bananas', 'Fresh carrots', 'Green apples', 'Fresh fish'],
          correctIndex: 1,
          explanation: 'Kalimat ketiga menyebutkan "fed the hungry giraffes with fresh carrots" (memberi makan jerapah dengan wortel segar).',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-rec-3',
          passage: PASSAGE_ZOO,
          prompt: 'What did they do right BEFORE going home at 4:00 PM?',
          options: [
            'They saw colorful birds',
            'They watched an animal show',
            'They bought some cute keychains',
            'They had breakfast in the car',
          ],
          correctIndex: 2,
          explanation: 'Kalimat kelima menyatakan "Finally, we bought some cute keychains before going home at 4:00 PM."',
          topicTag: 'Sequence of Events',
        },
        {
          id: 'q-eng-rec-4',
          passage: PASSAGE_ZOO,
          prompt: 'The last sentence, "It was an unforgettable holiday!", belongs to which part of a Recount Text?',
          options: ['Orientation', 'Events', 'Re-orientation', 'Identification'],
          correctIndex: 2,
          explanation: 'Kalimat penutup yang berisi kesan dan perasaan penulis terhadap pengalamannya disebut Re-orientation.',
          topicTag: 'Generic Structure',
        },
        {
          id: 'q-eng-rec-5',
          passage: PASSAGE_BREAKFAST,
          prompt: 'Why did the writer try to cook breakfast yesterday morning?',
          options: [
            'Because the writer wanted to enter a cooking contest',
            'Because the mother was still tired and the writer wanted to surprise her',
            'Because there was no bread at home',
            "Because the writer's father asked for eggs",
          ],
          correctIndex: 1,
          explanation: 'Kalimat kedua menjelaskan alasannya: "My mother was still tired, so I wanted to surprise her."',
          topicTag: 'Cause & Reason',
        },
        {
          id: 'q-eng-rec-6',
          passage: PASSAGE_BREAKFAST,
          prompt: 'What happened when the writer flipped the omelette?',
          options: [
            'It burned completely',
            'It fell onto the floor',
            'It broke slightly, but still smelled delicious',
            'It turned very salty',
          ],
          correctIndex: 2,
          explanation: 'Pada kalimat kelima tertulis "Although the omelette broke slightly when I flipped it, it smelled delicious."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-rec-7',
          passage: PASSAGE_BREAKFAST,
          prompt: "How did the writer's mother react to the breakfast?",
          options: [
            'She was disappointed because the omelette broke',
            'She smiled proudly and praised it as the best breakfast ever',
            'She asked the writer to cook noodles instead',
            'She was still sleeping and did not eat it',
          ],
          correctIndex: 1,
          explanation: 'Kalimat terakhir menyebutkan "My mother smiled proudly and said it was the best breakfast ever."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-rec-8',
          passage: PASSAGE_QUIZ,
          prompt: "How many students were in the writer's quiz team altogether?",
          options: ['Two students', 'Three students', 'Four students', 'Five students'],
          correctIndex: 1,
          explanation: 'Penulis ("I") bergabung bersama dua rekan setimnya ("Dika and Sari"), jadi total anggota tim ada 3 siswa (1 + 2 = 3).',
          topicTag: 'Inference',
        },
        {
          id: 'q-eng-rec-9',
          passage: PASSAGE_QUIZ,
          prompt: 'The word "overjoyed" in the last sentence has a similar meaning to...',
          options: ['Very sad', 'Very tired', 'Extremely happy', 'Very angry'],
          correctIndex: 2,
          explanation: '"Overjoyed" artinya sangat gembira/bahagia luar biasa ("extremely happy") karena berhasil memenangkan juara pertama.',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-rec-10',
          prompt: 'What is the main social function (purpose) of a Recount Text?',
          options: [
            'To retell past events or personal experiences in chronological order',
            'To describe the physical appearance of a famous building',
            'To tell readers how to make a cup of tea step by step',
            'To persuade readers to buy a new product',
          ],
          correctIndex: 0,
          explanation: 'Recount Text bertujuan menceritakan kembali kejadian atau pengalaman masa lampau secara berurutan.',
          topicTag: 'Social Function',
        },
        {
          id: 'q-eng-rec-11',
          prompt: 'What is the correct generic structure of a Recount Text from start to finish?',
          options: [
            'Identification - Description',
            'Orientation - Events - Re-orientation',
            'Goal - Materials - Steps',
            'Orientation - Complication - Resolution',
          ],
          correctIndex: 1,
          explanation: 'Struktur Recount Text terdiri dari Orientation (pengenalan waktu/tempat/tokoh), Events (rangkaian peristiwa), dan Re-orientation (penutup/kesan).',
          topicTag: 'Generic Structure',
        },
        {
          id: 'q-eng-rec-12',
          prompt: 'Which tense is predominantly used in a Recount Text?',
          options: ['Simple Present Tense', 'Present Continuous Tense', 'Simple Past Tense', 'Simple Future Tense'],
          correctIndex: 2,
          explanation: 'Karena menceritakan peristiwa yang telah terjadi di masa lalu, Recount Text didominasi oleh Simple Past Tense (Verb 2).',
          topicTag: 'Language Feature',
        },
      ],
    },
    {
      id: 'eng-read-3',
      islandId: 'eng-reading',
      order: 3,
      title: 'Level 3: Descriptive Text II (Olympiad Reading)',
      subtitle: 'Inference, Main Idea & Context Clues',
      isPlayable: true,
      rewardCoins: 160,
      monster: {
        name: 'Mirage Sphinx',
        title: 'Riddler of Hidden Meanings',
        maxHp: 8,
        accentColor: '#0B3954',
      },
      briefingCards: [
        {
          id: 'brief-eng-desc2-1',
          title: 'Membaca Tersirat (Inference) & Main Idea',
          summary: [
            '• Soal Olimpiade jarang hanya menyalin kalimat persis dari teks. Sering muncul pertanyaan:',
            '  - "What is the main idea of the text?" -> Cari topik besar yang merangkum SELURUH paragraf, bukan detail kecil saja.',
            '  - "What can we infer about...?" -> Tarik kesimpulan logis dari petunjuk di teks (misal: "wear thick jackets" -> artinya udaranya sangat dingin).',
          ].join('\n'),
          keyTip: 'Main Idea = topik besar seluruh paragraf; Inference = kesimpulan logis dari petunjuk teks.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-desc2-2',
          title: 'Jebakan "TRUE" vs "NOT TRUE"',
          summary: [
            '• Baca kata kunci dengan sangat teliti!',
            '  - "Which statement is TRUE?" -> Cari 1 pernyataan yang SESUAI isi teks.',
            '  - "Which statement is NOT TRUE / EXCEPT?" -> Cari 1 pernyataan yang SALAH atau tidak sesuai isi teks.',
          ].join('\n'),
          keyTip: 'Waspadai kata NOT TRUE atau EXCEPT: artinya kamu harus mencari pernyataan yang bertentangan dengan teks.',
          energyGain: 33,
        },
        {
          id: 'brief-eng-desc2-3',
          title: 'Menebak Kata Baru & Kata Ganti (Reference)',
          summary: [
            '• Jika ada kosakata baru (misalnya "endangered" atau "breathtaking"), baca 1 kalimat sebelum dan sesudahnya untuk menebak artinya dari konteks.',
            '• Jika ditanya "The word \'he / it / they\' refers to...", mundur ke kalimat sebelumnya untuk mencari subjek yang dimaksud.',
          ].join('\n'),
          keyTip: 'Untuk soal "refers to", selalu cek subjek pada kalimat tepat sebelumnya.',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-desc2-1',
          passage: PASSAGE_KOMODO,
          prompt: 'What is the main idea of the passage above?',
          options: [
            'How to travel safely to East Nusa Tenggara',
            'The physical features, habitat, and diet of the Komodo dragon',
            'The difference between deer and wild pigs in Indonesia',
            'Why lizards like sleeping under warm rocks',
          ],
          correctIndex: 1,
          explanation:
            'Keseluruhan teks membahas ciri fisik, habitat, makanan, dan status perlindungan Komodo dragon secara menyeluruh.',
          topicTag: 'Main Idea',
        },
        {
          id: 'q-eng-desc2-2',
          passage: PASSAGE_KOMODO,
          prompt: 'How does a Komodo dragon detect its prey from several kilometers away?',
          options: [
            'By listening with its huge ears',
            'By climbing tall trees to see far ahead',
            'By using its long forked yellow tongue to smell',
            'By following the sound of the ocean waves',
          ],
          correctIndex: 2,
          explanation:
            'Pada kalimat keempat dijelaskan bahwa Komodo memiliki "a long forked yellow tongue to smell prey from several kilometers away".',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc2-3',
          passage: PASSAGE_KOMODO,
          prompt:
            '"Today, they are protected in Komodo National Park because they are an endangered species." The word "endangered" is closest in meaning to...',
          options: [
            'Easy to find everywhere',
            'At serious risk of disappearing forever',
            'Very friendly as a house pet',
            'Able to live underwater',
          ],
          correctIndex: 1,
          explanation:
            '"Endangered" berarti terancam punah (berisiko hilang selamanya), itulah sebabnya mereka dilindungi di taman nasional.',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-desc2-4',
          passage: PASSAGE_KOMODO,
          prompt: 'Which of the following statements is TRUE according to the text?',
          options: [
            'Komodo dragons are carnivores that hunt deer and wild pigs.',
            'Komodo dragons live natively on the island of Sumatra.',
            'Komodo dragons have smooth white skin and short tails.',
            'Adult Komodo dragons usually weigh less than five kilograms.',
          ],
          correctIndex: 0,
          explanation:
            'Teks menyebutkan "Komodo dragons are fierce carnivores that hunt deer and wild pigs." Opsi lain bertentangan dengan fakta teks.',
          topicTag: 'True / False',
        },
        {
          id: 'q-eng-desc2-5',
          passage: PASSAGE_BROMO,
          prompt: 'Why do travelers always wear thick jackets, woolen hats, and scarves at Mount Bromo?',
          options: [
            'Because the sun is very hot at dawn',
            'Because the mountain air there is freezing cold',
            'Because the national park rules require uniforms',
            'Because it rains heavily every single hour',
          ],
          correctIndex: 1,
          explanation: 'Kalimat terakhir menjelaskan alasannya secara langsung: "Because the mountain air is freezing cold..."',
          topicTag: 'Cause & Reason',
        },
        {
          id: 'q-eng-desc2-6',
          passage: PASSAGE_BROMO,
          prompt: "How do visitors reach the top edge of Mount Bromo's smoking crater?",
          options: [
            'By driving their jeeps straight into the crater',
            'By taking a cable car over the trees',
            'By climbing more than 250 concrete stairs',
            'By swimming across a cold lake',
          ],
          correctIndex: 2,
          explanation: 'Pada kalimat keempat tertulis "climb more than 250 concrete stairs to peer into the smoking crater."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc2-7',
          passage: PASSAGE_BROMO,
          prompt: 'The word "breathtaking" in "watch a breathtaking sunrise" has a similar meaning to...',
          options: [
            'Extremely beautiful and amazing',
            'Boring and ordinary',
            'Difficult to breathe because of dust',
            'Dark and frightening',
          ],
          correctIndex: 0,
          explanation:
            '"Breathtaking" adalah ungkapan untuk pemandangan yang sangat indah dan memukau ("extremely beautiful and amazing").',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-desc2-8',
          passage: PASSAGE_BROMO,
          prompt: 'Which statement is NOT TRUE based on the text?',
          options: [
            'Mount Bromo is located in East Java, Indonesia.',
            'The volcano stands 2,329 meters above sea level.',
            'Mount Bromo is surrounded by a plain called the Sea of Sand.',
            'Mount Bromo is an extinct mountain that no longer produces smoke.',
          ],
          correctIndex: 3,
          explanation:
            'Pernyataan D SALAH karena teks menyatakan Mount Bromo adalah gunung berapi aktif ("active volcano") dengan kawah yang berasap ("smoking crater").',
          topicTag: 'True / False',
        },
        {
          id: 'q-eng-desc2-9',
          passage: PASSAGE_HASAN,
          prompt: "What can we infer about Grandpa Hasan's personality from the passage?",
          options: [
            'He is impatient and dislikes noisy children.',
            'He is organized, patient, and generous.',
            'He only makes toys to sell at high prices.',
            'He prefers working inside a modern factory.',
          ],
          correctIndex: 1,
          explanation:
            'Dari petunjuk alat yang tersusun rapi ("neat rows"), bekerja sabar ("great patience"), dan memberi mainan gratis ke anak tetangga ("give for free"), kita bisa menyimpulkan ia rapi, sabar, dan dermawan.',
          topicTag: 'Inference',
        },
        {
          id: 'q-eng-desc2-10',
          passage: PASSAGE_HASAN,
          prompt: '"...he carves cute wooden trains and spinning tops..." The word "he" in this sentence refers to...',
          options: ['Grandpa Hasan', 'The writer', "A neighbor's child", 'The toy seller'],
          correctIndex: 0,
          explanation: 'Subjek yang dibicarakan pada kalimat sebelumnya dan yang ahli mengukir kayu adalah Grandpa Hasan.',
          topicTag: 'Pronoun Reference',
        },
        {
          id: 'q-eng-desc2-11',
          passage: PASSAGE_HASAN,
          prompt: "What does Grandpa Hasan's workshop smell like?",
          options: [
            'Freshly baked bread and honey',
            'Wet grass and rainwater',
            'Fresh pine wood and varnish',
            'Paint and old paper',
          ],
          correctIndex: 2,
          explanation: 'Pada kalimat kedua disebutkan "the room smells wonderfully of fresh pine wood and varnish."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-desc2-12',
          passage: PASSAGE_HASAN,
          prompt:
            'The very first sentence, "Grandpa Hasan is a 68-year-old carpenter who owns a cozy wooden workshop behind his house," serves as which part of a Descriptive Text?',
          options: ['Identification', 'Orientation', 'Re-orientation', 'Complication'],
          correctIndex: 0,
          explanation:
            'Kalimat pembuka yang mengenalkan sosok dan tempat spesifik yang akan dideskripsikan adalah bagian Identification pada Descriptive Text.',
          topicTag: 'Generic Structure',
        },
      ],
    },
    {
      id: 'eng-read-4',
      islandId: 'eng-reading',
      order: 4,
      title: 'Level 4: Recount Text II (Boss)',
      subtitle: 'Boss Story Bay • Olympiad Reading Comprehension',
      isPlayable: true,
      rewardCoins: 230,
      monster: {
        name: 'Emperor of Chronicles',
        title: 'Boss Story Bay',
        maxHp: 8,
        accentColor: '#991B1B',
      },
      briefingCards: [
        {
          id: 'brief-eng-rec2-1',
          title: 'Menentukan Urutan Kejadian (Sequence of Events)',
          summary: [
            '• Soal Olimpiade Recount sering menanyakan: "Which event happened FIRST / LAST?" atau "What did they do right AFTER...?"',
            '• Tandai kata penghubung urutan: First, Initially, Then, Suddenly, Before, After that, Finally, In the end.',
          ].join('\n'),
          keyTip: 'Ikuti kata penanda waktu (First, Then, Finally) untuk mengurutkan kejadian dengan tepat.',
          energyGain: 34,
        },
        {
          id: 'brief-eng-rec2-2',
          title: 'Menentukan Judul & Pesan Moral (Best Title & Lesson)',
          summary: [
            '• Best Title (Judul Terbaik): harus mencakup inti seluruh cerita secara ringkas (bukan cuma detail satu kalimat).',
            '• Perhatikan bagian akhir (Re-orientation) karena biasanya menyimpan perasaan penulis ("relieved", "proud", "grateful") dan pelajaran yang dipetik dari pengalaman itu.',
          ].join('\n'),
          keyTip: 'Kalimat penutup (Re-orientation) biasanya memuat perasaan akhir dan pelajaran dari cerita.',
          energyGain: 33,
        },
        {
          id: 'brief-eng-rec2-3',
          title: 'Cek Sebab-Akibat (Cause and Effect)',
          summary: [
            '• Cari kata kunci sebab-akibat di dalam bacaan: because, so, therefore, since, even though (meskipun).',
            '• Contoh: "Water leaked into our tent, SO our leader moved us..." -> Sebab: tenda bocor; Akibat: pindah ke pendopo kayu.',
          ].join('\n'),
          keyTip: 'Hubungkan kata "because" (sebab) dan "so" (akibat) agar tidak keliru menjawab pertanyaan "Why".',
          energyGain: 33,
        },
      ],
      questions: [
        {
          id: 'q-eng-rec2-1',
          passage: PASSAGE_CAMPING,
          prompt: 'Why did the scout leader move the troop into a wooden shelter?',
          options: [
            'Because wild animals entered the campsite',
            'Because heavy rain poured down and water leaked into their tents',
            'Because they forgot to bring their tents from school',
            'Because the ginger tea was only sold inside the shelter',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat keempat menjelaskan sebab-akibatnya: "Water started leaking into our tents, so our scout leader quickly moved us into a wooden shelter nearby."',
          topicTag: 'Cause & Effect',
        },
        {
          id: 'q-eng-rec2-2',
          passage: PASSAGE_CAMPING,
          prompt: 'What activities did the scouts do inside the wooden shelter?',
          options: [
            'They built a huge campfire and roasted corn',
            'They went straight to sleep without talking',
            'They drank warm ginger tea, sang scout songs, and played riddles',
            'They packed their bags and walked home in the rain',
          ],
          correctIndex: 2,
          explanation:
            'Pada kalimat kelima tertulis "we drank warm ginger tea, sang scout songs, and played riddles together."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-rec2-3',
          passage: PASSAGE_CAMPING,
          prompt: 'What is the BEST title for the passage above?',
          options: [
            'A Memorable Rainy Camping Trip',
            'How to Make Warm Ginger Tea',
            'The History of Coban Rondo Forest',
            'Buying a Brand New Camping Tent',
          ],
          correctIndex: 0,
          explanation:
            'Judul "A Memorable Rainy Camping Trip" merangkum keseluruhan cerita kemah hujan yang tetap berkesan bagi penulis.',
          topicTag: 'Best Title',
        },
        {
          id: 'q-eng-rec2-4',
          passage: PASSAGE_CAMPING,
          prompt: 'Based on the last sentence, how did the writer feel about the camping trip overall?',
          options: [
            'Regretful because the rain ruined everything',
            'Grateful and positive because it strengthened their friendship',
            'Angry at the scout leader for choosing the forest',
            'Scared to ever go camping again',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat penutup (Re-orientation) "the unexpected rain made our friendship even stronger" menunjukkan kesan positif dan bersyukur.',
          topicTag: 'Inference',
        },
        {
          id: 'q-eng-rec2-5',
          passage: PASSAGE_SCIENCE_FAIR,
          prompt: 'What problem did the writer and Kevin face two days before the Science Fair?',
          options: [
            'They lost their cardboard boxes at school',
            "One of their robot's wheels snapped during testing",
            'Their toy motor ran out of batteries on stage',
            'Kevin caught a cold and could not attend',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat ketiga menyebutkan masalah mereka: "Two days before the fair, one of the robot\'s wheels snapped while we were testing it on the floor."',
          topicTag: 'Specific Detail',
        },
        {
          id: 'q-eng-rec2-6',
          passage: PASSAGE_SCIENCE_FAIR,
          prompt: 'How did the writer and Kevin fix their robot?',
          options: [
            'By buying an expensive metal robot from a store',
            'By removing all the wheels so the robot could slide',
            'By replacing the broken wheel with a stronger plastic lid and hot glue',
            'By asking the judges to give them extra time',
          ],
          correctIndex: 2,
          explanation:
            'Pada kalimat keempat dijelaskan "we stayed calm and replaced the broken wheel using a stronger plastic lid and hot glue."',
          topicTag: 'Problem & Solution',
        },
        {
          id: 'q-eng-rec2-7',
          passage: PASSAGE_SCIENCE_FAIR,
          prompt: 'The word "snapped" in "one of the robot\'s wheels snapped" is closest in meaning to...',
          options: ['Broke suddenly', 'Spun very fast', 'Shone brightly', 'Grew larger'],
          correctIndex: 0,
          explanation: '"Snapped" dalam konteks roda mainan berarti patah tiba-tiba ("broke suddenly").',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-rec2-8',
          passage: PASSAGE_SCIENCE_FAIR,
          prompt: 'Which event happened FIRST in the story?',
          options: [
            'They built a mini robot from recycled materials and a toy motor.',
            'The judges awarded them second place.',
            'They fixed the wheel using a plastic lid and hot glue.',
            'The robot picked up paper clips smoothly on competition day.',
          ],
          correctIndex: 0,
          explanation:
            'Urutan kronologisnya: (1) membangun robot selama seminggu -> (2) roda patah -> (3) memperbaiki dengan tutup plastik -> (4) demo di hari lomba dan juara 2.',
          topicTag: 'Sequence of Events',
        },
        {
          id: 'q-eng-rec2-9',
          passage: PASSAGE_BOOK_FAIR,
          prompt: 'What was the writer doing right before realizing Maya was gone?',
          options: [
            'Buying snacks near the entrance',
            'Reading a colorful encyclopedia about planets',
            'Talking to the security guard',
            'Waiting outside in the parking lot',
          ],
          correctIndex: 1,
          explanation:
            'Kalimat ketiga menyebutkan "While I was busy reading a colorful encyclopedia about planets, I turned around and realized Maya had disappeared!"',
          topicTag: 'Sequence of Events',
        },
        {
          id: 'q-eng-rec2-10',
          passage: PASSAGE_BOOK_FAIR,
          prompt: 'What smart action did the writer take after getting separated from Maya?',
          options: [
            'Running outside into the street to search for her',
            'Crying loudly next to the bookshelf',
            'Walking straight to the Information Desk and asking the staff for help',
            'Going home alone by bus',
          ],
          correctIndex: 2,
          explanation:
            'Penulis mengikuti nasihat ibunya dengan langsung menuju Information Desk dan meminta bantuan petugas membuat pengumuman.',
          topicTag: 'Problem & Solution',
        },
        {
          id: 'q-eng-rec2-11',
          passage: PASSAGE_BOOK_FAIR,
          prompt: '"The exhibition hall was packed with hundreds of excited visitors." The word "packed" means...',
          options: ['Completely empty', 'Very crowded and full', 'Closed for repairs', 'Quiet and dark'],
          correctIndex: 1,
          explanation: '"Packed with..." berarti penuh sesak atau sangat ramai oleh pengunjung ("very crowded and full").',
          topicTag: 'Vocabulary in Context',
        },
        {
          id: 'q-eng-rec2-12',
          passage: PASSAGE_BOOK_FAIR,
          prompt: 'What important lesson did the writer learn from the experience?',
          options: [
            'Stay calm and ask official staff for help if separated in a crowded place',
            'Never read books about planets at a book fair',
            'Always run as fast as possible when looking for someone',
            'Avoid visiting book fairs on weekends',
          ],
          correctIndex: 0,
          explanation:
            'Kalimat penutup teks menegaskan bahwa tetap tenang di keramaian dan meminta bantuan petugas resmi adalah kunci keselamatan saat terpisah.',
          topicTag: 'Moral / Lesson',
        },
      ],
    },
  ],
};
