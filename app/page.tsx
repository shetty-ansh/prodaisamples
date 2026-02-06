// "use client";

// import EnergyBeam from "@/components/energy-beam";

// export default function Page() {
//   return (
//     <div className="relative h-screen w-full overflow-hidden">
//       <EnergyBeam />

//       <div className="absolute inset-0 backdrop-blur-[6px]" />

//       <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//         <h1 className="text-6xl font-bold text-white">
//           PROD<span className="text-orange-200">AI</span>
//         </h1>
//       </div>
//     </div>
//   );
// }
"use client";
import { useEffect, useState } from "react";
import EnergyBeam from "@/components/energy-beam";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full bg-black text-white overflow-x-hidden">
      {/* Fixed Navbar */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled
          ? "w-auto px-8 py-3 rounded-full"
          : "w-[95%] max-w-7xl px-12 py-5 rounded-2xl"
          } bg-black/40 backdrop-blur-md border border-white/10`}
      >
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            PRODAI
            <span className="text-orange-400">.Q</span>
          </div>
          <div
            className={`flex items-center gap-8 transition-all duration-500 ${scrolled ? "gap-6 text-sm" : "gap-8"
              }`}
          >
            <a
              href="#solutions"
              className="hover:text-orange-400 transition-colors"
            >
              Solutions
            </a>
            <a
              href="#technology"
              className="hover:text-orange-400 transition-colors"
            >
              Technology
            </a>
            <a
              href="#contact"
              className="hover:text-orange-400 transition-colors"
            >
              Contact
            </a>
            <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-full transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Energy Beam */}
      <section className="relative h-screen w-full overflow-hidden">
        <EnergyBeam />
        <div className="absolute inset-0 backdrop-blur-[6px]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
          <h1 className="text-8xl md:text-9xl font-black text-white mb-4 tracking-tight">
            PROD<span className="text-orange-400">AI</span>
            <span className="text-orange-400">.Q</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 font-light tracking-wider">
            AI Solutions for ERP Platforms
          </p>
          <div className="pointer-events-auto mt-12 flex gap-6">
            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 rounded-full text-lg font-semibold transition-all hover:scale-105">
              Explore Solutions
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-lg font-semibold border border-white/20 transition-all hover:scale-105">
              Watch Demo
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-8 h-8 text-white/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="relative min-h-screen py-32 px-4 overflow-hidden">
        {/* Background Image blended */}
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full pointer-events-none opacity-50 mix-blend-screen">
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/50 to-black z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
          <img
            src="/erp-landing-illustration.png"
            alt=""
            className="w-full h-full object-cover object-left opacity-60"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            INTELLIGENT
            <br />
            ERP SYSTEMS
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mb-20">
            Transform your enterprise resource planning with cutting-edge AI
            technology that learns, adapts, and optimizes.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "PREDICTIVE ANALYTICS",
                desc: "Forecast demand, optimize inventory, and predict market trends with unprecedented accuracy.",
                // icon: "📊",
              },
              {
                title: "AUTOMATED WORKFLOWS",
                desc: "Streamline operations with intelligent automation that handles complex processes effortlessly.",
                // icon: "⚡",
              },
              {
                title: "REAL-TIME INSIGHTS",
                desc: "Make data-driven decisions with instant analytics and comprehensive business intelligence.",
                // icon: "🎯",
              },
            ].map((solution, i) => (
              <div
                key={i}
                className="group relative p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-[6px] border border-white/10 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-orange-500/5 rounded-[4px] transition-all duration-500" />
                <div className="relative">
                  {/* <div className="text-6xl mb-6">{solution.icon}</div> */}
                  <h3 className="text-2xl font-bold mb-4 tracking-wider">
                    {solution.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {solution.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section
        id="technology"
        className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-black via-orange-950/10 to-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-7xl md:text-8xl font-black mb-8 leading-none">
                NEXT-GEN
                <br />
                <span className="text-orange-400">TECHNOLOGY</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Built on advanced machine learning models and neural networks,
                our AI integrates seamlessly with major ERP platforms including
                SAP, Oracle, and Microsoft Dynamics.
              </p>
              <div className="space-y-4">
                {[
                  "Deep Learning Integration",
                  "Natural Language Processing",
                  "Computer Vision Analytics",
                  "Quantum-Ready Architecture",
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 text-lg group cursor-pointer"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-150 transition-transform" />
                    <span className="group-hover:text-orange-400 transition-colors">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-orange-500/20 via-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <div className="text-9xl font-black text-white/10 select-none">
                  AI
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
              </div>
              {/* Floating elements */}
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-orange-500 rounded-full animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { value: "99.9%", label: "UPTIME" },
              { value: "50M+", label: "TRANSACTIONS" },
              { value: "3X", label: "ROI INCREASE" },
              { value: "24/7", label: "SUPPORT" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl md:text-7xl font-black text-orange-400 mb-4">
                  {stat.value}
                </div>
                <div className="text-lg text-gray-500 tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="relative min-h-screen py-32 px-4 flex items-center"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">
            <h2 className="text-7xl md:text-9xl font-black mb-8 leading-none">
              READY TO
              <br />
              <span className="text-orange-400">TRANSFORM?</span>
            </h2>
            <p className="text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
              Join industry leaders who are revolutionizing their ERP systems
              with PRODAI.Q
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="px-12 py-6 bg-orange-500 hover:bg-orange-600 rounded-full text-xl font-bold transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(249,115,22,0.5)]">
                Schedule a Demo
              </button>
              <button className="px-12 py-6 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-xl font-bold border border-white/20 transition-all hover:scale-105">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-3xl font-bold">
            PROD<span className="text-orange-400">AI</span>
            <span className="text-orange-400">.Q</span>
          </div>
          <div className="flex gap-8 text-gray-400">
            <a href="#" className="hover:text-orange-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              Careers
            </a>
          </div>
          <div className="text-gray-500">© 2026 PRODAI.Q. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}