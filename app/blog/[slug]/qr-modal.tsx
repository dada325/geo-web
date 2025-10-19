"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface QRModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QRModal({ open, onOpenChange }: QRModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            添加微信 · 获得优先诊断
          </DialogTitle>
          <DialogDescription className="text-center">
            扫描二维码添加我们的微信，开始您的 GEO 优化之旅
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center p-6">
          <div className="relative w-64 h-64 rounded-lg flex items-center justify-center">
            <Image
              src="/wechat_qr.svg"
              alt="WeChat QR Code"
              width={240}
              height={240}
              className="rounded-lg"
              priority
            />
          </div>
        </div>
        <p className="text-center text-sm text-gray-500 pb-2">
          扫码后请备注 <span className="font-semibold text-blue-600">"GEO诊断"</span>
        </p>
      </DialogContent>
    </Dialog>
  );
}
