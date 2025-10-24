const Projects = () => {
  return (
    <section className="relative text-gray-800 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 overflow-hidden py-20">
      {/* Floating abstract shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-purple-700 mb-12 tracking-wide">
          Projects
        </h2>

        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Project Card */}
          <div className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_24px_rgba(0,0,0,0.08),-6px_-6px_24px_rgba(255,255,255,0.7)] transition-all duration-500 flex flex-col overflow-hidden">
            <div className="overflow-hidden rounded-t-3xl">
              <img
                src="https://via.placeholder.com/400x250/ffe4e6/ffb6c1?text=Portfolio+Project"
                alt="Portfolio Project"
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-2xl font-semibold text-pink-500">
                  Portfolio Website
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  A responsive portfolio website built with React and modern CSS. Features soft pastel theme, smooth animations, and mobile-first design.
                </p>
              </div>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-pink-500 font-semibold hover:text-pink-400 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="text-pink-500 font-semibold hover:text-pink-400 transition-colors"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project Card */}
          <div className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_24px_rgba(0,0,0,0.08),-6px_-6px_24px_rgba(255,255,255,0.7)] transition-all duration-500 flex flex-col overflow-hidden">
            <div className="overflow-hidden rounded-t-3xl">
              <img
                src="https://via.placeholder.com/400x250/ede7f6/d1c4e9?text=E-Commerce+App"
                alt="E-Commerce App"
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-2xl font-semibold text-purple-500">
                  E-Commerce Platform
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Full-stack e-commerce application with user authentication, payment integration, and admin dashboard.
                </p>
              </div>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-purple-500 font-semibold hover:text-purple-400 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="text-purple-500 font-semibold hover:text-purple-400 transition-colors"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project Card */}
          <div className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_24px_rgba(0,0,0,0.08),-6px_-6px_24px_rgba(255,255,255,0.7)] transition-all duration-500 flex flex-col overflow-hidden">
            <div className="overflow-hidden rounded-t-3xl">
              <img
                src="https://via.placeholder.com/400x250/fff9c4/fff176?text=Task+Manager"
                alt="Task Manager"
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-2xl font-semibold text-yellow-500">
                  Task Management App
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  A collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features.
                </p>
              </div>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-yellow-500 font-semibold hover:text-yellow-400 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="text-yellow-500 font-semibold hover:text-yellow-400 transition-colors"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
