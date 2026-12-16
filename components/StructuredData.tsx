import { personalInfo } from '@/data/personal';

export default function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Khaled Bin Aziz',
    jobTitle: 'Web App and AI Developer',
    url: personalInfo.siteUrl,
    image: `${personalInfo.siteUrl}/khaled_bin_aziz.png`,
    sameAs: [
      'https://github.com/khaleedbinaziz1',
      'https://www.linkedin.com/in/khaledbinaziz/',
    ],
    email: 'khaleedbinaziz@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chittagong',
      addressCountry: 'Bangladesh',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'East Delta University',
    },
    knowsAbout: [
      'React',
      'Next.js',
      'Node.js',
      'TypeScript',
      'MongoDB',
      'Express.js',
      'Web Development',
      'Full-Stack Development',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
