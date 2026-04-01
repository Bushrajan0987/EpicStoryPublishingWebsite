import { useEffect } from 'react';

const useSEO = ({ title, description, keywords, canonical }) => {
  useEffect(() => {
    // Set Document Title
    const finalTitle = title || "Epic Story Publishing | Professional Book Writing & Publishing";
    document.title = finalTitle;

    // Set Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    const finalDescription = description || "Your journey from manuscript to masterpiece starts here. We provide professional book writing, editing, design, and publishing services.";
    if (metaDescription) {
      metaDescription.setAttribute('content', finalDescription);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      metaDescription.content = finalDescription;
      document.head.appendChild(metaDescription);
    }

    // Set Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    const finalKeywords = keywords || "book publishing, ghostwriting, book design, author services";
    if (metaKeywords) {
      metaKeywords.setAttribute('content', finalKeywords);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      metaKeywords.content = finalKeywords;
      document.head.appendChild(metaKeywords);
    }

    // Set Canonical URL
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    const finalCanonical = canonical ? (window.location.origin + canonical) : window.location.href;
    if (linkCanonical) {
      linkCanonical.setAttribute('href', finalCanonical);
    } else {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      linkCanonical.href = finalCanonical;
      document.head.appendChild(linkCanonical);
    }
  }, [title, description, keywords, canonical]);
};

export default useSEO;
