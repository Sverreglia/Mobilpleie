import { useEffect, useState } from "react";
import type Order from "@/features/dashboard/types/Order";
import getOrders from "@/api/get/orders";

export default function useOrders(cred: string) {
    const [orders, setOrders] = useState<Order[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadOrders(cred: string) {
            try {
                const data = await getOrders(cred);
                setOrders(data);
            } catch (err) {
                setError("Kunne ikke hente ordre. Kontroller at adressen er riktig.");
            } finally {
                setLoading(false);
            }
        }

        loadOrders(cred);
    }, []);

    return { orders, setOrders, error, loading };
}