import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { personalInfo } from '@/data/personal';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this website and its Mac apps do with your data.',
};

const SECTIONS = [
  ['Who is responsible', `Khaled Bin Aziz, Chattogram, Bangladesh. Contact: ${personalInfo.email}.`],
  ['This website', 'The site has no analytics, advertising or tracking scripts of its own. The hosting provider processes technical data such as your IP address to deliver pages and keep them secure. Student resource pages link to other sites, such as YouTube, which have their own privacy rules.'],
  ['Buying', 'Payments are handled by Polar, which acts as the seller of record. Polar receives your payment details and e-mail address and sends you the license key and receipt. I see your name, e-mail address and country on the order, and use them only for support and your license.'],
  ['If you email me', 'Your address and message are used only to answer you, or to send you news about an app you asked about. Ask me to delete them at any time.'],
  ['The apps', 'The apps work on your Mac. They have no accounts and send no files, audio, calendar or clipboard data to me. Unlocking a paid app sends its license key to Polar, the payment provider. Ringlog connects only to your own router. Shelf keeps your clipboard history on your Mac, currently without encryption; you can pause, clear or limit it.'],
  ['Your rights', 'Under the GDPR you can ask to see, correct or delete your data, object to its use, and complain to your data protection authority.'],
];

export default function PrivacyPage() {
  return (
    <div className="v2">
      <Navigation />
      <main className="h-wrap h-block h-legal">
        <h2>Privacy</h2>
        {SECTIONS.map(([title, text]) => (
          <section key={title}>
            <h3>{title}</h3>
            <p className="h-lede">{text}</p>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
