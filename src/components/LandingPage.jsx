import React, { useState } from "react";
import urlPhoto from "../assets/url.svg";
import { motion } from "framer-motion";
import api from "../api/api";
import toast from "react-hot-toast";

const LandingPage = () => {
  const [url, setUrl] = useState("");

  const handleShorten = async () => {
    if (!url.trim()) {
      alert("Please enter a valid URL.");
      return;
    }

    // API call
    try {

      const bearerToken = localStorage.getItem("token");
      const response = await api.post(
        "/api/urls/shorten",
        {
          originalUrl: url
        },
        {
          headers:{
            Authorization: bearerToken
          }
        }
      )

      toast.success("URL Shortened!")
      console.log(response)
    } catch (error) {
      console.log(error)
      toast.error("Error while shortening")
    }
    console.log(url);
    setUrl("")
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">
        <h1 className="text-3xl font-bold text-blue-600">ClipLink</h1>

        <div className="space-x-6 font-medium hidden md:block">
          <a href="/" className="hover:text-blue-600">
            Home
          </a>
          <a href="/about" className="hover:text-blue-600">
            About
          </a>
          <a href="/login" className="hover:text-blue-600">
            Login
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Fast • Secure • Reliable
          </span>

          <motion.h1
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 mt-6 leading-tight"
          >
            Shorten Your
            <span className="text-blue-600"> Long URLs </span>
            Instantly
          </motion.h1>

          <p className="text-gray-600 mt-6 text-lg leading-8">
            Transform lengthy links into clean, shareable URLs in seconds.
            Simple, secure and built for speed.
          </p>

          {/* URL Input */}
          <div className="bg-white shadow-lg rounded-2xl p-4 mt-8 flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Paste your long URL here..."
              className="flex-1 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />

            <button
              onClick={handleShorten}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Shorten
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            No registration required.
          </p>
        </div>

        {/* Illustration */}
        <div className="flex justify-center">
          <img
            src={urlPhoto}
            alt="ClipLink Illustration"
            className="w-full max-w-md"
          />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold text-center">Why Choose ClipLink?</h2>

        <p className="text-center text-gray-600 mt-3">
          Everything you need in a modern URL shortener.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <div className="text-5xl">⚡</div>

            <h3 className="font-bold text-xl mt-5">Lightning Fast</h3>

            <p className="text-gray-600 mt-3">
              Generate short links instantly with minimal delay.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <div className="text-5xl">🔒</div>

            <h3 className="font-bold text-xl mt-5">Secure</h3>

            <p className="text-gray-600 mt-3">
              Safe redirections and reliable backend infrastructure.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <div className="text-5xl">🌍</div>

            <h3 className="font-bold text-xl mt-5">Easy Sharing</h3>

            <p className="text-gray-600 mt-3">
              Share links anywhere with short and memorable URLs.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 text-center gap-10">
          <div>
            <h2 className="text-5xl font-bold">10K+</h2>
            <p className="mt-3 text-blue-100">URLs Shortened</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">99.9%</h2>
            <p className="mt-3 text-blue-100">Uptime</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">24/7</h2>
            <p className="mt-3 text-blue-100">Reliable Service</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-4xl font-bold">
          Ready to make your links shorter?
        </h2>

        <p className="text-gray-600 mt-4">
          Join thousands of users simplifying their links with ClipLink.
        </p>

        <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <h2 className="text-2xl font-bold text-white">ClipLink</h2>

          <p className="mt-4 md:mt-0">
            © 2026 ClipLink. Built with React & Spring Boot.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
