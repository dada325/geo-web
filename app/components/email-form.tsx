"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface FormData {
  email: string;
  phone?: string;
}

export function EmailForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      // Replace these with your actual EmailJS credentials
      // Get them from https://www.emailjs.com/
      await emailjs.send(
        'YOUR_SERVICE_ID',      // Replace with your service ID
        'YOUR_TEMPLATE_ID',     // Replace with your template ID
        {
          email: data.email,
          phone: data.phone || '未提供',
          message: `新的等待名单注册\n邮箱: ${data.email}\n电话: ${data.phone || '未提供'}`,
        },
        'YOUR_PUBLIC_KEY'       // Replace with your public key
      );

      setIsSuccess(true);
      reset();

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('提交失败，请稍后重试或直接添加微信联系我们');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex items-center justify-center gap-2 text-green-600 py-4">
        <CheckCircle2 className="w-5 h-5" />
        <p className="font-medium">已提交！我们将尽快联系您</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto"
    >
      <div className="flex-1">
        <Input
          {...register("email", {
            required: "请输入邮箱",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "邮箱格式不正确"
            }
          })}
          placeholder="输入邮箱"
          className="w-full"
          disabled={isSubmitting}
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="flex-1">
        <Input
          {...register("phone")}
          placeholder="手机号（选填）"
          className="w-full"
          disabled={isSubmitting}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
      >
        {isSubmitting ? "提交中..." : "加入名单"}
      </Button>
    </form>
  );
}
