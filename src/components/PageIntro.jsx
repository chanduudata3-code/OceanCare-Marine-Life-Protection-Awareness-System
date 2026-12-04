export default function PageIntro({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className={`page-intro${image ? ' page-intro-image' : ''}`} style={image ? { '--intro-image': `url("${image}")` } : undefined}>
      <div className="page-intro-inner">
        {image && <img className="sr-only" src={image} alt={imageAlt || ''} />}
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
