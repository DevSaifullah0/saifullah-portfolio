// Page title on the scoreboard: the heading, a seam, then the lead text.
export default function PageHeader({ title, accent, children }) {
  return (
    <header className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 md:pb-14 md:pt-20">
      <h1 className="rise max-w-5xl text-[clamp(2.6rem,7.4vw,6rem)] leading-[0.98]">
        {title}
        {accent && <span className="block text-chalk-dim">{accent}</span>}
      </h1>

      <div className="seam mt-6 max-w-xs" aria-hidden="true" />

      {children && (
        <div
          style={{ "--d": "140ms" }}
          className="rise mt-6 max-w-2xl text-lg text-chalk-dim md:text-xl md:leading-9"
        >
          {children}
        </div>
      )}
    </header>
  );
}
