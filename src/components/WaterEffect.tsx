import { motion } from "motion/react";
import { Builder } from '@builder.io/react';
import { WaterEffectProps } from "../types";

export const WaterEffect = ({
  color1 = "rgba(59, 130, 246, 0.2)", // blue-500/20
  color2 = "rgba(96, 165, 250, 0.1)", // blue-400/10
  opacity = 0.2,
  blur1 = 120,
  blur2 = 150,
  duration1 = 20,
  duration2 = 25,
}: Partial<WaterEffectProps>) => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden" 
      style={{ opacity }}
    >
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{ 
          backgroundColor: color1, 
          filter: `blur(${blur1}px)`,
          top: "10%", 
          left: "10%" 
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: duration1,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{ 
          backgroundColor: color2, 
          filter: `blur(${blur2}px)`,
          bottom: "10%", 
          right: "10%" 
        }}
        animate={{
          x: [0, -150, 50, 0],
          y: [0, 100, -50, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{
          duration: duration2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

Builder.registerComponent(WaterEffect, {
  name: 'WaterEffect',
  inputs: [
    { name: 'color1', type: 'color', defaultValue: 'rgba(59, 130, 246, 0.2)' },
    { name: 'color2', type: 'color', defaultValue: 'rgba(96, 165, 250, 0.1)' },
    { name: 'opacity', type: 'number', defaultValue: 0.2, min: 0, max: 1, step: 0.1 },
    { name: 'blur1', type: 'number', defaultValue: 120 },
    { name: 'blur2', type: 'number', defaultValue: 150 },
    { name: 'duration1', type: 'number', defaultValue: 20 },
    { name: 'duration2', type: 'number', defaultValue: 25 },
  ],
});
