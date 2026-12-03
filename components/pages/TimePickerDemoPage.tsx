import { DICTS, type Lang } from '@/lib/i18n';
import { TimePickerDemo } from '@/components/demos/TimePickerDemo';
import { DemoLayout } from '@/components/DemoLayout';

export function TimePickerDemoPage({ lang }: { lang: Lang }) {
  const dict = DICTS[lang].demos;

  return (
    <DemoLayout lang={lang} slug="time-picker">
      <TimePickerDemo strings={dict.timePicker} />
    </DemoLayout>
  );
}
