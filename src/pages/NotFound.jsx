import { Link } from "react-router-dom";
import { PageHero } from "../components/Hero";
import Seo from "../components/Seo";
import { pageMeta } from "../config/business";

export default function NotFound() {
  const meta = pageMeta("notFound");
  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero eyebrow="404" title="This page is not on the site" lede="The link may be out of date. The workshop pages are still one tap away.">
        <Link className="btn btn--gold" to="/">
          Back to the home page
        </Link>
      </PageHero>
    </>
  );
}
