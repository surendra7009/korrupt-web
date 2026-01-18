"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    useEffect(() => {
        const isAuthenticated = localStorage.getItem("adminAuth") === "true";
        if (!isAuthenticated) {
            router.push("/admin/login");
        }
    }, [router]);

    return <>{children}</>;
}
