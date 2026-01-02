import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
    title, subtitle, children
}) => (
    <div className="flex flex-col gap-8">
        <div className="bg-neutral-50 rounded-lg aspect-[4/3] relative overflow-hidden flex items-center justify-center border border-neutral-100 group">
            <div className="w-[80%] h-[80%] bg-white shadow-2xl rounded-lg border border-neutral-200 transform group-hover:scale-[1.02] transition-transform duration-700 ease-out overflow-hidden relative">
                {/* Mock Content */}
                {children}
            </div>
        </div>
        <div>
            <h3 className="text-3xl font-serif mb-2">{title}</h3>
            <p className="text-neutral-500 font-sans">{subtitle}</p>
        </div>
    </div>
);

export const FeaturesSection: React.FC = () => {
    return (
        <section className="py-32 px-8 md:px-24 bg-white text-black">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-24"
            >
                <h2 className="text-5xl md:text-7xl font-serif mb-4">Core Architecture</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                <FeatureCard title="Recursive Hashing" subtitle="End-to-End Cryptographic Sealing">
                    <div className="flex flex-col gap-4 p-8 h-full bg-neutral-50">
                        <div className="flex items-center gap-4 p-4 bg-white rounded shadow-sm border border-neutral-100">
                            <div className="w-8 h-8 rounded-full bg-mint-300 flex items-center justify-center text-xs font-mono">01</div>
                            <div className="text-sm font-mono text-neutral-600">GENESIS_HASH: 0x8F2...</div>
                        </div>
                        <div className="w-0.5 h-8 bg-neutral-200 ml-8" />
                        <div className="flex items-center gap-4 p-4 bg-white rounded shadow-sm border border-neutral-100 opacity-60">
                            <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-mono">02</div>
                            <div className="text-sm font-mono text-neutral-400">RELAY_SIG: 0xA1C...</div>
                        </div>
                    </div>
                </FeatureCard>

                <FeatureCard title="Black Box Logging" subtitle="Tamper-Evident WORM Storage">
                    <div className="h-full bg-[#1a1a1a] p-6 font-mono text-xs text-green-400 flex flex-col justify-end">
                        <p className="opacity-50"># VERIFYING CLOUD NODE</p>
                        <p className="opacity-50"># CHECKSUM OK</p>
                        <p className="mt-4">&gt; ACCESS_LOG_WRITE</p>
                        <p className="text-white">User: OFFICER_XK9 secured evidence.</p>
                        <p className="animate-pulse">_</p>
                    </div>
                </FeatureCard>
            </div>
        </section>
    );
};
