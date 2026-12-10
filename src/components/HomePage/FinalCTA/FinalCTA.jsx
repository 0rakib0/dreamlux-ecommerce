
import React from "react";
import {
    LuArrowUpRight,
    LuMessageCircle,
    LuSparkles,
} from "react-icons/lu";

function FinalCTA() {
    return (
        <section className="bg-[#EDF5F2] py-8 md:py-12">
            <div className="max-w-7xl mx-auto px-5">

                <div className="relative overflow-hidden bg-[#0E6B66] rounded-2xl px-6 py-9 md:px-12 md:py-10">

                    {/* Decoration */}
                    <div className="absolute -right-16 -top-24 w-64 h-64 rounded-full border border-white/10" />
                    <div className="absolute -right-5 -top-14 w-44 h-44 rounded-full border border-white/10" />
                    <div className="absolute -left-20 -bottom-32 w-64 h-64 rounded-full border border-white/10" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">

                        {/* Text */}
                        <div className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2 text-white/70 text-[10px] font-bold tracking-[0.18em] mb-3">
                                <LuSparkles size={14} />
                                LET'S CREATE SOMETHING BEAUTIFUL
                            </div>

                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug">
                                আপনার স্বপ্নের ঘর সাজানোর গল্প
                                <span className="text-[#BCE4D5]"> শুরু হোক DreamLux-এর সঙ্গে।</span>
                            </h2>

                            <p className="text-white/65 text-xs md:text-sm mt-2">
                                আপনার পছন্দের ফার্নিচার নিয়ে আজই কথা বলুন।
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex shrink-0 items-center gap-2.5">

                            <a
                                href="https://wa.me/8801XXXXXXXXX"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white text-[#0E6B66] px-5 py-3 rounded-full text-xs md:text-sm font-bold hover:bg-[#BCE4D5] transition-all"
                            >
                                <LuMessageCircle size={17} />
                                WhatsApp
                                <LuArrowUpRight size={15} />
                            </a>

                            <a
                                href="/contact"
                                className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-3 rounded-full text-xs md:text-sm font-bold hover:bg-white hover:text-[#0E6B66] transition-all"
                            >
                                Contact Us
                                <LuArrowUpRight size={15} />
                            </a>

                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default FinalCTA;
