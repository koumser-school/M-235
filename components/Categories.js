
const categories = [
  { name: "Électronique", icon: "📱" },
  { name: "Mode et vêtements", icon: "👕" },
  { name: "Parfums et beauté", icon: "🌸" },
  { name: "Maison et accessoires", icon: "🏠" },
];

export default function Categories() {
  return (
    <section className="max-w-creen mx-auto px-6 py-16 bg-blue-500">

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Nos catégories
        </h2>

        <p className="text-white-600 mt-3">
          Découvrez nos différentes catégories de produits.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div
            key={category.name}
            className="bg-white border rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">
              {category.icon}
            </div>

            <h3 className="font-semibold text-gray-800">
              {category.name}
            </h3>
          </div>
        ))}
      </div>

    </section>
  );
}
