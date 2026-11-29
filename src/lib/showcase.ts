export type ShowcaseStatus = 'Interactive demo' | 'Proposed capability' | 'Product direction';
export interface ShowcaseSection {
  id: string;
  label: string;
  title: string;
  description: string;
  status: ShowcaseStatus;
  points: string[];
  screens: string[];
  journey?: string;
  note: string;
}

export const showcaseSections: ShowcaseSection[] = [
  { id: 'white-label', label: 'White label experience', title: 'Less lost.\nMore found.', description: 'Your community. Your brand. Our infrastructure.', status: 'Interactive demo', points: ['MidBurn identity, from arrival to reunion.', 'Lostly camp anchors the experience in the field.'], screens: ['welcome', 'desktop'], journey: '/festival', note: 'Illustrative MidBurn case study · No affiliation implied.' },
  { id: 'evolution', label: 'The product evolution', title: 'The experience is local.\nThe infrastructure is universal.', description: 'From helping one person find an item to equipping the venue that serves the whole community.', status: 'Product direction', points: ['The problem: scattered reports and a stressful moment.', 'The insight: venues already have the audience and the crew.', 'The model: B2B infrastructure, with an attendee-facing experience.', 'White label: the venue’s identity; Lostly’s underlying workflow.'], screens: ['welcome'], note: 'Strategic positioning · Institutional customer, attendee end user.' },
  { id: 'lost', label: 'Lost something', title: 'A few clues.\nA way back.', description: 'Start with what went missing, describe it or add a photo, then mark the place.', status: 'Interactive demo', points: ['Category → details or photo → location.', 'A name alone works for “Other” items.', 'The crew’s search unfolds before the sample match.'], screens: ['lost-category', 'lost-details', 'lost-location'], journey: '/festival/lost', note: 'Working interface demo · Reports are not saved or matched against real inventory.' },
  { id: 'found', label: 'Found something', title: 'Be someone’s\nway back.', description: 'Register the item, note where it was found, and bring it safely to the crew.', status: 'Interactive demo', points: ['Reuse the same photo and item-detail capture.', 'Add a location and an optional reward preference.', 'Follow the finder’s side through camp handover and reunion.'], screens: ['found-details', 'lost-location'], journey: '/festival/found', note: 'Working interface demo · Finder rewards are optional, separate from recovery costs.' },
  { id: 'matching', label: 'Smart matching', title: 'A spark.\nNot a certainty.', description: 'A possible match opens a path to verification, not an automatic ownership claim.', status: 'Interactive demo', points: ['Visible search → sample notification → possible match.', 'Current demo uses illustrative matches and in-app alerts.', 'Proposed: AI suggestions in a crew inbox, confirmed by a person.'], screens: ['search', 'notification', 'match'], journey: '/festival/claim', note: 'AI matching, real notifications and a saved match inbox are not connected.' },
  { id: 'verification', label: 'Ownership verification', title: 'The little things\nonly you know.', description: 'Familiar clues turn an anxious moment into a hopeful, playful ownership check.', status: 'Interactive demo', points: ['Multiple-choice questions generated from item attributes.', 'Color, brand, condition, contents and unique marks.', 'Two correct answers, capped by the available questions.'], screens: ['quiz', 'match'], journey: '/festival/claim', note: 'Interactive client-side quiz · Not production-grade identity or fraud verification.' },
  { id: 'recovery', label: 'Item recovery', title: 'You lost it in the dust.\nWe’ll get it home.', description: 'The demonstrated journey ends at Lostly camp, with a pickup pass and a sample handover.', status: 'Interactive demo', points: ['On-site: directions, camp pass and reunion are demonstrated.', 'Local delivery: proposed, subject to crew and service availability.', 'International shipping: proposed, subject to destination and carrier support.'], screens: ['pickup', 'pass', 'reunion'], journey: '/festival/claim', note: 'No reservations, payments or deliveries are made. Delivery costs and rewards stay separate.' },
  { id: 'organizer', label: 'The organizer’s perspective', title: 'One place for\nthe crew to work.', description: 'A proposed operations view: inventory, claims, reunions and recovery insights.', status: 'Proposed capability', points: ['Inventory and claim status in one place.', 'Human review before a suggested match is confirmed.', 'Recovery reporting for the venue, not public vanity metrics.'], screens: [], note: 'Proposed dashboard · Fictional dataset only · No live organizer dashboard is implemented.' },
  { id: 'readiness', label: 'Where we are today', title: 'A working experience.\nA clear next chapter.', description: 'The product journey is demonstrable. The operational infrastructure is the next build.', status: 'Product direction', points: ['Demonstrated: reporting, sample matching, quiz and camp reunion.', 'Next: saved reports, crew inventory and human-reviewed AI suggestions.', 'Then: live alerts and supported recovery services.'], screens: ['reunion'], journey: '/festival', note: 'All current reports, alerts, matches and handovers are illustrative, not live operations.' },
];

export const demoInventory = [
  { id: 'MB-024', item: 'Blue Nike bag', location: 'Art installation', state: 'Claim review' },
  { id: 'MB-025', item: 'Black sunglasses', location: 'Open playa', state: 'At camp' },
  { id: 'MB-026', item: 'Red bandana', location: 'Dance floor', state: 'Reunited' },
  { id: 'MB-027', item: 'Silver keyring', location: 'Open bar', state: 'At camp' },
  { id: 'MB-028', item: 'Green water bottle', location: 'Camps', state: 'Reunited' },
  { id: 'MB-029', item: 'White jacket', location: 'Dance floor', state: 'Claim review' },
  { id: 'MB-030', item: 'Brown hat', location: 'Open playa', state: 'At camp' },
  { id: 'MB-031', item: 'Phone', location: 'Camps', state: 'Reunited' },
];

export function inventorySummary(items = demoInventory) {
  const reunited = items.filter(item => item.state === 'Reunited').length;
  return { total: items.length, claims: items.filter(item => item.state === 'Claim review').length, reunited, recoveryRate: items.length ? Math.round(reunited / items.length * 1000) / 10 : 0 };
}

export function showcaseIndex(id: string | null) {
  const index = showcaseSections.findIndex(section => section.id === id);
  return index < 0 ? 0 : index;
}