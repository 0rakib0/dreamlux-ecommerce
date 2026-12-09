"use client";

import Link from 'next/link';

function SliderControls({ viewAllHref, sliderId = "bed-product-slider" }) {

    const slide = (direction) => {
        const slider = document.getElementById(sliderId);

        if (!slider) return;

        slider.scrollBy({
            left: direction * slider.clientWidth * 0.78,
            behavior: "smooth",
        });
    };

    return (
        <div className="flex items-center justify-end gap-3 pb-4">

            <Link
                href={viewAllHref}
                className="group inline-flex items-center gap-2 text-xs md:text-sm font-bold text-[#0E6B66] whitespace-nowrap"
            >
                সবগুলো দেখুন
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                </span>
            </Link>

            <button
                onClick={() => slide(-1)}
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full bg-white text-[#0E6B66] shadow-sm hover:bg-[#0E6B66] hover:text-white transition"
                aria-label="আগের প্রোডাক্ট"
            >
                ‹
            </button>

            <button
                onClick={() => slide(1)}
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full bg-white text-[#0E6B66] shadow-sm hover:bg-[#0E6B66] hover:text-white transition"
                aria-label="পরের প্রোডাক্ট"
            >
                ›
            </button>

        </div>
    );
}

export default SliderControls;