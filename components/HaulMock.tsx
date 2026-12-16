const rows = [
  ['Apps', '18.4 GB', 72],
  ['Developer data', '26.1 GB', 100],
  ['Folders', '9.7 GB', 38],
] as const;

/** The Haul overview drawn in HTML with sample numbers, so no one's real disk is shown. */
export default function HaulMock() {
  return (
    <div className="h-win" role="img" aria-label="Haul’s overview screen with sample data: 54.2 GB could move to an external drive">
      <div className="h-win__side">
        <div className="h-win__dots"><i /><i /><i /></div>
        {['Overview', 'Transfer', 'Apps', 'Developer data', 'Folders', 'Clean up', 'Moved'].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="h-win__main">
        <p className="h-win__big"><b>54.2 GB</b> could move to Drive</p>
        <p className="h-win__sub">The original stays in the Trash until you empty it</p>
        <span className="h-win__btn">Review and move</span>
        {rows.map(([label, size, width]) => (
          <div key={label} className="h-win__row">
            <div><span>{label}</span><span>{size}</span></div>
            <div className="h-win__bar"><i style={{ width: `${width}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
