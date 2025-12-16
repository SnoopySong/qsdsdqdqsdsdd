import { motion } from "framer-motion";
import type { Person } from "@shared/schema";
import { SpecialEffects, getSpecialEffectClass } from "./SpecialEffects";
import { Star, GraduationCap, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PersonCardProps {
  person: Person;
  onClick?: () => void;
  size?: "small" | "large";
  averageRating?: number;
}

export function PersonCard({ person, onClick, size = "large", averageRating }: PersonCardProps) {
  const isLarge = size === "large";
  const initials = person.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const specialEffect = person.specialEffect as "theo" | "magata" | "fanny" | "gregoire" | null;
  const effectClass = getSpecialEffectClass(specialEffect);

  const getAvatarColor = () => {
    switch (specialEffect) {
      case "theo":
        return "bg-gradient-to-br from-yellow-300 to-yellow-500";
      case "magata":
        return "bg-gradient-to-br from-pink-300 to-purple-400";
      case "fanny":
        return "bg-gradient-to-br from-purple-700 to-purple-900";
      case "gregoire":
        return "bg-gradient-to-br from-primary to-secondary";
      default:
        return "bg-gradient-to-br from-muted to-muted-foreground/20";
    }
  };

  return (
    <motion.div
      className={`relative ${isLarge ? "w-full max-w-sm" : "w-full"}`}
      whileHover={onClick ? { y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
    >
      <div
        className={`relative bg-card rounded-3xl border border-card-border overflow-visible cursor-pointer ${
          isLarge ? "p-8" : "p-4"
        } ${effectClass}`}
        onClick={onClick}
        data-testid={`card-person-${person.id}`}
      >
        <SpecialEffects effect={specialEffect} />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            className={`${isLarge ? "w-32 h-32" : "w-16 h-16"} rounded-full ${getAvatarColor()} flex items-center justify-center border-4 border-background shadow-lg`}
            whileHover={{ scale: 1.05 }}
          >
            <span className={`${isLarge ? "text-3xl" : "text-lg"} font-bold text-white`}>
              {initials}
            </span>
          </motion.div>

          <h3 className={`mt-4 font-bold text-foreground text-center ${isLarge ? "text-2xl" : "text-base"}`}>
            {person.name}
          </h3>

          <Badge 
            variant="secondary" 
            className={`mt-2 ${isLarge ? "text-sm" : "text-xs"}`}
          >
            {person.role === "student" ? (
              <>
                <GraduationCap className="w-3 h-3 mr-1" />
                Eleve
              </>
            ) : (
              <>
                <Users className="w-3 h-3 mr-1" />
                Prof
              </>
            )}
          </Badge>

          {averageRating !== undefined && (
            <motion.div
              className="mt-3 flex items-center gap-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-lg text-foreground">
                {averageRating.toFixed(1)}
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
