import { useParams, Link } from 'react-router-dom';
import { getCategoryById, getTermsByCategory, getTermsBySubCategory } from '../data/terms';
import Breadcrumb from '../components/Layout/Breadcrumb';
import { ArrowRight, FileText } from 'lucide-react';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getCategoryById(categoryId || '');
  const terms = getTermsByCategory(categoryId || '');

  if (!category) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">分类不存在</p>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumb items={[{ label: category.name }]} />

      <div className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${category.color}15`, color: category.color }}
          >
            <FileText size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
            <p className="text-sm text-gray-500">{category.description}</p>
          </div>
        </div>
        <div className="text-sm text-gray-400 mt-2">
          共 {terms.length} 个术语 · {category.subCategories.length} 个子分类
        </div>
      </div>

      {category.subCategories.map((sub) => {
        const subTerms = getTermsBySubCategory(category.id, sub.id);
        return (
          <div key={sub.id} className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full" style={{ backgroundColor: category.color }} />
              {sub.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {subTerms.map((term) => (
                <Link
                  key={term.id}
                  to={`/term/${term.id}`}
                  className="group bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:border-gray-200 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm group-hover:text-[#1e3a5f] transition-colors">
                        {term.name}
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5 font-mono">{term.english}</p>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">{term.definition}</p>
                    </div>
                    <ArrowRight size={16} className="text-gray-300 group-hover:text-[#1e3a5f] transition-colors flex-shrink-0 ml-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
