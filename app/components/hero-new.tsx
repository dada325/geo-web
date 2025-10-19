"use client";

import { motion } from "framer-motion";
import { useCallback } from "react";
import { SlotMachineLogos } from "./slot-machine-logos";
import { useThrottle } from "../hooks/useThrottle";
import { ClickableHint } from "@/components/ui/tooltip";

interface HeroNewProps {
  onOpenModal: () => void;
}

export function HeroNew({ onOpenModal }: HeroNewProps) {
  // 使用节流保护按钮点击，防止快速重复点击
  const throttledOpenModal = useThrottle(onOpenModal, 500);
  return (
    <section className="relative min-h-screen pt-16 overflow-hidden" style={{
      background: 'linear-gradient(to bottom, var(--md-sys-color-primary-container), var(--md-sys-color-surface))'
    }}>
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="stars-small"></div>
        <div className="stars-medium"></div>
        <div className="stars-large"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl mb-6"
            style={{
              color: 'var(--md-sys-color-on-primary-container)',
              fontWeight: 400,
              lineHeight: 1.2
            }}
          >
            掌握品牌在
            <br />
            <span className="inline-flex items-center gap-3 mt-2">
              <SlotMachineLogos />
              <span style={{ color: 'var(--md-sys-color-primary)' }}>
                AI 搜索
              </span>
            </span>
            中的真实表现
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md-typescale-body-large mb-10 max-w-4xl mx-auto"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            实时监测品牌在 20+ AI 平台的曝光表现，洞察竞品动态。
            基于数据优化内容策略，抢占 AI 时代的流量入口。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <ClickableHint hint="立即获取免费诊断报告">
              <button
                onClick={throttledOpenModal}
                className="md-typescale-label-large md-elevation-3 px-8 py-4 transition-all hover:md-elevation-4"
                style={{
                  backgroundColor: 'var(--md-sys-color-primary)',
                  color: 'var(--md-sys-color-on-primary)',
                  borderRadius: 'var(--md-sys-shape-corner-full)'
                }}
              >
                生成 AI 可见性报告
                <span className="ml-2">→</span>
              </button>
            </ClickableHint>
            <ClickableHint hint="点击与我们微信沟通">
              <button
                onClick={throttledOpenModal}
                className="md-typescale-label-large md-elevation-2 px-8 py-4 transition-all hover:md-elevation-3"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: 'var(--md-sys-color-on-primary-container)',
                  borderRadius: 'var(--md-sys-shape-corner-full)',
                  border: '1.5px solid rgba(255, 255, 255, 0.3)'
                }}
              >
                💬 微信咨询
              </button>
            </ClickableHint>
          </motion.div>

          {/* Hero Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16"
          >
            <div className="relative max-w-5xl mx-auto">
              {/* Main Dashboard Card */}
              <div className="md-elevation-3 p-8" style={{
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                borderRadius: 'var(--md-sys-shape-corner-extra-large)'
              }}>
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left side - Track AI Visibility */}
                  <div className="md-elevation-1 p-6" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                    borderRadius: 'var(--md-sys-shape-corner-large)'
                  }}>
                    <div className="md-typescale-label-small mb-4" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>竞品分析</div>
                    <h3 className="md-typescale-headline-small mb-6" style={{ color: 'var(--md-sys-color-on-surface)' }}>行业竞争态势</h3>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="text-sm text-gray-600">AI 搜索曝光对比</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">竞争对手 A</span>
                          <div className="flex-1 mx-3 bg-green-100 h-6 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full" style={{ width: 'var(--competitor-a-width, 0%)' }}></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">竞争对手 B</span>
                          <div className="flex-1 mx-3 bg-blue-100 h-6 rounded-full overflow-hidden">
                            <div className="bg-blue-400 h-full" style={{ width: 'var(--competitor-b-width, 0%)' }}></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">竞争对手 C</span>
                          <div className="flex-1 mx-3 bg-gray-100 h-6 rounded-full overflow-hidden">
                            <div className="bg-gray-300 h-full" style={{ width: 'var(--competitor-c-width, 0%)' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Multi-Platform Tracking */}
                  <div className="md-elevation-1 p-6" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                    borderRadius: 'var(--md-sys-shape-corner-large)'
                  }}>
                    <div className="md-typescale-label-small mb-4" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>多平台监测</div>
                    <h3 className="md-typescale-headline-small mb-6" style={{ color: 'var(--md-sys-color-on-surface)' }}>覆盖主流 AI 平台</h3>

                    {/* Platform list */}
                    <div className="w-full space-y-2">
                      <div className="flex items-center gap-3 text-sm p-2 rounded" style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}>
                        <img src="/logos/chatgpt.svg" alt="ChatGPT" className="w-6 h-6 object-contain" />
                        <span className="text-gray-600">ChatGPT</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm p-2 rounded" style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}>
                        <img src="/logos/hunyuan.png" alt="混元" className="w-6 h-6 object-contain" />
                        <span className="text-gray-600">混元</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm p-2 rounded" style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}>
                        <img src="/logos/gemini.png" alt="Gemini" className="w-6 h-6 object-contain" />
                        <span className="text-gray-600">Gemini</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm p-2 rounded" style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}>
                        <img src="/logos/deepseek.png" alt="DeepSeek" className="w-6 h-6 object-contain" />
                        <span className="text-gray-600">DeepSeek</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm p-2 rounded" style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}>
                        <img src="/logos/doubao.png" alt="豆包" className="w-6 h-6 object-contain" />
                        <span className="text-gray-600">豆包</span>
                      </div>
                      <div className="text-xs text-center mt-3" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                        + 15 个其他平台
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .stars-small,
        .stars-medium,
        .stars-large {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          background-repeat: repeat;
        }

        .stars-small {
          background-image: radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(2px 2px at 60px 70px, white, transparent),
            radial-gradient(1px 1px at 50px 50px, white, transparent),
            radial-gradient(1px 1px at 130px 80px, white, transparent),
            radial-gradient(2px 2px at 90px 10px, white, transparent);
          background-size: 200px 200px;
          animation: twinkle 3s infinite;
        }

        .stars-medium {
          background-image: radial-gradient(3px 3px at 100px 50px, white, transparent),
            radial-gradient(2px 2px at 150px 150px, white, transparent);
          background-size: 300px 300px;
          animation: twinkle 5s infinite;
        }

        .stars-large {
          background-image: radial-gradient(4px 4px at 75px 125px, white, transparent),
            radial-gradient(3px 3px at 250px 200px, white, transparent);
          background-size: 400px 400px;
          animation: twinkle 7s infinite;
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
