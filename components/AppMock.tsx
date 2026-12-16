/** Simple original illustration of each app, drawn in CSS. Swap for real screenshots once built. */
export default function AppMock({ id }: { id: string }) {
  return (
    <div className={`m m--${id}`} aria-hidden>
      <div className="m__screen">
        <span className="m__notch" />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="m__base" />
    </div>
  );
}
