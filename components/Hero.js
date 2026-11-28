export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">

      {/* Vidéo en arrière-plan */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="/videos/presentation.mp4"
          type="video/mp4"
        />
      </video>

      {/* Voile sombre */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">

        <div className="max-w-2xl">

          <span className="text-blue-200 font-semibold">
            Bienvenue chez Mindset235
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 leading-tight">
            Découvrez une nouvelle façon de faire vos achats.
          </h1>

          <p className="text-gray-200 text-lg mt-6 leading-relaxed">
            Retrouvez une sélection de produits de qualité
            au Cameroun et au Tchad. Découvrez nos offres
            et commandez facilement.
          </p>

          {/* Boutons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="/boutique"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Découvrir nos produits
            </a>

            <a
              href="/contact"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
            >
              Nous contacter
            </a>

          </div>
        </div>
      </div>

    </section>
  );
}