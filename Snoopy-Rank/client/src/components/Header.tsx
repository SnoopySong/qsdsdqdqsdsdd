import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { ModeToggle } from "./ModeToggle";

interface HeaderProps {
  mode: "tinder" | "selection";
  onModeChange: (mode: "tinder" | "selection") => void;
}

export function Header({ mode, onModeChange }: HeaderProps) {
  return (
    <motion.header
      className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <SnoopyLogo />
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-foreground tracking-tight">
              SnoopyRank
            </h1>
            <span className="text-xs text-muted-foreground hidden sm:block">
              Notez vos amis !
            </span>
          </div>
        </motion.div>
        
        <ModeToggle mode={mode} onModeChange={onModeChange} />
        
        <ThemeToggle />
      </div>
    </motion.header>
  );
}

function SnoopyLogo() {
  return (
    <motion.div
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        className="text-foreground"
        aria-label="Snoopy logo"
      >
        <ellipse cx="20" cy="22" rx="10" ry="12" className="fill-current" />
        <ellipse cx="20" cy="12" rx="7" ry="6" className="fill-current" />
        <ellipse cx="24" cy="10" rx="5" ry="3" className="fill-current" />
        <circle cx="26" cy="9" r="1.5" className="fill-background" />
        <ellipse cx="12" cy="24" rx="3" ry="7" className="fill-current" />
        <ellipse cx="28" cy="24" rx="3" ry="7" className="fill-current" />
      </svg>
    </motion.div>
  );
}
