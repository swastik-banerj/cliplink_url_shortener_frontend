import React, { useState, useRef, useEffect } from "react";
import urlPhoto from "../assets/url.svg";
import { motion } from "framer-motion";
import api from "../api/api";
import toast from "react-hot-toast";

const LandingPage = () => {
  const [url, setUrl] = useState("");
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  const urlTableRef = useRef(null);
  const bearerToken = localStorage.getItem("token");

  // Shorten URL
  const handleShorten = async () => {
    if (!url.trim()) {
      toast.error("Please enter a valid URL.");
      return;
    }

    //const bearerToken = localStorage.getItem("token");

    if (!bearerToken) {
      toast.error("Please login first!");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/api/urls/shorten",
        {
          originalUrl: url.trim(),
        },
        {
          headers: {
            Authorization: bearerToken,
          },
        },
      );

      // Backend returns a JSON array
      const result = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

      if (!result || !result.shortUrl) {
        throw new Error("Invalid response received from server");
      }

      await fetchUrls(bearerToken);

      // Add new URL to the table
      setUrls((prevUrls) => [newUrl, ...prevUrls]);

      toast.success("URL Shortened Successfully!");

      // Clear input
      setUrl("");

      // Scroll to dashboard
      setTimeout(() => {
        urlTableRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (error) {
      console.error("Shortening error:", error);

      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("Unauthorized! Please login again.");
      } else {
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Error while shortening URL",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Copy shortened URL
  const handleCopy = async (shortUrl) => {
    try {
      await navigator.clipboard.writeText(shortUrl);

      toast.success("Copied to clipboard!");
    } catch (error) {
      console.error(error);
      toast.error("Unable to copy URL");
    }
  };

  const fetchUrls = async (bearerToken) => {
    
    try {
      const response = await api.get("/api/urls/myurls",
        {
          headers: {
            Authorization: bearerToken
          }
        }
      )
  
      setUrls(response.data);
    } catch (error) {
      console.error("Error fetching URLs:", error);
      toast.error("Failed to fetch your URLs");
    }

  };

  const handleShortUrlRedirect = async (shortUrl) => {

    const redirectUrl =
        `${api.defaults.baseURL}/api/urls/${shortUrl}`;

    window.location.assign(redirectUrl);

};

  useEffect(() => {
    const bearerToken = localStorage.getItem("token")

    if(bearerToken){
      fetchUrls(bearerToken);
    }
  }, []);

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
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleShorten();
                }
              }}
            />

            <button
              onClick={handleShorten}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              {loading ? "Shortening..." : "Shorten"}
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Sign in to create and manage your shortened URLs.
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

      {/* URL Dashboard */}

      <section
        ref={urlTableRef}
        className="max-w-6xl mx-auto px-6 py-16 scroll-mt-10"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Your Shortened URLs
          </h2>

          <p className="text-gray-600 mt-2">
            Manage and access all your shortened links.
          </p>
        </div>

        {/* URL Table */}

        <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
          {urls.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-gray-700">
                      Original URL
                    </th>

                    <th className="px-6 py-4 font-semibold text-gray-700">
                      Shortened URL
                    </th>

                    <th className="px-6 py-4 font-semibold text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {urls.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      {/* Original URL */}

                      <td className="px-6 py-4 max-w-xs">
                        <a
                          href={item.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-blue-600 break-all"
                        >
                          {item.originalUrl}
                        </a>
                      </td>

                      {/* Shortened URL */}

                      <td className="px-6 py-4">
                        <a
                          href={item.shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 font-medium hover:underline break-all"
                          onClick={(e) => {
                            e.preventDefault();
                            handleShortUrlRedirect(item.shortUrl)
                          }}
                        >
                          {item.shortUrl}
                        </a>
                      </td>

                      {/* Copy Button */}

                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleCopy(item.shortUrl)}
                          className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition"
                        >
                          Copy
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Empty State */

            <div className="text-center py-16 px-6">
              <div className="text-5xl mb-4">🔗</div>

              <h3 className="text-xl font-semibold text-gray-800">
                No URLs shortened yet
              </h3>

              <p className="text-gray-500 mt-2">
                Enter your first URL above to get started!
              </p>
            </div>
          )}
        </div>

        {/* Shorten Another URL */}

        { urls.length > 0 && <div className="mt-10 bg-white shadow-lg rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900">
            Want to shorten another URL?
          </h3>

          <p className="text-gray-500 mt-2">Paste another long URL below.</p>

          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <input
              type="text"
              placeholder="Paste another long URL..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleShorten();
                }
              }}
              className="flex-1 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleShorten}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              {loading ? "Shortening..." : "Shorten"}
            </button>
          </div>
        </div>}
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

        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition"
        >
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
