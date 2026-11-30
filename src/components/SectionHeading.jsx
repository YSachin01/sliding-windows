export default function SectionHeading({ index, eyebrow, title, lede, as: Tag = "h2" }) {
  return (
    <header className="section-heading">
      {index ? <p className="section-heading__index">{index}</p> : null}
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag>{title}</Tag>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}
