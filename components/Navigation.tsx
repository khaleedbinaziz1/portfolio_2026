import Link from 'next/link';

type NavigationProps = {
  de?: boolean;
  /** passed by older pages; unused */
  contentVisible?: boolean;
};

export default function Navigation({ de }: NavigationProps) {
  return (
    <header className="h-nav">
      <div className="h-wrap h-nav__in">
        <Link href={de ? '/de' : '/'} className="h-brand">
          Khaled Bin Aziz<i>.</i>
        </Link>
        <nav aria-label="Primary">
          <Link href={de ? '/de#apps' : '/#apps'}>Apps</Link>
          <Link href="/about">{de ? 'Über mich' : 'About'}</Link>
          <Link href={de ? '/de#apps' : '/#apps'} className="h-btn h-btn--solid h-btn--sm">
            {de ? 'Laden' : 'Download'}
          </Link>
        </nav>
      </div>
    </header>
  );
}
