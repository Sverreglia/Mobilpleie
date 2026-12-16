import { Outlet } from "react-router-dom";
import Sidebar from "@/features/dashboard/components/sidebar/sidebar";

import styles from "./styles.module.css";

export default function MyPageLayout() {
    return (
        <div className={styles.layout}>
            <Sidebar
            
            />

            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    );
}