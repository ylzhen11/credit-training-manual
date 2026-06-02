import Hero from '../components/Home/Hero';
import CategoryCard from '../components/Home/CategoryCard';
import { categories } from '../data/terms';

export default function HomePage() {
  return (
    <div>
      <Hero />

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-1">术语分类</h2>
        <p className="text-sm text-gray-500">选择分类开始学习信贷业务专业术语</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
