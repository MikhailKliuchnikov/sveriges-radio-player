// The top of a channel or program page. The cover is also the background, magnified so far
// (see .detail-hero in App.css) that only the color of its corner is left.
export default function DetailHero({ image, title, subtitle, children }) {
  return (
    <div className="detail-hero" style={image ? { "--cover": `url("${image}")` } : undefined}>
      {image ? <img src={image} alt="" /> : null}
      <div>
        <h1>{title}</h1>
        {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
        {children ? <div className="hero-actions">{children}</div> : null}
      </div>
    </div>
  );
}
