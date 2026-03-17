"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import type React from "react";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LiquidMetalContainerProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export function LiquidMetalContainer({
  children,
  className,
  containerClassName,
}: LiquidMetalContainerProps) {
  const shaderRef = useRef<HTMLDivElement>(null);
  const shaderMount = useRef<any>(null);

  useEffect(() => {
    const styleId = "shader-canvas-style-exploded";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .shader-container-exploded canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
        }
      `;
      document.head.appendChild(style);
    }

    const loadShader = async () => {
      try {
        if (shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0.2,
              u_contour: 0.2,
              u_angle: 45,
              u_scale: 12,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            1.0, // increased speed
          );
        }
      } catch (error) {
        console.error("[LiquidMetalContainer] Failed to load shader:", error);
      }
    };

    loadShader();

    return () => {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, []);

  return (
    <div className={cn("relative p-[1px] overflow-hidden group shadow-2xl transition-all duration-300", containerClassName)}>
        {/* Fallback Animated Gradient */}
        <motion.div 
            animate={{
                backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                rotate: [0, 5, -5, 0],
            }}
            transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute inset-0 w-full h-full opacity-100"
            style={{ 
                background: 'linear-gradient(45deg, #00fbff, #3b82f6, #8b5cf6, #00fbff)',
                backgroundSize: '200% 200%',
                zIndex: 1
            }}
        />

        <div
            ref={shaderRef}
            className="shader-container-exploded absolute inset-0 w-full h-full pointer-events-none"
            style={{
                zIndex: 5
            }}
        />
        
        <div className={cn("relative bg-white z-10 w-full h-full flex items-center justify-center", className)}>
            {children}
        </div>
    </div>
  );
}
