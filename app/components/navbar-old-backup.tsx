"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ComingSoonModal } from "./coming-soon-modal";

interface NavbarProps {
  onOpenModal: () => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [platformOpen, setPlatformOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [comingSoonModal, setComingSoonModal] = useState<{
    isOpen: boolean;
    featureName: string;
    featureDescription: string;
  }>({
    isOpen: false,
    featureName: "",
    featureDescription: "",
  });

  // 防止移动端菜单打开时页面滚动
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleComingSoonClick = (featureName: string, featureDescription: string) => {
    setComingSoonModal({
      isOpen: true,
      featureName,
      featureDescription,
    });
    setPlatformOpen(false);
    setResourcesOpen(false);
    setPricingOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 md-elevation-2" style={{ backgroundColor: 'var(--md-sys-color-surface-container-low)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 md:w-10 md:h-10 md-elevation-1 flex items-center justify-center" style={{
              backgroundColor: 'var(--md-sys-color-primary-container)',
              borderRadius: 'var(--md-sys-shape-corner-medium)'
            }}>
              <span className="text-sm md:text-base font-bold" style={{ color: 'var(--md-sys-color-on-primary-container)' }}>GEO</span>
            </div>
            <span className="text-lg md:text-xl font-bold" style={{ color: 'var(--md-sys-color-on-surface)' }}>GEO AI</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {/* Platform Button */}
            <div
              className="relative"
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}
            >
              <button className="flex items-center gap-2 md-typescale-label-large py-2 px-4 rounded-full transition-all hover:shadow-md" style={{
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                color: 'var(--md-sys-color-on-surface)',
              }}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                平台
                <ChevronDown className="w-4 h-4" />
              </button>
              {platformOpen && (
                <div className="absolute top-full left-0 pt-2 w-80">
                  <div className="md-elevation-3 overflow-hidden" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4">
                      {/* AI 曝光监测 */}
                      <a
                        href="/ai-tracking"
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                      >
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm text-gray-900">AI 曝光监测</div>
                          <div className="text-xs text-gray-500">20+ AI 平台实时追踪</div>
                        </div>
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>

                      <div className="space-y-2 mt-2">
                        <button
                          onClick={() =>
                            handleComingSoonClick(
                              "内容优化",
                              "AI 驱动的智能内容策略引擎。自动分析竞品内容，生成针对性优化建议，助您在 AI 搜索结果中脱颖而出。"
                            )
                          }
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                        >
                          <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                            <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">内容优化</span>
                              <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                            </div>
                            <div className="text-xs text-gray-500">AI 驱动的策略建议</div>
                          </div>
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>

                        <button
                          onClick={() =>
                            handleComingSoonClick(
                              "竞品审计",
                              "全方位竞品追踪与对比分析系统。实时监控行业动态，洞察竞争对手策略，抢占 AI 搜索高地。"
                            )
                          }
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                        >
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">竞品审计</span>
                              <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                            </div>
                            <div className="text-xs text-gray-500">行业排名对比分析</div>
                          </div>
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>

                        <button
                          onClick={() =>
                            handleComingSoonClick(
                              "API 接入",
                              "企业级 API 解决方案。无缝对接现有营销系统，实现 GEO 数据自动化流转，打造智能化增长引擎。"
                            )
                          }
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                        >
                          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                            <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">API 接入</span>
                              <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                            </div>
                            <div className="text-xs text-gray-500">快速集成现有系统</div>
                          </div>
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Resources Button */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className="flex items-center gap-2 md-typescale-label-large py-2 px-4 rounded-full transition-all hover:shadow-md" style={{
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                color: 'var(--md-sys-color-on-surface)',
              }}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                资源
                <ChevronDown className="w-4 h-4" />
              </button>
              {resourcesOpen && (
                <div className="absolute top-full left-0 pt-2 w-72">
                  <div className="md-elevation-3 overflow-hidden" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4 space-y-2">
                      <a href="/blog" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <span className="text-xl">📝</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">博客</div>
                            <div className="text-xs text-gray-500">GEO 策略与行业洞察</div>
                          </div>
                        </div>
                      </a>
                      <a href="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                            <span className="text-xl">👥</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">客户案例</div>
                            <div className="text-xs text-gray-500">真实落地效果展示</div>
                          </div>
                        </div>
                      </a>
                      <a href="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                            <span className="text-xl">📚</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">帮助文档</div>
                            <div className="text-xs text-gray-500">产品指南与使用教程</div>
                          </div>
                        </div>
                      </a>
                      <a href="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                            <span className="text-xl">✨</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">产品动态</div>
                            <div className="text-xs text-gray-500">新功能与版本更新</div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Pricing Button */}
            <div
              className="relative"
              onMouseEnter={() => setPricingOpen(true)}
              onMouseLeave={() => setPricingOpen(false)}
            >
              <button className="flex items-center gap-2 md-typescale-label-large py-2 px-4 rounded-full transition-all hover:shadow-md" style={{
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                color: 'var(--md-sys-color-on-surface)',
              }}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                价格
                <ChevronDown className="w-4 h-4" />
              </button>
              {pricingOpen && (
                <div className="absolute top-full left-0 pt-2 w-80">
                  <div className="md-elevation-3 overflow-hidden" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4">
                      <a href="#pricing" className="block p-4 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-base text-gray-900 mb-1">查看价格方案</div>
                            <div className="text-xs text-gray-500 leading-relaxed">
                              灵活的定价选项，适合各种规模的企业。从免费试用到企业级方案，总有适合您的选择。
                            </div>
                            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--md-sys-color-primary)' }}>
                              <span>了解详情</span>
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation - Three Icon Buttons */}
          <div className="flex md:hidden items-center gap-1">
            {/* Platform Icon Button - Mobile */}
            <div className="relative">
              <button
                onClick={() => {
                  setMobilePlatformOpen(!mobilePlatformOpen);
                  setMobileResourcesOpen(false);
                  setPricingOpen(false);
                }}
                className="p-2 rounded-lg transition-colors"
                style={{
                  backgroundColor: mobilePlatformOpen ? 'var(--md-sys-color-primary-container)' : 'transparent',
                  color: mobilePlatformOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)'
                }}
                aria-label="平台"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </button>
            </div>

            {/* Resources Icon Button - Mobile */}
            <div className="relative">
              <button
                onClick={() => {
                  setMobileResourcesOpen(!mobileResourcesOpen);
                  setMobilePlatformOpen(false);
                  setPricingOpen(false);
                }}
                className="p-2 rounded-lg transition-colors"
                style={{
                  backgroundColor: mobileResourcesOpen ? 'var(--md-sys-color-primary-container)' : 'transparent',
                  color: mobileResourcesOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)'
                }}
                aria-label="资源"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </button>
            </div>

            {/* Pricing Icon Button - Mobile */}
            <div className="relative">
              <button
                onClick={() => {
                  setPricingOpen(!pricingOpen);
                  setMobilePlatformOpen(false);
                  setMobileResourcesOpen(false);
                }}
                className="p-2 rounded-lg transition-colors"
                style={{
                  backgroundColor: pricingOpen ? 'var(--md-sys-color-primary-container)' : 'transparent',
                  color: pricingOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)'
                }}
                aria-label="价格"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenModal}
              className="md-typescale-label-large md-elevation-1 px-6 py-2.5 transition-all hover:md-elevation-2"
              style={{
                backgroundColor: 'var(--md-sys-color-primary)',
                color: 'var(--md-sys-color-on-primary)',
                borderRadius: 'var(--md-sys-shape-corner-full)'
              }}
            >
              生成 AI 可见性报告
              <span className="ml-1">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menus */}
      <div className="md:hidden">
        {/* Platform Dropdown - Mobile */}
        {mobilePlatformOpen && (
          <div
            className="absolute top-16 left-0 right-0 z-40 shadow-lg border-t"
            style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
          >
            <div className="px-4 py-4 space-y-3 max-h-[70vh] overflow-y-auto">
              {/* AI 曝光监测 - Highlighted */}
              <button
                onClick={() => setMobilePlatformOpen(!mobilePlatformOpen)}
                className="w-full flex items-center justify-between py-3 px-4 rounded-lg transition-colors"
                style={{
                  backgroundColor: mobilePlatformOpen ? 'var(--md-sys-color-surface-container-high)' : 'transparent',
                  color: 'var(--md-sys-color-on-surface)'
                }}
              >
                <span className="md-typescale-title-medium">平台</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobilePlatformOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobilePlatformOpen && (
                <div className="pl-2 space-y-2">
                  {/* AI 曝光监测 - Mobile */}
                  <div className="p-4 rounded-lg" style={{
                    backgroundColor: 'var(--md-sys-color-primary-container)',
                  }}>
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 md-elevation-1 flex items-center justify-center flex-shrink-0" style={{
                        backgroundColor: 'var(--md-sys-color-primary)',
                        borderRadius: 'var(--md-sys-shape-corner-medium)'
                      }}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--md-sys-color-on-primary)' }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="md-typescale-title-small mb-1" style={{ color: 'var(--md-sys-color-on-primary-container)' }}>AI 曝光监测</h3>
                        <p className="md-typescale-body-small" style={{ color: 'var(--md-sys-color-on-primary-container)' }}>20+ AI 平台实时追踪</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">实时监控</span>
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">排名分析</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">竞品对比</span>
                    </div>
                    <a
                      href="/ai-tracking"
                      className="w-full md-typescale-label-large md-elevation-1 py-2.5 px-6 block text-center transition-all"
                      style={{
                        backgroundColor: 'var(--md-sys-color-primary)',
                        color: 'var(--md-sys-color-on-primary)',
                        borderRadius: 'var(--md-sys-shape-corner-full)'
                      }}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      开始监测
                    </a>
                  </div>

                  {/* Other Features - Mobile */}
                  <div className="space-y-2">
                    <button
                      onClick={() =>
                        handleComingSoonClick(
                          "内容优化",
                          "AI 驱动的智能内容策略引擎。自动分析竞品内容，生成针对性优化建议，助您在 AI 搜索结果中脱颖而出。"
                        )
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors"
                      style={{
                        backgroundColor: 'var(--md-sys-color-surface-container)',
                      }}
                    >
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">内容优化</span>
                          <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                        </div>
                        <div className="text-xs text-gray-500">AI 驱动的策略建议</div>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleComingSoonClick(
                          "竞品审计",
                          "全方位竞品追踪与对比分析系统。实时监控行业动态，洞察竞争对手策略，抢占 AI 搜索高地。"
                        )
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors"
                      style={{
                        backgroundColor: 'var(--md-sys-color-surface-container)',
                      }}
                    >
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">竞品审计</span>
                          <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                        </div>
                        <div className="text-xs text-gray-500">行业排名对比分析</div>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleComingSoonClick(
                          "API 接入",
                          "企业级 API 解决方案。无缝对接现有营销系统，实现 GEO 数据自动化流转，打造智能化增长引擎。"
                        )
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors"
                      style={{
                        backgroundColor: 'var(--md-sys-color-surface-container)',
                      }}
                    >
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">API 接入</span>
                          <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-medium rounded">即将推出</span>
                        </div>
                        <div className="text-xs text-gray-500">快速集成现有系统</div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Resources Section - Mobile */}
              <div className="space-y-2">
              <button
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="w-full flex items-center justify-between py-3 px-4 rounded-lg transition-colors"
                style={{
                  backgroundColor: mobileResourcesOpen ? 'var(--md-sys-color-surface-container-high)' : 'transparent',
                  color: 'var(--md-sys-color-on-surface)'
                }}
              >
                <span className="md-typescale-title-medium">资源</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileResourcesOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileResourcesOpen && (
                <div className="pl-2 space-y-2">
                  <a
                    href="/blog"
                    className="block p-3 rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="font-medium text-sm mb-1">📝 博客</div>
                    <div className="text-xs text-gray-500">GEO 策略与行业洞察</div>
                  </a>
                  <a
                    href="#"
                    className="block p-3 rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="font-medium text-sm mb-1">👥 客户案例</div>
                    <div className="text-xs text-gray-500">真实落地效果展示</div>
                  </a>
                  <a
                    href="#"
                    className="block p-3 rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="font-medium text-sm mb-1">📚 帮助文档</div>
                    <div className="text-xs text-gray-500">产品指南与使用教程</div>
                  </a>
                  <a
                    href="#"
                    className="block p-3 rounded-lg transition-colors"
                    style={{ backgroundColor: 'var(--md-sys-color-surface-container)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="font-medium text-sm mb-1">✨ 产品动态</div>
                    <div className="text-xs text-gray-500">新功能与版本更新</div>
                  </a>
                </div>
              )}
              </div>

              {/* Pricing Link - Mobile */}
              <a
                href="#pricing"
                className="block py-3 px-4 rounded-lg transition-colors"
                style={{
                  color: 'var(--md-sys-color-on-surface)'
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="md-typescale-title-medium">价格</span>
              </a>

              {/* CTA Button - Mobile */}
              <div className="pt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal();
                  }}
                  className="w-full md-typescale-label-large md-elevation-1 py-3 px-6 transition-all"
                  style={{
                    backgroundColor: 'var(--md-sys-color-primary)',
                    color: 'var(--md-sys-color-on-primary)',
                    borderRadius: 'var(--md-sys-shape-corner-full)'
                  }}
                >
                  生成 AI 可见性报告
                  <span className="ml-1">→</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Coming Soon Modal */}
      <ComingSoonModal
        isOpen={comingSoonModal.isOpen}
        onClose={() => setComingSoonModal({ ...comingSoonModal, isOpen: false })}
        featureName={comingSoonModal.featureName}
        featureDescription={comingSoonModal.featureDescription}
      />
    </nav>
  );
}
