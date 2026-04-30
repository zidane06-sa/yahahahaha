import { useState, useEffect } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const slides = [
    {
      image: "/auth-bg1.jpg",
      text: "Discover Your Favorite Products\nAll in One Place",
    },
    {
      image: "/auth-bg2.jpg",
      text: "Shop Smart, Shop Fast\nBest Deals Everyday",
    },
    {
      image: "/auth-bg3.jpg",
      text: "Quality Products\nTrusted by Customers",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleLogin = async () => {
  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Login berhasil!");

      // bisa simpan token kalau ada
      localStorage.setItem("user", JSON.stringify(data));

      // redirect ke products
      window.location.href = "/products";
    } else {
      alert(data.message || "Login gagal");
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
};
  return (
    <div className="h-screen w-full flex bg-[#1e1b2e]">

      {/* LEFT (SLIDER) */}
      <div className="hidden md:flex w-1/2 relative">

        <img
          src={slides[current].image}
          className="w-full h-full object-cover transition-all duration-700"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        {/* logo */}
        <h1 className="absolute top-6 left-8 text-white text-xl font-bold">
          NMU
        </h1>

        {/* back */}
        <button className="absolute top-6 right-8 text-sm bg-white/20 px-4 py-1 rounded-full text-white">
          Back to website →
        </button>

        {/* TEXT */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center text-white">
          <h2 className="text-2xl font-semibold whitespace-pre-line">
            {slides[current].text}
          </h2>

          {/* DOTS */}
          <div className="flex justify-center gap-2 mt-4">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-12 text-white bg-[#2a263d]">

        <div className="w-full max-w-md">

          <h1 className="text-3xl font-semibold mb-2">
            Welcome Back to Our Store
          </h1>

          <p className="text-gray-400 mb-6 text-sm">
            Don’t have an account?{" "}
            <a href="/register" className="text-purple-400">
              Sign up
            </a>
          </p>

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 px-4 py-3 rounded-lg bg-[#3a3552] focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mb-6 px-4 py-3 rounded-lg bg-[#3a3552] focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
  onClick={handleLogin}
  className="w-full bg-purple-500 py-3 rounded-lg"
>
  Sign In
</button>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-600"></div>
            <span className="px-3 text-sm text-gray-400">
              Or login with
            </span>
            <div className="flex-1 h-px bg-gray-600"></div>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-4">
            <button className="flex items-center justify-center gap-2 flex-1 border border-gray-500 py-2 rounded-lg hover:bg-white/10 transition">
              <img src="/google.png" className="w-5 h-5" />
              Google
            </button>

            <button className="flex items-center justify-center gap-2 flex-1 border border-gray-500 py-2 rounded-lg hover:bg-white/10 transition">
              <img src="/apple.png" className="w-5 h-5 invert" />
              Apple
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}