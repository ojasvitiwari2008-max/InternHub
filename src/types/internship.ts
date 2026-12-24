export type Domain = 'Development' | 'Design' | 'Data' | 'Security';

export type FilterDomain = 'All' | Domain;

export type WorkMode = 'Hybrid' | 'Remote' | 'On-site';

export type LoadStatus = 'loading' | 'success' | 'error';

export interface Internship {
  id: string;
  title: string;
  company: string;
  industry: string;
  domain: Domain;
  workMode: WorkMode;
  location: string;
  duration: string;
  term: string;
  stipend: string;
  postedLabel: string;
  keywords: string[];
  description: string;
  skills: string[];
  responsibilities: string[];
}

export interface AppliedRecord {
  internshipId: string;
  submittedAt: string;
  status: 'Submitted' | 'Under Review';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeLabel: string;
  read: boolean;
  internshipId?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  university: string;
  graduationYear: string;
  preferredDomains: Domain[];
  portfolioUrl: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  InternshipDetail: { internship: Internship };
  Login: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Explore: undefined;
  Saved: undefined;
  Applied: undefined;
  Profile: undefined;
};
