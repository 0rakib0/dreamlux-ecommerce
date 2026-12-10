
"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
    LuMessageCircle,
    LuArrowLeft,
    LuArrowRight,
} from "react-icons/lu";

const reviews = [
    {
        id: 1,
        name: "সন্তুষ্ট ক্লায়েন্ট",
        product: "Bedroom Set",
        platform: "WhatsApp",
        image: "/images/reviews/review-1.jpg",
    },
    {
        id: 2,
        name: "সন্তুষ্ট ক্লায়েন্ট",
        product: "Custom Sofa",
        platform: "Messenger",
        image: "/images/reviews/review-2.jpg",
    },
    {
        id: 3,
        name: "সন্তুষ্ট ক্লায়েন্ট",
        product: "Wardrobe",
        platform: "WhatsApp",
        image: "/images/reviews/review-3.jpg",
    },
    {
        id: 4,
        name: "সন্তুষ্ট ক্লায়েন্ট",
        product: "Cabinet",
        platform: "Messenger",
        image: "/images/reviews/review-4.jpg",
    },
    {
        id: 5,
        name: "সন্তুষ্ট ক্লায়েন্ট",
        product: "Sofa",
        platform: "WhatsApp",
        image: "/images/reviews/review-5.jpg",
    },
];

function Testimonial() {
    const sliderRef = useRef(null);

    const slide = (direction) => {
        if (!sliderRef.current) return;

        sliderRef.current.scrollBy({
            left: direction * sliderRef.current.clientWidth * 0.8,
            behavior: "smooth",
        });
    };

    return (
        <section className="bg-[#EDF5F2] py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-5">

                {/* Heading */}
                <div className="text-center mb-9 md:mb-12">

                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-20 md:w-32 h-[4px] rounded-full bg-[#0E6B66]" />
                        <div className="w-5 h-[4px] rounded-full bg-[#0E6B66]/40" />
                    </div>

                    <span className="text-[#0E6B66] text-xs font-bold tracking-[0.2em]">
                        CLIENT STORIES
                    </span>

                    <h2 className="text-2xl md:text-4xl font-bold text-[#183B38] mt-3">
                        আমাদের ক্লায়েন্টদের ভালোবাসা
                    </h2>

                    <p className="text-gray-500 text-sm md:text-base mt-3 max-w-xl mx-auto leading-7">
                        আমাদের কাজের সবচেয়ে বড় স্বীকৃতি হলো
                        সন্তুষ্ট ক্লায়েন্টদের অভিজ্ঞতা ও ভালোবাসা।
                    </p>
                </div>

                {/* Slider Controls */}
                <div className="hidden md:flex items-center justify-end gap-3 mb-5">

                    <button
                        onClick={() => slide(-1)}
                        aria-label="Previous reviews"
                        className="w-10 h-10 rounded-full bg-white border border-[#DCE9E4] text-[#0E6B66] flex items-center justify-center hover:bg-[#0E6B66] hover:text-white hover:border-[#0E6B66] transition-all"
                    >
                        <LuArrowLeft size={19} />
                    </button>

                    <button
                        onClick={() => slide(1)}
                        aria-label="Next reviews"
                        className="w-10 h-10 rounded-full bg-white border border-[#DCE9E4] text-[#0E6B66] flex items-center justify-center hover:bg-[#0E6B66] hover:text-white hover:border-[#0E6B66] transition-all"
                    >
                        <LuArrowRight size={19} />
                    </button>

                </div>

                {/* Review Slider */}
                <div
                    ref={sliderRef}
                    className="flex gap-5 md:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide pb-3"
                >
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="group flex-none w-[88%] sm:w-[47%] lg:w-[32%] snap-start"
                        >
                            <div className="h-full bg-white rounded-2xl p-4 md:p-5 border border-[#DCE9E4] hover:border-[#0E6B66]/30 hover:shadow-xl hover:shadow-[#0E6B66]/10 transition-all duration-300">

                                {/* Card Header */}
                                <div className="flex items-center justify-between mb-4">

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-[#EDF5F2] text-[#0E6B66] flex items-center justify-center">
                                            <LuMessageCircle size={20} />
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-[#183B38]">
                                                Client Feedback
                                            </h3>
                                            <p className="text-xs text-gray-400 mt-0.5">
                                                {review.product}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-[10px] font-semibold bg-[#EDF5F2] text-[#0E6B66] px-3 py-1.5 rounded-full">
                                        {review.platform}
                                    </span>
                                </div>

                                {/* Screenshot */}
                                <div className="relative bg-[#F8FBF9] rounded-xl overflow-hidden border border-[#E5EEEA] p-2">
                                    <div className="relative w-full aspect-[4/5]">
                                        <Image
                                            src={review.image}
                                            alt={`Client review for ${review.product}`}
                                            fill
                                            className="object-contain"
                                            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 47vw, 32vw"
                                        />
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between mt-4">
                                    <div>
                                        <h4 className="text-sm font-bold text-[#183B38]">
                                            {review.name}
                                        </h4>
                                        <p className="text-[11px] text-gray-400 mt-1">
                                            Real feedback, real experience
                                        </p>
                                    </div>

                                    <div className="w-9 h-9 rounded-full border border-[#DCE9E4] text-[#0E6B66] flex items-center justify-center group-hover:bg-[#0E6B66] group-hover:text-white group-hover:border-[#0E6B66] transition-all">
                                        <LuArrowRight size={17} />
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Text */}
                <div className="text-center mt-7">
                    <p className="text-sm text-[#52716B]">
                        প্রতিটি সন্তুষ্ট ক্লায়েন্ট আমাদের এগিয়ে যাওয়ার অনুপ্রেরণা।
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Testimonial;
