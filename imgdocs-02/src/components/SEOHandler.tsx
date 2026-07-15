/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { toolsList } from '../data/toolsData';
import { blogPosts } from '../data/blogData';

interface SEOHandlerProps {
  activeTab: string;
  activeBlogSlug: string | null;
}

export default function SEOHandler({ activeTab, activeBlogSlug }: SEOHandlerProps) {
  useEffect(() => {
    const siteUrl = 'https://ais-pre-zerxabz2zyaezomibjj2pr-434381726081.asia-southeast1.run.app';
    let title = 'ImgDocs | Secure Client-Side PDF Tools & Free Converter';
    let description = 'Optimize, compress, convert, merge, split, rotate, and eSign PDF files 100% locally in your browser memory. No server uploads, absolute file privacy and security.';
    let canonical = siteUrl;
    let schemas: any[] = [];

    // Base organization and Website schemas (always present)
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      'name': 'ImgDocs Technologies',
      'url': siteUrl,
      'logo': `${siteUrl}/logo.png`,
      'sameAs': [
        'https://twitter.com/imgdocs',
        'https://github.com/imgdocs'
      ]
    };

    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      'name': 'ImgDocs',
      'url': siteUrl,
      'potentialAction': {
        '@type': 'SearchAction',
        'target': `${siteUrl}/?search={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    };

    schemas.push(orgSchema, websiteSchema);

    // Normalize specific tabs/tools
    if (activeTab === 'home') {
      title = 'ImgDocs | Secure Client-Side PDF Converter & Document Suite';
      description = 'Free high-quality PDF tools running entirely in your browser session. Compress, merge, split, and convert files safely without cloud uploads.';
      canonical = siteUrl;
    } else if (activeTab === 'blog') {
      title = 'ImgDocs Blog | Expert PDF & Document Productivity Tutorials';
      description = 'Read our comprehensive guides, safety instructions, and expert tips on document compression, encryption standards, and digital workflows.';
      canonical = `${siteUrl}/?page=blog`;
      
      // Add Breadcrumb
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteUrl },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog Library', 'item': `${siteUrl}/?page=blog` }
        ]
      });
    } else if (activeTab === 'blog-post' && activeBlogSlug) {
      const post = blogPosts.find(p => p.slug === activeBlogSlug);
      if (post) {
        title = `${post.title} | ImgDocs Library`;
        description = post.summary;
        canonical = `${siteUrl}/?blog=${post.slug}`;

        // Blog Posting Schema
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'headline': post.title,
          'description': post.summary,
          'datePublished': post.date,
          'author': {
            '@type': 'Organization',
            'name': 'ImgDocs Editorial Team',
            'url': siteUrl
          },
          'publisher': orgSchema,
          'mainEntityOfPage': {
            '@type': 'WebPage',
            '@id': canonical
          }
        });

        // Breadcrumb
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteUrl },
            { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${siteUrl}/?page=blog` },
            { '@type': 'ListItem', 'position': 3, 'name': post.title, 'item': canonical }
          ]
        });
      }
    } else if (['about', 'contact', 'feature-requests', 'help', 'releases', 'api', 'careers'].includes(activeTab)) {
      const displayNames: Record<string, string> = {
        'about': 'About Us',
        'contact': 'Contact Us',
        'feature-requests': 'Feature Requests Board',
        'help': 'Help Center',
        'releases': 'Release Notes',
        'api': 'API Documentation',
        'careers': 'Careers & Opportunities'
      };
      const displayName = displayNames[activeTab] || 'Info Page';
      title = `${displayName} | ImgDocs Free PDF Suite`;
      description = `Learn more about our ${displayName.toLowerCase()} policies. ImgDocs provides browser-native tools to keep document conversions safe and instant.`;
      canonical = `${siteUrl}/?page=${activeTab}`;

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteUrl },
          { '@type': 'ListItem', 'position': 2, 'name': displayName, 'item': canonical }
        ]
      });
    } else if (['privacy', 'terms', 'cookie', 'disclaimer', 'dmca'].includes(activeTab)) {
      const displayNames: Record<string, string> = {
        'privacy': 'Privacy Policy',
        'terms': 'Terms of Service',
        'cookie': 'Cookie Policy',
        'disclaimer': 'Legal Disclaimer',
        'dmca': 'DMCA Take-Down Compliance'
      };
      const displayName = displayNames[activeTab] || 'Legal Compliance';
      title = `${displayName} | ImgDocs Compliance Hub`;
      description = `Review the official ImgDocs ${displayName.toLowerCase()}. We process files entirely in your browser session, storing zero user data on remote systems.`;
      canonical = `${siteUrl}/?page=${activeTab}`;

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteUrl },
          { '@type': 'ListItem', 'position': 2, 'name': displayName, 'item': canonical }
        ]
      });
    } else {
      // It is a specific PDF tool
      const normalizedTab = activeTab.replace('_', '-');
      const tool = toolsList.find(t => t.id === activeTab || t.id === normalizedTab);
      if (tool) {
        title = `${tool.title} | Free Client-Side Tool | ImgDocs`;
        description = tool.shortDescription;
        canonical = `${siteUrl}/?tool=${tool.id}`;

        // SoftwareApplication Schema
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          'name': tool.title,
          'applicationCategory': 'BusinessApplication',
          'operatingSystem': 'Web, Windows, macOS, Android, iOS',
          'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'USD'
          },
          'description': tool.shortDescription,
          'browserRequirements': 'Requires HTML5, WebAssembly and modern browser support.'
        });

        // FAQ Schema from tool.faqs
        if (tool.faqs && tool.faqs.length > 0) {
          schemas.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': tool.faqs.map(faq => ({
              '@type': 'Question',
              'name': faq.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.a
              }
            }))
          });
        }

        // Breadcrumb
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': siteUrl },
            { '@type': 'ListItem', 'position': 2, 'name': tool.title, 'item': canonical }
          ]
        });
      }
    }

    // Apply basic meta tags to the HTML head
    document.title = title;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    // Open Graph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    // Open Graph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    // Open Graph Type
    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement('meta');
      ogType.setAttribute('property', 'og:type');
      document.head.appendChild(ogType);
    }
    ogType.setAttribute('content', activeTab === 'blog-post' ? 'article' : 'website');

    // Twitter Card
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement('meta');
      twitterCard.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute('content', 'summary_large_image');

    // Remove old schema scripts
    const oldScripts = document.querySelectorAll('script[id^="jsonld-schema-"]');
    oldScripts.forEach(s => s.remove());

    // Append new schema scripts
    schemas.forEach((schema, idx) => {
      const script = document.createElement('script');
      script.id = `jsonld-schema-${idx}`;
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(schema);
      document.head.appendChild(script);
    });

  }, [activeTab, activeBlogSlug]);

  return null; // Side effect component
}
