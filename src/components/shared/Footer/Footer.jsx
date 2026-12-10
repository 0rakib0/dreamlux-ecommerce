
import Link from "next/link";
import {
    LuMapPin,
    LuPhone,
    LuMail,
    LuArrowUpRight,
} from "react-icons/lu";

function Footer() {
    return (
        <footer id="contact" className="bg-[#123B37] text-white mt-10">

            <div className="max-w-7xl mx-auto px-5 pt-12 pb-9">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-12">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <h3 className="text-2xl font-bold tracking-tight">
                            DreamLux<span className="text-[#8CCFC0]">.</span>
                        </h3>
                        <p className="text-sm text-white/60 mt-1">
                            Furnished
                        </p>

                        <p className="text-sm text-white/70 leading-7 mt-4 max-w-xs">
                            আমরা ঘর নয়, স্বপ্ন সাজাই।
                            আপনার পছন্দ ও রুচিতে তৈরি হোক
                            স্বপ্নের ফার্নিচার।
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold mb-5">Quick Links</h4>
                        <div className="flex flex-col gap-3 text-sm text-white/65">
                            <Link href="/" className="hover:text-[#8CCFC0] transition-colors">হোম</Link>
                            <Link href="/categories" className="hover:text-[#8CCFC0] transition-colors">ক্যাটাগরি</Link>
                            <Link href="/collections" className="hover:text-[#8CCFC0] transition-colors">কালেকশন</Link>
                            <Link href="/projects" className="hover:text-[#8CCFC0] transition-colors">আমাদের কাজ</Link>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-bold mb-5">Explore</h4>
                        <div className="flex flex-col gap-3 text-sm text-white/65">
                            <Link href="/about" className="hover:text-[#8CCFC0] transition-colors">আমাদের সম্পর্কে</Link>
                            <Link href="/reviews" className="hover:text-[#8CCFC0] transition-colors">ক্লায়েন্ট রিভিউ</Link>
                            <Link href="/faq" className="hover:text-[#8CCFC0] transition-colors">সাধারণ প্রশ্ন</Link>
                            <Link href="/contact" className="hover:text-[#8CCFC0] transition-colors">যোগাযোগ</Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-bold mb-5">Get In Touch</h4>

                        <div className="flex flex-col gap-4 text-sm text-white/65">
                            <div className="flex items-start gap-3">
                                <LuMapPin className="text-[#8CCFC0] mt-1 shrink-0" size={17} />
                                <span>Dhaka, Bangladesh</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <LuPhone className="text-[#8CCFC0] shrink-0" size={17} />
                                <span>+880 1XXXXXXXXX</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <LuMail className="text-[#8CCFC0] shrink-0" size={17} />
                                <span>info@dreamluxfurnished.com</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-white/10 mt-10 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">

                    <p className="text-xs text-white/45 text-center">
                        © 2026 DreamLux Furnished. All rights reserved.
                    </p>

                    <p className="text-xs text-white/50 flex items-center gap-1">
                        Crafted with care by
                        <span className="text-[#8CCFC0] font-semibold">DreamLux</span>
                        <LuArrowUpRight size={13} />
                    </p>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
