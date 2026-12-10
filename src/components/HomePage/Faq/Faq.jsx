
"use client";

import React, { useState } from "react";
import {
    LuPlus,
    LuMinus,
    LuMessageCircle,
    LuSparkles,
} from "react-icons/lu";

const faqs = [
    {
        question: "DreamLux-এ কি নিজের পছন্দমতো ফার্নিচার তৈরি করা যায়?",
        answer: "অবশ্যই! আপনার পছন্দ, ঘরের মাপ, প্রয়োজন ও ডিজাইন অনুযায়ী আমরা কাস্টম ফার্নিচার তৈরি করি। আপনার আইডিয়া বা রেফারেন্স ছবি আমাদের সঙ্গে শেয়ার করলেই আমরা পরামর্শ দিয়ে সহযোগিতা করব।",
    },
    {
        question: "ফার্নিচার তৈরি করতে কতদিন সময় লাগে?",
        answer: "ফার্নিচারের ডিজাইন, সাইজ ও কাজের ধরন অনুযায়ী সময় ভিন্ন হতে পারে। অর্ডার কনফার্ম করার আগে আমরা আপনাকে সম্ভাব্য প্রস্তুত ও ডেলিভারির সময় জানিয়ে দেব।",
    },
    {
        question: "ফার্নিচার তৈরিতে কী ধরনের Materials ব্যবহার করা হয়?",
        answer: "আমরা পণ্যের ধরন ও ডিজাইন অনুযায়ী মানসম্মত বোর্ড, কাঠ, হার্ডওয়্যার, ফ্যাব্রিক এবং প্রয়োজনীয় উপকরণ নির্বাচন করি। অর্ডারের আগে Materials সম্পর্কে বিস্তারিত আলোচনা করার সুযোগ রয়েছে।",
    },
    {
        question: "ফার্নিচারের জন্য কি Warranty সুবিধা রয়েছে?",
        answer: "পণ্য ও ব্যবহৃত উপকরণ অনুযায়ী Warranty সুবিধা ভিন্ন হতে পারে। কোন পণ্যে কী ধরনের Warranty প্রযোজ্য, তা অর্ডার কনফার্ম করার আগেই আপনাকে পরিষ্কারভাবে জানিয়ে দেওয়া হবে।",
    },
    {
        question: "কীভাবে অর্ডার করব এবং Delivery কীভাবে পাব?",
        answer: "প্রথমে আমাদের সঙ্গে যোগাযোগ করে আপনার পছন্দের ডিজাইন ও প্রয়োজন জানান। বিস্তারিত আলোচনা ও অর্ডার কনফার্ম হওয়ার পর আমরা ফার্নিচার তৈরি করে আপনার ঠিকানায় ডেলিভারির ব্যবস্থা করব।",
    },
];

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-[#EDF5F2] py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-5">

                {/* Section Heading */}
                <div className="text-center mb-10 md:mb-14">

                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-20 md:w-32 h-[4px] rounded-full bg-[#0E6B66]" />
                        <div className="w-5 h-[4px] rounded-full bg-[#0E6B66]/40" />
                    </div>

                    <span className="text-[#0E6B66] text-xs font-bold tracking-[0.2em]">
                        GOT QUESTIONS?
                    </span>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#183B38] mt-3">
                        আপনার মনে থাকা প্রশ্নগুলোর
                        <span className="text-[#0E6B66]"> উত্তর</span>
                    </h2>

                    <p className="text-gray-500 text-sm md:text-base mt-4 max-w-xl mx-auto leading-7">
                        DreamLux-এর ফার্নিচার, কাস্টমাইজেশন ও অর্ডার
                        সম্পর্কে প্রয়োজনীয় কিছু তথ্য জেনে নিন।
                    </p>
                </div>

                {/* FAQ Layout */}
                <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-8 lg:gap-14 items-start">

                    {/* Left Information */}
                    <div className="bg-[#0E6B66] rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">

                        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full border-[25px] border-white/5" />
                        <div className="absolute -right-5 -bottom-12 w-40 h-40 rounded-full border-[25px] border-white/5" />

                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-6">
                                <LuSparkles size={24} />
                            </div>

                            <span className="text-white/60 text-xs font-bold tracking-[0.18em]">
                                WE ARE HERE TO HELP
                            </span>

                            <h3 className="text-2xl md:text-3xl font-bold mt-3 leading-snug">
                                আপনার প্রশ্নের উত্তর দিতে আমরা প্রস্তুত।
                            </h3>

                            <p className="text-white/75 text-sm leading-7 mt-4">
                                আপনার পছন্দের ফার্নিচার নিয়ে কোনো প্রশ্ন
                                বা বিশেষ পরিকল্পনা থাকলে সরাসরি আমাদের
                                সঙ্গে কথা বলুন।
                            </p>

                            <a
                                href="https://wa.me/8801XXXXXXXXX"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white text-[#0E6B66] px-5 py-3 rounded-full text-sm font-bold mt-7 hover:bg-[#EDF5F2] transition-all"
                            >
                                <LuMessageCircle size={17} />
                                আমাদের সঙ্গে কথা বলুন
                            </a>
                        </div>
                    </div>

                    {/* Questions */}
                    <div className="space-y-3">
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={index}
                                    className={`bg-white rounded-xl border transition-all duration-300 ${
                                        isOpen
                                            ? "border-[#0E6B66]/30 shadow-md shadow-[#0E6B66]/5"
                                            : "border-[#DCE9E4] hover:border-[#0E6B66]/25"
                                    }`}
                                >
                                    <button
                                        onClick={() =>
                                            setActiveIndex(isOpen ? -1 : index)
                                        }
                                        className="w-full flex items-center justify-between gap-4 text-left p-4 md:p-5"
                                    >
                                        <div className="flex items-center gap-3 md:gap-4">
                                            <span
                                                className={`text-xs font-bold ${
                                                    isOpen
                                                        ? "text-[#0E6B66]"
                                                        : "text-gray-300"
                                                }`}
                                            >
                                                0{index + 1}
                                            </span>

                                            <span
                                                className={`text-sm md:text-base font-bold leading-6 ${
                                                    isOpen
                                                        ? "text-[#0E6B66]"
                                                        : "text-[#183B38]"
                                                }`}
                                            >
                                                {faq.question}
                                            </span>
                                        </div>

                                        <div
                                            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                                isOpen
                                                    ? "bg-[#0E6B66] text-white"
                                                    : "bg-[#EDF5F2] text-[#0E6B66]"
                                            }`}
                                        >
                                            {isOpen ? (
                                                <LuMinus size={17} />
                                            ) : (
                                                <LuPlus size={17} />
                                            )}
                                        </div>
                                    </button>

                                    <div
                                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                                            isOpen
                                                ? "grid-rows-[1fr]"
                                                : "grid-rows-[0fr]"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="text-gray-500 text-sm leading-7 pl-11 md:pl-[60px] pr-5 pb-5">
                                                {faq.answer}
                                            </p>
                                        </div>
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

export default FAQ;
