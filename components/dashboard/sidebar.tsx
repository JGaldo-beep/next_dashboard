import Link from "next/link";
import { BarChart3, Instagram, Linkedin, Video } from "lucide-react";

const sidebarItems = [
    {
        title: "Summary",
        href: "/dashboard",
        icon: BarChart3,
    },
    {
        title: "TikTok",
        href: "/dashboard/tiktok",
        icon: Video,
    },
    {
        title: "Instagram",
        href: "/dashboard/instagram",
        icon: Instagram,
    },
    {
        title: "LinkedIn",
        href: "/dashboard/linkedin",
        icon: Linkedin,
    },
];

import { AuthButton } from "@/components/dashboard/auth-button";

export function Sidebar() {
    return (
        <div className="w-64 border-r bg-muted/40 min-h-screen flex flex-col">
            <div className="p-6 border-b">
                <h2 className="text-xl font-bold tracking-tight">Next Dashboard</h2>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {sidebarItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                    >
                        <item.icon className="h-4 w-4" />
                        {item.title}
                    </Link>
                ))}
            </nav>
            <div className="p-4 border-t">
                <AuthButton />
            </div>
        </div>
    );
}
