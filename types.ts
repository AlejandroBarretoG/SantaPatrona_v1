
export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  color: string;
  icon: string;
  delay?: string;
}

export interface ValueCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  isAlt?: boolean;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
