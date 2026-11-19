
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* En-tête */}
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-lg font-extrabold text-navy">
              GÉNÉRATION ENTREPRENEURS
            </h1>
            <p className="text-xs font-medium text-ocean">
              FAMILY ACADEMY
            </p>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-navy md:flex">
            <a href="#academies">Nos académies</a>
            <a href="#concept">Notre vision</a>
            <a href="#parents">Espace parents</a>
          </nav>

          <button className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white">
            Se connecter
          </button>
        </div>
      </header>

      {/* Section principale */}
      <section className="bg-navy px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-sky">
              L'académie qui prépare les entrepreneurs de demain
            </span>

            <h2 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl">
              Apprendre aujourd'hui.
              <span className="block text-orange">
                Entreprendre demain.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
              Une aventure éducative et familiale pour développer
              la confiance en soi, l'intelligence financière,
              la créativité et l'esprit entrepreneurial des enfants.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#academies"
                className="rounded-full bg-orange px-7 py-4 font-bold text-navy"
              >
                Découvrir l'académie
              </a>

              <a
                href="#parents"
                className="rounded-full border border-white/40 px-7 py-4 font-semibold text-white"
              >
                Espace parents
              </a>
            </div>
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
