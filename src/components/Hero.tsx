import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex flex-col md:flex-row font-sans overflow-hidden">

            {/* Left Content (White) */}
            <div className="w-full md:w-1/2 bg-white text-neutral-900 flex flex-col px-8 md:px-20 py-12 z-10 relative">

                {/* Navbar (Mock for visual match) */}
                <nav className="flex items-center gap-8 mb-24 text-sm font-medium tracking-wide">
                    <span className="border-b-2 border-neutral-900 pb-1 cursor-pointer">Home</span>
                    <span className="text-neutral-500 cursor-pointer hover:text-black transition-colors">About</span>
                    <span className="text-neutral-500 cursor-pointer hover:text-black transition-colors">Case Study</span>
                    <span className="text-neutral-500 cursor-pointer hover:text-black transition-colors">Blog</span>
                    <span className="text-neutral-500 cursor-pointer hover:text-black transition-colors">Contact</span>

                    <div className="ml-auto font-serif font-bold text-xl tracking-widest hidden md:block">
                        DEIV
                    </div>
                </nav>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 flex flex-col justify-center"
                >
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-12 tracking-tight">
                        We guarantee <br />
                        <span className="relative inline-block">
                            <span className="relative z-10 underline decoration-4 decoration-neutral-900 underline-offset-8">digital</span>
                        </span> <br />
                        integrity.
                    </h1>

                    <p className="text-xl text-neutral-500 font-light max-w-md mb-12 leading-relaxed">
                        A cryptographic audit trail for the modern judicial system.
                        Replacing silent alteration with dynamic provenance.
                    </p>

                    <div>
                        <button className="bg-[#0f172a] text-white px-10 py-5 text-sm font-medium tracking-wide hover:bg-neutral-800 transition-colors flex items-center gap-3 group">
                            Start Verification
                            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Right Image (Full bleed) */}
            <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen bg-neutral-100">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    <img
                        src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070"
                        alt="Digital Forensics Lab"
                        className="w-full h-full object-cover"
                    />
                    {/* Gradient to ensure text readability if mobile layers stack, but mostly for aesthetic match */}
                    <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
                </motion.div>
            </div>
        </section>
    );
};
