export default function MainContent({
  searchParams,
}: {
  searchParams: { section?: string; jenis?: string; nama?: string };
}) {
  const { section, jenis, nama } = searchParams;

  if (section === 'dkp' && jenis && nama)
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-2">Input Nama Data {nama}</h2>
        <p className="text-gray-600">
          Anda berada di: Data Kinerja Pemda &gt; {jenis} &gt; Nama Data {nama}
        </p>
      </div>
    );

  if (section === 'laporan')
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Download Laporan</h2>
        <div className="flex gap-4">
          <button className="bg-red-500 text-white px-6 py-3 rounded-md">Download PDF</button>
          <button className="bg-green-500 text-white px-6 py-3 rounded-md">Download Excel</button>
        </div>
      </div>
    );

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Selamat Datang, Admin Pemda</h2>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md">Download Panduan</button>
    </div>
  );
}