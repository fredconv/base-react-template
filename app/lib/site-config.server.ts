import fs from 'fs';
import path from 'path';

const SITE_CONFIG_PATH = path.join(process.cwd(), 'content/site.config.json');

export interface SiteConfig {
  meta: {
    title: string;
    description: string;
    favicon: string;
  };
  openGraph: {
    title: string;
    description: string;
    image: string;
    url: string;
  };
  twitter: {
    card: string;
    site: string;
    creator: string;
  };
}

/**
 * Récupère la configuration du site
 */
export function getSiteConfig(): SiteConfig {
  try {
    const fileContent = fs.readFileSync(SITE_CONFIG_PATH, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading site.config.json:', error);
    // Retourner une configuration par défaut
    return {
      meta: {
        title: 'Base React Template',
        description: 'Un template React moderne',
        favicon: '/favicon.ico',
      },
      openGraph: {
        title: 'Base React Template',
        description: 'Un template React moderne',
        image: '/images/og-default.jpg',
        url: 'https://example.com',
      },
      twitter: {
        card: 'summary_large_image',
        site: '@votrecompte',
        creator: '@votrecompte',
      },
    };
  }
}

/**
 * Met à jour la configuration du site
 */
export async function updateSiteConfig(config: SiteConfig): Promise<void> {
  try {
    const jsonContent = JSON.stringify(config, null, 2);
    fs.writeFileSync(SITE_CONFIG_PATH, jsonContent, 'utf-8');
  } catch (error) {
    console.error('Error writing site.config.json:', error);
    throw new Error('Failed to update site configuration');
  }
}
