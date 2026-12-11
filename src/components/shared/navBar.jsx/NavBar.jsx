
import Link from "next/link";
import React from "react";

function NavBar() {
    const navItem =
        "rounded-lg px-4 py-3 transition-all duration-300 hover:bg-[#EAF2EF] hover:text-[#0E6B66] hover:-translate-y-0.5";

    const dropdownItem =
        "rounded-lg transition-all duration-200 hover:bg-[#EAF2EF] hover:text-[#0E6B66]";

    return (
        <header className="bg-white border-b border-[#EAF2EF] sticky top-0 z-50 shadow-sm">
            <div className="navbar max-w-7xl mx-auto px-4 min-h-[76px]">

                {/* Logo */}
                <div className="flex-1">
                    <Link href="/">
                        <div className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-lg bg-[#0E6B66] text-yellow-300 flex items-center justify-center text-2xl font-bold transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
                                D
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-[#0E6B66] leading-none">
                                    DreamLux
                                </h1>
                                <p className="text-[9px] tracking-[3px] text-gray-500">
                                    FURNISHED
                                </p>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex">
                    <ul className="menu menu-horizontal items-center gap-2 text-sm font-bold text-[#183B38]">

                        <li>
                            <Link href="/" className={navItem}>
                                হোম
                            </Link>
                        </li>

                        {/* Furniture Dropdown */}
                        <li>
                            <details>
                                <summary className={navItem}>
                                    ফার্নিচার
                                </summary>

                                <ul className="bg-white rounded-xl shadow-xl border border-[#EAF2EF] p-2 w-52 z-50 mt-2">
                                    <li>
                                        <Link href="/category/bed" className={dropdownItem}>বেড</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/sofa" className={dropdownItem}>সোফা</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/bedroom-set" className={dropdownItem}>বেডরুম সেট</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/almira" className={dropdownItem}>আলমারি</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/cabinet" className={dropdownItem}>ক্যাবিনেট</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/dining" className={dropdownItem}>ডাইনিং</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/dressing" className={dropdownItem}>ড্রেসিং টেবিল</Link>
                                    </li>
                                    <li>
                                        <Link href="/category/showcase" className={dropdownItem}>শোকেস</Link>
                                    </li>
                                </ul>
                            </details>
                        </li>

                        <li>
                            <Link href="/#collections" className={navItem}>
                                আমাদের কালেকশন
                            </Link>
                        </li>

                        <li>
                            <Link href="/#about" className={navItem}>
                                আমাদের সম্পর্কে
                            </Link>
                        </li>

                        <li>
                            <Link href="/#contact" className={navItem}>
                                যোগাযোগ
                            </Link>
                        </li>

                    </ul>
                </nav>

            </div>
        </header>
    );
}

export default NavBar;
