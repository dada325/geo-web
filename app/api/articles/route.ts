import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  layer: string;
  priority: number;
  wordCount: number;
  readTime: string;
  tags: string[];
  publishDate: string;
  author: string;
  excerpt: string;
  content?: string;
  published?: boolean;
}

export interface ArticleDatabase {
  articles: Article[];
  metadata: {
    totalArticles: number;
    publishedArticles: number;
    categories: Record<string, number>;
  };
}

class ArticleManager {
  private blogPath: string;
  private articles: Article[] = [];

  constructor() {
    this.blogPath = path.join(process.cwd(), 'content', 'blog');
    this.loadArticles();
  }

  private loadArticles(): void {
    try {
      if (!fs.existsSync(this.blogPath)) {
        console.warn(`Blog directory not found at ${this.blogPath}`);
        return;
      }

      const files = fs.readdirSync(this.blogPath).filter(file => file.endsWith('.md'));

      this.articles = files
        .map(file => this.parseMarkdownFile(file))
        .sort((a, b) => a.priority - b.priority);
    } catch (error) {
      console.error('Error loading articles:', error);
      this.articles = [];
    }
  }

  private parseMarkdownFile(filename: string): Article {
    const filePath = path.join(this.blogPath, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    return {
      id: data.id || 0,
      title: data.title || 'Untitled',
      slug: data.slug || filename.replace('.md', ''),
      category: data.category || 'Uncategorized',
      layer: data.layer || 'General',
      priority: data.priority || 999,
      wordCount: data.wordCount || 0,
      readTime: data.readTime || '未知',
      tags: data.tags || [],
      publishDate: data.publishDate || new Date().toISOString(),
      author: data.author || 'Anonymous',
      excerpt: data.excerpt || '',
      content: content.trim(),
      published: true,
    };
  }

  getAllArticles(): Article[] {
    return this.articles;
  }

  getPublishedArticles(): Article[] {
    return this.articles.filter(article => article.published !== false);
  }

  getArticleBySlug(slug: string): Article | undefined {
    return this.articles.find(article => article.slug === slug);
  }

  getCategories(): string[] {
    const categories = new Set(this.articles.map(article => article.category));
    return Array.from(categories);
  }

  getMetadata() {
    const categories: Record<string, number> = {};
    this.articles.forEach(article => {
      categories[article.category] = (categories[article.category] || 0) + 1;
    });

    return {
      totalArticles: this.articles.length,
      publishedArticles: this.getPublishedArticles().length,
      categories,
    };
  }
}

// API routes
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const slug = searchParams.get('slug');

  const articleManager = new ArticleManager();

  try {
    // Handle slug-based query
    if (slug) {
      const article = articleManager.getArticleBySlug(slug);
      if (article) {
        return NextResponse.json({ articles: [article] });
      } else {
        return NextResponse.json({ articles: [] });
      }
    }

    switch (type) {
      case 'published':
        const publishedArticles = articleManager.getPublishedArticles();
        return NextResponse.json({ articles: publishedArticles });

      case 'categories':
        const categories = articleManager.getCategories();
        return NextResponse.json({ categories });

      case 'metadata':
        const metadata = articleManager.getMetadata();
        return NextResponse.json(metadata);

      default:
        const allArticles = articleManager.getAllArticles();
        return NextResponse.json({ articles: allArticles });
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch articles' },
      { status: 500 }
    );
  }
}
