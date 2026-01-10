import { useReducer, useCallback } from 'react';

/**
 * Types pour la gestion des labels
 */
interface DeleteConfirmation {
  label: string;
  articlesCount: number;
  articles: Array<{ slug: string; title: string }>;
}

interface DeleteMultipleConfirmation {
  labels: string[];
  totalArticlesCount: number;
  articlesMap: Record<string, Array<{ slug: string; title: string }>>;
}

interface LabelManagementState {
  isAddingLabel: boolean;
  editingLabel: string | null;
  newLabel: string;
  editLabel: string;
  deleteConfirmation: DeleteConfirmation | null;
  deleteMultipleConfirmation: DeleteMultipleConfirmation | null;
}

/**
 * Actions possibles pour le reducer
 */
type LabelManagementAction =
  | { type: 'START_ADDING' }
  | { type: 'CANCEL_ADDING' }
  | { type: 'SET_NEW_LABEL'; payload: string }
  | { type: 'START_EDITING'; payload: string }
  | { type: 'CANCEL_EDITING' }
  | { type: 'SET_EDIT_LABEL'; payload: string }
  | { type: 'SHOW_DELETE_CONFIRMATION'; payload: DeleteConfirmation }
  | { type: 'HIDE_DELETE_CONFIRMATION' }
  | { type: 'SHOW_DELETE_MULTIPLE_CONFIRMATION'; payload: DeleteMultipleConfirmation }
  | { type: 'HIDE_DELETE_MULTIPLE_CONFIRMATION' }
  | { type: 'RESET_FORM' };

/**
 * État initial du reducer
 */
const initialState: LabelManagementState = {
  isAddingLabel: false,
  editingLabel: null,
  newLabel: '',
  editLabel: '',
  deleteConfirmation: null,
  deleteMultipleConfirmation: null,
};

/**
 * Reducer pour la gestion des labels
 * Centralise toute la logique d'état complexe
 */
function labelManagementReducer(
  state: LabelManagementState,
  action: LabelManagementAction
): LabelManagementState {
  switch (action.type) {
    case 'START_ADDING':
      return {
        ...state,
        isAddingLabel: true,
        newLabel: '',
        editingLabel: null,
      };

    case 'CANCEL_ADDING':
      return {
        ...state,
        isAddingLabel: false,
        newLabel: '',
      };

    case 'SET_NEW_LABEL':
      return {
        ...state,
        newLabel: action.payload,
      };

    case 'START_EDITING':
      return {
        ...state,
        editingLabel: action.payload,
        editLabel: action.payload,
        isAddingLabel: false,
      };

    case 'CANCEL_EDITING':
      return {
        ...state,
        editingLabel: null,
        editLabel: '',
      };

    case 'SET_EDIT_LABEL':
      return {
        ...state,
        editLabel: action.payload,
      };

    case 'SHOW_DELETE_CONFIRMATION':
      return {
        ...state,
        deleteConfirmation: action.payload,
      };

    case 'HIDE_DELETE_CONFIRMATION':
      return {
        ...state,
        deleteConfirmation: null,
      };

    case 'SHOW_DELETE_MULTIPLE_CONFIRMATION':
      return {
        ...state,
        deleteMultipleConfirmation: action.payload,
      };

    case 'HIDE_DELETE_MULTIPLE_CONFIRMATION':
      return {
        ...state,
        deleteMultipleConfirmation: null,
      };

    case 'RESET_FORM':
      return initialState;

    default:
      return state;
  }
}

/**
 * Hook personnalisé pour la gestion des labels
 * Encapsule le reducer et fournit des fonctions helper
 */
export function useLabelManagement() {
  const [state, dispatch] = useReducer(labelManagementReducer, initialState);

  // Actions mémoïsées pour éviter les re-renders
  const startAdding = useCallback(() => dispatch({ type: 'START_ADDING' }), []);
  const cancelAdding = useCallback(() => dispatch({ type: 'CANCEL_ADDING' }), []);
  const setNewLabel = useCallback(
    (label: string) => dispatch({ type: 'SET_NEW_LABEL', payload: label }),
    []
  );

  const startEditing = useCallback(
    (label: string) => dispatch({ type: 'START_EDITING', payload: label }),
    []
  );
  const cancelEditing = useCallback(() => dispatch({ type: 'CANCEL_EDITING' }), []);
  const setEditLabel = useCallback(
    (label: string) => dispatch({ type: 'SET_EDIT_LABEL', payload: label }),
    []
  );

  const showDeleteConfirmation = useCallback(
    (confirmation: DeleteConfirmation) =>
      dispatch({ type: 'SHOW_DELETE_CONFIRMATION', payload: confirmation }),
    []
  );
  const hideDeleteConfirmation = useCallback(
    () => dispatch({ type: 'HIDE_DELETE_CONFIRMATION' }),
    []
  );

  const showDeleteMultipleConfirmation = useCallback(
    (confirmation: DeleteMultipleConfirmation) =>
      dispatch({ type: 'SHOW_DELETE_MULTIPLE_CONFIRMATION', payload: confirmation }),
    []
  );
  const hideDeleteMultipleConfirmation = useCallback(
    () => dispatch({ type: 'HIDE_DELETE_MULTIPLE_CONFIRMATION' }),
    []
  );

  const resetForm = useCallback(() => dispatch({ type: 'RESET_FORM' }), []);

  return {
    state,
    actions: {
      startAdding,
      cancelAdding,
      setNewLabel,
      startEditing,
      cancelEditing,
      setEditLabel,
      showDeleteConfirmation,
      hideDeleteConfirmation,
      showDeleteMultipleConfirmation,
      hideDeleteMultipleConfirmation,
      resetForm,
    },
  };
}
