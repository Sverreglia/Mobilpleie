import { useState } from "react";

export default function useApiAction() {
    const [loading, setLoading] = useState(false);

    async function execute(action: () => Promise<unknown>) {
        if (loading) {
            return;
        }

        setLoading(true);

        try {
            return await action();
        } finally {
            setLoading(false);
        }
    }

    return { loading, execute };
}