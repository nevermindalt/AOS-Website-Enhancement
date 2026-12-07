import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { posts } from '../data/posts';
import { usePageMeta } from '../hooks/usePageMeta';
import './BlogPage.scss';

export default function BlogPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [featuredPost, ...restPosts] = posts;

  usePageMeta(
    'News & Insights',
    'Découvrez les actualités, analyses et insights d’AOS Africa sur la communication, le marketing, le digital et les marques en Afrique.'
  );

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <PageHero
        eyebrow="News & Insights"
        title="Comprendre les marques, décoder les usages."
        subtitle="Nos regards sur la communication, le marketing, le digital et les dynamiques culturelles qui transforment les marchés africains."
        image={featuredPost.image}
        breadcrumb="Blog"
      />

      <section className="section blog-listing">
        <div className="container">
          <Reveal className="blog-featured">
            <Link
              to={`/blog/${featuredPost.slug}`}
              className="blog-featured__link"
              data-cursor="Lire"
            >
              <div className="blog-featured__media">
                <img src={featuredPost.image} alt={featuredPost.title} loading="eager" />
              </div>
              <div className="blog-featured__content">
                <span className="blog-meta">
                  <span>{featuredPost.category}</span>
                  <span>{featuredPost.dateLabel}</span>
                  <span>{featuredPost.readingTime}</span>
                </span>
                <h2>{featuredPost.title}</h2>
                <p>{featuredPost.excerpt}</p>
                <span className="blog-read-more">
                  Lire l’article
                  <Icon name="arrow-right" size={17} />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="blog-grid">
            {restPosts.map((post, index) => (
              <Reveal as="article" className="blog-card" delay={index * 70} key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="blog-card__link" data-cursor="Lire">
                  <div className="blog-card__media">
                    <img src={post.image} alt={post.title} loading="lazy" />
                  </div>
                  <div className="blog-card__content">
                    <span className="blog-meta">
                      <span>{post.category}</span>
                      <span>{post.dateLabel}</span>
                    </span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-read-more">
                      Lire l’article
                      <Icon name="arrow-right" size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="newsletter">
            <div className="newsletter__copy">
              <span className="eyebrow">Newsletter AOS</span>
              <h2>Recevez nos prochains insights.</h2>
              <p>
                Une sélection éditoriale pour suivre les tendances de la communication et les
                coulisses de nos projets, sans bruit inutile.
              </p>
            </div>

            {subscribed ? (
              <div className="newsletter__success" role="status">
                <Icon name="check" size={20} />
                Merci, votre inscription est bien prise en compte.
              </div>
            ) : (
              <form className="newsletter__form" onSubmit={handleSubscribe}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Votre adresse email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="vous@entreprise.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <Button type="submit" variant="gold" icon="send" iconPosition="left">
                  S’abonner
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
