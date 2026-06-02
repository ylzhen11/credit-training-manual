import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, BookOpen, Package, Shield, ClipboardList, Scale, Cpu } from 'lucide-react';
import { categories, getTermsBySubCategory } from '../../data/terms';
import { useTermStore } from '../../store/useTermStore';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={16} />,
  Package: <Package size={16} />,
  Shield: <Shield size={16} />,
  ClipboardList: <ClipboardList size={16} />,
  Scale: <Scale size={16} />,
  Cpu: <Cpu size={16} />,
};

export default function Sidebar() {
  const location = useLocation();
  const { expandedCategories, toggleCategory, sidebarOpen, setSidebarOpen } = useTermStore();

  const isActive = (termId: string) => location.pathname === `/term/${termId}`;

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-16 left-0 bottom-0 w-72 bg-white border-r border-gray-200 overflow-y-auto z-40 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <nav className="p-4 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100 text-gray-700"
            onClick={() => setSidebarOpen(false)}
          >
            <BookOpen size={16} />
            首页概览
          </Link>

          <div className="h-px bg-gray-100 my-3" />

          {categories.map((category) => {
            const isExpanded = expandedCategories.includes(category.id);

            return (
              <div key={category.id}>
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100 text-gray-700"
                >
                  <span style={{ color: category.color }}>{iconMap[category.icon]}</span>
                  <span className="flex-1 text-left">{category.name}</span>
                  {isExpanded ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                </button>

                {isExpanded && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-gray-100 pl-3">
                    {category.subCategories.map((sub) => {
                      const subTerms = getTermsBySubCategory(category.id, sub.id);
                      return (
                        <div key={sub.id}>
                          <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            {sub.name}
                          </div>
                          {subTerms.map((term) => (
                            <Link
                              key={term.id}
                              to={`/term/${term.id}`}
                              onClick={() => setSidebarOpen(false)}
                              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                                isActive(term.id)
                                  ? 'bg-[#1e3a5f]/10 text-[#1e3a5f] font-medium'
                                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                              }`}
                            >
                              {term.name}
                            </Link>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
