export default function Footer({ site }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          &copy; {year} {site.author}. All rights reserved.
        </p>
        <div className="social-links">
          {site.social?.github && (
            <a href={site.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {site.social?.email && <a href={`mailto:${site.social.email}`}>Email</a>}
          {site.social?.twitter && (
            <a href={site.social.twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          )}
          {site.social?.linkedin && (
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          <a href="/feed.xml">RSS</a>
          <a href="/licenses/">오픈소스 고지</a>
        </div>
      </div>
    </footer>
  );
}
