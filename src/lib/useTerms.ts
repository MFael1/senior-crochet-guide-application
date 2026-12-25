import { useCallback } from 'react';
import { useStore } from './store';
import { toTerms } from './terms';

/** Returns a function that converts US text to the learner's chosen terms. */
export function useTermText() {
  const { settings } = useStore();
  return useCallback((text: string, keep?: boolean) => (keep ? text : toTerms(text, settings.terms)), [settings.terms]);
}
