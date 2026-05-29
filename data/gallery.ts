export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
  chapter?: string
  event?: string
  size?: 'sm' | 'md' | 'lg'
}

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    alt: 'Annual Business Summit',
    category: 'Summit',
    chapter: 'Chennai',
    event: 'Annual Business Summit 2024',
    size: 'lg',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
    alt: 'Networking Event',
    category: 'Networking',
    chapter: 'Chennai',
    event: 'Startup Founders Night',
    size: 'md',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
    alt: 'Business Workshop',
    category: 'Workshop',
    chapter: 'Pondicherry',
    event: 'Digital Marketing Masterclass',
    size: 'sm',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
    alt: 'Conference Hall',
    category: 'Conference',
    chapter: 'Chennai',
    event: 'Women in Business Conclave',
    size: 'md',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=800&q=80',
    alt: 'Team Discussion',
    category: 'Meetup',
    chapter: 'Pondicherry',
    event: 'Monthly Chapter Meetup',
    size: 'sm',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80',
    alt: 'Business Panel',
    category: 'Summit',
    chapter: 'Chennai',
    event: 'Finance Roundtable',
    size: 'lg',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    alt: 'Networking Lunch',
    category: 'Networking',
    chapter: 'Pondicherry',
    event: 'Founders Lunch',
    size: 'md',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
    alt: 'Team Meeting',
    category: 'Workshop',
    chapter: 'Chennai',
    event: 'Leadership Workshop',
    size: 'sm',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
    alt: 'Stage Presentation',
    category: 'Summit',
    chapter: 'Chennai',
    event: 'Annual Summit 2023',
    size: 'md',
  },
  {
    id: '10',
    src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80',
    alt: 'Celebration',
    category: 'Networking',
    chapter: 'Pondicherry',
    event: 'Chapter Anniversary',
    size: 'sm',
  },
  {
    id: '11',
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    alt: 'Team Collaboration',
    category: 'Workshop',
    chapter: 'Chennai',
    event: 'Startup Sprint',
    size: 'lg',
  },
  {
    id: '12',
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
    alt: 'Professional Meeting',
    category: 'Meetup',
    chapter: 'Pondicherry',
    event: 'Chapter Meetup Q2',
    size: 'md',
  },
]

export const galleryCategories = ['All', 'Summit', 'Networking', 'Workshop', 'Conference', 'Meetup']
