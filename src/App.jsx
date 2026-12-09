import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Award,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Volume2,
  RotateCw,
  ChevronRight,
  ChevronLeft,
  Star,
  Flame,
  Trophy,
  Send,
  GraduationCap,
  LayoutDashboard,
  Layers,
  HelpCircle,
  Check,
  X,
  RefreshCw,
  Moon,
  Sun,
  Compass,
  Heart,
  Mic,
  MicOff,
  BarChart3,
  ExternalLink,
  BookMarked,
  Search
} from 'lucide-react';

// ============================================================================
// PILAR KURIKULUM BERBASIS CINTA (KBC) KEMENTERIAN AGAMA RI
// ============================================================================
const LOVE_PILLARS = {
  ALLAH: {
    id: "ALLAH",
    label: "Cinta Allah & Rasul-Nya",
    enLabel: "Love of Allah & His Messenger",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: "🕌",
    desc: "Menumbuhkan keimanan, ketakwaan, dan akhlak mulia dalam berbahasa."
  },
  ILMU: {
    id: "ILMU",
    label: "Cinta Ilmu",
    enLabel: "Love of Knowledge",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    icon: "📚",
    desc: "Semangat rasa ingin tahu, literasi global, dan berpikir kritis."
  },
  LINGKUNGAN: {
    id: "LINGKUNGAN",
    label: "Cinta Lingkungan",
    enLabel: "Love of Environment (Ecoteology)",
    badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
    icon: "🌿",
    desc: "Merawat alam semesta dan menjaga kebersihan madrasah sebagai wujud syukur."
  },
  SESAMA: {
    id: "SESAMA",
    label: "Cinta Diri & Sesama",
    enLabel: "Love of Self & Humanity",
    badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
    icon: "🤝",
    desc: "Empati, toleransi, anti-perundungan, dan kasih sayang kepada sesama."
  },
  TANAH_AIR: {
    id: "TANAH_AIR",
    label: "Cinta Tanah Air",
    enLabel: "Love of Homeland",
    badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
    icon: "🇮🇩",
    desc: "Bangga terhadap budaya Pasuruan, Nusantara, dan moderasi beragama."
  }
};

// ============================================================================
// DATA KURIKULUM MERDEKA & KURIKULUM BERBASIS CINTA MTsN 2 PASURUAN
// ============================================================================
const CURRICULUM_DATA = {
  7: {
    title: "Kelas 7 (Fase D - Awal)",
    subtitle: "Integrasi Kurikulum Merdeka & Kurikulum Berbasis Cinta (KBC) Kemenag.",
    materials: [
      {
        id: "7-1",
        pillar: "SESAMA",
        title: "Greeting, Empathy & Kind Introduction",
        indoTitle: "Sapaan Penuh Kasih, Empati & Perkenalan Diri",
        icon: "🤝",
        summary: "Menyapa teman dan guru dengan santun, menghargai perbedaan, serta membangun persahabatan tanpa perundungan (anti-bullying).",
        explanation: "Dalam Kurikulum Berbasis Cinta, menyapa orang lain adalah bentuk menebar kasih sayang dan salam kedamaian. Kita menggunakan Simple Present Tense dengan ekspresi yang ramah, inklusif, dan penuh empati.",
        loveReflection: "Setiap sapaan hangat dan senyuman kepada teman di MTsN 2 Pasuruan adalah sedekah dan wujud Cinta Sesama Manusia.",
        madrasahExamples: [
          {
            en: "Assalamu'alaikum, Good morning Ustadz Ahmad. May Allah bless your day!",
            id: "Assalamu'alaikum, Selamat pagi Ustadz Ahmad. Semoga Allah memberkahi harimu!"
          },
          {
            en: "Hello friends! My name is Aisyah from Pasuruan. I love helping my classmates.",
            id: "Halo teman-teman! Nama saya Aisyah dari Pasuruan. Saya senang membantu teman sekelas."
          },
          {
            en: "You are a great friend! Let's study together and support each other.",
            id: "Kamu teman yang hebat! Mari belajar bersama dan saling mendukung."
          }
        ],
        keyPoints: [
          "Tebar salam & empati: 'How are you feeling today?', 'I am happy to help you.'",
          "Gunakan 'Nice to meet you' dengan senyuman ramah saat berkenalan.",
          "Hindari kata-kata yang menyakiti; gunakan Bahasa Inggris untuk mengapresiasi teman."
        ]
      },
      {
        id: "7-2",
        pillar: "ALLAH",
        title: "Daily Worship & Loving Routine",
        indoTitle: "Ibadah Harian & Rutinitas Penuh Cinta kepada Allah",
        icon: "🕌",
        summary: "Menceritakan kebiasaan ibadah harian dan bakti kepada orang tua menggunakan Simple Present Tense.",
        explanation: "Untuk menceritakan rutinitas ibadah dan kebaikan harian yang dilakukan dengan ikhlas, kita menggunakan kata kerja bentuk pertama (Verb 1). Tambahkan -s/-es pada kata kerja jika subjeknya He, She, atau It.",
        loveReflection: "Menjalankan shalat tepat waktu dan menghormati orang tua adalah bukti nyata Cinta Allah dan Rasul-Nya dalam keseharian siswa madrasah.",
        madrasahExamples: [
          {
            en: "I always wake up at 4:00 AM to perform Fajr prayer and recite the Holy Quran with love.",
            id: "Saya selalu bangun pukul 04.00 pagi untuk shalat Subuh dan mengaji Al-Qur'an dengan penuh cinta."
          },
          {
            en: "Fatimah kisses her parents' hands before going to MTsN 2 Pasuruan every morning.",
            id: "Fatimah mencium tangan kedua orang tuanya sebelum berangkat ke MTsN 2 Pasuruan setiap pagi."
          },
          {
            en: "We pray Dzuhur in congregation at the madrasah mosque.",
            id: "Kami shalat Dzuhur berjamaah di masjid madrasah."
          }
        ],
        keyPoints: [
          "Adverbs of frequency: Always (selalu), Usually (biasanya), Often (sering).",
          "Subjek I/You/We/They + Verb 1 (contoh: I pray, We respect).",
          "Subjek He/She/It + Verb 1 + s/es (contoh: He prays, She helps)."
        ]
      },
      {
        id: "7-3",
        pillar: "LINGKUNGAN",
        title: "Descriptive Text: Green & Clean Madrasah",
        indoTitle: "Teks Deskriptif: Madrasah Hijau & Cinta Lingkungan",
        icon: "🌿",
        summary: "Mendeskripsikan keindahan alam, taman madrasah, dan kepedulian terhadap kelestarian lingkungan (Ekoteologi).",
        explanation: "Descriptive Text menggambarkan objek secara spesifik melalui Identification dan Description. Melalui pilar Cinta Lingkungan, siswa diajak mensyukuri ciptaan Allah dengan menjaga kebersihan dan penghijauan MTsN 2 Pasuruan.",
        loveReflection: "Menjaga kebersihan kelas dan merawat tanaman di madrasah adalah bagian dari iman dan wujud Cinta Lingkungan.",
        madrasahExamples: [
          {
            en: "Our madrasah garden is very green, shady, and peaceful because students water the plants every day.",
            id: "Taman madrasah kami sangat hijau, teduh, dan damai karena siswa menyiram tanaman setiap hari."
          },
          {
            en: "Al-Ikhlas Mosque is clean and comfortable. Everyone keeps the environment free from plastic waste.",
            id: "Masjid Al-Ikhlas bersih dan nyaman. Semua orang menjaga lingkungan bebas dari sampah plastik."
          }
        ],
        keyPoints: [
          "Struktur Teks: 1. Identification (pengenalan), 2. Description (ciri-ciri).",
          "Kosakata Ekoteologi: green (hijau), clean (bersih), shady (teduh), eco-friendly (ramah lingkungan).",
          "Menggunakan Simple Present Tense untuk menggambarkan fakta keindahan alam."
        ]
      }
    ],
    flashcards: [
      { id: "fc7-1", en: "Compassion", indo: "Kasih Sayang / Welas Asih", phonetic: "/kəmˈpæʃ.ən/", example: "Islam teaches us to show compassion to all living creatures." },
      { id: "fc7-2", en: "Respect", indo: "Menghormati / Menghargai", phonetic: "/rɪˈspekt/", example: "We must respect our teachers, parents, and friends." },
      { id: "fc7-3", en: "Eco-friendly", indo: "Ramah Lingkungan", phonetic: "/ˌiː.kəʊˈfrend.li/", example: "Bringing a tumbler to school is an eco-friendly habit." },
      { id: "fc7-4", en: "Gratitude", indo: "Rasa Syukur", phonetic: "/ˈɡræt.ɪ.tʃuːd/", example: "We express our gratitude to Allah by saying Alhamdulillah." },
      { id: "fc7-5", en: "Kindness", indo: "Kebaikan Hati", phonetic: "/ˈkaɪnd.nəs/", example: "A small act of kindness can brighten someone's day." },
      { id: "fc7-6", en: "Harmony", indo: "Kerukunan / Keharmonisan", phonetic: "/ˈhɑː.mə.ni/", example: "Students at MTsN 2 Pasuruan live together in harmony." }
    ],
    quizzes: [
      {
        id: "q7-1",
        question: "Teman sekelasmu terlihat sedih karena lupa membawa buku pelajaran. Ungkapan 'Cinta Sesama' (empati) mana yang paling tepat kamu ucapkan?",
        options: [
          "Why did you forget your book? That is careless.",
          "Don't worry, friend. Let's share my book and read together!",
          "Good afternoon, see you tomorrow.",
          "I have a new book in my bag."
        ],
        correct: 1,
        explanation: "Pilar Cinta Diri & Sesama mengajarkan empati dan tolong-menolong. Menawarkan untuk berbagi buku adalah sikap penuh kasih sayang."
      },
      {
        id: "q7-2",
        question: "Lengkapi kalimat rutin berikut: 'Ahmad ... the plants in the madrasah garden every morning as a sign of love for nature.'",
        options: ["water", "watering", "waters", "watered"],
        correct: 2,
        explanation: "Subjek 'Ahmad' adalah orang ketiga tunggal (He) dalam Simple Present Tense, sehingga kata kerja 'water' ditambah '-s' menjadi 'waters'."
      },
      {
        id: "q7-3",
        question: "Dalam Kurikulum Berbasis Cinta (KBC), menjaga kebersihan taman sekolah dan mengurangi sampah plastik mencerminkan pilar...",
        options: ["Cinta Lingkungan", "Cinta Olahraga", "Cinta Teknologi", "Cinta Perjalanan"],
        correct: 0,
        explanation: "Merawat alam dan menjaga kebersihan madrasah merupakan wujud nyata dari pilar Cinta Lingkungan (Ekoteologi)."
      },
      {
        id: "q7-4",
        question: "Apa arti dari kata 'Compassion' dalam kalimat: 'Prophet Muhammad (PBUH) treated everyone with great compassion'?",
        options: ["Kemarahan", "Kasih sayang / Welas asih", "Kesombongan", "Ketakutan"],
        correct: 1,
        explanation: "'Compassion' berarti kasih sayang yang mendalam atau welas asih terhadap sesama."
      }
    ]
  },
  8: {
    title: "Kelas 8 (Fase D - Menengah)",
    subtitle: "Integrasi Kurikulum Merdeka & Kurikulum Berbasis Cinta (KBC) Kemenag.",
    materials: [
      {
        id: "8-1",
        pillar: "TANAH_AIR",
        title: "Simple Past Tense: Heroes & Heritage of Pasuruan",
        indoTitle: "Simple Past Tense: Pahlawan & Warisan Budaya Pasuruan",
        icon: "🇮🇩",
        summary: "Mengenang perjuangan para ulama, pahlawan kemerdekaan, dan sejarah daerah Pasuruan di masa lampau.",
        explanation: "Simple Past Tense menggunakan kata kerja bentuk kedua (Verb 2) untuk menceritakan peristiwa sejarah di masa lalu. Mempelajari jasa pahlawan dan ulama Nusantara menumbuhkan rasa Cinta Tanah Air.",
        loveReflection: "Hubbul Wathan Minal Iman (Cinta Tanah Air adalah bagian dari iman). Menghargai sejarah Pasuruan dan Indonesia memperkuat jati diri santri madrasah.",
        madrasahExamples: [
          {
            en: "Indonesian heroes and scholars fought bravely to defend our beloved homeland.",
            id: "Para pahlawan dan ulama Indonesia berjuang dengan gagah berani membela tanah air tercinta."
          },
          {
            en: "Last month, our class visited a historical site in Pasuruan to learn about local heritage.",
            id: "Bulan lalu, kelas kami mengunjungi situs bersejarah di Pasuruan untuk mempelajari warisan lokal."
          }
        ],
        keyPoints: [
          "Time signals: Yesterday, last month, in 1945, long time ago.",
          "Kalimat Positif: Subject + Verb 2 (fought, visited, defended).",
          "Kalimat Negatif & Tanya menggunakan 'did not' / 'Did' + Verb 1."
        ]
      },
      {
        id: "8-2",
        pillar: "SESAMA",
        title: "Recount Text: Social Charity & Community Service",
        indoTitle: "Teks Recount: Pengalaman Bakti Sosial & Berbagi",
        icon: "🤝",
        summary: "Menceritakan kembali pengalaman kegiatan sosial, berbagi takjil, atau membantu sesama secara kronologis.",
        explanation: "Recount Text memiliki struktur Orientation, Events, dan Re-orientation. Melalui kegiatan bakti sosial madrasah, siswa belajar merasakan kebahagiaan saat meringankan beban sesama.",
        loveReflection: "Tangan di atas lebih baik daripada tangan di bawah. Berbagi pengalaman kebaikan menginspirasi orang lain untuk menebar cinta kasih.",
        madrasahExamples: [
          {
            en: "During Ramadan, MTsN 2 Pasuruan students distributed free meals to the local community.",
            id: "Selama bulan Ramadhan, siswa MTsN 2 Pasuruan membagikan makanan berbuka gratis kepada masyarakat sekitar."
          },
          {
            en: "Finally, we felt deeply grateful because we could share happiness with our neighbors.",
            id: "Akhirnya, kami merasa sangat bersyukur karena dapat berbagi kebahagiaan dengan tetangga sekitar."
          }
        ],
        keyPoints: [
          "Struktur: Orientation -> Events -> Re-orientation.",
          "Kata penghubung urutan waktu: First, Next, Then, After that, Finally.",
          "Gunakan kata sifat yang menggambarkan perasaan positif: grateful, touched, joyful."
        ]
      },
      {
        id: "8-3",
        pillar: "ALLAH",
        title: "Narrative Text: Stories of Prophetic Love & Wisdom",
        indoTitle: "Teks Naratif: Kisah Kasih Sayang & Hikmah Teladan",
        icon: "📖",
        summary: "Memetik pesan moral (moral value) tentang kejujuran, pemaafan, dan cinta kasih dari kisah-kisah inspiratif.",
        explanation: "Narrative Text menyajikan rangkaian cerita (Orientation, Complication, Resolution) yang sarat hikmah. Kisah keteladanan mengajarkan kita untuk membalas keburukan dengan kebaikan.",
        loveReflection: "Sifat pemaaf dan jujur adalah pancaran Cinta kepada Allah dan Rasul-Nya yang membawa kedamaian bagi seluruh alam (Rahmatan lil 'Alamin).",
        madrasahExamples: [
          {
            en: "Even though the neighbor treated him unkindly, the wise man visited and cared for him when he fell sick.",
            id: "Meskipun tetangganya memperlakukannya dengan kurang baik, pria bijak itu menjenguk dan merawatnya saat ia jatuh sakit."
          },
          {
            en: "The moral value is that true love and forgiveness can melt even the hardest heart.",
            id: "Pesan moralnya adalah cinta sejati dan sifat pemaaf mampu meluluhkan hati yang paling keras sekalipun."
          }
        ],
        keyPoints: [
          "Struktur: Orientation -> Complication -> Resolution -> Moral Value.",
          "Fokus pada nilai-nilai akhlakul karimah: honesty, forgiveness, patience.",
          "Menggunakan Simple Past Tense dan Action Verbs."
        ]
      }
    ],
    flashcards: [
      { id: "fc8-1", en: "Homeland", indo: "Tanah Air / Kampung Halaman", phonetic: "/ˈhəʊm.lænd/", example: "Loving our homeland is part of a believer's faith." },
      { id: "fc8-2", en: "Forgiveness", indo: "Pemaafan / Ampunan", phonetic: "/fəˈɡɪv.nəs/", example: "Forgiveness brings peace to our hearts and relationships." },
      { id: "fc8-3", en: "Generosity", indo: "Kedermawanan", phonetic: "/ˌdʒen.əˈrɒs.ə.ti/", example: "The students showed great generosity during the charity drive." },
      { id: "fc8-4", en: "Tolerance", indo: "Toleransi / Tenggang Rasa", phonetic: "/ˈtɒl.ər.əns/", example: "Indonesia is famous for its religious tolerance and unity." },
      { id: "fc8-5", en: "Heritage", indo: "Warisan Budaya / Sejarah", phonetic: "/ˈher.ɪ.tɪdʒ/", example: "We must preserve the rich cultural heritage of Pasuruan." },
      { id: "fc8-6", en: "Sincere", indo: "Tulus / Ikhlas", phonetic: "/sɪnˈsɪər/", example: "A sincere intention makes every good deed valuable." }
    ],
    quizzes: [
      {
        id: "q8-1",
        question: "Ubah kata kerja dalam kurung ke bentuk Simple Past Tense: 'Our heroes (defend) Indonesia's independence with great love for the homeland.'",
        options: ["defend", "defends", "defended", "defending"],
        correct: 2,
        explanation: "Peristiwa kemerdekaan terjadi di masa lampau, sehingga menggunakan bentuk Verb 2 dari 'defend' yaitu 'defended'."
      },
      {
        id: "q8-2",
        question: "Dalam Narrative Text bertema akhlak mulia, bagian akhir yang berisi pelajaran hidup atau hikmah cerita disebut...",
        options: ["Complication", "Moral Value / Coda", "Orientation", "Ingredients"],
        correct: 1,
        explanation: "Moral Value (Coda) adalah pesan moral atau hikmah yang dapat dipetik dan diamalkan oleh pembaca."
      },
      {
        id: "q8-3",
        question: "Ungkapan terkenal 'Hubbul Wathan Minal Iman' dalam Bahasa Inggris bermakna...",
        options: [
          "Cleanliness is part of faith",
          "Love of the homeland is part of faith",
          "Seeking knowledge is obligatory",
          "Honesty is the best policy"
        ],
        correct: 1,
        explanation: "'Hubbul Wathan Minal Iman' berarti Cinta Tanah Air adalah bagian dari iman ('Love of the homeland is part of faith')."
      },
      {
        id: "q8-4",
        question: "Manakah kalimat Recount Text yang mencerminkan pilar Cinta Sesama?",
        options: [
          "Yesterday, we donated books and clothes to the orphanage with joy.",
          "We threw our plastic bottles into the river.",
          "I ignored my friend when he needed help.",
          "Tomorrow we will go to the beach."
        ],
        correct: 0,
        explanation: "Menyumbangkan buku dan pakaian ke panti asuhan ('donated books and clothes to the orphanage') adalah bentuk nyata kepedulian dan Cinta Sesama."
      }
    ]
  },
  9: {
    title: "Kelas 9 (Fase D - Lanjut)",
    subtitle: "Integrasi Kurikulum Merdeka & Kurikulum Berbasis Cinta (KBC) Kemenag.",
    materials: [
      {
        id: "9-1",
        pillar: "LINGKUNGAN",
        title: "Procedure Text: Eco-Green & Zero Waste Actions",
        indoTitle: "Teks Prosedur: Aksi Hijau & Pengolahan Sampah Madrasah",
        icon: "🌱",
        summary: "Menyusun panduan langkah demi langkah membuat kompos organik atau kerajinan daur ulang untuk mencintai bumi.",
        explanation: "Procedure Text menggunakan Imperative Verbs (kalimat perintah) dan Sequence Adverbs (First, Next, Then, Finally). Melalui pilar Cinta Lingkungan, siswa diajak menciptakan solusi nyata menjaga kelestarian alam.",
        loveReflection: "Manusia adalah Khalifah fil Ardh (pemimpin di bumi) yang bertugas merawat, bukan merusak alam semesta.",
        madrasahExamples: [
          {
            en: "How to Make Organic Compost at School: First, separate dry leaves from plastic waste.",
            id: "Cara Membuat Kompos Organik di Sekolah: Pertama, pisahkan daun kering dari sampah plastik."
          },
          {
            en: "Next, place the organic waste into the compost bin and sprinkle a little water.",
            id: "Selanjutnya, masukkan sampah organik ke dalam tong kompos dan percikkan sedikit air."
          }
        ],
        keyPoints: [
          "Struktur: Goal -> Materials/Tools -> Steps.",
          "Imperative Verbs: Separate (pisahkan), Recycle (daur ulang), Plant (tanam), Save (hemat).",
          "Aksi nyata Cinta Lingkungan di MTsN 2 Pasuruan."
        ]
      },
      {
        id: "9-2",
        pillar: "ILMU",
        title: "Report Text: Muslim Scientists & Love of Knowledge",
        indoTitle: "Teks Laporan: Ilmuwan Muslim & Cinta Ilmu Pengetahuan",
        icon: "🔭",
        summary: "Menyajikan fakta ilmiah tentang kontribusi peradaban Islam dalam sains, astronomi, dan kedokteran.",
        explanation: "Report Text mendeskripsikan suatu objek atau fenomena secara umum dan ilmiah (General Classification & Description). Pilar Cinta Ilmu mendorong siswa meneladani semangat riset para ilmuwan Muslim.",
        loveReflection: "Mencintai ilmu pengetahuan adalah ibadah yang mengangkat derajat manusia dan membawa kemaslahatan bagi umat.",
        madrasahExamples: [
          {
            en: "Ibn Sina (Avicenna) was a brilliant Muslim polymath whose medical encyclopedia was used worldwide for centuries.",
            id: "Ibnu Sina adalah ilmuwan serba bisa Muslim yang ensiklopedia kedokterannya digunakan di seluruh dunia selama berabad-abad."
          },
          {
            en: "Algebra is a branch of mathematics developed by Al-Khwarizmi in Baghdad.",
            id: "Aljabar adalah cabang matematika yang dikembangkan oleh Al-Khwarizmi di Baghdad."
          }
        ],
        keyPoints: [
          "Struktur: 1. General Classification, 2. Description (fakta objektif).",
          "Menggunakan Simple Present Tense untuk kebenaran ilmiah umum.",
          "Menumbuhkan rasa bangga dan semangat Cinta Ilmu."
        ]
      },
      {
        id: "9-3",
        pillar: "TANAH_AIR",
        title: "Passive Voice: Preserving Moderation & Nature",
        indoTitle: "Kalimat Pasif: Menjaga Moderasi Beragama & Alam",
        icon: "🕊️",
        summary: "Menggunakan Passive Voice untuk menyampaikan pesan pelestarian budaya, moderasi beragama, dan alam.",
        explanation: "Rumus Passive Voice adalah: Subject + To Be (is/am/are/was/were) + Verb 3. Pola ini menekankan objek yang dicintai dan dijaga bersama, seperti alam dan persatuan bangsa.",
        loveReflection: "Persatuan Indonesia dan kelestarian alam harus dijaga bersama oleh seluruh generasi muda madrasah.",
        madrasahExamples: [
          {
            en: "Religious moderation and mutual respect are practiced every day at MTsN 2 Pasuruan.",
            id: "Moderasi beragama dan sikap saling menghormati dipraktikkan setiap hari di MTsN 2 Pasuruan."
          },
          {
            en: "Hundreds of trees were planted by our students to protect the mountain slopes in Pasuruan.",
            id: "Ratusan pohon ditanam oleh siswa kami untuk melindungi lereng pegunungan di Pasuruan."
          }
        ],
        keyPoints: [
          "Present Passive: is / am / are + Verb 3 (are practiced, is protected).",
          "Past Passive: was / were + Verb 3 (were planted, was preserved).",
          "Fokus pada tindakan mulia menjaga sesama, alam, dan tanah air."
        ]
      }
    ],
    flashcards: [
      { id: "fc9-1", en: "Stewardship", indo: "Tugas Menjaga / Kekhalifahan", phonetic: "/ˈstjuː.əd.ʃɪp/", example: "Environmental stewardship is a core value in Islamic teachings." },
      { id: "fc9-2", en: "Moderation", indo: "Moderasi / Jalan Tengah", phonetic: "/ˌmɒd.əˈreɪ.ʃən/", example: "Religious moderation promotes peace and mutual understanding." },
      { id: "fc9-3", en: "Recycle", indo: "Mendaur Ulang", phonetic: "/ˌriːˈsaɪ.kəl/", example: "Students recycle paper and plastic bottles into useful crafts." },
      { id: "fc9-4", en: "Polymath", indo: "Ilmuwan Serba Bisa", phonetic: "/ˈpɒl.i.mæθ/", example: "Al-Biruni was a great Muslim polymath who loved science." },
      { id: "fc9-5", en: "Preserve", indo: "Melestarikan / Menjaga", phonetic: "/prɪˈzɜːv/", example: "We must preserve both our nature and our noble traditions." },
      { id: "fc9-6", en: "Humanity", indo: "Kemanusiaan", phonetic: "/hjuːˈmæn.ə.ti/", example: "True knowledge should always bring benefits to all humanity." }
    ],
    quizzes: [
      {
        id: "q9-1",
        question: "Ubahlah kalimat aktif ini menjadi Passive Voice: 'The students protect the school forest with love.'",
        options: [
          "The school forest is protected by the students with love.",
          "The school forest was protected by the students with love.",
          "The school forest are protected by the students with love.",
          "The school forest is protecting by the students with love."
        ],
        correct: 0,
        explanation: "Kalimat aktif menggunakan Simple Present Tense ('protect') dan objeknya tunggal ('The school forest'), sehingga bentuk pasifnya adalah 'is protected'."
      },
      {
        id: "q9-2",
        question: "Manakah kalimat Procedure Text yang paling sesuai dengan pilar Cinta Lingkungan?",
        options: [
          "Burn all the plastic waste in the school yard.",
          "Separate organic and inorganic waste into different bins.",
          "Leave the water tap open after performing wudhu.",
          "Cut down the shady trees around the classroom."
        ],
        correct: 1,
        explanation: "Memilah sampah organik dan anorganik ('Separate organic and inorganic waste') adalah langkah tepat menjaga kelestarian lingkungan."
      },
      {
        id: "q9-3",
        question: "Teks yang bertujuan menyajikan fakta ilmiah tentang kontribusi ilmuwan Muslim dan fenomena alam secara objektif adalah...",
        options: ["Narrative Text", "Report Text", "Recount Text", "Greeting Card"],
        correct: 1,
        explanation: "Report Text menyajikan informasi umum dan fakta ilmiah secara objektif, selaras dengan semangat Cinta Ilmu."
      },
      {
        id: "q9-4",
        question: "Apa makna dari istilah 'Religious Moderation' (Moderasi Beragama) dalam pilar Cinta Tanah Air & Sesama?",
        options: [
          "Sikap adil, berimbang, toleran, dan menghargai keberagaman dalam berbangsa",
          "Menolak semua perbedaan budaya di Indonesia",
          "Hanya berteman dengan orang yang sama persis",
          "Mengabaikan nilai-nilai kearifan lokal"
        ],
        correct: 0,
        explanation: "Moderasi beragama adalah cara pandang dan sikap beragama yang adil, berimbang, toleran, dan menjaga persatuan tanah air."
      }
    ]
  }
};

const DAILY_QUOTES = [
  {
    en: "Spread love and peace wherever you go; true faith blossoms through kindness to Allah, humanity, and nature.",
    id: "Tebarkan cinta dan kedamaian ke mana pun kamu melangkah; iman sejati tumbuh melalui kasih sayang kepada Allah, sesama, dan alam.",
    source: "Kurikulum Berbasis Cinta • Kemenag RI"
  },
  {
    en: "Whoever treads a path in search of knowledge with love, Allah will make easy for him the path to Paradise.",
    id: "Barangsiapa menempuh jalan untuk mencari ilmu dengan penuh cinta, maka Allah akan mudahkan baginya jalan menuju Surga.",
    source: "HR. Muslim • Pilar Cinta Ilmu"
  },
  {
    en: "Loving our homeland and caring for our environment are reflections of a grateful believer's heart.",
    id: "Mencintai tanah air dan merawat lingkungan adalah cerminan hati seorang mukmin yang pandai bersyukur.",
    source: "MTsN 2 Pasuruan • Madrasah Ramah & Berkarakter"
  }
];

// ============================================================================
// DATA LATIHAN SPEAKING & PRONUNCIATION (DENGAN SUMBER RUJUKAN NATIVE)
// ============================================================================
const SPEAKING_PRACTICE_DATA = {
  7: [
    {
      id: "sp7-1",
      pillar: "SESAMA",
      targetEn: "Assalamu'alaikum, good morning friend. Let's help each other with kindness.",
      indo: "Assalamu'alaikum, selamat pagi teman. Mari saling membantu dengan kebaikan.",
      ipa: "/ˌæs.ə.ləˈmuː.ə.leɪ.kʊm ɡʊd ˈmɔː.nɪŋ frend lets help ˈiːtʃ ˈʌð.ər wɪð ˈkaɪnd.nəs/",
      tips: "Tekankan bunyi /θ/ pada 'with' dan pelafalan jelas pada kata 'kindness' dan 'each other'.",
      sourceName: "Cambridge Dictionary — Kindness & Pronunciation Guide",
      sourceUrl: "https://dictionary.cambridge.org/pronunciation/english/kindness"
    },
    {
      id: "sp7-2",
      pillar: "LINGKUNGAN",
      targetEn: "Our madrasah garden is clean and green because we love nature.",
      indo: "Taman madrasah kami bersih dan hijau karena kami mencintai alam.",
      ipa: "/aʊər ˈɡɑː.dən ɪz kliːn ænd ɡriːn bɪˈkɒz wi lʌv ˈneɪ.tʃər/",
      tips: "Perhatikan vokal panjang /iː/ pada 'clean' dan 'green', serta bunyi /eɪ/ pada 'nature'.",
      sourceName: "Oxford Learner's Dictionaries — Nature Pronunciation",
      sourceUrl: "https://www.oxfordlearnersdictionaries.com/definition/english/nature"
    },
    {
      id: "sp7-3",
      pillar: "ALLAH",
      targetEn: "I always pray on time and show gratitude to Allah every day.",
      indo: "Saya selalu shalat tepat waktu dan bersyukur kepada Allah setiap hari.",
      ipa: "/aɪ ˈɔːl.weɪz preɪ ɒn taɪm ænd ʃəʊ ˈɡræt.ɪ.tʃuːd tuː ˈɑː.lə ˈev.ri deɪ/",
      tips: "Ucapkan 'always' dengan jelas dan tekankan suku kata pertama pada 'gratitude'.",
      sourceName: "Merriam-Webster — Gratitude Audio Pronunciation",
      sourceUrl: "https://www.merriam-webster.com/dictionary/gratitude"
    }
  ],
  8: [
    {
      id: "sp8-1",
      pillar: "TANAH_AIR",
      targetEn: "Our heroes defended our homeland with courage and sincere love.",
      indo: "Para pahlawan kita membela tanah air dengan keberanian dan cinta yang tulus.",
      ipa: "/aʊər ˈhɪə.rəʊz dɪˈfen.dɪd aʊər ˈhəʊm.lænd wɪð ˈkʌr.ɪdʒ ænd sɪnˈsɪər lʌv/",
      tips: "Perhatikan bunyi /ɪə/ pada 'heroes' dan akhiran /dʒ/ pada 'courage'.",
      sourceName: "Cambridge Dictionary — Courage & Homeland",
      sourceUrl: "https://dictionary.cambridge.org/pronunciation/english/courage"
    },
    {
      id: "sp8-2",
      pillar: "SESAMA",
      targetEn: "Forgiveness and generosity bring peace to our community.",
      indo: "Sifat pemaaf dan kedermawanan membawa kedamaian bagi komunitas kita.",
      ipa: "/fəˈɡɪv.nəs ænd ˌdʒen.əˈrɒs.ə.ti brɪŋ piːs tuː aʊər kəˈmjuː.nə.ti/",
      tips: "Latih tekanan kata pada 'generosity' (dʒen-ə-ROS-ə-ti) dan 'community'.",
      sourceName: "Oxford Learner's Dictionaries — Generosity",
      sourceUrl: "https://www.oxfordlearnersdictionaries.com/definition/english/generosity"
    },
    {
      id: "sp8-3",
      pillar: "ALLAH",
      targetEn: "True honesty and patience always lead us to goodness.",
      indo: "Kejujuran dan kesabaran yang sejati selalu menuntun kita pada kebaikan.",
      ipa: "/truː ˈɒn.ə.sti ænd ˈpeɪ.ʃəns ˈɔːl.weɪz liːd ʌs tuː ˈɡʊd.nəs/",
      tips: "Huruf 'h' pada 'honesty' bersifat silent (tidak dibaca), langsung berbunyi /ɒn.ə.sti/.",
      sourceName: "Cambridge Dictionary — Honesty Pronunciation",
      sourceUrl: "https://dictionary.cambridge.org/pronunciation/english/honesty"
    }
  ],
  9: [
    {
      id: "sp9-1",
      pillar: "LINGKUNGAN",
      targetEn: "We should recycle waste and preserve our environment for future generations.",
      indo: "Kita harus mendaur ulang sampah dan melestarikan lingkungan untuk generasi mendatang.",
      ipa: "/wi ʃʊd ˌriːˈsaɪ.kəl weɪst ænd prɪˈzɜːv aʊər ɪnˈvaɪ.rən.mənt fɔːr ˈfjuː.tʃər ˌdʒen.əˈreɪ.ʃənz/",
      tips: "Perhatikan pengucapan 'preserve' (/prɪˈzɜːv/) dan 'environment' (/ɪnˈvaɪ.rən.mənt/).",
      sourceName: "Cambridge Dictionary — Environment Pronunciation",
      sourceUrl: "https://dictionary.cambridge.org/pronunciation/english/environment"
    },
    {
      id: "sp9-2",
      pillar: "ILMU",
      targetEn: "Seeking knowledge with love opens the door to wisdom and innovation.",
      indo: "Mencari ilmu dengan cinta membuka pintu kebijaksanaan dan inovasi.",
      ipa: "/ˈsiː.kɪŋ ˈnɒl.ɪdʒ wɪð lʌv ˈəʊ.pənz ðə dɔːr tuː ˈwɪz.dəm ænd ˌɪn.əˈveɪ.ʃən/",
      tips: "Huruf 'k' pada 'knowledge' tidak dibaca; fokus pada /ˈnɒl.ɪdʒ/ dan /ˈwɪz.dəm/.",
      sourceName: "Oxford Learner's Dictionaries — Knowledge",
      sourceUrl: "https://www.oxfordlearnersdictionaries.com/definition/english/knowledge"
    },
    {
      id: "sp9-3",
      pillar: "TANAH_AIR",
      targetEn: "Religious moderation strengthens unity and mutual respect in our country.",
      indo: "Moderasi beragama memperkuat persatuan dan saling menghormati di negara kita.",
      ipa: "/rɪˈlɪdʒ.əs ˌmɒd.əˈreɪ.ʃən ˈstreŋ.θənz ˈjuː.nə.ti ænd ˈmjuː.tʃu.əl rɪˈspekt ɪn aʊər ˈkʌn.tri/",
      tips: "Latih pengucapan 'moderation' dan 'mutual' (/ˈmjuː.tʃu.əl/) dengan artikulasi jelas.",
      sourceName: "Merriam-Webster — Moderation Pronunciation",
      sourceUrl: "https://www.merriam-webster.com/dictionary/moderation"
    }
  ]
};

// ============================================================================
// FUNGSI UTILITAS PERHITUNGAN KEMIRIPAN PRONUNCIATION (NATIVE SIMILARITY)
// ============================================================================
const normalizeWordsForPronunciation = (str = "") => {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
};

const levenshteinDistance = (a = "", b = "") => {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
};

const evaluatePronunciationSimilarity = (targetSentence, spokenTranscript) => {
  const targetWords = normalizeWordsForPronunciation(targetSentence);
  const spokenWords = normalizeWordsForPronunciation(spokenTranscript);

  if (targetWords.length === 0) {
    return { score: 0, wordResults: [], feedback: "Teks target tidak tersedia." };
  }

  if (spokenWords.length === 0) {
    return {
      score: 0,
      wordResults: targetWords.map((w) => ({ word: w, status: "missing", similarity: 0 })),
      feedback: "Suara belum terdeteksi. Coba bicara lebih dekat ke mikrofon dengan suara jelas."
    };
  }

  let totalWordSimilarity = 0;
  const wordResults = targetWords.map((tWord) => {
    let bestSim = 0;
    for (const sWord of spokenWords) {
      const maxLen = Math.max(tWord.length, sWord.length) || 1;
      const dist = levenshteinDistance(tWord, sWord);
      const sim = Math.max(0, (maxLen - dist) / maxLen);
      if (sim > bestSim) bestSim = sim;
    }
    totalWordSimilarity += bestSim;
    const pct = Math.round(bestSim * 100);
    return {
      word: tWord,
      similarity: pct,
      status: pct >= 80 ? "accurate" : pct >= 55 ? "close" : "missing"
    };
  });

  const score = Math.min(100, Math.round((totalWordSimilarity / targetWords.length) * 100));
  let feedback = "Terus berlatih! Dengarkan audio native lalu ulangi perlahan.";
  if (score >= 90) {
    feedback = "MasyaAllah! Pelafalanmu sangat mirip dengan native speaker.";
  } else if (score >= 75) {
    feedback = "Bagus sekali! Artikulasimu sudah jelas dan mendekati pelafalan native.";
  } else if (score >= 55) {
    feedback = "Cukup baik! Perhatikan kata berwarna kuning/merah lalu klik kata tersebut untuk mendengar bunyinya.";
  }

  return { score, wordResults, feedback };
};

const STORAGE_KEY = "mtsn2_pasuruan_english_portal_v1";

// ============================================================================
// KAMUS LOKAL BAWAAN (OFFLINE FALLBACK ID <-> EN ALA CAMBRIDGE/OXFORD)
// ============================================================================
const LOCAL_OXFORD_DICTIONARY = [
  {
    englishTerm: "compassion",
    indoKeywords: ["kasih sayang", "welas asih", "iba", "empati"],
    partOfSpeech: "noun",
    ipa: "/kəmˈpæʃ.ən/",
    meaningId: "kasih sayang; rasa welas asih yang mendalam",
    oxfordExplanation: "A strong feeling of sympathy and sadness for the suffering or bad luck of others and a wish to help them. Digunakan untuk menggambarkan kepedulian tulus kepada sesama.",
    exampleEn: "Islam teaches us to show compassion to all living creatures.",
    exampleId: "Islam mengajarkan kita untuk menunjukkan kasih sayang kepada seluruh makhluk hidup.",
    loveNote: "Inti dari Pilar Cinta Diri & Sesama Manusia (Rahmatan lil 'Alamin)."
  },
  {
    englishTerm: "mutual respect",
    indoKeywords: ["saling menghormati", "saling menghargai", "hormat menghormati"],
    partOfSpeech: "noun phrase",
    ipa: "/ˈmjuː.tʃu.əl rɪˈspekt/",
    meaningId: "sikap saling menghormati dan menghargai satu sama lain",
    oxfordExplanation: "Respect that two or more people or groups have for each other equally. Frasa ini sering digunakan dalam konteks kerukunan kelas, toleransi, dan moderasi beragama.",
    exampleEn: "Mutual respect makes our classroom peaceful and welcoming for everyone.",
    exampleId: "Sikap saling menghormati membuat ruang kelas kita damai dan nyaman bagi semua orang.",
    loveNote: "Mencerminkan Pilar Cinta Sesama dan Cinta Tanah Air dalam keberagaman."
  },
  {
    englishTerm: "keep clean",
    indoKeywords: ["menjaga kebersihan", "tetap bersih", "bersih-bersih"],
    partOfSpeech: "verb phrase",
    ipa: "/kiːp kliːn/",
    meaningId: "menjaga kebersihan; merawat agar tetap bersih",
    oxfordExplanation: "To make sure that a place, object, or environment stays free from dirt or waste. Biasa dipakai dalam kalimat ajakan atau aturan menjaga lingkungan sekolah.",
    exampleEn: "Every student works together to keep our madrasah clean and green.",
    exampleId: "Setiap siswa bekerja sama untuk menjaga madrasah kita tetap bersih dan hijau.",
    loveNote: "Bagian dari iman (An-Nadhafatu minal Iman) dan Pilar Cinta Lingkungan."
  },
  {
    englishTerm: "gratitude",
    indoKeywords: ["rasa syukur", "bersyukur", "terima kasih"],
    partOfSpeech: "noun",
    ipa: "/ˈɡræt.ɪ.tʃuːd/",
    meaningId: "rasa syukur; perasaan berterima kasih atas nikmat yang diterima",
    oxfordExplanation: "The feeling of being grateful and wanting to express your thanks. Kata benda tak terhitung (uncountable noun) yang sering dipasangkan dengan 'express gratitude' atau 'show gratitude'.",
    exampleEn: "We express our gratitude to Allah by saying Alhamdulillah and doing good deeds.",
    exampleId: "Kita mengungkapkan rasa syukur kepada Allah dengan mengucapkan Alhamdulillah dan berbuat kebaikan.",
    loveNote: "Wujud nyata Pilar Cinta Allah & Rasul-Nya dalam keseharian."
  },
  {
    englishTerm: "eco-friendly",
    indoKeywords: ["ramah lingkungan", "peduli lingkungan", "hijau"],
    partOfSpeech: "adjective",
    ipa: "/ˌiː.kəʊˈfrend.li/",
    meaningId: "ramah lingkungan; tidak merusak alam",
    oxfordExplanation: "Not harmful to the environment. Kata sifat ini digunakan untuk menjelaskan kebiasaan, produk, atau kegiatan yang melindungi kelestarian bumi.",
    exampleEn: "Bringing a reusable tumbler to MTsN 2 Pasuruan is a simple eco-friendly habit.",
    exampleId: "Membawa botol minum isi ulang ke MTsN 2 Pasuruan adalah kebiasaan ramah lingkungan yang sederhana.",
    loveNote: "Selaras dengan nilai Ekoteologi pada Pilar Cinta Lingkungan."
  },
  {
    englishTerm: "look forward to",
    indoKeywords: ["menantikan", "menunggu dengan senang hati", "berharap"],
    partOfSpeech: "phrasal verb",
    ipa: "/lʊk ˈfɔː.wəd tuː/",
    meaningId: "menantikan dengan penuh semangat atau senang hati",
    oxfordExplanation: "To be thinking with pleasure about something that is going to happen. Setelah 'to' pada frasa ini, gunakan kata benda (noun) atau kata kerja bentuk -ing (gerund), misalnya 'look forward to meeting you'.",
    exampleEn: "I look forward to learning English with my classmates tomorrow.",
    exampleId: "Saya menantikan belajar Bahasa Inggris bersama teman-teman sekelas besok.",
    loveNote: "Semangat antusias dalam menuntut ilmu (Pilar Cinta Ilmu)."
  },
  {
    englishTerm: "forgiveness",
    indoKeywords: ["pemaafan", "memaafkan", "ampunan", "maaf"],
    partOfSpeech: "noun",
    ipa: "/fəˈɡɪv.nəs/",
    meaningId: "sifat pemaaf; tindakan memaafkan kesalahan orang lain",
    oxfordExplanation: "The act of forgiving someone or the willingness to forgive. Digunakan untuk menggambarkan kelapangan hati dalam memperbaiki hubungan persaudaraan.",
    exampleEn: "Asking for and giving forgiveness brings true peace to our hearts.",
    exampleId: "Meminta dan memberi maaf membawa kedamaian sejati ke dalam hati kita.",
    loveNote: "Menguatkan persaudaraan dan kedamaian pada Pilar Cinta Sesama."
  },
  {
    englishTerm: "homeland",
    indoKeywords: ["tanah air", "kampung halaman", "negeri", "bangsa"],
    partOfSpeech: "noun",
    ipa: "/ˈhəʊm.lænd/",
    meaningId: "tanah air; negeri tempat kelahiran",
    oxfordExplanation: "The country where a person was born and feels a deep sense of belonging. Kata ini bernuansa emosional dan penuh rasa bangga terhadap bangsa.",
    exampleEn: "Hubbul Wathan Minal Iman means love of the homeland is part of faith.",
    exampleId: "Hubbul Wathan Minal Iman berarti cinta tanah air adalah bagian dari iman.",
    loveNote: "Inti dari Pilar Cinta Tanah Air Kemenag RI."
  },
  {
    englishTerm: "moderation",
    indoKeywords: ["moderasi", "jalan tengah", "berimbang", "toleran"],
    partOfSpeech: "noun",
    ipa: "/ˌmɒd.əˈreɪ.ʃən/",
    meaningId: "moderasi; sikap adil, berimbang, dan tidak berlebihan",
    oxfordExplanation: "The quality of being reasonable and not being extreme. Dalam konteks kehidupan beragama di Indonesia, 'religious moderation' berarti beragama secara damai, toleran, dan menghargai kebhinekaan.",
    exampleEn: "Religious moderation strengthens unity and harmony in Indonesia.",
    exampleId: "Moderasi beragama memperkuat persatuan dan kerukunan di Indonesia.",
    loveNote: "Nilai utama moderasi beragama dalam Kurikulum Berbasis Cinta."
  },
  {
    englishTerm: "stewardship",
    indoKeywords: ["menjaga amanah", "kekhalifahan", "merawat alam", "pengelolaan"],
    partOfSpeech: "noun",
    ipa: "/ˈstjuː.əd.ʃɪp/",
    meaningId: "tugas menjaga, merawat, dan bertanggung jawab atas sesuatu",
    oxfordExplanation: "The act of taking care of or managing something, such as nature, resources, or an organization, responsibly.",
    exampleEn: "Environmental stewardship is every student's responsibility on Earth.",
    exampleId: "Menjaga kelestarian lingkungan adalah tanggung jawab setiap siswa di bumi.",
    loveNote: "Peran manusia sebagai Khalifah fil Ardh pada Pilar Cinta Lingkungan."
  },
  {
    englishTerm: "sincere",
    indoKeywords: ["tulus", "ikhlas", "jujur dari hati"],
    partOfSpeech: "adjective",
    ipa: "/sɪnˈsɪər/",
    meaningId: "tulus; ikhlas; sungguh-sungguh dari hati",
    oxfordExplanation: "Showing what you really think or feel; genuine and honest. Digunakan untuk menggambarkan niat baik, doa, atau ucapan terima kasih yang tulus.",
    exampleEn: "A sincere smile and kind greeting can make a new friend feel welcome.",
    exampleId: "Senyuman yang tulus dan sapaan ramah dapat membuat teman baru merasa diterima.",
    loveNote: "Keikhlasan hati adalah landasan seluruh Panca Cinta."
  },
  {
    englishTerm: "recycle",
    indoKeywords: ["mendaur ulang", "daur ulang", "mengolah sampah"],
    partOfSpeech: "verb",
    ipa: "/ˌriːˈsaɪ.kəl/",
    meaningId: "mendaur ulang bahan bekas agar dapat digunakan kembali",
    oxfordExplanation: "To treat things that have already been used so that they can be used again. Kata kerja yang umum dipakai dalam Procedure Text bertema lingkungan.",
    exampleEn: "Students recycle used paper and plastic bottles into useful crafts.",
    exampleId: "Siswa mendaur ulang kertas bekas dan botol plastik menjadi kerajinan yang bermanfaat.",
    loveNote: "Aksi nyata mengurangi sampah pada Pilar Cinta Lingkungan."
  }
];

const searchLocalDictionary = (rawQuery, direction = 'AUTO') => {
  const q = rawQuery.toLowerCase().trim();
  if (!q) return null;

  let bestMatch = null;
  let bestScore = 0;

  for (const entry of LOCAL_OXFORD_DICTIONARY) {
    const enLower = entry.englishTerm.toLowerCase();
    let score = 0;
    let detectedLang = 'EN';

    if (direction !== 'ID_TO_EN') {
      if (enLower === q) {
        score = 100;
        detectedLang = 'EN';
      } else if (enLower.includes(q) || q.includes(enLower)) {
        score = 80;
        detectedLang = 'EN';
      }
    }

    if (direction !== 'EN_TO_ID') {
      for (const kw of entry.indoKeywords) {
        if (kw === q) {
          if (98 > score) {
            score = 98;
            detectedLang = 'ID';
          }
        } else if (kw.includes(q) || q.includes(kw)) {
          if (78 > score) {
            score = 78;
            detectedLang = 'ID';
          }
        }
      }
      if (score === 0 && entry.meaningId.toLowerCase().includes(q)) {
        score = 65;
        detectedLang = 'ID';
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = {
        ...entry,
        detectedSourceLang: direction === 'ID_TO_EN' ? 'ID' : direction === 'EN_TO_ID' ? 'EN' : detectedLang,
        sourceInput: rawQuery.trim(),
        isOfflineFallback: true
      };
    }
  }

  return bestScore >= 65 ? bestMatch : null;
};

// ============================================================================
// PEMILIH SUARA NATIVE TERBAIK DI PERANGKAT
// ============================================================================
const getPreferredEnglishVoice = () => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  const preferredNames = [
    'Google US English',
    'Google UK English Female',
    'Microsoft Aria',
    'Microsoft Jenny',
    'Samantha',
    'Daniel'
  ];

  for (const name of preferredNames) {
    const found = voices.find((v) => v.name.includes(name));
    if (found) return found;
  }

  return (
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang && v.lang.startsWith('en')) ||
    null
  );
};

const loadSavedProgress = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (_) {
    return null;
  }
};

export default function App() {
  const savedProgress = React.useMemo(() => loadSavedProgress(), []);

  // State Utama Siswa & Navigasi
  const [selectedGrade, setSelectedGrade] = useState(() => {
    const g = savedProgress?.selectedGrade;
    return g === 7 || g === 8 || g === 9 ? g : 7;
  });
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, materials, speaking, flashcards, quiz, tutor
  const [darkMode, setDarkMode] = useState(() => Boolean(savedProgress?.darkMode));
  const [xp, setXp] = useState(() =>
    typeof savedProgress?.xp === 'number' && savedProgress.xp >= 0 ? savedProgress.xp : 250
  );
  const [streak] = useState(4);
  const [completedMaterials, setCompletedMaterials] = useState(() =>
    Array.isArray(savedProgress?.completedMaterials) ? savedProgress.completedMaterials : ['7-1']
  );
  const [masteredCards, setMasteredCards] = useState(() =>
    Array.isArray(savedProgress?.masteredCards) ? savedProgress.masteredCards : ['fc7-1', 'fc7-2']
  );
  const [quizScores, setQuizScores] = useState(() =>
    savedProgress?.quizScores && typeof savedProgress.quizScores === 'object' ? savedProgress.quizScores : {}
  );
  const [toastMessage, setToastMessage] = useState(null);

  // State Materi Interaktif
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedPillarFilter, setSelectedPillarFilter] = useState('ALL');
  const [speakingText, setSpeakingText] = useState(null);
  const [speechRate, setSpeechRate] = useState(() =>
    savedProgress?.speechRate === 0.72 || savedProgress?.speechRate === 0.95 ? savedProgress.speechRate : 0.95
  );

  // State Flashcards
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // State Kuis
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [currentSessionScore, setCurrentSessionScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // State AI Tutor (Gemini API)
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'model',
      text: "Assalamu'alaikum warahmatullahi wabarakatuh! 👋 Halo siswa hebat MTsN 2 Pasuruan! Saya **Ustadz AI**, asisten belajar Bahasa Inggris pribadimu.\n\nKamu bisa bertanya apa saja tentang pelajaran Bahasa Inggris Kelas 7, 8, atau 9, meminta contoh kalimat, mengecek grammar tulisanmu, atau berlatih percakapan ringan dalam Bahasa Inggris. Yuk, mau belajar apa hari ini?"
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // State Speaking & Pronunciation Lab
  const [speakingIdx, setSpeakingIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [customSpeakingText, setCustomSpeakingText] = useState('');
  const [pronunciationResult, setPronunciationResult] = useState(null);
  const [speechError, setSpeechError] = useState('');
  const [bestPronunciationScores, setBestPronunciationScores] = useState(() =>
    savedProgress?.bestPronunciationScores && typeof savedProgress.bestPronunciationScores === 'object'
      ? savedProgress.bestPronunciationScores
      : {}
  );
  const [rewardedSpeakingKeys, setRewardedSpeakingKeys] = useState(() =>
    Array.isArray(savedProgress?.rewardedSpeakingKeys) ? savedProgress.rewardedSpeakingKeys : []
  );
  const recognitionRef = useRef(null);

  // State Menu Cepat Kamus Oxford
  const [isQuickDictOpen, setIsQuickDictOpen] = useState(false);
  const [dictDirection, setDictDirection] = useState('AUTO'); // 'AUTO' | 'ID_TO_EN' | 'EN_TO_ID'
  const [dictQuery, setDictQuery] = useState('');
  const [isDictLoading, setIsDictLoading] = useState(false);
  const [dictResult, setDictResult] = useState(null);
  const [dictError, setDictError] = useState('');

  // Perhitungan Level & Progres XP
  const xpPerLevel = 200;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const xpForNextLevel = level * xpPerLevel;
  const currentLevelProgress = ((xp % xpPerLevel) / xpPerLevel) * 100;

  const getRankTitle = (lvl) => {
    if (lvl >= 6) return "Master of Love & English";
    if (lvl >= 4) return "Ambassador of KBC";
    if (lvl >= 2) return "Loving Learner";
    return "Kindness Explorer";
  };

  const showToast = (msg, points = 0) => {
    setToastMessage({ msg, points });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Simpan progres siswa otomatis ke localStorage
  useEffect(() => {
    try {
      const payload = {
        selectedGrade,
        darkMode,
        speechRate,
        xp,
        completedMaterials,
        masteredCards,
        quizScores,
        bestPronunciationScores,
        rewardedSpeakingKeys,
        updatedAt: new Date().toISOString()
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Abaikan jika penyimpanan penuh atau dibatasi mode privat
    }
  }, [
    selectedGrade,
    darkMode,
    speechRate,
    xp,
    completedMaterials,
    masteredCards,
    quizScores,
    bestPronunciationScores,
    rewardedSpeakingKeys
  ]);

  // Reset state saat ganti kelas
  useEffect(() => {
    setSelectedMaterial(null);
    setSelectedPillarFilter('ALL');
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setQuizStarted(false);
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setCurrentSessionScore(0);
    setQuizFinished(false);
    setSpeakingIdx(0);
    setSpokenTranscript('');
    setCustomSpeakingText('');
    setPronunciationResult(null);
    setSpeechError('');
    if (recognitionRef.current && isRecording) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      setIsRecording(false);
    }
  }, [selectedGrade]);

  // Auto-scroll chat AI Tutor
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatLoading]);

  // Cleanup speech recognition saat unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
    };
  }, []);

  // Muat daftar suara perangkat lebih awal agar pemilihan suara native siap
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Fungsi Audio Pelafalan (Text-to-Speech dengan Pemilihan Suara Native & Kecepatan)
  const speakEnglish = (text, customRate = null) => {
    if (!('speechSynthesis' in window)) {
      showToast("Browser perangkat belum mendukung fitur suara otomatis.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const nativeVoice = getPreferredEnglishVoice();
    if (nativeVoice) {
      utterance.voice = nativeVoice;
      utterance.lang = nativeVoice.lang || 'en-US';
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = customRate ?? speechRate;
    utterance.onstart = () => setSpeakingText(text);
    utterance.onend = () => setSpeakingText(null);
    utterance.onerror = () => setSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  // Tandai materi selesai
  const handleCompleteMaterial = (materialId) => {
    if (!completedMaterials.includes(materialId)) {
      setCompletedMaterials((prev) => [...prev, materialId]);
      setXp((prev) => prev + 50);
      showToast("Materi selesai dipelajari!", 50);
    } else {
      showToast("Materi ini sudah ditandai selesai.");
    }
  };

  // Data Flashcards aktif
  const currentGradeFlashcards = CURRICULUM_DATA[selectedGrade].flashcards;
  const activeFlashcard = currentGradeFlashcards[currentCardIndex] || currentGradeFlashcards[0];

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % currentGradeFlashcards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + currentGradeFlashcards.length) % currentGradeFlashcards.length);
  };

  const handleToggleMastered = (cardId) => {
    if (!masteredCards.includes(cardId)) {
      setMasteredCards((prev) => [...prev, cardId]);
      setXp((prev) => prev + 20);
      showToast("Kosakata berhasil dihafal!", 20);
    } else {
      setMasteredCards((prev) => prev.filter((id) => id !== cardId));
      showToast("Status hafalan diperbarui.");
    }
  };

  // Data Kuis aktif
  const currentGradeQuizzes = CURRICULUM_DATA[selectedGrade].quizzes;

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setCurrentSessionScore(0);
    setQuizFinished(false);
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    const isCorrect = selectedAnswer === currentGradeQuizzes[currentQuestionIdx].correct;
    if (isCorrect) {
      setCurrentSessionScore((prev) => prev + 1);
      setXp((prev) => prev + 25);
      showToast("Jawaban tepat!", 25);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx + 1 < currentGradeQuizzes.length) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      const finalPct = Math.round((currentSessionScore / currentGradeQuizzes.length) * 100);
      setQuizScores((prev) => {
        const prevBest = prev[selectedGrade] ?? 0;
        return { ...prev, [selectedGrade]: Math.max(prevBest, finalPct) };
      });
      setQuizFinished(true);
    }
  };

  // Data Speaking aktif
  const currentSpeakingList = SPEAKING_PRACTICE_DATA[selectedGrade] || SPEAKING_PRACTICE_DATA[7];
  const activeSpeakingItem = currentSpeakingList[speakingIdx] || currentSpeakingList[0];
  const activeTargetSentence = customSpeakingText.trim() || activeSpeakingItem.targetEn;
  const activeSpeakingKey = customSpeakingText.trim()
    ? `custom-${selectedGrade}-${activeTargetSentence.slice(0, 18)}`
    : activeSpeakingItem.id;

  const handleSelectSpeakingPreset = (idx) => {
    setSpeakingIdx(idx);
    setCustomSpeakingText('');
    setSpokenTranscript('');
    setPronunciationResult(null);
    setSpeechError('');
  };

  const handleEvaluateTranscript = (transcriptToEval) => {
    const evalRes = evaluatePronunciationSimilarity(activeTargetSentence, transcriptToEval);
    setPronunciationResult(evalRes);

    setBestPronunciationScores((prev) => {
      const prevBest = prev[activeSpeakingKey] ?? 0;
      return { ...prev, [activeSpeakingKey]: Math.max(prevBest, evalRes.score) };
    });

    if (evalRes.score >= 70 && !rewardedSpeakingKeys.includes(activeSpeakingKey)) {
      setRewardedSpeakingKeys((prev) => [...prev, activeSpeakingKey]);
      setXp((prev) => prev + 25);
      showToast(`Pronunciation mantap (${evalRes.score}%)!`, 25);
    }
  };

  const toggleSpeechRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError(
        "Browser ini belum mendukung perekaman suara otomatis. Kamu tetap bisa mengetik hasil ucapanmu di kolom di bawah lalu klik 'Hitung Skor'."
      );
      return;
    }

    try {
      setSpeechError('');
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setSpokenTranscript(transcript);
        handleEvaluateTranscript(transcript);
      };

      recognition.onerror = (event) => {
        setIsRecording(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSpeechError("Izin mikrofon ditolak. Aktifkan izin mikrofon atau ketik ucapanmu secara manual di bawah.");
        } else {
          setSpeechError("Gagal menangkap suara. Coba ucapkan kembali atau ketik teks ucapan secara manual.");
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (_) {
      setIsRecording(false);
      setSpeechError("Tidak dapat memulai perekam suara pada perangkat ini.");
    }
  };

  // ==========================================================================
  // INTEGRASI GEMINI API (USTADZ AI TUTOR)
  // ==========================================================================
  const sendMessageToGemini = async (customPrompt = null) => {
    const textToSend = (customPrompt || chatInput).trim();
    if (!textToSend || isChatLoading) return;

    const updatedMessages = [...chatMessages, { role: 'user', text: textToSend }];
    setChatMessages(updatedMessages);
    if (!customPrompt) setChatInput('');
    setIsChatLoading(true);

    const systemInstruction = `Kamu adalah "Ustadz AI", asisten pembelajaran Bahasa Inggris yang ramah, sabar, penuh kasih sayang, dan memotivasi untuk siswa MTsN 2 Pasuruan (Kelas 7, 8, dan 9).
Konteks pembelajaran: Kurikulum Merdeka yang terintegrasi dengan Kurikulum Berbasis Cinta (KBC) Kementerian Agama RI (Panca Cinta: Cinta Allah & Rasul-Nya, Cinta Ilmu, Cinta Lingkungan, Cinta Diri & Sesama Manusia, serta Cinta Tanah Air).
Panduan jawaban:
1. Gunakan Bahasa Indonesia yang hangat, suportif, dan mudah dipahami siswa SMP/MTs, disertai contoh atau penjelasan Bahasa Inggris yang jelas.
2. Kaitkan nilai kasih sayang, akhlak mulia, empati, kelestarian alam, atau kecintaan pada ilmu dan tanah air secara alami tanpa menggurui.
3. Jika siswa meminta koreksi kalimat Bahasa Inggris, tunjukkan kalimat yang diperbaiki dan jelaskan alasannya dengan bahasa yang membangun.`;

    const apiKey = "AQ.Ab8RN6K8TOLtK8_0euvCQTJ6ohg2Pv80YNV_g0p3zu3FRQ1hSQ";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const contents = updatedMessages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const payload = {
      contents,
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      }
    };

    let attempt = 0;
    const maxRetries = 3;
    let success = false;

    while (attempt <= maxRetries && !success) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const replyText =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Maaf, Ustadz AI sedang kesulitan merangkai jawaban. Silakan coba lagi ya!";

        setChatMessages((prev) => [...prev, { role: 'model', text: replyText }]);
        success = true;
      } catch (_) {
        attempt++;
        if (attempt > maxRetries) {
          setChatMessages((prev) => [
            ...prev,
            {
              role: 'model',
              text: "Maaf ya, koneksi ke Ustadz AI sedang gangguan sementara. Coba ulangi beberapa saat lagi, atau tetap semangat berlatih di menu Materi, Speaking, dan Kosakata!"
            }
          ]);
        } else {
          const delay = Math.pow(2, attempt - 1) * 1000;
          await new Promise((res) => setTimeout(res, delay));
        }
      }
    }

    setIsChatLoading(false);
  };

  // ==========================================================================
  // LOGIKA MENU CEPAT KAMUS OXFORD (PRONUNCIATION + ARTI + PENJELASAN OXFORD)
  // ==========================================================================
  const lookupOxfordStyle = async (rawTerm = null, overrideDir = null) => {
    const term = (rawTerm !== null ? rawTerm : dictQuery).trim();
    const activeDir = overrideDir || dictDirection;
    if (!term || isDictLoading) return;

    setDictQuery(term);
    setIsDictLoading(true);
    setDictError('');

    const directionInstruction =
      activeDir === 'ID_TO_EN'
        ? 'Input pengguna adalah Bahasa Indonesia. Tentukan padanan kata atau frasa Bahasa Inggris yang paling alami dan tepat sebagai "englishTerm", lalu berikan IPA, penjelasan ala kamus Oxford, serta contoh kalimatnya.'
        : activeDir === 'EN_TO_ID'
          ? 'Input pengguna adalah Bahasa Inggris. Jadikan kata/frasa tersebut sebagai "englishTerm", lalu berikan IPA, arti Bahasa Indonesia, penjelasan ala kamus Oxford, serta contoh kalimatnya.'
          : 'Deteksi otomatis apakah input pengguna berbahasa Indonesia atau Bahasa Inggris. Jika input berbahasa Indonesia, temukan padanan Bahasa Inggris yang paling alami sebagai "englishTerm". Jika sudah berbahasa Inggris, gunakan kata/frasa tersebut sebagai "englishTerm".';

    const systemInstruction = `Kamu adalah asisten kamus bilingual Bahasa Indonesia ↔ Bahasa Inggris bergaya Oxford Learner's Dictionaries untuk siswa MTsN 2 Pasuruan (Kelas 7, 8, 9) dengan pendekatan Kurikulum Berbasis Cinta (KBC) Kemenag RI.
${directionInstruction}
Kembalikan HANYA objek JSON valid (tanpa markdown \`\`\`json) dengan struktur persis berikut:
{
  "detectedSourceLang": "ID atau EN",
  "sourceInput": "kata atau frasa asli yang diketik siswa",
  "englishTerm": "kata atau frasa utama dalam Bahasa Inggris yang menjadi fokus pronunciation & kamus Oxford",
  "partOfSpeech": "kelas kata singkat seperti noun / verb / adjective / phrase / idiom",
  "ipa": "transkripsi fonetik IPA pelafalan native untuk englishTerm, contoh /ˈkɒm.pə.ʃən/",
  "meaningId": "arti utama dalam Bahasa Indonesia yang jelas",
  "oxfordExplanation": "penjelasan definisi dan cara penggunaan englishTerm ala kamus Oxford (2-3 kalimat ringkas, jelas, dan edukatif dalam Bahasa Indonesia)",
  "exampleEn": "1 contoh kalimat Bahasa Inggris yang natural menggunakan englishTerm",
  "exampleId": "terjemahan contoh kalimat dalam Bahasa Indonesia",
  "loveNote": "kaitan singkat dengan nilai Panca Cinta / karakter siswa madrasah jika relevan, atau catatan pemakaian singkat"
}`;

    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: `Mode pencarian: ${activeDir}. Cari dan jelaskan kata/frasa berikut ala kamus Oxford: "${term}"` }]
        }
      ],
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            detectedSourceLang: { type: "STRING" },
            sourceInput: { type: "STRING" },
            englishTerm: { type: "STRING" },
            partOfSpeech: { type: "STRING" },
            ipa: { type: "STRING" },
            meaningId: { type: "STRING" },
            oxfordExplanation: { type: "STRING" },
            exampleEn: { type: "STRING" },
            exampleId: { type: "STRING" },
            loveNote: { type: "STRING" }
          },
          required: [
            "detectedSourceLang",
            "sourceInput",
            "englishTerm",
            "partOfSpeech",
            "ipa",
            "meaningId",
            "oxfordExplanation",
            "exampleEn",
            "exampleId",
            "loveNote"
          ]
        }
      }
    };

    let attempt = 0;
    const maxRetries = 2;
    let done = false;

    while (attempt <= maxRetries && !done) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) throw new Error("Empty dictionary payload");
        const parsed = JSON.parse(rawText);
        setDictResult({ ...parsed, isOfflineFallback: false });
        done = true;
      } catch (_) {
        attempt++;
        if (attempt > maxRetries) {
          const localHit = searchLocalDictionary(term, activeDir);
          if (localHit) {
            setDictResult(localHit);
            setDictError('');
          } else {
            setDictError(
              "Koneksi daring belum tersambung dan kata ini belum ada di kamus offline. Coba kata inti seperti: compassion, saling menghormati, menjaga kebersihan, gratitude, eco-friendly, moderation, atau look forward to."
            );
          }
        } else {
          await new Promise((r) => setTimeout(r, Math.pow(2, attempt - 1) * 700));
        }
      }
    }

    setIsDictLoading(false);
  };

  const todayQuote = DAILY_QUOTES[(selectedGrade - 7) % DAILY_QUOTES.length];

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans flex flex-col selection:bg-emerald-400 selection:text-emerald-950 relative overflow-x-clip ${
      darkMode ? 'bg-[#070d0b] text-slate-100' : 'bg-[#f4f7f6] text-slate-800'
    }`}>

      {/* AMBIENT MESH GRADIENT BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-[120px] transition-opacity duration-500 ${
          darkMode ? 'bg-emerald-600/20' : 'bg-emerald-400/20'
        }`} />
        <div className={`absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full blur-[120px] transition-opacity duration-500 ${
          darkMode ? 'bg-amber-500/10' : 'bg-amber-300/25'
        }`} />
        <div className={`absolute -bottom-32 left-1/3 w-[500px] h-[500px] rounded-full blur-[130px] transition-opacity duration-500 ${
          darkMode ? 'bg-teal-600/15' : 'bg-teal-300/20'
        }`} />
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-50 animate-bounce">
          <div className="bg-slate-900/90 backdrop-blur-xl text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-amber-400/40 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-slate-950 shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">{toastMessage.msg}</p>
              {toastMessage.points > 0 && (
                <p className="text-xs font-extrabold text-amber-400">+{toastMessage.points} XP Diraih!</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          1. FLOATING GLASS HEADER & PROFIL SISWA MTsN 2 PASURUAN
      ==================================================================== */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div className={`max-w-7xl mx-auto rounded-3xl backdrop-blur-2xl transition-all duration-300 border shadow-lg ${
          darkMode
            ? 'bg-slate-900/75 border-slate-800/80 shadow-black/40'
            : 'bg-white/80 border-white/90 shadow-emerald-950/5'
        } px-4 sm:px-6 py-3`}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">

            {/* Identitas Madrasah */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-800 p-0.5 shadow-md shadow-emerald-600/20 flex-shrink-0">
                  <div className="w-full h-full bg-slate-950/90 rounded-[14px] flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-emerald-500/15 to-amber-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-full">
                      Smart Madrasah 4.0
                    </span>
                  </div>
                  <h1 className={`text-base sm:text-lg font-black tracking-tight leading-tight mt-0.5 ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    MTsN 2 Pasuruan
                  </h1>
                  <p className={`text-[11px] font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    English Portal • Kurikulum Berbasis Cinta
                  </p>
                </div>
              </div>

              {/* Tombol Kamus Cepat, Dark Mode & XP Mobile */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  onClick={() => setIsQuickDictOpen(true)}
                  className="p-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm cursor-pointer"
                  title="Menu Cepat Kamus Oxford"
                >
                  <BookMarked className="w-4 h-4 text-amber-300" />
                </button>
                <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold ${
                  darkMode ? 'bg-slate-800/80 border-slate-700 text-amber-400' : 'bg-amber-50 border-amber-200/80 text-amber-700'
                }`}>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{xp}</span>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  }`}
                  title="Ganti Tema Terang / Gelap"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Kontrol Kelas, XP/Level, Kamus Cepat & Theme Switcher */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">

              {/* Segmented Pill Switcher Kelas (7, 8, 9) */}
              <div className={`flex items-center p-1 rounded-2xl border w-full sm:w-auto justify-between sm:justify-start ${
                darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100/90 border-slate-200/70'
              }`}>
                {[7, 8, 9].map((grade) => (
                  <button
                    key={grade}
                    onClick={() => setSelectedGrade(grade)}
                    className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                      selectedGrade === grade
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25'
                        : darkMode
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Kelas {grade}
                  </button>
                ))}
              </div>

              {/* Kartu Status XP & Level Desktop */}
              <div className={`hidden lg:flex items-center gap-3.5 px-3.5 py-1.5 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/90 border-slate-200/80'
              }`}>
                <div className="flex items-center gap-1.5 pr-3 border-r border-slate-200 dark:border-slate-800">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span className="text-xs font-extrabold">{streak}d</span>
                </div>
                <div className="flex items-center gap-2 pr-3 border-r border-slate-200 dark:border-slate-800">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-black text-amber-600 dark:text-amber-400">{xp} XP</span>
                </div>
                <div className="min-w-[110px]">
                  <div className="flex items-center justify-between text-[10px] font-extrabold mb-1">
                    <span className="text-emerald-600 dark:text-emerald-400">Lvl {level}</span>
                    <span className="text-slate-400">{Math.round(currentLevelProgress)}%</span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                      style={{ width: `${currentLevelProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Tombol Menu Cepat Kamus Oxford Desktop */}
              <button
                onClick={() => setIsQuickDictOpen(true)}
                className="hidden lg:flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                title="Buka Menu Cepat Kamus Oxford"
              >
                <BookMarked className="w-4 h-4 text-amber-300" />
                <span>Kamus Cepat</span>
              </button>

              {/* Theme Toggle Desktop */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`hidden lg:flex p-2.5 rounded-2xl border transition-all cursor-pointer ${
                  darkMode
                    ? 'bg-slate-800/90 border-slate-700 text-amber-300 hover:bg-slate-700'
                    : 'bg-white border-slate-200/90 text-slate-700 hover:bg-slate-100 shadow-sm'
                }`}
                title={darkMode ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. LAYOUT UTAMA (MODERN DOCK SIDEBAR + BENTO CONTENT)
      ==================================================================== */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row gap-6 pb-28 md:pb-10">

        {/* SIDEBAR NAVIGASI (GLASS DOCK DESKTOP) */}
        <aside className="hidden md:flex flex-col w-64 flex-shrink-0 gap-4">
          <nav className={`rounded-3xl p-3 backdrop-blur-xl border shadow-sm space-y-1.5 sticky top-28 transition-colors ${
            darkMode
              ? 'bg-slate-900/75 border-slate-800/80'
              : 'bg-white/85 border-white shadow-slate-200/50'
          }`}>
            <div className="px-3.5 py-2 mb-1">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Navigasi Belajar</p>
            </div>

            {[
              { id: 'dashboard', label: 'Beranda Siswa', sub: 'Bento Overview', icon: LayoutDashboard },
              { id: 'materials', label: 'Materi Interaktif', sub: `Kurikulum Kelas ${selectedGrade}`, icon: BookOpen },
              { id: 'speaking', label: 'Speaking & Audio', sub: 'Native Similarity Score', icon: Mic, badge: 'NEW' },
              { id: 'flashcards', label: 'Kosakata & Audio', sub: '3D Smart Cards', icon: Layers },
              { id: 'quiz', label: 'Kuis & Tantangan', sub: 'Uji Pemahaman', icon: HelpCircle },
              { id: 'tutor', label: 'Ustadz AI Tutor', sub: 'Asisten Cerdas 24/7', icon: MessageCircle, badge: 'AI' },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-left transition-all duration-200 group cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/25'
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-white/20 text-amber-300'
                        : darkMode
                          ? 'bg-slate-800 text-slate-400 group-hover:text-emerald-400'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-tight">{item.label}</p>
                      <p className={`text-[11px] mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-black rounded-full ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Kartu Pangkat Siswa di Bawah Sidebar */}
            <div className={`mt-4 pt-4 border-t px-1 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
              <div className={`rounded-2xl p-3.5 border ${
                darkMode
                  ? 'bg-gradient-to-br from-emerald-950/80 to-slate-900 border-emerald-800/50'
                  : 'bg-gradient-to-br from-emerald-50 to-amber-50/60 border-emerald-200/60'
              }`}>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-amber-300 flex items-center justify-center font-black text-xs shadow-sm">
                    {level}
                  </div>
                  <div>
                    <p className={`text-xs font-extrabold ${darkMode ? 'text-white' : 'text-emerald-950'}`}>{getRankTitle(level)}</p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">MTsN 2 Pasuruan</p>
                  </div>
                </div>
                <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Raih <span className="font-bold text-emerald-600 dark:text-emerald-400">{xpForNextLevel - xp} XP</span> lagi menuju Level {level + 1}!
                </p>
              </div>
            </div>
          </nav>
        </aside>

        {/* AREA KONTEN UTAMA */}
        <main className="flex-1 min-w-0">

          {/* ================================================================
              TAB 1: BERANDA SISWA (BENTO GRID)
          ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-5">

              {/* BENTO ROW 1: HERO BANNER + QUICK STATS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

                {/* Hero Bento Card (8 Kolom) */}
                <div className="lg:col-span-8 relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-700/60 flex flex-col justify-between">
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-bold mb-4">
                      <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>Kurikulum Merdeka & Berbasis Cinta • Kemenag RI</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2.5 leading-tight">
                      Master English with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">Love & Character</span>
                    </h2>
                    <p className="text-emerald-100/90 text-sm leading-relaxed mb-6 max-w-xl">
                      Selamat datang siswa <strong>{CURRICULUM_DATA[selectedGrade].title}</strong> MTsN 2 Pasuruan! Eksplorasi materi Bahasa Inggris modern yang terintegrasi dengan Panca Cinta.
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('materials')}
                      className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Mulai Belajar</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('speaking')}
                      className="px-5 py-3 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 backdrop-blur-md text-amber-200 border border-amber-300/30 font-bold text-sm transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                    >
                      <Mic className="w-4 h-4 text-amber-300" />
                      <span>Speaking Lab</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('tutor')}
                      className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold text-sm transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Chat Ustadz AI</span>
                    </button>
                  </div>

                  <div className="absolute -right-12 -bottom-12 w-60 h-60 rounded-full bg-gradient-to-tr from-amber-400/20 to-emerald-400/20 blur-2xl pointer-events-none" />
                  <div className="absolute right-8 top-8 w-24 h-24 rounded-3xl rotate-12 border border-white/10 bg-white/5 backdrop-blur-sm pointer-events-none hidden sm:block" />
                </div>

                {/* Bento Stats Stack (4 Kolom) */}
                <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
                  <div className={`p-4 rounded-3xl backdrop-blur-xl border transition-all hover:-translate-y-0.5 flex items-center gap-4 ${
                    darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
                  }`}>
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Materi Selesai</p>
                      <p className="text-xl font-black">
                        {completedMaterials.filter(id => id.startsWith(`${selectedGrade}-`)).length} <span className="text-sm font-semibold text-slate-400">/ {CURRICULUM_DATA[selectedGrade].materials.length} Topik</span>
                      </p>
                    </div>
                  </div>

                  <div className={`p-4 rounded-3xl backdrop-blur-xl border transition-all hover:-translate-y-0.5 flex items-center gap-4 ${
                    darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
                  }`}>
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-500/20">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kosakata Hafal</p>
                      <p className="text-xl font-black">
                        {masteredCards.filter(id => id.startsWith(`fc${selectedGrade}-`)).length} <span className="text-sm font-semibold text-slate-400">/ {CURRICULUM_DATA[selectedGrade].flashcards.length} Kata</span>
                      </p>
                    </div>
                  </div>

                  <div className={`p-4 rounded-3xl backdrop-blur-xl border transition-all hover:-translate-y-0.5 flex items-center gap-4 ${
                    darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
                  }`}>
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-sky-500/20">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Skor Kuis Terbaik</p>
                      <p className="text-xl font-black">
                        {quizScores[selectedGrade] !== undefined ? `${quizScores[selectedGrade]}%` : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BENTO ROW 2: PANCA CINTA KURIKULUM BERBASIS CINTA KEMENAG */}
              <div className={`rounded-[2rem] p-6 backdrop-blur-xl border transition-colors ${
                darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-black flex items-center gap-2">
                      <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                      <span>Panca Cinta • Kurikulum Berbasis Cinta (KBC)</span>
                    </h3>
                    <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Pilih salah satu pilar cinta untuk memfilter materi Bahasa Inggris yang relevan:
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {Object.values(LOVE_PILLARS).map((pillar) => (
                    <div
                      key={pillar.id}
                      onClick={() => {
                        setSelectedPillarFilter(pillar.id);
                        setActiveTab('materials');
                      }}
                      className={`p-4 rounded-2xl border transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group ${
                        darkMode
                          ? 'bg-slate-950/60 border-slate-800 hover:border-emerald-500/60 hover:bg-slate-900'
                          : 'bg-slate-50/80 border-slate-200/70 hover:border-emerald-400 hover:bg-white hover:shadow-md'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-2xl group-hover:scale-110 transition-transform">{pillar.icon}</span>
                          <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </div>
                        <h4 className="text-xs font-extrabold">{pillar.label}</h4>
                        <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 italic mb-1.5">{pillar.enLabel}</p>
                      </div>
                      <p className={`text-[11px] leading-snug ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* BENTO ROW 3: DAILY WISDOM + DAILY QUESTS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

                {/* Daily Wisdom Card (5 Kolom) */}
                <div className={`lg:col-span-5 rounded-[2rem] p-6 border flex flex-col justify-between ${
                  darkMode
                    ? 'bg-gradient-to-br from-amber-950/40 via-slate-900/90 to-emerald-950/40 border-amber-500/20'
                    : 'bg-gradient-to-br from-amber-50 via-white to-emerald-50/60 border-amber-200/80 shadow-sm'
                }`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-[11px] font-extrabold">
                        ✨ Daily Wisdom
                      </span>
                      <button
                        onClick={() => speakEnglish(todayQuote.en)}
                        className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all cursor-pointer"
                        title="Dengarkan Pelafalan"
                      >
                        <Volume2 className={`w-4 h-4 ${speakingText === todayQuote.en ? 'animate-pulse text-amber-300' : ''}`} />
                      </button>
                    </div>
                    <blockquote className={`text-base sm:text-lg font-extrabold italic leading-snug ${
                      darkMode ? 'text-white' : 'text-emerald-950'
                    }`}>
                      "{todayQuote.en}"
                    </blockquote>
                    <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      "{todayQuote.id}"
                    </p>
                  </div>
                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800">
                    {todayQuote.source}
                  </p>
                </div>

                {/* Misi Harian Card (7 Kolom) */}
                <div className={`lg:col-span-7 rounded-[2rem] p-6 backdrop-blur-xl border ${
                  darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
                }`}>
                  <h3 className="text-base font-black mb-4 flex items-center gap-2">
                    <Compass className="w-5 h-5 text-emerald-500" />
                    <span>Misi Harian Siswa MTsN 2 Pasuruan</span>
                  </h3>
                  <div className="space-y-2.5">
                    {[
                      {
                        title: `Pelajari minimal 1 materi Bahasa Inggris Kelas ${selectedGrade}`,
                        xp: "+50 XP",
                        done: completedMaterials.some(id => id.startsWith(`${selectedGrade}-`)),
                        action: () => setActiveTab('materials')
                      },
                      {
                        title: "Latihan Speaking & cek skor kemiripan pengucapan native",
                        xp: "+25 XP",
                        done: Object.keys(bestPronunciationScores).length > 0,
                        action: () => setActiveTab('speaking')
                      },
                      {
                        title: `Selesaikan Tantangan Kuis Kelas ${selectedGrade}`,
                        xp: "+100 XP",
                        done: quizScores[selectedGrade] !== undefined,
                        action: () => setActiveTab('quiz')
                      }
                    ].map((quest, idx) => (
                      <div
                        key={idx}
                        onClick={quest.action}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          quest.done
                            ? darkMode
                              ? 'bg-emerald-950/50 border-emerald-800/60'
                              : 'bg-emerald-50/80 border-emerald-200'
                            : darkMode
                              ? 'bg-slate-950/60 hover:bg-slate-900 border-slate-800'
                              : 'bg-slate-50/80 hover:bg-emerald-50/40 border-slate-200/70'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                            quest.done
                              ? 'bg-emerald-600 text-white'
                              : darkMode ? 'border-2 border-slate-700 bg-slate-900' : 'border-2 border-slate-300 bg-white'
                          }`}>
                            {quest.done && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <span className={`text-xs sm:text-sm font-bold ${
                            quest.done ? 'line-through text-slate-400' : ''
                          }`}>
                            {quest.title}
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-xl bg-amber-400/20 text-amber-700 dark:text-amber-300 text-xs font-extrabold flex-shrink-0">
                          {quest.xp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ================================================================
              TAB 2: MATERI INTERAKTIF (KURIKULUM MERDEKA & BERBASIS CINTA)
          ================================================================ */}
          {activeTab === 'materials' && (
            <div className="space-y-6">
              <div className={`rounded-[2rem] p-6 backdrop-blur-xl border space-y-4 ${
                darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Kurikulum Merdeka & Berbasis Cinta • MTsN 2 Pasuruan
                    </span>
                    <h2 className="text-2xl font-black mt-0.5">
                      {CURRICULUM_DATA[selectedGrade].title}
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {CURRICULUM_DATA[selectedGrade].subtitle}
                    </p>
                  </div>
                  {selectedMaterial && (
                    <button
                      onClick={() => setSelectedMaterial(null)}
                      className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 self-start cursor-pointer transition-colors ${
                        darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Daftar Topik</span>
                    </button>
                  )}
                </div>

                {!selectedMaterial && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    <button
                      onClick={() => setSelectedPillarFilter('ALL')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                        selectedPillarFilter === 'ALL'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                          : darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Semua Pilar Cinta
                    </button>
                    {Object.values(LOVE_PILLARS).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPillarFilter(p.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                          selectedPillarFilter === p.id
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                            : darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <span>{p.icon}</span>
                        <span>{p.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!selectedMaterial ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {CURRICULUM_DATA[selectedGrade].materials
                    .filter((mat) => selectedPillarFilter === 'ALL' || mat.pillar === selectedPillarFilter)
                    .map((mat) => {
                      const isCompleted = completedMaterials.includes(mat.id);
                      const pillarInfo = LOVE_PILLARS[mat.pillar];
                      return (
                        <div
                          key={mat.id}
                          onClick={() => setSelectedMaterial(mat)}
                          className={`rounded-[2rem] p-6 backdrop-blur-xl border transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group ${
                            darkMode
                              ? 'bg-slate-900/75 border-slate-800 hover:border-emerald-500/60'
                              : 'bg-white/90 border-white hover:border-emerald-400 shadow-sm hover:shadow-xl'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <span className={`text-3xl w-14 h-14 rounded-2xl flex items-center justify-center border ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50 border-emerald-100'
                              }`}>
                                {mat.icon}
                              </span>
                              {isCompleted ? (
                                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
                                </span>
                              ) : (
                                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                                  +50 XP
                                </span>
                              )}
                            </div>

                            {pillarInfo && (
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-2.5 ${pillarInfo.badgeClass}`}>
                                <span>{pillarInfo.icon}</span>
                                <span>{pillarInfo.label}</span>
                              </span>
                            )}

                            <h3 className="text-lg font-black group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                              {mat.title}
                            </h3>
                            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                              {mat.indoTitle}
                            </p>
                            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                              {mat.summary}
                            </p>
                          </div>

                          <div className={`mt-6 pt-4 border-t flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-extrabold text-sm ${
                            darkMode ? 'border-slate-800' : 'border-slate-100'
                          }`}>
                            <span>Pelajari Sekarang</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div className={`rounded-[2rem] p-6 sm:p-8 backdrop-blur-xl border space-y-6 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-md'
                }`}>
                  <div className={`flex items-start gap-4 pb-6 border-b ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    <span className={`text-4xl w-16 h-16 rounded-2xl flex items-center justify-center border flex-shrink-0 ${
                      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50 border-emerald-100'
                    }`}>
                      {selectedMaterial.icon}
                    </span>
                    <div>
                      {LOVE_PILLARS[selectedMaterial.pillar] && (
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border mb-2 ${LOVE_PILLARS[selectedMaterial.pillar].badgeClass}`}>
                          <span>{LOVE_PILLARS[selectedMaterial.pillar].icon}</span>
                          <span>Pilar KBC: {LOVE_PILLARS[selectedMaterial.pillar].label}</span>
                        </span>
                      )}
                      <h3 className="text-2xl font-black">
                        {selectedMaterial.title}
                      </h3>
                      <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {selectedMaterial.indoTitle}
                      </p>
                    </div>
                  </div>

                  {selectedMaterial.loveReflection && (
                    <div className={`rounded-2xl p-5 border flex items-start gap-3.5 ${
                      darkMode
                        ? 'bg-rose-950/30 border-rose-500/20'
                        : 'bg-gradient-to-r from-rose-50 via-amber-50/70 to-emerald-50/70 border-rose-200/70'
                    }`}>
                      <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Heart className="w-5 h-5 fill-rose-500" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">
                          Refleksi Kurikulum Berbasis Cinta (KBC)
                        </h4>
                        <p className={`text-sm font-medium leading-relaxed ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                          "{selectedMaterial.loveReflection}"
                        </p>
                      </div>
                    </div>
                  )}

                  <div className={`rounded-2xl p-5 border ${
                    darkMode ? 'bg-emerald-950/30 border-emerald-800/50' : 'bg-emerald-50/60 border-emerald-100'
                  }`}>
                    <h4 className="text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                      Penjelasan Materi
                    </h4>
                    <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                      {selectedMaterial.explanation}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                      Rumus & Poin Penting
                    </h4>
                    <ul className="space-y-2">
                      {selectedMaterial.keyPoints.map((point, idx) => (
                        <li key={idx} className={`flex items-start gap-2.5 text-sm p-3.5 rounded-2xl border ${
                          darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200/60 text-slate-700'
                        }`}>
                          <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                      Contoh Kalimat Konteks Madrasah (Klik ikon suara)
                    </h4>
                    <div className="space-y-3">
                      {selectedMaterial.madrasahExamples.map((ex, idx) => {
                        const isSpeaking = speakingText === ex.en;
                        return (
                          <div
                            key={idx}
                            className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                              darkMode
                                ? 'bg-slate-950/70 border-slate-800 hover:border-emerald-500/50'
                                : 'bg-gradient-to-r from-white to-emerald-50/40 border-slate-200 hover:border-emerald-300'
                            }`}
                          >
                            <div className="space-y-1">
                              <p className={`text-base font-extrabold ${darkMode ? 'text-white' : 'text-emerald-950'}`}>
                                "{ex.en}"
                              </p>
                              <p className={`text-sm italic ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                {ex.id}
                              </p>
                            </div>
                            <button
                              onClick={() => speakEnglish(ex.en)}
                              className={`p-3 rounded-2xl transition-all flex-shrink-0 cursor-pointer ${
                                isSpeaking
                                  ? 'bg-amber-400 text-slate-950 scale-105 shadow-md'
                                  : darkMode
                                    ? 'bg-emerald-500/20 hover:bg-emerald-600 text-emerald-300 hover:text-white'
                                    : 'bg-emerald-100 hover:bg-emerald-600 text-emerald-800 hover:text-white'
                              }`}
                              title="Dengarkan Pelafalan Bahasa Inggris"
                            >
                              <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    <button
                      onClick={() => {
                        setActiveTab('tutor');
                        sendMessageToGemini(`Ustadz AI, tolong jelaskan lebih lanjut dan beri 2 contoh tambahan untuk materi Kelas ${selectedGrade} tentang "${selectedMaterial.title}".`);
                      }}
                      className="px-4 py-2.5 rounded-2xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-700 dark:text-amber-300 font-extrabold text-sm flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Minta Contoh ke Ustadz AI</span>
                    </button>

                    <button
                      onClick={() => handleCompleteMaterial(selectedMaterial.id)}
                      className={`px-6 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
                        completedMaterials.includes(selectedMaterial.id)
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-600/25'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>
                        {completedMaterials.includes(selectedMaterial.id)
                          ? 'Materi Selesai Dipelajari'
                          : 'Tandai Selesai (+50 XP)'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 3: SPEAKING & PRONUNCIATION LAB (NATIVE SIMILARITY SCORE)
          ================================================================ */}
          {activeTab === 'speaking' && (
            <div className="space-y-6">
              <div className={`rounded-[2rem] p-6 backdrop-blur-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
              }`}>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold mb-1.5">
                    <Mic className="w-3.5 h-3.5" />
                    <span>Pronunciation & Native Similarity Lab • Kelas {selectedGrade}</span>
                  </div>
                  <h2 className="text-2xl font-black">
                    Latihan Speaking & Skor Kemiripan Native
                  </h2>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Dengarkan contoh native, rekam suaramu, dan lihat persentase kemiripan pengucapan beserta rujukan kamus native.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {currentSpeakingList.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectSpeakingPreset(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        speakingIdx === idx && !customSpeakingText.trim()
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                          : darkMode
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Kalimat {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Kolom Kiri: Target Native & Kontrol Rekaman */}
                <div className={`lg:col-span-7 rounded-[2rem] p-6 sm:p-7 backdrop-blur-xl border space-y-5 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-sm'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {!customSpeakingText.trim() && LOVE_PILLARS[activeSpeakingItem.pillar] ? (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${LOVE_PILLARS[activeSpeakingItem.pillar].badgeClass}`}>
                        <span>{LOVE_PILLARS[activeSpeakingItem.pillar].icon}</span>
                        <span>{LOVE_PILLARS[activeSpeakingItem.pillar].label}</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                        Kalimat Kustom Siswa
                      </span>
                    )}

                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center gap-1">
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>
                        Skor Terbaik: {
                          bestPronunciationScores[activeSpeakingKey] !== undefined
                            ? `${bestPronunciationScores[activeSpeakingKey]}%`
                            : '—'
                        }
                      </span>
                    </span>
                  </div>

                  <div className={`p-5 rounded-3xl border space-y-2.5 ${
                    darkMode
                      ? 'bg-gradient-to-br from-emerald-950/60 via-slate-950 to-teal-950/50 border-emerald-800/50'
                      : 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-200/80'
                  }`}>
                    <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Target Pelafalan Native (English)
                    </p>
                    <p className={`text-xl sm:text-2xl font-black leading-snug ${
                      darkMode ? 'text-white' : 'text-emerald-950'
                    }`}>
                      "{activeTargetSentence}"
                    </p>

                    {!customSpeakingText.trim() && (
                      <>
                        <p className="text-xs sm:text-sm font-mono text-amber-600 dark:text-amber-400 break-words">
                          IPA: {activeSpeakingItem.ipa}
                        </p>
                        <p className={`text-xs sm:text-sm italic ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                          Arti: "{activeSpeakingItem.indo}"
                        </p>
                      </>
                    )}

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => speakEnglish(activeTargetSentence)}
                        className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                      >
                        <Volume2 className={`w-4 h-4 ${speakingText === activeTargetSentence ? 'animate-bounce text-amber-300' : ''}`} />
                        <span>Dengar Suara Native</span>
                      </button>

                      {/* Pemilih Kecepatan Audio Normal / Lambat */}
                      <div className={`inline-flex items-center p-1 rounded-2xl border text-xs font-extrabold ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                      }`}>
                        <button
                          type="button"
                          onClick={() => {
                            setSpeechRate(0.95);
                            speakEnglish(activeTargetSentence, 0.95);
                          }}
                          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                            speechRate === 0.95
                              ? 'bg-emerald-600 text-white'
                              : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Normal (1.0x)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSpeechRate(0.72);
                            speakEnglish(activeTargetSentence, 0.72);
                          }}
                          className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                            speechRate === 0.72
                              ? 'bg-amber-400 text-slate-950'
                              : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Lambat (0.72x)
                        </button>
                      </div>

                      {!customSpeakingText.trim() && activeSpeakingItem.sourceUrl && (
                        <a
                          href={activeSpeakingItem.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-3.5 py-2.5 rounded-2xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                            darkMode
                              ? 'bg-slate-900 border-slate-700 text-emerald-300 hover:bg-slate-800'
                              : 'bg-white border-slate-200 text-emerald-800 hover:bg-emerald-50'
                          }`}
                        >
                          <span>Sumber Kamus Native</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {!customSpeakingText.trim() && (
                    <div className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 ${
                      darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-amber-50/70 border-amber-200/70 text-slate-700'
                    }`}>
                      <p className="font-extrabold text-amber-700 dark:text-amber-300">
                        💡 Tips Pronunciation & Sumber Rujukan:
                      </p>
                      <p>{activeSpeakingItem.tips}</p>
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        Sumber: {activeSpeakingItem.sourceName}
                      </p>
                    </div>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={toggleSpeechRecording}
                      className={`flex-1 px-6 py-4 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-lg ${
                        isRecording
                          ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-rose-600/30 animate-pulse'
                          : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-amber-500/25'
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <MicOff className="w-5 h-5" />
                          <span>Sedang Merekam... Klik untuk Berhenti</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-5 h-5" />
                          <span>Mulai Bicara & Cek Kemiripan</span>
                        </>
                      )}
                    </button>
                  </div>

                  {speechError && (
                    <div className={`p-3.5 rounded-2xl border text-xs font-medium ${
                      darkMode ? 'bg-amber-950/40 border-amber-800/60 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}>
                      {speechError}
                    </div>
                  )}

                  <div className={`pt-3 border-t space-y-2 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Coba Kalimat Sendiri atau Ketik Hasil Ucapan untuk Hitung Skor
                    </label>
                    <input
                      type="text"
                      value={customSpeakingText}
                      onChange={(e) => {
                        setCustomSpeakingText(e.target.value);
                        setPronunciationResult(null);
                      }}
                      placeholder="Opsional: ketik kalimat target Bahasa Inggris buatanmu sendiri..."
                      className={`w-full text-xs sm:text-sm rounded-2xl px-4 py-2.5 border focus:outline-none ${
                        darkMode
                          ? 'bg-slate-950 text-white border-slate-800 focus:border-emerald-500'
                          : 'bg-slate-100 text-slate-800 border-transparent focus:border-emerald-500 focus:bg-white'
                      }`}
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={spokenTranscript}
                        onChange={(e) => setSpokenTranscript(e.target.value)}
                        placeholder="Hasil suara terdeteksi (atau ketik ucapanmu di sini)..."
                        className={`flex-1 text-xs sm:text-sm rounded-2xl px-4 py-2.5 border focus:outline-none ${
                          darkMode
                            ? 'bg-slate-950 text-white border-slate-800 focus:border-emerald-500'
                            : 'bg-slate-100 text-slate-800 border-transparent focus:border-emerald-500 focus:bg-white'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => handleEvaluateTranscript(spokenTranscript)}
                        className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm cursor-pointer"
                      >
                        Hitung Skor
                      </button>
                    </div>
                  </div>
                </div>

                {/* Kolom Kanan: Hasil Skor Kemiripan Native & Analisis Kata */}
                <div className={`lg:col-span-5 rounded-[2rem] p-6 sm:p-7 backdrop-blur-xl border flex flex-col justify-between space-y-5 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-sm'
                }`}>
                  <div>
                    <h3 className="text-base font-black mb-1 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                      <span>Skor Kemiripan dengan Native</span>
                    </h3>
                    <p className={`text-xs mb-5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Dihitung berdasarkan kecocokan artikulasi & ejaan kata terhadap target pelafalan native.
                    </p>

                    {!pronunciationResult ? (
                      <div className={`rounded-3xl p-6 border text-center space-y-3 ${
                        darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200/70'
                      }`}>
                        <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                          <Mic className="w-7 h-7" />
                        </div>
                        <p className="text-sm font-extrabold">Belum Ada Rekaman Ucapan</p>
                        <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Klik <strong>Mulai Bicara & Cek Kemiripan</strong> lalu ucapkan kalimat di samping untuk melihat skor persentase kemiripannya.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-5">
                        <div className={`rounded-3xl p-5 border text-center ${
                          pronunciationResult.score >= 80
                            ? darkMode
                              ? 'bg-emerald-950/50 border-emerald-700/60'
                              : 'bg-emerald-50 border-emerald-200'
                            : darkMode
                              ? 'bg-amber-950/40 border-amber-700/50'
                              : 'bg-amber-50/80 border-amber-200'
                        }`}>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Tingkat Kemiripan Native
                          </p>
                          <p className={`text-5xl font-black my-1.5 ${
                            pronunciationResult.score >= 80
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}>
                            {pronunciationResult.score}%
                          </p>
                          <div className={`w-full h-2.5 rounded-full overflow-hidden my-3 ${
                            darkMode ? 'bg-slate-800' : 'bg-white'
                          }`}>
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 transition-all duration-500"
                              style={{ width: `${pronunciationResult.score}%` }}
                            />
                          </div>
                          <p className={`text-xs sm:text-sm font-semibold leading-relaxed ${
                            darkMode ? 'text-slate-200' : 'text-slate-700'
                          }`}>
                            {pronunciationResult.feedback}
                          </p>
                        </div>

                        {spokenTranscript && (
                          <div className={`p-3.5 rounded-2xl border text-xs ${
                            darkMode ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}>
                            <span className="font-extrabold block text-[11px] uppercase text-slate-400 mb-0.5">
                              Terbaca oleh Sistem:
                            </span>
                            <span className="italic font-semibold">"{spokenTranscript}"</span>
                          </div>
                        )}

                        <div>
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                            Evaluasi Kata per Kata
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pronunciationResult.wordResults.map((wRes, i) => (
                              <span
                                key={i}
                                onClick={() => speakEnglish(wRes.word)}
                                title="Klik untuk dengar pelafalan kata ini"
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition-transform hover:scale-105 ${
                                  wRes.status === 'accurate'
                                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                    : wRes.status === 'close'
                                      ? 'bg-amber-400/20 text-amber-800 dark:text-amber-300 border-amber-400/40'
                                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                                }`}
                              >
                                {wRes.word} • {wRes.similarity}%
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={`pt-4 border-t text-[11px] space-y-1 ${
                    darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
                  }`}>
                    <p className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      Sumber Rujukan Pelafalan Native:
                    </p>
                    <p>
                      Cambridge Dictionary • Oxford Learner's Dictionaries • Merriam-Webster & Web Speech API (en-US).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: KOSAKATA & FLASHCARD INTERAKTIF
          ================================================================ */}
          {activeTab === 'flashcards' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="text-center">
                <span className="px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold">
                  3D Vocabulary Cards • Kelas {selectedGrade}
                </span>
                <h2 className="text-2xl font-black mt-2">
                  Kartu Kosakata Pintar
                </h2>
                <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Ketuk kartu untuk membalik dan melihat makna serta contoh kalimatnya.
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 px-2">
                <span>Kartu {currentCardIndex + 1} dari {currentGradeFlashcards.length}</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  Hafal: {masteredCards.filter(id => id.startsWith(`fc${selectedGrade}-`)).length} / {currentGradeFlashcards.length}
                </span>
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative w-full min-h-[310px] sm:min-h-[340px] cursor-pointer group"
              >
                <div className={`w-full h-full rounded-[2rem] p-8 transition-all duration-300 shadow-xl border-2 flex flex-col items-center justify-center text-center ${
                  isFlipped
                    ? 'bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-950 text-white border-amber-400/70'
                    : darkMode
                      ? 'bg-slate-900/90 text-white border-slate-800 hover:border-emerald-500/60'
                      : 'bg-white text-slate-800 border-white hover:border-emerald-400'
                }`}>

                  {!isFlipped ? (
                    <div className="space-y-4 w-full">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                        darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                      }`}>
                        English Word
                      </span>
                      <h3 className="text-4xl sm:text-5xl font-black tracking-tight">
                        {activeFlashcard.en}
                      </h3>
                      <p className="text-base font-mono text-emerald-600 dark:text-emerald-400">
                        {activeFlashcard.phonetic}
                      </p>
                      <div className="pt-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakEnglish(activeFlashcard.en);
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 dark:text-emerald-300 font-extrabold text-sm transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Dengarkan Pengucapan</span>
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 pt-4 flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" /> Ketuk kartu untuk membalik
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 w-full">
                      <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-extrabold uppercase tracking-wider">
                        Arti & Penggunaan
                      </span>
                      <h3 className="text-3xl sm:text-4xl font-black text-amber-300">
                        {activeFlashcard.indo}
                      </h3>
                      <div className="bg-black/30 backdrop-blur-md p-4 rounded-2xl border border-white/10 max-w-md mx-auto">
                        <p className="text-[11px] text-emerald-300 uppercase font-extrabold mb-1">Contoh Kalimat:</p>
                        <p className="text-sm sm:text-base font-medium text-white italic">
                          "{activeFlashcard.example}"
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakEnglish(activeFlashcard.example);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs hover:bg-amber-300 transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Dengarkan Kalimat</span>
                        </button>
                      </div>
                      <p className="text-xs text-emerald-200 pt-2 flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" /> Ketuk untuk kembali
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl backdrop-blur-xl border ${
                darkMode ? 'bg-slate-900/75 border-slate-800' : 'bg-white/90 border-white shadow-sm'
              }`}>
                <button
                  onClick={prevCard}
                  className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-colors ${
                    darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  onClick={() => handleToggleMastered(activeFlashcard.id)}
                  className={`px-5 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all cursor-pointer ${
                    masteredCards.includes(activeFlashcard.id)
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'bg-amber-400/20 hover:bg-amber-400/30 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {masteredCards.includes(activeFlashcard.id) ? 'Sudah Hafal ✓' : 'Tandai Hafal (+20 XP)'}
                  </span>
                </button>

                <button
                  onClick={nextCard}
                  className={`px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-colors ${
                    darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 5: KUIS & TANTANGAN INTERAKTIF
          ================================================================ */}
          {activeTab === 'quiz' && (
            <div className="max-w-2xl mx-auto">
              {!quizStarted ? (
                <div className={`rounded-[2rem] p-8 backdrop-blur-xl border text-center space-y-5 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-sm'
                }`}>
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 text-amber-300 flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
                    <Trophy className="w-10 h-10" />
                  </div>
                  <div>
                    <span className="px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                      Evaluasi Interaktif • Kelas {selectedGrade}
                    </span>
                    <h2 className="text-2xl font-black mt-2">
                      Tantangan Bahasa Inggris MTsN 2 Pasuruan
                    </h2>
                    <p className={`text-sm mt-2 max-w-md mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Uji pemahamanmu pada materi Kelas {selectedGrade} yang terintegrasi dengan Kurikulum Berbasis Cinta.
                    </p>
                  </div>

                  {quizScores[selectedGrade] !== undefined && (
                    <div className="inline-block px-4 py-2 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 text-xs font-extrabold">
                      Skor Tertinggi Kamu: {quizScores[selectedGrade]}%
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      onClick={() => setQuizStarted(true)}
                      className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      Bismillah, Mulai Kuis!
                    </button>
                  </div>
                </div>
              ) : quizFinished ? (
                <div className={`rounded-[2rem] p-8 backdrop-blur-xl border text-center space-y-6 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-sm'
                }`}>
                  <div className="w-20 h-20 rounded-full bg-amber-400/20 text-amber-500 flex items-center justify-center mx-auto">
                    <Award className="w-12 h-12" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black">
                      Alhamdulillah, Kuis Selesai!
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Hasil evaluasi belajarmu untuk Kelas {selectedGrade}:
                    </p>
                  </div>

                  <div className={`rounded-3xl p-6 border max-w-sm mx-auto ${
                    darkMode ? 'bg-emerald-950/40 border-emerald-800/60' : 'bg-emerald-50 border-emerald-200'
                  }`}>
                    <p className="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">Skor Akhir Kamu</p>
                    <p className="text-5xl font-black my-2">
                      {Math.round((currentSessionScore / currentGradeQuizzes.length) * 100)}%
                    </p>
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                      Benar {currentSessionScore} dari {currentGradeQuizzes.length} soal
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={resetQuiz}
                      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Ulangi Kuis</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('materials')}
                      className={`px-6 py-3 rounded-2xl font-bold text-sm cursor-pointer ${
                        darkMode ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Kembali ke Materi
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`rounded-[2rem] p-6 sm:p-8 backdrop-blur-xl border space-y-6 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-sm'
                }`}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-400">
                      <span>Soal {currentQuestionIdx + 1} dari {currentGradeQuizzes.length}</span>
                      <span className="text-emerald-600 dark:text-emerald-400">Skor: {currentSessionScore}</span>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                        style={{ width: `${((currentQuestionIdx + 1) / currentGradeQuizzes.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className={`p-5 rounded-2xl border ${
                    darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200/70'
                  }`}>
                    <p className="text-base sm:text-lg font-extrabold whitespace-pre-line leading-relaxed">
                      {currentGradeQuizzes[currentQuestionIdx].question}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {currentGradeQuizzes[currentQuestionIdx].options.map((opt, idx) => {
                      const isSelected = selectedAnswer === idx;
                      const isCorrect = idx === currentGradeQuizzes[currentQuestionIdx].correct;

                      let btnStyle = darkMode
                        ? "bg-slate-950/50 border-slate-800 hover:border-emerald-500/60 text-slate-200"
                        : "bg-white border-slate-200 hover:border-emerald-400 text-slate-700";

                      if (isAnswerSubmitted) {
                        if (isCorrect) {
                          btnStyle = darkMode
                            ? "bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold"
                            : "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                        } else if (isSelected && !isCorrect) {
                          btnStyle = darkMode
                            ? "bg-rose-950/60 border-rose-500 text-rose-200"
                            : "bg-rose-50 border-rose-500 text-rose-900";
                        } else {
                          btnStyle = "opacity-50 border-slate-200 dark:border-slate-800";
                        }
                      } else if (isSelected) {
                        btnStyle = darkMode
                          ? "bg-emerald-950/50 border-emerald-500 text-white font-bold ring-2 ring-emerald-500/20"
                          : "bg-emerald-50 border-emerald-600 text-emerald-950 font-bold ring-2 ring-emerald-600/20";
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswerSubmitted}
                          onClick={() => setSelectedAnswer(idx)}
                          className={`w-full p-4 rounded-2xl border-2 text-left text-sm sm:text-base transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center flex-shrink-0 ${
                              darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                          {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />}
                          {isAnswerSubmitted && isSelected && !isCorrect && <X className="w-5 h-5 text-rose-500 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswerSubmitted && (
                    <div className={`p-4 rounded-2xl border text-sm leading-relaxed ${
                      selectedAnswer === currentGradeQuizzes[currentQuestionIdx].correct
                        ? darkMode
                          ? 'bg-emerald-950/50 border-emerald-700/60 text-emerald-200'
                          : 'bg-emerald-50/90 border-emerald-200 text-emerald-900'
                        : darkMode
                          ? 'bg-amber-950/40 border-amber-700/50 text-amber-200'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}>
                      <p className="font-black mb-1">
                        {selectedAnswer === currentGradeQuizzes[currentQuestionIdx].correct
                          ? '🎉 MasyaAllah, Jawabanmu Benar!'
                          : '💡 Pembahasan:'}
                      </p>
                      <p>{currentGradeQuizzes[currentQuestionIdx].explanation}</p>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    {!isAnswerSubmitted ? (
                      <button
                        onClick={handleAnswerSubmit}
                        disabled={selectedAnswer === null}
                        className={`px-6 py-3 rounded-2xl font-extrabold text-sm transition-all ${
                          selectedAnswer === null
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md cursor-pointer'
                        }`}
                      >
                        Periksa Jawaban
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-md cursor-pointer"
                      >
                        <span>
                          {currentQuestionIdx + 1 < currentGradeQuizzes.length ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 6: AI ENGLISH TUTOR / USTADZ AI (GEMINI API)
          ================================================================ */}
          {activeTab === 'tutor' && (
            <div className={`rounded-[2rem] backdrop-blur-xl border overflow-hidden flex flex-col h-[72vh] min-h-[500px] ${
              darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/95 border-white shadow-md'
            }`}>

              <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 flex items-center justify-center font-black shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-base flex items-center gap-2">
                      <span>Ustadz AI • Smart Tutor</span>
                      <span className="px-2 py-0.5 text-[10px] bg-emerald-950/70 text-emerald-300 rounded-full border border-emerald-500/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                      </span>
                    </h3>
                    <p className="text-xs text-emerald-200">
                      Pendamping Belajar Bahasa Inggris Kelas {selectedGrade} • Kurikulum Berbasis Cinta
                    </p>
                  </div>
                </div>
              </div>

              <div className={`px-4 py-2.5 border-b flex items-center gap-2 overflow-x-auto ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-emerald-50/70 border-emerald-100'
              }`}>
                <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex-shrink-0">Ide Tanya:</span>
                {[
                  "Buatkan dialog Bahasa Inggris tentang Cinta Lingkungan di madrasah!",
                  `Jelaskan materi Kelas ${selectedGrade} yang terintegrasi Panca Cinta`,
                  "Tolong koreksi kalimat ini: 'We must loving our homeland and respect each other'",
                  "Berikan 3 ungkapan empati & anti-bullying dalam Bahasa Inggris"
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessageToGemini(suggestion)}
                    disabled={isChatLoading}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex-shrink-0 ${
                      darkMode
                        ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
                        : 'bg-white hover:bg-amber-50 text-emerald-950 border-emerald-200'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <div className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 ${
                darkMode ? 'bg-slate-950/40' : 'bg-slate-50/50'
              }`}>
                {chatMessages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={idx}
                      className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-amber-300 flex items-center justify-center flex-shrink-0 text-xs font-black shadow-sm">
                          AI
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                          isUser
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-none'
                            : darkMode
                              ? 'bg-slate-900 text-slate-100 border border-slate-800 rounded-bl-none'
                              : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}

                {isChatLoading && (
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-700 text-amber-300 flex items-center justify-center text-xs font-black">
                      AI
                    </div>
                    <div className={`border rounded-2xl rounded-bl-none px-4 py-3 text-sm flex items-center gap-2 ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
                    }`}>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                      <span className="text-xs font-semibold ml-1">Ustadz AI sedang mengetik...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessageToGemini();
                }}
                className={`p-3 sm:p-4 border-t flex items-center gap-2.5 ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tulis pertanyaan grammar atau ajak ngobrol Bahasa Inggris..."
                  className={`flex-1 text-sm rounded-2xl px-4 py-3 border focus:outline-none transition-all ${
                    darkMode
                      ? 'bg-slate-950 text-white border-slate-800 focus:border-emerald-500'
                      : 'bg-slate-100 focus:bg-white text-slate-800 border-transparent focus:border-emerald-500'
                  }`}
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className={`p-3 rounded-2xl font-bold flex items-center justify-center transition-all ${
                    !chatInput.trim() || isChatLoading
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md cursor-pointer'
                  }`}
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          )}

        </main>
      </div>

      {/* ====================================================================
          3. FLOATING GLASS DOCK NAVIGATION (MOBILE / TABLET)
      ==================================================================== */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-40">
        <div className={`backdrop-blur-2xl rounded-3xl border shadow-2xl px-2 py-2 flex items-center justify-around ${
          darkMode
            ? 'bg-slate-900/85 border-slate-800 shadow-black/60'
            : 'bg-white/85 border-white shadow-emerald-950/15'
        }`}>
          {[
            { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
            { id: 'materials', label: 'Materi', icon: BookOpen },
            { id: 'speaking', label: 'Speaking', icon: Mic },
            { id: 'flashcards', label: 'Kosakata', icon: Layers },
            { id: 'quiz', label: 'Kuis', icon: HelpCircle },
            { id: 'tutor', label: 'Ustadz AI', icon: MessageCircle },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer ${
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 font-extrabold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className={`p-2 rounded-2xl mb-0.5 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30 -translate-y-0.5'
                    : ''
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ====================================================================
          4. MENU CEPAT KAMUS OXFORD (PRONUNCIATION + ARTI + PENJELASAN)
      ==================================================================== */}
      {isQuickDictOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-6"
          onClick={() => setIsQuickDictOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-[2rem] border shadow-2xl overflow-hidden transition-all max-h-[88vh] flex flex-col ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-white text-slate-800'
            }`}
          >
            {/* Header Modal Kamus */}
            <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center text-amber-300">
                  <BookMarked className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black leading-tight">
                    Quick Oxford Lookup (ID ↔ EN)
                  </h3>
                  <p className="text-[11px] text-emerald-200">
                    Cari dari Bahasa Indonesia maupun Inggris • IPA • Audio & Penjelasan Oxford
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsQuickDictOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Tutup Kamus Cepat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Pencarian Kata / Frasa */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              {/* Pemilih Arah Bahasa */}
              <div className={`grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl border ${
                darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200/70'
              }`}>
                {[
                  { id: 'AUTO', label: '🌐 Deteksi Otomatis' },
                  { id: 'ID_TO_EN', label: '🇮🇩 Indo → 🇬🇧 Inggris' },
                  { id: 'EN_TO_ID', label: '🇬🇧 Inggris → 🇮🇩 Indo' }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setDictDirection(mode.id)}
                    className={`py-2 px-2.5 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                      dictDirection === mode.id
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                        : darkMode
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  lookupOxfordStyle();
                }}
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={dictQuery}
                    onChange={(e) => setDictQuery(e.target.value)}
                    placeholder={
                      dictDirection === 'ID_TO_EN'
                        ? "Ketik kata/frasa Indonesia, misal: saling menghormati, merawat..."
                        : dictDirection === 'EN_TO_ID'
                          ? "Ketik kata/frasa Inggris, misal: look after, gratitude..."
                          : "Ketik kata/frasa Indonesia atau Inggris..."
                    }
                    autoFocus
                    className={`w-full text-sm rounded-2xl pl-10 pr-4 py-3 border focus:outline-none ${
                      darkMode
                        ? 'bg-slate-950 text-white border-slate-800 focus:border-emerald-500'
                        : 'bg-slate-100 text-slate-800 border-transparent focus:border-emerald-500 focus:bg-white'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!dictQuery.trim() || isDictLoading}
                  className={`px-5 py-3 rounded-2xl font-extrabold text-sm transition-all ${
                    !dictQuery.trim() || isDictLoading
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md cursor-pointer'
                  }`}
                >
                  {isDictLoading ? 'Mencari...' : 'Cari'}
                </button>
              </form>

              {/* Chip Contoh Cepat Bilingual */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 mr-1">Coba cepat:</span>
                {[
                  { label: "🇮🇩 saling menghormati", term: "saling menghormati", dir: "ID_TO_EN" },
                  { label: "🇮🇩 menjaga kebersihan", term: "menjaga kebersihan", dir: "ID_TO_EN" },
                  { label: "🇬🇧 look forward to", term: "look forward to", dir: "EN_TO_ID" },
                  { label: "🇬🇧 compassion", term: "compassion", dir: "EN_TO_ID" }
                ].map((sample) => (
                  <button
                    key={sample.term}
                    type="button"
                    onClick={() => {
                      setDictDirection(sample.dir);
                      lookupOxfordStyle(sample.term, sample.dir);
                    }}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                      darkMode
                        ? 'bg-slate-950 border-slate-800 text-emerald-300 hover:border-emerald-500/50'
                        : 'bg-emerald-50/80 border-emerald-200/70 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              {dictError && (
                <div className={`p-3.5 rounded-2xl border text-xs font-medium ${
                  darkMode ? 'bg-rose-950/40 border-rose-800/60 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}>
                  {dictError}
                </div>
              )}

              {isDictLoading && (
                <div className={`p-6 rounded-3xl border text-center space-y-2 ${
                  darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200/70'
                }`}>
                  <div className="w-7 h-7 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-slate-400">Mencari padanan & menyiapkan entri ala Kamus Oxford...</p>
                </div>
              )}

              {!isDictLoading && dictResult && (
                <div className={`rounded-3xl p-5 border space-y-4 ${
                  darkMode
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-gradient-to-br from-emerald-50/60 via-white to-amber-50/40 border-emerald-200/70'
                }`}>
                  {dictResult.isOfflineFallback && (
                    <div className={`px-3.5 py-2 rounded-2xl border text-[11px] font-extrabold flex items-center justify-between gap-2 ${
                      darkMode
                        ? 'bg-amber-950/40 border-amber-700/50 text-amber-300'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                    }`}>
                      <span>⚡ Mode Kamus Offline MTsN 2 Pasuruan (Instan Tanpa Kuota)</span>
                      <span>Oxford Style</span>
                    </div>
                  )}

                  {dictResult.detectedSourceLang === 'ID' && (
                    <div className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center justify-between gap-2 ${
                      darkMode
                        ? 'bg-emerald-950/50 border-emerald-800/60 text-emerald-300'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}>
                      <span>🇮🇩 Kata Indonesia: "{dictResult.sourceInput}"</span>
                      <span>→ 🇬🇧 Bahasa Inggris</span>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-2xl font-black tracking-tight">
                          {dictResult.englishTerm}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-[11px] font-extrabold italic">
                          {dictResult.partOfSpeech}
                        </span>
                      </div>
                      <p className="text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {dictResult.ipa}
                      </p>
                    </div>

                    <button
                      onClick={() => speakEnglish(dictResult.englishTerm)}
                      className="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all cursor-pointer flex-shrink-0"
                      title="Dengarkan Pronunciation"
                    >
                      <Volume2 className={`w-5 h-5 ${speakingText === dictResult.englishTerm ? 'animate-bounce text-amber-300' : ''}`} />
                    </button>
                  </div>

                  <div className={`p-3.5 rounded-2xl border ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
                  }`}>
                    <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      Arti & Penjelasan Ala Kamus Oxford
                    </p>
                    <p className="text-base font-extrabold mb-1.5">
                      {dictResult.meaningId}
                    </p>
                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {dictResult.oxfordExplanation}
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-2xl border ${
                    darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-emerald-50/60 border-emerald-100'
                  }`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1">
                          Contoh Kalimat
                        </p>
                        <p className="text-sm font-extrabold">
                          "{dictResult.exampleEn}"
                        </p>
                        <p className={`text-xs italic mt-0.5 ${
                          darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          {dictResult.exampleId}
                        </p>
                      </div>
                      <button
                        onClick={() => speakEnglish(dictResult.exampleEn)}
                        className="p-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 dark:text-emerald-300 cursor-pointer flex-shrink-0"
                        title="Dengarkan Contoh Kalimat"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {dictResult.loveNote && (
                    <p className={`text-xs leading-relaxed px-1 ${
                      darkMode ? 'text-amber-300/90' : 'text-amber-800'
                    }`}>
                      <strong>Catatan & Nilai KBC:</strong> {dictResult.loveNote}
                    </p>
                  )}

                  <div className="pt-1 flex justify-end">
                    <a
                      href={`https://www.oxfordlearnersdictionaries.com/definition/english/${encodeURIComponent(dictResult.englishTerm.toLowerCase().trim().replace(/\s+/g, '-'))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Buka di Oxford Learner's Dictionaries</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}