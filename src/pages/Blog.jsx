import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { blogPosts, blogCategories } from '../data/blogPosts';
import { resolveBlogPost } from '../data/resolveBlogPost';
import { useLanguage } from '../contexts/LanguageContext';
import ScrollReveal from '../components/ScrollReveal';
import './Blog.css';

export default function Blog() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const localizedPosts = useMemo(() => blogPosts.map((p) => resolveBlogPost(p, locale)), [locale]);

  const filtered = localizedPosts.filter((p) => {
    const original = blogPosts.find((bp) => bp.slug === p.slug);
    const matchCat = activeCategory === 'All' || (original && original.category === activeCategory);
    const matchSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="blog">
      <div className="bg-mesh-1" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <div className="section-header" style={{ paddingTop: '2rem' }}>
            <span className="section-label">{t('blog.hero.label')}</span>
            <h1 className="section-title">
              {t('blog.hero.titleStart')}
              <span className="text-gradient">{t('blog.hero.titleAccent')}</span>
            </h1>
            <p className="section-subtitle">{t('blog.hero.subtitle')}</p>
          </div>
        </ScrollReveal>

        <div className="blog__controls">
          <div className="blog__search">
            <Search size={16} />
            <input type="text" placeholder={t('blog.search.placeholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="blog__categories">
            {blogCategories.map((c) => (
              <button key={c} type="button" className={`blog__cat ${activeCategory === c ? 'blog__cat--active' : ''}`}
                onClick={() => setActiveCategory(c)}>{t(`blog.cat.${c}`)}</button>
            ))}
          </div>
        </div>

        {filtered.length > 0 && (
          <ScrollReveal>
            <Link to={`/blog/${filtered[0].slug}`} className="blog__featured glass">
              <div className="blog__featured-img" style={{ background: 'linear-gradient(135deg, rgba(13,147,115,0.3), rgba(34,211,238,0.2))' }}>
                <span className="badge badge-primary">{filtered[0].category}</span>
              </div>
              <div className="blog__featured-content">
                <h2>{filtered[0].title}</h2>
                <p>{filtered[0].excerpt}</p>
                <div className="blog__meta"><Clock size={14} /> {filtered[0].readTime} · {filtered[0].date}</div>
                <span className="blog__read-more">{t('btn.readArticle')} <ArrowRight size={16} /></span>
              </div>
            </Link>
          </ScrollReveal>
        )}

        <div className="blog__grid">
          {filtered.slice(1).map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 80}>
              <Link to={`/blog/${post.slug}`} className="blog__card glass">
                <div className="blog__card-img" style={{ background: `linear-gradient(135deg, rgba(${i % 2 ? '167,139,250' : '245,158,11'},0.2), rgba(${i % 2 ? '244,114,182' : '13,147,115'},0.15))` }}>
                  <span className="badge badge-primary">{post.category}</span>
                </div>
                <div className="blog__card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog__meta"><Clock size={12} /> {post.readTime} · {post.date}</div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
