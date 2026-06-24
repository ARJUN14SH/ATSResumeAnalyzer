import { useEffect } from "react";

export function Seo({ title, description, jsonLd }) {
  useEffect(() => {
    document.title = title ? `${title} | RocketMatch AI` : "RocketMatch AI";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description || "AI-powered resume analyzer and job matching platform.";

    const id = "jsonld-current-route";
    document.getElementById(id)?.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, jsonLd]);

  return null;
}
