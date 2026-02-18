import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../utils/cn';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  index?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({ 
  children, 
  className, 
  spotlightColor = "rgba(255, 255, 255, 0.15)",
  index = 0
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position relative to card (0 to 1)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Mouse position in pixels for spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tilt
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Calculate rotation based on mouse position
  // Reverted to gentle 7deg tilt
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;

    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;

    x.set(xPct);
    y.set(yPct);
    
    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    mouseX.set(0);
    mouseY.set(0); 
  };

  // Spotlight gradient
  const spotlightStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        type: "spring", 
        stiffness: 50, 
        damping: 20, 
        delay: index * 0.1 
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative group rounded-3xl border border-glass-border bg-glass backdrop-blur-md overflow-hidden",
        "hover:shadow-2xl hover:shadow-purple-500/10 transition-shadow duration-500",
        className
      )}
    >
      {/* Spotlight Effect Layer */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: spotlightStyle,
        }}
      />
      
      {/* Inner Content Layer (lifted slightly for 3D feel) */}
      <div 
        style={{ transform: "translateZ(20px)" }}
        className="relative h-full w-full p-5 md:p-8 flex flex-col"
      >
        {children}
      </div>
    </motion.div>
  );
};