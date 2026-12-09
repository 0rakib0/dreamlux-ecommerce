import React from 'react'

function Service() {

    const services = [
        ["🏭", "ফ্যাক্টরি ডাইরেক্ট", "সরাসরি কারখানা থেকে"],
        ["🛡️", "১০ বছরের ওয়ারেন্টি", "কাঠের ওয়ারেন্টি"],
        ["📐", "কাস্টম সাইজ", "আপনার প্রয়োজন অনুযায়ী"],
        ["✦", "প্রিমিয়াম ফিনিশিং", "যত্নসহকারে তৈরি"],
    ];

    return (

        <section className="bg-[#EDF5F2]">
            <div className="max-w-7xl mx-auto px-5 pt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">

                {services.map(([icon, title, subtitle]) => (
                    <div
                        key={title}
                        className="flex bg-white items-center gap-3 p-3 md:p-4 rounded-xl shadow-sm hover:shadow-md transition duration-300"
                    >
                        <div className="w-11 h-11 rounded-lg bg-[#EDF5F2] text-[#0E6B66] flex items-center justify-center text-xl shrink-0">
                            {icon}
                        </div>

                        <div>
                            <h4 className="font-bold text-sm text-[#0E6B66]">
                                {title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                                {subtitle}
                            </p>
                        </div>
                    </div>
                ))}

            </div>
        </section>

    )
}

export default Service