import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
      <Link to="/" className="flex items-center gap-1 hover:text-[#1e3a5f] transition-colors">
        <Home size={14} />
        <span>首页</span>
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-gray-300" />
          {item.href ? (
            <Link to={item.href} className="hover:text-[#1e3a5f] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1e3a5f] font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
