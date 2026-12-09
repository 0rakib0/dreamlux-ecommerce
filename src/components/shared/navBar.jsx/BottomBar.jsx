
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FaHome,
  FaClipboardList,
  FaWhatsapp,
  FaInfoCircle,
  FaStar,
  FaQuestionCircle,
  FaShieldAlt,
  FaFileAlt,
} from "react-icons/fa";

import { HiMenuAlt2, HiX } from "react-icons/hi";

const navItems = [
  { name: "হোম", icon: <FaHome />, href: "/" },
  { name: "আমাদের পণ্য", icon: <FaClipboardList />, href: "/categories" },
  { name: "যোগাযোগ", icon: <FaWhatsapp />, href: "/contact" },
];

const moreItems = [
  { name: "আমাদের সম্পর্কে", icon: <FaInfoCircle />, href: "/about" },
  { name: "কাস্টমার রিভিউ", icon: <FaStar />, href: "/reviews" },
  { name: "সাধারণ জিজ্ঞাসা", icon: <FaQuestionCircle />, href: "/faq" },
  { name: "Privacy Policy", icon: <FaShieldAlt />, href: "/privacy-policy" },
  { name: "Terms & Conditions", icon: <FaFileAlt />, href: "/terms" },
];

export default function MobileBottomNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* More Popup Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* More Popup */}
      <div
        className={`fixed bottom-[60px] left-0 w-full z-50 lg:hidden px-3 transition-all duration-300 ease-out ${
          isOpen
            ? "translate-y-0 opacity-100 visible"
            : "translate-y-8 opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl p-5">

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#0E6B66]">
              আরো দেখুন
            </h3>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600"
              aria-label="Close menu"
            >
              <HiX size={20} />
            </button>
          </div>

          <div className="space-y-1">
            {moreItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl text-gray-700 hover:bg-[#EAF2EF] hover:text-[#0E6B66] transition"
              >
                <span className="text-lg text-[#0E6B66]">
                  {item.icon}
                </span>

                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 w-full bg-[#0E6B66] border-t border-white/10 z-[60] lg:hidden">
        <div className="grid grid-cols-4 max-w-lg mx-auto">

          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center justify-center py-2 text-white hover:bg-white/10 transition"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[12px] font-semibold">
                {item.name}
              </span>
            </Link>
          ))}

          {/* More Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex flex-col items-center justify-center py-2 text-white transition ${
              isOpen ? "bg-white/20" : "hover:bg-white/10"
            }`}
          >
            <span
              className={`text-xl transition-transform duration-300 ${
                isOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {isOpen ? <HiX /> : <HiMenuAlt2 />}
            </span>

            <span className="text-[12px] font-semibold">
              আরো দেখুন
            </span>
          </button>

        </div>
      </nav>
    </>
  );
}
