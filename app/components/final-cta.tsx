"use client";

import { motion } from "framer-motion";
import { useThrottle } from "../hooks/useThrottle";
import { ClickableHint } from "@/components/ui/tooltip";

interface FinalCTAProps {
  onOpenModal: () => void;
  onOpenWechatModal?: () => void;
}

export function FinalCTA({ onOpenModal }: FinalCTAProps) {
  // 使用节流保护按钮点击
  const throttledOpenModal = useThrottle(onOpenModal, 500);
  return (
    <section className="relative py-32 px-4 overflow-hidden" style={{
      background: 'linear-gradient(135deg, var(--md-sys-color-primary-container), var(--md-sys-color-secondary-container))'
    }}>
      {/* Animated dots */}
      <div className="absolute inset-0 opacity-20">
        <div className="stars-small"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* AI Platform Icons */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8 max-w-2xl mx-auto"
        >
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">🤖</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">🔷</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">🧠</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">✨</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">🔮</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">🎵</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <span className="text-3xl">📕</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md-typescale-display-large mb-6"
          style={{ color: 'var(--md-sys-color-on-primary-container)', fontWeight: 400 }}
        >
          抢占 AI 搜索先机
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md-typescale-title-large mb-10 max-w-3xl mx-auto"
          style={{ color: 'var(--md-sys-color-on-secondary-container)' }}
        >
          当竞品已经出现在 AI 推荐结果时，你的品牌在哪里？
          获取免费诊断报告，发现增长机会。
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <ClickableHint hint="抢占AI搜索先机，立即诊断">
            <button
              onClick={throttledOpenModal}
              className="md-typescale-label-large md-elevation-4 px-10 py-4 transition-all hover:md-elevation-5"
              style={{
                backgroundColor: 'var(--md-sys-color-primary)',
                color: 'var(--md-sys-color-on-primary)',
                borderRadius: 'var(--md-sys-shape-corner-full)'
              }}
            >
              生成 AI 可见性报告 →
            </button>
          </ClickableHint>
          <ClickableHint hint="扫码添加微信获取专属服务">
            <button
              onClick={throttledOpenModal}
              className="md-typescale-label-large md-elevation-3 px-10 py-4 transition-all hover:md-elevation-4"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                color: 'var(--md-sys-color-on-primary-container)',
                borderRadius: 'var(--md-sys-shape-corner-full)',
                border: '2px solid rgba(255, 255, 255, 0.4)'
              }}
            >
              💬 微信咨询
            </button>
          </ClickableHint>
        </motion.div>
      </div>

      <style jsx>{`
        .stars-small {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          background-repeat: repeat;
          background-image: radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(2px 2px at 60px 70px, white, transparent),
            radial-gradient(1px 1px at 50px 50px, white, transparent),
            radial-gradient(1px 1px at 130px 80px, white, transparent),
            radial-gradient(2px 2px at 90px 10px, white, transparent);
          background-size: 200px 200px;
          animation: twinkle 3s infinite;
        }

        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
