import React from 'react'
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import Title from "@/components/shared/titleSection/Title";
import SliderControls from "@/components/shared/SliderControls/SliderControls";
import getProducts from '@/utilities/getProducts';
import { MdOutlineBedroomChild } from "react-icons/md";


async function BedroomSet() {

    const products = await getProducts("bedproducts");

    return (
        <section id="bed" className="bg-[#EDF5F2] md:py-14">
            <div className="max-w-7xl mx-auto px-5">

                <Title
                    label="EXCLUSIVE COLLECTION"
                    title="সম্পূর্ণ বেডরুম কালেকশন"
                    icon={MdOutlineBedroomChild}
                />

                <SliderControls
                    viewAllHref="/category/bedroomset"
                    sliderId="bedroomset-product-slider"
                />

                <div
                    id="bedroomset-product-slider"
                    className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory"
                >
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default BedroomSet