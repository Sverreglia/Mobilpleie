import { useState } from "react";

//Funksjon som returnerer asynkrone funksjonen execute og state loading. Loading er satt til false, ved true kan denne brukes til å sette 
//knapper til disable mens execute kjøres. Når execute får et svar, settes loading til false.
export default function useApiAction() {
    const [loading, setLoading] = useState(false);

    //action er en prop av type funksjon som skal returnere et ukjent Promise. Dette gjør at funksjonen kan brukes av flere typer api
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