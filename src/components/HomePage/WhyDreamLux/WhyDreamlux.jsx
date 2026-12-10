
import Title from "@/components/shared/titleSection/Title";
import React from "react";
import {
    LuRuler,
    LuGem,
    LuShieldCheck,
    LuHeartHandshake,
    LuArrowUpRight,
    LuSparkles
} from "react-icons/lu";

const features = [
    {
        number: "01",
        icon: LuRuler,
        title: "নিজের পছন্দমতো ডিজাইন",
        description: "আপনার রুচি ও প্রয়োজন অনুযায়ী কাস্টম ডিজাইনের সুবিধা।",
    },
    {
        number: "02",
        icon: LuGem,
        title: "মানসম্মত উপকরণ",
        description: "উপকরণ নির্বাচন থেকে ফিনিশিং, প্রতিটি ধাপে যত্ন।",
    },
    {
        number: "03",
        icon: LuShieldCheck,
        title: "নিখুঁত কারিগরি কাজ",
        description: "ডিজাইন ও ডিটেইলসে বিশেষ মনোযোগ দিয়ে তৈরি প্রতিটি পণ্য।",
    },
    {
        number: "04",
        icon: LuHeartHandshake,
        title: "সার্বিক সহযোগিতা",
        description: "পরামর্শ থেকে অর্ডার ও ডেলিভারি পর্যন্ত পাশে থাকি আমরা।",
    },
];

function WhyDreamlux() {
    return (
        <section className="bg-[#EDF5F2] py-10 md:py-14">



            <div className="max-w-7xl mx-auto px-5">

                <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14 items-center">

                    {/* Left Brand Content */}
                    <div className="max-w-xl">

                        <div className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-full mb-5">
                            <LuSparkles className="text-[#0E6B66]" size={15} />
                            <span className="text-[10px] md:text-xs font-bold tracking-[0.16em] text-[#0E6B66]">
                                WHY DREAMLUX
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#183B38] leading-[1.3]">
                            ফার্নিচার নয়,
                            <span className="text-[#0E6B66]"> স্বপ্নের ঘর সাজাই।</span>
                        </h2>

                        <p className="text-gray-500 text-sm md:text-[15px] leading-7 mt-5">
                            প্রতিটি ঘরের গল্প আলাদা, প্রতিটি মানুষের পছন্দও আলাদা।
                            তাই DreamLux-এ আপনার প্রয়োজন ও রুচিকে গুরুত্ব দিয়ে
                            তৈরি করি পছন্দের ফার্নিচার।
                        </p>

                        <div className="mt-6 flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-[#0E6B66] text-white flex items-center justify-center">
                                <LuHeartHandshake size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-[#183B38]">
                                    আমরা ঘর নয় স্বপ্ন সাজাই
                                </p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    DreamLux Furnished
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Right Feature Cards */}
                    <div className="grid grid-cols-2 gap-3 md:gap-4">

                        {features.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.number}
                                    className="group bg-white rounded-xl md:rounded-2xl p-4 md:p-5 border border-white hover:border-[#0E6B66]/20 shadow-sm hover:shadow-md transition-all duration-300"
                                >

                                    <div className="flex items-center justify-between mb-5">

                                        <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#EDF5F2] flex items-center justify-center text-[#0E6B66] group-hover:bg-[#0E6B66] group-hover:text-white transition-all duration-300">
                                            <Icon size={21} />
                                        </div>

                                        <span className="text-xs font-semibold text-gray-300">
                                            {item.number}
                                        </span>

                                    </div>

                                    <h3 className="text-sm md:text-base font-bold text-[#183B38] mb-2">
                                        {item.title}
                                    </h3>

                                    <p className="text-[11px] md:text-xs text-gray-500 leading-6">
                                        {item.description}
                                    </p>

                                    <div className="flex justify-end mt-2">
                                        <LuArrowUpRight
                                            size={17}
                                            className="text-[#0E6B66] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                                        />
                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </div>

        </section>
    );
}

export default WhyDreamlux;
