"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Sparkles, Users } from "lucide-react";

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureName: string;
  featureDescription: string;
  estimatedLaunch?: string;
}

export function ComingSoonModal({
  isOpen,
  onClose,
  featureName,
  featureDescription,
  estimatedLaunch = "2025年Q4"
}: ComingSoonModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [waitlistCount] = useState(Math.floor(Math.random() * 200) + 150); // 模拟150-350人

  const handleAddWechat = () => {
    // 标记为已完成
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gradient Background */}
              <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 opacity-10" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>

              <div className="relative p-8">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Badge */}
                <div className="flex justify-center mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                    <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
                    即将推出
                  </span>
                </div>

                {/* Content */}
                <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">
                  {featureName}
                </h2>
                <p className="text-gray-600 text-center mb-6 leading-relaxed">
                  {featureDescription}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-center gap-6 mb-6 py-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-purple-600" />
                    <span className="font-semibold text-gray-900">{waitlistCount}+</span>
                    <span className="text-gray-600">人已预约</span>
                  </div>
                  <div className="w-px h-6 bg-gray-300" />
                  <div className="text-sm">
                    <span className="text-gray-600">预计上线：</span>
                    <span className="font-semibold text-gray-900 ml-1">{estimatedLaunch}</span>
                  </div>
                </div>

                {!submitted ? (
                  <>
                    {/* WeChat QR Code Section */}
                    <div className="flex flex-col items-center gap-4">
                      <p className="text-sm text-gray-700 font-medium">
                        添加微信了解详情
                      </p>

                      <div className="relative w-40 h-40 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200">
                        <Image
                          src="/wechat_qr.jpg"
                          alt="WeChat QR Code"
                          width={160}
                          height={160}
                          className="rounded-lg object-cover"
                          priority
                        />
                      </div>

                      <p className="text-xs text-gray-500 text-center max-w-xs">
                        扫描二维码添加微信，我们会为您安排专属咨询和抢先体验
                      </p>

                      <button
                        onClick={handleAddWechat}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-3 rounded-xl transition-all shadow-lg hover:shadow-xl"
                      >
                        已添加微信
                      </button>
                    </div>

                    {/* Benefits */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <p className="text-xs text-gray-500 text-center">
                        💎 1对1 咨询 · 🎁 抢先体验资格 · 🚀 优先支持
                      </p>
                    </div>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: "spring" }}
                      >
                        ✓
                      </motion.div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">已添加微信！</h3>
                    <p className="text-gray-600">我们会尽快与您联系，为您提供详细信息</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
