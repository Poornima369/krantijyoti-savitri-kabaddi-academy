export type Language = 'en' | 'mr';

export type UserRole = 'admin' | 'editor';

export interface BilingualText {
  en: string;
  mr: string;
}

export type GalleryCategory = 'Training' | 'Matches' | 'Awards' | 'Events' | 'Education';

export interface ScheduleItem {
  id: string;
  slotKey: 'morning' | 'daytime' | 'evening';
  title: BilingualText;
  timeLabel: BilingualText;
  description: BilingualText;
  icon: 'sun' | 'book' | 'flame';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText;
  featuredImage: string;
  category: BilingualText;
  status: 'published' | 'draft';
  publishedAt: string;
  authorName: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  category: GalleryCategory;
  imageUrl: string;
  isPlaceholder?: boolean;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  category: 'about' | 'training' | 'education' | 'trials' | 'facilities' | 'contact';
  question: BilingualText;
  answer: BilingualText;
}

export interface EnquirySubmission {
  id: string;
  name: string;
  age: string;
  district: string;
  contactNumber: string;
  educationDetails: string;
  message: string;
  preferredLanguage: Language;
  status: 'new' | 'reviewed' | 'contacted';
  emailDeliveryStatus?: 'sent' | 'not-configured' | 'failed';
  emailRecipient?: string;
  createdAt: string;
}

export interface ImpactHighlight {
  id: string;
  value: BilingualText;
  label: BilingualText;
  detail: BilingualText;
}

export interface ProgrammeItem {
  id: string;
  number: string;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  pillar: 'kabaddi' | 'education' | 'empowerment';
}

export interface SiteSettings {
  academyName: BilingualText;
  trustName: BilingualText;
  mottoSanskrit: string;
  directorName: BilingualText;
  directorPhotoUrl: string;
  directorHeadline: BilingualText;
  directorIntro: BilingualText;
  directorPhilosophy: BilingualText;
  heroHeadline: BilingualText;
  heroSubheadline: BilingualText;
  introHeading: BilingualText;
  introBody: BilingualText;
  mission: BilingualText;
  vision: BilingualText;
  openTrialsHeading: BilingualText;
  openTrialsBody: BilingualText;
  address: BilingualText;
  phones: string[];
  enquiryEmail: string;
  instagramUrl: string;
  officialWebsiteUrl: string;
  donationHeading: BilingualText;
  donationBody: BilingualText;
  donationInstructions: BilingualText;
  donationDetails: {
    accountName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string;
    qrImageUrl: string;
    whatsappNumber: string;
  };
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  googleSiteVerification?: string;
  menuVisibility: {
    about: boolean;
    director: boolean;
    programmes: boolean;
    timings: boolean;
    gallery: boolean;
    blog: boolean;
    donate: boolean;
    faq: boolean;
    contact: boolean;
  };
  impactHighlights: ImpactHighlight[];
}

export interface PublicUser {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export interface AcademyDatabase {
  settings: SiteSettings;
  schedules: ScheduleItem[];
  programmes: ProgrammeItem[];
  blogs: BlogPost[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  enquiries: EnquirySubmission[];
}
