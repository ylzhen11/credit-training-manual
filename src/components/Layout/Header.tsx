import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, BookOpen } from 'lucide-react';
import { searchTerms } from '../../data/terms';
import { useTermStore } from '../../store/useTermStore';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchTerms>>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useTermStore();

  useEffect(() => {
    if (keyword.trim()) {
      setResults(searchTerms(keyword.trim()));
    } else {
      setResults([]);
    }
  }, [keyword]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResults([]);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (termId: string) => {
    setKeyword('');
    setResults([]);
    setSearchOpen(false);
    navigate(`/term/${termId}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1e3a5f] shadow-lg">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/" className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 rounded-lg bg-[#c5a55a] flex items-center justify-center">
              <BookOpen size={18} className="text-[#1e3a5f]" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold leading-tight">信贷业务培训手册</h1>
              <p className="text-[10px] text-white/60 leading-tight">专业术语与场景</p>
            </div>
          </Link>
        </div>

        <div className="relative" ref={dropdownRef}>
          {searchOpen ? (
            <div className="flex items-center">
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="搜索术语..."
                  className="w-48 sm:w-64 h-9 pl-9 pr-3 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder:text-white/50 focus:outline-none focus:border-[#c5a55a] focus:bg-white/15 transition-all"
                  autoFocus
                />
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
              </div>
              <button
                onClick={() => { setSearchOpen(false); setKeyword(''); }}
                className="ml-2 p-2 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>

              {results.length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                  <div className="max-h-80 overflow-y-auto">
                    {results.slice(0, 8).map((term) => (
                      <button
                        key={term.id}
                        onClick={() => handleSelect(term.id)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                      >
                        <div className="font-medium text-[#1e3a5f] text-sm">{term.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{term.english}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <Search size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
