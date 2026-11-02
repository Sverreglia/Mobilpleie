import type Order from "@/features/dashboard/types/Order";

export default async function getOrders(): Promise<Order[]> {
    const response = await fetch("http://localhost:8080/api/get/orders");

    if (!response.ok) {
        throw new Error(`Kunne ikke hente ordre. Status: ${response.status}`);
    }

    return response.json();
}