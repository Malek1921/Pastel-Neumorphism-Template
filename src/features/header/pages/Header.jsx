import { NavLink } from "react-router";

const Header = () => {
  return (
    <header className="relative overflow-hidden text-slate-800 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 backdrop-blur-2xl">
      {/* Floating gradient blobs for soft neumorphic glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-pink-300/50 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-blue-300/40 blur-3xl rounded-full animate-pulse delay-200" />
      </div>

      {/* Top Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-12">
        {/* Info */}
        <div className="flex-1 space-y-5 text-center lg:text-left">
          <h1 className="text-5xl sm:text-6xl font-[Playfair_Display] font-semibold tracking-wide text-slate-800 drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            Matthew Smith
          </h1>
          <h3 className="text-2xl font-semibold text-purple-600/90">
            Web Developer
          </h3>
          <p className="text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 text-base">
            Building exceptional, responsive, and visually engaging websites and
            applications.
          </p>
        </div>

        {/* Profile Image */}
        <div className="flex-shrink-0 relative">
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-4 ring-white/50 backdrop-blur-md transition-all duration-500 hover:scale-105">
            <img
              src="https://via.placeholder.com/200x200/f9a8d4/fff?text=MS"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-300/30 to-pink-200/20 blur-xl -z-10" />
        </div>
      </div>

      {/* Intro Paragraph */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-slate-600 text-lg leading-relaxed mb-16 text-center">
        Passionate about crafting elegant digital experiences that combine clean
        code, modern design, and a human-centered approach.
      </div>

      {/* Navigation */}
      <nav className="relative z-10 bg-white/40 backdrop-blur-xl py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] border-t border-white/50 rounded-t-2xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-10">
          {[
            { to: "/", label: "Home" },
            { to: "/projects", label: "Projects" },
            { to: "/skills", label: "Skills" },
            { to: "/blogs", label: "Blogs" },
            { to: "/contact", label: "Contact" },
          ].map((item, i) => (
            <NavLink
              key={i}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-purple-600 drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]"
                    : "text-slate-700 hover:text-purple-500 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.3)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
