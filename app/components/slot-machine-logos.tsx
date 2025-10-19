"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const logos = [
  { src: "/logos/chatgpt.svg", alt: "ChatGPT" },
  { src: "/logos/gemini.png", alt: "Gemini" },
  { src: "/logos/perplexity.png", alt: "Perplexity" },
  { src: "/logos/claude.png", alt: "Claude" },
  { src: "/logos/copilot.png", alt: "Copilot" },
  { src: "/logos/meta-ai.png", alt: "Meta AI" },
  { src: "/logos/hunyuan.png", alt: "腾讯混元" },
  { src: "/logos/deepseek.png", alt: "DeepSeek" },
  { src: "/logos/doubao.png", alt: "豆包" },
  { src: "/logos/wenxin.png", alt: "文心一言" },
  { src: "/logos/qwen.png", alt: "通义千问" },
  { src: "/logos/kimi.png", alt: "Kimi" },
];

export function SlotMachineLogos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpinning(true);
      setCurrentIndex((prev) => (prev + 1) % logos.length);
    }, 2500); // Change logo every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            duration: 0.4,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg p-2 md:p-3 flex items-center justify-center">
            <Image
              src={logos[currentIndex].src}
              alt={logos[currentIndex].alt}
              width={64}
              height={64}
              className="object-contain"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
