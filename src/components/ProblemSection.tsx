import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, FileWarning, Scale } from 'lucide-react';

export const ProblemSection: React.FC = () => {
    return (
        <section className="py-32 px-8 md:px-24 bg-[#b8f2c0] text-black">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-serif leading-tight"
                    >
                        The Integrity <br /> Paradox
                    </motion.h2>

                    <div className="flex flex-col justify-end">
                        <p className="text-xl md:text-2xl font-sans font-light border-l border-black/20 pl-8 leading-relaxed">
                            Traditional digital forensics relies on static hashing.
                            A hash tells you <i>if</i> a file changed, but not <i>who</i>, <i>when</i>, or <i>where</i>.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-12 border-t border-black/10 pt-16">
                    {[
                        {
                            title: "Silent Alteration",
                            desc: "Evidence can be altered during collection, storage, or transfer without detection."
                        },
                        {
                            title: "Weak Admissibility",
                            desc: "Without a perfect audit trail, evidence is often dismissed in court."
                        },
                        {
                            title: "Audit Gaps",
                            desc: "Timestamps and static hashes are not end-to-end or audit-proof."
                        }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h3 className="text-3xl font-serif mb-6">{item.title}</h3>
                            <p className="text-lg font-sans font-light opacity-80 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
