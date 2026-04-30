import { useState, useEffect } from "react";

export default function Register() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // SLIDER DATA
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

  // HANDLE REGISTER
  const handleRegister = async () => {
    try {
      const name = first + " " + last;

      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          username,
          email,
          phone,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Register berhasil!");
        window.location.href = "/";
      } else {
        alert(data.message || "Register gagal");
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

        {/* TEXT */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center text-white">
          <h2 className="text-2xl font-semibold whitespace-pre-line">
            {slides[current].text}
          </h2>

          <div className="flex justify-center gap-2 mt-4">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full ${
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
            Create Account
          </h1>

          <p className="text-gray-400 mb-6 text-sm">
            Join us and start exploring our products.{" "}
            <a href="/" className="text-purple-400">
              Login
            </a>
          </p>

          {/* NAME */}
          <div className="flex gap-3 mb-4">
            <input
              placeholder="First Name"
              className="w-1/2 px-4 py-3 rounded-lg bg-[#3a3552]"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
            />
            <input
              placeholder="Last Name"
              className="w-1/2 px-4 py-3 rounded-lg bg-[#3a3552]"
              value={last}
              onChange={(e) => setLast(e.target.value)}
            />
          </div>

          {/* USERNAME */}
          <input
            placeholder="Username"
            className="w-full mb-4 px-4 py-3 rounded-lg bg-[#3a3552]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* EMAIL */}
          <input
            placeholder="Email"
            className="w-full mb-4 px-4 py-3 rounded-lg bg-[#3a3552]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PHONE */}
          <input
            placeholder="Phone"
            className="w-full mb-4 px-4 py-3 rounded-lg bg-[#3a3552]"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 px-4 py-3 rounded-lg bg-[#3a3552]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            className="w-full bg-purple-500 py-3 rounded-lg font-semibold hover:bg-purple-600 transition"
          >
            Sign Up
          </button>

        </div>
      </div>

    </div>
  );
}