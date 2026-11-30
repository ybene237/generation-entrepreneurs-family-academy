"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const academies = [
  {
    number: "01",
    symbol: "🪙",
    title: "L'Argent Intelligent",
    description: "Comprendre la valeur de l'argent, apprendre à épargner et faire des choix responsables.",
    image: "/academie-argent-intelligent.png",
    alt: "Une enfant découvre l'épargne et la gestion de l'argent",
    accent: "border-amber-300",
    tag: "Décider avec sagesse",
  },
  {
    number: "02",
    symbol: "💡",
    title: "Les Petits Entrepreneurs",
    description: "Imaginer des idées, résoudre des problèmes et transformer ses envies en projets utiles.",
    image: "/academie-petits-entrepreneurs.png",
    alt: "Un jeune garçon imagine un projet entrepreneurial",
    accent: "border-sky-300",
    tag: "Oser créer",
  },
  {
    number: "03",
    symbol: "🤖",
    title: "Le Numérique et l'IA",
    description: "Explorer les technologies, développer sa culture numérique et comprendre l'intelligence artificielle.",
    image: "/academie-numerique-ia.png",
    alt: "Un enfant découvre le numérique et l'intelligence artificielle",
    accent: "border-purple-300",
    tag: "Explorer demain",
  },
  {
    number: "04",
    symbol: "⭐",
    title: "La Vie Réussie",
    description: "Renforcer la confiance, la discipline, la persévérance et le plaisir de grandir avec les autres.",
    image: "/academie-vie-reussie.png",
    alt: "Une jeune fille symbolise la confiance et le développement personnel",
    accent: "border-green-300",
    tag: "Grandir pleinement",
  },
];

const values = [
  {
    icon: "✳",
    title: "Découvrir ses talents",
    description: "Mieux se connaître, identifier ses forces et développer sa confiance.",
    color: "bg-[#E5F6EF]",
  },
  {
    icon: "✦",
    title: "Oser imaginer",
    description: "Nourrir sa curiosité et transformer ses idées en possibilités.",
    color: "bg-[#FFF1D8]",
  },
  {
    icon: "↗",
    title: "Apprendre en faisant",
    description: "Expérimenter, pratiquer et apprendre aussi de ses erreurs.",
    color: "bg-[#E4F3FB]",
  },
  {
    icon: "∞",
    title: "Grandir ensemble",
    description: "Cultiver l'entraide, le respect et la coopération en famille.",
    color: "bg-[#F2EAFE]",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const reveal = reduceMotion ? { initial: false, whileInView: {}, viewport: { once: true } } : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } };
  return (
    <main className="min-h-screen overflow-hidden bg-[#FBFAF7] text-navy">
      {!reduceMotion && <motion.div aria-hidden="true" className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-orange" style={{ scaleX: smoothProgress }} />}
      {/* Navigation */}
      <header className="relative z-20 border-b border-white/10 bg-[#17345B] text-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
          <Link href="/" aria-label="Accueil Family Academy" className="min-w-0 shrink">
            <Image
              src="/logo-family-academy.png"
              alt="Génération Entrepreneurs – Family Academy"
              width={420}
              height={120}
              priority
              sizes="(max-width: 640px) 112px, 205px"
              className="h-auto w-[112px] object-contain min-[380px]:w-[135px] sm:w-[205px]"
            />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/85 lg:flex">
            <a className="transition hover:text-orange" href="#academies">Nos académies</a>
            <a className="transition hover:text-orange" href="#concept">Notre vision</a>
            <a className="transition hover:text-orange" href="#parents">Espace parents</a>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <a href="#parents" className="inline-flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-orange px-3 py-2 text-[11px] font-extrabold text-navy shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-amber-300 min-[380px]:px-4 min-[380px]:text-xs sm:px-5 sm:text-sm">
              Espace parents <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange lg:hidden"
            >
              <span className="text-xl leading-none" aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Navigation mobile" className="border-t border-white/15 bg-[#17345B] px-4 py-3 shadow-xl lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <a onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10" href="#academies">Nos académies</a>
              <a onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10" href="#concept">Notre vision</a>
              <a onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10" href="#parents">Espace parents</a>
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="hero-motion relative isolate overflow-hidden bg-[#17345B] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/5 sm:h-[28rem] sm:w-[28rem] sm:border-[64px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#02769D]/30 blur-2xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
          <motion.div className="hero-copy relative z-10" initial={reduceMotion ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75, staggerChildren: 0.1 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-sky sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-orange" />
              L&apos;aventure commence ici
            </div>
            <h1 className="mt-7 max-w-2xl text-[2.65rem] font-black leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem]">
              Apprendre aujourd&apos;hui.
              <span className="mt-2 block text-orange">Entreprendre demain.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              Une aventure éducative et familiale pour aider chaque enfant à révéler ses talents,
              développer sa confiance et construire ses propres idées.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <a href="#academies" className="inline-flex items-center justify-center gap-3 rounded-full bg-orange px-7 py-4 text-sm font-extrabold text-navy shadow-xl shadow-black/15 transition hover:-translate-y-1 hover:bg-amber-300">
                Explorer les académies <span aria-hidden="true">↗</span>
              </a>
              <a href="#concept" className="inline-flex items-center justify-center rounded-full border border-white/35 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                Découvrir notre vision
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs font-semibold text-blue-100 sm:text-sm">
              <span><strong className="mr-2 text-orange">✳</strong>Apprendre en s&apos;amusant</span>
              <span><strong className="mr-2 text-orange">✳</strong>Grandir à son rythme</span>
            </div>
          </motion.div>
          <motion.div className="hero-art relative mx-auto w-full max-w-2xl lg:ml-auto" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}>
            {!reduceMotion && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
                <motion.div className="hero-orbit-chip absolute -left-2 top-[12%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white text-3xl shadow-xl sm:-left-5 sm:h-[4.5rem] sm:w-[4.5rem]" animate={{ y: [0, -13, 0], rotate: [-7, 4, -7] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}>🪙</motion.div>
                <motion.div className="hero-orbit-chip absolute right-[5%] -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/50 bg-[#FFF1D8] text-3xl shadow-xl sm:right-[8%] sm:h-[4.5rem] sm:w-[4.5rem]" animate={{ y: [0, 12, 0], rotate: [6, -5, 6] }} transition={{ duration: 6.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>💡</motion.div>
                <motion.div className="hero-orbit-chip absolute -right-1 bottom-[17%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/50 bg-[#E5F6EF] text-3xl shadow-xl sm:-right-4 sm:h-[4.5rem] sm:w-[4.5rem]" animate={{ y: [0, -10, 0], rotate: [-5, 7, -5] }} transition={{ duration: 5.7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>🌱</motion.div>
              </div>
            )}
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-[2.5rem] border-r-4 border-t-4 border-orange sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/30 sm:rounded-[2.5rem] sm:p-3">
              <Image
                src="/illustration-hero-family-academy.png"
                alt="Des enfants africains découvrent ensemble l'apprentissage et la créativité"
                width={1062}
                height={730}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full rounded-[1.5rem] object-contain sm:rounded-[2rem]"
              />
            </div>
            <div className="absolute -bottom-5 left-3 rounded-2xl bg-orange px-5 py-3 text-navy shadow-xl sm:-left-5 sm:px-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em]">Notre promesse</p>
              <p className="mt-1 text-sm font-black sm:text-base">Le potentiel de chaque enfant.</p>
            </div>
          </motion.div>
        </div>
        <div className="relative h-3 bg-orange" />
      </section>

      {/* Académies */}
      <section id="academies" className="academies-motion relative bg-[#FBFAF7] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ocean">Quatre univers, un même élan</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Les terrains de jeu de <span className="text-ocean">leur avenir.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-gray-600 sm:text-base">
              Des parcours ludiques et pratiques pour développer, dès aujourd&apos;hui,
              les compétences qui aideront les enfants demain.
            </p>
          </motion.div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {academies.map((academy) => (
              <motion.article key={academy.number} {...reveal} whileHover={reduceMotion ? undefined : { y: -9, rotate: academy.number === "02" ? 0.5 : -0.5, scale: 1.015 }} whileTap={reduceMotion ? undefined : { scale: 0.99 }} className={`academy-card group min-w-0 overflow-hidden rounded-[1.7rem] border-t-[5px] ${academy.accent} bg-white shadow-[0_10px_35px_rgba(23,52,91,0.07)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(23,52,91,0.13)]`}>
                <div className="relative overflow-hidden bg-[#F1F4F7]">
                  <motion.div
                    className="w-full"
                    animate={reduceMotion ? undefined : { scale: [1, 1.025, 1], y: [0, -2, 0] }}
                    transition={{ duration: 8 + Number(academy.number), repeat: Infinity, ease: "easeInOut", delay: Number(academy.number) * 0.35 }}
                  >
                    <Image
                      src={academy.image}
                      alt={academy.alt}
                      width={400}
                      height={270}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </motion.div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-navy shadow-sm">{academy.number}</span>
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-white/95 text-2xl shadow-lg"
                      animate={{ y: [0, -7, 0], rotate: [-5, 5, -5] }}
                      transition={{ duration: 4.5 + Number(academy.number) * 0.4, repeat: Infinity, ease: "easeInOut", delay: Number(academy.number) * 0.25 }}
                    >
                      {academy.symbol}
                    </motion.span>
                  )}
                </div>
                <div className="flex h-full min-h-[230px] flex-col p-5 sm:p-6">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ocean">{academy.tag}</p>
                  <h3 className="mt-3 text-xl font-black leading-tight text-navy">{academy.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">{academy.description}</p>
                  <a href="#concept" className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-navy transition group-hover:gap-3 group-hover:text-ocean">
                    Explorer <span aria-hidden="true">→</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Notre vision */}
      <section id="concept" className="vision-motion relative overflow-hidden bg-[#EAF1F4] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div aria-hidden="true" className="absolute -left-24 top-20 h-64 w-64 rounded-full border-[36px] border-white/70" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div {...reveal} className="grid items-end gap-6 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ocean">Ce qui nous anime</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Chaque enfant a un potentiel <span className="text-ocean">à révéler.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
              Nous croyons que chaque enfant peut apprendre, créer, entreprendre et construire progressivement son avenir.
              Notre rôle est de lui donner des outils, des repères et la confiance pour essayer.
            </p>
          </motion.div>

          <div className="mt-10 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.article key={value.title} {...reveal} whileHover={reduceMotion ? undefined : { y: -7, scale: 1.02 }} className="vision-card min-w-0 rounded-[1.5rem] border border-white bg-white/90 p-6 shadow-sm">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl font-black text-navy ${value.color}`} aria-hidden="true">{value.icon}</div>
                <p className="mt-6 text-[10px] font-black uppercase tracking-[0.18em] text-ocean">Engagement 0{index + 1}</p>
                <h3 className="mt-2 text-lg font-black text-navy">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{value.description}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-[1.8rem] bg-[#17345B] p-6 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-11">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange">Une conviction forte</p>
              <h3 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">L&apos;avenir se construit un petit pas après l&apos;autre.</h3>
              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                Aux enfants : osez découvrir, questionner et essayer. Aux parents : encouragez les efforts et célébrez chaque progrès.
              </p>
            </div>
            <a href="#parents" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-orange px-6 py-4 text-sm font-extrabold text-navy transition hover:bg-amber-300">
              Avancer en famille <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Espace parents */}
      <section id="parents" className="parents-motion relative overflow-hidden bg-[#FBFAF7] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ocean">La famille dans l&apos;aventure</p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Grandir et apprendre <span className="text-ocean">ensemble.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Family Academy accompagne les parents dans le développement des talents,
              des connaissances et de l&apos;autonomie de leurs enfants.
            </p>
          </motion.div>

          <div className="grid min-w-0 grid-cols-1 items-center gap-9 lg:grid-cols-2 lg:gap-14">
            <div className="parent-art relative mx-auto w-full min-w-0 max-w-2xl">
              <div className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-[2rem] border-l-4 border-t-4 border-orange sm:-left-4 sm:-top-4 sm:h-28 sm:w-28" />
              <div className="relative overflow-hidden rounded-[1.8rem] border-[7px] border-white bg-white shadow-[0_20px_55px_rgba(23,52,91,0.14)] sm:rounded-[2.2rem] sm:border-[10px]">
                <Image
                  src="/illustration-espace-parents.png"
                  alt="Une famille africaine partage un moment d'apprentissage autour d'un livre et d'une tablette"
                  width={1536}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="relative mx-4 -mt-5 rounded-2xl bg-orange px-5 py-4 text-navy shadow-lg sm:mx-8">
                <p className="text-[10px] font-black uppercase tracking-[0.16em]">Ensemble, chaque jour</p>
                <p className="mt-1 text-sm font-black sm:text-base">Une aventure éducative à vivre en famille.</p>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ocean">Un espace pensé pour vous</p>
              <h3 className="mt-3 max-w-xl text-2xl font-black leading-tight text-navy sm:text-3xl">
                Chaque enfant avance à son rythme. Vous avancez avec lui.
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Un environnement pour suivre les apprentissages, encourager les initiatives et valoriser les progrès au quotidien.
              </p>

              <div className="mt-7 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <article className="min-w-0 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
                  <span className="text-2xl" aria-hidden="true">🏡</span>
                  <h4 className="mt-3 font-black text-navy">Espace familial</h4>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Organiser et accompagner les apprentissages de la famille.</p>
                </article>
                <article className="min-w-0 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                  <span className="text-2xl" aria-hidden="true">👨‍👩‍👧‍👦</span>
                  <h4 className="mt-3 font-black text-navy">Profils des enfants</h4>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Un parcours adapté à l&apos;âge et au rythme de chaque enfant.</p>
                </article>
                <article className="min-w-0 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                  <span className="text-2xl" aria-hidden="true">📈</span>
                  <h4 className="mt-3 font-black text-navy">Suivi des progrès</h4>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Visualiser les activités et les progrès accomplis.</p>
                </article>
                <article className="min-w-0 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                  <span className="text-2xl" aria-hidden="true">🤝</span>
                  <h4 className="mt-3 font-black text-navy">Accompagnement parental</h4>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Des ressources pour encourager les enfants tout au long du parcours.</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="bg-[#102845] px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Image
              src="/logo-family-academy.png"
              alt="Génération Entrepreneurs – Family Academy"
              width={350}
              height={100}
              className="h-auto w-[190px] object-contain"
            />
            <p className="mt-3 text-sm text-blue-100">Apprendre aujourd&apos;hui. Entreprendre demain.</p>
          </div>
          <div className="text-sm text-blue-100 sm:text-right">
            <p className="font-bold text-white">Grandir. Créer. Entreprendre.</p>
            <p className="mt-2">© Family Academy</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
