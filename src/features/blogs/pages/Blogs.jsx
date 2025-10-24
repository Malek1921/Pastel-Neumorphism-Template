const Blogs = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-4xl font-semibold mb-12 text-center text-slate-800 tracking-wide">
          Blogs
        </h2>

        {/* Blog Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Blog Card 1 */}
          <article className="bg-white/70 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="overflow-hidden">
              <img
                src="https://via.placeholder.com/500x300/fde68a/fff?text=Responsive+Design"
                alt="Responsive Web Design"
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6 space-y-4">
              <h4 className="text-2xl font-semibold text-slate-800">
                Creating Responsive Web Designs
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Learn the fundamentals of responsive web design and how to
                create websites that work seamlessly across all devices. From
                mobile-first approach to flexible layouts.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex gap-1">
                  <span>April</span>
                  <span>10,</span>
                  <span>2025</span>
                </div>
                <a
                  href="#"
                  className="text-purple-500 font-medium hover:text-purple-400 transition-colors duration-200"
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          {/* Blog Card 2 */}
          <article className="bg-white/70 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="overflow-hidden">
              <img
                src="https://via.placeholder.com/500x300/a5b4fc/fff?text=React+Hooks"
                alt="React Hooks Guide"
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6 space-y-4">
              <h4 className="text-2xl font-semibold text-slate-800">
                Mastering React Hooks
              </h4>
              <p className="text-slate-600 leading-relaxed">
                A comprehensive guide to React Hooks, covering useState,
                useEffect, custom hooks, and best practices for modern React
                development.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex gap-1">
                  <span>March</span>
                  <span>25,</span>
                  <span>2025</span>
                </div>
                <a
                  href="#"
                  className="text-purple-500 font-medium hover:text-purple-400 transition-colors duration-200"
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          {/* Blog Card 3 */}
          <article className="bg-white/70 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="overflow-hidden">
              <img
                src="https://via.placeholder.com/500x300/f9a8d4/fff?text=CSS+Grid"
                alt="CSS Grid Layout"
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6 space-y-4">
              <h4 className="text-2xl font-semibold text-slate-800">
                CSS Grid vs Flexbox
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Understanding when to use CSS Grid versus Flexbox for different
                layout scenarios. A practical comparison with real-world
                examples.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex gap-1">
                  <span>February</span>
                  <span>5,</span>
                  <span>2025</span>
                </div>
                <a
                  href="#"
                  className="text-purple-500 font-medium hover:text-purple-400 transition-colors duration-200"
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>

          {/* Blog Card 4 */}
          <article className="bg-white/70 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
            <div className="overflow-hidden">
              <img
                src="https://via.placeholder.com/500x300/bae6fd/fff?text=JavaScript+ES6"
                alt="JavaScript ES6+"
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6 space-y-4">
              <h4 className="text-2xl font-semibold text-slate-800">
                Modern JavaScript Features
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Exploring ES6+ features including arrow functions,
                destructuring, async/await, and modules. Essential knowledge for
                modern web development.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex gap-1">
                  <span>January</span>
                  <span>20,</span>
                  <span>2025</span>
                </div>
                <a
                  href="#"
                  className="text-purple-500 font-medium hover:text-purple-400 transition-colors duration-200"
                >
                  Read More →
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
