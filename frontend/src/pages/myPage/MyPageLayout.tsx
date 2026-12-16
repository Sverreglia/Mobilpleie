import { Outlet } from "react-router-dom";
import Sidebar from "@/features/dashboard/components/sidebar/sidebar";

import styles from "./styles.module.css";
import sidebarLinks from "./sidebarLinks";

export default function MyPageLayout() {
    return (
        <div className={styles.layout}>
            <Sidebar
            links={Object.values(sidebarLinks)}
            />

            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    );
}