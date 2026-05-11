// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.metamorphosisstudio.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.metamorphosisstudio.com/","title_tag":"Custom Artwork Lexington & Transformative Spaces | Metamorphosis Studios","meta_description":"Interior design, custom artwork, faux finishing and transformative spaces in Lexington, Kentucky. Unique home items and quality design for homes and businesses."},{"page_url":"https://www.metamorphosisstudio.com/blank-1","title_tag":"Transformative Spaces Lexington & Design Services | Metamorphosis Studios","meta_description":"Full-service interior design in Lexington, KY. We transform homes with art, color, texture and custom details, guiding you from vision to finished, livable spaces."},{"page_url":"https://www.metamorphosisstudio.com/blank-2","title_tag":"Design Services Kentucky & Contact | Metamorphosis Studios","meta_description":"Contact Metamorphosis Studios in Lexington, KY for interior design, custom artwork and quality design services across Kentucky. By appointment, flexible hours."},{"page_url":"https://www.metamorphosisstudio.com/blank-3","title_tag":"Design Services Kentucky & Faux Finishing | Metamorphosis Studios","meta_description":"Interior design services in Lexington, Kentucky: color consultation, staging, kitchen and bath design, muraling, faux finishing and full home transformations."},{"page_url":"https://www.metamorphosisstudio.com/about-3","title_tag":"Custom Artwork & Faux Finishing Kentucky | Metamorphosis Studios","meta_description":"Custom artwork, fine art, faux finishing and muraling services from Metamorphosis Studios in Lexington, KY. Unique commissions and art for your home or business."},{"page_url":"https://www.metamorphosisstudio.com/portfolio","title_tag":"Transformative Spaces Lexington & Projects | Metamorphosis Studios","meta_description":"Browse Metamorphosis Studios projects in Lexington, KY and beyond. See transformative interior design, custom artwork, faux finishes and unique home spaces."},{"page_url":"https://www.metamorphosisstudio.com/shop-1","title_tag":"Unique Home Items & Custom Artwork Lexington | Metamorphosis Studios","meta_description":"Shop unique home items and custom artwork from Metamorphosis Studios in Lexington, KY. Discover original art, decor and statement pieces for curated interiors."},{"page_url":"https://www.metamorphosisstudio.com/shop","title_tag":"Unique Home Items & Home Decor Studio | Metamorphosis Studios","meta_description":"Online home decor studio for unique home items, original artwork and custom furnishings from Metamorphosis Studios in Lexington, Kentucky."}],"keywords":["custom artwork lexington","design services kentucky","home decor studio","faux finishing kentucky","transformative spaces lexington","unique home items","muraling services lexington","designer re-store lexington","quality design kentucky","children's design services"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://www.metamorphosisstudio.com/#home",
  "url": "https://www.metamorphosisstudio.com/",
  "name": "Metamorphosis Studios",
  "alternateName": "Metamorphosis Studios, LLC",
  "description": "Metamorphosis Studios is an interior design and custom artwork studio based in Lexington, KY, offering full-service design, custom artwork, faux finishing, murals, furniture design, staging, and renovation design for homes and spaces in Kentucky, Florida, North Carolina and beyond.",
  "image": [
    "https://static.wixstatic.com/media/32b72a_61b426bebbe34c9f83ee9eb09f9298a4~mv2.png/v1/crop/x_0,y_16,w_556,h_308/fill/w_598,h_331,al_c,lg_1,q_85,enc_avif,quality_auto/MetamorphosisLogoSmall_edited_edited.png",
    "https://static.wixstatic.com/media/32b72a_3e120a4ca04c4b86a3369f65b8cda671~mv2.jpg/v1/fill/w_310,h_384,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/32b72a_3e120a4ca04c4b86a3369f65b8cda671~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/32b72a_153451cffabe48ef9e9ebd588bada4aa%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/32b72a_153451cffabe48ef9e9ebd588bada4aa%7Emv2.png",
  "email": "mailto:support@metamorphosisco.com",
  "telephone": "+1-859-806-5844",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "266 East Short Street",
    "addressLocality": "Lexington",
    "addressRegion": "KY",
    "postalCode": "40502",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Lexington"
    },
    {
      "@type": "State",
      "name": "Kentucky"
    },
    {
      "@type": "State",
      "name": "Florida"
    },
    {
      "@type": "State",
      "name": "North Carolina"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Jennifer",
    "description": "Owner and Founder of Metamorphosis Studios, designer and artist specializing in interior design, custom artwork, faux finishing, and murals."
  },
  "foundingDate": "1999",
  "sameAs": [],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "20:00",
      "description": "By appointment"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "17:00",
      "description": "By appointment"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "18:00",
      "description": "By appointment"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Interior Design and Artwork Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Color Consultation and Color Palette Selection"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "3D Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Home Staging"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Kitchen and Bathroom Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Professional Organization"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Whole House Renovation Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bedroom Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Muraling and Faux Finishing"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Artwork or Wallpaper Match Painting"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Nursery Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Furniture Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Moodboards"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Project Management"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Exterior Color and Finish Selection"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Exterior Space Planning and Porch Design"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Lighting Design"
        }
      }
    ]
  },
  "makesOffer": {
    "@type": "Offer",
    "description": "Custom interior design, custom artwork, faux finishing, murals, furniture design, staging, and renovation design services tailored to residential and specialty spaces.",
    "itemOffered": {
      "@type": "Service",
      "name": "Interior Design and Custom Artwork Services"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
