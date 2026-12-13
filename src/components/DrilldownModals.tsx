import React, { useMemo, useState } from 'react';
import {
  Download,
  Plus,
  Search,
  X,
} from 'lucide-react';

export type DrilldownModalState =
  | { type: 'customers'; filter: 'ALL' | 'ACTIVE' | 'NEW' | 'INACTIVE' | 'BALANCE' | 'PT' | 'EXPIRING' }
  | { type: 'invoice'; filter: 'ALL' | 'NEW' | 'RENEWAL' | 'REFUND'; packageFilter?: string }
  | { type: 'pnl'; mode: 'SUMMARY' | 'DETAILED'; focus?: 'ALL' | 'EXPENSE' }
  | { type: 'trainer'; trainerName: string }
  | { type: 'attendance'; day: string; slot: string; count: number }
  | null;

interface CustomerRecord {
  registration: string;
  fingerId: string;
  code: string;
  name: string;
  mobile: string;
  gender: string;
  packageAmount: number;
  paidAmount: number;
  balance: number;
  ptJoin: string;
  trainer: string;
  ptExpiry: string;
  ptInvoiceNo: string;
  ptAmount: number;
  ptBalance: number;
  expiryDate: string;
  status: 'ACTIVE' | 'INACTIVE';
  isNew?: boolean;
  isExpiring?: boolean;
}

interface InvoiceRecord {
  date: string;
  period: number;
  customerCode: string;
  customerName: string;
  docNo: string;
  invoiceNo: string;
  transaction: 'BANK' | 'CASH' | 'BANK TRANSFER';
  renewal: 'NEW' | 'RENEWAL' | 'REFUND';
  pkg: string;
  startDate: string;
  expiryDate: string;
  duration: string;
  packageAmount: number;
  discount: number;
  paidAmount: number;
  balance: number;
}

interface PnlEntry {
  type: '4-REVENUE' | '5-EXPENSE';
  cls: string;
  ledger: string;
  account: string;
  docNo: string;
  date: string;
  description: string;
  debit: number;
  credit: number;
}

export const CUSTOMERS_DATASET: CustomerRecord[] = [
  { registration: '13-DEC-2026', fingerId: 'F-9467', code: 'EG-09467', name: 'ABED AZEZ', mobile: '70590005', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '13-FEB-2027', status: 'ACTIVE', isNew: true },
  { registration: '12-DEC-2026', fingerId: 'F-9466', code: 'EG-09466', name: 'FAYZAN', mobile: '51023322', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true },
  { registration: '12-DEC-2026', fingerId: 'F-9465', code: 'EG-09465', name: 'ZAYAN', mobile: '77002428', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true },
  { registration: '10-DEC-2026', fingerId: 'F-9464', code: 'EG-09464', name: 'IHSAN ULLAH', mobile: '66549539', gender: 'Male', packageAmount: 500, paidAmount: 500, balance: 0, ptJoin: '12-DEC-2026', trainer: 'THASBIL', ptExpiry: '12-JAN-2027', ptInvoiceNo: '11421', ptAmount: 600, ptBalance: 0, expiryDate: '12-JUN-2027', status: 'ACTIVE', isNew: true },
  { registration: '10-DEC-2026', fingerId: 'F-9463', code: 'EG-09463', name: 'MITHIN', mobile: '55022418', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '10-FEB-2027', status: 'ACTIVE', isNew: true },
  { registration: '09-DEC-2026', fingerId: 'F-9462', code: 'EG-09462', name: 'IMRAN SHERIF', mobile: '30376689', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '09-FEB-2027', status: 'ACTIVE', isNew: true },
  { registration: '07-DEC-2026', fingerId: 'F-9460', code: 'EG-09460', name: 'BIJOY JOHN', mobile: '70200480', gender: 'Male', packageAmount: 600, paidAmount: 300, balance: 300, ptJoin: '08-DEC-2026', trainer: 'TONY', ptExpiry: '08-JAN-2027', ptInvoiceNo: '11409', ptAmount: 600, ptBalance: 0, expiryDate: '08-JUN-2027', status: 'ACTIVE', isNew: true },
  { registration: '07-DEC-2026', fingerId: 'F-9459', code: 'EG-09459', name: 'MOHAMMED ABDULLA', mobile: '30920009', gender: 'Male', packageAmount: 250, paidAmount: 250, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '07-JAN-2027', status: 'ACTIVE', isNew: true },
  { registration: '06-DEC-2026', fingerId: 'F-9458', code: 'EG-09458', name: 'GANAPATHI', mobile: '77328573', gender: 'Male', packageAmount: 650, paidAmount: 650, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SAVAD', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11405', ptAmount: 750, ptBalance: 0, expiryDate: '06-JUN-2027', status: 'ACTIVE' },
  { registration: '06-DEC-2026', fingerId: 'F-9457', code: 'EG-09457', name: 'JEGATHEESH KUMAR', mobile: '30914166', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SALMAN', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11401', ptAmount: 700, ptBalance: 0, expiryDate: '06-APR-2027', status: 'ACTIVE' },
  { registration: '04-DEC-2026', fingerId: 'F-9442', code: 'EG-09442', name: 'KHALID AL-SULAITI', mobile: '55194022', gender: 'Male', packageAmount: 950, paidAmount: 0, balance: 950, ptJoin: '04-DEC-2026', trainer: 'BILAL', ptExpiry: '04-JAN-2027', ptInvoiceNo: '11389', ptAmount: 600, ptBalance: 250, expiryDate: '10-DEC-2026', status: 'ACTIVE', isExpiring: true },
  { registration: '02-DEC-2026', fingerId: 'F-9431', code: 'EG-09431', name: 'TARIQ AL-MANSOOR', mobile: '66018411', gender: 'Male', packageAmount: 1850, paidAmount: 1550, balance: 300, ptJoin: '02-DEC-2026', trainer: 'RACHID', ptExpiry: '02-JAN-2027', ptInvoiceNo: '11372', ptAmount: 850, ptBalance: 0, expiryDate: '25-DEC-2026', status: 'ACTIVE', isExpiring: true },
  { registration: '15-SEP-2026', fingerId: 'F-8910', code: 'EG-08910', name: 'YOUSEF AL-DOSARI', mobile: '55901122', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '02-NOV-2026', status: 'INACTIVE' },
  { registration: '04-AUG-2026', fingerId: 'F-8744', code: 'EG-08744', name: 'HAMAD AL-NAIMI', mobile: '33489012', gender: 'Male', packageAmount: 650, paidAmount: 400, balance: 250, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '04-OCT-2026', status: 'INACTIVE' },
  { registration: '11-JUL-2026', fingerId: 'F-8612', code: 'EG-08612', name: 'OMAR HASSAN', mobile: '77412209', gender: 'Male', packageAmount: 1400, paidAmount: 400, balance: 1000, ptJoin: '11-JUL-2026', trainer: 'THASBIL', ptExpiry: '11-AUG-2026', ptInvoiceNo: '10841', ptAmount: 600, ptBalance: 0, expiryDate: '11-OCT-2026', status: 'INACTIVE' },
];

export const INVOICES_DATASET: InvoiceRecord[] = [
  { date: '13-DEC-2026', period: 62, customerCode: 'EG-09467', customerName: 'ABED AZEZ', docNo: 'BT-0010-26-003682', invoiceNo: '11525', transaction: 'BANK', renewal: 'NEW', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '13-DEC-2026', expiryDate: '13-FEB-2027', duration: '2 MONTH', packageAmount: 350, discount: 0, paidAmount: 350, balance: 0 },
  { date: '12-DEC-2026', period: 15, customerCode: 'EG-09465', customerName: 'ZAYAN', docNo: 'BT-0010-26-003678', invoiceNo: '11519', transaction: 'BANK', renewal: 'NEW', pkg: '2 WEEKS PACKAGE 150', startDate: '13-DEC-2026', expiryDate: '27-DEC-2026', duration: '14 DAYS', packageAmount: 150, discount: 0, paidAmount: 150, balance: 0 },
  { date: '12-DEC-2026', period: 15, customerCode: 'EG-09466', customerName: 'FAYZAN', docNo: 'BT-0010-26-003679', invoiceNo: '11520', transaction: 'BANK', renewal: 'NEW', pkg: '2 WEEKS PACKAGE 150', startDate: '13-DEC-2026', expiryDate: '27-DEC-2026', duration: '14 DAYS', packageAmount: 150, discount: 0, paidAmount: 150, balance: 0 },
  { date: '10-DEC-2026', period: 184, customerCode: 'EG-09464', customerName: 'IHSAN ULLAH', docNo: 'CA-0010-26-000944', invoiceNo: '11511', transaction: 'CASH', renewal: 'NEW', pkg: '6 MONTH RAMADAN OFFER -500', startDate: '12-DEC-2026', expiryDate: '12-JUN-2027', duration: '6 MONTH', packageAmount: 500, discount: 0, paidAmount: 500, balance: 0 },
  { date: '10-DEC-2026', period: 62, customerCode: 'EG-09463', customerName: 'MITHIN', docNo: 'BT-0010-26-003667', invoiceNo: '11510', transaction: 'BANK', renewal: 'NEW', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '10-DEC-2026', expiryDate: '10-FEB-2027', duration: '2 MONTH', packageAmount: 350, discount: 0, paidAmount: 350, balance: 0 },
  { date: '09-DEC-2026', period: 62, customerCode: 'EG-09462', customerName: 'IMRAN SHERIF', docNo: 'BT-0010-26-003664', invoiceNo: '11505', transaction: 'BANK', renewal: 'NEW', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '09-DEC-2026', expiryDate: '09-FEB-2027', duration: '2 MONTH', packageAmount: 350, discount: 0, paidAmount: 350, balance: 0 },
  { date: '08-DEC-2026', period: 1, customerCode: 'EG-00039', customerName: 'PER DAY', docNo: 'CA-0010-26-000941', invoiceNo: '11491', transaction: 'BANK TRANSFER', renewal: 'NEW', pkg: 'PER DAY 30', startDate: '08-DEC-2026', expiryDate: '09-DEC-2026', duration: '1 DAYS', packageAmount: 30, discount: 0, paidAmount: 30, balance: 0 },
  { date: '07-DEC-2026', period: 31, customerCode: 'EG-09459', customerName: 'MOHAMMED ABDULLA', docNo: 'BT-0010-26-003632', invoiceNo: '11483', transaction: 'BANK', renewal: 'NEW', pkg: '1 MONTH SPECIAL OFFER-250', startDate: '07-DEC-2026', expiryDate: '07-JAN-2027', duration: '1 MONTH', packageAmount: 250, discount: 0, paidAmount: 250, balance: 0 },
  { date: '07-DEC-2026', period: 183, customerCode: 'EG-09460', customerName: 'BIJOY JOHN', docNo: 'BT-0010-26-003636', invoiceNo: '11487', transaction: 'BANK', renewal: 'NEW', pkg: '6 MONTH SPECIAL OFFER-600', startDate: '08-DEC-2026', expiryDate: '08-JUN-2027', duration: '6 MONTH', packageAmount: 600, discount: 0, paidAmount: 300, balance: 300 },
  { date: '06-DEC-2026', period: 182, customerCode: 'EG-09458', customerName: 'GANAPATHI', docNo: 'CA-0010-26-000939', invoiceNo: '11480', transaction: 'CASH', renewal: 'NEW', pkg: '6 MONTH SPECIAL OFFER-650', startDate: '06-DEC-2026', expiryDate: '06-JUN-2027', duration: '6 MONTH', packageAmount: 650, discount: 0, paidAmount: 650, balance: 0 },
  { date: '11-DEC-2026', period: 90, customerCode: 'EG-08411', customerName: 'TARIQ AL-MANSOOR', docNo: 'BT-0010-26-003670', invoiceNo: '11514', transaction: 'BANK', renewal: 'RENEWAL', pkg: '3 MONTH RENEWAL-950', startDate: '11-DEC-2026', expiryDate: '11-MAR-2027', duration: '3 MONTH', packageAmount: 950, discount: 50, paidAmount: 900, balance: 0 },
  { date: '10-DEC-2026', period: 180, customerCode: 'EG-08190', customerName: 'NASSER HAMAD', docNo: 'BT-0010-26-003661', invoiceNo: '11502', transaction: 'BANK TRANSFER', renewal: 'RENEWAL', pkg: '6 MONTH SPECIAL OFFER-1850', startDate: '10-DEC-2026', expiryDate: '10-JUN-2027', duration: '6 MONTH', packageAmount: 1850, discount: 0, paidAmount: 1850, balance: 0 },
  { date: '09-DEC-2026', period: 30, customerCode: 'EG-08520', customerName: 'FAISAL AL-KUWARI', docNo: 'CA-0010-26-000942', invoiceNo: '11498', transaction: 'CASH', renewal: 'RENEWAL', pkg: '1 MONTH SPECIAL OFFER-250', startDate: '09-DEC-2026', expiryDate: '09-JAN-2027', duration: '1 MONTH', packageAmount: 250, discount: 0, paidAmount: 250, balance: 0 },
  { date: '05-DEC-2026', period: 365, customerCode: 'EG-07914', customerName: 'SALIM AL-THANI', docNo: 'BT-0010-26-003611', invoiceNo: '11461', transaction: 'BANK', renewal: 'RENEWAL', pkg: '12 MONTH OPENING PACKAGE-2400', startDate: '05-DEC-2026', expiryDate: '05-DEC-2027', duration: '12 MONTH', packageAmount: 2400, discount: 100, paidAmount: 2300, balance: 0 },
];

export const PNL_DATASET: PnlEntry[] = [
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003568', date: '01-DEC-2026', description: 'FAWRANAHMED', debit: 0, credit: 700 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003569', date: '01-DEC-2026', description: 'AHMED', debit: 0, credit: 250 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003592', date: '03-DEC-2026', description: 'ADAM UPPU', debit: 0, credit: 300 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003627', date: '06-DEC-2026', description: 'ARFATUIR RAHMAN', debit: 0, credit: 650 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003638', date: '07-DEC-2026', description: 'RASIK', debit: 0, credit: 400 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'BT-0010-26-003639', date: '07-DEC-2026', description: 'RASIK', debit: 0, credit: 500 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000931', date: '02-DEC-2026', description: 'PER DAY', debit: 0, credit: 30 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000932', date: '04-DEC-2026', description: 'SAYYID MOHAMMED', debit: 0, credit: 200 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000933', date: '04-DEC-2026', description: 'AJMAL VATTAPPARAMBL', debit: 0, credit: 350 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000934', date: '05-DEC-2026', description: 'ABIN ANAND', debit: 0, credit: 200 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000935', date: '05-DEC-2026', description: 'BALANCE 300 ON 05/01/2027LUJEEB', debit: 0, credit: 300 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000936', date: '05-DEC-2026', description: 'SAYED', debit: 0, credit: 500 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000937', date: '06-DEC-2026', description: 'AKRAM', debit: 0, credit: 1000 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000938', date: '06-DEC-2026', description: 'MAJID SALAH', debit: 0, credit: 200 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000939', date: '06-DEC-2026', description: 'GANAPATHI', debit: 0, credit: 650 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000940', date: '07-DEC-2026', description: 'HESHAM', debit: 0, credit: 650 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000941', date: '08-DEC-2026', description: 'PER DAY', debit: 0, credit: 30 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000942', date: '10-DEC-2026', description: 'PER DAY', debit: 0, credit: 30 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000943', date: '10-DEC-2026', description: 'GANIDU', debit: 0, credit: 400 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000944', date: '10-DEC-2026', description: 'IHSAN ULLAH', debit: 0, credit: 500 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000945', date: '10-DEC-2026', description: 'IHSAN ULLAH', debit: 0, credit: 600 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000946', date: '13-DEC-2026', description: 'ABDULLA ABDUL WAHID', debit: 0, credit: 450 },
  { type: '4-REVENUE', cls: 'SALES', ledger: 'SALES ACCOUNTS', account: 'FITNESS INCOME-411000001', docNo: 'CA-0010-26-000947', date: '13-DEC-2026', description: 'ASEM AL MAGFAEE', debit: 0, credit: 350 },
];

interface DrilldownModalRendererProps {
  modal: DrilldownModalState;
  currency: string;
  branchName: string;
  profitTotal: number;
  expensesTotal: number;
  trainerAvatarMap: Record<string, string>;
  onClose: () => void;
  onCreateCustomer: () => void;
  onExportToast: (msg: string) => void;
}

export const DrilldownModalRenderer: React.FC<DrilldownModalRendererProps> = ({
  modal,
  currency,
  branchName,
  profitTotal,
  expensesTotal,
  trainerAvatarMap,
  onClose,
  onCreateCustomer,
  onExportToast,
}) => {
  const [search, setSearch] = useState('');
  const [customerStatusTab, setCustomerStatusTab] = useState<'ALL' | 'ACTIVE' | 'NEW' | 'INACTIVE' | 'BALANCE' | 'PT' | 'EXPIRING'>(
    modal?.type === 'customers' ? modal.filter : 'ALL'
  );
  const [invoiceMode, setInvoiceMode] = useState<'ALL' | 'NEW' | 'RENEWAL' | 'REFUND'>(
    modal?.type === 'invoice' ? modal.filter : 'ALL'
  );
  const [pnlView, setPnlView] = useState<'SUMMARY' | 'DETAILED'>(
    modal?.type === 'pnl' ? modal.mode : 'DETAILED'
  );
  const [fromDate, setFromDate] = useState('2026-12-01');
  const [toDate, setToDate] = useState('2026-12-31');

  // Sync when modal prop changes
  React.useEffect(() => {
    setSearch('');
    if (modal?.type === 'customers') setCustomerStatusTab(modal.filter);
    if (modal?.type === 'invoice') setInvoiceMode(modal.filter);
    if (modal?.type === 'pnl') setPnlView(modal.mode);
  }, [modal]);

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CUSTOMERS_DATASET.filter((c) => {
      if (customerStatusTab === 'ACTIVE' && c.status !== 'ACTIVE') return false;
      if (customerStatusTab === 'INACTIVE' && c.status !== 'INACTIVE') return false;
      if (customerStatusTab === 'NEW' && !c.isNew) return false;
      if (customerStatusTab === 'BALANCE' && c.balance <= 0 && c.ptBalance <= 0) return false;
      if (customerStatusTab === 'PT' && c.trainer === 'N/A') return false;
      if (customerStatusTab === 'EXPIRING' && !c.isExpiring) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.mobile.includes(q) ||
        c.trainer.toLowerCase().includes(q)
      );
    });
  }, [customerStatusTab, search]);

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    const pkgFilter = modal?.type === 'invoice' ? modal.packageFilter : undefined;
    return INVOICES_DATASET.filter((inv) => {
      if (invoiceMode !== 'ALL' && inv.renewal !== invoiceMode) return false;
      if (pkgFilter && !inv.pkg.toLowerCase().includes(pkgFilter.toLowerCase())) return false;
      if (!q) return true;
      return (
        inv.customerName.toLowerCase().includes(q) ||
        inv.customerCode.toLowerCase().includes(q) ||
        inv.docNo.toLowerCase().includes(q) ||
        inv.invoiceNo.includes(q) ||
        inv.pkg.toLowerCase().includes(q)
      );
    });
  }, [invoiceMode, search, modal]);

  const filteredPnl = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PNL_DATASET.filter((row) => {
      if (!q) return true;
      return (
        row.description.toLowerCase().includes(q) ||
        row.docNo.toLowerCase().includes(q) ||
        row.account.toLowerCase().includes(q)
      );
    });
  }, [search]);

  if (!modal) return null;

  const pnlCreditSum = filteredPnl.reduce((acc, r) => acc + r.credit, 0);
  const pnlDebitSum = filteredPnl.reduce((acc, r) => acc + r.debit, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B33]/55 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[1320px] max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Top Modal Bar */}
        <div className="px-5 py-3.5 bg-[#041B33] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-base font-semibold">
              {modal.type === 'customers' && 'Customers'}
              {modal.type === 'invoice' && 'Invoice Report'}
              {modal.type === 'pnl' && 'Profit & Loss Report'}
              {modal.type === 'trainer' && `Trainer Details — ${modal.trainerName}`}
              {modal.type === 'attendance' && `Attendance Log — ${modal.day} (${modal.slot})`}
            </h2>
            <span className="text-xs text-[#7FE3F0] font-medium">· {branchName}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail report"
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* CUSTOMERS MODAL (Screenshot 1) */}
        {modal.type === 'customers' && (
          <>
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0A1626] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search code#, name, mobile, trainer..."
                    className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] pl-8 pr-3 text-xs text-[#041B33] dark:text-white focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-[#112236] p-1 text-[11px]">
                  {[
                    { id: 'ALL' as const, label: 'All' },
                    { id: 'ACTIVE' as const, label: 'Active (876)' },
                    { id: 'NEW' as const, label: 'New (27)' },
                    { id: 'INACTIVE' as const, label: 'Inactive (3,483)' },
                    { id: 'BALANCE' as const, label: 'Balance Due' },
                    { id: 'PT' as const, label: 'Personal Training' },
                    { id: 'EXPIRING' as const, label: 'Expiring' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCustomerStatusTab(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors whitespace-nowrap ${
                        customerStatusTab === tab.id
                          ? 'bg-white dark:bg-[#0D9488] text-[#041B33] dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#041B33] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onExportToast('Customers list exported to CSV.')}
                  className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] text-xs font-semibold text-[#041B33] dark:text-white inline-flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Actions</span>
                </button>
                <button
                  type="button"
                  onClick={onCreateCustomer}
                  className="h-9 px-3.5 rounded-lg bg-[#041B33] dark:bg-[#0D9488] text-xs font-semibold text-white inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left text-[11px] whitespace-nowrap">
                <thead className="sticky top-0 bg-slate-50 dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 z-10">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Registration</th>
                    <th className="py-2.5 px-3 font-semibold">Finger ID</th>
                    <th className="py-2.5 px-3 font-semibold">Photo</th>
                    <th className="py-2.5 px-3 font-semibold">Code#</th>
                    <th className="py-2.5 px-3 font-semibold">Name</th>
                    <th className="py-2.5 px-3 font-semibold">Mobile</th>
                    <th className="py-2.5 px-3 font-semibold">Gender</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Package Amount</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Paid Amount</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Balance</th>
                    <th className="py-2.5 px-3 font-semibold">PT Join</th>
                    <th className="py-2.5 px-3 font-semibold">Trainer</th>
                    <th className="py-2.5 px-3 font-semibold">PT Expiry</th>
                    <th className="py-2.5 px-3 font-semibold">PT Inv No</th>
                    <th className="py-2.5 px-3 font-semibold text-right">PT Amount</th>
                    <th className="py-2.5 px-3 font-semibold text-right">PT Balance</th>
                    <th className="py-2.5 px-3 font-semibold">Expiry Date</th>
                    <th className="py-2.5 px-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {filteredCustomers.map((c) => (
                    <tr key={c.code} className="hover:bg-slate-50 dark:hover:bg-[#112236]">
                      <td className="py-2.5 px-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">{c.registration}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-500">{c.fingerId}</td>
                      <td className="py-2.5 px-3">
                        <div className="h-7 w-7 rounded-full bg-[#041B33] dark:bg-[#0D9488] text-white font-display text-[10px] font-bold flex items-center justify-center">
                          {c.name.slice(0, 2)}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono font-semibold text-[#0D9488] dark:text-[#2DD4BF]">{c.code}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#041B33] dark:text-white">{c.name}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">{c.mobile}</td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{c.gender}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{c.packageAmount.toFixed(2)}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{c.paidAmount.toFixed(2)}</td>
                      <td className={`py-2.5 px-3 font-mono text-right tabular-nums font-semibold ${c.balance > 0 ? 'text-amber-600 dark:text-amber-400' : ''}`}>
                        {c.balance}
                      </td>
                      <td className="py-2.5 px-3 font-mono tabular-nums text-slate-500">{c.ptJoin}</td>
                      <td className="py-2.5 px-3 font-medium text-[#041B33] dark:text-slate-200">{c.trainer}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums text-slate-500">{c.ptExpiry}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-500">{c.ptInvoiceNo}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{c.ptAmount.toFixed(2)}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{c.ptBalance.toFixed(2)}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">{c.expiryDate}</td>
                      <td className="py-2.5 px-3 font-semibold">
                        <span className={c.status === 'ACTIVE' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* INVOICE REPORT MODAL (Screenshot 2: New Sales / Renewals / Total Collection) */}
        {modal.type === 'invoice' && (
          <>
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0A1626] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3">
                  {[
                    { id: 'ALL' as const, label: 'All' },
                    { id: 'NEW' as const, label: 'New Registration' },
                    { id: 'RENEWAL' as const, label: 'Renewal' },
                  ].map((opt) => (
                    <label key={opt.id} className="inline-flex items-center gap-1.5 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="invoice-mode"
                        checked={invoiceMode === opt.id}
                        onChange={() => setInvoiceMode(opt.id)}
                        className="accent-[#0D9488]"
                      />
                      <span className="text-[#041B33] dark:text-slate-200">{opt.label}</span>
                    </label>
                  ))}
                </div>

                <div className="relative w-60">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search invoice, customer, doc#..."
                    className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] pl-8 pr-3 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] px-2.5 font-mono text-[11px]"
                />
                <span className="text-slate-400">to</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] px-2.5 font-mono text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => onExportToast('Invoice report exported.')}
                  className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left text-[11px] whitespace-nowrap">
                <thead className="sticky top-0 bg-slate-50 dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 z-10">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Date</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Period</th>
                    <th className="py-2.5 px-3 font-semibold">Customer</th>
                    <th className="py-2.5 px-3 font-semibold">Doc#</th>
                    <th className="py-2.5 px-3 font-semibold">Invoice No</th>
                    <th className="py-2.5 px-3 font-semibold">Transaction</th>
                    <th className="py-2.5 px-3 font-semibold">Type</th>
                    <th className="py-2.5 px-3 font-semibold">Package</th>
                    <th className="py-2.5 px-3 font-semibold">Start Date</th>
                    <th className="py-2.5 px-3 font-semibold">Expiry Date</th>
                    <th className="py-2.5 px-3 font-semibold">Duration</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Package Amt</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Discount</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Paid Amt</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {filteredInvoices.map((inv) => (
                    <tr key={inv.docNo} className="hover:bg-slate-50 dark:hover:bg-[#112236]">
                      <td className="py-2.5 px-3 font-mono tabular-nums">{inv.date}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{inv.period}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#041B33] dark:text-white">
                        {inv.customerCode}-{inv.customerName}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#0D9488] dark:text-[#2DD4BF]">{inv.docNo}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">{inv.invoiceNo}</td>
                      <td className="py-2.5 px-3">{inv.transaction}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#041B33] dark:text-slate-200">{inv.renewal}</td>
                      <td className="py-2.5 px-3">{inv.pkg}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">{inv.startDate}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">{inv.expiryDate}</td>
                      <td className="py-2.5 px-3">{inv.duration}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{inv.packageAmount.toFixed(2)}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums">{inv.discount}</td>
                      <td className="py-2.5 px-3 font-mono text-right tabular-nums font-semibold">{inv.paidAmount.toFixed(2)}</td>
                      <td className={`py-2.5 px-3 font-mono text-right tabular-nums ${inv.balance > 0 ? 'text-amber-600 font-semibold' : ''}`}>
                        {inv.balance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* PROFIT & LOSS REPORT MODAL (Screenshot 3) */}
        {modal.type === 'pnl' && (
          <>
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0A1626] flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] px-2.5 font-mono text-[11px]"
                  />
                  <span className="text-slate-400">to</span>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] px-2.5 font-mono text-[11px]"
                  />
                </div>

                <div className="font-display text-base font-bold text-[#041B33] dark:text-white tabular-nums">
                  Net Profit : {currency} {profitTotal.toLocaleString()}.00
                </div>

                <div className="flex items-center gap-3">
                  {(['SUMMARY', 'DETAILED'] as const).map((m) => (
                    <label key={m} className="inline-flex items-center gap-1.5 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="pnl-mode"
                        checked={pnlView === m}
                        onChange={() => setPnlView(m)}
                        className="accent-[#0D9488]"
                      />
                      <span className="capitalize">{m.toLowerCase()}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative w-56">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search doc#, description..."
                    className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] pl-8 pr-3 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onExportToast('Profit & Loss statement exported.')}
                  className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#112236] font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              {pnlView === 'SUMMARY' ? (
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="py-3 px-5 font-semibold">Account Group</th>
                      <th className="py-3 px-5 font-semibold">Ledger</th>
                      <th className="py-3 px-5 font-semibold text-right">Debit ({currency})</th>
                      <th className="py-3 px-5 font-semibold text-right">Credit ({currency})</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr>
                      <td className="py-3 px-5 font-mono text-[#0D9488]">4-REVENUE</td>
                      <td className="py-3 px-5 font-medium">FITNESS INCOME-411000001</td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums">0.00</td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums font-semibold">
                        {(profitTotal + expensesTotal).toLocaleString()}.00
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-mono text-amber-600">5-EXPENSE</td>
                      <td className="py-3 px-5 font-medium">BRANCH OPERATING EXPENSES</td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums">
                        {expensesTotal.toLocaleString()}.00
                      </td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums">0.00</td>
                    </tr>
                    <tr className="bg-slate-50 dark:bg-[#102034] font-semibold">
                      <td colSpan={2} className="py-3 px-5">Net Profit</td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums">{expensesTotal.toLocaleString()}.00</td>
                      <td className="py-3 px-5 font-mono text-right tabular-nums text-[#0D9488] dark:text-[#2DD4BF]">
                        {profitTotal.toLocaleString()}.00
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left text-[11px] whitespace-nowrap">
                  <thead className="sticky top-0 bg-slate-50 dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 z-10">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Type</th>
                      <th className="py-2.5 px-4 font-semibold">Class</th>
                      <th className="py-2.5 px-4 font-semibold">Ledger</th>
                      <th className="py-2.5 px-4 font-semibold">Account</th>
                      <th className="py-2.5 px-4 font-semibold">Doc#</th>
                      <th className="py-2.5 px-4 font-semibold">Date</th>
                      <th className="py-2.5 px-4 font-semibold">Description</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Debit</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                    {filteredPnl.map((row) => (
                      <tr key={row.docNo} className="hover:bg-slate-50 dark:hover:bg-[#112236]">
                        <td className="py-2 px-4 font-mono text-slate-600 dark:text-slate-300">{row.type}</td>
                        <td className="py-2 px-4">{row.cls}</td>
                        <td className="py-2 px-4">{row.ledger}</td>
                        <td className="py-2 px-4 font-mono text-slate-600 dark:text-slate-300">{row.account}</td>
                        <td className="py-2 px-4 font-mono text-[#0D9488] dark:text-[#2DD4BF]">{row.docNo}</td>
                        <td className="py-2 px-4 font-mono tabular-nums">{row.date}</td>
                        <td className="py-2 px-4 font-medium text-[#041B33] dark:text-white">{row.description}</td>
                        <td className="py-2 px-4 font-mono text-right tabular-nums">{row.debit.toFixed(2)}</td>
                        <td className="py-2 px-4 font-mono text-right tabular-nums font-semibold">{row.credit.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 dark:bg-[#102034] border-t border-slate-200 dark:border-slate-700 font-semibold">
                    <tr>
                      <td colSpan={7} className="py-2.5 px-4 text-right text-slate-600 dark:text-slate-300">
                        Total ({filteredPnl.length} entries)
                      </td>
                      <td className="py-2.5 px-4 font-mono text-right tabular-nums">{pnlDebitSum.toFixed(2)}</td>
                      <td className="py-2.5 px-4 font-mono text-right tabular-nums text-[#0D9488] dark:text-[#2DD4BF]">
                        {pnlCreditSum.toLocaleString()}.00
                      </td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>
          </>
        )}

        {/* TRAINER DETAIL MODAL */}
        {modal.type === 'trainer' && (
          <div className="p-6 overflow-y-auto space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={trainerAvatarMap[modal.trainerName]}
                alt={modal.trainerName}
                referrerPolicy="no-referrer"
                className="h-20 w-20 rounded-2xl object-cover object-top border border-slate-200 dark:border-slate-700"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-[#041B33] dark:text-white">
                  {modal.trainerName}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Personal Training Roster & Active Clients
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#102034] border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Code#</th>
                    <th className="py-2.5 px-4 font-semibold">Client Name</th>
                    <th className="py-2.5 px-4 font-semibold">PT Invoice</th>
                    <th className="py-2.5 px-4 font-semibold">PT Expiry</th>
                    <th className="py-2.5 px-4 font-semibold text-right">PT Amount ({currency})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {CUSTOMERS_DATASET.filter(
                    (c) => c.trainer.toLowerCase() === modal.trainerName.toLowerCase()
                  ).map((c) => (
                    <tr key={c.code}>
                      <td className="py-2.5 px-4 font-mono text-[#0D9488]">{c.code}</td>
                      <td className="py-2.5 px-4 font-semibold">{c.name}</td>
                      <td className="py-2.5 px-4 font-mono">{c.ptInvoiceNo}</td>
                      <td className="py-2.5 px-4 font-mono">{c.ptExpiry}</td>
                      <td className="py-2.5 px-4 font-mono text-right tabular-nums">{c.ptAmount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ATTENDANCE LOG MODAL */}
        {modal.type === 'attendance' && (
          <div className="p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-300">
                Recorded gate check-ins during {modal.day} ({modal.slot})
              </span>
              <span className="font-mono font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                {modal.count} Check-ins
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
              {CUSTOMERS_DATASET.slice(0, 5).map((c, idx) => (
                <div key={c.code} className="px-4 py-2.5 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[#0D9488] mr-2">{c.code}</span>
                    <span className="font-semibold text-[#041B33] dark:text-white">{c.name}</span>
                  </div>
                  <span className="font-mono text-slate-500 tabular-nums">
                    Biometric Gate #{(idx % 2) + 1} · Verified
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
