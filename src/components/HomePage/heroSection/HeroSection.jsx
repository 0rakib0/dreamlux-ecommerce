
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

function HeroSection() {
    return (
        <section className="bg-[#EDF5F2]">
            <div className="max-w-[1440px] mx-auto px-3 md:px-5 pt-3">

                <div className="
                    relative w-full
                    h-[260px]
                    sm:h-[320px]
                    md:h-[400px]
                    lg:h-[470px]
                    xl:h-[500px]
                    overflow-hidden rounded-xl md:rounded-2xl
                ">

                    {/* Banner Image */}
                    <Image
                        src="/images/banner/hero-banner2.jpg"
                        alt="DreamLux Premium Furniture Collection"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />

                    {/* Gradient Overlay */}


                    {/* Content */}
                    <div className="absolute inset-0 flex items-end md:items-center p-5 md:p-10 lg:p-14">

                        <div className="max-w-xl text-white pb-2 md:pb-0">

                            <span className="inline-block text-[10px] md:text-xs font-semibold tracking-[0.2em] text-white mb-3">
                                DREAMLUX FURNISHED
                            </span>

                            <h1 className="text-lg sm:text-xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.3]">
                                আপনার স্বপ্নের ঘর,
                                <span className="block text-[#fadfa4]">
                                    পছন্দের ফার্নিচারে সাজুক।
                                </span>
                            </h1>

                            <p className="hidden sm:block text-sm md:text-base text-white mt-4 leading-7">
                                আপনার রুচি ও প্রয়োজন অনুযায়ী
                                তৈরি হোক পছন্দের ফার্নিচার।
                            </p>


                            <Link
                                href="#collections"
                                className="group relative inline-flex items-center gap-2 mt-5 md:mt-7
    bg-[#0E6B66] text-white text-xs md:text-sm font-semibold
    px-5 py-3 rounded-lg border border-white/80
    shadow-md shadow-[#0E6B66]/20
    overflow-hidden transition-all duration-300
    hover:bg-[#09534f] hover:shadow-lg hover:-translate-y-1"
                            >
                                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full
        bg-gradient-to-r from-transparent via-white/20 to-transparent
        transition-transform duration-700" />

                                <span className="relative">Explore Collection</span>

                                <LuArrowUpRight
                                    size={17}
                                    className="relative transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
