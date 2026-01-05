import { Form, Link, useActionData, useLoaderData, useNavigation } from 'react-router';
import { getAllArticles, getArticlesByLabel, removeLabelFromArticles } from '~/lib/article.server';
import { getArticlesConfig, updateArticlesConfig } from '~/lib/articles-config.server';

import { ConfirmModal } from '~/components/ui/ConfirmModal';
import { DataList } from '~/components/admin/DataList';
import Navbar from '~/components/ui/Navbar';
import type { Route } from './+types/dashboard.admin.labels';
import { requireAdmin } from '~/lib/auth-admin.server';
import { useMultiSelect } from '~/hooks/useMultiSelect';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireAdmin(request);

  const config = getArticlesConfig();
  const allArticles = await getAllArticles();

  // Compter les articles par label
  const labelCounts: Record<string, number> = {};
  for (const label of config.labels) {
    labelCounts[label] = allArticles.filter((article) =>
      article.metadata.labels.includes(label)
    ).length;
  }

  return {
    labels: config.labels,
    labelCounts,
    user,
  };
}

export async function action({ request }: Route.ActionArgs) {
  await requireAdmin(request);

  const formData = await request.formData();
  const action = formData.get('_action') as string;
  const config = getArticlesConfig();

  switch (action) {
    case 'add': {
      const newLabel = formData.get('label') as string;
      if (newLabel && !config.labels.includes(newLabel)) {
        config.labels.push(newLabel);
        config.labels.sort(); // Tri alphabétique
        await updateArticlesConfig(config);
      }
      break;
    }

    case 'update': {
      const oldLabel = formData.get('oldLabel') as string;
      const newLabel = formData.get('newLabel') as string;
      if (oldLabel && newLabel) {
        const index = config.labels.indexOf(oldLabel);
        if (index !== -1) {
          config.labels[index] = newLabel;
          config.labels.sort();
          await updateArticlesConfig(config);
        }
      }
      break;
    }

    case 'check-delete': {
      // Vérifier combien d'articles utilisent ce label
      const labelToCheck = formData.get('label') as string;
      if (labelToCheck) {
        const articles = await getArticlesByLabel(labelToCheck);
        return {
          checkResult: {
            label: labelToCheck,
            articlesCount: articles.length,
            articles: articles.map((a) => ({ slug: a.slug, title: a.metadata.title })),
          },
        };
      }
      break;
    }

    case 'confirm-delete': {
      const labelToDelete = formData.get('label') as string;
      if (labelToDelete) {
        // Supprimer le label de tous les articles
        await removeLabelFromArticles(labelToDelete);

        // Supprimer le label de la config
        config.labels = config.labels.filter((l) => l !== labelToDelete);
        await updateArticlesConfig(config);

        return { success: true, deletedLabel: labelToDelete };
      }
      break;
    }

    case 'check-delete-multiple': {
      // Vérifier combien d'articles utilisent ces labels
      const labelsToCheck = formData.getAll('labels') as string[];
      if (labelsToCheck.length > 0) {
        // Récupérer tous les articles pour chaque label
        const allArticlesMap = new Map<string, Array<{ slug: string; title: string }>>();
        let totalArticlesCount = 0;

        for (const label of labelsToCheck) {
          const articles = await getArticlesByLabel(label);
          if (articles.length > 0) {
            allArticlesMap.set(
              label,
              articles.map((a) => ({ slug: a.slug, title: a.metadata.title }))
            );
            totalArticlesCount += articles.length;
          }
        }

        return {
          checkResult: {
            labels: labelsToCheck,
            totalArticlesCount,
            articlesMap: Object.fromEntries(allArticlesMap),
          },
        };
      }
      break;
    }

    case 'confirm-delete-multiple': {
      const labelsToDelete = formData.getAll('labels') as string[];
      if (labelsToDelete.length > 0) {
        // Supprimer chaque label de tous les articles
        for (const label of labelsToDelete) {
          await removeLabelFromArticles(label);
        }

        // Supprimer les labels de la config
        config.labels = config.labels.filter((l) => !labelsToDelete.includes(l));
        await updateArticlesConfig(config);

        return { success: true, deletedLabels: labelsToDelete };
      }
      break;
    }
  }

  return { success: true };
}

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Admin - Gestion des Labels' }];
}

export default function AdminLabels() {
  const { labels, labelCounts } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const [isAddingLabel, setIsAddingLabel] = useState(false);
  const [editingLabel, setEditingLabel] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [editLabel, setEditLabel] = useState('');

  const {
    selectedItems: selectedLabels,
    handleSelectAll,
    handleSelectItem: handleSelectLabel,
    clearSelection,
    isAllSelected,
    selectedCount,
  } = useMultiSelect(labels, (label) => label);

  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    label: string;
    articlesCount: number;
    articles: Array<{ slug: string; title: string }>;
  } | null>(null);
  const [deleteMultipleConfirmation, setDeleteMultipleConfirmation] = useState<{
    labels: string[];
    totalArticlesCount: number;
    articlesMap: Record<string, Array<{ slug: string; title: string }>>;
  } | null>(null);

  // Gérer le résultat du check-delete (simple)
  if (actionData?.checkResult && actionData.checkResult.label && !deleteConfirmation) {
    setDeleteConfirmation(actionData.checkResult);
  }

  // Gérer le résultat du check-delete-multiple
  if (actionData?.checkResult && actionData.checkResult.labels && !deleteMultipleConfirmation) {
    setDeleteMultipleConfirmation(actionData.checkResult);
  }

  // Réinitialiser la confirmation après une suppression réussie (simple)
  if (actionData?.success && actionData?.deletedLabel && deleteConfirmation) {
    setDeleteConfirmation(null);
  }

  // Réinitialiser la confirmation après une suppression réussie (multiple)
  if (actionData?.success && actionData?.deletedLabels && deleteMultipleConfirmation) {
    setDeleteMultipleConfirmation(null);
    clearSelection();
  }

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <Navbar />

      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          <div className='mb-6'>
            <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-2'>
              Gestion des Labels
            </h1>
            <p className='text-gray-600 dark:text-gray-400'>
              Gérez la liste des labels disponibles pour les articles
            </p>
          </div>

          {/* Bouton d'ajout */}
          <div className='mb-6 flex gap-3 items-center'>
            {!isAddingLabel ? (
              <button
                onClick={() => setIsAddingLabel(true)}
                className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2'>
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 4v16m8-8H4'
                  />
                </svg>
                Ajouter un label
              </button>
            ) : (
              <div className='bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex-1'>
                <Form method='post' onSubmit={() => setIsAddingLabel(false)}>
                  <input type='hidden' name='_action' value='add' />
                  <div className='flex gap-2'>
                    <input
                      type='text'
                      name='label'
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      placeholder='Nom du nouveau label'
                      className='flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                      required
                      autoFocus
                    />
                    <button
                      type='submit'
                      disabled={isSubmitting}
                      className='px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-50'>
                      Ajouter
                    </button>
                    <button
                      type='button'
                      onClick={() => {
                        setIsAddingLabel(false);
                        setNewLabel('');
                      }}
                      className='px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors'>
                      Annuler
                    </button>
                  </div>
                </Form>
              </div>
            )}

            {/* Bouton de suppression multiple */}
            {selectedCount > 0 && (
              <Form method='post'>
                <input type='hidden' name='_action' value='check-delete-multiple' />
                {Array.from(selectedLabels).map((label) => (
                  <input key={label} type='hidden' name='labels' value={label} />
                ))}
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center gap-2 disabled:opacity-50'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                    />
                  </svg>
                  Supprimer ({selectedCount})
                </button>
              </Form>
            )}
          </div>

          {/* Liste des labels avec DataList */}
          <DataList
            items={labels}
            getItemKey={(label) => label}
            emptyMessage='Aucun label défini. Ajoutez-en un pour commencer.'
            selectable
            selectedItems={selectedLabels}
            onSelectAll={handleSelectAll}
            onSelectItem={handleSelectLabel}
            isAllSelected={isAllSelected}
            selectedCount={selectedCount}
            headerLabel='Label'
            renderItem={(label, isSelected) =>
              editingLabel === label ? (
                <Form method='post' onSubmit={() => setEditingLabel(null)} className='flex gap-2'>
                  <input type='hidden' name='_action' value='update' />
                  <input type='hidden' name='oldLabel' value={label} />
                  <div className='w-4 mr-3'></div>
                  <input
                    type='text'
                    name='newLabel'
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    className='flex-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                    required
                    autoFocus
                  />
                  <button
                    type='submit'
                    disabled={isSubmitting}
                    className='px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm disabled:opacity-50'>
                    Enregistrer
                  </button>
                  <button
                    type='button'
                    onClick={() => {
                      setEditingLabel(null);
                      setEditLabel('');
                    }}
                    className='px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors text-sm'>
                    Annuler
                  </button>
                </Form>
              ) : (
                <div className='flex items-center'>
                  <input
                    type='checkbox'
                    checked={isSelected}
                    onChange={() => handleSelectLabel(label)}
                    className='w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 mr-3'
                    aria-label={`Sélectionner ${label}`}
                  />
                  <Link
                    to={`/articles?label=${encodeURIComponent(label)}`}
                    className='flex-1 text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors'>
                    {label}
                    <span className='ml-2 text-sm text-gray-500 dark:text-gray-400'>
                      ({labelCounts[label] || 0} article
                      {(labelCounts[label] || 0) !== 1 ? 's' : ''})
                    </span>
                  </Link>
                  <div className='flex gap-2'>
                    <button
                      onClick={() => {
                        setEditingLabel(label);
                        setEditLabel(label);
                      }}
                      className='p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors'
                      aria-label='Modifier'>
                      <svg
                        className='w-5 h-5'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'>
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                        />
                      </svg>
                    </button>
                    <Form method='post' className='inline'>
                      <input type='hidden' name='_action' value='check-delete' />
                      <input type='hidden' name='label' value={label} />
                      <button
                        type='submit'
                        disabled={isSubmitting}
                        className='p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors disabled:opacity-50'
                        aria-label='Supprimer'>
                        <svg
                          className='w-5 h-5'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'>
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                          />
                        </svg>
                      </button>
                    </Form>
                  </div>
                </div>
              )
            }
          />
        </div>
      </div>

      {/* Modal de confirmation de suppression */}
      {deleteConfirmation && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6'>
            <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-4'>
              Supprimer le label "{deleteConfirmation.label}"
            </h3>

            {deleteConfirmation.articlesCount > 0 ? (
              <>
                <div className='mb-4'>
                  <p className='text-gray-700 dark:text-gray-300 mb-2'>
                    ⚠️ <strong>{deleteConfirmation.articlesCount}</strong> article
                    {deleteConfirmation.articlesCount > 1 ? 's utilisent' : ' utilise'} ce label :
                  </p>
                  <div className='max-h-48 overflow-y-auto bg-gray-50 dark:bg-gray-700/50 rounded p-3 space-y-1'>
                    {deleteConfirmation.articles.map((article) => (
                      <div key={article.slug} className='text-sm text-gray-600 dark:text-gray-400'>
                        • {article.title}
                      </div>
                    ))}
                  </div>
                </div>
                <p className='text-gray-600 dark:text-gray-400 text-sm mb-6'>
                  Le label sera automatiquement retiré de tous ces articles.
                </p>
              </>
            ) : (
              <p className='text-gray-600 dark:text-gray-400 mb-6'>
                Aucun article n'utilise ce label. Vous pouvez le supprimer en toute sécurité.
              </p>
            )}

            <div className='flex gap-3 justify-end'>
              <button
                onClick={() => setDeleteConfirmation(null)}
                className='px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'>
                Annuler
              </button>
              <Form method='post'>
                <input type='hidden' name='_action' value='confirm-delete' />
                <input type='hidden' name='label' value={deleteConfirmation.label} />
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50'>
                  {isSubmitting ? 'Suppression...' : 'Confirmer la suppression'}
                </button>
              </Form>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmation de suppression multiple */}
      {deleteMultipleConfirmation && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto'>
            <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-4'>
              Supprimer {deleteMultipleConfirmation.labels.length} label
              {deleteMultipleConfirmation.labels.length > 1 ? 's' : ''}
            </h3>

            <div className='mb-4'>
              <p className='text-gray-700 dark:text-gray-300 mb-3'>Labels à supprimer :</p>
              <div className='flex flex-wrap gap-2 mb-4'>
                {deleteMultipleConfirmation.labels.map((label) => (
                  <span
                    key={label}
                    className='px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full text-sm font-medium'>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {deleteMultipleConfirmation.totalArticlesCount > 0 ? (
              <>
                <div className='mb-4'>
                  <p className='text-gray-700 dark:text-gray-300 mb-2'>
                    ⚠️ <strong>{deleteMultipleConfirmation.totalArticlesCount}</strong> article
                    {deleteMultipleConfirmation.totalArticlesCount > 1
                      ? 's sont impactés'
                      : ' est impacté'}{' '}
                    :
                  </p>
                  <div className='max-h-64 overflow-y-auto bg-gray-50 dark:bg-gray-700/50 rounded p-3 space-y-3'>
                    {Object.entries(deleteMultipleConfirmation.articlesMap).map(
                      ([label, articles]) => (
                        <div key={label} className='space-y-1'>
                          <p className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            {label} ({articles.length}) :
                          </p>
                          {articles.map((article) => (
                            <div
                              key={article.slug}
                              className='text-sm text-gray-600 dark:text-gray-400 ml-4'>
                              • {article.title}
                            </div>
                          ))}
                        </div>
                      )
                    )}
                  </div>
                </div>
                <p className='text-gray-600 dark:text-gray-400 text-sm mb-6'>
                  Les labels seront automatiquement retirés de tous ces articles.
                </p>
              </>
            ) : (
              <p className='text-gray-600 dark:text-gray-400 mb-6'>
                Aucun article n'utilise ces labels. Vous pouvez les supprimer en toute sécurité.
              </p>
            )}

            <div className='flex gap-3 justify-end'>
              <button
                onClick={() => setDeleteMultipleConfirmation(null)}
                className='px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'>
                Annuler
              </button>
              <Form method='post'>
                <input type='hidden' name='_action' value='confirm-delete-multiple' />
                {deleteMultipleConfirmation.labels.map((label) => (
                  <input key={label} type='hidden' name='labels' value={label} />
                ))}
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50'>
                  {isSubmitting ? 'Suppression...' : 'Confirmer la suppression'}
                </button>
              </Form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
