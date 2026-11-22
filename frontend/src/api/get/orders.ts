const API_URL = import.meta.env.VITE_API_URL;

import type Order from "@/features/dashboard/types/Order";

export default async function getOrders(credentials: string): Promise<Order[]> {
    const response = await fetch(`${API_URL}/api/orders`, {
        method: "GET",
        headers: {
            Authorization: `Basic ${credentials}`,
        },
    });

    if (!response.ok) {
        throw new Error(`Kunne ikke hente ordre. Status: ${response.status}`);
    }
  
    return response.json();
}