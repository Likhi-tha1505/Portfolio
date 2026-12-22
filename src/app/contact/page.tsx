import { ContactStationClient } from '@/components/ContactStationClient';
import { DEFAULT_PROFILE } from '@/lib/default-data';

export default function ContactPage() {
  return <ContactStationClient profile={DEFAULT_PROFILE} />;
}
