
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import type Order from "@/features/dashboard/types/Order";
import Sidebar from "@/features/dashboard/components/sidebar/sidebar";
import getCustomerOrders from "@/features/myPage/api/get/getCustomerOrders";
import styles from "./styles.module.css";
import sidebarLinks from "./sidebarLinks";

export default function MyPageLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function login() {
            const params = new URLSearchParams(location.search);
            const token = params.get("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const data = await getCustomerOrders(token);

                setOrders(data);

                console.log("Ordrene er hentet:", data);

                navigate(location.pathname, { replace: true });

            } catch (error) {
                console.error("Kunne ikke hente ordre:", error);
            } finally {
                setLoading(false);
            }
        }

        login();
    }, [location.search, location.pathname, navigate]);

    return (
        <div className={styles.layout}>
            <Sidebar
                links={Object.values(sidebarLinks)}
                logout={() => console.log("halla")}
            />

            <main className={styles.main}>
                {loading ? (
                    <p>Laster...</p>
                ) : (
                    <Outlet context={{ orders }} />
                )}
            </main>
        </div>
    );
}
