import type React from "react";
import { LoaderCircle } from "lucide-react";

interface Props {
    loading: boolean;
    children: React.ReactNode;
    className: string;
}

export default function SubmitButton({loading, children, className}: Props) {
    return (
        <button
            type="submit"
            disabled={loading}
            className={className}
        >
        
            {loading ? (
                <LoaderCircle size={16} className="spinner"/>
            ) : (
                children
            )}



            
        </button>
    );
}