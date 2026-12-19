export const languages = ["JP", "ID"] as const;
export type Language = (typeof languages)[number];

export const aboutContent = {
  ID: {
    title: "Tentang Nanako",
    kanji: "柴崎七虹",
    lead: "Lahir di Jepang dengan latar belakang seni peran, mendedikasikan hati untuk mempererat persahabatan dua budaya.",
    whoTitle: "Siapa Nanako",
    whoText:
      "Mengawali langkah dari dunia seni peran di Jepang, Nanako selalu menghadirkan ketulusan dalam setiap karya dan perjumpaannya. Demi terhubung langsung dengan para penggemar tanpa sekat, ia belajar Bahasa Indonesia hingga fasih, bahkan kerap menyelipkan bahasa daerah seperti Jawa, Sunda, dan Bali dalam obrolan sehari-hari.",
    whyTitle: "Mengapa Indonesia",
    whyText:
      "Ikatan batinnya dengan Indonesia berakar sejak masa kecil: Nanako pertama kali mengunjungi Bali pada usia dua tahun, terinspirasi oleh rasa cinta sang ibu terhadap pulau dewata. Bertahun-tahun kemudian, siaran TikTok LIVE menjadi ruang perjumpaan hangat tempat jutaan masyarakat Indonesia menyambutnya dengan tulus. Dari kehangatan itulah, Nanako bertekad menjadi jembatan kebudayaan yang mempererat persahabatan Jepang dan Indonesia.",
    relatableTitle: "Kehangatan Keseharian & Kuliner Favorit",
    relatableText:
      "Nanako dikenal sangat sederhana dan apa adanya. Ia adalah penikmat sejati jajanan Indonesia—paling gemar menyantap tahu isi renyah dengan cabai rawit, tempe mendoan hangat dengan cocolan sambal kecap pedas manis, serta legitnya martabak manis. Rasa hormat dan kedekatannya terbukti nyata saat ia menjalankan tantangan berpuasa penuh selama satu bulan di bulan Ramadhan, mendokumentasikan momen sahur hingga berbuka yang menyentuh hati banyak orang.",
    quote:
      "“Bahasa bukan sekadar kata-kata, melainkan kehangatan rasa. Menghubungkan Jepang dan Indonesia adalah kebahagiaan hidup saya.”",
  },
  JP: {
    title: "柴崎七虹について",
    kanji: "Nanako Shibasaki",
    lead: "日本で培った演技のバックグラウンド。そして、二つの文化を心で結ぶ架け橋としての歩み。",
    whoTitle: "ナナコについて",
    whoText:
      "日本で本格的な演技経験を積み、飾らない自然体の魅力を持つナナコ。ファンと直接心を通わせるためインドネシア語を流暢に話し、会話の中ではジャワ語、スンダ語、バリ語といった各地の言葉を自然に織り交ぜながら親密なコミュニケーションを大切にしています。",
    whyTitle: "なぜインドネシアなのか",
    whyText:
      "インドネシアとの縁は幼少期に遡ります。バリ島を深く愛していた母親の影響で、わずか2歳の時に初めてバリ島を訪問。時を経て、TikTok LIVEでの生配信を通じてインドネシアの視聴者と温かい絆で結ばれるように。受け取ったたくさんの温もりに恩返しをするため、日本とインドネシアの架け橋となる活動に情熱を注いでいます。",
    relatableTitle: "等身大の素顔と大好物のグルメ",
    relatableText:
      "親しみやすい等身大の素顔も彼女の大きな魅力です。現地のソウルフードが大好物で、青唐辛子を添えたタフ・イシ（揚げ豆腐）、特製ケチャップマニスで味わうテンペ・メンドアン、甘美なマルタバ・マニスを愛してやみません。また文化への深い敬意から、ラマダン（断食月）の丸1ヶ月間、毎日完全な断食に挑むVlogを配信。その真摯な姿勢は国境を越えて多くの共感を集めました。",
    quote:
      "「言葉はただの記号ではなく、心のぬくもり。日本とインドネシアを繋ぐ架け橋となることが私の喜びです。」",
  },
};
