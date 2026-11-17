import type Order from "@/features/dashboard/types/Order"

import {Calendar, Clock, CircleCheck, type LucideIcon} from "lucide-react";

interface StatType {
    title: string;
    value: number;
    icon: LucideIcon | null;
    color: string;
    symbol?: string;
}

export function calculateOrderStats(orders: Order[]) {
    const today = new Date();

    let stats = {
        revenue: 0,
        completedOrders: 0,
        upcomingOrders: 0,
        todaysOrder: 0,
    };
    
    orders.forEach((order) => {
        if (order.orderStatus == "completed") {
            stats.revenue+=order.price;
            stats.completedOrders+=1;
        } else if (order.orderStatus == "upcoming") {
            stats.upcomingOrders+=1;
        } 

        if (order.orderStatus === "upcoming" || new Date(order.appointmentAt).toDateString() === today.toDateString()) {
            stats.todaysOrder+=1;
        }

    }) 


    return stats;
}



export function createStatList(statisticks: ReturnType<typeof calculateOrderStats>): StatType[] {
        return [
        {
            title: "Dagens bestilling",
            value: statisticks.todaysOrder,
            icon: Calendar,
            color: "blue"
        },
        {
            title: "Kommende",
            value: statisticks.upcomingOrders,
            icon: Clock,
            color: "purple"
        },
        {
            title: "Fullførte",
            value: statisticks.completedOrders,
            icon: CircleCheck,
            color: "green"
        },
        {
            title: "Omsetning",
            value: statisticks.revenue,
            icon: null,
            color: "yellow",
            symbol: "Kr"
        },
        {
            title: "Utgifter",
            value: 0,
            icon: null,
            color: "yellow",
            symbol: "Kr"
        }
    ];
}






