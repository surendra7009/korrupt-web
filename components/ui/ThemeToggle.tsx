"use client";

import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeToggleProps {
    className?: string;
    showLabel?: boolean;
}

export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
    const { theme, resolvedTheme, setTheme } = useTheme();

    const toggleTheme = () => {
        // Cycle through: light -> dark -> system -> light
        if (theme === "light") {
            setTheme("dark");
        } else if (theme === "dark") {
            setTheme("system");
        } else {
            setTheme("light");
        }
    };

    const getIcon = () => {
        if (theme === "system") {
            return <Monitor className="w-5 h-5" />;
        }
        return resolvedTheme === "dark" ? (
            <Moon className="w-5 h-5" />
        ) : (
            <Sun className="w-5 h-5" />
        );
    };

    const getLabel = () => {
        if (theme === "system") return "System";
        return resolvedTheme === "dark" ? "Dark" : "Light";
    };

    return (
        <button
            onClick={toggleTheme}
            aria-label={`Current theme: ${getLabel()}. Click to change.`}
            className={`group relative flex items-center justify-center gap-2 transition-all duration-300 ${className}`}
        >
            <div className="relative w-10 h-10 flex items-center justify-center border border-border hover:border-foreground/50 hover:bg-accent transition-all">
                <div className="transition-transform duration-300 group-hover:scale-110">
                    {getIcon()}
                </div>
            </div>
            {showLabel && (
                <span className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
                    {getLabel()}
                </span>
            )}
        </button>
    );
}

// Compact version for mobile/condensed layouts
export function ThemeToggleCompact({ className = "" }: { className?: string }) {
    const { resolvedTheme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    return (
        <button
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            className={`relative w-12 h-6 rounded-full bg-muted border border-border transition-colors duration-300 ${className}`}
        >
            <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform duration-300 flex items-center justify-center ${resolvedTheme === "dark" ? "translate-x-6" : "translate-x-0.5"
                    }`}
            >
                {resolvedTheme === "dark" ? (
                    <Moon className="w-3 h-3 text-background" />
                ) : (
                    <Sun className="w-3 h-3 text-background" />
                )}
            </div>
        </button>
    );
}
