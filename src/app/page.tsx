import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* En-tête */}
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="/" className="block shrink-0">
            <img
              src="/logo-family-academy.png"
              alt="Génération Entrepreneurs – Family Academy"
              className="h-auto w-[220px] object-contain sm:w-[280px] lg:w-[340px]"
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-navy md:flex">
            <a href="#academies">Nos académies</a>
            <a href="#concept">Notre vision</a>
            <a href="#parents">Espace parents</a>
          </nav>

          <button className="shrink-0 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white">
            Se connecter
          </button>
        </div>
      </header>

      
      {/* Section principale - HERO */}
      <section className="relative overflow-hidden bg-navy px-6 py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          {/* Texte de présentation */}
          <div className="relative z-10">
            <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-sky">
              L'académie qui prépare les entrepreneurs de demain
            </span>

            <h2 className="mt-8 text-4xl font-extrabold leading-tight md:text-5xl xl:text-6xl">
              Apprendre aujourd'hui.
              <span className="mt-2 block text-orange">
                Entreprendre demain.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 md:text-lg">
              Une aventure éducative et familiale pour développer
              la confiance en soi, l'intelligence financière,
              la créativité et l'esprit entrepreneurial des enfants.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#academies"
                className="rounded-full bg-orange px-7 py-4 font-bold text-navy transition hover:bg-amber-400"
              >
                Découvrir l'académie
              </a>

              <a
                href="#parents"
                className="rounded-full border border-white/50 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Espace parents
              </a>
            </div>
          </div>

          {/* Illustration des enfants */}
          <div className="relative mx-auto w-full max-w-2xl">
            <Image
              src="/illustration-hero-family-academy.png"
              alt="Trois enfants africains découvrant l'apprentissage, le numérique et l'entrepreneuriat"
              width={1062}
              height={730}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

        </div>
      </section>


      {/* Présentation des académies */}
      <section id="academies" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-ocean">
              Notre programme éducatif
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-navy md:text-4xl">
              Quatre académies pour grandir et réussir
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Des apprentissages pratiques, adaptés à chaque âge,
              pour découvrir ses talents et construire son avenir.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-2xl border border-orange-100 bg-orange-50 p-7">
              <div className="text-4xl">💰</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Argent intelligent
              </h3>
              <p className="mt-3 leading-6 text-gray-600">
                Comprendre l'argent, apprendre à épargner et
                prendre de bonnes décisions financières.
              </p>
            </article>

            <article className="rounded-2xl border border-sky-100 bg-sky-50 p-7">
              <div className="text-4xl">🚀</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Petits entrepreneurs
              </h3>
              <p className="mt-3 leading-6 text-gray-600">
                Développer sa créativité, imaginer des solutions
                et transformer ses idées en projets.
              </p>
            </article>

            <article className="rounded-2xl border border-purple-100 bg-purple-50 p-7">
              <div className="text-4xl">💻</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Numérique et IA
              </h3>
              <p className="mt-3 leading-6 text-gray-600">
                Découvrir les outils numériques et apprendre
                à utiliser intelligemment l'intelligence artificielle.
              </p>
            </article>

            <article className="rounded-2xl border border-pink-100 bg-pink-50 p-7">
              <div className="text-4xl">🌟</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Vie réussie
              </h3>
              <p className="mt-3 leading-6 text-gray-600">
                Renforcer la confiance en soi, la discipline,
                la persévérance et l'esprit de coopération.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Présentation du concept */}
      <section id="concept" className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-navy">
            Apprendre autrement, en famille
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Family Academy accompagne les enfants dans leur
            développement grâce à des activités pratiques,
            des défis, des jeux et des projets inspirés de
            leur environnement quotidien.
          </p>
        </div>
      </section>

      {/* Espace parents */}
      <section id="parents" className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-navy px-8 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold">
            L'avenir se construit en famille.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-200">
            Accompagnez vos enfants, suivez leurs progrès
            et participez à leurs découvertes.
          </p>

          <button className="mt-8 rounded-full bg-orange px-8 py-4 font-bold text-navy">
            Découvrir Family Academy
          </button>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="border-t border-gray-100 px-6 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold text-navy">
            GÉNÉRATION ENTREPRENEURS – FAMILY ACADEMY
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Apprendre aujourd'hui. Entreprendre demain.
          </p>
        </div>
      </footer>
    </main>
  );
}
