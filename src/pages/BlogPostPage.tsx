import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { CtaBanner } from '../components/sections/CtaBanner';
import { getPostBySlug, posts } from '../data/posts';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';
import './BlogPostPage.scss';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  usePageMeta(post?.title ?? 'Article introuvable', post?.excerpt);

  if (!post) {
    return <NotFoundPage />;
  }

  const currentIndex = posts.findIndex((item) => item.slug === post.slug);
  const nextPost = posts[(currentIndex + 1) % posts.length];
  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const shareUrl = `${site.url}/blog/${post.slug}`;

  return (
    <article className="blog-post">
      <PageHero
        eyebrow={`${post.category} — ${post.dateLabel}`}
        title={post.title}
        subtitle={post.excerpt}
        image={post.image}
        breadcrumb="Blog"
      />

      <section className="section blog-post__body">
        <div className="container blog-post__grid">
          <div className="blog-article">
            <div className="blog-article__meta">
              <span>
                <Icon name="calendar" size={15} />
                {post.dateLabel}
              </span>
              <span>
                <Icon name="clock" size={15} />
                {post.readingTime}
              </span>
              <span>
                <Icon name="pen-tool" size={15} />
                AOS Africa
              </span>
            </div>

            <div className="blog-article__content">
              <p className="blog-article__lead">{post.body[0]}</p>

              <h2>Une question de cohérence</h2>
              <p>{post.body[1]}</p>

              <blockquote>
                <Icon name="quote" size={30} />
                <p>
                  Une marque forte ne se contente pas d’être visible : elle crée une expérience
                  cohérente, du premier message jusqu’au souvenir laissé au public.
                </p>
              </blockquote>

              <h2>Ce que cela change pour les marques</h2>
              <p>{post.body[2]}</p>

              <p>
                Pour aller plus loin, nos équipes peuvent vous accompagner dans la construction d’un
                diagnostic de marque, d’une plateforme de communication ou d’un dispositif intégré
                adapté à vos enjeux de croissance.
              </p>
            </div>

            <div className="blog-article__footer">
              <div className="blog-tags">
                <span>Communication</span>
                <span>Stratégie</span>
                <span>Marque</span>
              </div>

              <div className="blog-share">
                <span>Partager</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur LinkedIn"
                >
                  <Icon name="external-link" size={16} />
                </a>
                <a
                  href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur X"
                >
                  <Icon name="x" size={16} />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Partager sur Facebook"
                >
                  <Icon name="facebook" size={16} />
                </a>
              </div>
            </div>
          </div>

          <aside className="blog-post__aside">
            <div className="blog-side-card">
              <span className="eyebrow">Votre projet</span>
              <h2>Besoin d’un regard extérieur ?</h2>
              <p>
                Nous vous aidons à clarifier votre positionnement, vos messages et les points de
                contact qui comptent vraiment.
              </p>
              <Button to="/contact" variant="gold" icon="arrow-right" fullWidth cursorLabel="Parlons">
                Prendre contact
              </Button>
            </div>

            <div className="blog-related">
              <h2>À lire aussi</h2>
              {relatedPosts.map((item) => (
                <Link to={`/blog/${item.slug}`} className="blog-related__item" key={item.slug}>
                  <img src={item.image} alt="" loading="lazy" />
                  <div>
                    <span>{item.dateLabel}</span>
                    <strong>{item.title}</strong>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <nav className="blog-post-nav" aria-label="Navigation entre les articles">
        <div className="container">
          <Link to={`/blog/${nextPost.slug}`} className="blog-post-nav__next">
            <span>Article suivant</span>
            <strong>{nextPost.title}</strong>
            <Icon name="arrow-right" size={20} />
          </Link>
        </div>
      </nav>

      <CtaBanner
        eyebrow="Passons à l’action"
        title="Et si nous écrivions la prochaine étape de votre marque ?"
        text="Un diagnostic, une campagne, une plateforme digitale : parlons de ce qui aurait le plus d’impact pour vous."
        primaryLabel="Démarrer la conversation"
      />
    </article>
  );
}
