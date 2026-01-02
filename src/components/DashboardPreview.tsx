import React from 'react';
import { motion } from 'framer-motion';

const MetricCard: React.FC<{ label: string; value: string; trend?: string; color?: string }> = ({ label, value, trend, color = "text-white" }) => (
    <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-xl">
        <div className="text-neutral-500 text-sm mb-1">{label}</div>
        <div className={`text-3xl font-bold mb-2 ${color}`}>{value}</div>
        {trend && <div className="text-xs text-green-400">{trend}</div>}
    </div>
);

export const DashboardPreview: React.FC = () => {
    return (
        <section className="py-24 px-6 bg-black relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-black to-black" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Judicial Digital Repositories</h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        Real-time analytics for Digital Courts 2.1.
                        Predictive analytics addressing case pendency and resource optimization.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <MetricCard label="Pages Digitized" value="3.11 B+" trend="Across High & District Courts" color="text-cyan-400" />
                    <MetricCard label="e-Summons Served" value="6.21 Cr" trend="Via NSTEP" />
                    <MetricCard label="Disposal Rate" value="+7.4%" trend="vs Last Quarter" />
                    <MetricCard label="Avg. Delay Reduction" value="~85%" trend="Projected with AI Scheduling" />
                </div>

                <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="mt-8 grid grid-cols-12 gap-6 h-64 items-end">
                        {/* Mock Chart Bars */}
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                transition={{ delay: i * 0.05, duration: 1 }}
                                className="col-span-1 bg-cyan-500/20 border-t border-cyan-500 rounded-t-sm relative group"
                            >
                                <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors" />
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-4 flex justify-between text-xs text-neutral-500 font-mono">
                        <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
                        <span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
