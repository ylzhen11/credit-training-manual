import { useParams } from 'react-router-dom';
import { getTermById, getCategoryById } from '../data/terms';
import Breadcrumb from '../components/Layout/Breadcrumb';
import TermDetail from '../components/Term/TermDetail';

export default function TermPage() {
  const { termId } = useParams<{ termId: string }>();
  const term = getTermById(termId || '');
  const category = term ? getCategoryById(term.categoryId) : undefined;

  if (!term) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">术语不存在</p>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumb
        items={[
          { label: category?.name || '', href: `/category/${term.categoryId}` },
          { label: term.name },
        ]}
      />
      <TermDetail term={term} />
    </div>
  );
}
