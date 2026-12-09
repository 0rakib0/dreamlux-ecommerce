import Title from '@/components/shared/titleSection/Title';
import React from 'react'

function CategorySection() {


    const categories = [
        { name: "বেড", icon: "🛏️", href: "#beds" },
        { name: "সোফা", icon: "🛋️", href: "#sofas" },
        { name: "বেডরুম সেট", icon: "🛏", href: "#bedroom-sets" },
        { name: "আলমিরা", icon: "🚪", href: "#almira" },
        { name: "ক্যাবিনেট", icon: "🗄️", href: "#cabinet" },
        { name: "ডাইনিং", icon: "🍽️", href: "#dining" },
        { name: "ড্রেসিং", icon: "🪞", href: "#dressing" },
        { name: "শোকেস", icon: "✨", href: "#showcase" },
    ];


    return (
        <section id="categories" className="max-w-7xl mx-auto px-5 py-10 md:py-14">

            {/* Title Section */}
            <Title></Title>

            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3 md:gap-4">
                {categories.map((category) => (
                    <a
                        key={category.name}
                        href={category.href}
                        className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white p-3 md:p-4 hover:border-[#0E6B66] hover:bg-[#F2F8F5] transition"
                    >
                        <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#EDF5F2] flex items-center justify-center text-2xl md:text-3xl group-hover:scale-110 transition">
                            {category.icon}
                        </span>
                        <span className="text-[11px] md:text-sm font-semibold text-gray-700 text-center">
                            {category.name}
                        </span>
                    </a>
                ))}
            </div>
        </section>
    )
}

export default CategorySection