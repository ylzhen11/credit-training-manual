import { Link } from 'react-router-dom';
import { BookOpen, Package, Shield, ClipboardList, Scale, Cpu, ArrowRight } from 'lucide-react';
import { Category, getTermsByCategory } from '../../data/terms';

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Package,
  Shield,
  ClipboardList,
  Scale,
  Cpu,
};

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.icon] || BookOpen;
  const termCount = getTermsByCategory(category.id).length;

  return (
    <Link
      to={`/category/${category.id}`}
      className="group relative bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-gray-200 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ backgroundColor: category.color }} />

      <div className="flex items-start gap-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${category.color}15`, color: category.color }}
        >
          <Icon size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm mb-1">{category.name}</h3>
          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{category.description}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${category.color}15`, color: category.color }}>
              {termCount} 个术语
            </span>
            <span className="text-xs text-gray-400">{category.subCategories.length} 个子分类</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight size={16} className="text-gray-400" />
      </div>
    </Link>
  );
}
