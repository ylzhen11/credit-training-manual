import { Link } from 'react-router-dom';
import { BookOpen, Globe, FileText, ArrowRight, Link2 } from 'lucide-react';
import { Term, getTermById, getCategoryById } from '../../data/terms';

interface TermDetailProps {
  term: Term;
}

export default function TermDetail({ term }: TermDetailProps) {
  const category = getCategoryById(term.categoryId);

  return (
    <article className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ backgroundColor: `${category?.color}15`, color: category?.color }}
          >
            {category?.name}
          </span>
          <span className="text-xs text-gray-400">{term.pinyin}</span>
        </div>

        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{term.name}</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <Globe size={14} />
          <span className="font-mono">{term.english}</span>
        </div>

        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={16} className="text-[#1e3a5f]" />
            <span className="text-sm font-semibold text-[#1e3a5f]">定义</span>
          </div>
          <p className="text-gray-700 leading-relaxed text-sm">{term.definition}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8">
        <div className="flex items-center gap-2 mb-5">
          <FileText size={18} className="text-[#c5a55a]" />
          <h2 className="text-lg font-semibold text-gray-900">应用场景</h2>
        </div>

        <div className="space-y-4">
          {term.scenarios.map((scenario, index) => (
            <div key={index} className="border border-gray-100 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent px-5 py-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1e3a5f] text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{scenario.title}</h3>
                    <p className="text-xs text-gray-500">{scenario.description}</p>
                  </div>
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="bg-[#f8f9fb] rounded-lg p-4 border-l-3 border-[#c5a55a]">
                  <p className="text-gray-700 text-sm leading-relaxed">{scenario.example}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {term.relatedTerms.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 lg:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Link2 size={16} className="text-[#1e3a5f]" />
            <h2 className="text-lg font-semibold text-gray-900">相关术语</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {term.relatedTerms.map((relatedId) => {
              const related = getTermById(relatedId);
              if (!related) return null;
              return (
                <Link
                  key={relatedId}
                  to={`/term/${relatedId}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 hover:bg-[#1e3a5f]/10 rounded-lg text-sm text-gray-700 hover:text-[#1e3a5f] transition-colors border border-gray-100 hover:border-[#1e3a5f]/20"
                >
                  <span>{related.name}</span>
                  <ArrowRight size={12} />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}
