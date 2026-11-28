
export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700">
          Mindset<span className="text-blue-950">235</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <a href="/" className="text-blue-700 font-semibold">
            Accueil
          </a>

          <a href="/boutique" className="text-gray-600 hover:text-blue-700">
            Boutique
          </a>

          <a href="/categories" className="text-gray-600 hover:text-blue-700">
            Catégories
          </a>

          <a href="/contact" className="text-gray-600 hover:text-blue-700">
            Contact
          </a>
        </nav>

        {/* Panier */}
        <a href="/panier" className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
          Panier (0)
        </a>

      </div>
    </header>
  );
}
