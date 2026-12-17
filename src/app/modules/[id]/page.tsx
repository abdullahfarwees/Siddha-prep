import { modules } from '@/data/modules';
import ModuleDetailClient from './ModuleDetailClient';

export function generateStaticParams() {
  return modules.map((m) => ({ id: String(m.id) }));
}

export default function ModuleDetailPage({ params }: { params: { id: string } }) {
  return <ModuleDetailClient id={params.id} />;
}
