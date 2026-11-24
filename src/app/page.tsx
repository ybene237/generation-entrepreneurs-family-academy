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
      <section id="academies" className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          {/* Titre de la section */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-block rounded-full bg-orange/15 px-5 py-2 text-sm font-bold uppercase tracking-wider text-navy">
              Nos 4 académies
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-navy md:text-4xl lg:text-5xl">
              Quatre académies pour grandir et réussir
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
              Des parcours ludiques et pratiques pour développer
              dès aujourd'hui les compétences de demain.
            </p>
          </div>

          {/* Les quatre académies */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {/* Académie 1 : Argent intelligent */}
            <article className="group overflow-hidden rounded-3xl border border-amber-200 bg-amber-50 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="overflow-hidden">
                <Image
                  src="/academie-argent-intelligent.png"
                  alt="Une enfant découvre l'épargne et la gestion de l'argent"
                  width={395}
                  height={265}
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-h-[270px] flex-col p-6">
                <div className="mb-3 text-3xl">💰</div>
                <h3 className="text-xl font-extrabold leading-snug text-navy">
                  Académie de l'Argent Intelligent
                </h3>

                <p className="mt-4 flex-1 leading-7 text-gray-600">
                  Épargne, budget, valeur de l'argent et bonnes décisions financières.
                </p>

                <a
                  href="#concept"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-bold text-navy transition hover:bg-amber-500"
                >
                  Découvrir <span>→</span>
                </a>
              </div>
            </article>

            {/* Académie 2 : Petits entrepreneurs */}
            <article className="group overflow-hidden rounded-3xl border border-sky-200 bg-sky-50 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="overflow-hidden">
                <Image
                  src="/academie-petits-entrepreneurs.png"
                  alt="Un jeune garçon imagine un projet entrepreneurial"
                  width={377}
                  height={265}
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-h-[270px] flex-col p-6">
                <div className="mb-3 text-3xl">🚀</div>
                <h3 className="text-xl font-extrabold leading-snug text-navy">
                  Académie des Petits Entrepreneurs
                </h3>

                <p className="mt-4 flex-1 leading-7 text-gray-600">
                  Créativité, idées, projets et développement de l'esprit d'initiative.
                </p>

                <a
                  href="#concept"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-3 font-bold text-white transition hover:bg-sky-600"
                >
                  Découvrir <span>→</span>
                </a>
              </div>
            </article>

            {/* Académie 3 : Numérique et IA */}
            <article className="group overflow-hidden rounded-3xl border border-purple-200 bg-purple-50 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="overflow-hidden">
                <Image
                  src="/academie-numerique-ia.png"
                  alt="Un enfant découvre le numérique et l'intelligence artificielle"
                  width={378}
                  height={265}
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-h-[270px] flex-col p-6">
                <div className="mb-3 text-3xl">💻</div>
                <h3 className="text-xl font-extrabold leading-snug text-navy">
                  Académie du Numérique et de l'IA
                </h3>

                <p className="mt-4 flex-1 leading-7 text-gray-600">
                  Technologie, culture numérique et découverte de l'intelligence artificielle.
                </p>

                <a
                  href="#concept"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-3 font-bold text-white transition hover:bg-purple-700"
                >
                  Découvrir <span>→</span>
                </a>
              </div>
            </article>

            {/* Académie 4 : Vie réussie */}
            <article className="group overflow-hidden rounded-3xl border border-green-200 bg-green-50 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="overflow-hidden">
                <Image
                  src="/academie-vie-reussie.png"
                  alt="Une jeune fille symbolise la confiance et le développement personnel"
                  width={392}
                  height={265}
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-h-[270px] flex-col p-6">
                <div className="mb-3 text-3xl">🌱</div>
                <h3 className="text-xl font-extrabold leading-snug text-navy">
                  Académie de la Vie Réussie
                </h3>

                <p className="mt-4 flex-1 leading-7 text-gray-600">
                  Confiance en soi, discipline, persévérance et coopération.
                </p>

                <a
                  href="#concept"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700"
                >
                  Découvrir <span>→</span>
                </a>
              </div>
            </article>

          </div>
        </div>
</section>


      {/* Présentation du concept */}
      
      {/* Notre vision */}
      <section id="concept" className="bg-gray-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          {/* Introduction */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-orange/15 px-5 py-2 text-sm font-bold uppercase tracking-wider text-navy">
              Notre vision
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-navy md:text-5xl">
              Chaque enfant a un potentiel à révéler.
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
              Nous croyons que chaque enfant peut apprendre, créer,
              entreprendre et construire progressivement son avenir.
              Notre mission est de lui donner les connaissances,
              les outils et la confiance nécessaires pour y parvenir.
            </p>
          </div>

          {/* Les quatre engagements */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <article className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm">
              <div className="text-4xl">🌱</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Découvrir ses talents
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Apprendre à se connaître, identifier ses capacités
                et développer progressivement sa confiance en soi.
              </p>
            </article>

            <article className="rounded-3xl border border-amber-100 bg-white p-7 shadow-sm">
              <div className="text-4xl">💡</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Oser imaginer
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Cultiver la curiosité, développer sa créativité
                et apprendre à transformer ses idées en solutions.
              </p>
            </article>

            <article className="rounded-3xl border border-sky-100 bg-white p-7 shadow-sm">
              <div className="text-4xl">🛠️</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Apprendre en faisant
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Expérimenter, pratiquer, relever des défis
                et comprendre que l'erreur fait partie de l'apprentissage.
              </p>
            </article>

            <article className="rounded-3xl border border-purple-100 bg-white p-7 shadow-sm">
              <div className="text-4xl">🤝</div>
              <h3 className="mt-5 text-xl font-bold text-navy">
                Grandir ensemble
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Développer l'entraide, le respect, la coopération
                et le plaisir d'apprendre avec sa famille.
              </p>
            </article>

          </div>

          {/* Message aux parents et aux enfants */}
          <div className="mt-14 rounded-3xl bg-navy px-7 py-10 text-center text-white md:px-16 md:py-14">
            <h3 className="text-2xl font-extrabold md:text-3xl">
              Un enfant accompagné aujourd'hui,
              un adulte mieux préparé demain.
            </h3>

            <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-200">
              Aux enfants : osez découvrir, poser des questions,
              essayer et croire en vos capacités.
              Aux parents : accompagnez cette aventure,
              encouragez les efforts et célébrez chaque progrès.
            </p>

            <p className="mt-7 font-bold text-orange">
              Apprendre aujourd'hui. Entreprendre demain.
            </p>
          </div>

        </div>
      </section>


      {/* Espace parents */}
      <section id="parents" className="overflow-hidden bg-[#F7F9FC] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl min-w-0">
          {/* En-tête de section */}
          <div className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-14">
            <span className="inline-flex items-center rounded-full border border-orange/25 bg-orange/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-navy sm:text-sm">
              Espace parents
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl break-words text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Grandir et apprendre ensemble, en famille.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Family Academy accompagne les parents dans le développement des talents,
              des connaissances et de l'autonomie de leurs enfants.
            </p>
          </div>

          {/* Présentation de l'espace familial */}
          <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:gap-12 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="relative mx-auto w-full min-w-0 max-w-2xl">
              <div className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-[2rem] border-l-4 border-t-4 border-orange/70 sm:-left-4 sm:-top-4 sm:h-24 sm:w-24" />
              <div className="relative overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_50px_rgba(23,52,91,0.12)] sm:rounded-3xl sm:p-3">
                <Image
                  src="/illustration-espace-parents.png"
                  alt="Une famille africaine partage un moment d'apprentissage autour d'un livre et d'une tablette"
                  width={1536}
                  height={1024}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 560px"
                  className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl"
                />
              </div>
              <div className="relative mx-3 -mt-5 rounded-xl border border-white bg-white px-4 py-3 shadow-lg sm:mx-6 sm:px-5 sm:py-4">
                <p className="text-sm font-bold text-navy sm:text-base">
                  Une aventure éducative à vivre ensemble
                </p>
                <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                  Chaque enfant avance à son rythme, avec le soutien de sa famille.
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <div className="mb-6 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ocean sm:text-sm">
                  La famille au cœur du parcours
                </p>
                <h3 className="mt-3 break-words text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                  Un espace conçu pour accompagner chaque enfant.
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                  Un environnement pensé pour aider les parents à suivre les apprentissages,
                  encourager les initiatives et valoriser les progrès au quotidien.
                </p>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <article className="min-w-0 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_6px_22px_rgba(23,52,91,0.05)] transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-2xl" aria-hidden="true">🏡</div>
                  <h4 className="mt-4 text-base font-bold text-navy">Espace familial</h4>
                  <p className="mt-2 break-words text-sm leading-6 text-gray-600">
                    Un espace commun pour organiser et accompagner les apprentissages de la famille.
                  </p>
                </article>

                <article className="min-w-0 rounded-2xl border border-purple-100 bg-white p-5 shadow-[0_6px_22px_rgba(23,52,91,0.05)] transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-2xl" aria-hidden="true">👨‍👩‍👧‍👦</div>
                  <h4 className="mt-4 text-base font-bold text-navy">Profils des enfants</h4>
                  <p className="mt-2 break-words text-sm leading-6 text-gray-600">
                    Un profil individuel adapté à chaque enfant, à son âge et à son parcours.
                  </p>
                </article>

                <article className="min-w-0 rounded-2xl border border-green-100 bg-white p-5 shadow-[0_6px_22px_rgba(23,52,91,0.05)] transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-2xl" aria-hidden="true">📈</div>
                  <h4 className="mt-4 text-base font-bold text-navy">Suivi des progrès</h4>
                  <p className="mt-2 break-words text-sm leading-6 text-gray-600">
                    Visualiser les apprentissages, les activités réalisées et les progrès accomplis.
                  </p>
                </article>

                <article className="min-w-0 rounded-2xl border border-amber-100 bg-white p-5 shadow-[0_6px_22px_rgba(23,52,91,0.05)] transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-2xl" aria-hidden="true">🤝</div>
                  <h4 className="mt-4 text-base font-bold text-navy">Accompagnement parental</h4>
                  <p className="mt-2 break-words text-sm leading-6 text-gray-600">
                    Des ressources et des conseils pour encourager les enfants tout au long de leur parcours.
                  </p>
                </article>
              </div>
            </div>
          </div>

          {/* Signature de la section */}
          <div className="mt-12 overflow-hidden rounded-2xl bg-navy px-5 py-8 text-center text-white sm:mt-16 sm:rounded-3xl sm:px-10 sm:py-11">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky sm:text-sm">
              Grandir, apprendre, s'épanouir
            </p>
            <h3 className="mx-auto mt-3 max-w-3xl break-words text-xl font-extrabold leading-snug sm:text-2xl lg:text-3xl">
              Chaque progrès mérite d'être célébré.
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base sm:leading-8">
              Parce que l'éducation est une aventure collective, Family Academy place la famille au cœur de l'apprentissage.
            </p>
            <p className="mt-5 font-bold text-orange">
              Apprendre aujourd'hui. Entreprendre demain.
            </p>
          </div>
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
