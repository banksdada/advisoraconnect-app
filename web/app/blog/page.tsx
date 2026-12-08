import Link from "next/link";

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Blog &amp; Updates</span>
          <h1 style={{ marginTop: 16 }}>From the Blog</h1>
          <p>Insights, legal tips, and updates from the Advisora team.</p>
          <div className="blog-cats" aria-label="Categories">
            <Link className="cat-pill active" href="/blog">All</Link>
          </div>
        </div>
      </section>
      <section className="content-section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="empty-state">
            <h3>No posts found</h3>
            <p>We have not published any posts yet.</p>
          </div>
        </div>
      </section>
    </>
  );
}
