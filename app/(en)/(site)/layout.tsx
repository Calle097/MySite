import { SiteChrome } from '@/components/SiteChrome';

// `column` is the @column slot: each page's own part of the fancier
// version's column, beside the page itself (`children`).
export default function SiteLayout({ children, column }: { children: React.ReactNode; column: React.ReactNode }) {
  return (
    <SiteChrome lang="en" column={column}>
      {children}
    </SiteChrome>
  );
}
