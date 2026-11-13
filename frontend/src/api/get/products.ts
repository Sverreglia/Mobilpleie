const API_URL = import.meta.env.VITE_API_URL;

import type Product from "@/features/dashboard/types/Product";

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(`${API_URL}/api/get/products`);

    if (!response.ok) {
        throw new Error(`Kunne ikke hente ordre. Status: ${response.status}`);
    }

    return response.json();
}