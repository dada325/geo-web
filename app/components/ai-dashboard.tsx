"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Button } from "../../components/ui/button";

export function AIDashboard() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* 总览卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-blue-900">总曝光量</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">128.5K</div>
            <p className="text-xs text-blue-700 mt-1">较上月 +12.3%</p>
            <Progress value={73} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-purple-900">平均排名</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">#3.2</div>
            <p className="text-xs text-purple-700 mt-1">较上月提升 5 位</p>
            <Progress value={85} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-green-900">提及情感</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">89%</div>
            <p className="text-xs text-green-700 mt-1">正面情感占比</p>
            <Progress value={89} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-orange-900">覆盖平台</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">24</div>
            <p className="text-xs text-orange-700 mt-1">AI 平台监控中</p>
            <Progress value={96} className="mt-3 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* 主要内容区域 */}
      <Tabs defaultValue="platforms" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="platforms">平台表现</TabsTrigger>
          <TabsTrigger value="keywords">关键词排名</TabsTrigger>
          <TabsTrigger value="competitors">竞品对比</TabsTrigger>
          <TabsTrigger value="trends">趋势分析</TabsTrigger>
        </TabsList>

        {/* 平台表现 */}
        <TabsContent value="platforms" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>AI 平台排名分布</CardTitle>
                <CardDescription>品牌在各 AI 平台的可见度表现</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "ChatGPT", rank: 2, mentions: "45.2K", trend: "up" },
                  { name: "Claude", rank: 3, mentions: "32.1K", trend: "up" },
                  { name: "Gemini", rank: 5, mentions: "28.7K", trend: "down" },
                  { name: "Perplexity", rank: 1, mentions: "15.3K", trend: "up" },
                  { name: "文心一言", rank: 4, mentions: "7.2K", trend: "stable" },
                ].map((platform) => (
                  <div key={platform.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold text-blue-700">#{platform.rank}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{platform.name}</p>
                        <p className="text-xs text-gray-500">{platform.mentions} 提及</p>
                      </div>
                    </div>
                    <Badge
                      variant={platform.trend === "up" ? "default" : platform.trend === "down" ? "destructive" : "secondary"}
                      className="text-xs"
                    >
                      {platform.trend === "up" ? "↑ 上升" : platform.trend === "down" ? "↓ 下降" : "→ 稳定"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>平台覆盖率</CardTitle>
                <CardDescription>各平台的品牌提及覆盖情况</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "全球 AI 平台", coverage: 95, platforms: "6/6" },
                    { name: "中国 AI 大模型", coverage: 83, platforms: "5/6" },
                    { name: "社交媒体 AI", coverage: 100, platforms: "4/4" },
                  ].map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-gray-500">{item.platforms}</span>
                      </div>
                      <Progress value={item.coverage} className="h-2" />
                      <div className="text-right text-xs text-gray-500">{item.coverage}% 覆盖</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 关键词排名 */}
        <TabsContent value="keywords" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>核心关键词表现</CardTitle>
              <CardDescription>品牌关键词在 AI 搜索中的排名情况</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { keyword: "AI 营销工具", rank: 2, volume: "高", change: "+3" },
                  { keyword: "智能内容生成", rank: 4, volume: "中", change: "-1" },
                  { keyword: "品牌监测平台", rank: 1, volume: "高", change: "0" },
                  { keyword: "AI 数据分析", rank: 6, volume: "中", change: "+2" },
                  { keyword: "营销自动化", rank: 3, volume: "高", change: "+5" },
                  { keyword: "竞品分析工具", rank: 8, volume: "低", change: "-2" },
                ].map((item) => (
                  <div key={item.keyword} className="p-4 border rounded-lg space-y-3">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-sm">{item.keyword}</h4>
                      <Badge variant={item.change.startsWith('+') ? "default" : item.change === "0" ? "secondary" : "destructive"}>
                        {item.change}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-700">#{item.rank}</span>
                      </div>
                      <span className="text-xs text-gray-500">搜索量: {item.volume}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 竞品对比 */}
        <TabsContent value="competitors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>竞品表现对比</CardTitle>
              <CardDescription>与主要竞争对手在各维度的对比分析</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { metric: "品牌提及量", yourValue: "128.5K", competitorA: "95.2K", competitorB: "156.8K" },
                  { metric: "平均排名", yourValue: 3.2, competitorA: 4.5, competitorB: 2.8 },
                  { metric: "正面情感", yourValue: 89, competitorA: 76, competitorB: 92 },
                  { metric: "平台覆盖", yourValue: 24, competitorA: 18, competitorB: 22 },
                ].map((item) => (
                  <div key={item.metric} className="space-y-2">
                    <div className="text-sm font-medium">{item.metric}</div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-700">{item.yourValue}</div>
                        <div className="text-xs text-blue-600">您的品牌</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-gray-700">{item.competitorA}</div>
                        <div className="text-xs text-gray-600">竞品 A</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-gray-700">{item.competitorB}</div>
                        <div className="text-xs text-gray-600">竞品 B</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 趋势分析 */}
        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>趋势分析</CardTitle>
              <CardDescription>品牌可见度的历史趋势和未来预测</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <div className="text-gray-500">
                  <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-lg font-medium mb-2">趋势图表</p>
                  <p className="text-sm">即将展示品牌可见度的历史趋势分析</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 操作按钮 */}
      <div className="flex justify-center">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          生成完整 AI 可见性报告
        </Button>
      </div>
    </div>
  );
}