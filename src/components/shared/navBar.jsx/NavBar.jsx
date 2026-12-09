import Link from 'next/link'
import React from 'react'

function NavBar() {
  return (
    <>
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="navbar max-w-7xl mx-auto px-4 min-h-[76px]">
          <div className="flex-1">
            <Link href="/">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0E6B66] text-yellow-300 flex items-center justify-center text-2xl font-bold">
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

          <nav className="hidden lg:flex">
            <ul className="menu menu-horizontal items-center gap-1 text-sm font-bold text-[#0E6B66] ">

              <li>
                <Link href="/">হোম</Link>
              </li>

              {/* Furniture Dropdown */}
              <li>
                <details>
                  <summary>ফার্নিচার</summary>
                  <ul className="bg-white rounded-xl shadow-lg p-2 w-52 z-50">
                    <li><Link href="/category/bed">বেড</Link></li>
                    <li><Link href="/category/sofa">সোফা</Link></li>
                    <li><Link href="/category/bedroom-set">বেডরুম সেট</Link></li>
                    <li><Link href="/category/almira">আলমারি</Link></li>
                    <li><Link href="/category/cabinet">ক্যাবিনেট</Link></li>
                    <li><Link href="/category/dining">ডাইনিং</Link></li>
                    <li><Link href="/category/dressing">ড্রেসিং টেবিল</Link></li>
                    <li><Link href="/category/showcase">শোকেস</Link></li>
                  </ul>
                </details>
              </li>

              <li>
                <a href="#collections">আমাদের কালেকশন</a>
              </li>

              <li>
                <a href="#about">আমাদের সম্পর্কে</a>
              </li>

              <li>
                <a href="#contact">যোগাযোগ</a>
              </li>

            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export default NavBar