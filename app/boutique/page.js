"use client"
import {useState} from "react";
export default function BoutiquePage (){
  const products = [
    {
      id: 1,
      name: "Casque Bluetooth",
      price: 12500,
      category: "Électronique",
      image: "🎧",
    },
    {
      id: 2,
      name: "Parfum Élégance",
      price: 8000,
      category: "Parfums et beauté",
      image: "🧴",
    },
    {
      id: 3,
      name: "Power Bank",
      price: 10000,
      category: "Électronique",
      image: "🔋",
    },
    {
      id: 4,
      name: "T-shirt tendance",
      price: 6500,
      category: "Mode",
      image: "👕",
    },
  ];
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = products.filter((product) =>product.name.toLowerCase().includes(searchTerm.toLowerCase()));
return(
        <main className="min-h-screen bg-gray-50">
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-gray-900">
                Notre boutique</h1>
                <p className="text-gray-600 mt-3">Decouvrez tous les produits de Mindset235</p>
                <div className="mt-8 max-w-xl text-blue-500">
                    <input type="text"
                     placeholder="Rechercher produit... "
                     className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                     value={searchTerm}
                    onChange={(e)=>setSearchTerm(e.target.value)}/>
                </div>
                <div className="flex flex-wrap gap-3 mt-8">
                    <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">Tous</button>
                    <button className="bg-white border text-gray-700 px-5 py-2 rounded-lg hover:bg-blue-50">Electronique</button>
                    <button className="bg-white border text-gray-700 px-5 py-2 rounded-lg hover:bg-blue-50">Mode</button>
                    <button className="bg-white border text-gray-700 px-5 py-2 rounded-lg hover:bg-blue-50" >Parfums et beaute</button>
                    <button className="bg-white border text-gray-700 px-5 py-2 rounded-lg hover:bg-blue-50">Maison et accessoires</button>
                </div>
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Tous nos produits</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {
                        products.map((product)=>(
                         <div key={product.id}
                           className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-lg transition">
                           <div className="h-40 bg-blue-50 rounded-lg flex items-center justify-center text-5xl">{product.image}</div>
                           <h3 className="font-semibold text-gray-800 mt-4">{product.name}</h3>
                           <p className="font-semibold text-gray-800 mt-4">{product.price.toLocaleString("fr-FR")} FCFA</p>
                           <button className="w-full bg-blue-700 text-white py-2 rounded-lg mt-4 hover:bg-blue-800 transition">Voir le produit</button>
                         </div>
                        ))
                      }
                    </div>
                </div>
            </section>
        </main>
    );
}