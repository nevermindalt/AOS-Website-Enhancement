import { PageHero } from '../components/layout/PageHero';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export default function FaqPage() {
  usePageMeta(
    'FAQ',
    'Retrouvez les réponses aux questions fréquentes sur AOS Africa, ses services, ses méthodes, ses délais et son accompagnement.'
  );

  return (
    <>
      <PageHero
        eyebrow="Foire aux questions"
        title="Les réponses avant de commencer."
        subtitle="Bienvenue dans notre section FAQ. Nous répondons ici aux questions les plus fréquentes sur l’agence, nos services et notre approche. Si vous ne trouvez pas votre réponse, contactez-nous."
        image="/assets/images/2023/12/cheerful-confident-mature-african-american-businessman-in-glasses-and-casual-working-on-laptop-in.jpg"
        breadcrumb="FAQ"
      />

      <FaqSection variant="page" />

      <CtaBanner
        eyebrow="Une question reste ouverte ?"
        title="Notre équipe est disponible pour y répondre."
        text="Écrivez-nous ou appelez-nous directement. Nous prendrons le temps de comprendre votre besoin avant de vous orienter."
        primaryLabel="Contacter l’agence"
      />
    </>
  );
}
