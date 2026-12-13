import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowRightLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  Calendar,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Download,
  FileText,
  Home,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Sliders,
  Sun,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import {
  FITMATE_BRANCHES,
  ThemeMode,
  USER_AVATAR_PRESETS,
  UserSession,
} from '../types/fitmate';
import { DrilldownModalRenderer, DrilldownModalState } from './DrilldownModals';

interface DashboardWorkspaceProps {
  session: UserSession;
  theme: ThemeMode;
  onThemeChange: (nextTheme: ThemeMode) => void;
  onUpdateProfile: (updates: Partial<UserSession>) => void;
  onSignOut: () => void;
}

type NavSection =
  | 'home'
  | 'masters-main-category'
  | 'masters-sub-category'
  | 'masters-packages'
  | 'masters-trainer'
  | 'tx-customers'
  | 'tx-receipt'
  | 'tx-petty-cash'
  | 'tx-bank'
  | 'tx-invoice-return'
  | 'tx-journal'
  | 'rep-soa'
  | 'rep-pt'
  | 'rep-package-summary'
  | 'rep-pnl'
  | 'rep-absent'
  | 'rep-pt-allocation'
  | 'administration';

interface TrainerProfile {
  name: string;
  sales: number;
  pct: number;
  clients: number;
  shift: string;
  specialty: string;
  avatar: string;
}

const TRAINER_PROFILES: Record<string, Omit<TrainerProfile, 'sales' | 'pct' | 'clients'>> = {
  Thasbil: {
    name: 'Thasbil',
    shift: '11 AM – 11 PM',
    specialty: 'Strength & Hypertrophy',
    avatar: '/src/assets/images/trainer_thasbil_1797170489823.jpg',
  },
  Salman: {
    name: 'Salman',
    shift: '06 AM – 06 PM',
    specialty: 'Functional Conditioning',
    avatar: '/src/assets/images/trainer_salman_1797170491798.jpg',
  },
  Savad: {
    name: 'Savad',
    shift: '12 AM – 12 PM',
    specialty: 'Athletic Transformation',
    avatar: '/src/assets/images/trainer_savad_1797170491377.jpg',
  },
  Tony: {
    name: 'Tony',
    shift: '02 PM – 11 PM',
    specialty: 'Mobility & Core',
    avatar: '/src/assets/images/trainer_tony_1797170491147.jpg',
  },
  Bilal: {
    name: 'Bilal',
    shift: '08 AM – 08 PM',
    specialty: 'HIIT & Weight Loss',
    avatar: '/src/assets/images/trainer_bilal_1797170492691.jpg',
  },
  Rachid: {
    name: 'Rachid',
    shift: '10 AM – 10 PM',
    specialty: 'Powerlifting & Rehab',
    avatar: '/src/assets/images/trainer_rachid_1797170492669.jpg',
  },
};

interface SalesPoint {
  label: string;
  newSales: number;
  renewals: number;
}

interface BranchSnapshot {
  totalCollection: number;
  profit: number;
  activeCustomers: number;
  newCustomers: number;
  personalTraining: number;
  newSales: number;
  renewals: number;
  expenses: number;
  refunds: number;
  balanceDue: number;
  inactive: number;
  cashInHand: number;
  expiringCount: number;
  enquiriesCount: number;
  salesSeries: SalesPoint[];
  packages: { name: string; pct: number; revenue: number; color: string }[];
  trainers: TrainerProfile[];
}

const buildTrainers = (
  rows: { name: string; sales: number; pct: number; clients: number }[]
): TrainerProfile[] =>
  rows.map((r) => ({
    ...TRAINER_PROFILES[r.name],
    ...r,
  }));

const BRANCH_SNAPSHOTS: Record<string, BranchSnapshot> = {
  wukair: {
    totalCollection: 47130,
    profit: 47130,
    activeCustomers: 876,
    newCustomers: 27,
    personalTraining: 14900,
    newSales: 12010,
    renewals: 35120,
    expenses: 0,
    refunds: 0,
    balanceDue: 2800,
    inactive: 3483,
    cashInHand: 12800,
    expiringCount: 14,
    enquiriesCount: 9,
    salesSeries: [
      { label: '01 Dec', newSales: 1050, renewals: 3600 },
      { label: '04 Dec', newSales: 1420, renewals: 4050 },
      { label: '07 Dec', newSales: 1620, renewals: 4650 },
      { label: '10 Dec', newSales: 1580, renewals: 4380 },
      { label: '13 Dec', newSales: 2040, renewals: 5620 },
      { label: '16 Dec', newSales: 2450, renewals: 6780 },
      { label: '19 Dec', newSales: 2380, renewals: 6420 },
      { label: '22 Dec', newSales: 3180, renewals: 5980 },
      { label: '25 Dec', newSales: 3250, renewals: 7420 },
      { label: '28 Dec', newSales: 3760, renewals: 7710 },
      { label: '31 Dec', newSales: 4120, renewals: 10280 },
    ],
    packages: [
      { name: '1 month', pct: 42, revenue: 19795, color: '#6366F1' },
      { name: '3 months', pct: 28, revenue: 13196, color: '#0EA5E9' },
      { name: '6 months', pct: 20, revenue: 9426, color: '#10B981' },
      { name: 'Other', pct: 10, revenue: 4713, color: '#94A3B8' },
    ],
    trainers: buildTrainers([
      { name: 'Thasbil', sales: 10320, pct: 21, clients: 14 },
      { name: 'Salman', sales: 9840, pct: 20, clients: 12 },
      { name: 'Savad', sales: 8460, pct: 17, clients: 11 },
      { name: 'Tony', sales: 7320, pct: 15, clients: 9 },
      { name: 'Bilal', sales: 6880, pct: 14, clients: 8 },
      { name: 'Rachid', sales: 6310, pct: 13, clients: 7 },
    ]),
  },
  main: {
    totalCollection: 68450,
    profit: 64250,
    activeCustomers: 1240,
    newCustomers: 41,
    personalTraining: 21600,
    newSales: 18900,
    renewals: 49550,
    expenses: 4200,
    refunds: 350,
    balanceDue: 1950,
    inactive: 2810,
    cashInHand: 24500,
    expiringCount: 19,
    enquiriesCount: 14,
    salesSeries: [
      { label: '01 Dec', newSales: 1600, renewals: 4900 },
      { label: '04 Dec', newSales: 2100, renewals: 5300 },
      { label: '07 Dec', newSales: 2350, renewals: 6200 },
      { label: '10 Dec', newSales: 2420, renewals: 5950 },
      { label: '13 Dec', newSales: 2890, renewals: 7450 },
      { label: '16 Dec', newSales: 3320, renewals: 8300 },
      { label: '19 Dec', newSales: 3180, renewals: 7920 },
      { label: '22 Dec', newSales: 4050, renewals: 8450 },
      { label: '25 Dec', newSales: 4280, renewals: 9200 },
      { label: '28 Dec', newSales: 4650, renewals: 10150 },
      { label: '31 Dec', newSales: 5200, renewals: 11400 },
    ],
    packages: [
      { name: '1 month', pct: 36, revenue: 24642, color: '#6366F1' },
      { name: '3 months', pct: 31, revenue: 21220, color: '#0EA5E9' },
      { name: '6 months', pct: 23, revenue: 15743, color: '#10B981' },
      { name: 'Other', pct: 10, revenue: 6845, color: '#94A3B8' },
    ],
    trainers: buildTrainers([
      { name: 'Savad', sales: 13400, pct: 24, clients: 17 },
      { name: 'Thasbil', sales: 12100, pct: 21, clients: 15 },
      { name: 'Salman', sales: 10900, pct: 19, clients: 13 },
      { name: 'Tony', sales: 8950, pct: 16, clients: 11 },
      { name: 'Bilal', sales: 6450, pct: 11, clients: 8 },
      { name: 'Rachid', sales: 5100, pct: 9, clients: 6 },
    ]),
  },
  wakrah: {
    totalCollection: 34820,
    profit: 33120,
    activeCustomers: 618,
    newCustomers: 19,
    personalTraining: 11200,
    newSales: 9420,
    renewals: 25400,
    expenses: 1700,
    refunds: 0,
    balanceDue: 1450,
    inactive: 1920,
    cashInHand: 9400,
    expiringCount: 8,
    enquiriesCount: 6,
    salesSeries: [
      { label: '01 Dec', newSales: 780, renewals: 2400 },
      { label: '04 Dec', newSales: 960, renewals: 2900 },
      { label: '07 Dec', newSales: 1120, renewals: 3250 },
      { label: '10 Dec', newSales: 1080, renewals: 3100 },
      { label: '13 Dec', newSales: 1450, renewals: 3980 },
      { label: '16 Dec', newSales: 1690, renewals: 4450 },
      { label: '19 Dec', newSales: 1620, renewals: 4210 },
      { label: '22 Dec', newSales: 2050, renewals: 4680 },
      { label: '25 Dec', newSales: 2240, renewals: 5120 },
      { label: '28 Dec', newSales: 2510, renewals: 5640 },
      { label: '31 Dec', newSales: 2880, renewals: 6820 },
    ],
    packages: [
      { name: '1 month', pct: 46, revenue: 16017, color: '#6366F1' },
      { name: '3 months', pct: 25, revenue: 8705, color: '#0EA5E9' },
      { name: '6 months', pct: 18, revenue: 6268, color: '#10B981' },
      { name: 'Other', pct: 11, revenue: 3830, color: '#94A3B8' },
    ],
    trainers: buildTrainers([
      { name: 'Salman', sales: 8200, pct: 23, clients: 11 },
      { name: 'Thasbil', sales: 7450, pct: 21, clients: 10 },
      { name: 'Savad', sales: 6900, pct: 19, clients: 9 },
      { name: 'Tony', sales: 5400, pct: 15, clients: 7 },
      { name: 'Bilal', sales: 4120, pct: 12, clients: 5 },
      { name: 'Rachid', sales: 3580, pct: 10, clients: 4 },
    ]),
  },
};

const TIME_SLOTS = ['6–8 AM', '8–10 AM', '10–12 PM', '12–2 PM', '2–4 PM', '4–6 PM', '6–8 PM', '8–10 PM'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const HEATMAP_ALL = [
  [1, 1, 2, 1, 2, 4, 5, 3],
  [2, 1, 2, 1, 3, 5, 4, 2],
  [1, 2, 1, 2, 2, 4, 4, 3],
  [1, 1, 2, 1, 4, 5, 5, 3],
  [1, 1, 1, 2, 3, 4, 3, 2],
  [2, 2, 2, 2, 3, 5, 4, 2],
  [1, 1, 2, 1, 2, 3, 3, 1],
];

const HEATMAP_INACTIVE = [
  [0, 1, 1, 0, 1, 2, 2, 1],
  [1, 0, 1, 1, 1, 2, 1, 1],
  [0, 1, 0, 1, 1, 1, 2, 1],
  [0, 0, 1, 0, 2, 2, 2, 1],
  [1, 0, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 2, 1, 1],
  [0, 0, 1, 0, 1, 1, 1, 0],
];

const EXPIRY_EVENTS: Record<number, { type: 'renewal' | 'expiring'; member: string; plan: string; due: string }[]> = {
  10: [
    { type: 'expiring', member: 'Khalid Al-Sulaiti', plan: '3 Month Renewal', due: 'QAR 950' },
    { type: 'expiring', member: 'Omar Hassan', plan: '1 Month PT', due: 'QAR 1,500' },
  ],
  17: [
    { type: 'renewal', member: 'Tariq Al-Mansoor', plan: '6 Month Special Offer', due: 'QAR 1,850' },
    { type: 'renewal', member: 'Nasser Hamad', plan: '12 Month Executive', due: 'QAR 2,400' },
  ],
  25: [
    { type: 'expiring', member: 'Faisal Al-Kuwari', plan: '1 Month Standard', due: 'QAR 450' },
    { type: 'expiring', member: 'Yousef Al-Dosari', plan: '3 Month Renewal', due: 'QAR 950' },
  ],
};

const SECTION_DATA: Record<
  Exclude<NavSection, 'home' | 'administration' | 'masters-trainer'>,
  {
    title: string;
    subtitle: string;
    columns: string[];
    rows: string[][];
  }
> = {
  'masters-main-category': {
    title: 'Main Category',
    subtitle: 'Master classification of gym memberships, personal training, and retail',
    columns: ['Code', 'Category Name', 'Tax Rate', 'Active Items', 'Status'],
    rows: [
      ['CAT-01', 'Gym Membership', '0%', '14', 'Active'],
      ['CAT-02', 'Personal Training', '0%', '8', 'Active'],
      ['CAT-03', 'Supplements & Apparel', '0%', '22', 'Active'],
      ['CAT-04', 'Day Pass & Drop-in', '0%', '4', 'Active'],
    ],
  },
  'masters-sub-category': {
    title: 'Sub Category',
    subtitle: 'Sub-groupings under each main membership and service category',
    columns: ['Code', 'Sub Category', 'Main Category', 'Duration Rule', 'Status'],
    rows: [
      ['SUB-101', 'Monthly Standard', 'Gym Membership', '30 Days', 'Active'],
      ['SUB-102', 'Quarterly Offer', 'Gym Membership', '90 Days', 'Active'],
      ['SUB-103', 'Annual Executive', 'Gym Membership', '365 Days', 'Active'],
      ['SUB-201', '1-on-1 Coaching', 'Personal Training', '12 / 24 Sessions', 'Active'],
    ],
  },
  'masters-packages': {
    title: 'Packages / Items List',
    subtitle: 'Active membership plans, PT bundles, and day-pass SKUs',
    columns: ['SKU', 'Package / Item Name', 'Category', 'Duration', 'Price (QAR)'],
    rows: [
      ['PKG-1M-STD', '1 Month Standard Access', 'Gym Membership', '30 Days', '450.00'],
      ['PKG-3M-REN', '3 Month Renewal Plan', 'Gym Membership', '90 Days', '950.00'],
      ['PKG-6M-SPL', '6 Month Special Offer', 'Gym Membership', '180 Days', '1,850.00'],
      ['PKG-12M-OPN', '12 Month Opening Package', 'Gym Membership', '365 Days', '2,400.00'],
      ['PKG-1M-PT', '1 Month Personal Training', 'Personal Training', '12 Sessions', '1,500.00'],
      ['PKG-DAY-30', 'Per Day 30 Pass', 'Day Pass & Drop-in', '1 Day', '30.00'],
    ],
  },
  'tx-customers': {
    title: 'Customers',
    subtitle: 'Registered club members, active packages, and outstanding balances',
    columns: ['Member ID', 'Member Name', 'Package', 'Trainer', 'Status', 'Balance Due'],
    rows: [
      ['FM-8841', 'Tariq Al-Mansoor', '6 Month Special Offer', 'Thasbil', 'Active', 'QAR 0'],
      ['FM-8840', 'Faisal Al-Kuwari', '1 Month PT + Access', 'Savad', 'Expiring', 'QAR 450'],
      ['FM-8839', 'Nasser Hamad', '12 Month Opening Package', 'Salman', 'Active', 'QAR 0'],
      ['FM-8838', 'Khalid Al-Sulaiti', '3 Month Renewal Plan', 'Tony', 'Expiring', 'QAR 950'],
      ['FM-8837', 'Omar Hassan', '1 Month Personal Training', 'Bilal', 'Active', 'QAR 1,400'],
      ['FM-8836', 'Yousef Al-Dosari', '3 Month Renewal Plan', 'Rachid', 'Inactive', 'QAR 0'],
    ],
  },
  'tx-receipt': {
    title: 'Cash / Bank Receipt',
    subtitle: 'Daily membership collections, renewals, and PT receipts',
    columns: ['Receipt #', 'Date', 'Customer', 'Mode', 'Amount (QAR)'],
    rows: [
      ['RCP-9042', '13 Dec 2026', 'Tariq Al-Mansoor', 'Card POS', '1,850.00'],
      ['RCP-9041', '13 Dec 2026', 'Faisal Al-Kuwari', 'Cash', '1,500.00'],
      ['RCP-9040', '12 Dec 2026', 'Nasser Hamad', 'Bank Transfer', '2,400.00'],
      ['RCP-9039', '12 Dec 2026', 'Khalid Al-Sulaiti', 'Card POS', '950.00'],
    ],
  },
  'tx-petty-cash': {
    title: 'Petty Cash',
    subtitle: 'Branch operational petty cash vouchers and reimbursements',
    columns: ['Voucher #', 'Date', 'Description', 'Approved By', 'Amount (QAR)'],
    rows: [
      ['PC-308', '13 Dec 2026', 'Sanitizing & Towel Supplies', 'Branch Admin', '240.00'],
      ['PC-307', '11 Dec 2026', 'Water Dispenser Refill', 'Branch Admin', '120.00'],
      ['PC-306', '09 Dec 2026', 'Cable Machine Pin Replacement', 'Branch Admin', '185.00'],
    ],
  },
  'tx-bank': {
    title: 'Bank Transactions',
    subtitle: 'Bank deposits, POS batch settlements, and branch transfers',
    columns: ['Ref #', 'Date', 'Account', 'Type', 'Amount (QAR)'],
    rows: [
      ['BNK-7712', '13 Dec 2026', 'QNB Corporate #4410', 'POS Settlement', '14,200.00'],
      ['BNK-7711', '10 Dec 2026', 'QNB Corporate #4410', 'Cash Deposit', '12,000.00'],
      ['BNK-7710', '06 Dec 2026', 'QIB Business #2190', 'POS Settlement', '11,450.00'],
    ],
  },
  'tx-invoice-return': {
    title: 'Invoice Return',
    subtitle: 'Processed refunds and credit notes issued at branch desk',
    columns: ['Return #', 'Original Invoice', 'Customer', 'Reason', 'Refund (QAR)'],
    rows: [
      ['RET-104', 'INV-2026-0981', 'Hamad Al-Naimi', 'Package Upgrade Credit', '0.00'],
      ['RET-103', 'INV-2026-0914', 'Majid Al-Kuwari', 'Duplicate Charge Reversal', '350.00'],
    ],
  },
  'tx-journal': {
    title: 'Journal',
    subtitle: 'Manual accounting journal entries and month-end adjustments',
    columns: ['Entry #', 'Date', 'Debit Account', 'Credit Account', 'Amount (QAR)'],
    rows: [
      ['JRN-512', '13 Dec 2026', 'Bank Clearing', 'Cash in Hand', '12,000.00'],
      ['JRN-511', '01 Dec 2026', 'PT Commission Expense', 'Trainer Payable', '4,470.00'],
    ],
  },
  'rep-soa': {
    title: 'Statement of Accounts',
    subtitle: 'Running ledger of member and branch account balances',
    columns: ['Date', 'Particulars', 'Debit (QAR)', 'Credit (QAR)', 'Balance (QAR)'],
    rows: [
      ['01 Dec 2026', 'Opening Balance', '0.00', '0.00', '12,800.00'],
      ['10 Dec 2026', 'Membership Renewals Batch', '0.00', '18,450.00', '31,250.00'],
      ['13 Dec 2026', 'Personal Training Settlements', '0.00', '14,900.00', '46,150.00'],
      ['13 Dec 2026', 'Bank Transfer Remittance', '33,350.00', '0.00', '12,800.00'],
    ],
  },
  'rep-pt': {
    title: 'Personal Training Report',
    subtitle: 'Coach-level PT sessions sold, revenue share, and active client count',
    columns: ['Trainer', 'Shift', 'Active PT Clients', 'Revenue (QAR)', 'Share'],
    rows: [
      ['Thasbil', '11 AM – 11 PM', '14', '10,320.00', '21%'],
      ['Salman', '06 AM – 06 PM', '12', '9,840.00', '20%'],
      ['Savad', '12 AM – 12 PM', '11', '8,460.00', '17%'],
      ['Tony', '02 PM – 11 PM', '9', '7,320.00', '15%'],
      ['Bilal', '08 AM – 08 PM', '8', '6,880.00', '14%'],
      ['Rachid', '10 AM – 10 PM', '7', '6,310.00', '13%'],
    ],
  },
  'rep-package-summary': {
    title: 'Package wise summary Report',
    subtitle: 'Breakdown of sales volume and revenue across membership tiers',
    columns: ['Package Name', 'Units Sold', 'Share', 'Total Revenue (QAR)'],
    rows: [
      ['1 Month Standard & PT', '368', '42%', '19,795.00'],
      ['3 Month Renewal Plan', '245', '28%', '13,196.00'],
      ['6 Month Special Offer', '175', '20%', '9,426.00'],
      ['12 Month Opening & Other', '88', '10%', '4,713.00'],
    ],
  },
  'rep-pnl': {
    title: 'Profit & Loss Report',
    subtitle: 'Branch revenue vs operating expenses for selected date window',
    columns: ['Account Head', 'Category', 'Amount (QAR)', '% of Revenue'],
    rows: [
      ['Membership New Sales', 'Income', '12,010.00', '25.5%'],
      ['Membership Renewals', 'Income', '35,120.00', '74.5%'],
      ['Total Operating Expenses', 'Expense', '0.00', '0.0%'],
      ['Net Branch Profit', 'Net Total', '47,130.00', '100.0%'],
    ],
  },
  'rep-absent': {
    title: 'Absent Report',
    subtitle: 'Active members with zero check-ins over the past 14 days',
    columns: ['Member ID', 'Member Name', 'Last Visit', 'Days Absent', 'Assigned Coach'],
    rows: [
      ['FM-8812', 'Abdulrahman Saleh', '25 Nov 2026', '18 Days', 'Thasbil'],
      ['FM-8794', 'Jassim Al-Thani', '27 Nov 2026', '16 Days', 'Salman'],
      ['FM-8770', 'Saad Al-Marri', '29 Nov 2026', '14 Days', 'Savad'],
    ],
  },
  'rep-pt-allocation': {
    title: 'Personal Training Allocation',
    subtitle: 'Active coach-to-member session balances and remaining credits',
    columns: ['Trainer', 'Member', 'Package', 'Completed', 'Remaining'],
    rows: [
      ['Thasbil', 'Tariq Al-Mansoor', '12 Sessions PT', '8', '4'],
      ['Savad', 'Faisal Al-Kuwari', '12 Sessions PT', '5', '7'],
      ['Salman', 'Nasser Hamad', '24 Sessions PT', '14', '10'],
      ['Tony', 'Khalid Al-Sulaiti', '12 Sessions PT', '10', '2'],
    ],
  },
};

export const DashboardWorkspace: React.FC<DashboardWorkspaceProps> = ({
  session,
  theme,
  onThemeChange,
  onUpdateProfile,
  onSignOut,
}) => {
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mastersOpen, setMastersOpen] = useState<boolean>(true);
  const [transactionsOpen, setTransactionsOpen] = useState<boolean>(false);
  const [reportsOpen, setReportsOpen] = useState<boolean>(false);

  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [branchId, setBranchId] = useState<string>(session.branchId);
  const [dateRange, setDateRange] = useState<string>('01–31 Dec 2026');
  const [customerFilter, setCustomerFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);
  const [hoveredPackage, setHoveredPackage] = useState<string | null>(null);
  const [attendanceMode, setAttendanceMode] = useState<'all' | 'inactive'>('all');
  const [hoveredHeatCell, setHoveredHeatCell] = useState<{ day: string; slot: string; count: number } | null>(null);
  const [expiryView, setExpiryView] = useState<'month' | 'list'>('month');
  const [expiryProduct, setExpiryProduct] = useState<string>('All Products');
  const [selectedDay, setSelectedDay] = useState<number>(17);
  const [showQuickMenu, setShowQuickMenu] = useState<boolean>(false);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [showProfileMenu, setShowProfileMenu] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<
    'customer' | 'enquiry' | 'transfer' | 'statement' | 'unauthorized' | 'reminders' | 'profile' | null
  >(null);
  const [drilldownModal, setDrilldownModal] = useState<DrilldownModalState>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile Management form state
  const [profileName, setProfileName] = useState<string>(session.name);
  const [profileRole, setProfileRole] = useState<string>(session.role);
  const [profilePhone, setProfilePhone] = useState<string>(session.phone ?? '+974 5512 8840');
  const [profileAvatar, setProfileAvatar] = useState<string>(session.avatar ?? '');

  const trainerAvatarMap = useMemo(() => {
    const map: Record<string, string> = {};
    Object.values(TRAINER_PROFILES).forEach((t) => {
      map[t.name] = t.avatar;
    });
    return map;
  }, []);

  // Administration configuration state
  const [defaultCurrency, setDefaultCurrency] = useState<string>('QAR');
  const [autoRenewalAlert, setAutoRenewalAlert] = useState<boolean>(true);
  const [compactTables, setCompactTables] = useState<boolean>(false);

  const currentBranch =
    FITMATE_BRANCHES.find((b) => b.id === branchId) ?? FITMATE_BRANCHES[0];

  const snapshot = useMemo(() => {
    const base = BRANCH_SNAPSHOTS[branchId] ?? BRANCH_SNAPSHOTS.wukair;
    if (dateRange === '01–30 Nov 2026') {
      return {
        ...base,
        totalCollection: Math.round(base.totalCollection * 0.91),
        profit: Math.round(base.profit * 0.9),
        newCustomers: Math.max(12, base.newCustomers - 5),
      };
    }
    return base;
  }, [branchId, dateRange]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 2600);
  };

  const openProfileManager = () => {
    setProfileName(session.name);
    setProfileRole(session.role);
    setProfilePhone(session.phone ?? '+974 5512 8840');
    setProfileAvatar(session.avatar ?? '');
    setShowProfileMenu(false);
    setActiveModal('profile');
  };

  const handleProfilePhotoFile = (e: React.ChangeEvent<HTMLInputElement>, applyImmediately = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      triggerToast('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfileAvatar(reader.result);
        if (applyImmediately) {
          onUpdateProfile({ avatar: reader.result });
          triggerToast('Profile photo updated.');
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onUpdateProfile({
      name: profileName.trim() || session.name,
      role: profileRole.trim() || session.role,
      phone: profilePhone.trim(),
      avatar: profileAvatar,
    });
    if (activeModal === 'profile') setActiveModal(null);
    triggerToast('Profile details and photo updated.');
  };

  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Branch', `${currentBranch.company} / ${currentBranch.branch}`],
      ['Period', dateRange],
      ['Total Collection', `${defaultCurrency} ${snapshot.totalCollection}`],
      ['Profit', `${defaultCurrency} ${snapshot.profit}`],
      ['Active Customers', `${snapshot.activeCustomers}`],
      ['New Customers', `${snapshot.newCustomers}`],
      ['Personal Training', `${defaultCurrency} ${snapshot.personalTraining}`],
      ['Cash in Hand', `${defaultCurrency} ${snapshot.cashInHand}`],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fitmate-${currentBranch.id}-operations.csv`;
    link.click();
    URL.revokeObjectURL(url);
    triggerToast('Operations report exported as CSV.');
  };

  const filteredTrainers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return snapshot.trainers;
    return snapshot.trainers.filter(
      (t) =>
        t.name.toLowerCase().includes(q) || t.specialty.toLowerCase().includes(q)
    );
  }, [snapshot.trainers, searchQuery]);

  const chartWidth = 480;
  const chartHeight = 165;
  const padLeft = 40;
  const padRight = 14;
  const padTop = 12;
  const padBottom = 24;
  const innerW = chartWidth - padLeft - padRight;
  const innerH = chartHeight - padTop - padBottom;
  const maxSalesVal = 12000;

  const getPointCoords = (idx: number, val: number) => {
    const x = padLeft + (idx / (snapshot.salesSeries.length - 1)) * innerW;
    const y = padTop + innerH - (val / maxSalesVal) * innerH;
    return { x, y };
  };

  const renewalsPath = snapshot.salesSeries
    .map((pt, i) => {
      const { x, y } = getPointCoords(i, pt.renewals);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const newSalesPath = snapshot.salesSeries
    .map((pt, i) => {
      const { x, y } = getPointCoords(i, pt.newSales);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const renewalsArea = `${renewalsPath} L${(padLeft + innerW).toFixed(1)},${(padTop + innerH).toFixed(1)} L${padLeft},${(padTop + innerH).toFixed(1)} Z`;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  const heatGrid = attendanceMode === 'all' ? HEATMAP_ALL : HEATMAP_INACTIVE;

  const getHeatCellClass = (level: number) => {
    if (level <= 0) return 'bg-slate-100 dark:bg-[#112236]';
    if (level === 1) return 'bg-[#CCFBF1] dark:bg-[#0D3B3E]';
    if (level === 2) return 'bg-[#99F6E4] dark:bg-[#0F5758]';
    if (level === 3) return 'bg-[#5EEAD4] dark:bg-[#117A75]';
    if (level === 4) return 'bg-[#14B8A6] dark:bg-[#14B8A6]';
    return 'bg-[#0D9488] dark:bg-[#2DD4BF]';
  };

  const selectMenu = (target: NavSection) => {
    setActiveNav(target);
    setMobileMenuOpen(false);
  };

  const mastersMenu = [
    { id: 'masters-main-category' as const, label: 'Main Category' },
    { id: 'masters-sub-category' as const, label: 'Sub Category' },
    { id: 'masters-packages' as const, label: 'Packages/Items List' },
    { id: 'masters-trainer' as const, label: 'Trainer' },
  ];

  const transactionsMenu = [
    { id: 'tx-customers' as const, label: 'Customers' },
    { id: 'tx-receipt' as const, label: 'Cash/Bank Receipt' },
    { id: 'tx-petty-cash' as const, label: 'Petty Cash' },
    { id: 'tx-bank' as const, label: 'Bank Transactions' },
    { id: 'tx-invoice-return' as const, label: 'Invoice Return' },
    { id: 'tx-journal' as const, label: 'Journal' },
  ];

  const reportsMenu = [
    { id: 'rep-soa' as const, label: 'Statement of Accounts' },
    { id: 'rep-pt' as const, label: 'Personal Training Report' },
    { id: 'rep-package-summary' as const, label: 'Package wise summary Report' },
    { id: 'rep-pnl' as const, label: 'Profit & Loss Report' },
    { id: 'rep-absent' as const, label: 'Absent Report' },
    { id: 'rep-pt-allocation' as const, label: 'Personal Training Allocation' },
  ];

  const isMastersActive = activeNav.startsWith('masters-');
  const isTxActive = activeNav.startsWith('tx-');
  const isReportsActive = activeNav.startsWith('rep-');

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0F172A] dark:bg-[#07111E] dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#0B1728]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/80 px-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4F7FB] dark:bg-[#102238] border border-slate-200 dark:border-slate-700 p-1.5">
              <img
                src="/assets/aistudio/nexilo-logo_7004142c.png"
                alt="Nexilo logo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#041B33] dark:text-white whitespace-nowrap">
              Nexilo
            </span>
            <span className="font-display text-base font-semibold text-[#0D9488] dark:text-[#2DD4BF] whitespace-nowrap">
              FitMate
            </span>
          </div>

          <span className="hidden sm:block h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

          <div className="hidden sm:block">
            <select
              aria-label="Active company and branch"
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="h-8 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#102034] px-3 pr-7 text-xs font-medium text-[#041B33] dark:text-slate-100 focus:border-[#0D9488] focus:outline-none"
            >
              {FITMATE_BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.company} / {b.branch}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative hidden md:block w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search members, trainers..."
              className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#102034] pl-8 pr-3 text-xs text-[#041B33] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#142740] focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifications((prev) => !prev);
                setShowProfileMenu(false);
              }}
              aria-label="Notifications"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#102034] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#162B45] transition-colors"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 shadow-lg p-3 z-40">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-semibold text-[#041B33] dark:text-white">
                    Branch Alerts
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-slate-600"
                    aria-label="Close notifications"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-2 space-y-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav('tx-customers');
                      setShowNotifications(false);
                    }}
                    className="w-full text-left p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <div className="font-medium text-[#041B33] dark:text-slate-100">
                      {snapshot.expiringCount} memberships expiring
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Review December renewal schedule
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal('enquiry');
                      setShowNotifications(false);
                    }}
                    className="w-full text-left p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <div className="font-medium text-[#041B33] dark:text-slate-100">
                      {snapshot.enquiriesCount} pending walk-in enquiries
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Assign front-desk follow-up
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowProfileMenu((prev) => !prev);
                setShowNotifications(false);
              }}
              aria-label="Account menu"
              className="flex h-9 items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#102034] pl-1 pr-2.5 text-xs font-medium text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#162B45] transition-colors"
            >
              {session.avatar ? (
                <img
                  src={session.avatar}
                  alt={session.name}
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-full object-cover object-top border border-slate-200 dark:border-slate-700 shrink-0"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#041B33] dark:bg-[#0D9488] text-[11px] font-bold text-white shrink-0">
                  {session.name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="hidden sm:inline truncate max-w-[130px]">{session.name}</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 shadow-lg p-1.5 z-40 text-xs">
                <div className="px-2.5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  {session.avatar ? (
                    <img
                      src={session.avatar}
                      alt={session.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover object-top border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#041B33] dark:bg-[#0D9488] text-sm font-bold text-white shrink-0">
                      {session.name.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="font-semibold text-[#041B33] dark:text-white truncate">
                      {session.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {session.email}
                    </div>
                    <div className="text-[10px] text-[#0D9488] dark:text-[#2DD4BF] font-medium truncate">
                      {currentBranch.company} · {currentBranch.branch}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={openProfileManager}
                  className="mt-1 w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                >
                  <User className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span>Profile Management</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveNav('administration');
                    setShowProfileMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Settings className="h-3.5 w-3.5" />
                  <span>Administration & Theme</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-30 bg-[#041B33]/50 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Exact FitMate Menu Sidebar (Expandable / Collapsible) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 lg:static bg-white dark:bg-[#0B1728] border-r border-slate-200/90 dark:border-slate-800/80 flex flex-col justify-between transition-all duration-200 ${
            mobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
          } ${sidebarExpanded ? 'lg:w-64' : 'lg:w-16'}`}
        >
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {/* Sidebar Sub-banner & Collapse Toggle */}
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-slate-100 dark:border-slate-800">
              {sidebarExpanded && (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate px-1">
                  Fitmate Wellness Management
                </span>
              )}
              <button
                type="button"
                onClick={() => setSidebarExpanded((prev) => !prev)}
                title={sidebarExpanded ? 'Collapse menu' : 'Expand menu'}
                className="hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#102034] text-slate-600 dark:text-slate-300 hover:text-[#041B33] dark:hover:text-white transition-colors ml-auto"
              >
                {sidebarExpanded ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden p-1.5 rounded-lg text-slate-500 ml-auto"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 1. Home */}
            <button
              type="button"
              title="Home"
              onClick={() => selectMenu('home')}
              className={`w-full h-10 flex items-center rounded-xl transition-colors ${
                sidebarExpanded ? 'px-3 gap-3 justify-start' : 'justify-center'
              } ${
                activeNav === 'home'
                  ? 'bg-[#041B33] text-white dark:bg-[#0D9488]'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12243B]'
              }`}
            >
              <Home className="h-4 w-4 shrink-0" />
              {sidebarExpanded && <span className="text-xs font-semibold">Home</span>}
            </button>

            {/* 2. Masters */}
            <div>
              <button
                type="button"
                title="Masters"
                onClick={() => {
                  if (!sidebarExpanded) setSidebarExpanded(true);
                  setMastersOpen((prev) => !prev);
                }}
                className={`w-full h-10 flex items-center rounded-xl transition-colors ${
                  sidebarExpanded ? 'px-3 justify-between' : 'justify-center'
                } ${
                  isMastersActive
                    ? 'bg-[#0D9488]/12 text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12243B]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Layers className="h-4 w-4 shrink-0" />
                  {sidebarExpanded && <span className="text-xs font-semibold">Masters</span>}
                </span>
                {sidebarExpanded &&
                  (mastersOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  ))}
              </button>

              {sidebarExpanded && mastersOpen && (
                <div className="mt-1 ml-5 pl-3 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                  {mastersMenu.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectMenu(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                        activeNav === item.id
                          ? 'bg-[#041B33] text-white dark:bg-[#0D9488]'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#041B33] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#12243B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Transactions */}
            <div>
              <button
                type="button"
                title="Transactions"
                onClick={() => {
                  if (!sidebarExpanded) setSidebarExpanded(true);
                  setTransactionsOpen((prev) => !prev);
                }}
                className={`w-full h-10 flex items-center rounded-xl transition-colors ${
                  sidebarExpanded ? 'px-3 justify-between' : 'justify-center'
                } ${
                  isTxActive
                    ? 'bg-[#0D9488]/12 text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12243B]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <ArrowRightLeft className="h-4 w-4 shrink-0" />
                  {sidebarExpanded && <span className="text-xs font-semibold">Transactions</span>}
                </span>
                {sidebarExpanded &&
                  (transactionsOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  ))}
              </button>

              {sidebarExpanded && transactionsOpen && (
                <div className="mt-1 ml-5 pl-3 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                  {transactionsMenu.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectMenu(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                        activeNav === item.id
                          ? 'bg-[#041B33] text-white dark:bg-[#0D9488]'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#041B33] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#12243B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Reports */}
            <div>
              <button
                type="button"
                title="Reports"
                onClick={() => {
                  if (!sidebarExpanded) setSidebarExpanded(true);
                  setReportsOpen((prev) => !prev);
                }}
                className={`w-full h-10 flex items-center rounded-xl transition-colors ${
                  sidebarExpanded ? 'px-3 justify-between' : 'justify-center'
                } ${
                  isReportsActive
                    ? 'bg-[#0D9488]/12 text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12243B]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 shrink-0" />
                  {sidebarExpanded && <span className="text-xs font-semibold">Reports</span>}
                </span>
                {sidebarExpanded &&
                  (reportsOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  ))}
              </button>

              {sidebarExpanded && reportsOpen && (
                <div className="mt-1 ml-5 pl-3 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                  {reportsMenu.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectMenu(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors truncate ${
                        activeNav === item.id
                          ? 'bg-[#041B33] text-white dark:bg-[#0D9488]'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#041B33] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#12243B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 5. Administration */}
            <button
              type="button"
              title="Administration"
              onClick={() => selectMenu('administration')}
              className={`w-full h-10 flex items-center rounded-xl transition-colors ${
                sidebarExpanded ? 'px-3 gap-3 justify-start' : 'justify-center'
              } ${
                activeNav === 'administration'
                  ? 'bg-[#041B33] text-white dark:bg-[#0D9488]'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12243B]'
              }`}
            >
              <Settings className="h-4 w-4 shrink-0" />
              {sidebarExpanded && <span className="text-xs font-semibold">Administration</span>}
            </button>
          </div>

          <div className="p-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onSignOut}
              title="Sign out"
              className={`w-full h-9 flex items-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-400 transition-colors ${
                sidebarExpanded ? 'px-3 gap-3 justify-start' : 'justify-center'
              }`}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {sidebarExpanded && <span className="text-xs font-semibold">Sign out</span>}
            </button>
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5 max-w-[1440px] mx-auto w-full">
          {/* Operations Header + Subtle Gym Club Visual */}
          <section className="relative rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 px-5 py-4 overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-96 hidden lg:block">
              <img
                src="/src/assets/images/fitmate_gym_hero_bg_1797169021371.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[70%_25%] opacity-15 dark:opacity-25 [mask-image:linear-gradient(to_left,black_45%,transparent_100%)]"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-right opacity-55 dark:opacity-75">
                <div className="font-display text-xs font-bold tracking-[0.2em] text-[#041B33] dark:text-white uppercase">
                  {currentBranch.company}
                </div>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-300">
                  {currentBranch.branch}
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#041B33] dark:text-white">
                  {activeNav === 'home' && 'Gym Operations'}
                  {activeNav === 'masters-trainer' && 'Trainers'}
                  {activeNav === 'administration' && 'Administration'}
                  {activeNav !== 'home' &&
                    activeNav !== 'masters-trainer' &&
                    activeNav !== 'administration' &&
                    SECTION_DATA[activeNav].title}
                </h1>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowQuickMenu((prev) => !prev)}
                    className="h-8 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#172C46] transition-colors whitespace-nowrap"
                  >
                    <Zap className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    <span>Quick actions</span>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  </button>

                  {showQuickMenu && (
                    <div className="absolute left-0 mt-1.5 w-48 rounded-xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 shadow-lg p-1.5 z-30 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal('customer');
                          setShowQuickMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                      >
                        Register New Customer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal('enquiry');
                          setShowQuickMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                      >
                        Log Walk-in Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal('transfer');
                          setShowQuickMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                      >
                        Record Bank Transfer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveNav('administration');
                          setShowQuickMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                      >
                        Theme Style Selection
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="h-8 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] px-3 text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#172C46] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            {activeNav === 'home' && (
              <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                <select
                  aria-label="Date range"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#102034] px-2.5 font-mono tabular-nums text-[#041B33] dark:text-slate-100 focus:border-[#0D9488] focus:outline-none"
                >
                  <option value="01–31 Dec 2026">01–31 Dec 2026</option>
                  <option value="01–30 Nov 2026">01–30 Nov 2026</option>
                </select>

                <span className="h-8 inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#102034] px-3 font-medium text-slate-700 dark:text-slate-200">
                  Company: {currentBranch.company}
                </span>

                <select
                  aria-label="Filter by branch"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#102034] px-2.5 font-medium text-[#041B33] dark:text-slate-100 focus:border-[#0D9488] focus:outline-none"
                >
                  {FITMATE_BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      Branch: {b.branch}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by customer status"
                  value={customerFilter}
                  onChange={(e) => setCustomerFilter(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#102034] px-2.5 font-medium text-[#041B33] dark:text-slate-100 focus:border-[#0D9488] focus:outline-none"
                >
                  <option value="All">Customer: All</option>
                  <option value="Active">Customer: Active</option>
                  <option value="Expiring">Customer: Expiring</option>
                  <option value="Inactive">Customer: Inactive</option>
                </select>

                <span className="hidden sm:block h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setActiveModal('customer')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <UserPlus className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span>Customer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModal('enquiry')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span>Enquiry</span>
                </button>
              </div>
            )}
          </section>

          {activeNav === 'home' && (
            <>
              {/* Unified 2-Tier Clickable KPI Summary Card */}
              <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800/80">
                  {[
                    {
                      label: 'Total Collection',
                      val: `${defaultCurrency} ${snapshot.totalCollection.toLocaleString()}`,
                      onOpen: () => setDrilldownModal({ type: 'invoice', filter: 'ALL' }),
                    },
                    {
                      label: 'Profit',
                      val: `${defaultCurrency} ${snapshot.profit.toLocaleString()}`,
                      onOpen: () => setDrilldownModal({ type: 'pnl', mode: 'DETAILED', focus: 'ALL' }),
                    },
                    {
                      label: 'Active Customers',
                      val: snapshot.activeCustomers.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'customers', filter: 'ACTIVE' }),
                    },
                    {
                      label: 'New Customers',
                      val: snapshot.newCustomers.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'customers', filter: 'NEW' }),
                    },
                    {
                      label: 'Personal Training',
                      val: `${defaultCurrency} ${snapshot.personalTraining.toLocaleString()}`,
                      onOpen: () => setDrilldownModal({ type: 'customers', filter: 'PT' }),
                    },
                  ].map((kpi) => (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={kpi.onOpen}
                      className="group px-5 py-4 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#112236] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0D9488]"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>{kpi.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600 group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] transition-colors" />
                      </div>
                      <div className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#041B33] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] transition-colors tabular-nums">
                        {kpi.val}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 bg-[#F8FAFC] dark:bg-[#0A1626] px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  {[
                    {
                      label: 'New Sales',
                      val: snapshot.newSales.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'invoice', filter: 'NEW' }),
                    },
                    {
                      label: 'Renewals',
                      val: snapshot.renewals.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'invoice', filter: 'RENEWAL' }),
                    },
                    {
                      label: 'Expenses',
                      val: snapshot.expenses.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'pnl', mode: 'SUMMARY', focus: 'EXPENSE' }),
                    },
                    {
                      label: 'Refunds',
                      val: snapshot.refunds.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'invoice', filter: 'REFUND' }),
                    },
                    {
                      label: 'Balance Due',
                      val: snapshot.balanceDue.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'customers', filter: 'BALANCE' }),
                    },
                    {
                      label: 'Inactive',
                      val: snapshot.inactive.toLocaleString(),
                      onOpen: () => setDrilldownModal({ type: 'customers', filter: 'INACTIVE' }),
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onOpen}
                      className="group inline-flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white dark:hover:bg-[#112236] transition-colors"
                    >
                      <span className="text-slate-500 dark:text-slate-400 group-hover:text-[#041B33] dark:group-hover:text-white">
                        {item.label}
                      </span>
                      <span className="font-mono font-semibold text-[#041B33] dark:text-slate-100 group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4 tabular-nums">
                        {item.val}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Middle Row: Sales Performance + Package Mix + Action Center */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setDrilldownModal({ type: 'invoice', filter: 'ALL' })}
                      className="font-display text-base font-semibold text-[#041B33] dark:text-white hover:text-[#0D9488] dark:hover:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Sales Performance</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                    <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                      <button
                        type="button"
                        onClick={() => setDrilldownModal({ type: 'invoice', filter: 'NEW' })}
                        className="inline-flex items-center gap-1.5 hover:text-[#0D9488] dark:hover:text-[#2DD4BF]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                        <span>New Sales</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrilldownModal({ type: 'invoice', filter: 'RENEWAL' })}
                        className="inline-flex items-center gap-1.5 hover:text-[#6366F1]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
                        <span>Renewals</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative flex-1 min-h-[190px]">
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="renewalsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.16" />
                          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[0, 3000, 6000, 9000, 12000].map((tick) => {
                        const y = padTop + innerH - (tick / maxSalesVal) * innerH;
                        return (
                          <g key={tick}>
                            <line
                              x1={padLeft}
                              y1={y}
                              x2={chartWidth - padRight}
                              y2={y}
                              stroke="currentColor"
                              className="text-slate-100 dark:text-slate-800"
                            />
                            <text
                              x={padLeft - 6}
                              y={y + 3}
                              textAnchor="end"
                              className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono tabular-nums"
                            >
                              {tick.toLocaleString()}
                            </text>
                          </g>
                        );
                      })}

                      <path d={renewalsArea} fill="url(#renewalsGrad)" />
                      <path d={renewalsPath} fill="none" stroke="#6366F1" strokeWidth="2.2" />
                      <path d={newSalesPath} fill="none" stroke="#0D9488" strokeWidth="2.2" />

                      {snapshot.salesSeries.map((pt, i) => {
                        const rPos = getPointCoords(i, pt.renewals);
                        const nPos = getPointCoords(i, pt.newSales);
                        const isHovered = hoveredPointIdx === i;
                        return (
                          <g key={pt.label}>
                            {i % 2 === 0 && (
                              <text
                                x={rPos.x}
                                y={chartHeight - 4}
                                textAnchor="middle"
                                className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
                              >
                                {pt.label}
                              </text>
                            )}
                            <circle cx={rPos.x} cy={rPos.y} r={isHovered ? 4.5 : 2.8} fill="#6366F1" />
                            <circle cx={nPos.x} cy={nPos.y} r={isHovered ? 4.5 : 2.8} fill="#0D9488" />
                            <rect
                              x={rPos.x - 16}
                              y={padTop}
                              width="32"
                              height={innerH}
                              fill="transparent"
                              onMouseEnter={() => setHoveredPointIdx(i)}
                              onMouseLeave={() => setHoveredPointIdx(null)}
                              onClick={() => setDrilldownModal({ type: 'invoice', filter: 'ALL' })}
                              className="cursor-pointer"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {hoveredPointIdx !== null && (
                      <div className="mt-1 flex items-center justify-between text-[11px] bg-slate-50 dark:bg-[#112236] border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5">
                        <span className="font-mono font-semibold text-[#041B33] dark:text-white">
                          {snapshot.salesSeries[hoveredPointIdx].label}
                        </span>
                        <span className="font-mono tabular-nums text-[#0D9488] dark:text-[#2DD4BF]">
                          New: {defaultCurrency} {snapshot.salesSeries[hoveredPointIdx].newSales.toLocaleString()}
                        </span>
                        <span className="font-mono tabular-nums text-[#6366F1] dark:text-indigo-400">
                          Renewals: {defaultCurrency} {snapshot.salesSeries[hoveredPointIdx].renewals.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </section>

                <section className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <button
                      type="button"
                      onClick={() => setDrilldownModal({ type: 'invoice', filter: 'ALL' })}
                      className="font-display text-base font-semibold text-[#041B33] dark:text-white hover:text-[#0D9488] dark:hover:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Package Mix</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrilldownModal({ type: 'customers', filter: 'ACTIVE' })}
                      className="text-xs text-slate-500 dark:text-slate-400 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4"
                    >
                      {hoveredPackage
                        ? `${hoveredPackage} share`
                        : `${snapshot.activeCustomers} active`}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 my-auto py-2">
                    <div className="relative h-36 w-36 shrink-0">
                      <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90">
                        {snapshot.packages.map((pkg) => {
                          const strokeDasharray = `${(pkg.pct / 100) * circumference} ${circumference}`;
                          const strokeDashoffset = -((cumulativePct / 100) * circumference);
                          cumulativePct += pkg.pct;
                          const isDimmed = hoveredPackage && hoveredPackage !== pkg.name;
                          return (
                            <circle
                              key={pkg.name}
                              cx="66"
                              cy="66"
                              r={radius}
                              fill="transparent"
                              stroke={pkg.color}
                              strokeWidth="18"
                              strokeDasharray={strokeDasharray}
                              strokeDashoffset={strokeDashoffset}
                              className="transition-opacity duration-150 cursor-pointer"
                              style={{ opacity: isDimmed ? 0.35 : 1 }}
                              onMouseEnter={() => setHoveredPackage(pkg.name)}
                              onMouseLeave={() => setHoveredPackage(null)}
                              onClick={() =>
                                setDrilldownModal({
                                  type: 'invoice',
                                  filter: 'ALL',
                                  packageFilter: pkg.name === 'Other' ? undefined : pkg.name.toUpperCase(),
                                })
                              }
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                        <span className="font-display text-xl font-bold text-[#041B33] dark:text-white tabular-nums">
                          {snapshot.activeCustomers}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Customers
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-2.5 text-xs">
                      {snapshot.packages.map((pkg) => (
                        <button
                          key={pkg.name}
                          type="button"
                          onMouseEnter={() => setHoveredPackage(pkg.name)}
                          onMouseLeave={() => setHoveredPackage(null)}
                          onClick={() =>
                            setDrilldownModal({
                              type: 'invoice',
                              filter: 'ALL',
                              packageFilter: pkg.name === 'Other' ? undefined : pkg.name.toUpperCase(),
                            })
                          }
                          className="w-full flex items-center justify-between gap-2 cursor-pointer rounded-md px-1.5 py-0.5 hover:bg-slate-50 dark:hover:bg-[#112236]"
                        >
                          <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
                            <span
                              className="h-2.5 w-2.5 rounded-sm shrink-0"
                              style={{ backgroundColor: pkg.color }}
                            />
                            <span>{pkg.name}</span>
                          </span>
                          <span className="font-mono font-semibold text-[#041B33] dark:text-white tabular-nums">
                            {pkg.pct}%
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                    <button
                      type="button"
                      onClick={() => selectMenu('rep-package-summary')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                    >
                      <span>View packages</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </section>

                <section className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white mb-3">
                      Action Center
                    </h2>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setDrilldownModal({ type: 'customers', filter: 'EXPIRING' })}
                        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#112236] px-3 py-2.5 text-xs font-medium text-[#041B33] dark:text-slate-100 hover:border-[#0D9488] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <span>Expiring memberships</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {snapshot.expiringCount} ›
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDrilldownModal({ type: 'customers', filter: 'BALANCE' })}
                        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#112236] px-3 py-2.5 text-xs font-medium text-[#041B33] dark:text-slate-100 hover:border-[#0D9488] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Wallet className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <span>Outstanding balances</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {snapshot.balanceDue.toLocaleString()} ›
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveModal('enquiry')}
                        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-[#112236] px-3 py-2.5 text-xs font-medium text-[#041B33] dark:text-slate-100 hover:border-[#0D9488] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                          <span>Pending enquiries</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {snapshot.enquiriesCount} ›
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveModal('statement')}
                      className="w-full flex items-baseline justify-between gap-2 mb-3 rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-[#F8FAFC] dark:hover:bg-[#112236] transition-colors group"
                    >
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-[#041B33] dark:group-hover:text-white">
                        Cash in Hand
                      </span>
                      <span className="font-display text-lg font-bold text-[#0D9488] dark:text-[#2DD4BF] group-hover:underline tabular-nums">
                        {defaultCurrency} {snapshot.cashInHand.toLocaleString()}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveModal('transfer')}
                        className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#162C46] transition-colors"
                      >
                        Bank Transfer
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModal('statement')}
                        className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#162C46] transition-colors"
                      >
                        Statement
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              {/* Bottom Analytics Row: Trainer Performance (with photos!) + Attendance + Expiry */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <section className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                      Trainer Performance
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectMenu('masters-trainer')}
                      className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                    >
                      All coaches
                    </button>
                  </div>

                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 grid grid-cols-12 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="col-span-5">Trainer</span>
                    <span className="col-span-3 text-right">Sales ({defaultCurrency})</span>
                    <span className="col-span-4 text-right">Contribution</span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
                    {filteredTrainers.map((trainer) => (
                      <button
                        key={trainer.name}
                        type="button"
                        onClick={() => setDrilldownModal({ type: 'trainer', trainerName: trainer.name })}
                        className="w-full grid grid-cols-12 items-center py-2 text-left hover:bg-slate-50 dark:hover:bg-[#112236] rounded-lg px-1 transition-colors"
                      >
                        <span className="col-span-5 flex items-center gap-2.5 min-w-0">
                          <img
                            src={trainer.avatar}
                            alt={trainer.name}
                            referrerPolicy="no-referrer"
                            className="h-7 w-7 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                          />
                          <span className="font-semibold text-[#041B33] dark:text-slate-100 truncate">
                            {trainer.name}
                          </span>
                        </span>
                        <span className="col-span-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {trainer.sales.toLocaleString()}
                        </span>
                        <span className="col-span-4 flex items-center justify-end gap-2 pl-2">
                          <span className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <span
                              className="block h-full rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                              style={{ width: `${Math.min(100, trainer.pct * 4)}%` }}
                            />
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums w-7 text-right">
                            {trainer.pct}%
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                        Attendance & Access
                      </h2>
                      <div className="inline-flex rounded-lg bg-slate-100 dark:bg-[#112236] p-0.5 border border-slate-200 dark:border-slate-700">
                        <button
                          type="button"
                          onClick={() => setAttendanceMode('all')}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                            attendanceMode === 'all'
                              ? 'bg-white dark:bg-[#0D9488] text-[#041B33] dark:text-white shadow-xs'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          All
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttendanceMode('inactive')}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                            attendanceMode === 'inactive'
                              ? 'bg-white dark:bg-[#0D9488] text-[#041B33] dark:text-white shadow-xs'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          Inactive
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <div className="min-w-[290px]">
                        <div className="grid grid-cols-9 gap-1 text-[9px] text-slate-400 dark:text-slate-500 mb-1.5">
                          <span />
                          {TIME_SLOTS.map((slot) => (
                            <span key={slot} className="text-center truncate font-mono">
                              {slot.replace(' AM', 'a').replace(' PM', 'p')}
                            </span>
                          ))}
                        </div>
                        <div className="space-y-1">
                          {DAYS.map((day, dIdx) => (
                            <div key={day} className="grid grid-cols-9 gap-1 items-center">
                              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                {day}
                              </span>
                              {heatGrid[dIdx].map((level, sIdx) => (
                                <button
                                  key={`${day}-${sIdx}`}
                                  type="button"
                                  aria-label={`${day} ${TIME_SLOTS[sIdx]} check-ins`}
                                  onClick={() =>
                                    setDrilldownModal({
                                      type: 'attendance',
                                      day,
                                      slot: TIME_SLOTS[sIdx],
                                      count: level * 14 + 4,
                                    })
                                  }
                                  onMouseEnter={() =>
                                    setHoveredHeatCell({
                                      day,
                                      slot: TIME_SLOTS[sIdx],
                                      count: level * 14 + 4,
                                    })
                                  }
                                  onMouseLeave={() => setHoveredHeatCell(null)}
                                  className={`h-5 rounded-sm transition-transform hover:scale-105 cursor-pointer ${getHeatCellClass(level)}`}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <span>{hoveredHeatCell ? `${hoveredHeatCell.day} ${hoveredHeatCell.slot}: ${hoveredHeatCell.count} check-ins` : 'Lower'}</span>
                      {!hoveredHeatCell && (
                        <>
                          <span className="flex gap-0.5 mx-1">
                            {[0, 1, 2, 3, 5].map((lv) => (
                              <span key={lv} className={`h-2.5 w-2.5 rounded-xs ${getHeatCellClass(lv)}`} />
                            ))}
                          </span>
                          <span>Higher</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal('unauthorized')}
                      className="font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                    >
                      Unauthorized access →
                    </button>
                  </div>
                </section>

                <section className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                        Expiry Management
                      </h2>
                      <div className="flex items-center gap-1.5">
                        <select
                          aria-label="Filter expiry products"
                          value={expiryProduct}
                          onChange={(e) => setExpiryProduct(e.target.value)}
                          className="h-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-2 text-[11px] font-medium text-[#041B33] dark:text-slate-200"
                        >
                          <option value="All Products">Products</option>
                          <option value="PT Plans">PT Plans</option>
                          <option value="Memberships">Memberships</option>
                        </select>

                        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-[#112236] p-0.5 border border-slate-200 dark:border-slate-700">
                          <button
                            type="button"
                            onClick={() => setExpiryView('month')}
                            className={`px-2 py-0.5 text-[11px] font-semibold rounded-md ${
                              expiryView === 'month'
                                ? 'bg-white dark:bg-[#0D9488] text-[#041B33] dark:text-white shadow-xs'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            Month
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpiryView('list')}
                            className={`px-2 py-0.5 text-[11px] font-semibold rounded-md ${
                              expiryView === 'list'
                                ? 'bg-white dark:bg-[#0D9488] text-[#041B33] dark:text-white shadow-xs'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            List
                          </button>
                        </div>
                      </div>
                    </div>

                    {expiryView === 'month' ? (
                      <div className="grid grid-cols-12 gap-3 items-start">
                        <div className="col-span-7">
                          <div className="text-xs font-semibold text-center text-[#041B33] dark:text-white mb-2">
                            December 2026
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400 mb-1">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                              <span key={i}>{d}</span>
                            ))}
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center font-mono text-[11px] tabular-nums">
                            <span />
                            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                              const isRenewal = day === 17;
                              const isExpiring = day === 10 || day === 25;
                              const isSelected = selectedDay === day;
                              return (
                                <button
                                  key={day}
                                  type="button"
                                  onClick={() => setSelectedDay(day)}
                                  className={`h-6 w-6 mx-auto rounded-full flex items-center justify-center transition-colors ${
                                    isRenewal
                                      ? 'ring-2 ring-[#0D9488] dark:ring-[#2DD4BF] text-[#0D9488] dark:text-[#2DD4BF] font-bold'
                                      : isExpiring
                                      ? 'bg-amber-500 text-white font-bold'
                                      : isSelected
                                      ? 'bg-slate-200 dark:bg-slate-700 text-[#041B33] dark:text-white'
                                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="col-span-5 space-y-2 text-[11px] pt-6">
                          <button
                            type="button"
                            onClick={() => setDrilldownModal({ type: 'invoice', filter: 'RENEWAL' })}
                            className="w-full flex items-center gap-2 text-left text-slate-700 dark:text-slate-200 hover:text-[#0D9488] dark:hover:text-[#2DD4BF]"
                          >
                            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#0D9488] dark:border-[#2DD4BF] shrink-0" />
                            <span>Renewals (17 Dec)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDrilldownModal({ type: 'customers', filter: 'EXPIRING' })}
                            className="w-full flex items-center gap-2 text-left text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400"
                          >
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shrink-0" />
                            <span>Expiring (10, 25 Dec)</span>
                          </button>
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px]">
                            {EXPIRY_EVENTS[selectedDay] ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setDrilldownModal(
                                    selectedDay === 17
                                      ? { type: 'invoice', filter: 'RENEWAL' }
                                      : { type: 'customers', filter: 'EXPIRING' }
                                  )
                                }
                                className="text-left font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                              >
                                {EXPIRY_EVENTS[selectedDay].length} accounts on {selectedDay} Dec →
                              </button>
                            ) : (
                              <span className="text-slate-500 dark:text-slate-400">
                                No scheduled expiries on {selectedDay} Dec
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-44 overflow-y-auto text-xs">
                        {[10, 17, 25].flatMap((d) =>
                          EXPIRY_EVENTS[d].map((ev) => (
                            <button
                              key={`${d}-${ev.member}`}
                              type="button"
                              onClick={() =>
                                setDrilldownModal(
                                  ev.type === 'renewal'
                                    ? { type: 'invoice', filter: 'RENEWAL' }
                                    : { type: 'customers', filter: 'EXPIRING' }
                                )
                              }
                              className="w-full text-left flex items-center justify-between p-2 rounded-lg bg-[#F8FAFC] dark:bg-[#112236] border border-slate-100 dark:border-slate-800 hover:border-[#0D9488] transition-colors"
                            >
                              <div>
                                <div className="font-semibold text-[#041B33] dark:text-white">
                                  {ev.member}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {d} Dec · {ev.plan}
                                </div>
                              </div>
                              <span className="font-mono font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                                {ev.due}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveModal('reminders')}
                      className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                    >
                      Renewal reminders →
                    </button>
                  </div>
                </section>
              </div>

              {/* Active Trainers Photo Gallery Strip */}
              <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-5">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                      Trainers
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Active coaches and shift allocations in {currentBranch.branch}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectMenu('masters-trainer')}
                    className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline"
                  >
                    Manage trainers →
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {filteredTrainers.map((trainer) => (
                    <button
                      key={trainer.name}
                      type="button"
                      onClick={() => setDrilldownModal({ type: 'trainer', trainerName: trainer.name })}
                      className="group text-left cursor-pointer rounded-xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#112236] overflow-hidden hover:border-[#0D9488] transition-colors"
                    >
                      <div className="aspect-square w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                        <img
                          src={trainer.avatar}
                          alt={trainer.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[#041B33] dark:text-white truncate">
                            {trainer.name}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                            {trainer.clients} PT
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {trainer.specialty}
                        </div>
                        <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60 font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {trainer.shift}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Masters -> Trainer View with Full Portrait Cards */}
          {activeNav === 'masters-trainer' && (
            <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 p-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                    Trainer Directory
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {currentBranch.company} · {currentBranch.branch} coaching roster
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectMenu('home')}
                  className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#041B33] dark:text-slate-100"
                >
                  Back to Home
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTrainers.map((trainer) => (
                  <div
                    key={trainer.name}
                    className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#112236] p-4"
                  >
                    <img
                      src={trainer.avatar}
                      alt={trainer.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 rounded-xl object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#041B33] dark:text-white truncate">
                          {trainer.name}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                          {trainer.clients} PT
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {trainer.specialty}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
                        <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          {trainer.shift}
                        </span>
                        <span className="font-mono font-semibold text-[#041B33] dark:text-white tabular-nums">
                          {defaultCurrency} {trainer.sales.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Administration View (exact structure from Administration screenshot + Theme Style Selection) */}
          {activeNav === 'administration' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column: Configuration + User Interface (Theme Selection) + Activity Reports */}
              <div className="lg:col-span-7 space-y-5">
                {/* Configuration */}
                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-[#2DD4BF]" />
                    <span>Configuration</span>
                  </div>
                  <div className="p-5 space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1.5">
                          Display Currency
                        </label>
                        <select
                          value={defaultCurrency}
                          onChange={(e) => {
                            setDefaultCurrency(e.target.value);
                            triggerToast(`Currency set to ${e.target.value}.`);
                          }}
                          className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 font-medium text-[#041B33] dark:text-white"
                        >
                          <option value="QAR">QAR — Qatari Riyal</option>
                          <option value="AED">AED — UAE Dirham</option>
                          <option value="USD">USD — US Dollar</option>
                        </select>
                      </div>

                      <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                        <div>
                          <div className="font-semibold text-[#041B33] dark:text-white">
                            Renewal Reminder Alerts
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Flag memberships expiring within 7 days
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={autoRenewalAlert}
                          onChange={(e) => setAutoRenewalAlert(e.target.checked)}
                          className="h-4 w-4 accent-[#0D9488]"
                        />
                      </label>
                    </div>
                  </div>
                </section>

                {/* User Interface -> Theme Style Selection */}
                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold">
                    User Interface — Theme Style Selection
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                      Set the default application look and feel across login and operations screens.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          onThemeChange('light');
                          triggerToast('Switched to Light theme.');
                        }}
                        className={`text-left rounded-2xl border p-4 transition-all ${
                          theme === 'light'
                            ? 'border-[#0D9488] ring-2 ring-[#0D9488]/20 bg-[#F8FAFC]'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-3 mb-3">
                          <div className="h-2.5 w-16 rounded bg-[#041B33] mb-2" />
                          <div className="grid grid-cols-3 gap-1.5">
                            <div className="h-7 rounded bg-white border border-slate-200" />
                            <div className="h-7 rounded bg-white border border-slate-200" />
                            <div className="h-7 rounded bg-[#0D9488]/15 border border-[#0D9488]/30" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#041B33] dark:text-white">
                            <Sun className="h-4 w-4 text-amber-500" />
                            Light Theme
                          </span>
                          <span className="text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                            {theme === 'light' ? 'Selected' : 'Select'}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onThemeChange('dark');
                          triggerToast('Switched to Dark theme.');
                        }}
                        className={`text-left rounded-2xl border p-4 transition-all ${
                          theme === 'dark'
                            ? 'border-[#2DD4BF] ring-2 ring-[#2DD4BF]/20 bg-[#102034]'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="rounded-xl border border-slate-700 bg-[#07111E] p-3 mb-3">
                          <div className="h-2.5 w-16 rounded bg-white mb-2" />
                          <div className="grid grid-cols-3 gap-1.5">
                            <div className="h-7 rounded bg-[#0D1B2E] border border-slate-700" />
                            <div className="h-7 rounded bg-[#0D1B2E] border border-slate-700" />
                            <div className="h-7 rounded bg-[#2DD4BF]/20 border border-[#2DD4BF]/40" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#041B33] dark:text-white">
                            <Moon className="h-4 w-4 text-[#2DD4BF]" />
                            Dark Theme
                          </span>
                          <span className="text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                            {theme === 'dark' ? 'Selected' : 'Select'}
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>
                </section>

                {/* Activity Reports */}
                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold">
                    Activity Reports
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {[
                      { title: 'Dashboard', desc: 'View application activity metrics' },
                      { title: 'Top Users', desc: 'Report of page views aggregated by user' },
                      { title: 'Application Error Log', desc: 'Report of errors logged by this application' },
                      { title: 'Page Performance', desc: 'Report of activity and performance by application page' },
                      { title: 'Page Views', desc: 'Report of each page view by user including elapsed time' },
                      { title: 'Automations Log', desc: 'Report of automation executions and messages logged' },
                    ].map((row) => (
                      <button
                        key={row.title}
                        type="button"
                        onClick={() => triggerToast(`Opened ${row.title}.`)}
                        className="w-full text-left px-5 py-3 hover:bg-slate-50 dark:hover:bg-[#112236] transition-colors flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold text-[#0D9488] dark:text-[#2DD4BF]">{row.title}</div>
                          <div className="text-slate-500 dark:text-slate-400 mt-0.5">{row.desc}</div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column: Profile Management + Access Control + Feedback */}
              <div className="lg:col-span-5 space-y-5">
                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold flex items-center gap-2">
                    <User className="h-4 w-4 text-[#2DD4BF]" />
                    <span>Profile Management</span>
                  </div>
                  <form onSubmit={handleSaveProfile} className="p-5 space-y-4 text-xs">
                    <div className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        {profileAvatar ? (
                          <img
                            src={profileAvatar}
                            alt={profileName}
                            referrerPolicy="no-referrer"
                            className="h-16 w-16 rounded-full object-cover object-top border-2 border-[#0D9488]/30 dark:border-[#2DD4BF]/40"
                          />
                        ) : (
                          <div className="h-16 w-16 rounded-full bg-[#041B33] dark:bg-[#0D9488] text-white font-display text-xl font-bold flex items-center justify-center">
                            {(profileName || session.name).slice(0, 1).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="font-semibold text-[#041B33] dark:text-white truncate">
                          {profileName || session.name}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {session.email}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <label className="cursor-pointer inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] font-semibold text-[#041B33] dark:text-slate-100 hover:border-[#0D9488] transition-colors">
                            <Upload className="h-3 w-3 text-[#0D9488] dark:text-[#2DD4BF]" />
                            <span>Upload Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleProfilePhotoFile(e, true)}
                              className="sr-only"
                            />
                          </label>
                          {profileAvatar && (
                            <button
                              type="button"
                              onClick={() => {
                                setProfileAvatar('');
                                onUpdateProfile({ avatar: '' });
                                triggerToast('Switched avatar to initials.');
                              }}
                              className="h-7 px-2.5 rounded-lg text-[11px] font-medium text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Quick Select Portrait
                      </div>
                      <div className="flex items-center gap-2">
                        {USER_AVATAR_PRESETS.map((preset) => (
                          <button
                            key={preset.src}
                            type="button"
                            title={preset.label}
                            onClick={() => {
                              setProfileAvatar(preset.src);
                              onUpdateProfile({ avatar: preset.src });
                              triggerToast(`Updated photo to ${preset.label}.`);
                            }}
                            className={`h-9 w-9 rounded-full overflow-hidden border-2 transition-all ${
                              profileAvatar === preset.src
                                ? 'border-[#0D9488] ring-2 ring-[#0D9488]/25 scale-105'
                                : 'border-slate-200 dark:border-slate-700 opacity-80 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={preset.src}
                              alt={preset.label}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                          Display Name
                        </label>
                        <input
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                          Role / Title
                        </label>
                        <input
                          type="text"
                          value={profileRole}
                          onChange={(e) => setProfileRole(e.target.value)}
                          className="w-full h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                          Contact Number
                        </label>
                        <input
                          type="text"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          className="w-full h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 font-mono text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="mt-5 h-9 px-4 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white hover:opacity-95 transition-opacity shrink-0"
                      >
                        Save Profile
                      </button>
                    </div>
                  </form>
                </section>

                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold">
                    Access Control
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    <div className="px-5 py-3 text-slate-600 dark:text-slate-300">
                      All authenticated users can access this application
                    </div>
                    {[
                      { role: 'Administrator', count: 2 },
                      { role: 'Contributor', count: 6 },
                      { role: 'Reader', count: 4 },
                    ].map((r) => (
                      <div key={r.role} className="px-5 py-2.5 flex justify-between">
                        <span className="font-medium text-[#041B33] dark:text-slate-200">{r.role}</span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">{r.count}</span>
                      </div>
                    ))}
                    {[
                      { title: 'Users', desc: 'Change access control settings and manage staff accounts' },
                      { title: 'Import Customer Data', desc: 'Import customer data using Fitmate application template' },
                      { title: 'Access Control', desc: 'Set level of access for authenticated users' },
                    ].map((act) => (
                      <button
                        key={act.title}
                        type="button"
                        onClick={() => triggerToast(`Opened ${act.title}.`)}
                        className="w-full text-left px-5 py-3 hover:bg-slate-50 dark:hover:bg-[#112236] transition-colors"
                      >
                        <div className="font-semibold text-[#0D9488] dark:text-[#2DD4BF]">{act.title}</div>
                        <div className="text-slate-500 dark:text-slate-400 mt-0.5">{act.desc}</div>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                  <div className="px-5 py-3 bg-[#041B33] text-white font-display text-sm font-semibold">
                    Feedback & Display Options
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {[
                      { status: 'No Action', count: 91 },
                      { status: 'Acknowledged', count: 4 },
                      { status: 'Closed', count: 12 },
                      { status: 'Open', count: 2 },
                    ].map((fb) => (
                      <div key={fb.status} className="px-5 py-2.5 flex justify-between">
                        <span className="text-[#041B33] dark:text-slate-200">{fb.status}</span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">{fb.count}</span>
                      </div>
                    ))}
                    <label className="px-5 py-3 flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-[#041B33] dark:text-white">Compact Table Density</span>
                      <input
                        type="checkbox"
                        checked={compactTables}
                        onChange={(e) => setCompactTables(e.target.checked)}
                        className="h-4 w-4 accent-[#0D9488]"
                      />
                    </label>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* All other Masters / Transactions / Reports Table Views */}
          {activeNav !== 'home' &&
            activeNav !== 'masters-trainer' &&
            activeNav !== 'administration' && (
              <section className="rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#041B33] dark:text-white">
                      {SECTION_DATA[activeNav].title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {SECTION_DATA[activeNav].subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectMenu('home')}
                    className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#041B33] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Back to Home
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8FAFC] dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <tr>
                        {SECTION_DATA[activeNav].columns.map((col, idx) => (
                          <th
                            key={col}
                            className={`py-3 px-4 font-semibold ${
                              idx === SECTION_DATA[activeNav].columns.length - 1 ? 'text-right' : ''
                            }`}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {SECTION_DATA[activeNav].rows
                        .filter((r) =>
                          !searchQuery.trim()
                            ? true
                            : r.some((cell) =>
                                cell.toLowerCase().includes(searchQuery.trim().toLowerCase())
                              )
                        )
                        .map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-slate-50 dark:hover:bg-[#112236] transition-colors"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 tabular-nums ${
                                  compactTables ? 'py-2' : 'py-3'
                                } ${
                                  cIdx === 0
                                    ? 'font-mono font-medium text-[#0D9488] dark:text-[#2DD4BF]'
                                    : cIdx === row.length - 1
                                    ? 'font-mono font-semibold text-right text-[#041B33] dark:text-white'
                                    : 'text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
        </main>
      </div>

      {/* Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B33]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display text-base font-semibold text-[#041B33] dark:text-white flex items-center gap-2">
                {activeModal === 'customer' && <UserCheck className="h-4 w-4 text-[#0D9488]" />}
                {activeModal === 'enquiry' && <MessageSquare className="h-4 w-4 text-[#0D9488]" />}
                {activeModal === 'transfer' && <CreditCard className="h-4 w-4 text-[#0D9488]" />}
                {activeModal === 'statement' && <FileText className="h-4 w-4 text-[#0D9488]" />}
                {activeModal === 'unauthorized' && <ShieldAlert className="h-4 w-4 text-amber-500" />}
                {activeModal === 'reminders' && <ArrowUpRight className="h-4 w-4 text-[#0D9488]" />}
                {activeModal === 'profile' && <Camera className="h-4 w-4 text-[#0D9488]" />}
                <span>
                  {activeModal === 'customer' && 'Register New Customer'}
                  {activeModal === 'enquiry' && 'Log Walk-in Enquiry'}
                  {activeModal === 'transfer' && 'Record Bank Transfer'}
                  {activeModal === 'statement' && 'Cash in Hand Statement'}
                  {activeModal === 'unauthorized' && 'Unauthorized Gate Access Log'}
                  {activeModal === 'reminders' && 'Send Renewal Reminders'}
                  {activeModal === 'profile' && 'Profile Management'}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeModal === 'profile' ? (
              <form onSubmit={handleSaveProfile} className="mt-4 space-y-4 text-xs">
                <div className="flex items-center gap-4 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#112236] border border-slate-200 dark:border-slate-800">
                  {profileAvatar ? (
                    <img
                      src={profileAvatar}
                      alt={profileName}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 rounded-full object-cover object-top border-2 border-[#0D9488]/30 shrink-0"
                    />
                  ) : (
                    <div className="h-16 w-16 rounded-full bg-[#041B33] dark:bg-[#0D9488] text-white font-display text-xl font-bold flex items-center justify-center shrink-0">
                      {(profileName || session.name).slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="space-y-2 min-w-0">
                    <div className="font-semibold text-[#041B33] dark:text-white truncate">
                      {session.email}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B2E] font-semibold text-[#041B33] dark:text-slate-100 hover:border-[#0D9488]">
                        <Upload className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleProfilePhotoFile(e, false)}
                          className="sr-only"
                        />
                      </label>
                      {profileAvatar && (
                        <button
                          type="button"
                          onClick={() => setProfileAvatar('')}
                          className="h-8 px-2.5 rounded-lg text-[11px] font-medium text-slate-500 hover:text-red-600 dark:text-slate-400"
                        >
                          Use Initials
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Select Profile Portrait
                  </div>
                  <div className="flex items-center gap-2.5">
                    {USER_AVATAR_PRESETS.map((preset) => (
                      <button
                        key={preset.src}
                        type="button"
                        title={preset.label}
                        onClick={() => setProfileAvatar(preset.src)}
                        className={`h-10 w-10 rounded-full overflow-hidden border-2 transition-all ${
                          profileAvatar === preset.src
                            ? 'border-[#0D9488] ring-2 ring-[#0D9488]/25 scale-105'
                            : 'border-slate-200 dark:border-slate-700 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={preset.src}
                          alt={preset.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-sm text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                      Role
                    </label>
                    <input
                      required
                      type="text"
                      value={profileRole}
                      onChange={(e) => setProfileRole(e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 font-mono text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="h-9 px-4 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-white font-semibold"
                  >
                    Save Profile
                  </button>
                </div>
              </form>
            ) : activeModal === 'statement' ? (
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Total Collection</span>
                  <span className="font-mono font-semibold tabular-nums">{defaultCurrency} {snapshot.totalCollection.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Renewals</span>
                  <span className="font-mono font-semibold tabular-nums">{defaultCurrency} {snapshot.renewals.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Cash in Hand</span>
                  <span className="font-mono font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">{defaultCurrency} {snapshot.cashInHand.toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="mt-3 w-full h-10 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : activeModal === 'unauthorized' ? (
              <div className="mt-4 space-y-2.5 text-xs">
                {[
                  { time: '13 Dec · 06:42 PM', member: 'Yousef Al-Dosari', reason: 'Membership expired (02 Nov)' },
                  { time: '12 Dec · 08:15 PM', member: 'Unknown RFID #4109', reason: 'Unassigned pass at Wukair turnstile' },
                ].map((log) => (
                  <div key={log.time} className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#112236] border border-slate-200 dark:border-slate-800">
                    <div className="font-semibold text-[#041B33] dark:text-white">{log.member}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {log.time} · {log.reason}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="mt-2 w-full h-10 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white"
                >
                  Acknowledge
                </button>
              </div>
            ) : activeModal === 'reminders' ? (
              <div className="mt-4 space-y-3 text-xs">
                <p className="text-slate-600 dark:text-slate-300">
                  Queue automated SMS and email renewal notices for <span className="font-semibold">{snapshot.expiringCount} expiring members</span> in {currentBranch.branch}?
                </p>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="h-9 px-4 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      triggerToast(`Queued renewal reminders for ${snapshot.expiringCount} members.`);
                    }}
                    className="h-9 px-4 rounded-xl bg-[#0D9488] text-white font-semibold"
                  >
                    Send Reminders
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setActiveModal(null);
                  triggerToast('Entry saved to branch workspace.');
                }}
                className="mt-4 space-y-3.5 text-xs"
              >
                <div>
                  <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                    {activeModal === 'transfer' ? 'Bank Reference' : 'Full Name'}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={activeModal === 'transfer' ? 'QNB Corporate #4410' : 'Customer name'}
                    className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-sm focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#041B33] dark:text-slate-200 mb-1">
                    {activeModal === 'transfer' ? `Amount (${defaultCurrency})` : 'Phone Number'}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={activeModal === 'transfer' ? '5,000' : '+974 5550 0192'}
                    className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#112236] px-3 text-sm font-mono focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="h-9 px-4 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-white font-semibold"
                  >
                    Save Entry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Full-Width Drilldown Modals (Customers, Invoice Report, Profit & Loss, Trainer, Attendance) */}
      <DrilldownModalRenderer
        modal={drilldownModal}
        currency={defaultCurrency}
        branchName={`${currentBranch.company} / ${currentBranch.branch}`}
        profitTotal={snapshot.profit}
        expensesTotal={snapshot.expenses}
        trainerAvatarMap={trainerAvatarMap}
        onClose={() => setDrilldownModal(null)}
        onCreateCustomer={() => {
          setDrilldownModal(null);
          setActiveModal('customer');
        }}
        onExportToast={(msg) => triggerToast(msg)}
      />

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#041B33] dark:bg-[#0D9488] text-white px-4 py-2.5 text-xs font-semibold shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
