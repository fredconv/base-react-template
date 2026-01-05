import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { ArticleMetadataSchema, type Article } from '~/lib/schemas/article.schema';

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles');

/**
 * Résout les chemins d'images relatifs en URLs publiques
 */
export function resolveImagePath(imagePath: string, slug: string): string {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath;
  return imagePath.replace('./', `/articles/${slug}/`);
}

/**
 * Parse le contenu Markdown et résout les chemins d'images
 */
export async function parseMarkdown(content: string, slug: string): Promise<string> {
  // Remplacer les chemins d'images relatifs
  const contentWithResolvedImages = content.replace(
    /!\[([^\]]*)\]\(\.\/images\/([^)]+)\)/g,
    `![$1](/articles/${slug}/images/$2)`
  );

  return marked(contentWithResolvedImages);
}

/**
 * Sanitize un slug (nom de fichier) pour l'URL
 */
export function sanitizeSlug(filename: string): string {
  return filename
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Récupère tous les articles publiés
 */
export async function getAllArticles(): Promise<Article[]> {
  if (!fs.existsSync(ARTICLES_DIR)) {
    return [];
  }

  const articleFolders = fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);

  const articles: Article[] = [];

  for (const folder of articleFolders) {
    const articlePath = path.join(ARTICLES_DIR, folder, 'index.md');

    if (!fs.existsSync(articlePath)) continue;

    const fileContent = fs.readFileSync(articlePath, 'utf-8');
    const { data, content } = matter(fileContent);

    // Utiliser le nom du dossier comme slug si non défini
    const slug = data.slug || sanitizeSlug(folder);

    // Valider les métadonnées avec Zod
    const validationResult = ArticleMetadataSchema.safeParse(data);

    if (!validationResult.success) {
      console.error(`Invalid metadata for article ${folder}:`, validationResult.error);
      continue;
    }

    const metadata = validationResult.data;

    // Résoudre le headerImage
    if (metadata.headerImage) {
      metadata.headerImage = resolveImagePath(metadata.headerImage, slug);
    }

    articles.push({
      metadata,
      content,
      slug,
    });
  }

  // Filtrer les articles publiés et trier par date
  return articles
    .filter((article) => article.metadata.status === 'published')
    .sort((a, b) => {
      return (
        new Date(b.metadata.dateCreated).getTime() - new Date(a.metadata.dateCreated).getTime()
      );
    });
}

/**
 * Récupère un article par son slug
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await getAllArticles();
  return articles.find((article) => article.slug === slug) || null;
}

/**
 * Trouve tous les articles qui utilisent un label spécifique
 */
export async function getArticlesByLabel(label: string): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter((article) => article.metadata.labels.includes(label));
}

/**
 * Supprime un label de tous les articles qui l'utilisent
 */
export async function removeLabelFromArticles(label: string): Promise<void> {
  if (!fs.existsSync(ARTICLES_DIR)) {
    return;
  }

  const articleFolders = fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);

  for (const folder of articleFolders) {
    const articlePath = path.join(ARTICLES_DIR, folder, 'index.md');

    if (!fs.existsSync(articlePath)) continue;

    const fileContent = fs.readFileSync(articlePath, 'utf-8');
    const { data, content } = matter(fileContent);

    // Vérifier si l'article utilise ce label
    if (data.labels && Array.isArray(data.labels) && data.labels.includes(label)) {
      // Retirer le label
      data.labels = data.labels.filter((l: string) => l !== label);

      // Reconstituer le fichier avec le nouveau frontmatter
      const updatedContent = matter.stringify(content, data);
      fs.writeFileSync(articlePath, updatedContent, 'utf-8');
    }
  }
}
