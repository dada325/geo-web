"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroProps {
  onOpenModal: () => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="text-center py-20 px-4">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent"
      >
        AI时代，你的品牌在ChatGPT中被提及了吗？
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-gray-600 text-lg md:text-xl mb-8 max-w-3xl mx-auto"
      >
        我们帮你优化内容，提升10-30%可见度。
        <br />
        免费审计，付费优化，从今天开始领先。
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Button
          size="lg"
          onClick={onOpenModal}
          className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
        >
          📈 添加微信 · 立即加入等待名单
        </Button>
      </motion.div>
    </section>
  );
}
