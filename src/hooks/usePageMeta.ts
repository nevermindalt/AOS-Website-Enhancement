import { useEffect } from 'react';

const SITE_NAME = 'AOS Africa';

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    const previousDescription = document
      .querySelector('meta[name="description"]')
      ?.getAttribute('content');

    if (title) {
      document.title = title.includes(SITE_NAME) ? title : `${title} -- ${SITE_NAME}`;
    }

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }

    return () => {
      document.title = previousTitle;
      if (previousDescription) {
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', previousDescription);
      }
    };
  }, [title, description]);
}
