import Link from "next/link";
import { fmtDate, pageCount, type Post } from "@/lib/blog";
import { Img } from "./ui";
import { PageHero } from "./page";

export function PostCard({ p, lead }: { p: Post; lead?: boolean }) {
  return (
    <article className={`post-card${lead ? " lead" : ""}`}>
      <Link href={`/blog/${p.slug}/`} className="pc-link">
        <div className="pc-img">
          {p.image ? (
            <Img src={p.image} alt={p.imageAlt ?? ""} priority={lead} sizes={lead ? "(max-width: 980px) 100vw, 60vw" : "(max-width: 640px) 100vw, 33vw"} />
          ) : (
            <span className="pc-ph" aria-hidden="true">
              {p.category}
            </span>
          )}
        </div>
        <div className="pc-body">
          <p className="pc-meta">
            <span>{p.category}</span>
            <time dateTime={p.date}>{fmtDate(p.date)}</time>
          </p>
          <h2 className="pc-title">{p.title}</h2>
          <p className="pc-desc">{p.description}</p>
          <span className="pc-more">Read more</span>
        </div>
      </Link>
    </article>
  );
}

export function BlogIndex({ posts, page }: { posts: Post[]; page: number }) {
  const pages = pageCount();
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero
        crumbs={page === 1 ? [{ label: "News & Guides" }] : [{ label: "News & Guides", href: "/blog/" }, { label: `Page ${page}` }]}
        label="The Singh Gun House Journal"
        title={page === 1 ? "News & Guides" : `News & Guides, page ${page}`}
        intro="Store news, licence updates and practical guidance on the care and safe keeping of sporting arms, from our counter in Sector 17."
      />
      <section className="pt-0">
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="note-sm">New articles are on the way. Please check back soon.</p>
          ) : (
            <div className="post-grid">
              {page === 1 && first ? <PostCard p={first} lead /> : first && <PostCard p={first} />}
              {rest.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>
          )}
          {pages > 1 && (
            <nav className="pager" aria-label="Pagination">
              {page > 1 && <Link href={page === 2 ? "/blog/" : `/blog/page/${page - 1}/`}>Newer</Link>}
              <span>
                Page {page} of {pages}
              </span>
              {page < pages && <Link href={`/blog/page/${page + 1}/`}>Older</Link>}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
