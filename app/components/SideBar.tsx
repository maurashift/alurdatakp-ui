import Link from 'next/link';
import { menuTree } from '@/lib/menu';

export default function SideBar({
  searchParams,
}: {
  searchParams: { section?: string; jenis?: string; nama?: string };
}) {
  const activeSection = searchParams.section ?? '';

  return (
    <aside className="bg-indigo-800 text-white w-64 p-4 flex flex-col">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">DATA KINERJA PEMBANGUNAN</h1>
        <h2 className="text-sm text-indigo-300">Kabupaten Mahakam Ulu</h2>
      </header>

      <nav className="flex-1 space-y-2 text-sm">
        {menuTree.map((item) => (
          <NavItem key={item.href} item={item} activeSection={activeSection} searchParams={searchParams} />
        ))}
      </nav>
    </aside>
  );
}

function NavItem({
  item,
  activeSection,
  searchParams,
}: {
  item: import('@/lib/menu').MenuNode;
  activeSection: string;
  searchParams: Record<string, string | undefined>;
}) {
  const isActive = item.href.includes(activeSection);
  const subActive = item.children?.some((c) => c.href.includes(searchParams.jenis ?? ''));

  return (
    <div>
      <Link
        href={item.href}
        className={`block px-4 py-2 rounded cursor-pointer ${isActive ? 'bg-indigo-700' : 'hover:bg-indigo-600'}`}
      >
        {item.label}
      </Link>

      {item.children && (isActive || subActive) && (
        <ul className="ml-4 mt-1 space-y-1">
          {item.children.map((child) => (
            <NavItem key={child.href} item={child} activeSection={activeSection} searchParams={searchParams} />
          ))}
        </ul>
      )}
    </div>
  );
}