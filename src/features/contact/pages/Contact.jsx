const Contact = () => {
  const contacts = [
    {
      label: "Email",
      value: "info@example.com",
      href: "mailto:info@example.com",
      icon: (
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2z" />
      ),
      extra: <polyline points="22,6 12,13 2,6" />,
    },
    {
      label: "Phone",
      value: "+1 (234) 567-890",
      href: "tel:+1234567890",
      icon: (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      ),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/example",
      href: "https://linkedin.com/in/example",
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      label: "GitHub",
      value: "github.com/example",
      href: "https://github.com/example",
      icon: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      ),
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-gray-800 py-20 overflow-hidden">
      {/* Floating abstract shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-purple-700 tracking-wide">
          Contact
        </h2>

        <div className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-[8px_8px_25px_rgba(0,0,0,0.05),-8px_-8px_25px_rgba(255,255,255,0.6)] hover:shadow-[6px_6px_40px_rgba(0,0,0,0.08),-6px_-6px_40px_rgba(255,255,255,0.7)] p-10 space-y-10 transition-all duration-500">
          {/* Intro */}
          <div>
            <h3 className="text-2xl font-semibold text-pink-500 mb-3 tracking-wide">
              Get in Touch
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-2xl">
              I’m always interested in new opportunities and creative projects.
              Whether you want to collaborate, ask something, or just say hi —
              I’d love to hear from you!
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid gap-8 sm:grid-cols-2">
            {contacts.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white/30 p-5 rounded-2xl shadow-inner border border-white/20 hover:bg-white/40 transition-all duration-300"
              >
                <div className="text-pink-500">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    {item.icon}
                    {item.extra}
                  </svg>
                </div>
                <div>
                  <span className="block text-sm text-gray-600">
                    {item.label}
                  </span>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 hover:text-pink-500 font-medium transition-colors"
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-6">
            <a
              href="mailto:info@example.com"
              className="px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-gray-900 font-semibold rounded-2xl hover:scale-[1.05] shadow-[0_0_15px_rgba(255,192,203,0.3)] hover:shadow-[0_0_25px_rgba(255,182,193,0.4)] transition-all duration-300"
            >
              Send Email
            </a>
            <a
              href="tel:+1234567890"
              className="px-6 py-3 border border-purple-400/60 text-purple-500 rounded-2xl hover:bg-purple-400/10 hover:shadow-[0_0_15px_rgba(255,182,193,0.3)] transition-all duration-300"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
