"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { EmailForm } from "./email-form";

interface CTAProps {
  onOpenModal: () => void;
}

export function CTA({ onOpenModal }: CTAProps) {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            想提前体验 GEO 智能曝光优化？
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            加入等待名单，成为首批体验者，获得优先诊断资格
          </p>

          <div className="space-y-6">
            {/* Email Form */}
            <EmailForm />

            {/* Divider */}
            <div className="flex items-center gap-4 max-w-md mx-auto">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="text-gray-500 text-sm">或</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* WeChat Button */}
            <Button
              size="lg"
              variant="outline"
              onClick={onOpenModal}
              className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg"
            >
              💬 直接添加微信咨询
            </Button>
          </div>

          <p className="text-sm text-gray-500 mt-8">
            免费获得品牌曝光诊断报告 · 无需信用卡
          </p>
        </motion.div>
      </div>
    </section>
  );
}
