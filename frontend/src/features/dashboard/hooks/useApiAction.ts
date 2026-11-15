import { useState } from "react";

export default function useApiAction() {
    const [loading, setLoading] = useState(false);

    //Kjører en valgfri API funksjon, hvor paramter er gitt som en funksjon som returner et Prmoise
    async function execute(action: () => Promise<unknown>) {
        if (loading) return;

        setLoading(true);

        try {
            return await action();
        } finally {
            setLoading(false);
        }
    }

    return { loading, execute };
}