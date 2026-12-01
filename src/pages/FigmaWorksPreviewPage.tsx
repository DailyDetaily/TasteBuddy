import { BASE, PLATING_FIGMA } from '../plating/catalog';

export default function FigmaWorksPreviewPage() {
  return (
    <main className="mx-auto max-w-xl space-y-6 px-5 py-12 text-[var(--tb-color-text-primary)]">
      <h1 className="text-2xl font-bold">Taste Buddy 디자인</h1>
      <nav aria-label="디자인 자료" className="flex flex-col items-start gap-4">
        <a className="underline" href={PLATING_FIGMA}>Figma 원본 열기</a>
        <a className="underline" href={BASE}>플레이팅 디자인 시스템 보기</a>
      </nav>
    </main>
  );
}
