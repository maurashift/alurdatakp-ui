import SideBar from '@/app/components/SideBar';
import TopBar from '@/app/components/TopBar';
import MainContent from '@/app/components/MainContent';

export default function Home({
  searchParams,
}: {
  searchParams: { section?: string; jenis?: string; nama?: string };
}) {
  const instansiOptions = ['Instansi 1', 'Instansi 2', 'Instansi 3'];
  const tahunOptions = ['2020', '2021', '2022', '2023', '2024', '2025'];

  return (
    <>
      <SideBar searchParams={searchParams} />
      <main className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-md min-h-full">
          <TopBar instansiOptions={instansiOptions} tahunOptions={tahunOptions} />
          <MainContent searchParams={searchParams} />
        </div>
      </main>
    </>
  );
}