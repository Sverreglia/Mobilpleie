import type Product from "@/features/dashboard/types/Product";

export async function getProducts(): Promise<Product[]> {
    const response = await fetch("http://localhost:8080/api/get/products");

    if (!response.ok) {
        throw new Error(`Kunne ikke hente ordre. Status: ${response.status}`);
    }

    return response.json();
}