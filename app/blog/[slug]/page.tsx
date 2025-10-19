"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { Navbar } from "../../components/navbar";
import { Footer } from "../../components/footer";
import { ReportRequestModal } from "../../components/report-request-modal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, Share2, BookmarkPlus } from "lucide-react";
import { motion } from "framer-motion";
import { ClickableHint } from "@/components/ui/tooltip";

// 简单缓存机制
const articleCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 10 * 60 * 1000; // 10分钟缓存

// Article type interface
interface Article {
  id: number;
  originalTitle: string;
  translatedTitle: string;
  slug: string;
  category: string;
  layer: string;
  priority: number;
  originalUrl: string;
  wordCount: number;
  targetReadTime: string;
  tags: string[];
  status: '待翻译' | '翻译中' | '已翻译' | '待发布' | '已发布';
  published: boolean;
  publishDate?: string;
  author: string;
  excerpt: string;
  content?: string;
}

// Enhanced Markdown parser for article content
function parseMarkdown(content: string): string {
  if (!content) return '';

  const lines = content.split('\n');
  let html = '';
  let inTable = false;
  let inList = false;
  let listType: 'ul' | 'ol' = 'ul';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // Handle headers
    if (line.startsWith('# ')) {
      if (inList) { html += '</ul>'; inList = false; }
      if (inTable) { html += '</table>'; inTable = false; }
      html += `<h1>${parseInlineFormatting(line.slice(2))}</h1>\n`;
    } else if (line.startsWith('## ')) {
      if (inList) { html += '</ul>'; inList = false; }
      if (inTable) { html += '</table>'; inTable = false; }
      html += `<h2>${parseInlineFormatting(line.slice(3))}</h2>\n`;
    } else if (line.startsWith('### ')) {
      if (inList) { html += '</ul>'; inList = false; }
      if (inTable) { html += '</table>'; inTable = false; }
      html += `<h3>${parseInlineFormatting(line.slice(4))}</h3>\n`;
    } else if (line.startsWith('#### ')) {
      if (inList) { html += '</ul>'; inList = false; }
      if (inTable) { html += '</table>'; inTable = false; }
      html += `<h4>${parseInlineFormatting(line.slice(5))}</h4>\n`;
    }
    // Handle horizontal rules
    else if (trimmedLine === '---') {
      if (inList) { html += '</ul>'; inList = false; }
      if (inTable) { html += '</table>'; inTable = false; }
      html += '<hr>\n';
    }
    // Handle tables
    else if (line.startsWith('|')) {
      if (inList) { html += '</ul>'; inList = false; }

      const isHeaderRow = i > 0 && lines[i-1].trim() && lines[i-1].includes('|');
      const isSeparator = trimmedLine.split('|').every(cell => cell.trim().match(/^-+$/));

      if (!inTable && !isSeparator) {
        html += '<div class="table-wrapper"><table>\n';
        inTable = true;
      }

      if (!isSeparator) {
        const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
        const tag = isHeaderRow ? 'th' : 'td';
        const rowHtml = cells.map(cell => `<${tag}>${parseInlineFormatting(cell)}</${tag}>`).join('');
        html += `<tr>${rowHtml}</tr>\n`;
      }
    }
    // Handle unordered lists
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (inTable) { html += '</table></div>'; inTable = false; }
      if (!inList) {
        html += '<ul>\n';
        inList = true;
        listType = 'ul';
      }
      html += `<li>${parseInlineFormatting(line.slice(2))}</li>\n`;
    }
    // Handle ordered lists
    else if (line.match(/^\d+\.\s/)) {
      if (inTable) { html += '</table></div>'; inTable = false; }
      if (!inList || listType !== 'ol') {
        if (inList) html += '</ul>\n';
        html += '<ol>\n';
        inList = true;
        listType = 'ol';
      }
      const content = line.replace(/^\d+\.\s/, '');
      html += `<li>${parseInlineFormatting(content)}</li>\n`;
    }
    // Handle empty lines
    else if (trimmedLine === '') {
      if (inList) {
        html += `</${listType}>\n`;
        inList = false;
      }
      if (inTable) {
        html += '</table></div>\n';
        inTable = false;
      }
      html += '<br>\n';
    }
    // Handle regular paragraphs
    else {
      if (inList) {
        html += `</${listType}>\n`;
        inList = false;
      }
      if (inTable) {
        html += '</table></div>\n';
        inTable = false;
      }
      html += `<p>${parseInlineFormatting(line)}</p>\n`;
    }
  }

  // Close any open tags
  if (inList) html += `</${listType}>\n`;
  if (inTable) html += '</table></div>\n';

  return html;
}

// Parse inline formatting (bold, italic, code)
function parseInlineFormatting(text: string): string {
  return text
    // Bold text **text**
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic text *text*
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Inline code `code`
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}


export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // 创建 AbortController 用于取消请求
    const abortController = new AbortController();

    const fetchArticle = async () => {
      try {
        // 检查缓存
        const cached = articleCache.get(slug);
        if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
          if (isMountedRef.current) {
            setArticle(cached.data);
            setLoading(false);
          }
          return;
        }

        const response = await fetch(`/api/articles?slug=${encodeURIComponent(slug)}`, {
          signal: abortController.signal
        });

        if (response.ok) {
          const data = await response.json();
          if (data.articles && data.articles.length > 0) {
            const foundArticle = data.articles.find((a: Article) => a.slug === slug);
            if (foundArticle) {
              // 缓存结果
              articleCache.set(slug, { data: foundArticle, timestamp: Date.now() });

              if (isMountedRef.current) {
                setArticle(foundArticle);
              }
            } else if (isMountedRef.current) {
              setError("文章未找到");
            }
          } else if (isMountedRef.current) {
            setError("文章未找到");
          }
        } else if (isMountedRef.current) {
          setError("加载文章失败");
        }
      } catch (error) {
        // 不显示 AbortError 的错误信息
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }

        console.error('Error fetching article:', error);
        if (isMountedRef.current) {
          setError("加载文章时出错");
        }
      } finally {
        if (isMountedRef.current) {
          setLoading(false);
        }
      }
    };

    fetchArticle();

    // 组件卸载时取消请求
    return () => {
      abortController.abort();
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-blue-300 rounded-full animate-spin mb-4 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">正在加载文章...</h2>
          <p className="text-gray-600">请稍候</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">{error || "文章未找到"}</h2>
          <p className="text-gray-600 mb-4">抱歉，该文章不存在或已被删除。</p>
          <Button onClick={() => window.history.back()} className="bg-purple-600 text-white hover:bg-purple-700">
            返回博客
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />

      {/* Article Header */}
      <article className="pt-20 pb-8 sm:pt-24 sm:pb-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back button */}
          <ClickableHint hint="返回博客列表">
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 sm:mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm sm:text-base">返回博客</span>
            </button>
          </ClickableHint>

          {/* Category badge */}
          <div className="mb-4">
            <span className="bg-purple-100 text-purple-700 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
          >
            {article.translatedTitle}
          </motion.h1>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 text-gray-600 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm sm:text-base">
                {article.author.charAt(0)}
              </div>
              <span className="font-medium text-sm sm:text-base">{article.author}</span>
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">{article.publishDate || "2025年1月15日"}</span>
              <span className="xs:hidden">
                {(article.publishDate || "2025年1月15日").replace('年', '/').replace('月', '/').replace('日', '')}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{article.targetReadTime}</span>
            </div>
            <div className="ml-auto flex gap-2">
              <Button variant="outline" size="sm" className="gap-2 px-2 py-1 sm:px-3 sm:py-2">
                <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">分享</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-2 px-2 py-1 sm:px-3 sm:py-2">
                <BookmarkPlus className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">收藏</span>
              </Button>
            </div>
          </motion.div>

          {/* Article content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-none"
          >
            <div
              className="article-content"
              dangerouslySetInnerHTML={{
                __html: parseMarkdown(article.content || '')
              }}
            />
          </motion.div>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-200 cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            想了解您的品牌在AI搜索中的表现？
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-purple-100 mb-6 sm:mb-8">
            立即使用 GEO AI 工具进行免费审计，获取详细的可见度报告
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <ClickableHint hint="点击开始免费诊断">
              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="bg-white text-purple-600 hover:bg-gray-100 text-base sm:text-lg px-6 sm:px-8"
              >
                免费开始审计
              </Button>
            </ClickableHint>
            <ClickableHint hint="扫码与我们联系">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8"
              >
                添加微信咨询
              </Button>
            </ClickableHint>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">相关文章推荐</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "GEO vs SEO：AI时代的搜索优化有何不同",
                category: "GEO",
                readTime: "10分钟",
              },
              {
                title: "如何在ChatGPT中提升品牌曝光",
                category: "AI SEO",
                readTime: "15分钟",
              },
              {
                title: "中国AI大模型SEO策略完整指南",
                category: "AI SEO",
                readTime: "18分钟",
              },
            ].map((related, index) => (
              <Card
                key={index}
                className="p-4 sm:p-6 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <span className="text-xs font-semibold text-purple-600 mb-2 block">
                  {related.category}
                </span>
                <h3 className="font-bold text-base sm:text-lg mb-2 line-clamp-2 leading-tight">{related.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{related.readTime}阅读</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ReportRequestModal open={isModalOpen} onOpenChange={setIsModalOpen} />

      <style jsx global>{`
        .article-content {
          color: #374151;
          line-height: 1.7;
          font-size: 16px;
        }

        /* Mobile-first responsive typography */
        @media (max-width: 640px) {
          .article-content {
            font-size: 15px;
            line-height: 1.8;
          }
        }

        .article-content h1 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 1.5rem 0 0.75rem;
          color: #111827;
          line-height: 1.3;
        }

        .article-content h2 {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 1.5rem 0 0.75rem;
          color: #1f2937;
          line-height: 1.4;
        }

        .article-content h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin: 1.25rem 0 0.5rem;
          color: #374151;
          line-height: 1.4;
        }

        .article-content h4 {
          font-size: 1rem;
          font-weight: 600;
          margin: 1rem 0 0.5rem;
          color: #4b5563;
          line-height: 1.5;
        }

        .article-content p {
          margin: 0.875rem 0;
          line-height: 1.8;
        }

        .article-content ul,
        .article-content ol {
          margin: 0.875rem 0;
          padding-left: 1.25rem;
        }

        .article-content li {
          margin: 0.375rem 0;
          list-style-type: disc;
          line-height: 1.7;
        }

        .article-content strong {
          font-weight: 600;
          color: #111827;
        }

        .article-content hr {
          margin: 1.5rem 0;
          border: none;
          border-top: 1px solid #e5e7eb;
        }

        /* Table wrapper for responsive design */
        .table-wrapper {
          overflow-x: auto;
          margin: 1rem 0;
          border-radius: 0.5rem;
          border: 1px solid #e5e7eb;
        }

        /* Responsive tables */
        .article-content table {
          width: 100%;
          margin: 0;
          border-collapse: collapse;
          font-size: 0.875rem;
          min-width: 100%;
        }

        .article-content table th,
        .article-content table td {
          padding: 0.75rem 1rem;
          border: 1px solid #e5e7eb;
          text-align: left;
          vertical-align: top;
          white-space: normal;
          word-wrap: break-word;
        }

        .article-content table th {
          background: #f8fafc;
          font-weight: 600;
          color: #374151;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .article-content table tr:nth-child(even) {
          background-color: #fafafa;
        }

        .article-content table tr:hover {
          background-color: #f3f4f6;
        }

        .article-content code {
          background: #f3f4f6;
          padding: 0.125rem 0.375rem;
          border-radius: 0.25rem;
          font-size: 0.875em;
          word-break: break-word;
        }

        /* Inline code on mobile */
        @media (max-width: 640px) {
          .article-content code {
            font-size: 0.8em;
            padding: 0.1rem 0.25rem;
          }

          /* Better table handling on mobile */
          .table-wrapper {
            font-size: 0.75rem;
          }

          .article-content table th,
          .article-content table td {
            padding: 0.5rem 0.75rem;
            min-width: 100px;
          }

          .article-content table th {
            font-size: 0.8rem;
          }
        }

        /* Enhanced list styling */
        .article-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
        }

        .article-content ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
        }

        .article-content li {
          margin: 0.5rem 0;
          line-height: 1.7;
        }

        .article-content li::marker {
          color: #9333ea;
          font-weight: 600;
        }

        /* Better paragraph spacing */
        .article-content p + p {
          margin-top: 1rem;
        }

        /* Strong text emphasis */
        .article-content strong {
          color: #1f2937;
          font-weight: 600;
        }

        /* Emphasis text */
        .article-content em {
          color: #4b5563;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
