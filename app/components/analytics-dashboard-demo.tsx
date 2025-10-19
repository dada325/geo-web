"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, ChevronDown, Calendar, Filter, Search, Bot, Globe, Users, BarChart3 } from "lucide-react";

export function AnalyticsDashboardDemo() {
  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl relative">
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="font-semibold text-gray-700">GEO AI</span>
          </div>
          <div className="flex gap-4 text-sm">
            <button className="text-gray-500 hover:text-gray-700">高级分析</button>
            <button className="text-purple-600 font-medium">概览</button>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span>📊 已分析回答:</span>
            <span className="font-semibold">22.1K</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⏱️ 下次运行:</span>
            <span className="font-semibold">23:42:38</span>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center gap-3 mb-6">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
          <Calendar className="w-4 h-4" />
          <span>2025年8月5日</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
          <span>对比: 2025年7月29日</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          <span>AI平台</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
          <Search className="w-4 h-4" />
          <span>话题搜索</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <div className="ml-auto flex items-center gap-2 text-sm">
          <span className="text-gray-600">📝 942个回答</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="general" className="mb-6">
        <TabsList className="bg-transparent border-b border-gray-200 rounded-none w-full justify-start p-0">
          <TabsTrigger
            value="general"
            className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 rounded-t-lg px-6 py-2"
          >
            总览
          </TabsTrigger>
          <TabsTrigger value="platforms" className="px-6 py-2 text-gray-500">
            AI平台
          </TabsTrigger>
          <TabsTrigger value="competitors" className="px-6 py-2 text-gray-500">
            竞争对手
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          {/* Metrics Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Brand Presence Card */}
            <Card className="border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">品牌曝光度</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">可见度 🔍</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">52%</span>
                    <div className="flex items-center gap-1 text-red-500 text-sm">
                      <TrendingDown className="w-4 h-4" />
                      <span>-3%</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">被提及次数 💬</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-blue-600">493</span>
                    <div className="flex items-center gap-1 text-green-500 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>+127</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Citations Card */}
            <Card className="border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">引用分析</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">总引用页面 📄</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">5,976</span>
                    <div className="flex items-center gap-1 text-green-500 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>+1062</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">我的页面引用 📌</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">66</span>
                    <div className="flex items-center gap-1 text-green-500 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>+8</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Competitor Analysis Card */}
            <Card className="border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">竞争分析</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">提及我的页面 🔗</div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-gray-900">1,742</span>
                      <div className="flex items-center text-green-500 text-xs">
                        <TrendingUp className="w-3 h-3" />
                        <span>+412</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">市场份额 📊</div>
                    <div className="text-2xl font-bold text-purple-600">18%</div>
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">市场排名 🏆</div>
                  <div className="text-4xl font-bold text-blue-600">#2</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendations Banner */}
          <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-900">AI 智能建议</span>
                <span className="text-xs text-purple-600">ℹ️</span>
              </div>
              <button className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1">
                了解更多
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Section - Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Visibility Trends Chart */}
            <Card className="border border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">可见度趋势分析</CardTitle>
                  <button className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1">
                    了解更多
                    <span className="text-gray-400">📥</span>
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Simplified Chart Placeholder */}
                <div className="h-48 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg flex items-center justify-center border border-gray-200">
                  <div className="text-center text-gray-500">
                    <div className="text-sm mb-2">📈 可见度趋势图表</div>
                    <div className="text-xs text-gray-400">交互式数据可视化</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                </div>
              </CardContent>
            </Card>

            {/* AI Visibility Leaderboard */}
            <Card className="border border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">AI 可见度排行榜 🏆</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b">
                    <span>品牌 📊</span>
                    <span>可见度 👁️</span>
                  </div>

                  {/* Leaderboard Items */}
                  <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-orange-500">🔸</span>
                      <span className="text-sm font-medium">腾讯文档</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">56%</span>
                      <div className="flex items-center text-red-500 text-xs">
                        <TrendingDown className="w-3 h-3" />
                        <span>-4%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-500">🔷</span>
                      <span className="text-sm font-medium">飞书</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">52%</span>
                      <div className="flex items-center text-red-500 text-xs">
                        <TrendingDown className="w-3 h-3" />
                        <span>-3%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-500">🔹</span>
                      <span className="text-sm font-medium">钉钉</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">48%</span>
                      <div className="flex items-center text-green-500 text-xs">
                        <TrendingUp className="w-3 h-3" />
                        <span>+2%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-green-500">🔶</span>
                      <span className="text-sm font-medium">企业微信</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">45%</span>
                      <div className="flex items-center text-green-500 text-xs">
                        <TrendingUp className="w-3 h-3" />
                        <span>+5%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-red-500">🔸</span>
                      <span className="text-sm font-medium">石墨文档</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">42%</span>
                      <div className="flex items-center text-red-500 text-xs">
                        <TrendingDown className="w-3 h-3" />
                        <span>-1%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="platforms" className="mt-6">
          {/* AI Platforms Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Platform Performance Card */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  AI平台表现
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "ChatGPT", visibility: "68%", mentions: "8.2K", trend: "up", change: "+12%" },
                    { name: "文心一言", visibility: "45%", mentions: "3.1K", trend: "up", change: "+8%" },
                    { name: "Claude", visibility: "52%", mentions: "4.7K", trend: "down", change: "-3%" },
                    { name: "混元", visibility: "38%", mentions: "2.4K", trend: "up", change: "+15%" },
                    { name: "豆包", visibility: "41%", mentions: "2.8K", trend: "stable", change: "0%" },
                    { name: "Gemini", visibility: "35%", mentions: "1.9K", trend: "up", change: "+5%" }
                  ].map((platform, index) => (
                    <div key={platform.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-blue-700">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{platform.name}</p>
                          <p className="text-xs text-gray-500">{platform.mentions} 提及</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">{platform.visibility}</div>
                        <div className={`flex items-center text-xs ${
                          platform.trend === 'up' ? 'text-green-500' :
                          platform.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                        }`}>
                          {platform.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
                          {platform.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
                          {platform.change}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Platform Coverage Card */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                  平台覆盖率分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Coverage Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-700">95%</div>
                      <div className="text-sm text-blue-600">全球AI平台</div>
                      <div className="text-xs text-gray-500">19/20 平台</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-700">83%</div>
                      <div className="text-sm text-purple-600">中国AI大模型</div>
                      <div className="text-xs text-gray-500">5/6 平台</div>
                    </div>
                  </div>

                  {/* Platform Categories */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-gray-700">平台分类表现</h4>
                    {[
                      { category: "对话型AI", coverage: "92%", platforms: "ChatGPT, Claude, 文心一言" },
                      { category: "搜索型AI", coverage: "78%", platforms: "Perplexity, Bing, Gemini" },
                      { category: "创作型AI", coverage: "85%", platforms: "Midjourney, DALL-E, Stable Diffusion" },
                      { category: "专业型AI", coverage: "67%", platforms: "GitHub Copilot, Tabnine" }
                    ].map((item) => (
                      <div key={item.category} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.category}</span>
                          <span className="text-gray-500">{item.coverage}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                            style={{ width: item.coverage }}
                          />
                        </div>
                        <div className="text-xs text-gray-500">{item.platforms}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Platform Strategy Recommendations */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-600" />
                平台优化建议
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h5 className="font-medium text-blue-900 mb-2">ChatGPT 优化</h5>
                  <p className="text-sm text-blue-700">提升英文内容质量，增加技术性文章，优化Prompt响应</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h5 className="font-medium text-purple-900 mb-2">国内平台适配</h5>
                  <p className="text-sm text-purple-700">增加中文本土化内容，符合国内用户习惯和文化背景</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h5 className="font-medium text-green-900 mb-2">多平台布局</h5>
                  <p className="text-sm text-green-700">扩展到新兴AI平台，抢先占领细分市场机会</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitors" className="mt-6">
          {/* Competitor Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Main Competitors Card */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Users className="w-5 h-5 text-red-600" />
                  主要竞争对手分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "腾讯文档", visibility: "56%", trend: "down", change: "-4%", weakness: "内容更新慢" },
                    { name: "飞书", visibility: "52%", trend: "down", change: "-3%", weakness: "用户增长乏力" },
                    { name: "钉钉", visibility: "48%", trend: "up", change: "+2%", weakness: "AI集成度低" },
                    { name: "企业微信", visibility: "45%", trend: "up", change: "+5%", weakness: "搜索可见性差" }
                  ].map((competitor) => (
                    <div key={competitor.name} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{competitor.name}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">{competitor.visibility}</span>
                          <div className={`flex items-center text-xs ${
                            competitor.trend === 'up' ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {competitor.trend === 'up' ?
                              <TrendingUp className="w-3 h-3 mr-1" /> :
                              <TrendingDown className="w-3 h-3 mr-1" />
                            }
                            {competitor.change}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="text-red-500">弱点:</span> {competitor.weakness}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Market Position Map */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                  市场定位地图
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center border border-gray-200 relative">
                  {/* Simplified Market Position Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-700 mb-2">市场竞争格局</div>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="bg-blue-100 p-2 rounded">高可见度</div>
                        <div className="bg-green-100 p-2 rounded">高增长</div>
                        <div className="bg-yellow-100 p-2 rounded">新兴市场</div>
                        <div className="bg-red-100 p-2 rounded">成熟市场</div>
                      </div>
                    </div>
                  </div>
                  {/* Position Indicators */}
                  <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-500 rounded-full" title="您的品牌" />
                  <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-red-500 rounded-full" title="腾讯文档" />
                  <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-purple-500 rounded-full" title="飞书" />
                  <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-green-500 rounded-full" title="钉钉" />
                </div>
                <div className="mt-4 text-center text-sm text-gray-600">
                  基于可见度和增长率的竞争定位分析
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Competitive Strategy */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-600" />
                竞争策略建议
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <h5 className="font-medium text-blue-900 mb-2">差异化竞争</h5>
                  <p className="text-sm text-blue-700">专注AI搜索优化细分领域，建立专业壁垒</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <h5 className="font-medium text-purple-900 mb-2">技术领先</h5>
                  <p className="text-sm text-purple-700">加大AI算法研发投入，保持技术优势</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                  <h5 className="font-medium text-green-900 mb-2">用户体验</h5>
                  <p className="text-sm text-green-700">优化产品界面和交互，提升用户满意度</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                  <h5 className="font-medium text-orange-900 mb-2">生态建设</h5>
                  <p className="text-sm text-orange-700">构建完整的产品生态，提高用户粘性</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Overlay to indicate it's a demo (non-interactive) */}
      <div className="absolute inset-0 bg-transparent pointer-events-none rounded-xl"
           style={{ cursor: 'default' }}>
      </div>
    </div>
  );
}
