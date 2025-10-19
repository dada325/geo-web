"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { ChevronDown } from "lucide-react";
import { Tooltip, ClickableHint } from "@/components/ui/tooltip";
import { ComingSoonModal } from "./coming-soon-modal";

interface NavbarProps {
  onOpenModal: () => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [platformOpen, setPlatformOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [comingSoonModal, setComingSoonModal] = useState<{
    isOpen: boolean;
    featureName: string;
    featureDescription: string;
  }>({
    isOpen: false,
    featureName: "",
    featureDescription: "",
  });

  // 优化：缓存媒体查询结果，避免频繁调用 window.matchMedia()
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    setIsMobile(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  const handleComingSoonClick = (featureName: string, featureDescription: string) => {
    setComingSoonModal({
      isOpen: true,
      featureName,
      featureDescription,
    });
    setPlatformOpen(false);
    setResourcesOpen(false);
    setPricingOpen(false);
  };

  const closeAllMenus = useCallback(() => {
    setPlatformOpen(false);
    setResourcesOpen(false);
    setPricingOpen(false);
  }, []);

  // 优化：使用 useCallback 缓存事件处理器
  const handlePlatformMouseEnter = useCallback(() => {
    if (!isMobile) setPlatformOpen(true);
  }, [isMobile]);

  const handlePlatformMouseLeave = useCallback(() => {
    if (!isMobile) setPlatformOpen(false);
  }, [isMobile]);

  const handleResourcesMouseEnter = useCallback(() => {
    if (!isMobile) setResourcesOpen(true);
  }, [isMobile]);

  const handleResourcesMouseLeave = useCallback(() => {
    if (!isMobile) setResourcesOpen(false);
  }, [isMobile]);

  const handlePricingMouseEnter = useCallback(() => {
    if (!isMobile) setPricingOpen(true);
  }, [isMobile]);

  const handlePricingMouseLeave = useCallback(() => {
    if (!isMobile) setPricingOpen(false);
  }, [isMobile]);

  const handlePlatformClick = useCallback(() => {
    setPlatformOpen(prev => !prev);
    setResourcesOpen(false);
    setPricingOpen(false);
  }, []);

  const handleResourcesClick = useCallback(() => {
    setResourcesOpen(prev => !prev);
    setPlatformOpen(false);
    setPricingOpen(false);
  }, []);

  const handlePricingClick = useCallback(() => {
    setPricingOpen(prev => !prev);
    setPlatformOpen(false);
    setResourcesOpen(false);
  }, []);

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

          {/* Desktop & Mobile Navigation - Three Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Platform Button */}
            <div
              className="relative"
              onMouseEnter={handlePlatformMouseEnter}
              onMouseLeave={handlePlatformMouseLeave}
            >
              <ClickableHint hint="点击查看平台功能">
                <button
                  onClick={handlePlatformClick}
                  className="flex items-center gap-1 md:gap-2 text-xs md:text-base md-typescale-label-large py-2 px-2 md:px-4 rounded-full transition-all hover:shadow-md"
                  style={{
                    backgroundColor: platformOpen ? 'var(--md-sys-color-primary-container)' : 'var(--md-sys-color-surface-container-high)',
                    color: platformOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)',
                  }}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span className="hidden sm:inline">平台</span>
                  <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 transition-transform duration-200 ${platformOpen ? 'rotate-180' : ''}`} />
                </button>
              </ClickableHint>

              {/* Platform Dropdown - Desktop */}
              {platformOpen && (
                <div className="hidden md:block absolute top-full left-0 pt-2 z-50 dropdown-enter">
                  <div className="md-elevation-3 overflow-hidden w-80 max-h-[70vh] overflow-y-auto" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4 space-y-2">
                      <a
                        href="/ai-tracking"
                        onClick={closeAllMenus}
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
                      </a>

                      <button
                        onClick={() => handleComingSoonClick("内容优化", "AI 驱动的智能内容策略引擎。自动分析竞品内容，生成针对性优化建议，助您在 AI 搜索结果中脱颖而出。")}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                      >
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                          <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      </button>

                      <button
                        onClick={() => handleComingSoonClick("竞品审计", "全方位竞品追踪与对比分析系统。实时监控行业动态，洞察竞争对手策略，抢占 AI 搜索高地。")}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                      >
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      </button>

                      <button
                        onClick={() => handleComingSoonClick("API 接入", "企业级 API 解决方案。无缝对接现有营销系统，实现 GEO 数据自动化流转，打造智能化增长引擎。")}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
                      >
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Resources Button */}
            <div
              className="relative"
              onMouseEnter={handleResourcesMouseEnter}
              onMouseLeave={handleResourcesMouseLeave}
            >
              <ClickableHint hint="点击查看学习资源">
                <button
                  onClick={handleResourcesClick}
                  className="flex items-center gap-1 md:gap-2 text-xs md:text-base md-typescale-label-large py-2 px-2 md:px-4 rounded-full transition-all hover:shadow-md"
                  style={{
                    backgroundColor: resourcesOpen ? 'var(--md-sys-color-primary-container)' : 'var(--md-sys-color-surface-container-high)',
                    color: resourcesOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)',
                  }}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="hidden sm:inline">资源</span>
                  <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`} />
                </button>
              </ClickableHint>

              {/* Resources Dropdown - Desktop */}
              {resourcesOpen && (
                <div className="hidden md:block absolute top-full left-0 pt-2 z-50 dropdown-enter">
                  <div className="md-elevation-3 overflow-hidden w-72 max-h-[70vh] overflow-y-auto" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4 space-y-2">
                      <a href="/blog" onClick={closeAllMenus} className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <span className="text-xl">📝</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">博客</div>
                            <div className="text-xs text-gray-500">100+ GEO 策略文章</div>
                          </div>
                        </div>
                      </a>
                      <button onClick={() => handleComingSoonClick("客户案例", "我们的客户案例正在整理中，敬请期待！添加微信咨询获取更多信息。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                            <span className="text-xl">👥</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">客户案例</div>
                            <div className="text-xs text-gray-500">真实落地效果展示</div>
                          </div>
                        </div>
                      </button>
                      <button onClick={() => handleComingSoonClick("帮助文档", "帮助文档正在编写中，敬请期待！如有疑问，添加微信咨询我们的团队。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                            <span className="text-xl">📚</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">帮助文档</div>
                            <div className="text-xs text-gray-500">产品指南与使用教程</div>
                          </div>
                        </div>
                      </button>
                      <button onClick={() => handleComingSoonClick("产品动态", "产品动态页面正在开发中，敬请期待！添加微信咨询了解最新的产品更新。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                            <span className="text-xl">✨</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">产品动态</div>
                            <div className="text-xs text-gray-500">新功能与版本更新</div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Pricing Button */}
            <div
              className="relative"
              onMouseEnter={handlePricingMouseEnter}
              onMouseLeave={handlePricingMouseLeave}
            >
              <ClickableHint hint="点击查看价格方案">
                <button
                  onClick={handlePricingClick}
                  className="flex items-center gap-1 md:gap-2 text-xs md:text-base md-typescale-label-large py-2 px-2 md:px-4 rounded-full transition-all hover:shadow-md"
                  style={{
                    backgroundColor: pricingOpen ? 'var(--md-sys-color-primary-container)' : 'var(--md-sys-color-surface-container-high)',
                    color: pricingOpen ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-surface)',
                  }}
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="hidden sm:inline">价格</span>
                  <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 transition-transform duration-200 ${pricingOpen ? 'rotate-180' : ''}`} />
                </button>
              </ClickableHint>

              {/* Pricing Dropdown - Desktop */}
              {pricingOpen && (
                <div className="hidden md:block absolute top-full left-0 pt-2 z-50 dropdown-enter">
                  <div className="md-elevation-3 overflow-hidden w-80 max-h-[70vh] overflow-y-auto" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    borderRadius: 'var(--md-sys-shape-corner-extra-large)'
                  }}>
                    <div className="p-4">
                      <a href="#pricing" onClick={closeAllMenus} className="block p-4 hover:bg-gray-50 rounded-lg transition-colors group">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-base text-gray-900 mb-1">查看价格方案</div>
                            <div className="text-xs text-gray-500 leading-relaxed">
                              灵活的定价选项，适合各种规模的企业。从免费试用到企业级方案。
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* CTA Button - Desktop only */}
            <ClickableHint hint="点击获取免费AI可见性报告">
              <button
                onClick={onOpenModal}
                className="hidden md:flex items-center md-typescale-label-large md-elevation-1 px-6 py-2.5 transition-all hover:md-elevation-2"
                style={{
                  backgroundColor: 'var(--md-sys-color-primary)',
                  color: 'var(--md-sys-color-on-primary)',
                  borderRadius: 'var(--md-sys-shape-corner-full)'
                }}
              >
                生成 AI 可见性报告
                <span className="ml-1">→</span>
              </button>
            </ClickableHint>
          </div>
        </div>
      </div>

      {/* Mobile Dropdowns - Full width under navbar */}
      {platformOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 z-40 shadow-lg dropdown-enter">
          <div className="md-elevation-3 overflow-hidden max-h-[70vh] overflow-y-auto" style={{
            backgroundColor: 'var(--md-sys-color-surface-container)',
            borderRadius: '0 0 var(--md-sys-shape-corner-extra-large) var(--md-sys-shape-corner-extra-large)'
          }}>
            <div className="p-4 space-y-2">
              <a
                href="/ai-tracking"
                onClick={closeAllMenus}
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
              </a>

              <button
                onClick={() => handleComingSoonClick("内容优化", "AI 驱动的智能内容策略引擎。自动分析竞品内容，生成针对性优化建议，助您在 AI 搜索结果中脱颖而出。")}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
              >
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              </button>

              <button
                onClick={() => handleComingSoonClick("竞品审计", "全方位竞品追踪与对比分析系统。实时监控行业动态，洞察竞争对手策略，抢占 AI 搜索高地。")}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
              >
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              </button>

              <button
                onClick={() => handleComingSoonClick("API 接入", "企业级 API 解决方案。无缝对接现有营销系统，实现 GEO 数据自动化流转，打造智能化增长引擎。")}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left"
              >
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                  <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resources Dropdown - Mobile */}
      {resourcesOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 z-40 shadow-lg dropdown-enter">
          <div className="md-elevation-3 overflow-hidden max-h-[70vh] overflow-y-auto" style={{
            backgroundColor: 'var(--md-sys-color-surface-container)',
            borderRadius: '0 0 var(--md-sys-shape-corner-extra-large) var(--md-sys-shape-corner-extra-large)'
          }}>
            <div className="p-4 space-y-2">
              <a href="/blog" onClick={closeAllMenus} className="block p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <span className="text-xl">📝</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-900">博客</div>
                    <div className="text-xs text-gray-500">100+ GEO 策略文章</div>
                  </div>
                </div>
              </a>
              <button onClick={() => handleComingSoonClick("客户案例", "我们的客户案例正在整理中，敬请期待！添加微信咨询获取更多信息。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <span className="text-xl">👥</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-900">客户案例</div>
                    <div className="text-xs text-gray-500">真实落地效果展示</div>
                  </div>
                </div>
              </button>
              <button onClick={() => handleComingSoonClick("帮助文档", "帮助文档正在编写中，敬请期待！如有疑问，添加微信咨询我们的团队。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <span className="text-xl">📚</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-900">帮助文档</div>
                    <div className="text-xs text-gray-500">产品指南与使用教程</div>
                  </div>
                </div>
              </button>
              <button onClick={() => handleComingSoonClick("产品动态", "产品动态页面正在开发中，敬请期待！添加微信咨询了解最新的产品更新。")} className="w-full block p-3 hover:bg-gray-50 rounded-lg transition-colors group text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                    <span className="text-xl">✨</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-900">产品动态</div>
                    <div className="text-xs text-gray-500">新功能与版本更新</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Dropdown - Mobile */}
      {pricingOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 z-40 shadow-lg dropdown-enter">
          <div className="md-elevation-3 overflow-hidden max-h-[70vh] overflow-y-auto" style={{
            backgroundColor: 'var(--md-sys-color-surface-container)',
            borderRadius: '0 0 var(--md-sys-shape-corner-extra-large) var(--md-sys-shape-corner-extra-large)'
          }}>
            <div className="p-4">
              <a href="#pricing" onClick={closeAllMenus} className="block p-4 hover:bg-gray-50 rounded-lg transition-colors group">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-base text-gray-900 mb-1">查看价格方案</div>
                    <div className="text-xs text-gray-500 leading-relaxed">
                      灵活的定价选项，适合各种规模的企业。从免费试用到企业级方案。
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop - Mobile only */}
      {(platformOpen || resourcesOpen || pricingOpen) && (
        <div
          className="md:hidden fixed inset-0 top-16 bg-black/20 z-30 backdrop-enter"
          onClick={closeAllMenus}
        />
      )}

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
