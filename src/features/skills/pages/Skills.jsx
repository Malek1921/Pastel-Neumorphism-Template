const Skills = () => {
  const frontendSkills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 80 },
    { name: "JavaScript", level: 70 },
    { name: "React", level: 60 },
  ];

  const backendSkills = [
    { name: "Node.js", level: 75 },
    { name: "Python", level: 65 },
    { name: "MongoDB", level: 70 },
    { name: "PostgreSQL", level: 60 },
  ];

  return (
    <section className="relative text-gray-800 bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 overflow-hidden py-20">
      {/* Floating abstract shapes */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-purple-700 mb-12 tracking-wide">
          Skills
        </h2>

        <div className="grid gap-12 sm:grid-cols-1 md:grid-cols-2">
          {/* Frontend Skills */}
          <div className="bg-white/60 backdrop-blur-lg p-8 rounded-3xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_24px_rgba(0,0,0,0.08),-6px_-6px_24px_rgba(255,255,255,0.7)] transition-all duration-500">
            <h3 className="text-2xl font-semibold text-pink-500 mb-6">
              Frontend Development
            </h3>
            <div className="space-y-6">
              {frontendSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1 text-gray-700 font-medium">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200/40 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full bg-pink-400 transition-all duration-500`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div className="bg-white/60 backdrop-blur-lg p-8 rounded-3xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_24px_rgba(0,0,0,0.08),-6px_-6px_24px_rgba(255,255,255,0.7)] transition-all duration-500">
            <h3 className="text-2xl font-semibold text-purple-500 mb-6">
              Backend Development
            </h3>
            <div className="space-y-6">
              {backendSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1 text-gray-700 font-medium">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200/40 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full bg-purple-400 transition-all duration-500`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
