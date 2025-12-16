import { useState, useRef, useMemo, createRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TinderCard from "react-tinder-card";
import type { Person } from "@shared/schema";
import { PersonCard } from "./PersonCard";
import { ThumbsDown, Heart, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TinderModeProps {
  persons: Person[];
  onRate: (person: Person) => void;
}

export function TinderMode({ persons, onRate }: TinderModeProps) {
  const [currentIndex, setCurrentIndex] = useState(persons.length - 1);
  const [lastDirection, setLastDirection] = useState<string | null>(null);
  const currentIndexRef = useRef(currentIndex);
  const childRefs = useMemo(
    () =>
      Array(persons.length)
        .fill(0)
        .map(() => createRef<any>()),
    [persons.length]
  );

  const updateCurrentIndex = (val: number) => {
    setCurrentIndex(val);
    currentIndexRef.current = val;
  };

  const canSwipe = currentIndex >= 0;

  const swiped = (direction: string, person: Person, index: number) => {
    setLastDirection(direction);
    updateCurrentIndex(index - 1);
    
    if (direction === "right") {
      onRate(person);
    }
  };

  const outOfFrame = (name: string, idx: number) => {
    if (currentIndexRef.current >= idx) {
      childRefs[idx].current?.restoreCard();
    }
  };

  const swipe = async (dir: string) => {
    if (canSwipe && currentIndex < persons.length) {
      await childRefs[currentIndex].current?.swipe(dir);
    }
  };

  const goBack = async () => {
    if (currentIndex < persons.length - 1) {
      const newIndex = currentIndex + 1;
      updateCurrentIndex(newIndex);
      await childRefs[newIndex].current?.restoreCard();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="relative w-full max-w-sm h-[500px]">
        <AnimatePresence>
          {persons.map((person, index) => (
            <TinderCard
              ref={childRefs[index]}
              key={person.id}
              onSwipe={(dir) => swiped(dir, person, index)}
              onCardLeftScreen={() => outOfFrame(person.name, index)}
              preventSwipe={["up", "down"]}
              className="absolute w-full"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ 
                  scale: index === currentIndex ? 1 : 0.95 - (currentIndex - index) * 0.02,
                  opacity: index === currentIndex ? 1 : 0.7 - (currentIndex - index) * 0.1,
                  y: (currentIndex - index) * 10,
                }}
                className="touch-none"
              >
                <PersonCard person={person} size="large" />
              </motion.div>
            </TinderCard>
          ))}
        </AnimatePresence>

        {!canSwipe && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-foreground">C'est fini !</h3>
            <p className="text-muted-foreground mt-2">Tu as vu tout le monde</p>
            <Button
              variant="default"
              onClick={() => updateCurrentIndex(persons.length - 1)}
              className="mt-6"
              data-testid="button-restart-tinder"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Recommencer
            </Button>
          </motion.div>
        )}
      </div>

      <motion.div 
        className="flex items-center justify-center gap-6 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="outline"
            size="lg"
            onClick={() => swipe("left")}
            disabled={!canSwipe}
            className="w-16 h-16 rounded-full border-2 border-destructive text-destructive"
            data-testid="button-swipe-left"
          >
            <ThumbsDown className="w-7 h-7" />
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="ghost"
            size="icon"
            onClick={goBack}
            disabled={currentIndex >= persons.length - 1}
            className="w-12 h-12 rounded-full"
            data-testid="button-undo"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="outline"
            size="lg"
            onClick={() => swipe("right")}
            disabled={!canSwipe}
            className="w-16 h-16 rounded-full border-2 border-pink-500 text-pink-500"
            data-testid="button-swipe-right"
          >
            <Heart className="w-7 h-7" />
          </Button>
        </motion.div>
      </motion.div>

      {lastDirection && canSwipe && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-4 text-sm text-muted-foreground"
        >
          {lastDirection === "right" ? "Tu as aimé !" : "Suivant !"}
        </motion.p>
      )}
    </div>
  );
}
