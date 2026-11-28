
const products = [
  {
    id: 1,
    name: "Casque Bluetooth",
    price: 12500,
    image: "🎧",
  },
  {
    id: 2,
    name: "Parfum Élégance",
    price: 8000,
    image: "🧴",
  },
  {
    id: 3,
    name: "Power Bank 20000 mAh",
    price: 10000,
    image: "🔋",
  },
  {
    id: 4,
    name: "Enceinte Bluetooth",
    price: 15000,
    image: "🔊",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="max-w-creen mx-auto px-6 py-16 bg-blue-500">

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Nos produits populaires
        </h2>

        <p className="text-red-900 mt-3">
          Découvrez notre sélection de produits.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-lg transition"
          >

            <div className="bg-blue-50 h-40 rounded-lg flex items-center justify-center text-6xl">
              {product.image}
            </div>

            <h3 className="font-semibold text-gray-800 mt-4">
              {product.name}
            </h3>

            <p className="text-blue-700 font-bold mt-2">
              {product.price.toLocaleString("fr-FR")} FCFA
            </p>

            <button className="w-full bg-blue-700 text-white py-2 rounded-lg mt-4 hover:bg-blue-800 transition">
              Ajouter au panier
            </button>

          </div>
        ))}

      </div>
    </section>
  );
}
