"use client"; 

import Image from "next/image";
import { useState } from "react";

const product = {
  name: "কাস্টম বেড",
  model: "DL-102",
  price: 58000,
  oldPrice: 72000,
  rating: 4.8,
  reviews: 12,
  images: [
    "/images/products/BD-283.jpg",
    "/images/products/BD-285.jpg",
    "/images/products/BD-287.jpg",
    "/images/products/BD-292.jpg",
    "/images/products/BD-293.jpg",
    "/images/products/BD-296.jpg",
  ],
};

const fabrics = [
  { name: "কটন ফ্যাব্রিক", price: "৳ 37,000 / yard", color: "#D4C4B0" },
  { name: "ভেলভেট ফ্যাব্রিক", price: "৳ 35,000 / yard", color: "#164A48" },
];

const specifications = [
  ["বেডের সাইজ", "5ft x 7ft (কাস্টমাইজেবল)"],
  ["প্লাইউড", "18mm গর্জন (২ বোর্ড পেস্টিং)"],
  ["কাঠের ওয়ারেন্টি", "১০ বছর (শর্ত প্রযোজ্য)"],
  ["ফ্যাব্রিক", "কটন / ভেলভেট"],
  ["ডিজাইন", "মডার্ন ও ক্লাসিক"],
  ["রং", "আপনার পছন্দ অনুযায়ী"],
];

const relatedProducts = [
  {
    name: "সাধারণ বেড",
    model: "DL-101",
    price: "৫২,০০০",
    image: "/images/products/BD-283.jpg",
  },
  {
    name: "মডার্ন বেড",
    model: "DL-103",
    price: "৬৫,০০০",
    image: "/images/products/BD-283.jpg",
  },
  {
    name: "লাক্সারি বেড",
    model: "DL-104",
    price: "৬২,০০০",
    image: "/images/products/BD-283.jpg",
  },
  {
    name: "প্রিমিয়াম বেড",
    model: "DL-105",
    price: "৪৮,০০০",
    image: "/images/products/BD-283.jpg",
  },
];

const phone = "8801XXXXXXXXX";

function WhatsAppButton({ message, outline = false }) {
  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn rounded-lg w-full normal-case text-base ${
        outline
          ? "btn-outline border-[#0E6B66] text-[#0E6B66] hover:bg-[#0E6B66] hover:text-white"
          : "bg-[#0E6B66] hover:bg-[#09534f] text-white border-none"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .15 5.35.15 11.92c0 2.1.55 4.16 1.6 5.97L.05 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.48-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 1 1 8.37 4.62Z" />
      </svg>
      WhatsApp-এ কথা বলুন
    </a>
  );
}

function Header() {
  return (
    <>
      <div className="hidden md:block bg-[#075B54] text-white text-xs">
        <div className="max-w-7xl mx-auto px-5 py-2 flex justify-between">
          <span>🚚 সারা বাংলাদেশে ডেলিভারি সুবিধা</span>
          <span>🛡️ ১০ বছর কাঠের ওয়ারেন্টি</span>
          <span>✆ কাস্টম সাইজ ও ডিজাইন</span>
        </div>
      </div>

      <header className="bg-white border-b sticky top-0 z-50">
        <div className="navbar max-w-7xl mx-auto px-4 min-h-[76px]">
          <div className="flex-1">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-[#0E6B66] text-white flex items-center justify-center text-2xl font-bold">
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
            </a>
          </div>

          <nav className="hidden lg:flex">
            <ul className="menu menu-horizontal text-sm font-medium">
              <li><a href="#">হোম</a></li>
              <li><a href="#details">পণ্যের বিবরণ</a></li>
              <li><a href="#related">অন্যান্য পণ্য</a></li>
              <li><a href="#contact">যোগাযোগ</a></li>
            </ul>
          </nav>

          <div className="flex-none lg:hidden">
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost btn-circle">
                ☰
              </button>
              <ul tabIndex={0} className="menu dropdown-content bg-white rounded-box shadow-xl z-50 w-48 p-2">
                <li><a href="#">হোম</a></li>
                <li><a href="#details">পণ্যের বিবরণ</a></li>
                <li><a href="#related">অন্যান্য পণ্য</a></li>
                <li><a href="#contact">যোগাযোগ</a></li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function ServiceHighlights() {
  const services = [
    ["factory", "Factory Direct", "কারখানা থেকে সরাসরি"],
    ["shield", "10 Years Warranty", "কাঠের ওয়ারেন্টি"],
    ["ruler", "Custom Size", "আপনার পছন্দ অনুযায়ী"],
    ["design", "Custom Design", "প্রিমিয়াম ফিনিশিং"],
  ];

  return (
    <section className="bg-[#EDF5F2] border-y border-[#e4efeb]">
      <div className="max-w-7xl mx-auto px-5 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(([icon, title, subtitle]) => (
          <div key={title} className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-white text-[#0E6B66] flex items-center justify-center text-xl">
              {icon === "factory" ? "🏭" :
               icon === "shield" ? "🛡️" :
               icon === "ruler" ? "📐" : "✦"}
            </div>
            <div>
              <h4 className="font-bold text-sm">{title}</h4>
              <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [activeImage, setActiveImage] = useState(0);
  const [fabric, setFabric] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [openFaq, setOpenFaq] = useState(0);

  const message = `আসসালামু আলাইকুম। আমি ${product.name} (${product.model}) সম্পর্কে জানতে চাই। ফ্যাব্রিক: ${fabrics[fabric].name}, পরিমাণ: ${quantity}টি।`;

  const tabs = [
    ["description", "পণ্যের বিবরণ"],
    ["specification", "স্পেসিফিকেশন"],
    ["delivery", "ডেলিভারি ও পেমেন্ট"],
    ["reviews", `রিভিউ (${product.reviews})`],
    ["faq", "FAQ"],
  ];

  const faqs = [
    ["কত দিনে ডেলিভারি পাব?", "ডিজাইন ও অর্ডারের পরিমাণ অনুযায়ী ডেলিভারির সময় নির্ধারণ করা হবে।"],
    ["নিজের পছন্দ অনুযায়ী সাইজ করা যাবে?", "হ্যাঁ, আপনার রুম ও প্রয়োজন অনুযায়ী সাইজ এবং ডিজাইন কাস্টমাইজ করা যাবে।"],
    ["কাঠের ওয়ারেন্টি কত বছর?", "এই পণ্যে ১০ বছরের কাঠের ওয়ারেন্টি রয়েছে, শর্ত প্রযোজ্য।"],
  ];

  return (
    <main className="min-h-screen bg-[#F8FAF9] text-[#183B38]">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 py-4 text-xs text-gray-500">
        <a href="#" className="hover:text-[#0E6B66]">হোম</a>
        <span className="mx-2">›</span>
        <span>বেড</span>
        <span className="mx-2">›</span>
        <span className="text-[#0E6B66]">{product.name} - মডেল {product.model}</span>
      </div>

      {/* Product Main Section */}
      <section className="max-w-7xl mx-auto px-5 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-10">

          {/* Gallery */}
          <div>
            <div className="relative aspect-[1.1/1] bg-[#ECEBE7] rounded-lg overflow-hidden">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 badge bg-[#0E6B66] border-none text-white py-3 px-3">
                বেস্ট সেলার
              </span>
              <button
                onClick={() => setActiveImage((activeImage - 1 + product.images.length) % product.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-white border-none"
                aria-label="Previous image"
              >
                ‹
              </button>
              <button
                onClick={() => setActiveImage((activeImage + 1) % product.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-white border-none"
                aria-label="Next image"
              >
                ›
              </button>
              <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded">
                {activeImage + 1} / {product.images.length}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-2 mt-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(index)}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 ${
                    activeImage === index ? "border-[#0E6B66]" : "border-transparent"
                  }`}
                >
                  <Image src={image} alt={`${product.name} ${index + 1}`} fill sizes="100px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="pt-1">
            <p className="text-xs text-gray-500 mb-2">বেড</p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#124A45]">
              {product.name} - মডেল {product.model}
            </h1>

            <div className="flex items-center gap-2 mt-3">
              <span className="text-[#F3A51C] tracking-wide">★★★★★</span>
              <span className="text-xs text-gray-500">
                ({product.reviews}টি রিভিউ)
              </span>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <h2 className="text-3xl font-bold text-[#0E6B66]">
                ৳ {product.price.toLocaleString("en-IN")}
              </h2>
              <span className="text-sm text-gray-400 line-through">
                ৳ {product.oldPrice.toLocaleString("en-IN")}
              </span>
              <span className="badge bg-[#0E6B66] text-white border-none">
                -19%
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-7 mt-3">
              আপনার বেডরুমের জন্য আরামদায়ক এবং সুন্দর একটি কাস্টম বেড।
              প্রিমিয়াম মানের কাঠ, আধুনিক ডিজাইন এবং আপনার পছন্দ অনুযায়ী
              সাইজ ও ফিনিশিং।
            </p>

            <div className="space-y-3 mt-5 text-sm">
              <p>🛡️ ১০ বছর কাঠের ওয়ারেন্টি (শর্ত প্রযোজ্য)</p>
              <p>▣ ১৮mm গর্জন প্লাইউড (২ বোর্ড পেস্টিং)</p>
              <p>📐 কাস্টম সাইজ (আপনার পছন্দ অনুযায়ী)</p>
              <p>✦ প্রিমিয়াম ফিনিশিং ও টেকসই কাঠামো</p>
            </div>

            {/* Fabric */}
            <div className="mt-6">
              <h3 className="font-bold text-sm mb-3">ফ্যাব্রিক নির্বাচন</h3>
              <div className="grid grid-cols-2 gap-2">
                {fabrics.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => setFabric(index)}
                    className={`flex items-center gap-3 border rounded-lg p-3 text-left transition ${
                      fabric === index
                        ? "border-[#0E6B66] bg-[#F2F8F5]"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <span
                      className="w-10 h-10 rounded-md border border-gray-200 shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>
                      <span className="block font-semibold text-xs">{item.name}</span>
                      <span className="block text-xs text-gray-500 mt-1">{item.price}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-5">
              <span className="text-sm text-gray-600">পরিমাণ:</span>
              <div className="join border border-gray-200 rounded-lg">
                <button
                  className="btn btn-sm join-item bg-white border-none"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >−</button>
                <span className="px-4 flex items-center text-sm">{quantity}</span>
                <button
                  className="btn btn-sm join-item bg-white border-none"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
            </div>

            {/* CTA */}
            <div id="contact" className="mt-5 space-y-3">
              <WhatsAppButton message={message} />

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-300" />
                <span className="text-xs text-gray-500">অথবা</span>
                <div className="h-px flex-1 bg-gray-300" />
              </div>

              <WhatsAppButton message={`আমি ${product.name} (${product.model}) সম্পর্কে বিস্তারিত আলোচনা করতে চাই।`} outline />
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <ServiceHighlights />

      {/* Product Details */}
      <section id="details" className="max-w-7xl mx-auto px-5 py-10">
        <div className="tabs tabs-bordered overflow-x-auto flex-nowrap">
          {tabs.map(([id, title]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`tab whitespace-nowrap ${
                activeTab === id
                  ? "tab-active !text-[#0E6B66] !border-[#0E6B66] font-bold"
                  : ""
              }`}
            >
              {title}
            </button>
          ))}
        </div>

        <div className="py-7 min-h-[220px]">
          {activeTab === "description" && (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3">পণ্যের বিবরণ</h3>
                <p className="text-sm text-gray-600 leading-7">
                  DreamLux-এর এই কাস্টম বেড আপনার বেডরুমের সৌন্দর্য ও
                  আরামের কথা মাথায় রেখে তৈরি করা হয়েছে। প্রিমিয়াম
                  ম্যাটেরিয়াল, যত্নশীল ফিনিশিং এবং আপনার পছন্দ অনুযায়ী
                  ডিজাইন করার সুবিধা রয়েছে।
                </p>
                <ul className="text-sm text-gray-600 space-y-3 mt-5">
                  <li>✓ ১০ বছর কাঠের ওয়ারেন্টি</li>
                  <li>✓ ১৮mm গর্জন প্লাইউড</li>
                  <li>✓ কাস্টম সাইজ ও ডিজাইন</li>
                  <li>✓ প্রিমিয়াম ফিনিশিং</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">স্পেসিফিকেশন</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  {specifications.map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 text-sm border-b last:border-0 border-gray-100">
                      <span className="bg-[#F1F6F4] p-3 text-gray-600">{key}</span>
                      <span className="p-3">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "specification" && (
            <div className="max-w-2xl border rounded-lg overflow-hidden">
              {specifications.map(([key, value]) => (
                <div key={key} className="grid grid-cols-2 border-b last:border-0 text-sm">
                  <span className="p-4 bg-[#F1F6F4]">{key}</span>
                  <span className="p-4">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="max-w-2xl space-y-4 text-sm text-gray-600 leading-7">
              <p><b>ডেলিভারি:</b> অর্ডার কনফার্ম করার পর প্রোডাকশন ও ডেলিভারির সময় জানানো হবে।</p>
              <p><b>পেমেন্ট:</b> অর্ডারের শর্ত ও পেমেন্টের বিস্তারিত WhatsApp-এ আলোচনা করুন।</p>
              <p><b>কাস্টমাইজেশন:</b> সাইজ, রং ও ফ্যাব্রিক পরিবর্তনের সুযোগ রয়েছে।</p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <h3 className="font-bold text-lg">কাস্টমার রিভিউ</h3>
              <p className="text-gray-500 text-sm mt-3">এই পণ্যের রিভিউ এখানে দেখানো হবে।</p>
            </div>
          )}

          {activeTab === "faq" && (
            <div className="max-w-3xl space-y-2">
              {faqs.map(([question, answer], index) => (
                <div key={question} className="collapse collapse-arrow border border-gray-200 rounded-lg">
                  <input
                    type="checkbox"
                    checked={openFaq === index}
                    onChange={() => setOpenFaq(openFaq === index ? -1 : index)}
                  />
                  <div className="collapse-title font-semibold text-sm">
                    {question}
                  </div>
                  <div className="collapse-content text-sm text-gray-600">
                    {answer}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Custom Design Banner */}
        <div className="rounded-xl overflow-hidden bg-[#EAF3EF] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <p className="text-xs tracking-widest text-[#0E6B66] font-bold">
              DREAMLUX FURNISHED
            </p>
            <h3 className="text-2xl md:text-3xl font-bold mt-3">
              আপনার স্বপ্নের বেড ডিজাইন করুন
            </h3>
            <p className="text-sm text-gray-600 mt-3">
              3D প্রিভিউ ও কাস্টম ডিজাইন সম্পর্কে আমাদের সাথে কথা বলুন।
            </p>
            <div className="mt-5">
              <WhatsAppButton message="আমি আমার পছন্দ অনুযায়ী কাস্টম বেড ডিজাইন করতে চাই।" />
            </div>
          </div>
          <div className="text-7xl">🛏️</div>
        </div>
      </section>

      {/* Related Products */}
      <section id="related" className="max-w-7xl mx-auto px-5 pb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl md:text-2xl font-bold">সম্পর্কিত পণ্য</h2>
          <a href="#" className="text-sm text-[#0E6B66] font-semibold">
            সব দেখুন →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {relatedProducts.map((item) => (
            <div key={item.model} className="card bg-white border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden">
              <figure className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </figure>
              <div className="card-body p-3">
                <p className="text-xs text-gray-400">{item.model}</p>
                <h3 className="font-bold text-sm">{item.name}</h3>
                <p className="text-[#0E6B66] font-bold">৳ {item.price}</p>
                <a href="#contact" className="btn btn-sm bg-[#0E6B66] text-white border-none mt-2">
                  বিস্তারিত জানুন
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#123B37] text-white py-8">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-4 items-center">
          <div>
            <h3 className="text-xl font-bold">DreamLux Furnished</h3>
            <p className="text-xs text-white/60 mt-1">
              আমরা ঘর নয়, স্বপ্ন সাজাই।
            </p>
          </div>
          <p className="text-xs text-white/60">
            © 2026 DreamLux Furnished. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
