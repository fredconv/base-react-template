import { FormField } from '~/components/ui/FormField';

interface ConfigSectionProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
}

/**
 * Composant de section pour la page de configuration
 */
export function ConfigSection({ title, icon, children }: ConfigSectionProps) {
  return (
    <div className='bg-white dark:bg-gray-800 rounded-lg shadow-md p-6'>
      <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>
        {icon && <span className='mr-2'>{icon}</span>}
        {title}
      </h2>
      <div className='space-y-4'>{children}</div>
    </div>
  );
}

interface PaginationSectionProps {
  articlesPerPage: number;
}

export function PaginationSection({ articlesPerPage }: PaginationSectionProps) {
  return (
    <ConfigSection title='Pagination'>
      <FormField
        label="Nombre d'articles par page"
        name='articlesPerPage'
        type='number'
        defaultValue={articlesPerPage}
        min={1}
        max={50}
      />
    </ConfigSection>
  );
}

interface FeaturesSectionProps {
  enableComments: boolean;
  enableReactions: boolean;
  enableNewsletter: boolean;
}

export function FeaturesSection({
  enableComments,
  enableReactions,
  enableNewsletter,
}: FeaturesSectionProps) {
  return (
    <ConfigSection title='Fonctionnalités'>
      <FormField
        label='Activer les commentaires'
        name='enableComments'
        type='checkbox'
        defaultValue={enableComments}
        checkboxLabel='Activer les commentaires'
        checkboxDescription='Permettre aux utilisateurs de commenter les articles'
      />
      <FormField
        label='Activer les réactions'
        name='enableReactions'
        type='checkbox'
        defaultValue={enableReactions}
        checkboxLabel='Activer les réactions'
        checkboxDescription='Permettre aux utilisateurs de réagir aux articles (👍, ❤️, etc.)'
      />
      <FormField
        label='Activer la newsletter'
        name='enableNewsletter'
        type='checkbox'
        defaultValue={enableNewsletter}
        checkboxLabel='Activer la newsletter'
        checkboxDescription="Afficher le formulaire d'inscription à la newsletter"
      />
    </ConfigSection>
  );
}

interface SiteMetadataSectionProps {
  title: string;
  description: string;
  favicon: string;
}

export function SiteMetadataSection({ title, description, favicon }: SiteMetadataSectionProps) {
  return (
    <ConfigSection title='Métadonnées du Site' icon='🌐'>
      <FormField
        label='Titre du site (Meta Title)'
        name='metaTitle'
        defaultValue={title}
        helpText="Titre affiché dans l'onglet du navigateur et les résultats de recherche"
      />
      <FormField
        label='Description du site (Meta Description)'
        name='metaDescription'
        type='textarea'
        defaultValue={description}
        rows={3}
        helpText='Description courte et percutante pour les moteurs de recherche (150-160 caractères)'
      />
      <FormField
        label='Favicon (Icône du site)'
        name='metaFavicon'
        defaultValue={favicon}
        placeholder='/favicon.ico'
        helpText="Chemin vers l'icône affichée dans l'onglet du navigateur"
      />
    </ConfigSection>
  );
}

interface OpenGraphSectionProps {
  title: string;
  description: string;
  image: string;
  url: string;
}

export function OpenGraphSection({ title, description, image, url }: OpenGraphSectionProps) {
  return (
    <ConfigSection title='Open Graph (Partages sociaux)' icon='📱'>
      <FormField
        label='Titre Open Graph'
        name='ogTitle'
        defaultValue={title}
        helpText='Titre affiché lors des partages sur Facebook, LinkedIn, etc.'
      />
      <FormField
        label='Description Open Graph'
        name='ogDescription'
        type='textarea'
        defaultValue={description}
        rows={2}
      />
      <FormField
        label='Image Open Graph (URL)'
        name='ogImage'
        type='url'
        defaultValue={image}
        placeholder='https://monsite.com/image.jpg'
        helpText='Image affichée lors des partages (1200x630px recommandé)'
      />
      <FormField
        label='URL du site'
        name='ogUrl'
        type='url'
        defaultValue={url}
        placeholder='https://monsite.com'
      />
    </ConfigSection>
  );
}

interface TwitterSectionProps {
  card: string;
  site: string;
  creator: string;
}

export function TwitterSection({ card, site, creator }: TwitterSectionProps) {
  return (
    <ConfigSection title='Twitter / X Card' icon='🐦'>
      <FormField
        label='Type de carte'
        name='twitterCard'
        type='select'
        defaultValue={card}
        options={[
          { value: 'summary', label: 'Summary' },
          { value: 'summary_large_image', label: 'Summary Large Image' },
        ]}
      />
      <FormField
        label='Compte Twitter du site (@username)'
        name='twitterSite'
        defaultValue={site}
        placeholder='@moncompte'
      />
      <FormField
        label='Compte Twitter du créateur (@username)'
        name='twitterCreator'
        defaultValue={creator}
        placeholder='@moi'
      />
    </ConfigSection>
  );
}

interface BlogSEOSectionProps {
  siteName: string;
  defaultImage: string;
}

export function BlogSEOSection({ siteName, defaultImage }: BlogSEOSectionProps) {
  return (
    <ConfigSection title='SEO Blog'>
      <FormField label='Nom du site' name='siteName' defaultValue={siteName} />
      <FormField
        label='Image par défaut (URL)'
        name='defaultImage'
        defaultValue={defaultImage}
        placeholder='/images/default-og-image.jpg'
        helpText='Image utilisée pour les partages sur les réseaux sociaux (Open Graph)'
      />
    </ConfigSection>
  );
}
