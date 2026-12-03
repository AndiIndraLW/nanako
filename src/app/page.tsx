"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/constants/colors";

const heroPanels = [
  {
    image: "/assets/hero image 1.jpg",
    video: "/assets/video hero 1.mp4",
    alt: "Nanako Shibasaki - What I Do",
    priority: true,
    title: "What I Do",
    description: "Creative direction, fashion modeling & digital visual storytelling.",
    buttonText: "Discover More",
    buttonHref: "#about",
  },
  {
    image: "/assets/hero image 2.jpg",
    video: "/assets/video hero 2.mp4",
    alt: "Nanako Shibasaki - Collaboration",
    priority: true,
    title: "Collaboration",
    description: "Brand partnerships, commercial campaigns & global editorial projects.",
    buttonText: "View Projects",
    buttonHref: "#collaborations",
  },
  {
    image: "/assets/hero image 3.jpg",
    video: "/assets/video hero 3.mp4",
    alt: "Nanako Shibasaki - Highlights",
    priority: false,
    title: "Highlights",
    description: "Milestone runway appearances, media features & curated moments.",
    buttonText: "See Highlights",
    buttonHref: "#highlights",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const languages = ["ID", "JP", "EN"] as const;
type Language = (typeof languages)[number];

const aboutContent = {
  EN: {
    title: "About Nanako",
    kanji: "柴崎七虹",
    lead: "Born in Japan with an acting foundation, finding her warmest creative sanctuary in the heart of Indonesia.",
    whoTitle: "Who She Is",
    whoText:
      "Trained in acting in Japan, Nanako brings genuine artistry and warmth to every encounter. To connect directly and intimately with fans, she learned to speak Bahasa Indonesia fluently—frequently delighting audiences by weaving in regional dialects like Javanese, Sundanese, and Balinese during conversations.",
    whyTitle: "Why Indonesia",
    whyText:
      "Her bond with Indonesia is deeply rooted in family: she first set foot in Bali at just two years old, inspired by her mother's enduring love for the island. Years later, nightly TikTok LIVE broadcasts opened up a spontaneous space where Indonesian viewers embraced her with open arms. Moved by this warmth, she is dedicated to giving back by serving as a creative bridge between Japan and Indonesia.",
    relatableTitle: "Everyday Connection & Comfort Foods",
    relatableText:
      "Down-to-earth and relatable, Nanako is an ardent lover of Indonesian street food—especially crisp tahu isi with fresh raw chilies, freshly fried tempe mendoan with sweet soy chili dip, and rich martabak manis. Her genuine connection shone brightest during her 1-month Ramadan fasting vlog challenge, where she observed the full 30 days of fasting alongside her community from Sahur to Iftar.",
    quote:
      "“Language isn't merely words; it is warmth and shared laughter. Bridging Japan and Indonesia is my lifelong joy.”",
  },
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

export default function Home() {
  const [currentLang, setCurrentLang] = useState<Language>("EN");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMenuClosing, setIsMenuClosing] = useState(false);
  const [activeMobileVideo, setActiveMobileVideo] = useState<number | null>(null);
  const [clickOrigin, setClickOrigin] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isClosing, setIsClosing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const t = aboutContent[currentLang];

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      setIsMenuClosing(true);
      setTimeout(() => {
        setMobileMenuOpen(false);
        setIsMenuClosing(false);
      }, 220);
    } else {
      setMobileMenuOpen(true);
    }
  };

  const closeMobileMenu = () => {
    if (mobileMenuOpen) {
      setIsMenuClosing(true);
      setTimeout(() => {
        setMobileMenuOpen(false);
        setIsMenuClosing(false);
      }, 220);
    }
  };

  const closeMobileVideo = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveMobileVideo(null);
      setIsClosing(false);
    }, 320);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeMobileVideo !== null) {
        closeMobileVideo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMobileVideo]);

  const handleMouseEnter = (index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.pause();
    }
  };

  const handlePanelClick = (
    index: number,
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;

      if ("touches" in e && e.touches.length > 0) {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
      } else if ("clientX" in e && e.clientX !== 0) {
        x = e.clientX;
        y = e.clientY;
      }

      setClickOrigin({ x, y });
      setActiveMobileVideo(index);
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white selection:bg-[#BC002D] selection:text-white">
      {/* Top Header: Brand Wordmark (Left) & Language Switcher (Right) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-10 md:py-6">
        {/* Brand Wordmark */}
        <div className="pointer-events-auto flex items-baseline gap-2.5 rounded-full bg-black/50 px-4 py-2 backdrop-blur-md border border-white/10 shadow-lg transition-colors hover:bg-black/70">
          <Link
            href="/"
            className="flex items-baseline gap-2 text-decoration-none group"
          >
            <span className="text-xs md:text-sm font-medium tracking-[0.22em] uppercase text-white transition-opacity group-hover:opacity-90">
              Nanako Shibasaki
            </span>
            <span className="text-[10px] md:text-xs font-light tracking-widest text-zinc-400">
              柴崎七虹
            </span>
          </Link>
        </div>

        {/* Top Right: Language Switcher (Desktop) + Mobile Menu Toggle */}
        <div className="pointer-events-auto flex items-center gap-3">
          {/* Desktop Language Switcher (hidden on mobile) */}
          <nav
            aria-label="Language selector"
            className="hidden items-center rounded-full border border-white/15 bg-black/50 p-1 backdrop-blur-md shadow-lg md:flex"
          >
            {languages.map((lang) => {
              const isActive = currentLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setCurrentLang(lang)}
                  aria-pressed={isActive}
                  className={`rounded-full px-3 py-1 text-xs font-medium tracking-wider transition-all duration-200 ${
                    isActive
                      ? "bg-white text-black shadow-sm font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button (Narrow Viewports) */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md shadow-lg transition-colors hover:bg-black/80 md:hidden"
          >
            <svg
              className={`h-4 w-4 transition-transform duration-300 ease-out ${
                mobileMenuOpen && !isMenuClosing ? "rotate-90" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen && !isMenuClosing ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer / Dropdown */}
      {(mobileMenuOpen || isMenuClosing) && (
        <div
          className={`pointer-events-auto fixed inset-x-4 top-20 z-50 rounded-2xl border border-white/15 bg-black/95 p-6 backdrop-blur-2xl md:hidden ${
            isMenuClosing ? "animate-menu-exit" : "animate-menu-enter"
          }`}
        >
          <nav aria-label="Mobile primary" className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMobileMenu}
                className="text-sm font-medium tracking-widest uppercase text-zinc-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher inside Mobile Burger Menu */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-xs font-medium tracking-widest uppercase text-zinc-400">
              Language
            </span>
            <div
              role="group"
              aria-label="Mobile language selector"
              className="flex items-center rounded-full border border-white/15 bg-white/5 p-1"
            >
              {languages.map((lang) => {
                const isActive = currentLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setCurrentLang(lang);
                    }}
                    aria-pressed={isActive}
                    className={`rounded-full px-3 py-1 text-xs font-medium tracking-wider transition-all duration-200 ${
                      isActive
                        ? "bg-white text-black shadow-sm font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Nav Dock (Desktop Anchor Links) */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-30 hidden items-center justify-center px-4 md:flex"
      >
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-zinc-700/60 bg-black/75 px-5 py-2 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-zinc-500 hover:bg-black/90">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-zinc-300 transition-colors duration-200 hover:text-white"
            >
              <span>{link.label}</span>
              <span className="absolute inset-x-4 bottom-0 h-[1.5px] origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Fullscreen Video View (Active on click on mobile) */}
      {activeMobileVideo !== null && (
        <div
          style={
            {
              "--origin-x": `${clickOrigin.x}px`,
              "--origin-y": `${clickOrigin.y}px`,
              transformOrigin: `${clickOrigin.x}px ${clickOrigin.y}px`,
            } as React.CSSProperties
          }
          className={`fixed inset-0 z-50 flex h-full w-full flex-col bg-black md:hidden ${
            isClosing ? "animate-video-origin-exit" : "animate-video-origin-enter"
          }`}
        >
          <video
            src={heroPanels[activeMobileVideo].video}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            className="h-full w-full object-cover object-center"
          />

          {/* Top Bar with Brand & Close Button */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-6">
            <div className="pointer-events-auto rounded-full bg-black/50 px-3.5 py-1.5 backdrop-blur-md border border-white/10">
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-white">
                Nanako Shibasaki
              </span>
            </div>

            {/* Controls */}
            <div className="pointer-events-auto flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                {isMuted ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={closeMobileVideo}
                aria-label="Close video"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />

          <div className="pointer-events-none absolute inset-x-0 bottom-12 z-20 flex flex-col items-center px-6 text-center">
            <div className="pointer-events-auto flex flex-col items-center max-w-xs">
              <h2 className="text-2xl font-serif font-medium tracking-[0.18em] uppercase text-white drop-shadow-lg">
                {heroPanels[activeMobileVideo].title}
              </h2>
              <p className="mt-2 text-xs font-light text-zinc-200 drop-shadow">
                {heroPanels[activeMobileVideo].description}
              </p>
              <a
                href={heroPanels[activeMobileVideo].buttonHref}
                onClick={closeMobileVideo}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-6 py-2.5 text-xs font-medium tracking-widest uppercase text-white backdrop-blur-md transition-all hover:bg-white hover:text-black shadow-xl"
              >
                <span>{heroPanels[activeMobileVideo].buttonText}</span>
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ================= HERO SECTION ================= */}
      <section
        aria-label="Hero showcase"
        className="group/hero relative flex h-screen h-dvh w-full flex-col overflow-hidden md:flex-row select-none p-3 sm:p-4 md:p-5 gap-0"
      >
        {heroPanels.map((panel, index) => {
          const panelRadiusClass =
            index === 0
              ? "rounded-tl-2xl rounded-bl-2xl md:rounded-tl-3xl md:rounded-bl-3xl"
              : index === 2
              ? "rounded-tr-2xl rounded-br-2xl md:rounded-tr-3xl md:rounded-br-3xl"
              : "";

          return (
            <div
              key={index}
              onClick={(e) => handlePanelClick(index, e)}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className={`group/panel relative h-full w-full flex-1 cursor-pointer overflow-hidden ${panelRadiusClass}`}
            >
              {/* Static Image Base */}
              <Image
                src={panel.image}
                alt={panel.alt}
                fill
                priority={panel.priority}
                sizes="(max-width: 768px) 100vw, 33vw"
                className={`pointer-events-none select-none object-cover object-center ${panelRadiusClass}`}
              />

              {/* Hover Video Layer */}
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={panel.video}
                muted
                loop
                playsInline
                preload="metadata"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 ease-out group-hover/panel:opacity-100 ${panelRadiusClass}`}
              />

              {/* Dynamic black overlay */}
              <div
                className={`pointer-events-none absolute inset-0 bg-black opacity-40 transition-opacity duration-500 ease-out group-hover/hero:opacity-75 group-hover/panel:!opacity-0 ${panelRadiusClass}`}
              />

              {/* Bottom shadow gradient */}
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-black via-black/55 to-transparent z-10 opacity-0 transition-opacity duration-500 ease-out group-hover/panel:opacity-100 ${
                  index === 0
                    ? "rounded-bl-2xl md:rounded-bl-3xl"
                    : index === 2
                    ? "rounded-br-2xl md:rounded-br-3xl"
                    : ""
                }`}
              />

              {/* Content Overlay on hover (Desktop) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 hidden md:flex flex-col items-center px-6 text-center opacity-0 translate-y-6 transition-all duration-500 ease-out group-hover/panel:pointer-events-auto group-hover/panel:opacity-100 group-hover/panel:translate-y-0">
                <h2 className="text-xl lg:text-2xl font-serif font-medium tracking-[0.16em] uppercase text-white drop-shadow-md">
                  {panel.title}
                </h2>
                <p className="mt-2 max-w-xs text-xs lg:text-sm font-light text-zinc-200 line-clamp-2 drop-shadow">
                  {panel.description}
                </p>
                <a
                  href={panel.buttonHref}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-2 text-xs font-medium tracking-widest uppercase text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black shadow-lg"
                >
                  <span>{panel.buttonText}</span>
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          );
        })}   
      </section>

      {/* ================= ABOUT SECTION (BRIGHT & MINIMAL EDITORIAL) ================= */}
      <section
        id="about"
        aria-label="About Nanako Shibasaki"
        style={{ backgroundColor: COLORS.white }}
        className="relative w-full text-zinc-900 px-6 py-24 sm:py-28 md:px-12 md:py-36 lg:px-20 selection:bg-[#BC002D] selection:text-white"
      >
        <div className="mx-auto max-w-6xl">
          {/* Header & Dual Color Accent Line */}
          <div className="border-b border-zinc-200/90 pb-10">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-zinc-950">
              {t.title}
            </h2>

            {/* Saved Color Codes Accent Line: Red JP (#BC002D) + Red ID (#FF0000) */}
            <div className="mt-5 flex items-center gap-1.5">
              <span
                style={{ backgroundColor: COLORS.redJP }}
                className="h-1 w-12 rounded-full"
                title="Red JP (#BC002D)"
              />
              <span
                style={{ backgroundColor: COLORS.redID }}
                className="h-1 w-12 rounded-full"
                title="Red ID (#FF0000)"
              />
            </div>

            <p className="mt-6 max-w-3xl font-serif text-xl sm:text-2xl font-light text-zinc-800 leading-relaxed">
              {t.lead}
            </p>
          </div>

          {/* Editorial Content: Asymmetric Duplicated Photos + Clean Narrative Prose */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Photos Column (Duplicated Minimal Editorial Composition) */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative">
                {/* Main Portrait Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-100 shadow-xl">
                  <Image
                    src="/assets/about me.jpg"
                    alt="Nanako Shibasaki"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Duplicated Secondary Frame (Clean Minimal Crop) */}
                <div className="hidden sm:block absolute -bottom-8 -right-6 w-44 md:w-48 aspect-square overflow-hidden rounded-xl bg-zinc-200 border-4 border-white shadow-2xl">
                  <Image
                    src="/assets/about me.jpg"
                    alt="Nanako Shibasaki Detail"
                    fill
                    sizes="200px"
                    className="object-cover object-top filter grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Story & Prose Column (Pure clean editorial text, no cards, no tags) */}
            <div className="lg:col-span-7 flex flex-col space-y-10 pt-2">
              {/* Who She Is */}
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950">
                  {t.whoTitle}
                </h3>
                <p className="mt-3.5 text-base sm:text-lg font-light text-zinc-600 leading-relaxed">
                  {t.whoText}
                </p>
              </div>

              <hr className="border-zinc-200/80" />

              {/* Why Indonesia */}
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950">
                  {t.whyTitle}
                </h3>
                <p className="mt-3.5 text-base sm:text-lg font-light text-zinc-600 leading-relaxed">
                  {t.whyText}
                </p>
              </div>

              <hr className="border-zinc-200/80" />

              {/* Relatable Details: Foods & Ramadan Vlog */}
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-zinc-950">
                  {t.relatableTitle}
                </h3>
                <p className="mt-3.5 text-base sm:text-lg font-light text-zinc-600 leading-relaxed">
                  {t.relatableText}
                </p>
              </div>

              {/* Pull Quote with Red JP (#BC002D) Border Accent */}
              <blockquote
                style={{ borderColor: COLORS.redJP }}
                className="mt-4 border-l-2 pl-6 py-1"
              >
                <p className="font-serif text-lg sm:text-xl font-light italic text-zinc-800 leading-relaxed">
                  {t.quote}
                </p>
                <footer className="mt-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
                  — Nanako Shibasaki • {t.kanji}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
