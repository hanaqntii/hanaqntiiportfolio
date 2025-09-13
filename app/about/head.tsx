export default function Head() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Hana Ghanati",
      jobTitle: "Front-end Developer & UI/UX Designer",
      birthDate: "1991-04-23",
      birthPlace: "Qom, Iran",
      alumniOf: { "@type": "CollegeOrUniversity", name: "Azad University of Kashan" },
      url: "https://hanaqntii.com/about",
      sameAs: [
        "https://github.com/hanaqntii",
        "https://linkedin.com/in/hanaqntii"
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hanaqntii.com" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://hanaqntii.com/about" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Top Projects",
      itemListElement: [
        { "@type": "CreativeWork", position: 1, name: "Weather App", url: "https://hanaqntii.com/projects/weather-app", description: "Clean UI, context API, responsive design" },
        { "@type": "CreativeWork", position: 2, name: "Portfolio Site", url: "https://hanaqntii.com/projects/portfolio", description: "Playful Google-style concept portfolio" },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}