export interface TeamMember {
  id: string
  name: string
  role: string
  image: string
  linkedin?: string
  twitter?: string
  bio: string
  chapter?: string
  isLeader?: boolean
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    role: 'Founder & President',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    linkedin: '#',
    twitter: '#',
    bio: 'Serial entrepreneur with 15+ years in business development and community building across South India.',
    chapter: 'Chennai',
    isLeader: true,
  },
  {
    id: '2',
    name: 'Priya Venkataraman',
    role: 'Vice President',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    linkedin: '#',
    bio: 'Executive coach and startup mentor helping founders scale their ventures across Tamil Nadu.',
    chapter: 'Chennai',
    isLeader: true,
  },
  {
    id: '3',
    name: 'Arjun Pillai',
    role: 'Chapter Director — Chennai',
    image: 'https://randomuser.me/api/portraits/men/55.jpg',
    linkedin: '#',
    bio: 'Business strategist driving the Chennai chapter growth and member engagement initiatives.',
    chapter: 'Chennai',
    isLeader: true,
  },
  {
    id: '4',
    name: 'Meena Subramaniam',
    role: 'Chapter Director — Pondicherry',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    linkedin: '#',
    bio: 'Accomplished business leader and community organiser spearheading the Pondicherry chapter.',
    chapter: 'Pondicherry',
    isLeader: true,
  },
  {
    id: '5',
    name: 'Karthik Balaji',
    role: 'Head of Events',
    image: 'https://randomuser.me/api/portraits/men/74.jpg',
    linkedin: '#',
    bio: 'Event production expert with expertise in curating high-impact business networking experiences.',
    chapter: 'Chennai',
  },
  {
    id: '6',
    name: 'Divya Nair',
    role: 'Marketing Director',
    image: 'https://randomuser.me/api/portraits/women/26.jpg',
    linkedin: '#',
    twitter: '#',
    bio: 'Digital marketing strategist helping Busi Hunt grow its community presence across platforms.',
    chapter: 'Chennai',
  },
  {
    id: '7',
    name: 'Suresh Pandian',
    role: 'Membership Lead',
    image: 'https://randomuser.me/api/portraits/men/11.jpg',
    linkedin: '#',
    bio: 'Relationship-focused professional managing member onboarding and community engagement.',
    chapter: 'Pondicherry',
  },
  {
    id: '8',
    name: 'Ananya Krishnamurthy',
    role: 'Program Manager',
    image: 'https://randomuser.me/api/portraits/women/38.jpg',
    linkedin: '#',
    bio: 'Operations and program management expert ensuring seamless chapter experiences for members.',
    chapter: 'Chennai',
  },
]
