import fs from "fs/promises";
import path from "path";

import ProductCard from "@/components/shared/ProductCard/ProductCard";
import Title from "@/components/shared/titleSection/Title";
import SliderControls from "@/components/shared/SliderControls/SliderControls";

import { FaBed } from "react-icons/fa";
import getProducts from "@/utilities/getProducts";






async function ModernBed() {

    const products = await getProducts("bedproducts");

    console.log(products)

    return (
        <section id="bed" className="bg-[#EDF5F2] py-10 md:py-14">
            <div className="max-w-7xl mx-auto px-5">

                <Title
                    label="EXCLUSIVE COLLECTION"
                    title="আধুনিক ডিজাইনের বেড"
                    icon={FaBed}
                />

                <SliderControls
                    viewAllHref="/category/bed"
                    sliderId="bed-product-slider"
                />

                <div
                    id="bed-product-slider"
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
    );
}

export default ModernBed;