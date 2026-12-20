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
          <Link href="/pricing">{de ? 'Preise' : 'Pricing'}</Link>
          <Link href="/guides" className="h-nav__guides">{de ? 'Anleitungen' : 'Guides'}</Link>
          <Link href={de ? '/de#apps' : '/#apps'} className="h-btn h-btn--solid h-btn--sm">
            {de ? 'Apps laden' : 'Get the apps'}
          </Link>
        </nav>
      </div>
    </header>
  );
}
