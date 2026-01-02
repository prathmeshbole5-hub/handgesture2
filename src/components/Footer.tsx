import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="relative py-32 px-8 md:px-24 bg-[#0a0a0a] text-white overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(192,240,192,0.1),transparent_70%)]" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div>
                    <h2 className="text-5xl md:text-7xl font-serif mb-8">Work with us.</h2>
                    <button className="px-8 py-4 bg-white text-black font-sans font-medium hover:bg-neutral-200 transition-colors">
                        Get in Touch
                    </button>
                </div>

                <div className="text-right space-y-2 font-sans font-light text-neutral-400">
                    <p>Department of Justice Technology</p>
                    <p>Secure Node: AP-SOUTH-1</p>
                    <p>© 2026 Digital Integrity Validator</p>
                </div>
            </div>
        </footer>
    );
};
