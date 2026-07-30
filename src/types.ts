export interface Testimonial {
  id: string;
  name: string;
  age: number;
  role: string;
  text: string;
  rating: number;
  avatarSeed: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}
