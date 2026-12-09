
import fs from "fs/promises";
import path from "path";

async function getProducts(params) {
    "use cache";

    const filePath = path.join(
        process.cwd(),
        "public",
        "data",
        "products",
        `${params}.json`
    );

    const file = await fs.readFile(filePath, "utf-8");

    return JSON.parse(file);
}

export default getProducts;