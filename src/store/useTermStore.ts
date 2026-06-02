import { create } from 'zustand';

interface TermStore {
  selectedTermId: string | null;
  selectedCategoryId: string | null;
  selectedSubCategoryId: string | null;
  expandedCategories: string[];
  searchKeyword: string;
  sidebarOpen: boolean;
  setSelectedTermId: (id: string | null) => void;
  setSelectedCategoryId: (id: string | null) => void;
  setSelectedSubCategoryId: (id: string | null) => void;
  toggleCategory: (categoryId: string) => void;
  setSearchKeyword: (keyword: string) => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useTermStore = create<TermStore>((set) => ({
  selectedTermId: null,
  selectedCategoryId: null,
  selectedSubCategoryId: null,
  expandedCategories: [],
  searchKeyword: '',
  sidebarOpen: false,
  setSelectedTermId: (id) => set({ selectedTermId: id }),
  setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
  setSelectedSubCategoryId: (id) => set({ selectedSubCategoryId: id }),
  toggleCategory: (categoryId) =>
    set((state) => ({
      expandedCategories: state.expandedCategories.includes(categoryId)
        ? state.expandedCategories.filter((id) => id !== categoryId)
        : [...state.expandedCategories, categoryId],
    })),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
