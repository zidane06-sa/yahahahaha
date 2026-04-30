import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);

  // ✅ PROTECT PAGE (harus di dalam component)
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      window.location.href = "/";
    }
  }, []);

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="bg-black text-white">

      {/* NAVBAR + LOGOUT */}
      <div className="flex justify-between items-center p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">MyStore</h1>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
          className="bg-white text-black px-4 py-2"
        >
          Logout
        </button>
      </div>

      {/* HERO */}
      <section className="relative h-[80vh]">
        <img
          src="/hero.jpg"
          className="w-full h-full object-cover opacity-70"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-bold">
            STYLE VIBE <br /> REFLECT
          </h1>

          <p className="mt-4 text-gray-300">
            Discover your perfect style
          </p>

          <button className="mt-6 bg-white text-black px-6 py-2 font-semibold">
            SHOP NOW
          </button>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="p-10">

        <h2 className="text-2xl font-bold mb-2 text-center">
          DESIGNED TO DISRUPT
        </h2>

        <p className="text-center text-gray-400 mb-10">
          Explore our latest collection
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-[#111] p-3 rounded-lg hover:scale-105 transition"
            >
              <img
                src={item.image || "/default.jpg"}
                className="w-full h-60 object-cover"
              />

              <h3 className="mt-3 font-semibold">
                {item.name}
              </h3>

              <p className="text-gray-400">
                Rp {item.price}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* MISSION */}
      <section className="flex flex-col md:flex-row items-center gap-10 p-10">

        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4">
            Our Mission
          </h2>
          <p className="text-gray-400 mb-4">
            Deliver high-quality fashion products that redefine style.
          </p>
          <button className="bg-white text-black px-4 py-2">
            Learn More
          </button>
        </div>

        <img
          src="/mission.jpg"
          className="md:w-1/2 rounded-lg"
        />
      </section>

      {/* VISION */}
      <section className="flex flex-col md:flex-row items-center gap-10 p-10">

        <img
          src="/vision.jpg"
          className="md:w-1/2 rounded-lg"
        />

        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4">
            Our Vision
          </h2>
          <p className="text-gray-400 mb-4">
            To become a leading fashion brand for modern lifestyle.
          </p>
          <button className="bg-white text-black px-4 py-2">
            Learn More
          </button>
        </div>

      </section>

    </div>
  );
}