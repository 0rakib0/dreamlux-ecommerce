
import React from 'react'
import { FaLayerGroup } from 'react-icons/fa'

function Title({ label = "EXPLORE CATEGORIES", title = "পছন্দের ক্যাটাগরি বেছে নিন", icon: Icon = FaLayerGroup }) {
    return (
        <div className="mb-7">
            <div className="flex items-center gap-2 my-6">
                <div className="flex-1 h-px bg-[#C9DCD5]" />
                <div className="w-8 h-[3px] rounded-full bg-[#0E6B66]" />
                <div className="w-2 h-2 rounded-full bg-[#0E6B66]" />
                <div className="flex-1 h-px bg-[#C9DCD5]" />
            </div>

            {/* Small Label */}
            <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-white text-[#0E6B66] shadow-sm flex items-center justify-center">
                    <Icon size={15} />
                </div>

                <p className="text-[11px] md:text-xs font-bold tracking-[2px] text-[#0E6B66]">
                    {label}
                </p>
            </div>

            {/* Main Title */}
            <h2 className="text-2xl md:text-3xl font-bold text-[#183B38]">
                {title}
            </h2>

            {/* Decorative Line */}
            <div className="flex items-center gap-1.5 mt-3">
                <div className="w-10 h-[3px] rounded-full bg-[#0E6B66]" />
                <div className="w-2 h-[3px] rounded-full bg-[#0E6B66]/40" />
            </div>

        </div>
    )
}

export default Title
