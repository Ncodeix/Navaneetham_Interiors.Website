"use client";

import { Home, Briefcase, User, Wrench, Mail, Bot } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { id: "hero", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "ai-tool", label: "AI Helper", icon: Bot },
  { id: "contact", label: "Contact", icon: Mail },
];

export function FloatingNav() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <TooltipProvider>
      <nav className="fixed top-1/2 -translate-y-1/2 right-4 z-50">
        <div className="flex flex-col items-center gap-4 p-2 rounded-full border border-primary/20 bg-background/30 backdrop-blur-md">
          {navItems.map((item) => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleScrollTo(item.id)}
                  className="p-2 rounded-full text-primary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                  aria-label={`Go to ${item.label} section`}
                >
                  <item.icon className="w-6 h-6" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </nav>
    </TooltipProvider>
  );
}
