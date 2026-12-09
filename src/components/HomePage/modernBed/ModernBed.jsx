
"use client";

import Title from '@/components/shared/titleSection/Title';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';
import { FaBed } from 'react-icons/fa';

function ModernBed({
    id,
    eyebrow = "EXCLUSIVE COLLECTION",
    title = "আধুনিক ডিজাইনের বেড",
    images = [],
    viewAllHref = "#"
}) {

    const sliderRef = useRef(null);

    const slide = (direction) => {
        if (!sliderRef.current) return;

        sliderRef.current.scrollBy({
            left: direction * sliderRef.current.clientWidth * 0.78,
            behavior: "smooth",
        });
    };

    const bedImages = [
        "BD-283.jpg",
        "BD-285.jpg",
        "BD-287.jpg",
        "BD-292.jpg",
        "BD-293.jpg",
        "BD-296.jpg"
    ];

    const bedProducts = [
        {
            id: 1,
            name: "Luxury Modern Bed",
            image: bedImages[0],
            regularPrice: 85000,
            offerPrice: 72000,
            offerLabel: "১৫% ছাড়",
        },
        {
            id: 2,
            name: "Elegant Wooden Bed",
            image: bedImages[1],
            regularPrice: 95000,
            offerPrice: null,
        },
        {
            id: 3,
            name: "Premium Upholstered Bed",
            image: bedImages[2],
            regularPrice: 78000,
            offerPrice: 69000,
            offerLabel: "বিশেষ অফার",
        },
        {
            id: 4,
            name: "Contemporary King Bed",
            image: bedImages[3],
            regularPrice: 90000,
            offerPrice: null,
        },
        {
            id: 5,
            name: "Classic Luxury Bed",
            image: bedImages[4],
            regularPrice: 88000,
            offerPrice: 76000,
            offerLabel: "১২% ছাড়",
        },
        {
            id: 6,
            name: "Modern Designer Bed",
            image: bedImages[5],
            regularPrice: 82000,
            offerPrice: null,
        },
    ];

    return (
        <section id={id} className="bg-[#EDF5F2] py-10 md:py-14">
            <div className="max-w-7xl mx-auto px-5">

                {/* Section Title */}
                <Title
                    label={eyebrow}
                    subtitle="CURATED FOR YOUR HOME"
                    title={title}
                    highlight="আরাম, সৌন্দর্য ও আভিজাত্যের ছোঁয়া।"
                    icon={FaBed}
                />

                {/* Slider Header */}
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

                {/* Product Slider */}
                <div
                    ref={sliderRef}
                    className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >

                    {bedProducts.map((product, index) => {

                        const hasOffer =
                            product.offerPrice !== null &&
                            product.offerPrice !== undefined &&
                            product.offerPrice !== "";

                        return (
                            <a
                                href={product.href || "/details"}
                                key={product.id || product.image}
                                className="group min-w-[68%] sm:min-w-[42%] md:min-w-[31%] lg:min-w-[24%] snap-start"
                            >

                                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">

                                    {/* Product Image */}
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E7EFEB]">

                                        <Image
                                            src={`/images/products/${product.image}`}
                                            alt={product.name || `${title} ${index + 1}`}
                                            fill
                                            sizes="(max-width: 640px) 68vw, (max-width: 1024px) 42vw, 24vw"
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />

                                        {/* Offer Badge */}
                                        {hasOffer && (
                                            <span className="absolute top-3 left-3 bg-[#0E6B66] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                                                {product.offerLabel || "বিশেষ অফার"}
                                            </span>
                                        )}

                                        {/* Details Overlay */}
                                        {/* <div className="absolute bottom-3 right-3 bg-white/95 text-[#0E6B66] text-[10px] font-semibold px-3 py-2 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                            বিস্তারিত দেখুন →
                                        </div> */}

                                    </div>

                                    {/* Product Info */}
                                    <div className="p-3 md:p-4">

                                        <h3 className="font-bold text-sm md:text-base text-[#183B38] line-clamp-1">
                                            {product.name || `${title} — ডিজাইন ${String(index + 1).padStart(2, "0")}`}
                                        </h3>

                                        {/* Price + Details Button */}
                                        <div className="flex items-center justify-between gap-2 mt-3">

                                            <div className="flex items-center gap-1.5 min-w-0">
                                                {hasOffer ? (
                                                    <>
                                                        <span className="text-sm md:text-lg font-bold text-[#0E6B66] whitespace-nowrap">
                                                            ৳{product.offerPrice}
                                                        </span>

                                                        <span className="text-[10px] md:text-xs text-gray-400 line-through whitespace-nowrap">
                                                            ৳{product.regularPrice}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <span className="text-sm md:text-lg font-bold text-[#0E6B66] whitespace-nowrap">
                                                        ৳{product.regularPrice}
                                                    </span>
                                                )}
                                            </div>

                                            <a
                                                href={product.href || "/details"}
                                                className="shrink-0 text-[10px] md:text-xs font-semibold text-white bg-[#0E6B66] px-2.5 md:px-3 py-2 rounded-lg hover:bg-[#09534f] transition"
                                            >
                                                বিস্তারিত →
                                            </a>

                                        </div>

                                    </div>

                                </div>

                            </a>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

export default ModernBed;
