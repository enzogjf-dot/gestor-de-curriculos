import CurriculoDetail from '@/components/CurriculoDetail';

interface Params {
  params: {
    id: string;
  };
}

export default function CurriculoPage({ params }: Params) {
  return <CurriculoDetail id={params.id} />;
}
