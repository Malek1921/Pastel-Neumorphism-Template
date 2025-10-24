import Blogs from "../../blogs/pages/Blogs";
import Contact from "../../contact/pages/Contact";
import Projects from "../../projects/pages/Projects";
import Skills from "../../skills/pages/Skills";

const Home = () => {
  return (
    <main className="min-h-screen  from-[#0b0b0d] to-[#121214] text-gray-100 font-[Inter,sans-serif]">
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        <section className="rounded-2xl shadow-lg bg-[#151517]/40 backdrop-blur-md p-10 hover:shadow-[0_0_20px_#00bcd455] transition-all duration-300">
          <Projects />
        </section>

        <section className="rounded-2xl shadow-lg bg-[#151517]/40 backdrop-blur-md p-10 hover:shadow-[0_0_20px_#00bcd455] transition-all duration-300">
          <Skills />
        </section>

        <section className="rounded-2xl shadow-lg bg-[#151517]/40 backdrop-blur-md p-10 hover:shadow-[0_0_20px_#00bcd455] transition-all duration-300">
          <Blogs />
        </section>

        <section className="rounded-2xl shadow-lg bg-[#151517]/40 backdrop-blur-md p-10 hover:shadow-[0_0_20px_#00bcd455] transition-all duration-300">
          <Contact />
        </section>
      </div>
    </main>
  );
};

export default Home;
