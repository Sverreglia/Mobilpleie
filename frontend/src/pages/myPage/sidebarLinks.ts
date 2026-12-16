import { Home, Car, UserRound, CalendarCheck, ShieldCheck } from "lucide-react";

const sidebarLinks = {
    home: { title: "Hjem", path: "/min-side", icon: Home, end: true },
    history: { title: "Historikk", path: "/min-side/historikk", icon: CalendarCheck, end: false },
    cars: { title: "Biler", path: "/min-side/biler", icon: Car, end: false },
    profile: { title: "Profil", path: "/min-side/profil", icon: UserRound, end: false },
    plan: {title: "Avtale", path: "/min-side/avtale", icon: ShieldCheck, end: false}
};

export default sidebarLinks;