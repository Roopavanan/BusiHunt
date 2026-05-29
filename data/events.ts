export interface Event {
  id: string
  title: string
  date: string
  location: string
  attendees: number
  category: string
  href?: string
  image?: string
  description?: string
  chapter: string
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Annual Business Summit 2025',
    date: 'June 15, 2025',
    location: 'ITC Grand Chola, Chennai',
    attendees: 500,
    category: 'Summit',
    href: '#',
    chapter: 'Chennai',
    description: 'Our flagship annual gathering bringing together 500+ business leaders, investors, and entrepreneurs for a day of networking, learning, and deal-making.',
  },
  {
    id: '2',
    title: 'Startup Founders Networking Night',
    date: 'June 28, 2025',
    location: 'T-Nagar Business Hub, Chennai',
    attendees: 120,
    category: 'Networking',
    href: '#',
    chapter: 'Chennai',
    description: 'An exclusive evening networking event for startup founders and early-stage entrepreneurs.',
  },
  {
    id: '3',
    title: 'Digital Marketing Masterclass',
    date: 'July 5, 2025',
    location: 'Innovation Centre, Pondicherry',
    attendees: 80,
    category: 'Workshop',
    href: '#',
    chapter: 'Pondicherry',
    description: 'Hands-on workshop on modern digital marketing strategies for business growth.',
  },
  {
    id: '4',
    title: 'Women in Business Conclave',
    date: 'July 18, 2025',
    location: 'Park Hyatt, Chennai',
    attendees: 200,
    category: 'Conference',
    href: '#',
    chapter: 'Chennai',
    description: 'Empowering women entrepreneurs and executives with tools, networks, and inspiration.',
  },
  {
    id: '5',
    title: 'Monthly Chapter Meetup — Pondicherry',
    date: 'July 25, 2025',
    location: 'Le Club, Pondicherry',
    attendees: 60,
    category: 'Meetup',
    href: '#',
    chapter: 'Pondicherry',
    description: 'Regular monthly gathering of Pondicherry chapter members for networking and updates.',
  },
  {
    id: '6',
    title: 'Finance & Funding Roundtable',
    date: 'August 2, 2025',
    location: 'Leela Palace, Chennai',
    attendees: 40,
    category: 'Workshop',
    href: '#',
    chapter: 'Chennai',
    description: 'Exclusive roundtable with VCs, angel investors, and banking partners for funding-ready startups.',
  },
]
