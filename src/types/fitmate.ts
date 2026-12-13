export type ThemeMode = 'light' | 'dark';

export interface BranchOption {
  id: string;
  company: string;
  branch: string;
  location: string;
  currency: string;
}

export interface UserSession {
  email: string;
  name: string;
  role: string;
  company: string;
  branchId: string;
  branchName: string;
  avatar?: string;
  phone?: string;
}

export const DEFAULT_USER_AVATAR = '/src/assets/images/user_admin_avatar_1797172114247.jpg';

export const USER_AVATAR_PRESETS = [
  { label: 'Executive', src: '/src/assets/images/user_admin_avatar_1797172114247.jpg' },
  { label: 'Manager 1', src: '/src/assets/images/trainer_thasbil_1797170489823.jpg' },
  { label: 'Manager 2', src: '/src/assets/images/trainer_salman_1797170491798.jpg' },
  { label: 'Manager 3', src: '/src/assets/images/trainer_savad_1797170491377.jpg' },
  { label: 'Manager 4', src: '/src/assets/images/trainer_tony_1797170491147.jpg' },
];

export const FITMATE_BRANCHES: BranchOption[] = [
  {
    id: 'wukair',
    company: 'Eagle Fitness',
    branch: 'Wukair',
    location: 'Al Wukair Branch',
    currency: 'QAR',
  },
  {
    id: 'main',
    company: 'Eagle Fitness',
    branch: 'Doha Central',
    location: 'Flagship Club',
    currency: 'QAR',
  },
  {
    id: 'wakrah',
    company: 'Eagle Fitness',
    branch: 'Al Wakrah',
    location: 'Corniche Wellness Center',
    currency: 'QAR',
  },
];
