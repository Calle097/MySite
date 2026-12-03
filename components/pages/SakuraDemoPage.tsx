import { DICTS, type Lang } from '@/lib/i18n';
import { SakuraBadge } from '@/components/demos/SakuraBadge';
import { DemoLayout } from '@/components/DemoLayout';

export function SakuraDemoPage({ lang }: { lang: Lang }) {
  const dict = DICTS[lang];

  return (
    <DemoLayout lang={lang} slug="sakura" center>
      <SakuraBadge label={dict.demos.sakura.label} />
    </DemoLayout>
  );
}
