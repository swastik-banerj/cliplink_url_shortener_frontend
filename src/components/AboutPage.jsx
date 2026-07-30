import "react";
import {
  FaLink,
  FaRocket,
  FaShieldAlt,
  FaBolt,
  FaGithub,
} from "react-icons/fa";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">

        {/* Header */}
        <div className="text-center mb-10">
          <FaLink className="text-6xl text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800">
            About ClipLink
          </h1>
          <p className="text-gray-600 mt-3 text-lg">
            A fast, secure and reliable URL shortening service.
          </p>
        </div>

        {/* Description */}
        <div className="mb-10">
          <p className="text-gray-700 leading-8 text-lg">
            <span className="font-semibold text-blue-600">ClipLink</span> is a
            modern URL shortener that transforms long, complex links into short,
            easy-to-share URLs. Whether you're sharing links on social media,
            emails, or messaging platforms, ClipLink makes your links cleaner,
            simpler, and more user-friendly.
          </p>
        </div>

        {/* Features */}
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Why ClipLink?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-blue-50 p-6 rounded-xl text-center hover:shadow-md transition">
            <FaBolt className="text-4xl text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
            <p className="text-gray-600">
              Instantly shorten URLs with a quick and responsive backend.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-xl text-center hover:shadow-md transition">
            <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Reliable</h3>
            <p className="text-gray-600">
              Stable redirection ensures users always reach the correct
              destination.
            </p>
          </div>

          <div className="bg-orange-50 p-6 rounded-xl text-center hover:shadow-md transition">
            <FaRocket className="text-4xl text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Easy to Use</h3>
            <p className="text-gray-600">
              Clean interface with a hassle-free URL shortening experience.
            </p>
          </div>

        </div>

        {/* Tech Stack */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">
            Built With
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Spring Boot",
              "Java",
              "MySQL",
              "REST API",
              "Tailwind CSS",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t mt-12 pt-8 text-center">
          <a
            href="https://github.com/swastik-banerj/cliplink_url_shortener"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
          >
            <FaGithub size={22} />
            View Source on GitHub
          </a>

          <p className="mt-6 text-gray-500">
            Made with ❤️ using React & Spring Boot
          </p>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;