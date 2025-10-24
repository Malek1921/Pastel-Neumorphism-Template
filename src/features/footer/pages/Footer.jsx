import { Link } from "react-router";

const Footer = () => {
  const links = [
    { name: "Home", to: "/" },
    { name: "Projects", to: "/projects" },
    { name: "Skills", to: "/skills" },
    { name: "Blogs", to: "/blogs" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden py-12 bg-gradient-to-br from-pink-100/60 via-purple-100/50 to-blue-100/40 text-gray-800 backdrop-blur-lg border-t border-white/20 shadow-[inset_0_4px_12px_rgba(255,255,255,0.2)]">
      {/* Floating pastel blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-12 -left-12 w-44 h-44 bg-pink-300/40 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-blue-300/40 blur-3xl rounded-full animate-pulse delay-200" />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-300/30 blur-3xl rounded-full animate-pulse mix-blend-multiply" />
      </div>

      {/* Footer Links */}
      <div className="relative z-10 flex flex-wrap justify-center gap-8 text-lg font-medium tracking-wide">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.to}
            className="text-gray-700 hover:text-pink-500 hover:drop-shadow-[0_0_12px_rgba(255,182,193,0.5)] transition-all duration-300"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Copyright */}
      <div className="relative z-10 mt-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-purple-500">Your Name</span>. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
