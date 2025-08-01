export type MenuNode = {
  label: string;
  href: string;
  icon?: string;
  children?: MenuNode[];
};

export const menuTree: MenuNode[] = [
  { label: 'Dashboard', href: '/' },
  {
    label: 'Data Kinerja Pemda',
    href: '?section=dkp',
    children: [
      {
        label: 'Input Jenis 1/IKU',
        href: '?section=dkp&jenis=iku',
        children: [
          { label: 'Input Nama Data 1', href: '?section=dkp&jenis=iku&nama=1' },
          { label: 'Input Nama Data 2', href: '?section=dkp&jenis=iku&nama=2' },
        ],
      },
      {
        label: 'Input Jenis 2/SPM',
        href: '?section=dkp&jenis=spm',
        children: [
          { label: 'Input Nama Data 1', href: '?section=dkp&jenis=spm&nama=1' },
          { label: 'Input Nama Data 2', href: '?section=dkp&jenis=spm&nama=2' },
        ],
      },
    ],
  },
  { label: 'Laporan', href: '?section=laporan' },
];