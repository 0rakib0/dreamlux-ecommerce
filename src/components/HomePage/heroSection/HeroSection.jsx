
import Image from 'next/image'

function HeroSection() {
  return (
    <section className="bg-[#EAF2EF]">
      <div className="max-w-7xl mx-auto ">

        <div className="relative w-full aspect-[16/9] md:aspect-[16/7] overflow-hidden">

          {/* Banner Image */}
          <Image
            src="/images/banner/home-banner.png"
            alt="DreamLux Furniture Collection"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />

          {/* Shop Button */}
          <a
            href="#collections"
            className="absolute z-10 bottom-3 left-3 md:bottom-10 md:left-10
            bg-[#0E6B66] hover:bg-[#09534f]
            text-white font-semibold
            text-sm md:text-base
            px-5 py-3 md:px-7 md:py-3.5
            rounded-lg transition-all duration-300"
          >
            Shop Now →
          </a>

        </div>
      </div>
    </section>
  )
}

export default HeroSection
