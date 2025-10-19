"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { ReportRequestModal } from "../components/report-request-modal";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card } from "../../components/ui/card";
import { Search, Calendar, Clock, ArrowRight, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { AIBusinessImage } from "../components/ai-business-image";
import { ClickableHint } from "@/components/ui/tooltip";
// Article types
interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  layer: string;
  priority: number;
  wordCount: number;
  readTime: string;
  tags: string[];
  published: boolean;
  publishDate?: string;
  author: string;
  excerpt: string;
  content?: string;
}

// 缓存配置
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5分钟缓存
const apiCache = new Map<string, CacheEntry<any>>();

const fetchWithCache = async (url: string, retries = 3): Promise<any> => {
  // 检查缓存
  const cached = apiCache.get(url);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  // 重试逻辑
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        // 缓存结果
        apiCache.set(url, { data, timestamp: Date.now() });
        return data;
      }
    } catch (error) {
      if (attempt === retries - 1) {
        throw error;
      }
      // 指数退避
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, attempt)));
    }
  }
};

const ARTICLES_PER_PAGE = 9;

export default function BlogPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<string[]>(["全部"]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setError(null);
        const [articlesData, categoriesData] = await Promise.all([
          fetchWithCache('/api/articles?type=published'),
          fetchWithCache('/api/articles?type=categories')
        ]);

        if (isMountedRef.current) {
          setArticles(articlesData.articles || []);
          setCategories(["全部", ...(categoriesData.categories || [])]);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error fetching articles:', error);
        if (isMountedRef.current) {
          setError('加载文章失败，请刷新重试');
          setLoading(false);
        }
      }
    };

    fetchArticles();
  }, []);

  // 防抖搜索处理
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);

    // 清除之前的定时器
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // 设置新的防抖定时器
    debounceTimeoutRef.current = setTimeout(() => {
      setDebouncedSearch(value);
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === "全部" || article.category === selectedCategory;
    const matchesSearch =
      debouncedSearch === "" ||
      article.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 当分类或搜索改变时，重置页码
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, debouncedSearch]);

  // 计算分页数据
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const endIndex = startIndex + ARTICLES_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

  const featuredArticle = articles.find((article) => article.priority === 1);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />

      {/* Blog Header */}
      <section className="pt-20 pb-8 px-4 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            {/* Left side - Title */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm lg:text-lg">GEO</span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold">
                  GEO AI <span className="text-purple-600">博客</span>
                </h1>
              </div>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mt-3 lg:mt-4">
                助力您成为AI搜索优化专家
                <br className="hidden sm:block" />
                让品牌在AI时代10倍增长！
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Search - Mobile First */}
          <div className="relative w-full mb-4 md:mb-0 md:hidden">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="搜索文章..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 text-sm"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-purple-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search - Desktop */}
            <div className="relative w-full md:w-64 hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="搜索文章..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && selectedCategory === "全部" && searchQuery === "" && (
        <section className="py-8 sm:py-12 px-4 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="overflow-hidden border-2 border-purple-200 shadow-xl">
                <div className="grid md:grid-cols-2 gap-0 group">
                  {/* Left side - Image */}
                  <div className="relative h-48 sm:h-64 md:h-auto overflow-hidden">
                    <AIBusinessImage
                      category={featuredArticle.category}
                      title={featuredArticle.title}
                      size="large"
                      className="transform transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Right side - Content */}
                  <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-white">
                    <div className="inline-block mb-3 sm:mb-4">
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 sm:px-4 rounded-full text-xs sm:text-sm font-semibold shadow-lg group-hover:shadow-xl transition-shadow">
                        特色 / {featuredArticle.category}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-3 sm:line-clamp-2">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed group-hover:text-gray-700 transition-colors text-sm sm:text-base line-clamp-3 sm:line-clamp-2">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                      <div className="flex items-center gap-2 group-hover:text-purple-600 transition-colors">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden xs:inline">{featuredArticle.publishDate || "2025年1月15日"}</span>
                        <span className="xs:hidden">1月15日</span>
                      </div>
                      <div className="flex items-center gap-2 group-hover:text-purple-600 transition-colors">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span>{featuredArticle.readTime}</span>
                      </div>
                    </div>

                    <ClickableHint hint="点击阅读完整文章">
                      <Button
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 w-fit group shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                        onClick={() => (window.location.href = `/blog/${featuredArticle.slug}`)}
                      >
                        阅读全文
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </ClickableHint>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* Article Grid */}
      <section className="py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-16 sm:py-20">
              <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-purple-200 to-blue-300 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-8 h-8 sm:w-12 sm:h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">正在加载文章...</h3>
              <p className="text-gray-600 text-sm sm:text-base">请稍候，我们正在准备最新的GEO内容</p>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 sm:w-12 sm:h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">未找到相关文章</h3>
              <p className="text-gray-600 text-sm sm:text-base">尝试其他关键词或浏览其他分类</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {paginatedArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="h-full"
                >
                  <ClickableHint hint="点击阅读此文章">
                    <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group transform hover:-translate-y-1 flex flex-col">
                      <div
                        onClick={() => (window.location.href = `/blog/${article.slug}`)}
                        className="h-full flex flex-col"
                      >
                      {/* Image */}
                      <div className="relative h-36 sm:h-40 md:h-48 overflow-hidden group">
                        <AIBusinessImage
                          category={article.category}
                          title={article.title}
                          size="medium"
                          className="transform transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* 悬停时的阅读指示器 - Hidden on mobile */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
                            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-2">
                              <span className="text-xs sm:text-sm font-medium text-gray-800">阅读文章</span>
                              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-800" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 sm:p-6 flex-1 flex flex-col">
                        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 group-hover:underline decoration-purple-600 underline-offset-4">
                          {article.title}
                        </h3>

                        <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3 flex-1 leading-relaxed">
                          {article.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                          {article.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 px-2 py-1 rounded-full border border-purple-200 hover:bg-purple-100 transition-colors"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Meta */}
                        <div className="flex items-center justify-between text-xs text-gray-500 pt-3 sm:pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-1 group-hover:text-purple-600 transition-colors">
                            <Calendar className="w-3 h-3" />
                            <span className="hidden xs:inline">{article.publishDate || "2025年1月15日"}</span>
                            <span className="xs:hidden">
                              {(article.publishDate || "2025年1月15日").replace('年', '/').replace('月', '/').replace('日', '')}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 group-hover:text-purple-600 transition-colors">
                            <Clock className="w-3 h-3" />
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    </Card>
                  </ClickableHint>
                </motion.div>
              ))}
            </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 sm:mt-16 flex items-center justify-center gap-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className={`p-2 sm:p-3 rounded-lg transition-all ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-purple-100 text-purple-600 hover:bg-purple-200 active:scale-95'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-1 sm:gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-2 sm:px-4 py-1 sm:py-2 rounded-lg font-medium text-sm sm:text-base transition-all ${
                          currentPage === page
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-95'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className={`p-2 sm:p-3 rounded-lg transition-all ${
                      currentPage === totalPages
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-purple-100 text-purple-600 hover:bg-purple-200 active:scale-95'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}

              {/* Page Info */}
              {totalPages > 1 && (
                <div className="mt-4 text-center text-xs sm:text-sm text-gray-500">
                  第 {currentPage} 页 / 共 {totalPages} 页 · 共 {filteredArticles.length} 篇文章
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
      <ReportRequestModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
