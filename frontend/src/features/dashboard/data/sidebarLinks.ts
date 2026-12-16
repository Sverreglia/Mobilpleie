import { House, Users, ShieldCheck, CalendarCheck } from "lucide-react"

const sidebarLinks = [
    {
        title: "Hjem",
        path: "/admin",
        icon: House,
        end: true
    },
    {
        title: "Bestillinger",
        path: "/admin/bestillinger",
        icon: CalendarCheck,
        end: false
    },
     {
        title: "Kunder",
        path: "/admin/kunder",
        icon: House,
        end: false
    },
     {
        title: "Vedlikehold",
        path: "/admin/maintanance",
        icon: ShieldCheck,
        end: false
    }

    
]

export default sidebarLinks;