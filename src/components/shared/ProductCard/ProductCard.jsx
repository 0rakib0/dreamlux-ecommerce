
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

function ProductCard({product}) {

    const hasOffer =
        product.offerPrice !== null &&
        product.offerPrice !== undefined &&
        product.offerPrice !== "";

    const formatPrice = (price) =>
        Number(price).toLocaleString("en-BD");

    return (
        <div className="group min-w-[68%] sm:min-w-[42%] md:min-w-[31%] lg:min-w-[24%] snap-start">

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">

                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-[#E7EFEB]">

                    <Image
                        src={`/images/products/${product.image}`}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 68vw, (max-width: 1024px) 42vw, 24vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Offer Badge */}
                    {hasOffer && (
                        <span className="absolute top-3 left-3 bg-[#0E6B66] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                            {product.offerLabel || "বিশেষ অফার"}
                        </span>
                    )}

                </div>

                {/* Product Info */}
                <div className="p-3 md:p-4">

                    <h3 className="font-bold text-sm md:text-base text-[#183B38] line-clamp-1">
                        {product.name}
                    </h3>

                    {/* Price + Details Button */}
                    <div className="flex items-center justify-between gap-2 mt-3">

                        <div className="flex items-center gap-1.5 min-w-0">

                            {hasOffer ? (
                                <>
                                    <span className="text-sm md:text-lg font-bold text-[#0E6B66] whitespace-nowrap">
                                        ৳{formatPrice(product.offerPrice)}
                                    </span>

                                    <span className="text-[10px] md:text-xs text-gray-400 line-through whitespace-nowrap">
                                        ৳{formatPrice(product.regularPrice)}
                                    </span>
                                </>
                            ) : (
                                <span className="text-sm md:text-lg font-bold text-[#0E6B66] whitespace-nowrap">
                                    ৳{formatPrice(product.regularPrice)}
                                </span>
                            )}

                        </div>

                        <Link
                            href={`/products/${product.slug}`}
                            className="shrink-0 text-[10px] md:text-xs font-semibold text-white bg-[#0E6B66] px-2.5 md:px-3 py-2 rounded-lg hover:bg-[#09534f] transition"
                        >
                            বিস্তারিত →
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;