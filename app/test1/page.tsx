"use client";
import { useEffect, useState } from "react";
import EnergyBeam from "@/components/energy-beam";

export default function Page() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="relative w-full bg-black text-white overflow-x-hidden font-sans">
            {/* Fixed Navbar */}
            <nav
                className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled
                    ? "w-[90%] sm:w-auto px-6 sm:px-8 py-3 rounded-[8px]"
                    : "w-[90%] sm:w-[95%] max-w-7xl px-6 sm:px-12 py-4 sm:py-5 rounded-[8px]"
                    } bg-black/40 backdrop-blur-md border border-white/10`}
            >
                <div className="flex items-center justify-between">
                    <div className="text-xl sm:text-2xl font-black tracking-tighter">
                        PRODAI
                        <span className="text-orange-400">.Q</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8 transition-all duration-500 font-medium">
                        <a
                            href="#solutions"
                            className="hover:text-orange-400 transition-colors tracking-wide"
                        >
                            Solutions
                        </a>
                        <a
                            href="#technology"
                            className="hover:text-orange-400 transition-colors tracking-wide"
                        >
                            Technology
                        </a>
                        <a
                            href="#contact"
                            className="hover:text-orange-400 transition-colors tracking-wide"
                        >
                            Contact
                        </a>
                        <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-[6px] transition-colors font-semibold">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 hover:bg-white/10 rounded-[6px] transition-colors"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-4">
                        <a
                            href="#solutions"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-orange-400 transition-colors tracking-wide py-2"
                        >
                            Solutions
                        </a>
                        <a
                            href="#technology"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-orange-400 transition-colors tracking-wide py-2"
                        >
                            Technology
                        </a>
                        <a
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-orange-400 transition-colors tracking-wide py-2"
                        >
                            Contact
                        </a>
                        <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-[6px] transition-colors font-semibold text-left">
                            Get Started
                        </button>
                    </div>
                )}
            </nav>

            {/* Hero Section with Energy Beam */}
            <section className="relative h-screen w-full overflow-hidden">
                <EnergyBeam />
                <div className="absolute inset-0 backdrop-blur-[6px]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
                    <div className="relative mb-4 sm:mb-8">
                        <h1 className="text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] font-black text-white leading-none tracking-tighter">
                            PRODAI
                        </h1>
                        <div className="absolute -bottom-2 sm:-bottom-4 right-0 text-[2rem] sm:text-[3rem] md:text-[4rem] lg:text-[5rem] font-black text-orange-400 tracking-tighter">
                            .Q
                        </div>
                    </div>
                    <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-gray-400 font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-8 text-center px-4">
                        AI Solutions for ERP Platforms
                    </p>
                    <div className="pointer-events-auto mt-8 sm:mt-12 md:mt-16 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-md sm:max-w-none px-4 sm:px-0">
                        <button className="px-8 sm:px-10 py-4 sm:py-5 bg-orange-500 hover:bg-orange-600 rounded-[6px] text-sm sm:text-base font-bold tracking-wider transition-all hover:scale-105 uppercase w-full sm:w-auto">
                            Explore Solutions
                        </button>
                        <button className="px-8 sm:px-10 py-4 sm:py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-[6px] text-sm sm:text-base font-bold tracking-wider border border-white/20 transition-all hover:scale-105 uppercase w-full sm:w-auto">
                            Watch Demo
                        </button>
                    </div>
                </div>
                <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-[6px] flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-white/50 rounded-full animate-pulse" />
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section id="solutions" className="relative min-h-screen py-20 sm:py-32 px-4 overflow-hidden">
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
                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent leading-tight">
                        INTELLIGENT
                        <br />
                        ERP SYSTEMS
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mb-12 sm:mb-16 md:mb-20">
                        Transform your enterprise resource planning with cutting-edge AI
                        technology that learns, adapts, and optimizes.
                    </p>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            {
                                title: "PREDICTIVE ANALYTICS",
                                desc: "Forecast demand, optimize inventory, and predict market trends with unprecedented accuracy.",
                            },
                            {
                                title: "AUTOMATED WORKFLOWS",
                                desc: "Streamline operations with intelligent automation that handles complex processes effortlessly.",
                            },
                            {
                                title: "REAL-TIME INSIGHTS",
                                desc: "Make data-driven decisions with instant analytics and comprehensive business intelligence.",
                            },
                        ].map((solution, i) => (
                            <div
                                key={i}
                                className="group relative p-6 sm:p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-[6px] border border-white/10 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 backdrop-blur-sm"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-orange-500/5 rounded-[6px] transition-all duration-500" />
                                <div className="relative">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 tracking-wider">
                                        {solution.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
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
                className="relative min-h-screen py-20 sm:py-32 px-4 bg-gradient-to-b from-black via-orange-950/10 to-black"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <h2 className="text-[5rem] sm:text-[7rem] md:text-[10rem] lg:text-[12rem] font-black leading-none tracking-tighter mb-2 sm:mb-4">
                            NEXT
                            <span className="block text-orange-400">GEN</span>
                        </h2>
                        <p className="text-base sm:text-xl md:text-2xl text-gray-500 font-light tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                            Technology Stack
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-start max-w-6xl mx-auto">
                        <div className="space-y-6 sm:space-y-8">
                            <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-light">
                                Built on advanced machine learning models and neural networks,
                                our AI integrates seamlessly with major ERP platforms including
                                SAP, Oracle, and Microsoft Dynamics.
                            </p>
                            <div className="space-y-4 sm:space-y-6">
                                {[
                                    "Deep Learning Integration",
                                    "Natural Language Processing",
                                    "Computer Vision Analytics",
                                    "Quantum-Ready Architecture",
                                ].map((tech, i) => (
                                    <div
                                        key={i}
                                        className="group flex items-center gap-4 sm:gap-6 text-base sm:text-lg md:text-xl font-medium cursor-pointer"
                                    >
                                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full group-hover:scale-[2] group-hover:bg-orange-400 transition-all flex-shrink-0" />
                                        <span className="group-hover:text-orange-400 group-hover:tracking-wider transition-all">
                                            {tech}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
                            <div className="absolute inset-0 rounded-[8px] bg-gradient-to-br from-orange-500/20 via-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden">
                                <div className="text-[8rem] sm:text-[10rem] md:text-[12rem] font-black text-white/5 select-none tracking-tighter">
                                    AI
                                </div>
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
                            </div>
                            {/* Floating elements */}
                            {[...Array(8)].map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute w-2 h-2 bg-orange-500 rounded-full animate-pulse"
                                    style={{
                                        top: `${Math.random() * 100}%`,
                                        left: `${Math.random() * 100}%`,
                                        animationDelay: `${i * 0.4}s`,
                                        animationDuration: `${2 + Math.random() * 2}s`,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative py-20 sm:py-32 md:py-40 px-4 bg-gradient-to-b from-black via-gray-950 to-black">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 md:gap-16">
                        {[
                            { value: "99.9%", label: "UPTIME" },
                            { value: "50M+", label: "TRANSACTIONS" },
                            { value: "3X", label: "ROI INCREASE" },
                            { value: "24/7", label: "SUPPORT" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center group cursor-pointer">
                                <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-orange-400 mb-3 sm:mb-4 md:mb-6 tracking-tighter group-hover:scale-110 transition-transform">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-gray-500 tracking-[0.2em] sm:tracking-[0.3em] font-medium">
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
                className="relative min-h-screen py-20 sm:py-32 px-4 flex items-center justify-center"
            >
                <div className="max-w-7xl mx-auto w-full text-center">
                    <h2 className="text-[5rem] sm:text-[8rem] md:text-[11rem] lg:text-[14rem] font-black leading-none tracking-tighter mb-8 sm:mb-10 md:mb-12">
                        READY
                        <span className="block text-orange-400">TO GO?</span>
                    </h2>
                    <p className="text-base sm:text-xl md:text-2xl text-gray-400 mb-10 sm:mb-14 md:mb-16 max-w-3xl mx-auto font-light tracking-wide px-4">
                        Join industry leaders who are revolutionizing their ERP systems
                        with PRODAI.Q
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
                        <button className="w-full sm:w-auto px-10 sm:px-12 md:px-14 py-5 sm:py-6 bg-orange-500 hover:bg-orange-600 rounded-[6px] text-base sm:text-lg font-bold tracking-widest transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(249,115,22,0.5)] uppercase">
                            Schedule a Demo
                        </button>
                        <button className="w-full sm:w-auto px-10 sm:px-12 md:px-14 py-5 sm:py-6 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-[6px] text-base sm:text-lg font-bold tracking-widest border border-white/20 transition-all hover:scale-105 uppercase">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative border-t border-white/10 py-10 sm:py-12 md:py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
                        <div className="text-3xl sm:text-4xl font-black tracking-tighter">
                            PRODAI
                            <span className="text-orange-400">.Q</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12 text-sm sm:text-base text-gray-400 font-medium tracking-wide">
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Terms
                            </a>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Careers
                            </a>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Blog
                            </a>
                        </div>
                    </div>
                    <div className="text-center text-gray-600 text-xs sm:text-sm tracking-wider">
                        © 2026 PRODAI.Q. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}