import { useState } from "react";
import DashBoardStats from "@/features/dashboard/DashBoard";
import Login from "@/features/dashboard/components/Login/Login";

function Admin() {
    const [credentials, setCredentials] = useState<string | null>(
        () => sessionStorage.getItem("adminCredentials")
    );

    function handleLogin(newCredentials: string) {
        sessionStorage.setItem("adminCredentials", newCredentials);
        setCredentials(newCredentials);
    }

    function handleLogout() {
        sessionStorage.removeItem("adminCredentials");
        setCredentials(null);
    }

    if (!credentials) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <>
            <button onClick={handleLogout}>
                Logg ut
            </button>

            <DashBoardStats cred={credentials} />
        </>
    );
}

export default Admin;