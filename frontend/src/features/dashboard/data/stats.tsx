import {
    Calendar,
    Clock,
    CircleCheck,
    type LucideIcon
} from "lucide-react";

interface StatType {
    title: string;
    value: number;
    icon: LucideIcon | null;
    color: string;
    symbol?: string;
}

const stats: StatType[] = [
    {
        title: "Dagens bestilling",
        value: 0,
        icon: Calendar,
        color: "blue"
    },
    {
        title: "Kommende",
        value: 2,
        icon: Clock,
        color: "purple"
    },
    {
        title: "Fullførte",
        value: 39,
        icon: CircleCheck,
        color: "green"
    },
    {
        title: "Omsetning",
        value: 72212,
        icon: null,
        color: "yellow",
        symbol: "Kr"
    },
    {
        title: "Utgifter",
        value: 5981,
        icon: null,
        color: "yellow",
        symbol: "Kr"
    }
];

export default stats;