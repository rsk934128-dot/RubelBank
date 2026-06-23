/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';

export const translations: Record<Language, any> = {
  en: {
    title: "RubelBank International",
    tagline: "Bridging Homes, Protecting Dreams.",
    subtitle: "A Malaysia-to-Bangladesh Cross-Border Secure Fintech Hub Powered by GhostRecap Security.",
    nav: {
      remit: "Remit Tunnel",
      vault: "GhostRecap Vault",
      academy: "Developer Academy",
      business: "Business Model",
      tribute: "Our Vision & Tribute",
    },
    calculator: {
      title: "Secure Remittance Calculator",
      subtitle: "Instant conversion with guaranteed rates and zero hidden charges.",
      youSend: "You Send (MYR)",
      recipientGets: "Recipient Gets (BDT)",
      transferFee: "Transfer Fee",
      exchangeRate: "Exchange Rate",
      payoutSpeed: "Payout Speed",
      instant: "Instant (Within 2 Mins)",
      totalToPay: "Total to Pay",
      recipientReceives: "Recipient Receives",
      initiateBtn: "Initiate Secure Tunnel Transfer",
      calculatorDisclaimer: "Calculated using real-time interbank rates under Bank Negara Malaysia guidelines.",
      guaranteedText: "Rate guaranteed for 30 minutes",
    },
    vaultSim: {
      title: "GhostRecap Zero-Knowledge Tunnel",
      subtitle: "Experience how we encrypt and verify your remittance details privately without leaking metadata.",
      senderLabel: "Sender Name (in Malaysia)",
      recipientLabel: "Recipient Name (in Bangladesh)",
      amountLabel: "Amount to Send (MYR)",
      btnSimulate: "Start Zero-Knowledge Encryption Pipeline",
      btnReset: "Reset Simulator",
      steps: {
        idle: "Awaiting transfer initiation...",
        encrypting: "Step 1: Encrypting Sender & Recipient details into cryptographic keys...",
        zkp_generating: "Step 2: Generating Zero-Knowledge Non-Interactive Proof (NIZKP)...",
        tunneling: "Step 3: Tunneling through the Malaysia-Bangladesh GhostRecap encrypted pipe...",
        disbursing: "Step 4: Authenticating proof & releasing funds to Bangladeshi local agent...",
        completed: "Step 5: Remittance Disbursed! Transaction completed with 100% privacy.",
      },
      status: "System Status",
      payload: "Encrypted Payload (Invisible to third-parties)",
      proof: "Cryptographic Proof (ZKP)",
      completedText: "Success! The money has been securely credited to the Bangladeshi recipient's wallet, and a secure local SMS verification code was dispatched.",
    },
    academy: {
      title: "RubelBank Developer Academy",
      subtitle: "Empowering migrant workers, local agents, and global developers to master FinTech and Digital Sovereignty.",
      chooseModule: "Choose a course module to begin:",
      duration: "Duration",
      level: "Level",
      startLesson: "Start Learning",
      nextLesson: "Next Page",
      backToLessons: "Back to Modules",
      quizTime: "Knowledge Check! Take the Mini-Quiz",
      correctFeedback: "Correct! Outstanding understanding.",
      incorrectFeedback: "Incorrect. Try reviewing the lesson material above.",
      submitQuiz: "Check Answer",
      earnBadge: "Earn Certificate & Badge",
      congrats: "Congratulations! You completed the course and earned your official badge.",
      downloadBadge: "Claim Certificate of Fintech Security",
      score: "Your Score",
      tryAgain: "Review & Retake",
    },
    business: {
      title: "Sustainable Business Model",
      subtitle: "How RubelBank builds a high-growth, fee-transparent, and socially inclusive fintech enterprise.",
      revStreams: "Revenue Streams",
      pricingStrategy: "Pricing & Transparent Fees",
      scalability: "64-District Scalability (Digital at Heart, Accessible Everywhere)",
      metrics: {
        activeUsers: "Expected Active Users",
        districts: "Bangladeshi Districts",
        savings: "Migrant Cost Savings",
        speed: "Average Settlement",
      },
      rev_desc: {
        fees: "Transparent Transaction Fees: A highly competitive, flat conversion margin that is 50% cheaper than traditional banking corridors.",
        micro: "Sustainable Micro-Credit Support: Providing small, fair-rate micro-loans to returnee migrants and local SMEs to fuel productive business ventures.",
        sub: "SME Toolkits & Premium Subscriptions: Advanced cashflow management and invoicing services for Bangladeshi business entities.",
        api: "Fintech API Partnerships: Licensing our high-security cross-border infrastructure to other Southeast Asian banking institutions.",
      },
      hybridTitle: "The Hybrid Power Network",
      hybridBody: "While traditional banks require multi-million dollar local branch buildouts, RubelBank utilizes a high-speed Cloud-native infrastructure (Firebase + server-side nodes) combined with a local, offline hybrid agent model. Our digital operations run globally, but physical cashouts are handled through an authenticated network of trusted local shop agents, spanning all 64 districts of Bangladesh inside of just weeks.",
    },
    tribute: {
      title: "A Tribute to RubelBank",
      subtitle: "Bangladesh's Fintech Hero—where code meets dignity, transparency builds trust, and partnership rewrites history.",
      p1: "This is not just a commercial platform; it's a declaration. It’s a testament to the idea that the world's most complex problems can be solved with courage, dignity, and a few lines of code. Conceived from the ground up to solve real human struggles, RubelBank stands as a symbol of originality and self-determination.",
      p2: "By placing our Developer Academy and trust engine directly in the hands of the migrant community and young engineers, we replace digital vulnerability with pride and financial literacy.",
      pillars: "Our Three Unshakable Pillars",
      pillar1_title: "1. Engineer Dignity",
      pillar1_desc: "We honor creators and system developers as the true architects of financial freedom. We refuse cookie-cutter duplicates; we craft with precision.",
      pillar2_title: "2. Build Transparency",
      pillar2_desc: "Trust is not demanded—it is earned through visible, mathematically verifiable cryptographic proof and zero hidden fees.",
      pillar3_title: "3. Code Partnership",
      pillar3_desc: "A collaborative movement where engineers, agents, and migrant families join forces to rewrite the future of digital sovereign assets.",
      taglineBold: "Bangladesh's Fintech Hero is ready to connect Malaysia and the world."
    },
    savings: {
      title: "Smart Savings Goals",
      subtitle: "Securely lock-in and track funds dedicated to long-term goals.",
      goalLabel: "Active Savings Goal",
      setGoalBtn: "Set Savings Goal",
      progressText: "Goal Progress",
      house: "Home Construction / Land",
      startup: "Local SME Business Setup",
      education: "Higher Education Fund",
      bond: "Sovereign Migrant Bonds",
      saved: "Total Saved",
      remaining: "Remaining",
      savedSuccess: "Deposit added safely to your locked goal wallet!",
      howMuch: "Amount to lock (MYR)",
      depositBtn: "Lock Deposit to Goal",
      noActiveGoal: "No active savings goal. Select a category below to start your future legacy.",
    },
    impact: {
      title: "Sovereign Impact Dashboard",
      subtitle: "See how your safe, legal Ringgit transfers directly empower Bangladesh.",
      education: "Education Funded",
      educationDesc: "Sponsoring local school materials & tuition sessions.",
      healthcare: "Healthcare Secured",
      healthcareDesc: "Providing safety-net community medical supplies.",
      sme: "Local SME Investment",
      smeDesc: "Powering rural agricultural and boutique startups.",
      impactText: "Your total remittance contributions have created a real social impact. This is the power of white-channel finance."
    },
    notification: {
      step1: "Kuala Lumpur Central Hub initiated AML screening.",
      step2: "Bank Negara guidelines verified: Identity of sender matched successfully.",
      step3: "GhostRecap Engine: Non-interactive ZKP token generated client-side.",
      step4: "Dhaka Clearing Tunnel: Bangladesh Bank received settlement clearance code.",
      step5: "Agent Disbursed: Mobile wallet wallet credited securely in 64 districts.",
    }
  },
  ms: {
    title: "RubelBank Antarabangsa",
    tagline: "Menghubungkan Tanah Air, Melindungi Impian.",
    subtitle: "Hab Fintech Selamat Merentasi Sempadan Malaysia-Bangladesh Dikuasakan oleh Keselamatan GhostRecap.",
    nav: {
      remit: "Terowong Remit",
      vault: "Kubah GhostRecap",
      academy: "Akademi Pembangun",
      business: "Model Perniagaan",
      tribute: "Visi & Penghormatan",
    },
    calculator: {
      title: "Kalkulator Pengiriman Wang Selamat",
      subtitle: "Pertukaran segera dengan kadar terjamin dan tanpa caj tersembunyi.",
      youSend: "Anda Hantar (MYR)",
      recipientGets: "Penerima Dapat (BDT)",
      transferFee: "Yuran Penghantaran",
      exchangeRate: "Kadar Pertukaran",
      payoutSpeed: "Kelajuan Pembayaran",
      instant: "Segera (Dalam 2 Minit)",
      totalToPay: "Jumlah untuk Dibayar",
      recipientReceives: "Penerima Terima",
      initiateBtn: "Mulakan Pemindahan Terowong Selamat",
      calculatorDisclaimer: "Dikira menggunakan kadar interbank masa nyata mengikut garis panduan Bank Negara Malaysia.",
      guaranteedText: "Kadar terjamin selama 30 minit",
    },
    vaultSim: {
      title: "Terowong Pengetahuan-Sifar GhostRecap",
      subtitle: "Alami bagaimana kami menyulitkan dan mengesahkan butiran penghantaran anda secara peribadi tanpa mendedahkan metadata.",
      senderLabel: "Nama Pengirim (di Malaysia)",
      recipientLabel: "Nama Penerima (di Bangladesh)",
      amountLabel: "Jumlah untuk Dihantar (MYR)",
      btnSimulate: "Mulakan Talian Penyulitan Pengetahuan-Sifar",
      btnReset: "Tetapkan Semula Simulator",
      steps: {
        idle: "Menunggu pemulaan pemindahan...",
        encrypting: "Langkah 1: Menyulitkan butiran Pengirim & Penerima ke dalam kunci kriptografi...",
        zkp_generating: "Langkah 2: Menjana Bukti Bukan Interaktif Pengetahuan-Sifar (NIZKP)...",
        tunneling: "Langkah 3: Menerobos melalui saluran selamat GhostRecap Malaysia-Bangladesh...",
        disbursing: "Langkah 4: Mengesahkan bukti & melepaskan dana kepada ejen tempatan Bangladesh...",
        completed: "Langkah 5: Pengiriman Selesai! Transaksi selesai dengan privasi 100%.",
      },
      status: "Status Sistem",
      payload: "Payload Tersulit (Tidak kelihatan oleh pihak ketiga)",
      proof: "Bukti Kriptografi (ZKP)",
      completedText: "Kejayaan! Wang telah dikreditkan dengan selamat ke dompet penerima Bangladesh, dan kod pengesahan SMS tempatan yang selamat telah dihantar.",
    },
    academy: {
      title: "Akademi Pembangun RubelBank",
      subtitle: "Memperkasakan pekerja migran, ejen tempatan, dan pembangun global untuk menguasai FinTech dan Kedaulatan Digital.",
      chooseModule: "Pilih modul kursus untuk bermula:",
      duration: "Tempoh",
      level: "Tahap",
      startLesson: "Mula Belajar",
      nextLesson: "Halaman Seterusnya",
      backToLessons: "Kembali ke Modul",
      quizTime: "Semakan Pengetahuan! Ambil Kuiz Mini",
      correctFeedback: "Betul! Pemahaman yang luar biasa.",
      incorrectFeedback: "Salah. Cuba semak semula bahan pelajaran di atas.",
      submitQuiz: "Semak Jawapan",
      earnBadge: "Dapatkan Sijil & Lencana",
      congrats: "Tahniah! Anda telah menamatkan kursus dan memperoleh lencana rasmi anda.",
      downloadBadge: "Tuntut Sijil Keselamatan Fintech",
      score: "Skor Anda",
      tryAgain: "Semak & Ambil Semula",
    },
    business: {
      title: "Model Perniagaan Lestari",
      subtitle: "Bagaimana RubelBank membina perusahaan fintech yang berkembang pesat, telus yuran, dan inklusif secara sosial.",
      revStreams: "Aliran Pendapatan",
      pricingStrategy: "Harga & Yuran Telus",
      scalability: "Kebolehskalaan 64-Daerah (Digital di Teras, Boleh Diakses Di Mana-mana)",
      metrics: {
        activeUsers: "Jangkaan Pengguna Aktif",
        districts: "Daerah Bangladesh",
        savings: "Penjimatan Kos Migran",
        speed: "Purata Penyelesaian",
      },
      rev_desc: {
        fees: "Yuran Transaksi Telus: Margin pertukaran rata yang sangat kompetitif yang 50% lebih murah daripada koridor perbankan tradisional.",
        micro: "Sokongan Mikro-Kredit Lestari: Menyediakan pinjaman mikro kadar adil yang kecil kepada migran yang pulang dan PKS tempatan untuk menyemarakkan usaha perniagaan yang produktif.",
        sub: "Sajian Alatan PKS & Langganan Premium: Pengurusan aliran tunai lanjutan dan perkhidmatan penginvoisan untuk entiti perniagaan Bangladesh.",
        api: "Rakan Kongsi API Fintech: Melesenkan infrastruktur rentas sempadan keselamatan tinggi kami kepada institusi perbankan Asia Tenggara yang lain.",
      },
      hybridTitle: "Rangkaian Kuasa Hibrid",
      hybridBody: "Walau bank tradisional memerlukan pembinaan cawangan tempatan bernilai jutaan dolar, RubelBank menggunakan infrastruktur berasaskan awan berkelajuan tinggi (Firebase + nod pelayan) digabungkan dengan model ejen hibrid luar talian tempatan. Operasi digital kami berjalan secara global, tetapi pengeluaran tunai fizikal dikendalikan melalui rangkaian ejen kedai tempatan yang dipercayai dan disahkan, merangkumi semua 64 daerah di Bangladesh dalam masa beberapa minggu sahaja.",
    },
    tribute: {
      title: "Penghormatan kepada RubelBank",
      subtitle: "Wira Fintech Bangladesh—di mana kod bertemu maruah, ketelusan membina kepercayaan, dan perkongsian menulis semula sejarah.",
      p1: "Ini bukan sekadar platform komersial; ia adalah satu pengisytiharan. Ia adalah bukti kepada idea bahawa masalah paling kompleks di dunia boleh diselesaikan dengan keberanian, maruah, dan beberapa baris kod. Dicipta dari awal untuk menyelesaikan perjuangan manusia yang sebenar, RubelBank berdiri sebagai simbol keaslian dan penentuan nasib sendiri.",
      p2: "Dengan meletakkan Akademi Pembangun dan enjin kepercayaan kami secara langsung di tangan komuniti migran dan jurutera muda, kami menggantikan kelemahan digital dengan kebanggaan dan celik kewangan.",
      pillars: "Tiga Pilar Teguh Kami",
      pillar1_title: "1. Maruah Jurutera",
      pillar1_desc: "Kami menghormati pencipta dan pembangun sistem sebagai arkitek sebenar kebebasan kewangan. Kami menolak pendua acuan kuih; kami membuat dengan ketepatan.",
      pillar2_title: "2. Bina Ketelusan",
      pillar2_desc: "Kepercayaan tidak dituntut—ia diperoleh melalui bukti kriptografi boleh disahkan secara matematik dan sifar yuran tersembunyi.",
      pillar3_title: "3. Rakan Kongsi Kod",
      pillar3_desc: "Gerakan kolaboratif di mana jurutera, ejen, dan keluarga migran bergabung tenaga untuk menulis semula masa depan aset kedaulatan digital.",
      taglineBold: "Wira Fintech Bangladesh sedia menghubungkan Malaysia dan dunia."
    },
    savings: {
      title: "Matlamat Simpanan Pintar",
      subtitle: "Kunci dan jejaki dana secara selamat untuk matlamat jangka panjang.",
      goalLabel: "Matlamat Simpanan Aktif",
      setGoalBtn: "Tetapkan Matlamat Simpanan",
      progressText: "Kemajuan Matlamat",
      house: "Pembinaan Rumah / Tanah",
      startup: "Perniagaan SME Tempatan",
      education: "Dana Pendidikan Tinggi",
      bond: "Bon Berdaulat Migran",
      saved: "Jumlah Disimpan",
      remaining: "Baki Diperlukan",
      savedSuccess: "Deposit berjaya ditambahkan ke dompet matlamat terkunci anda!",
      howMuch: "Jumlah untuk dikunci (MYR)",
      depositBtn: "Kunci Deposit ke Matlamat",
      noActiveGoal: "Tiada matlamat simpanan aktif. Pilih kategori di bawah untuk mulakan legasi masa depan anda.",
    },
    impact: {
      title: "Papan Pemuka Impak Berdaulat",
      subtitle: "Lihat bagaimana pengiriman Ringgit anda secara sah memperkasakan Bangladesh.",
      education: "Pendidikan Dibiayai",
      educationDesc: "Menaja bahan sekolah tempatan & sesi tuisyen.",
      healthcare: "Kesihatan Dilindungi",
      healthcareDesc: "Menyediakan bekalan perubatan komuniti.",
      sme: "Pelaburan PKS Tempatan",
      smeDesc: "Memperkasakan pertanian luar bandar dan startup butik.",
      impactText: "Jumlah sumbangan pengiriman anda telah mencipta impak sosial yang nyata. Ini adalah kuasa kewangan saluran putih."
    },
    notification: {
      step1: "Hab KL memulakan saringan keselamatan AML.",
      step2: "Garis panduan BNM disahkan: Pengenalan pengirim sepadan.",
      step3: "Enjin GhostRecap: Token ZKP dihasilkan di peranti anda.",
      step4: "Terowong Dhaka: Bank Bangladesh menerima kod penjelasan.",
      step5: "Ejen Disalurkan: Dompet mudah alih dikreditkan dalam 64 daerah.",
    }
  },
  bn: {
    title: "রুবেলব্যাংক ইন্টারন্যাশনাল",
    tagline: "আপন ঠিকানা, সুরক্ষায় সাজানো আপনার স্বপ্ন।",
    subtitle: "ঘোস্টরিক্যাপ (GhostRecap) সিকিউরিটি চালিত মালয়েশিয়া-বাংলাদেশ নিরাপদ ক্রস-বর্ডার ফিনটেক হাব এবং ডেভেলপমেন্ট একাডেমি।",
    nav: {
      remit: "রেমিট্যান্স টানেল",
      vault: "ঘোস্টরিক্যাপ ভল্ট",
      academy: "ডেভেলপার একাডেমি",
      business: "বিজনেস মডেল",
      tribute: "আমাদের ভিশন ও ট্রিব্যুট",
    },
    calculator: {
      title: "নিরাপদ রেমিট্যান্স ক্যালকুলেটর",
      subtitle: "গ্যারান্টিড রেট এবং জিরো হিডেন চার্জের সাথে তাৎক্ষণিক রূপান্তর।",
      youSend: "আপনি পাঠাচ্ছেন (MYR)",
      recipientGets: "প্রাপক পাবেন (BDT)",
      transferFee: "লেনদেন ফি",
      exchangeRate: "বিনিময় হার",
      payoutSpeed: "পেমেন্টের গতি",
      instant: "তাৎক্ষণিক (২ মিনিটের মধ্যে)",
      totalToPay: "সর্বমোট পরিশোধ",
      recipientReceives: "প্রাপক গ্রহণ করবেন",
      initiateBtn: "সিকিউর টানেল ট্রান্সফার শুরু করুন",
      calculatorDisclaimer: "ব্যাংক নেগারা মালয়েশিয়ার (BNM) নির্দেশিকা অনুযায়ী বাস্তব সময়ের ইন্টারব্যাংক রেট দ্বারা হিসাবকৃত।",
      guaranteedText: "বিনিময় হার ৩০ মিনিটের জন্য গ্যারান্টিড",
    },
    vaultSim: {
      title: "ঘোস্টরিক্যাপ জিরো-নলেজ সিকিউরিটি টানেল",
      subtitle: "দেখুন কিভাবে আমরা আপনার রেমিট্যান্সের বিবরণ এনক্রিপ্ট করি এবং কোনো মেটাডাটা ফাঁস না করে গোপনে যাচাই করি।",
      senderLabel: "প্রেরকের নাম (মালয়েশিয়ায়)",
      recipientLabel: "প্রাপকের নাম (বাংলাদেশে)",
      amountLabel: "পাঠানোর পরিমাণ (MYR)",
      btnSimulate: "জিরো-নলেজ এনক্রিপশন পাইপলাইন চালু করুন",
      btnReset: "সিমুলেটর রিসেট করুন",
      steps: {
        idle: "লেনদেন শুরুর অপেক্ষায়...",
        encrypting: "ধাপ ১: প্রেরক ও প্রাপকের নাম এবং বিবরণকে ক্রিপ্টোগ্রাফিক কী-তে এনক্রিপ্ট করা হচ্ছে...",
        zkp_generating: "ধাপ ২: জিরো-নলেজ নন-ইন্টারেক্টিভ প্রুফ (NIZKP) জেনারেট করা হচ্ছে...",
        tunneling: "ধাপ ৩: মালয়েশিয়া-বাংলাদেশ ঘোস্টরিক্যাপ এনক্রিপ্টেড টানেলের মধ্য দিয়ে প্রেরণ করা হচ্ছে...",
        disbursing: "ধাপ ৪: ক্রিপ্টোগ্রাফিক প্রমাণ যাচাই করে বাংলাদেশের লোকাল এজেন্টের কাছে ফান্ড রিলিজ করা হচ্ছে...",
        completed: "ধাপ ৫: রেমিট্যান্স বিতরণ সম্পন্ন! ১০০% গোপনীয়তার সাথে লেনদেন সফল হয়েছে।",
      },
      status: "সিস্টেম স্ট্যাটাস",
      payload: "এনক্রিপ্টেড পেলোড (তৃতীয় পক্ষের কাছে সম্পূর্ণ অদৃশ্য)",
      proof: "ক্রিপ্টোগ্রাফিক প্রমাণ (ZKP)",
      completedText: "সফলতা! বাংলাদেশের প্রাপকের ওয়ালেটে টাকা নিরাপদে জমা হয়েছে এবং একটি নিরাপদ এসএমএস যাচাইকরণ কোড পাঠানো হয়েছে।",
    },
    academy: {
      title: "রুবেলব্যাংক ডেভেলপার একাডেমি",
      subtitle: "প্রবাসী কর্মী, স্থানীয় এজেন্ট এবং বিশ্বব্যাপী ডেভেলপারদের ফিনটেক ও ডিজিটাল সার্বভৌমত্বে পারদর্শী করে তোলা।",
      chooseModule: "শুরু করতে একটি কোর্স মডিউল বেছে নিন:",
      duration: "সময়কাল",
      level: "লেভেল",
      startLesson: "শেখা শুরু করুন",
      nextLesson: "পরবর্তী পৃষ্ঠা",
      backToLessons: "মডিউলগুলোতে ফিরে যান",
      quizTime: "জ্ঞান যাচাই! মিনি-কুইজ দিন",
      correctFeedback: "সঠিক! অসাধারণ বোঝাপড়া।",
      incorrectFeedback: "ভুল। উপরে দেওয়া পাঠ্যটি আবার পর্যালোচনা করুন।",
      submitQuiz: "উত্তর যাচাই করুন",
      earnBadge: "সার্টিফিকেট ও ব্যাজ অর্জন করুন",
      congrats: "অভিনন্দন! আপনি কোর্সটি সম্পন্ন করেছেন এবং আপনার অফিসিয়াল ব্যাজ অর্জন করেছেন।",
      downloadBadge: "ফিনটেক সিকিউরিটি সার্টিফিকেট দাবি করুন",
      score: "আপনার স্কোর",
      tryAgain: "আবার চেষ্টা করুন",
    },
    business: {
      title: "টেকসই বিজনেস মডেল",
      subtitle: "রুবেলব্যাংক যেভাবে একটি উচ্চ-প্রবৃদ্ধি, ফি-স্বচ্ছ এবং সামাজিকভাবে অন্তর্ভুক্তিমূলক ফিনটেক এন্টারপ্রাইজ তৈরি করে।",
      revStreams: "আয়ের উৎসসমূহ",
      pricingStrategy: "মূল্য নির্ধারণ ও স্বচ্ছ ফি",
      scalability: "৬৪ জেলায় সম্প্রসারণের গতি (ডিজিটাল হার্ট, অফলাইন সংযোগ)",
      metrics: {
        activeUsers: "প্রত্যাশিত সক্রিয় গ্রাহক",
        districts: "বাংলাদেশের ৬৪ জেলা",
        savings: "প্রবাসীদের খরচ সাশ্রয়",
        speed: "গড় নিষ্পত্তি সময়",
      },
      rev_desc: {
        fees: "স্বচ্ছ লেনদেন ফি: একটি অত্যন্ত প্রতিযোগিতামূলক, ফ্ল্যাট রূপান্তর মার্জিন যা ঐতিহ্যবাহী ব্যাংকিং করিডোরের চেয়ে ৫০% সাশ্রয়ী।",
        micro: "টেকসই মাইক্রো-ক্রেডিট সহায়তা: ফেরত আসা প্রবাসী এবং স্থানীয় ক্ষুদ্র উদ্যোক্তাদের (SMEs) জন্য কম সুদে মাইক্রো-লোন প্রদান করা।",
        sub: "SME টুলকিট ও প্রিমিয়াম সাবস্ক্রিপশন: বাংলাদেশি ব্যবসায়িক প্রতিষ্ঠানের জন্য উন্নত ক্যাশফ্লো ম্যানেজমেন্ট এবং ইনভয়েসিং সেবা।",
        api: "ফিনটেক এপিআই পার্টনারশিপ: দক্ষিণ-পূর্ব এশিয়ার অন্যান্য ব্যাংকিং প্রতিষ্ঠানে আমাদের উচ্চ-নিরাপত্তার ক্রস-বর্ডার অবকাঠামো লাইসেন্স দেওয়া।",
      },
      hybridTitle: "হাইব্রিড পাওয়ার নেটওয়ার্ক",
      hybridBody: "ঐতিহ্যবাহী ব্যাংকগুলোর যেখানে কোটি কোটি টাকা খরচ করে শাখা তৈরি করতে হয়, রুবেলব্যাংক সেখানে হাই-স্পিড ক্লাউড-নেটিভ অবকাঠামো (Firebase + server-side nodes) এবং স্থানীয় বিশ্বস্ত এজেন্টদের নেটওয়ার্ক ব্যবহার করে। আমাদের ডিজিটাল ব্যাকএন্ড বৈশ্বিকভাবে ক্লাউডে চলে, কিন্তু বাংলাদেশের ৬৪ জেলায় এজেন্ট পয়েন্টের মাধ্যমে রিয়েল-টাইমে ক্যাশআউট সুবিধা নিশ্চিত করা হয় মাত্র কয়েক সপ্তাহের মধ্যে।",
    },
    tribute: {
      title: "রুবেলব্যাংক-এর প্রতি শ্রদ্ধা",
      subtitle: "বাংলাদেশের ফিনটেক হিরো—যেখানে কোড মিশে যায় মর্যাদায়, স্বচ্ছতা গড়ে তোলে বিশ্বাস, আর অংশীদারিত্ব নতুন করে লেখে ইতিহাস।",
      p1: "এটি কেবল কোনো ব্যবসায়িক প্ল্যাটফর্ম নয়; এটি একটি ঘোষণা। এটি একটি প্রমাণ যে পৃথিবীর সবচেয়ে জটিল সমস্যাগুলোও সাহস, মর্যাদা এবং কয়েকটি লাইনের কোড দিয়ে সমাধান করা সম্ভব। সম্পূর্ণ নতুনভাবে নিজের পরিকল্পনা অনুযায়ী গড়ে তোলা রুবেলব্যাংক হলো মৌলিকত্ব এবং আত্মনিয়ন্ত্রণের প্রতীক।",
      p2: "আমাদের ডেভেলপার একাডেমি এবং নিরাপত্তা ব্যবস্থা সরাসরি প্রবাসী কমিউনিটি ও তরুণ প্রকৌশলীদের হাতে তুলে দেওয়ার মাধ্যমে আমরা ডিজিটাল দুর্বলতাকে দূর করে তাদের আত্মবিশ্বাসী ও সচেতন করে তুলি।",
      pillars: "আমাদের তিনটি অবিচল স্তম্ভ",
      pillar1_title: "১. ইঞ্জিনিয়ারের মর্যাদা",
      pillar1_desc: "আমরা কোডার এবং সিস্টেম ডিজাইনারদের আর্থিক স্বাধীনতার আসল স্থপতি হিসেবে সম্মান করি। আমরা হুবহু নকল প্রত্যাখ্যান করি; আমরা নিখুঁতভাবে তৈরি করি।",
      pillar2_title: "২. স্বচ্ছতা নির্মাণ",
      pillar2_desc: "বিশ্বাস চেয়ে পাওয়া যায় না—এটি অর্জন করতে হয় গাণিতিক ও ক্রিপ্টোগ্রাফিকভাবে যাচাইযোগ্য প্রমাণ এবং জিরো হিডেন চার্জের মাধ্যমে।",
      pillar3_title: "৩. কোড পার্টনারশিপ",
      pillar3_desc: "একটি সমন্বিত আন্দোলন যেখানে প্রকৌশলী, এজেন্ট এবং প্রবাসী পরিবারগুলো একসাথে হাত মিলিয়ে ডিজিটাল সার্বভৌম সম্পদের ভবিষ্যৎ নতুন করে লেখে।",
      taglineBold: "বাংলাদেশের ফিনটেক হিরো এখন মালয়েশিয়া ও বিশ্বকে সংযুক্ত করতে প্রস্তুত।"
    },
    savings: {
      title: "স্মার্ট সঞ্চয় লক্ষ্যমাত্রা",
      subtitle: "দীর্ঘমেয়াদী লক্ষ্যের জন্য ফান্ডের অগ্রগতি নিরাপদে লক-ইন এবং ট্র্যাক করুন।",
      goalLabel: "সক্রিয় সঞ্চয় লক্ষ্য",
      setGoalBtn: "নতুন লক্ষ্য নির্ধারণ করুন",
      progressText: "অগ্রগতি",
      house: "নিজের বাড়ি তৈরি / জমি ক্রয়",
      startup: "স্থানীয় ক্ষুদ্র ব্যবসা (SME) শুরু",
      education: "উচ্চ শিক্ষা তহবিল",
      bond: "প্রবাসী সার্বভৌম বন্ড",
      saved: "মোট সঞ্চিত",
      remaining: "বাকি লক্ষ্যমাত্রা",
      savedSuccess: "আপনার লকড গোল ওয়ালেটে টাকা নিরাপদে যুক্ত হয়েছে!",
      howMuch: "লক করার পরিমাণ (MYR)",
      depositBtn: "লক্ষ্যে ডিপোজিট লক করুন",
      noActiveGoal: "কোনো সক্রিয় সঞ্চয় লক্ষ্য নেই। ভবিষ্যৎ সুদৃঢ় করতে নিচের যেকোনো একটি ক্যাটাগরি বেছে নিন।",
    },
    impact: {
      title: "সার্বভৌম ইমপ্যাক্ট ড্যাশবোর্ড",
      subtitle: "দেখুন আপনার পাঠানো বৈধ অর্থ কীভাবে সরাসরি বাংলাদেশকে সমৃদ্ধ করছে।",
      education: "শিক্ষা সহায়তা",
      educationDesc: "স্থানীয় শিক্ষার্থীদের পড়াশোনা ও স্কুলের খরচ স্পন্সর করা হচ্ছে।",
      healthcare: "স্বাস্থ্য সুরক্ষা",
      healthcareDesc: "গ্রামীণ কমিউনিটিতে প্রয়োজনীয় চিকিৎসা সামগ্রী সরবরাহ করা হচ্ছে।",
      sme: "ক্ষুদ্র ব্যবসা উন্নয়ন",
      smeDesc: "কৃষি ও বুটিক ব্যবসায় নতুন কর্মসংস্থান সৃষ্টি হচ্ছে।",
      impactText: "আপনার পাঠানো প্রতিটি রিঙ্গিত বাংলাদেশে সামাজিক উন্নয়নে সরাসরি অবদান রাখছে। এটিই হলো বৈধ চ্যানেলের আসল শক্তি।"
    },
    notification: {
      step1: "কুয়ালালামপুর সেন্ট্রাল হাবে এএমএল (AML) স্ক্রিনিং শুরু হয়েছে।",
      step2: "বিএনএম (BNM) নির্দেশিকা যাচাই সম্পন্ন: প্রেরকের পরিচয় নিশ্চিত করা হয়েছে।",
      step3: "ঘোস্টরিক্যাপ ইঞ্জিন: জিরো-নলেজ প্রুফ টোকেন সফলভাবে ক্লায়েন্ট-সাইডে তৈরি হয়েছে।",
      step4: "ঢাকা ক্লিয়ারিং টানেল: বাংলাদেশ ব্যাংক সেটেলমেন্ট ক্লিয়ারেন্স কোড গ্রহণ করেছে।",
      step5: "এজেন্ট পয়েন্ট: বাংলাদেশের ৬৪ জেলার যেকোনো একটিতে নিরাপদে টাকা জমা হয়েছে।",
    }
  }
};

export const academyModules = [
  {
    id: "mod-remit-security",
    title: {
      en: "Cross-Border FinTech & Regulatory Compliance",
      ms: "FinTech Rentas Sempadan & Pematuhan Kawal Selia",
      bn: "ক্রস-বর্ডার ফিনটেক ও রেগুলেটরি কমপ্লায়েন্স"
    },
    duration: "15 Mins",
    level: "Beginner",
    description: {
      en: "Learn how capital flows between Malaysia and Bangladesh safely, obeying Bank Negara Malaysia (BNM) regulations.",
      ms: "Ketahui bagaimana modal mengalir antara Malaysia dan Bangladesh dengan selamat, mematuhi peraturan Bank Negara Malaysia (BNM).",
      bn: "ব্যাংক নেগারা মালয়েশিয়া (BNM) এর নির্দেশিকা মেনে কিভাবে মালয়েশিয়া ও বাংলাদেশের মধ্যে নিরাপদে অর্থ লেনদেন হয় তা জানুন।"
    },
    lessons: [
      {
        title: {
          en: "The Migrant Remittance Pipeline",
          ms: "Talian Pengiriman Wang Migran",
          bn: "প্রবাসী রেমিট্যান্স পাইপলাইন"
        },
        content: {
          en: "Remittances are the backbone of emerging economies. In the Malaysia-Bangladesh corridor, cash is deposited in Ringgit (MYR) and credited in Taka (BDT). To protect migrant earnings from illegal Hundi networks, formal digital routes must offer zero-friction, lightning speed, and absolute exchange rate locking.",
          ms: "Pengiriman wang adalah tulang belakang ekonomi sedang membangun. Dalam koridor Malaysia-Bangladesh, tunai disimpan dalam Ringgit (MYR) dan dikreditkan dalam Taka (BDT). Untuk melindungi pendapatan migran daripada rangkaian Hundi haram, laluan digital rasmi mesti menawarkan sifar geseran, kelajuan kilat, dan penguncian kadar pertukaran mutlak.",
          bn: "রেমিট্যান্স হলো উদীয়মান অর্থনীতির মূল চালিকাশক্তি। মালয়েশিয়া-বাংলাদেশ করিডোরে রিঙ্গিত (MYR) জমা নেওয়া হয় এবং টাকায় (BDT) বিতরণ করা হয়। অবৈধ হুন্ডি নেটওয়ার্ক থেকে প্রবাসীদের কষ্টার্জিত অর্থ রক্ষা করতে আনুষ্ঠানিক ডিজিটাল চ্যানেলগুলোতে কোনো ঝামেলা ছাড়া দ্রুতগতিতে বিনিময় হার নিশ্চিত করতে হবে।"
        }
      },
      {
        title: {
          en: "Bank Negara Malaysia Compliance (BNM)",
          ms: "Pematuhan Bank Negara Malaysia (BNM)",
          bn: "ব্যাংক নেগারা মালয়েশিয়া (BNM) কমপ্লায়েন্স"
        },
        content: {
          en: "Financial institutions must strictly enforce AMLA (Anti-Money Laundering Act) and KYC (Know Your Customer) rules. Under BNM policy, digital remittance providers must verify the identity of the sender, trace the source of funds, and register transactions electronically to ensure the safety of the entire corridor.",
          ms: "Institusi kewangan mesti menguatkuasakan peraturan AMLA (Akta Pencegahan Pengubahan Wang Haram) dan KYC (Kenali Pelanggan Anda) dengan ketat. Di bawah dasar BNM, penyedia remittance digital mesti mengesahkan identiti pengirim, mengesan sumber dana, dan mendaftarkan transaksi secara elektronik untuk memastikan keselamatan keseluruhan koridor.",
          bn: "আর্থিক প্রতিষ্ঠানগুলোকে অবশ্যই কঠোরভাবে এএমএলএ (মানি Laundering প্রতিরোধ আইন) এবং কেওয়াইসি (গ্রাহককে জানুন) নিয়ম মেনে চলতে হবে। বিএনএম নীতিমালা অনুযায়ী ডিজিটাল রেমিট্যান্স সরবরাহকারীদের প্রেরকের পরিচয় যাচাই করতে হবে, ফান্ডের উৎস ট্র্যাক করতে হবে এবং পুরো নেটওয়ার্কের নিরাপত্তা নিশ্চিত করতে লেনদেন ইলেকট্রনিকভাবে রেজিস্টার করতে হবে।"
        }
      }
    ],
    quiz: [
      {
        id: 1,
        question: {
          en: "Which regulatory body sets the guidelines for digital financial operations in Malaysia?",
          ms: "Badan kawal selia manakah yang menetapkan garis panduan untuk operasi kewangan digital di Malaysia?",
          bn: "কোন নিয়ন্ত্রক সংস্থা মালয়েশিয়ায় ডিজিটাল আর্থিক কার্যক্রমের জন্য নির্দেশিকা নির্ধারণ করে?"
        },
        options: {
          en: ["Bank Negara Malaysia (BNM)", "Bangladesh Bank", "Federal Reserve", "Kuala Lumpur Stock Exchange"],
          ms: ["Bank Negara Malaysia (BNM)", "Bangladesh Bank", "Rizab Persekutuan", "Bursa Saham Kuala Lumpur"],
          bn: ["ব্যাংক নেগারা মালয়েশিয়া (BNM)", "বাংলাদেশ ব্যাংক", "ফেডারেল রিজার্ভ", "কুয়ালালামপুর স্টক এক্সচেঞ্জ"]
        },
        correctIndex: 0,
        explanation: {
          en: "Bank Negara Malaysia (BNM) is the central bank of Malaysia and regulates all national fintech and remittance licenses.",
          ms: "Bank Negara Malaysia (BNM) ialah bank pusat Malaysia dan mengawal selia semua lesen fintech dan remit nasional.",
          bn: "ব্যাংক নেগারা মালয়েশিয়া (BNM) হলো মালয়েশিয়ার কেন্দ্রীয় ব্যাংক যা সমস্ত জাতীয় ফিনটেক ও রেমিট্যান্স লাইসেন্স নিয়ন্ত্রণ করে।"
        }
      },
      {
        id: 2,
        question: {
          en: "Why are digital channels preferred over informal networks like Hundi?",
          ms: "Mengapakah saluran digital lebih disukai berbanding rangkaian tidak rasmi seperti Hundi?",
          bn: "কেন হুন্ডির মতো অনানুষ্ঠানিক নেটওয়ার্কের চেয়ে ডিজিটাল চ্যানেল বেশি নিরাপদ?"
        },
        options: {
          en: ["Informal channels have no legal trace and put money at risk of confiscation", "Digital channels are slower", "Hundi has government insurance", "Digital systems do not verify KYC"],
          ms: ["Saluran tidak rasmi tidak mempunyai jejak undang-undang dan meletakkan wang dalam risiko rampasan", "Saluran digital lebih perlahan", "Hundi mempunyai insurans kerajaan", "Sistem digital tidak mengesahkan KYC"],
          bn: ["অনানুষ্ঠানিক চ্যানেলের কোনো আইনি প্রমাণ থাকে না এবং টাকা বাজেয়াপ্ত হওয়ার ঝুঁকি থাকে", "ডিজিটাল চ্যানেলগুলো ধীরগতির", "হুন্ডির সরকারি বীমা আছে", "ডিজিটাল সিস্টেমে কেওয়াইসি যাচাই হয় না"]
        },
        correctIndex: 0,
        explanation: {
          en: "Digital systems are compliant, safe, and protect hard-earned wages by logging transactions under official regulatory oversight.",
          ms: "Sistem digital adalah patuh, selamat, dan melindungi gaji hasil titik peluh dengan mencatatkan transaksi di bawah pengawasan kawal selia rasmi.",
          bn: "ডিজিটাল সিস্টেমগুলো অত্যন্ত বিশ্বস্ত, নিরাপদ এবং অফিসিয়াল নিয়ন্ত্রক তদারকির অধীনে লেনদেন লিপিবদ্ধ করে প্রবাসীদের কষ্টার্জিত অর্থ রক্ষা করে।"
        }
      }
    ]
  },
  {
    id: "mod-zkp-fintech",
    title: {
      en: "Zero-Knowledge Proofs (ZKP) in FinTech",
      ms: "Bukti Pengetahuan-Sifar (ZKP) dalam FinTech",
      bn: "ফিনটেকে জিরো-নলেজ প্রুফস (ZKP)"
    },
    duration: "20 Mins",
    level: "Advanced",
    description: {
      en: "Understand how GhostRecap uses ZKP to prove transaction validity without revealing user credentials to third-parties.",
      ms: "Fahami bagaimana GhostRecap menggunakan ZKP to membuktikan kesahihan transaksi tanpa mendedahkan maklumat pengguna kepada pihak ketiga.",
      bn: "জানুন কিভাবে ঘোস্টরিক্যাপ আপনার ব্যক্তিগত বিবরণ গোপন রেখে লেনদেনের সত্যতা গাণিতিকভাবে প্রমাণ করে।"
    },
    lessons: [
      {
        title: {
          en: "What is a Zero-Knowledge Proof?",
          ms: "Apakah itu Bukti Pengetahuan-Sifar?",
          bn: "জিরো-নলেজ প্রুফ কী?"
        },
        content: {
          en: "A Zero-Knowledge Proof (ZKP) is a cryptographic technique that allows one party (the prover) to prove to another party (the verifier) that a statement is true, without revealing any information beyond the statement's validity itself. In finance, this means proving 'I have enough money and a valid ID to send 500 MYR' without revealing your bank balance or passport number directly to intermediate nodes.",
          ms: "Bukti Pengetahuan-Sifar (ZKP) ialah teknik kriptografi yang membolehkan satu pihak (pembukti) membuktikan kepada pihak lain (pengesah) bahawa sesuatu kenyataan adalah benar, tanpa mendedahkan sebarang maklumat selain daripada kesahihan kenyataan itu sendiri. Dalam kewangan, ini bermakna membuktikan 'Saya mempunyai wang yang mencukupi dan ID yang sah untuk menghantar 500 MYR' tanpa mendedahkan baki bank atau nombor pasport anda secara langsung kepada nod perantara.",
          bn: "জিরো-নলেজ প্রুফ (ZKP) হলো এমন একটি ক্রিপ্টোগ্রাফিক কৌশল যা এক পক্ষকে অন্য পক্ষের কাছে প্রমাণ করতে সাহায্য করে যে একটি তথ্য সত্য, অথচ সেই তথ্য সম্পর্কিত অতিরিক্ত কোনো গোপন বিবরণ প্রকাশ করার প্রয়োজন পড়ে না। যেমন: আর্থিক খাতে এটি প্রমাণ করে যে 'আমার ওয়ালেটে ৫০০ রিঙ্গিত পাঠানোর মতো পর্যাপ্ত ব্যালেন্স ও একটি বৈধ আইডি আছে', কিন্তু এর জন্য আপনার ব্যাংক ব্যালেন্সের সঠিক পরিমাণ বা পাসপোর্ট নম্বর কোনো মধ্যবর্তী সংস্থাকে দেখানোর প্রয়োজন পড়ে না।"
        }
      },
      {
        title: {
          en: "GhostRecap Security Architecture",
          ms: "Seni Bina Keselamatan GhostRecap",
          bn: "ঘোস্টরিক্যাপ সিকিউরিটি আর্কিটেকচার"
        },
        content: {
          en: "GhostRecap implements Non-Interactive Zero-Knowledge Proofs (NIZKPs) on top of peer-to-peer tunnels. When a sender initiates a transfer, our local engine packages the transaction details, signs it privately, and outputs a cryptographic hash and proof certificate. The network validates the certificate via public-key math. If correct, the transaction is verified and executed automatically—keeping malicious trackers completely blind to your family’s names and transaction values.",
          ms: "GhostRecap melaksanakan Bukti Pengetahuan-Sifar Bukan Interaktif (NIZKP) di atas terowong rakan-ke-rakan (P2P). Apabila pengirim memulakan pemindahan, enjin tempatan kami membungkus butiran transaksi, menandatanganinya secara peribadi, dan menghasilkan hash kriptografi dan sijil bukti. Rangkaian mengesahkan sijil melalui matematik kunci awam. Jika betul, transaksi disahkan dan dilaksanakan secara automatik—menghalang penjejak berniat jahat daripada melihat nama keluarga dan nilai transaksi anda.",
          bn: "ঘোস্টরিক্যাপ পিয়ার-টু-পিয়ার টানেলের ওপর ভিত্তি করে নন-ইন্টারেক্টিভ জিরো-নলেজ প্রুফ (NIZKP) প্রয়োগ করে। যখন কোনো প্রেরক টাকা পাঠান, আমাদের লোকাল ইঞ্জিন লেনদেনের বিবরণটি নিরাপদে ক্রিপ্টোগ্রাফিক কী-তে রূপান্তর করে একটি হ্যাশ এবং ডিজিটাল সার্টিফিকেট তৈরি করে। সিস্টেম গণিত এবং পাবলিক-কি ব্যবহার করে এই সার্টিফিকেটের সত্যতা রিয়েল-টাইমে যাচাই করে। এর ফলে কোনো হ্যাকার বা ট্র্যাকার প্রেরক কিংবা প্রাপকের ব্যক্তিগত নাম এবং টাকার পরিমাণ দেখতে পারে না।"
        }
      }
    ],
    quiz: [
      {
        id: 1,
        question: {
          en: "What does a Zero-Knowledge Proof achieve?",
          ms: "Apakah yang dicapai oleh Bukti Pengetahuan-Sifar?",
          bn: "জিরো-নলেজ প্রুফ আসলে কী করে?"
        },
        options: {
          en: ["Proves a statement is true without revealing the secret data itself", "Deletes all backup files automatically", "Speeds up traditional dial-up connections", "Allows anyone to withdraw money from your account"],
          ms: ["Membuktikan kenyataan adalah benar tanpa mendedahkan data rahsia itu sendiri", "Memadam semua fail sandaran secara automatik", "Mempercepatkan sambungan dial-up tradisional", "Membenarkan sesiapa sahaja mengeluarkan wang dari akaun anda"],
          bn: ["গোপন তথ্য প্রকাশ না করেই তথ্যের সত্যতা গাণিতিকভাবে প্রমাণ করে", "সমস্ত ব্যাকআপ ফাইল স্বয়ংক্রিয়ভাবে মুছে ফেলে", "ঐতিহ্যবাহী ডায়াল-আপ সংযোগের গতি বাড়ায়", "যে কাউকে আপনার অ্যাকাউন্ট থেকে টাকা তুলতে সাহায্য করে"]
        },
        correctIndex: 0,
        explanation: {
          en: "ZKP provides maximum privacy because it verifies the transaction's compliance and authenticity mathematically without exposing sensitive personal names or bank details.",
          ms: "ZKP menyediakan privasi maksimum kerana ia mengesahkan pematuhan dan keaslian transaksi secara matematik tanpa mendedahkan nama peribadi atau butiran bank yang sensitif.",
          bn: "ZKP সর্বোচ্চ গোপনীয়তা নিশ্চিত করে কারণ এটি কোনো সংবেদনশীল ব্যক্তিগত নাম বা ব্যাংকের বিবরণ প্রকাশ না করেই গাণিতিকভাবে লেনদেনের সত্যতা এবং বৈধতা যাচাই করে।"
        }
      },
      {
        id: 2,
        question: {
          en: "In GhostRecap, who generates the cryptographic proof?",
          ms: "Dalam GhostRecap, siapakah yang menjana bukti kriptografi?",
          bn: "ঘোস্টরিক্যাপ সিস্টেমে কে ক্রিপ্টোগ্রাফিক প্রমাণটি তৈরি করে?"
        },
        options: {
          en: ["The sender's local application client-side", "The central bank manual operators", "The recipient's phone carrier", "The local shop agent offline"],
          ms: ["Aplikasi tempatan pengirim di sebelah klien", "Operator manual bank pusat", "Syarikat telekomunikasi penerima", "Ejen kedai tempatan di luar talian"],
          bn: ["প্রেরকের লোকাল ক্লায়েন্ট-সাইড অ্যাপ্লিকেশন", "সেন্ট্রাল ব্যাংকের ম্যানুয়াল অপারেটররা", "প্রাপকের ফোন অপারেটর", "অফলাইনের স্থানীয় দোকানদার বা এজেন্ট"]
        },
        correctIndex: 0,
        explanation: {
          en: "The proof is generated client-side by the sender's application before sending, ensuring that raw secrets never leave the user's secure device.",
          ms: "Bukti dijana di sebelah klien oleh aplikasi pengirim sebelum dihantar, memastikan rahsia mentah tidak pernah meninggalkan peranti selamat pengguna.",
          bn: "প্রেরণ করার আগেই প্রেরকের অ্যাপ্লিকেশনে ক্রিপ্টোগ্রাফিক প্রমাণটি লোকাল ডিভাইসে তৈরি হয়, যার ফলে গোপন তথ্য ডিভাইস থেকে বাইরে ফাঁস হওয়ার কোনো সুযোগ থাকে না।"
        }
      }
    ]
  }
];
