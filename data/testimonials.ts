export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  image: string
  quote: string
  chapter: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Vikram Anand',
    role: 'CEO',
    company: 'TechBridge Solutions',
    image: 'https://randomuser.me/api/portraits/men/23.jpg',
    quote: 'Busi Hunt transformed how I build business relationships. Within 3 months of joining the Chennai chapter, I closed two partnerships that doubled my revenue.',
    chapter: 'Chennai Chapter',
  },
  {
    id: '2',
    name: 'Lakshmi Rajan',
    role: 'Founder',
    company: 'EcoVentures India',
    image: 'https://randomuser.me/api/portraits/women/19.jpg',
    quote: 'The quality of people in this network is extraordinary. Every meeting leads to a genuine connection. Busi Hunt is not just networking — it\'s community.',
    chapter: 'Pondicherry Chapter',
  },
  {
    id: '3',
    name: 'Sanjay Krishnan',
    role: 'Managing Director',
    company: 'Krishnan & Associates',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    quote: 'I\'ve been part of many networking groups but Busi Hunt stands out for its curated events and the genuine relationships it fosters among serious business people.',
    chapter: 'Chennai Chapter',
  },
  {
    id: '4',
    name: 'Kavitha Mohan',
    role: 'Director',
    company: 'Sunrise Exports',
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    quote: 'As a woman entrepreneur, finding a supportive and professional network was challenging. Busi Hunt gave me exactly that — a community that celebrates success.',
    chapter: 'Pondicherry Chapter',
  },
  {
    id: '5',
    name: 'Ravi Chandrasekaran',
    role: 'CTO',
    company: 'CloudEdge Technologies',
    image: 'https://randomuser.me/api/portraits/men/67.jpg',
    quote: 'The events are world-class and the connections are real. I met my co-founder at a Busi Hunt event. This community changes lives.',
    chapter: 'Chennai Chapter',
  },
  {
    id: '6',
    name: 'Nithya Balakrishnan',
    role: 'Entrepreneur',
    company: 'The Creative Studio',
    image: 'https://randomuser.me/api/portraits/women/51.jpg',
    quote: 'Busi Hunt helped me transition from employee to entrepreneur with confidence. The mentorship and peer support I found here is priceless.',
    chapter: 'Chennai Chapter',
  },
]
