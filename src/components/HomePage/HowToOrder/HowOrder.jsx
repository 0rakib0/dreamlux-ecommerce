
import React from "react";
import {
    LuMessageCircle,
    LuRuler,
    LuHammer,
    LuTruck,
    LuArrowRight,
    LuSparkles,
} from "react-icons/lu";

const steps = [
    {
        number: "01",
        title: "আলোচনা করুন",
        subtitle: "Let's Discuss",
        description: "আপনার পছন্দ, প্রয়োজন ও বাজেট সম্পর্কে আমাদের জানান।",
        icon: LuMessageCircle,
    },
    {
        number: "02",
        title: "ডিজাইন ও মাপ",
        subtitle: "Design & Measurement",
        description: "আপনার ঘরের মাপ, ডিজাইন ও পছন্দের Materials ঠিক করুন।",
        icon: LuRuler,
    },
    {
        number: "03",
        title: "তৈরি করা",
        subtitle: "Crafting Your Furniture",
        description: "দক্ষ কারিগরের যত্নে আপনার অর্ডার অনুযায়ী তৈরি হবে ফার্নিচার।",
        icon: LuHammer,
    },
    {
        number: "04",
        title: "ডেলিভারি",
        subtitle: "Doorstep Delivery",
        description: "প্রস্তুত ফার্নিচার নিরাপদে পৌঁছে যাবে আপনার ঠিকানায়।",
        icon: LuTruck,
    },
];

function HowToOrder() {
    return (
        <section className="bg-[#EDF5F2] py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-5">

                {/* Section Heading */}
                <div className="text-center mb-12 md:mb-16">

                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-20 md:w-32 h-[4px] rounded-full bg-[#0E6B66]" />
                        <div className="w-5 h-[4px] rounded-full bg-[#0E6B66]/40" />
                    </div>

                    <span className="text-[#0E6B66] text-xs font-bold tracking-[0.2em]">
                        HOW TO ORDER
                    </span>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#183B38] mt-3">
                        আপনার পছন্দের ফার্নিচার
                        <span className="text-[#0E6B66]"> তৈরির সহজ যাত্রা</span>
                    </h2>

                    <p className="text-gray-500 text-sm md:text-base mt-4 max-w-2xl mx-auto leading-7">
                        পছন্দের ডিজাইন থেকে শুরু করে ঘরে পৌঁছে দেওয়া পর্যন্ত,
                        প্রতিটি ধাপে আমরা আছি আপনার পাশে।
                    </p>
                </div>

                {/* Process Steps */}
                <div className="relative">

                    {/* Connecting Line - Desktop */}
                    <div className="hidden lg:block absolute top-[45px] left-[12%] right-[12%] border-t-2 border-dashed border-[#B9D8CD]" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">

                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="relative group bg-white rounded-2xl p-6 border border-[#DCE9E4] hover:border-[#0E6B66]/30 hover:shadow-xl hover:shadow-[#0E6B66]/10 transition-all duration-300"
                                >

                                    {/* Icon & Number */}
                                    <div className="relative z-10 flex items-center justify-between mb-7">

                                        <div className="w-[58px] h-[58px] rounded-2xl bg-white border border-[#DCE9E4] text-[#0E6B66] flex items-center justify-center group-hover:bg-[#0E6B66] group-hover:text-white group-hover:border-[#0E6B66] transition-all duration-300">
                                            <Icon size={25} strokeWidth={1.7} />
                                        </div>

                                        <span className="text-3xl font-bold text-[#0E6B66]/15 group-hover:text-[#0E6B66]/30 transition-all">
                                            {step.number}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#0E6B66] uppercase mb-2">
                                        {step.subtitle}
                                    </p>

                                    <h3 className="text-lg font-bold text-[#183B38] mb-3">
                                        {step.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 leading-7">
                                        {step.description}
                                    </p>

                                    {/* Step Indicator */}
                                    <div className="flex items-center gap-1.5 mt-6">
                                        <div className="w-8 h-[3px] rounded-full bg-[#0E6B66]" />
                                        <div className="w-2 h-[3px] rounded-full bg-[#0E6B66]/30" />
                                    </div>

                                </div>
                            );
                        })}

                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 md:mt-12 bg-[#0E6B66] rounded-2xl px-6 py-7 md:px-10 md:py-8 flex flex-col md:flex-row items-center justify-between gap-5">

                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2 text-white/70 text-xs font-semibold mb-2">
                            <LuSparkles size={15} />
                            LET'S CREATE SOMETHING BEAUTIFUL
                        </div>

                        <h3 className="text-white text-lg md:text-2xl font-bold">
                            আপনার পছন্দের ফার্নিচার নিয়ে কথা বলি?
                        </h3>

                        <p className="text-white/70 text-xs md:text-sm mt-2">
                            আপনার স্বপ্নের ডিজাইন বাস্তবে রূপ দিতে আমরা প্রস্তুত।
                        </p>
                    </div>

                    <a
                        href="https://wa.me/8801XXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-2 bg-white text-[#0E6B66] px-6 py-3 rounded-full text-sm font-bold hover:bg-[#EDF5F2] transition-all"
                    >
                        আলোচনা শুরু করুন
                        <LuArrowRight size={17} />
                    </a>

                </div>

            </div>
        </section>
    );
}

export default HowToOrder;
