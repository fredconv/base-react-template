import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'content/articles.config.json');

export interface ArticlesConfig {
  labels: string[];
  pagination: {
    articlesPerPage: number;
  };
  features: {
    enableComments: boolean;
    enableReactions: boolean;
    enableNewsletter: boolean;
  };
  seo: {
    defaultImage: string;
    siteName: string;
  };
}

let cachedConfig: ArticlesConfig | null = null;

/**
 * Charge la configuration des articles depuis le fichier JSON
 */
export function getArticlesConfig(): ArticlesConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  try {
    const configFile = fs.readFileSync(CONFIG_PATH, 'utf-8');
    cachedConfig = JSON.parse(configFile);
    return cachedConfig!;
  } catch (error) {
    console.error('Erreur lors de la lecture de articles.config.json:', error);
    // Configuration par défaut en cas d'erreur
    return {
      labels: [],
      pagination: {
        articlesPerPage: 6,
      },
      features: {
        enableComments: false,
        enableReactions: false,
        enableNewsletter: false,
      },
      seo: {
        defaultImage: '/images/blog-default.jpg',
        siteName: 'Base React Template Blog',
      },
    };
  }
}

/**
 * Vide le cache de configuration (utile pour l'admin)
 */
export function clearConfigCache() {
  cachedConfig = null;
}

/**
 * Met à jour la configuration (sera utilisé par l'interface admin)
 */
export async function updateArticlesConfig(config: ArticlesConfig): Promise<void> {
  try {
    const configJson = JSON.stringify(config, null, 2);
    fs.writeFileSync(CONFIG_PATH, configJson, 'utf-8');
    clearConfigCache();
  } catch (error) {
    console.error('Erreur lors de la mise à jour de articles.config.json:', error);
    throw error;
  }
}
