"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface ReportRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportRequestModal({
  open,
  onOpenChange,
}: ReportRequestModalProps) {
  const [step, setStep] = useState<"form" | "wechat">("form");

  const handleReset = useCallback(() => {
    setStep("form");
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        {step === "form" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center">
                生成您的 AI 可见性报告
              </DialogTitle>
              <DialogDescription className="text-center text-base">
                填写以下信息，我们将为您手动生成详细的品牌 AI 曝光分析报告
              </DialogDescription>
            </DialogHeader>

            {/* WeChat QR Code Section */}
            <div className="flex flex-col items-center gap-3 mt-6 pb-6 border-b">
              <p className="text-sm text-gray-600">或直接扫码添加微信咨询</p>
              <div className="relative w-40 h-40 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
                <Image
                  src="/wechat_qr.jpg"
                  alt="WeChat QR Code"
                  width={160}
                  height={160}
                  className="rounded-lg object-cover"
                  priority
                />
              </div>
              <button
                type="button"
                onClick={() => setStep("wechat")}
                className="text-sm text-blue-600 hover:text-blue-700 underline"
              >
                查看大图
              </button>
            </div>

            {/* Tencent Survey Section */}
            <div className="flex flex-col items-center gap-4 mt-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-800 mb-1">
                  提交资料，快速得到结果
                </p>
                <p className="text-xs text-gray-500">
                  填写问卷即可快速获得 AI 可见性报告 腾讯问卷生成请稍等
                </p>
              </div>

              {/* Embedded Survey */}
              <iframe
                id="idy_frame"
                height="100%"
                width="100%"
                src="https://wj.qq.com/s2/24377673/ef49/"
                frameBorder="0"
                style={{ minHeight: "650px" }}
                allowFullScreen
                sandbox="allow-same-origin allow-scripts allow-modals allow-downloads allow-forms allow-popups"
              />
            </div>

            {/* Action Button */}
            <div className="flex gap-3 pt-4 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1"
              >
                关闭
              </Button>
              <Button
                type="button"
                onClick={() => setStep("wechat")}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                查看微信咨询
              </Button>
            </div>
          </>
        )}

        {step === "wechat" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center">
                添加微信 · 获取专属报告
              </DialogTitle>
              <DialogDescription className="text-center">
                扫描二维码添加我们的微信，1对1获取详细分析报告
              </DialogDescription>
            </DialogHeader>

            <div className="py-6">
              <div className="flex justify-center mb-6">
                <div className="relative w-64 h-64 rounded-lg flex items-center justify-center">
                  <Image
                    src="/wechat_qr.jpg"
                    alt="WeChat QR Code"
                    width={240}
                    height={240}
                    className="rounded-lg"
                    priority
                  />
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-purple-900 mb-2">
                  💬 微信咨询优势：
                </h4>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>✓ 即时沟通，快速响应</li>
                  <li>✓ 1对1 专属服务</li>
                  <li>✓ 可详细讨论您的具体需求</li>
                  <li>✓ 获取更个性化的优化建议</li>
                </ul>
              </div>

              <p className="text-center text-sm text-gray-600 mb-6">
                扫码后请备注{" "}
                <span className="font-semibold text-blue-600">
                  "AI 可见性报告"
                </span>
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep("form")}
                  className="flex-1"
                >
                  返回表单
                </Button>
                <Button
                  onClick={() => onOpenChange(false)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  已添加微信
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
