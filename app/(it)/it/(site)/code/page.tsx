import type { ResolvingMetadata } from 'next';
import { CodePage } from '@/components/pages/CodePage';
import { pageMetadata } from '@/lib/metadata';

export function generateMetadata(_props: unknown, parent: ResolvingMetadata) {
  return pageMetadata('it', 'code', parent);
}

export default function Code() {
  return <CodePage lang="it" />;
}
