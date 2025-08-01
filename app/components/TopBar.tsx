export default function TopBar({
  instansiOptions,
  tahunOptions,
}: {
  instansiOptions: string[];
  tahunOptions: string[];
}) {
  return (
    <header className="mb-6 flex items-center justify-between p-4 border-b">
      <div className="flex gap-4">
        <select className="p-2 border rounded-md">
          {instansiOptions.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select className="p-2 border rounded-md">
          {tahunOptions.map((y) => <option key={y}>{y}</option>)}
        </select>
        <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">
          Aktifkan
        </button>
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
        Admin Pemda
      </button>
    </header>
  );
}