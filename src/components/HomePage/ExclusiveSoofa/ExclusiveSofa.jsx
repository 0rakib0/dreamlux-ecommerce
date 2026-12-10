import React from 'react'
import ProductCard from "@/components/shared/ProductCard/ProductCard";
import Title from "@/components/shared/titleSection/Title";



import { LuSofa } from "react-icons/lu";
import getProducts from '@/utilities/getProducts';
import SliderControls from '@/components/shared/SliderControls/SliderControls';

async function ExclusiveSofa() {

    const products = await getProducts("bedproducts");

    return (
        <section id="bed" className="bg-[#EDF5F2] md:py-14">
            <div className="max-w-7xl mx-auto px-5">

                <Title
                    label="EXCLUSIVE COLLECTION"
                    title="আধুনিক সোফা কালেকশন"
                    icon={LuSofa}
                />

                <SliderControls
                    viewAllHref="/category/sofa"
                    sliderId="sofa-product-slider"
                />

                <div
                    id="sofa-product-slider"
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

export default ExclusiveSofa