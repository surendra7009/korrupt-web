"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
    theme: Theme;
    resolvedTheme: "light" | "dark";
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("dark");
    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("dark");
    const [mounted, setMounted] = useState(false);

    // Get system preference
    const getSystemTheme = (): "light" | "dark" => {
        if (typeof window === "undefined") return "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    };

    // Apply theme to document
    const applyTheme = (newTheme: Theme) => {
        const root = document.documentElement;
        const resolved = newTheme === "system" ? getSystemTheme() : newTheme;

        // Remove both classes first
        root.classList.remove("light", "dark");
        // Add the current theme class
        root.classList.add(resolved);

        setResolvedTheme(resolved);
    };

    // Wrapper to set theme and apply it
    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        if (mounted) {
            applyTheme(newTheme);
            localStorage.setItem("korrupt-theme", newTheme);
        }
    };

    // Initialize theme from localStorage
    useEffect(() => {
        // Apply dark mode immediately to prevent flash
        document.documentElement.classList.add("dark");

        const savedTheme = localStorage.getItem("korrupt-theme") as Theme | null;
        const initialTheme = savedTheme || "dark";

        setThemeState(initialTheme);
        applyTheme(initialTheme);
        setMounted(true);
    }, []);

    // Listen for system theme changes when in system mode
    useEffect(() => {
        if (!mounted || theme !== "system") return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => {
            applyTheme("system");
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [theme, mounted]);

    // Prevent hydration mismatch by not rendering until mounted
    if (!mounted) {
        return (
            <ThemeContext.Provider value={{ theme: "dark", resolvedTheme: "dark", setTheme }}>
                <div style={{ visibility: "hidden" }}>
                    {children}
                </div>
            </ThemeContext.Provider>
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
