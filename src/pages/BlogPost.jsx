import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2 } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import { resolveBlogPost } from '../data/resolveBlogPost';
import { useLanguage } from '../contexts/LanguageContext';
import './BlogPost.css';

export default function BlogPost() {
  const { slug } = useParams();
  const { locale, t } = useLanguage();

  const post = useMemo(() => {
    const raw = blogPosts.find((p) => p.slug === slug);
    return raw ? resolveBlogPost(raw, locale) : null;
  }, [slug, locale]);

  if (!post) {
    return (
      <div className="blogpost container" style={{ textAlign: 'center', padding: '8rem 0' }}>
        <h1>{t('blogPost.notFound')}</h1>
        <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1rem' }}>{t('blogPost.backBlog')}</Link>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3).map((r) => resolveBlogPost(r, locale));

  return (
    <div className="blogpost">
      <div className="container">
        <Link to="/blog" className="blogpost__back"><ArrowLeft size={16} /> {t('blogPost.backBlog')}</Link>
        <article className="blogpost__article">
          <div className="blogpost__header">
            <span className="badge badge-primary">{post.category}</span>
            <h1>{post.title}</h1>
            <div className="blogpost__meta">
              <span><Clock size={14} /> {post.readTime}</span>
              <span>{post.date}</span>
            </div>
          </div>
          <div className="blogpost__content" dangerouslySetInnerHTML={{
            __html: post.content.replace(/\n## /g, '<h2>').replace(/\n### /g, '<h3>').replace(/\n\n/g, '</p><p>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
          }} />
          <div className="blogpost__share">
            <button type="button" className="btn btn-secondary btn-sm"><Share2 size={14} /> {t('btn.share')}</button>
          </div>
        </article>

        <div className="blogpost__related">
          <h2>{t('blogPost.related')}</h2>
          <div className="blogpost__related-grid">
            {related.map((r) => (
              <Link key={r.id} to={`/blog/${r.slug}`} className="blogpost__related-card glass">
                <span className="badge badge-primary">{r.category}</span>
                <h3>{r.title}</h3>
                <span className="blog__meta"><Clock size={12} /> {r.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
