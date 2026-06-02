import { useState, useMemo } from 'react';
import { searchTerms, Term } from '../data/terms';

export function useSearch() {
  const [keyword, setKeyword] = useState('');

  const results: Term[] = useMemo(() => {
    if (!keyword.trim()) return [];
    return searchTerms(keyword.trim());
  }, [keyword]);

  const hasResults = results.length > 0;
  const isSearching = keyword.trim().length > 0;

  return { keyword, setKeyword, results, hasResults, isSearching };
}
