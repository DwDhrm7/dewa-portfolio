type Reflection = {
  what: string;
  soWhat: string;
  nowWhat: string;
};

export type Artifact = {
  id: string;
  title: {
    id: string;
    en: string;
  };
  category: "Project Based" | "Case Based" | "Additional";
  role: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  techStack?: string[];
  links?: { label: string; url: string }[];
  reflection: {
    id: Reflection;
    en: Reflection;
  };
};

export const artifacts: Artifact[] = [
  // PROJECT BASED
  {
    id: "nadi",
    title: {
      id: "NADI: Navigasi Adaptif Distribusi Intelijen",
      en: "NADI: Adaptive Intelligent Distribution Navigation",
    },
    category: "Project Based",
    role: {
      id: "Ketua Tim",
      en: "Team Lead",
    },
    description: {
      id: "Proposal untuk GEMASTIK XIX 2026. NADI membantu wisatawan di Bali memutuskan rencana perjalanan berdasarkan kondisi saat mereka tiba nanti, bukan cuma kondisi sekarang. Tujuannya meratakan kunjungan yang selama ini menumpuk di destinasi populer (overtourism). Caranya lewat itinerary yang bisa menyesuaikan diri: tetap, ganti rute, ganti jadwal, ubah urutan, atau ganti tujuan, terhubung dengan Google Maps Platform, OpenWeather, dan Gemini API.",
      en: "GEMASTIK XIX 2026 Competition Proposal. Designed a smart tourism system that helps travelers in Bali make travel decisions based on actual and predicted arrival-time conditions, addressing uneven tourist distribution and overtourism at popular destinations through a tiered adaptive itinerary mechanism (keep, reroute, reschedule, reorder, replace) integrated with Google Maps Platform, OpenWeather, and the Gemini API.",
    },
    techStack: [
      "YOLO",
      "Computer Vision",
      "Google Maps Platform",
      "Gemini API",
      "OpenWeather",
      "Next.js",
    ],
    links: [],
    reflection: {
      id: {
        what: "Saya memimpin tim tiga orang dan merancang lapisan kecerdasannya: computer vision berbasis YOLO untuk membaca data CCTV/ATCS, prediksi kepadatan destinasi, dan sistem yang menyarankan ke mana arus wisatawan sebaiknya dialihkan. Saya juga membangun purwarupa NADI Control Center, dashboard untuk operator kota memantau kondisi langsung, memverifikasi kejadian, dan menilai dampak kebijakan.",
        soWhat: "Di sini saya belajar menyatukan computer vision, data cuaca, dan data geospasial ke dalam satu alur pengambilan keputusan, tanpa merebut keputusan akhir dari tangan pengguna. Saya juga belajar mengubah masalah kebijakan publik yang rumit seperti overtourism menjadi arsitektur teknis yang bisa benar-benar dibangun.",
        nowWhat: "Berikutnya, saya ingin memberi NADI data lalu lintas real-time dari lebih banyak sumber, lalu mengujinya bersama pelaku pariwisata di Bali untuk melihat dampaknya di lapangan.",
      },
      en: {
        what: "As lead of a 3-person team, I designed the intelligence layer architecture including YOLO-based computer vision for CCTV/ATCS data, destination crowd forecasting, and a tourism flow distribution recommendation system, and built a working prototype of the NADI Control Center, a city operator dashboard for live monitoring, incident verification, and policy evaluation.",
        soWhat: "This project sharpened my ability to design multi-layer systems that combine computer vision, weather data, and geospatial context into one decision-making flow, while keeping the final decision with the user. I also learned to translate a complex public-policy problem (overtourism) into an implementable technical architecture.",
        nowWhat: "Moving forward, I want to further develop NADI with real-time traffic data from more sources and test the system with Bali tourism stakeholders to validate its real-world impact.",
      },
    },
  },
  {
    id: "coasther",
    title: {
      id: "COASTHER: Smart Boarding House IoT System",
      en: "COASTHER: Smart Boarding House IoT System",
    },
    category: "Project Based",
    role: {
      id: "IoT & Web Developer",
      en: "IoT & Web Developer",
    },
    description: {
      id: "Sistem IoT untuk kos-kosan yang memantau pemakaian listrik (ESP32, PZEM-004T) dan air (YF-S201) secara real-time lewat MQTT/HiveMQ. Saya membangun dashboard pemantauannya dengan Next.js dan ikut menggarap aplikasi pendamping di React Native.",
      en: "An IoT system for smart boarding houses that monitors electricity consumption (ESP32, PZEM-004T) and water usage (YF-S201) in real time over MQTT/HiveMQ. Built the monitoring dashboard in Next.js and supported a companion React Native app.",
    },
    techStack: [
      "ESP32",
      "PZEM-004T",
      "YF-S201",
      "MQTT",
      "HiveMQ",
      "Next.js",
      "React Native",
    ],
    links: [],
    reflection: {
      id: {
        what: "Saya merancang perjalanan data dari sensor listrik dan sensor aliran air ke broker MQTT (HiveMQ), lalu menampilkannya secara real-time di dashboard Next.js dan aplikasi React Native, untuk pemilik maupun penghuni kos.",
        soWhat: "Saya jadi paham betul cara mengukur daya listrik (ESP32 + PZEM-004T) dan aliran air (YF-S201) langsung dari perangkat kerasnya, juga cara menjaga data tetap sama antara edge device, broker MQTT, dan dua aplikasi yang berbeda.",
        nowWhat: "Berikutnya, saya ingin menambah peringatan saat pemakaian berlebih dan perkiraan tagihan otomatis, supaya COASTHER siap dipakai di kos-kosan sungguhan.",
      },
      en: {
        what: "I designed the data flow from electricity and water-flow sensors to an MQTT broker (HiveMQ), then surfaced it in real time on a Next.js dashboard and a companion React Native app for boarding house owners and tenants.",
        soWhat: "This project deepened my understanding of electricity metering (ESP32 + PZEM-004T) and water-flow sensing (YF-S201) at the hardware level, and how to keep data consistent across the edge device, the MQTT broker, and two different client interfaces.",
        nowWhat: "Moving forward, I want to add overconsumption alerts and automatic cost estimation to make COASTHER more ready for real boarding house deployments.",
      },
    },
  },
  {
    id: "sigma",
    title: {
      id: "SIGMA (Smart Intelligent Guidance for Mobility Automation)",
      en: "SIGMA (Smart Intelligent Guidance for Mobility Automation)",
    },
    category: "Project Based",
    role: {
      id: "Ketua Proyek & Developer",
      en: "Project Leader & Developer",
    },
    description: {
      id: "Lampu lalu lintas pintar berbasis IoT dan AI. YOLOv8 menghitung kendaraan yang mengantre, lalu durasi lampu hijau menyesuaikan sendiri. Tujuannya mengurangi macet di kota, dengan pemrosesan langsung di perangkat (edge computing) dan dashboard analitik.",
      en: "Development of an intelligent traffic light system based on IoT and AI using YOLOv8 to detect vehicles and automatically adjust green light duration, aiming to reduce congestion in urban areas through edge computing and analytics dashboard.",
    },
    techStack: [
      "YOLOv8",
      "Raspberry Pi",
      "Python",
      "IoT",
      "Dashboard Analytics",
    ],
    links: [
      {
        label: "YouTube Demo",
        url: "https://youtu.be/CezTSoQYPDo?si=PbVPCk05_xlTGlC3",
      },
    ],
    reflection: {
      id: {
        what: "Saya memimpin tim dari ide sampai jadi: merumuskan konsep AIoT untuk masalah macet di kota, melatih model deteksi kendaraan dengan YOLOv8, memasang kamera dan Raspberry Pi sebagai edge device, membangun dashboard pemantauan real-time, dan menguji purwarupanya di lingkungan simulasi. Saya juga mengatur pengumpulan dataset, pelatihan model, dan penyatuan hardware dengan software.",
        soWhat: "Pelajaran terbesarnya: akurasi model dan kecepatan inferensi selalu tarik-menarik, apalagi di perangkat edge yang terbatas. Saya belajar mengoptimasi model supaya tetap real-time di Raspberry Pi, bekerja di antara tim hardware dan software, dan menghadapi masalah dunia nyata seperti cahaya yang berubah-ubah dan sudut kamera. Dari sini saya belajar mengubah konsep AI menjadi solusi yang benar-benar bisa dipasang.",
        nowWhat: "Berikutnya, saya ingin membawa SIGMA ke skala kota: menggabungkan data lalu lintas real-time dari berbagai sumber, mencoba fusi beberapa sensor supaya lebih akurat, dan menerbitkan metode serta hasilnya. Saya juga ingin mengujinya di persimpangan sungguhan bersama pemerintah, sebagai sumbangan kecil untuk smart city di Indonesia.",
      },
      en: {
        what: "This project involved formulating an AIoT concept to address urban congestion issues, creating a vehicle detection model using YOLOv8, integrating cameras and Raspberry Pi as edge devices, developing a real-time monitoring dashboard, and testing prototypes in simulated environments. I led the team from ideation to technical implementation, coordinating dataset collection, model training, and hardware-software integration.",
        soWhat: "The biggest learning was understanding the trade-off between model accuracy and inference speed on limited edge devices. I learned the importance of model optimization to run real-time on Raspberry Pi, cross-domain collaboration between hardware and software engineering, and problem-solving in real conditions like lighting variations and camera angles. This project taught me how to translate AI concepts into practical, implementable solutions.",
        nowWhat: "Moving forward, I plan to develop SIGMA into a city-scale system with real-time traffic data integration from various sources, explore multi-sensor fusion to improve accuracy, and publish scientific papers on methodology and research results. I also want to contribute to smart city implementation in Indonesia by testing this system in real locations and collaborating with government stakeholders.",
      },
    },
  },
  {
    id: "agrisense-mob",
    title: {
      id: "AgriSense Mobile",
      en: "AgriSense Mobile",
    },
    category: "Project Based",
    role: {
      id: "Mobile Developer",
      en: "Mobile Developer",
    },
    description: {
      id: "Aplikasi React Native untuk memantau lahan dan greenhouse secara real-time. Di satu layar ada bacaan sensor langsung, kendali aktuator dari jauh, info cuaca, saran dari AI, dan grafik data historis, dengan tampilan yang bersih dan modern.",
      en: "A React Native mobile application for real-time agricultural and greenhouse monitoring. AgriSense Mobile combines live sensor readings, remote actuator control, weather insights, AI recommendations, and historical data visualization in a clean, modern interface.",
    },
    techStack: [
      "React Native",
      "TypeScript",
      "MQTT",
      "Open-Meteo",
      "Gemini AI",
      "Chart Kit",
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/DwDhrm7/agrisense-mob",
      },
    ],
    reflection: {
      id: {
        what: "Saya merancang aplikasinya supaya petani bisa memantau suhu, kelembapan udara, kelembapan tanah, dan intensitas cahaya secara real-time, sekaligus menyalakan pompa, kipas, dan grow light dari satu dashboard.",
        soWhat: "Di sini saya belajar menyatukan aplikasi mobile, MQTT, layanan cuaca, dan saran AI dalam satu alur yang konsisten. Tantangan terbesarnya menjaga aplikasi tetap sederhana, padahal informasi yang dibawanya banyak sekali.",
        nowWhat: "Berikutnya, saya ingin AgriSense Mobile punya analitik yang lebih dalam, notifikasi yang lebih paham konteks, dan dukungan untuk lebih banyak perangkat lapangan, supaya keputusan bertani bisa diambil saat itu juga.",
      },
      en: {
        what: "This project focused on building a mobile application for modern agriculture monitoring. I designed a user experience that makes it easy to track temperature, humidity, soil moisture, and light intensity in real time, while also providing actuator controls such as pumps, fans, and grow lights from a single dashboard.",
        soWhat: "Through this project, I deepened my understanding of combining mobile interfaces, MQTT communication, weather services, and AI recommendations into one consistent workflow. The main challenge was keeping the experience simple while the system surfaced dense operational and environmental data.",
        nowWhat: "Moving forward, I want to evolve AgriSense Mobile into a more mature platform with deeper analytics, more contextual notifications, and broader field-device integrations to support real-time cultivation decisions.",
      },
    },
  },

  // CASE BASED
  {
    id: "dangdut-research",
    title: {
      id: "Penerapan Hybrid K-Nearest Neighbour untuk Klasifikasi Sub-Genre Musik Dangdut",
      en: "Implementation of the Hybrid K-Nearest Neighbour Algorithm for Dangdut Music Sub-Genre Classification",
    },
    category: "Case Based",
    role: {
      id: "Asisten Peneliti / Peneliti Mahasiswa",
      en: "Research Assistant / Student Researcher",
    },
    description: {
      id: "Ikut dalam penelitian dosen di bidang machine learning: memakai Hybrid K-NN untuk mengenali sub-genre musik dangdut. Saya membantu mengumpulkan data audio, melabelinya, dan ikut mendiskusikan cara mengekstraksi fitur serta mengevaluasi model.",
      en: "Involved in faculty research in machine learning, specifically implementing Hybrid K-NN algorithm for dangdut music sub-genre classification. Contributed to audio data collection, labeling, and discussions on feature extraction techniques and model evaluation.",
    },
    techStack: [
      "Audio Processing",
      "Feature Extraction (MFCC)",
      "K-Nearest Neighbour",
      "Machine Learning",
      "Data Analysis",
    ],
    links: [
      {
        label: "DOI Jurnal",
        url: "https://doi.org/10.30871/jaic.v9i4.9702",
      },
    ],
    reflection: {
      id: {
        what: "Saya ikut mengumpulkan rekaman dari berbagai sub-genre dangdut, melabelinya di bawah bimbingan dosen, dan berdiskusi panjang soal cara mengekstraksi fitur audio seperti MFCC. Saya juga membantu menyiapkan data, mendokumentasikan metode, dan menganalisis hasil klasifikasinya.",
        soWhat: "Dari sini saya melihat langsung bagaimana riset berjalan, dari merumuskan masalah sampai terbit. Saya belajar bahwa kualitas data menentukan segalanya, cara membaca dan membandingkan paper, dan bagaimana algoritma klasik seperti K-NN bisa diubah untuk kasus yang spesifik. Meneliti musik daerah juga membuat saya sadar AI bisa dipakai untuk merawat dan memahami warisan budaya kita sendiri.",
        nowWhat: "Berikutnya, saya ingin mendalami audio AI dan music information retrieval, mencoba deep learning untuk klasifikasi musik yang lebih rumit, dan menggarap riset sendiri yang bisa terbit di jurnal internasional. Pengalaman ini jadi pijakan saya menuju S2 di bidang AI.",
      },
      en: {
        what: "In this research, I was involved in collecting audio datasets from various dangdut sub-genres, performing data labeling under faculty supervision, and in-depth discussions on audio feature extraction techniques such as MFCC (Mel-Frequency Cepstral Coefficients). I also assisted in data pre-processing, methodology documentation, and analysis of classification results using the Hybrid K-NN algorithm.",
        soWhat: "This experience opened my perspective on systematic scientific research workflow, from problem identification to publication. I learned the importance of data quality in machine learning, how to read and compare scientific papers, and understand how classic algorithms like K-NN can be modified for specific domains. Research in traditional/regional music taught me that AI can be applied to preserve and analyze local cultural heritage.",
        nowWhat: "Moving forward, I want to deepen research in audio AI and music information retrieval, explore deep learning for more complex music classification, and develop independent research projects publishable in international journals. This experience serves as a foundation to prepare for graduate studies in AI and contribute to more impactful research.",
      },
    },
  },

  {
    id: "mfcc-research",
    title: {
      id: "Analisis Performa Fitur MFCC pada Klasifikasi Sub-Genre Musik Dangdut",
      en: "MFCC Feature Performance Analysis for Dangdut Sub-Genre Classification",
    },
    category: "Case Based",
    role: {
      id: "Peneliti / Peneliti Mahasiswa",
      en: "Researcher / Student Researcher",
    },
    description: {
      id: "Lanjutan dari riset Hybrid K-NN sebelumnya. Kali ini saya memakai 13 koefisien MFCC pada 730 sampel audio, lalu membandingkan K-NN biasa, Hybrid K-NN yang dioptimasi GA, SVM, dan Decision Tree. Hybrid K-NN dengan GA jadi yang paling akurat: 98,90%.",
      en: "A follow-up study to the earlier Hybrid K-NN research, applying 13 Mel-Frequency Cepstral Coefficient (MFCC) features across 730 audio samples and comparing conventional K-NN, GA-optimized Hybrid K-NN, SVM, and Decision Tree. The GA-optimized Hybrid K-NN model achieved the best accuracy of 98.90%.",
    },
    techStack: [
      "MFCC",
      "Audio Processing",
      "PCA",
      "K-Nearest Neighbour",
      "Genetic Algorithm",
      "Machine Learning",
    ],
    links: [
      {
        label: "DOI Jurnal",
        url: "https://doi.org/10.30871/jaic.v10i3.12760",
      },
    ],
    reflection: {
      id: {
        what: "Saya menambah dataset jadi 730 sampel audio, mengekstraksi 13 koefisien MFCC, menormalkan data, dan memakai PCA untuk memastikan tiap kelas memang terpisah. Setelah itu empat algoritma saya bandingkan dengan pembagian data 70:30 dan cross-validation.",
        soWhat: "Riset ini menunjukkan seberapa besar pengaruh pemilihan fitur: akurasi melonjak dari 74,31% di studi pertama menjadi 98,90% begitu beralih ke MFCC. Saya juga belajar memastikan model benar-benar bisa digeneralisasi lewat cross-validation dan simpangan baku yang kecil, bukan sekadar mengejar angka akurasi tertinggi.",
        nowWhat: "Berikutnya, saya ingin mencoba MFCC pada musik daerah lain dan menjajal arsitektur deep learning untuk klasifikasi audio.",
      },
      en: {
        what: "I extended the earlier dataset to 730 audio samples, extracted 13 MFCC coefficients, performed data normalization and PCA analysis to validate class separability, then compared four classification algorithms using a 70:30 train-test split and cross-validation.",
        soWhat: "This research taught me how much feature engineering can drive model performance — accuracy jumped from 74.31% in the first study to 98.90% after switching to MFCC features. I also learned to validate model generalization through cross-validation and low standard deviation, rather than chasing the highest raw accuracy alone.",
        nowWhat: "Moving forward, I want to test these MFCC features on other regional music datasets and explore deep learning architectures for audio classification as a continuation of this research.",
      },
    },
  },

  // ADDITIONAL ARTIFACTS
  {
    id: "theater-poetry",
    title: {
      id: "Teater & Puisi - Teater Biner, PEKSIMIDA, PEKSIMINAS",
      en: "Theater & Poetry - Teater Biner, PEKSIMIDA, PEKSIMINAS",
    },
    category: "Additional",
    role: {
      id: "Penulis & Penampil",
      en: "Writer & Performer",
    },
    description: {
      id: "Menulis puisi dan naskah teater yang mengangkat isu sosial, perjuangan, dan harapan dengan simbolisme kuat, serta tampil dalam pementasan dan lomba seperti PEKSIMIDA dan PEKSIMINAS. Karya-karya ini menggabungkan narasi emosional dengan kritik sosial yang mendalam.",
      en: "Writing poetry and theater scripts addressing social issues, struggles, and hopes with strong symbolism, and performing in productions and competitions such as PEKSIMIDA and PEKSIMINAS. These works combine emotional narratives with deep social critique.",
    },
    techStack: [],
    links: [
      {
        label: "Video Performance",
        url: "https://youtu.be/El0m7c9QIoU?si=7G929f63QUs4Snpp",
      },
      {
        label: "Artikel Profil",
        url: "https://tatkala.co/2024/09/23/dewa-made-dharma-dan-perjumpaannya-dengan-puisi/",
      },
    ],
    reflection: {
      id: {
        what: "Saya menulis naskah puisi dan teater dengan tema-tema seperti perjuangan identitas, kritik sosial, dan harapan generasi muda. Proses kreatif melibatkan riset mendalam tentang isu yang diangkat, penulisan draft, revisi berkali-kali, serta latihan intensif untuk pementasan. Saya tampil di berbagai panggung termasuk kompetisi tingkat provinsi (PEKSIMIDA) dan nasional (PEKSIMINAS), serta aktif di komunitas Teater Biner.",
        soWhat: "Melalui seni teater dan puisi, saya belajar empati yang lebih dalam terhadap berbagai perspektif kehidupan, mengasah kemampuan komunikasi dan public speaking, serta memahami kekuatan kata-kata dalam menyampaikan pesan moral dan sosial. Seni mengajarkan saya untuk berpikir kreatif, berani mengekspresikan ide, dan menghargai proses kolaboratif dengan sutradara, aktor, dan crew lainnya.",
        nowWhat: "Ke depan, saya ingin mengeksplorasi perpaduan antara seni dan teknologi, misalnya menggunakan AI untuk analisis naskah, digital performance, atau interactive storytelling. Saya juga berencana terus menulis dan tampil untuk menjaga keseimbangan antara sisi teknis dan humanis dalam diri saya, serta menggunakan platform seni sebagai medium untuk menyuarakan isu-isu penting.",
      },
      en: {
        what: "I wrote poetry and theater scripts with themes such as identity struggles, social critique, and youth aspirations. The creative process involved deep research on the issues addressed, drafting, multiple revisions, and intensive rehearsals for performances. I performed on various stages including provincial (PEKSIMIDA) and national (PEKSIMINAS) level competitions, and was active in the Teater Biner community.",
        soWhat: "Through theater and poetry arts, I learned deeper empathy for various life perspectives, honed communication and public speaking skills, and understood the power of words in conveying moral and social messages. Art taught me to think creatively, boldly express ideas, and appreciate collaborative processes with directors, actors, and crew.",
        nowWhat: "Moving forward, I want to explore the fusion of art and technology, such as using AI for script analysis, digital performance, or interactive storytelling. I also plan to continue writing and performing to maintain balance between technical and humanistic aspects within myself, and use art platforms as a medium to voice important issues.",
      },
    },
  },

  {
    id: "rade-leadership",
    title: {
      id: "Leadership - Ketua Umum RADE (Robotics and Embedded Systems Research Group)",
      en: "Leadership - General Chair of RADE (Robotics and Embedded Systems Research Group)",
    },
    category: "Additional",
    role: {
      id: "Ketua Umum RADE",
      en: "General Chair of RADE",
    },
    description: {
      id: "Memimpin organisasi riset mahasiswa yang fokus pada IoT, robotika, dan AI. Mengkoordinasikan berbagai kegiatan riset, pelatihan teknis, seminar, dan kompetisi nasional. Membangun kultur inovasi dan kolaborasi di kampus serta membawa RADE meraih prestasi di ajang tingkat nasional.",
      en: "Leading a student research organization focused on IoT, robotics, and AI. Coordinating various research activities, technical training, seminars, and national competitions. Building a culture of innovation and collaboration on campus and leading RADE to achievements at the 2025 national level.",
    },
    techStack: [],
    links: [
      {
        label: "Berita Prestasi",
        url: "https://www.stikom-bali.ac.id/id/ukm-rade-itb-stikom-bali-tunjukkan-prestasi-di-ajang-pnbrc-2025-tingkat-nasional/",
      },
    ],
    reflection: {
      id: {
        what: "Sebagai Ketua RADE, saya bertanggung jawab mengkoordinasikan program kerja tahunan, mengelola tim riset dan divisi-divisi, memfasilitasi pelatihan teknis IoT dan robotika, serta memimpin persiapan kompetisi. Saya juga berperan dalam membangun kemitraan dengan industri, mengorganisir seminar dengan pembicara eksternal, dan menciptakan lingkungan yang kondusif untuk eksperimen dan inovasi mahasiswa.",
        soWhat: "Pengalaman kepemimpinan ini mengajarkan saya tentang manajemen tim, delegasi tugas, resolusi konflik, dan pentingnya visi bersama. Saya belajar bahwa leadership bukan hanya tentang mengatur, tetapi juga menginspirasi, mendengarkan, dan memberdayakan anggota untuk berkembang. Prestasi yang diraih RADE di kompetisi nasional menjadi bukti bahwa kolaborasi dan dedikasi dapat menghasilkan dampak nyata.",
        nowWhat: "Ke depan, saya ingin terus mengembangkan kemampuan kepemimpinan dan manajemen organisasi, khususnya dalam konteks riset dan inovasi teknologi. Pengalaman ini menjadi bekal untuk berkarier di perusahaan teknologi atau membangun startup sendiri, di mana kemampuan memimpin tim lintas fungsi sangat krusial. Saya juga berkomitmen untuk terus membimbing junior dan berkontribusi pada ekosistem teknologi di Indonesia.",
      },
      en: {
        what: "As RADE Leader, I was responsible for coordinating annual work programs, managing research teams and divisions, facilitating IoT and robotics technical training, and leading competition preparations. I also played a role in building partnerships with industry, organizing seminars with external speakers, and creating a conducive environment for student experimentation and innovation.",
        soWhat: "This leadership experience taught me about team management, task delegation, conflict resolution, and the importance of shared vision. I learned that leadership is not just about organizing, but also inspiring, listening, and empowering members to develop. RADE's achievements in national competitions prove that collaboration and dedication can produce real impact.",
        nowWhat: "Moving forward, I want to continue developing leadership and organizational management skills, especially in the context of research and technological innovation. This experience serves as preparation for a career in technology companies or building my own startup, where the ability to lead cross-functional teams is crucial. I am also committed to continuing to mentor juniors and contribute to the technology ecosystem in Indonesia.",
      },
    },
  },

  {
    id: "vru-exchange",
    title: {
      id: "Kolaborasi Akademik & Lintas Budaya - Pertukaran VRU Thailand",
      en: "Academic & Cross-Cultural Collaboration - VRU Thailand Exchange",
    },
    category: "Additional",
    role: {
      id: "Delegasi Mahasiswa",
      en: "Student Delegate",
    },
    description: {
      id: "Delegasi program Lecturer and Student Exchange ITB STIKOM Bali x Valaya Alongkorn Rajabhat University (VRU), Thailand. Mengikuti kuliah tematik (Cloud Computing, Project Management, IT Research Methodology) dan aktivitas budaya (Thai Dance, Cooking Class, VRU Showcase 2025). Program ini memperluas wawasan akademis dan memperkaya pemahaman lintas budaya.",
      en: "Delegate for Lecturer and Student Exchange program ITB STIKOM Bali x Valaya Alongkorn Rajabhat University (VRU), Thailand. Attended thematic courses (Cloud Computing, Project Management, IT Research Methodology) and cultural activities (Thai Dance, Cooking Class, VRU Showcase 2025). This program expanded academic insights and enriched cross-cultural understanding.",
    },
    techStack: [],
    links: [],
    reflection: {
      id: {
        what: "Selama program exchange, saya mengikuti serangkaian kuliah tematik yang memperdalam pemahaman tentang Cloud Computing, Project Management, dan IT Research Methodology dengan perspektif internasional. Saya juga berpartisipasi dalam aktivitas budaya seperti Thai Dance workshop, Thai Cooking Class, dan VRU Showcase 2025, di mana saya berinteraksi dengan mahasiswa dan dosen dari berbagai negara.",
        soWhat: "Program ini memberikan pembelajaran berharga tentang kolaborasi internasional, komunikasi lintas budaya, dan cara pandang berbeda dalam pendekatan akademis. Saya belajar menghargai keberagaman, beradaptasi dengan lingkungan baru, dan membangun jaringan global yang akan berguna di masa depan. Pengalaman ini juga meningkatkan kepercayaan diri saya dalam berkomunikasi menggunakan bahasa Inggris di setting akademis dan profesional.",
        nowWhat: "Ke depan, saya berencana untuk memperluas jaringan internasional melalui konferensi, webinar, dan kolaborasi riset lintas negara. Saya juga ingin mempersiapkan diri untuk melanjutkan studi S2 di luar negeri dengan meningkatkan kemampuan bahasa, memperdalam riset, dan membangun track record akademis yang kuat. Pengalaman exchange ini menjadi langkah awal untuk menjadi profesional teknologi yang berpandangan global.",
      },
      en: {
        what: "During the exchange program, I attended a series of thematic courses that deepened understanding of Cloud Computing, Project Management, and IT Research Methodology with international perspectives. I also participated in cultural activities such as Thai Dance workshop, Thai Cooking Class, and VRU Showcase 2025, where I interacted with students and faculty from various countries.",
        soWhat: "This program provided valuable learning about international collaboration, cross-cultural communication, and different perspectives in academic approaches. I learned to appreciate diversity, adapt to new environments, and build global networks that will be useful in the future. This experience also increased my confidence in communicating in English in academic and professional settings.",
        nowWhat: "Moving forward, I plan to expand international networks through conferences, webinars, and cross-country research collaborations. I also want to prepare for graduate studies abroad by improving language skills, deepening research, and building a strong academic track record. This exchange experience is the first step to becoming a technology professional with a global perspective.",
      },
    },
  },
];
