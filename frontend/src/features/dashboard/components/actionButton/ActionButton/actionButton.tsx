import { LoaderCircle } from "lucide-react";
import useApiAction from "@/features/dashboard/hooks/useApiAction";

interface Props {
    action: () => Promise<unknown>;
    children: React.ReactNode;
    className?: string;
    disable: boolean
}

export default function ActionButton({ action, children, className, disable }: Props) {
    const { loading, execute } = useApiAction();

    return (
        <button
            onClick={() => execute(action)}
            disabled={loading || disable}
            className={className}
            
        >

            {/*Sjekker om loading state er true eller false. Hvis true returneres spinner ikon, hvis ikke returneres inneholdet til orignalknappen */}
            {loading ? (
                <LoaderCircle size={16} className="spinner" />
            ) : (
                children
            )}
        </button>
    );
}