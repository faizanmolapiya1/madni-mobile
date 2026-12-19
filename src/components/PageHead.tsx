import { useEffect } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';

interface PageHeadProps {
  title: string;
  description?: string;
}

export const PageHead: React.FC<PageHeadProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = `${title} | ${STORE_CONFIG.brandName}`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
};
