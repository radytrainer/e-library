
import { Book, Review } from './types';

export const FEATURED_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Art of Resilience',
    author: 'Marcus Aurelius',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ49fqgMj_H2giSk7M0ZPX1S9I-JS-NCiJOSBwLyGUO1XPV7ir6oTpjJSEm82y-0JC7K8uO--H8VNT_mgyldAaPiS9KPAZwCgVWsdR4qzLDdpkEyqNb5QsbOdnimnS9nI141_cMw4zpxXpPdQVzj9tr59xR9GSg2DJhexSgx1qYqhJ0IKhXbSk0eDI6yj52EF91hKqELJWPcaH6uOKKE_iJV601FeSscthckoI3f4Yc06g3QR7cfuIRQ1Z3Nt-DlLPxAS6VBG80mhB',
    rating: 4.9,
    reviewsCount: 2400,
    category: 'Philosophy',
    description: 'A deep dive into stoic wisdom for the modern age.'
  },
  {
    id: '2',
    title: 'Design Systems 2.0',
    author: 'Sarah Drasner',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc8ITtJmNUe7-pAauxJx-7wtn6SCOaKSEF9xHU2rpDmF_gRo4TVYP1786WUZ8jgFWBRQHvrIzyOe05ovawst2k2IkBj582bYum1nSnQX6_A4iqH45WUP57XMGDQULDPXkt8RuwNkHaZaNyXyOnb1t8jUbsZ9JDHQQwg8auZEbkGL-rffQIutkHhO1tuGWBh4zG2pGLU1b-dHBpUVIGprVB2c19i8lraCcMCx7p5YCGsGmjLxYKMu_ZY74YrmDrYHMrw20Pba9icNvv',
    rating: 4.8,
    reviewsCount: 1100,
    category: 'Technology',
    description: 'Scaling design for complex enterprise applications.'
  },
  {
    id: '3',
    title: 'Digital Renaissance',
    author: 'Joel Walmsley',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxR5liS2ZMcMlxLxtrFkshh4G9kqmkTl74pro-_6j8u1XDVatObMJcI7jUVjxsI15BrsxiKTY431D6BWp8cn9sopzBxVo1C2FUv3SwXOp5RWNG1UfDQZZBm3j6M8EMe_T5tnQ_iStxxoLO7ev_HmANBihLXIIrVfG6OwHcfJDmX11wknlEv40Aoei90oemup-zaHrXA6kzUbfE95kbNHYTwQ8SddHfWHXY18_zgDyRuGb_njuxJz4wkWhgNPMyqGi0ID7fPW09Vc96',
    rating: 5.0,
    reviewsCount: 900,
    category: 'Art',
    description: 'How technology is reshaping the creative landscape.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Sokha Chann',
    userInitials: 'SC',
    rating: 5,
    date: '2 days ago',
    comment: "Absolutely brilliant! The way Dr. Somnang explains the Big O notation and complexity analysis is the clearest I've ever seen. This has helped me tremendously in my technical interviews.",
    helpfulCount: 24
  },
  {
    id: 'r2',
    userName: 'Rotha Vann',
    userInitials: 'RV',
    rating: 4,
    date: '1 week ago',
    comment: "Great depth and structure. My only minor gripe is that some code snippets could have better syntax highlighting in the digital version, but the content itself is top-tier.",
    helpfulCount: 12
  }
];
