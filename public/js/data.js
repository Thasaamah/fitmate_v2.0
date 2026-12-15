(function (global) {
  const THEME_STORAGE_KEY = 'nexilo-fitmate-theme';
  const SESSION_STORAGE_KEY = 'nexilo-fitmate-session';
  const PROFILE_STORAGE_KEY = 'nexilo-fitmate-profile';
  const MASTERS_STORAGE_KEY = 'nexilo-fitmate-masters-v1';
  const CUSTOMERS_STORAGE_KEY = 'nexilo-fitmate-customers-v1';
  const INVOICES_STORAGE_KEY = 'nexilo-fitmate-invoices-v1';
  const PETTY_CASH_STORAGE_KEY = 'nexilo-fitmate-petty-cash-v1';
  const BANK_TX_STORAGE_KEY = 'nexilo-fitmate-bank-tx-v1';
  const INVOICE_RETURNS_STORAGE_KEY = 'nexilo-fitmate-invoice-returns-v1';
  const JOURNALS_STORAGE_KEY = 'nexilo-fitmate-journals-v1';
  const STAFF_STORAGE_KEY = 'nexilo-fitmate-staff-v1';
  const STAFF_ATTENDANCE_STORAGE_KEY = 'nexilo-fitmate-staff-attendance-v1';
  const ENQUIRIES_STORAGE_KEY = 'nexilo-fitmate-enquiries-v1';
  const CAMPAIGNS_STORAGE_KEY = 'nexilo-fitmate-campaigns-v1';
  const TENANT_CONFIGS_STORAGE_KEY = 'nexilo-fitmate-tenants-v1';
  const SYSTEM_CONFIG_STORAGE_KEY = 'nexilo-fitmate-system-cfg-v1';

  const DEFAULT_SYSTEM_CONFIG = {
    defaultCurrency: 'QAR',
    autoRenewalAlert: true,
    compactTables: false,
    fiscalYear: 'JAN–DEC 2026',
    dateFormat: 'DD-MMM-YYYY',
    vatRate: 0,
    sessionTimeoutMins: 60,
    leadSlaHours: 24,
    autoPrintReceipt: false,
    biometricAutoSync: true,
    enforceTenantTemplates: true,
  };

  const DEFAULT_USER_AVATAR = '/assets/images/user_admin_avatar_1797172114247.jpg';

  const USER_AVATAR_PRESETS = [
    { label: 'Executive', src: '/assets/images/user_admin_avatar_1797172114247.jpg' },
    { label: 'Manager 1', src: '/assets/images/trainer_thasbil_1797170489823.jpg' },
    { label: 'Manager 2', src: '/assets/images/trainer_salman_1797170491798.jpg' },
    { label: 'Manager 3', src: '/assets/images/trainer_savad_1797170491377.jpg' },
    { label: 'Manager 4', src: '/assets/images/trainer_tony_1797170491147.jpg' },
  ];

  const FITMATE_BRANCHES = [
    { id: 'wukair', company: 'Eagle Fitness', branch: 'Wukair', location: 'Al Wukair Branch', currency: 'QAR' },
    { id: 'main', company: 'Eagle Fitness', branch: 'Doha Central', location: 'Flagship Club', currency: 'QAR' },
    { id: 'wakrah', company: 'Eagle Fitness', branch: 'Al Wakrah', location: 'Corniche Wellness Center', currency: 'QAR' },
  ];

  const DEFAULT_TENANT_CONFIGS = [
    {
      id: 'tenant-eagle-fitness',
      tenantCode: 'TEN-001',
      companyName: 'Eagle Fitness',
      active: true,
      branchesCount: 3,
      whatsapp: {
        enabled: true,
        businessNumber: '+974 5512 8840',
        displayName: 'Eagle Fitness Concierge',
        provider: 'WhatsApp Cloud API',
        businessAccountId: 'WABA-974-44696827',
        autoGreeting: true,
      },
      email: {
        enabled: true,
        provider: 'Application SMTP',
        fromName: 'Eagle Fitness Notifications',
        fromAddress: 'noreply@eaglefitness.com',
        replyTo: 'support@eaglefitness.com',
        smtpHost: 'smtp.eaglefitness.com',
        smtpPort: 587,
        smtpUser: 'mailer@eaglefitness.com',
        smtpSecret: '••••••••••••',
        encryption: 'STARTTLS',
        sendReceipts: true,
        sendExpiryAlerts: true,
      },
    },
    {
      id: 'tenant-iron-athletics',
      tenantCode: 'TEN-002',
      companyName: 'Iron Athletics Qatar',
      active: true,
      branchesCount: 2,
      whatsapp: {
        enabled: true,
        businessNumber: '+974 6620 4411',
        displayName: 'Iron Athletics Desk',
        provider: 'Meta BSP Relay',
        businessAccountId: 'WABA-974-66204411',
        autoGreeting: true,
      },
      email: {
        enabled: true,
        provider: 'SendGrid Relay',
        fromName: 'Iron Athletics Club',
        fromAddress: 'hello@ironathletics.qa',
        replyTo: 'concierge@ironathletics.qa',
        smtpHost: 'smtp.sendgrid.net',
        smtpPort: 587,
        smtpUser: 'apikey',
        smtpSecret: '••••••••••••',
        encryption: 'STARTTLS',
        sendReceipts: true,
        sendExpiryAlerts: true,
      },
    },
  ];

  const TRAINER_PROFILES = {
    Thasbil: {
      name: 'Thasbil',
      shift: '11 AM – 11 PM',
      specialty: 'Strength & Hypertrophy',
      avatar: '/assets/images/trainer_thasbil_1797170489823.jpg',
    },
    Salman: {
      name: 'Salman',
      shift: '06 AM – 06 PM',
      specialty: 'Functional Conditioning',
      avatar: '/assets/images/trainer_salman_1797170491798.jpg',
    },
    Savad: {
      name: 'Savad',
      shift: '12 AM – 12 PM',
      specialty: 'Athletic Transformation',
      avatar: '/assets/images/trainer_savad_1797170491377.jpg',
    },
    Tony: {
      name: 'Tony',
      shift: '02 PM – 11 PM',
      specialty: 'Mobility & Core',
      avatar: '/assets/images/trainer_tony_1797170491147.jpg',
    },
    Bilal: {
      name: 'Bilal',
      shift: '08 AM – 08 PM',
      specialty: 'HIIT & Weight Loss',
      avatar: '/assets/images/trainer_bilal_1797170492691.jpg',
    },
    Rachid: {
      name: 'Rachid',
      shift: '10 AM – 10 PM',
      specialty: 'Powerlifting & Rehab',
      avatar: '/assets/images/trainer_rachid_1797170492669.jpg',
    },
  };

  function buildTrainers(rows) {
    return rows.map((r) => Object.assign({}, TRAINER_PROFILES[r.name], r));
  }

  const BRANCH_SNAPSHOTS = {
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

  const CUSTOMERS_DATASET = [
    { id: 'cust-1', registration: '13-DEC-2026', fingerId: 'F-9467', code: 'EG-09467', name: 'ABED AZEZ', mobile: '70590005', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '13-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29584102341', dob: '1995-03-18', email: 'abed.azez@mail.qa', country: 'Qatar', landmark: 'Al Wukair Plaza', zone: '91', streetNo: '42', streetName: 'Al Mashaf Rd', flatNo: '12', buildingNo: '18', buildingName: 'Wukair Residences', floorNo: '2', age: 31, height: '176', weight: '74', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_thasbil_1797170489823.jpg' },
    { id: 'cust-2', registration: '12-DEC-2026', fingerId: 'F-9466', code: 'EG-09466', name: 'FAYZAN', mobile: '51023322', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29612049811', dob: '1996-07-09', email: 'fayzan@mail.qa', country: 'India', landmark: 'Ezdan Oasis', zone: '91', streetNo: '14', streetName: 'Oasis St', flatNo: '4', buildingNo: '7', buildingName: 'Oasis Block C', floorNo: '1', age: 30, height: '174', weight: '71', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_salman_1797170491798.jpg' },
    { id: 'cust-3', registration: '12-DEC-2026', fingerId: 'F-9465', code: 'EG-09465', name: 'ZAYAN', mobile: '77002428', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29805118204', dob: '1998-01-22', email: 'zayan@mail.qa', country: 'Pakistan', landmark: 'Wakrah Souq', zone: '90', streetNo: '21', streetName: 'Corniche Rd', flatNo: '8', buildingNo: '3', buildingName: 'Pearl Suites', floorNo: '3', age: 28, height: '178', weight: '76', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_savad_1797170491377.jpg' },
    { id: 'cust-4', registration: '10-DEC-2026', fingerId: 'F-9464', code: 'EG-09464', name: 'IHSAN ULLAH', mobile: '66549539', gender: 'Male', packageAmount: 500, paidAmount: 500, balance: 0, ptJoin: '12-DEC-2026', trainer: 'THASBIL', ptExpiry: '12-JAN-2027', ptInvoiceNo: '11421', ptAmount: 600, ptBalance: 0, expiryDate: '12-JUN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29311084512', dob: '1993-11-12', email: 'ihsan.ullah@mail.qa', country: 'Pakistan', landmark: 'Al Wukair Park', zone: '91', streetNo: '5', streetName: 'Al Wakrah Main', flatNo: '2B', buildingNo: '11', buildingName: 'Al Noor Tower', floorNo: '2', age: 33, height: '180', weight: '82', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_tony_1797170491147.jpg' },
    { id: 'cust-5', registration: '10-DEC-2026', fingerId: 'F-9463', code: 'EG-09463', name: 'MITHIN', mobile: '55022418', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '10-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29408127319', dob: '1994-08-25', email: 'mithin@mail.qa', country: 'India', landmark: 'Barwa Village', zone: '91', streetNo: '9', streetName: 'Barwa Rd', flatNo: '14', buildingNo: '22', buildingName: 'Barwa Bldg 22', floorNo: '1', age: 32, height: '175', weight: '72', emailNotify: true, whatsappNotify: false, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_bilal_1797170492691.jpg' },
    { id: 'cust-6', registration: '09-DEC-2026', fingerId: 'F-9462', code: 'EG-09462', name: 'IMRAN SHERIF', mobile: '30376689', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '09-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29109044123', dob: '1991-09-04', email: 'imran.sherif@mail.qa', country: 'India', landmark: 'Ezdan 18', zone: '91', streetNo: '31', streetName: 'Al Wukair South', flatNo: '6', buildingNo: '4', buildingName: 'Ezdan Villa 4', floorNo: 'G', age: 35, height: '177', weight: '79', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_rachid_1797170492669.jpg' },
    { id: 'cust-7', registration: '07-DEC-2026', fingerId: 'F-9460', code: 'EG-09460', name: 'BIJOY JOHN', mobile: '70200480', gender: 'Male', packageAmount: 600, paidAmount: 300, balance: 300, ptJoin: '08-DEC-2026', trainer: 'TONY', ptExpiry: '08-JAN-2027', ptInvoiceNo: '11409', ptAmount: 600, ptBalance: 0, expiryDate: '08-JUN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29004198233', dob: '1990-04-19', email: 'bijoy.john@mail.qa', country: 'India', landmark: 'Al Wakrah Mall', zone: '90', streetNo: '18', streetName: 'Al Janoub Blvd', flatNo: '19', buildingNo: '12', buildingName: 'Janoub Court', floorNo: '4', age: 36, height: '173', weight: '75', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-8', registration: '07-DEC-2026', fingerId: 'F-9459', code: 'EG-09459', name: 'MOHAMMED ABDULLA', mobile: '30920009', gender: 'Male', packageAmount: 250, paidAmount: 250, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '07-JAN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29706152209', dob: '1997-06-15', email: 'm.abdulla@mail.qa', country: 'Qatar', landmark: 'Wukair Health Center', zone: '91', streetNo: '62', streetName: 'Al Wukair West', flatNo: '3', buildingNo: '2', buildingName: 'Al Sadd Apt', floorNo: '1', age: 29, height: '179', weight: '78', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-9', registration: '06-DEC-2026', fingerId: 'F-9458', code: 'EG-09458', name: 'GANAPATHI', mobile: '77328573', gender: 'Male', packageAmount: 650, paidAmount: 650, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SAVAD', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11405', ptAmount: 750, ptBalance: 0, expiryDate: '06-JUN-2027', status: 'ACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '28911220394', dob: '1989-11-22', email: 'ganapathi@mail.qa', country: 'India', landmark: 'Madinatna', zone: '91', streetNo: '11', streetName: 'Madinatna Ave', flatNo: '302', buildingNo: '19', buildingName: 'Cluster 19', floorNo: '3', age: 37, height: '171', weight: '69', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-10', registration: '06-DEC-2026', fingerId: 'F-9457', code: 'EG-09457', name: 'JEGATHEESH KUMAR', mobile: '30914166', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SALMAN', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11401', ptAmount: 700, ptBalance: 0, expiryDate: '06-APR-2027', status: 'ACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29203091844', dob: '1992-03-09', email: 'jegatheesh@mail.qa', country: 'India', landmark: 'Al Mashaf', zone: '91', streetNo: '27', streetName: 'Mashaf North', flatNo: '101', buildingNo: '9', buildingName: 'Mashaf Residency', floorNo: '1', age: 34, height: '175', weight: '74', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-11', registration: '04-DEC-2026', fingerId: 'F-9442', code: 'EG-09442', name: 'KHALID AL-SULAITI', mobile: '55194022', gender: 'Male', packageAmount: 950, paidAmount: 0, balance: 950, ptJoin: '04-DEC-2026', trainer: 'BILAL', ptExpiry: '04-JAN-2027', ptInvoiceNo: '11389', ptAmount: 600, ptBalance: 250, expiryDate: '10-DEC-2026', status: 'ACTIVE', isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29402148872', dob: '1994-02-14', email: 'khalid.sulaiti@mail.qa', country: 'Qatar', landmark: 'Wukair Sports Club', zone: '91', streetNo: '8', streetName: 'Al Thumama Ext', flatNo: 'Villa 8', buildingNo: '8', buildingName: 'Sulaiti Villas', floorNo: 'G', age: 32, height: '182', weight: '84', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-12', registration: '02-DEC-2026', fingerId: 'F-9431', code: 'EG-09431', name: 'TARIQ AL-MANSOOR', mobile: '66018411', gender: 'Male', packageAmount: 1850, paidAmount: 1550, balance: 300, ptJoin: '02-DEC-2026', trainer: 'RACHID', ptExpiry: '02-JAN-2027', ptInvoiceNo: '11372', ptAmount: 850, ptBalance: 0, expiryDate: '25-DEC-2026', status: 'ACTIVE', isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '28807190021', dob: '1988-07-19', email: 'tariq.mansoor@mail.qa', country: 'Qatar', landmark: 'Al Wakrah Hospital', zone: '90', streetNo: '3', streetName: 'Hospital Blvd', flatNo: '204', buildingNo: '14', buildingName: 'Al Mansoor Plaza', floorNo: '2', age: 38, height: '181', weight: '86', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-13', registration: '15-SEP-2026', fingerId: 'F-8910', code: 'EG-08910', name: 'YOUSEF AL-DOSARI', mobile: '55901122', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '02-NOV-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29501083391', dob: '1995-01-08', email: 'yousef.dosari@mail.qa', country: 'Qatar', landmark: 'Ezdan 24', zone: '91', streetNo: '44', streetName: 'Ezdan Loop', flatNo: '7', buildingNo: '24', buildingName: 'Ezdan 24', floorNo: '1', age: 31, height: '176', weight: '77', emailNotify: false, whatsappNotify: true, biometricBlocked: true, frozenDays: 0, avatar: '' },
    { id: 'cust-14', registration: '04-AUG-2026', fingerId: 'F-8744', code: 'EG-08744', name: 'HAMAD AL-NAIMI', mobile: '33489012', gender: 'Male', packageAmount: 650, paidAmount: 400, balance: 250, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '04-OCT-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29305227190', dob: '1993-05-22', email: 'hamad.naimi@mail.qa', country: 'Qatar', landmark: 'Al Wakrah Metro', zone: '90', streetNo: '19', streetName: 'Metro Link Rd', flatNo: '501', buildingNo: '6', buildingName: 'Metro Tower', floorNo: '5', age: 33, height: '178', weight: '80', emailNotify: true, whatsappNotify: false, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-15', registration: '11-JUL-2026', fingerId: 'F-8612', code: 'EG-08612', name: 'OMAR HASSAN', mobile: '77412209', gender: 'Male', packageAmount: 1400, paidAmount: 400, balance: 1000, ptJoin: '11-JUL-2026', trainer: 'THASBIL', ptExpiry: '11-AUG-2026', ptInvoiceNo: '10841', ptAmount: 600, ptBalance: 0, expiryDate: '11-OCT-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29112031984', dob: '1991-12-03', email: 'omar.hassan@mail.qa', country: 'Egypt', landmark: 'Doha Central', zone: '91', streetNo: '50', streetName: 'Al Khaleej St', flatNo: '9', buildingNo: '15', buildingName: 'Khaleej Court', floorNo: '3', age: 35, height: '183', weight: '88', emailNotify: true, whatsappNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
  ];

  const INVOICES_DATASET = [
    { id: 'inv-1', date: '13-DEC-2026', period: 62, customerCode: 'EG-09467', customerName: 'ABED AZEZ', docNo: 'BT-0010-26-003682', invoiceNo: '11525', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '13-DEC-2026', expiryDate: '13-FEB-2027', duration: '2 MONTH', unit: 'MONTH', qty: 2, packageAmount: 350, discount: 0, paidAmount: 350, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-2', date: '12-DEC-2026', period: 15, customerCode: 'EG-09465', customerName: 'ZAYAN', docNo: 'BT-0010-26-003678', invoiceNo: '11519', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '2 WEEKS PACKAGE 150', startDate: '13-DEC-2026', expiryDate: '27-DEC-2026', duration: '14 DAYS', unit: 'DAYS', qty: 14, packageAmount: 150, discount: 0, paidAmount: 150, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-3', date: '12-DEC-2026', period: 15, customerCode: 'EG-09466', customerName: 'FAYZAN', docNo: 'BT-0010-26-003679', invoiceNo: '11520', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '2 WEEKS PACKAGE 150', startDate: '13-DEC-2026', expiryDate: '27-DEC-2026', duration: '14 DAYS', unit: 'DAYS', qty: 14, packageAmount: 150, discount: 0, paidAmount: 150, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-4', date: '10-DEC-2026', period: 184, customerCode: 'EG-09464', customerName: 'IHSAN ULLAH', docNo: 'CA-0010-26-000944', invoiceNo: '11511', transaction: 'CASH', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: 'THASBIL', baseDocument: '', description: '', pkg: '6 MONTH RAMADAN OFFER -500', startDate: '12-DEC-2026', expiryDate: '12-JUN-2027', duration: '6 MONTH', unit: 'MONTH', qty: 6, packageAmount: 500, discount: 0, paidAmount: 500, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-5', date: '10-DEC-2026', period: 62, customerCode: 'EG-09463', customerName: 'MITHIN', docNo: 'BT-0010-26-003667', invoiceNo: '11510', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '10-DEC-2026', expiryDate: '10-FEB-2027', duration: '2 MONTH', unit: 'MONTH', qty: 2, packageAmount: 350, discount: 0, paidAmount: 350, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-6', date: '09-DEC-2026', period: 62, customerCode: 'EG-09462', customerName: 'IMRAN SHERIF', docNo: 'BT-0010-26-003664', invoiceNo: '11505', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '2 MONTH SPECIAL OFFER-350', startDate: '09-DEC-2026', expiryDate: '09-FEB-2027', duration: '2 MONTH', unit: 'MONTH', qty: 2, packageAmount: 350, discount: 0, paidAmount: 350, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-7', date: '08-DEC-2026', period: 1, customerCode: 'EG-00039', customerName: 'PER DAY', docNo: 'CA-0010-26-000941', invoiceNo: '11491', transaction: 'BANK TRANSFER', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: 'PER DAY 30', startDate: '08-DEC-2026', expiryDate: '09-DEC-2026', duration: '1 DAYS', unit: 'DAYS', qty: 1, packageAmount: 30, discount: 0, paidAmount: 30, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-8', date: '07-DEC-2026', period: 31, customerCode: 'EG-09459', customerName: 'MOHAMMED ABDULLA', docNo: 'BT-0010-26-003632', invoiceNo: '11483', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '1 MONTH SPECIAL OFFER-250', startDate: '07-DEC-2026', expiryDate: '07-JAN-2027', duration: '1 MONTH', unit: 'MONTH', qty: 1, packageAmount: 250, discount: 0, paidAmount: 250, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-9', date: '07-DEC-2026', period: 183, customerCode: 'EG-09460', customerName: 'BIJOY JOHN', docNo: 'BT-0010-26-003636', invoiceNo: '11487', transaction: 'BANK', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: 'TONY', baseDocument: '', description: 'Installment plan', pkg: '6 MONTH SPECIAL OFFER-600', startDate: '08-DEC-2026', expiryDate: '08-JUN-2027', duration: '6 MONTH', unit: 'MONTH', qty: 6, packageAmount: 600, discount: 0, paidAmount: 300, balance: 300, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-10', date: '06-DEC-2026', period: 182, customerCode: 'EG-09458', customerName: 'GANAPATHI', docNo: 'CA-0010-26-000939', invoiceNo: '11480', transaction: 'CASH', renewal: 'NEW', branch: 'Wukair', department: 'GENERAL', trainer: 'SAVAD', baseDocument: '', description: '', pkg: '6 MONTH SPECIAL OFFER-650', startDate: '06-DEC-2026', expiryDate: '06-JUN-2027', duration: '6 MONTH', unit: 'MONTH', qty: 6, packageAmount: 650, discount: 0, paidAmount: 650, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-11', date: '11-DEC-2026', period: 90, customerCode: 'EG-09431', customerName: 'TARIQ AL-MANSOOR', docNo: 'BT-0010-26-003670', invoiceNo: '11514', transaction: 'BANK', renewal: 'RENEWAL', branch: 'Wukair', department: 'GENERAL', trainer: 'RACHID', baseDocument: 'BT-0010-26-002901', description: '', pkg: '3 MONTH RENEWAL-950', startDate: '11-DEC-2026', expiryDate: '11-MAR-2027', duration: '3 MONTH', unit: 'MONTH', qty: 3, packageAmount: 950, discount: 50, paidAmount: 900, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-12', date: '10-DEC-2026', period: 180, customerCode: 'EG-08190', customerName: 'NASSER HAMAD', docNo: 'BT-0010-26-003661', invoiceNo: '11502', transaction: 'BANK TRANSFER', renewal: 'RENEWAL', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '6 MONTH SPECIAL OFFER-1850', startDate: '10-DEC-2026', expiryDate: '10-JUN-2027', duration: '6 MONTH', unit: 'MONTH', qty: 6, packageAmount: 1850, discount: 0, paidAmount: 1850, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-13', date: '09-DEC-2026', period: 30, customerCode: 'EG-08520', customerName: 'FAISAL AL-KUWARI', docNo: 'CA-0010-26-000942', invoiceNo: '11498', transaction: 'CASH', renewal: 'RENEWAL', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '1 MONTH SPECIAL OFFER-250', startDate: '09-DEC-2026', expiryDate: '09-JAN-2027', duration: '1 MONTH', unit: 'MONTH', qty: 1, packageAmount: 250, discount: 0, paidAmount: 250, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
    { id: 'inv-14', date: '05-DEC-2026', period: 365, customerCode: 'EG-07914', customerName: 'SALIM AL-THANI', docNo: 'BT-0010-26-003611', invoiceNo: '11461', transaction: 'BANK', renewal: 'RENEWAL', branch: 'Wukair', department: 'GENERAL', trainer: '', baseDocument: '', description: '', pkg: '12 MONTH OPENING PACKAGE-2400', startDate: '05-DEC-2026', expiryDate: '05-DEC-2027', duration: '12 MONTH', unit: 'MONTH', qty: 12, packageAmount: 2400, discount: 100, paidAmount: 2300, balance: 0, freeMonth: 0, cashier: 'Club Administrator' },
  ];

  const PNL_DATASET = [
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

  const PETTY_CASH_ACCOUNTS = [
    'CASH IN HAND',
    'PETTY CASH - WUKAIR',
    'PETTY CASH - DOHA CENTRAL',
    'PETTY CASH - AL WAKRAH',
    'MAIN CASH DRAWER',
  ];

  const PETTY_EXPENSE_ACCOUNTS = [
    'GENERAL EXPENSES-511000012',
    'RENT EXPENSES-511000001',
    'SALARY & WAGES-511000004',
    'UTILITIES & WIFI-511000008',
    'CLEANING & HYGIENE-511000015',
    'MARKETING & ADS-511000019',
    'EQUIPMENT MAINTENANCE-511000022',
    'VISA & INSURANCE-511000025',
    'BANK CHARGES-511000028',
  ];

  const PETTY_DEPARTMENTS = ['GENERAL', 'FITNESS', 'MAINTENANCE', 'ADMINISTRATION', 'MARKETING'];

  function makePettyVoucher(id, docNo, docDate, description, amount, expenseAccount, opts) {
    const o = opts || {};
    const billNo = o.billNo || '';
    const dept = o.department || 'GENERAL';
    return {
      id: id,
      docNo: docNo,
      docDate: docDate,
      branch: o.branch || 'WUKAIR',
      currency: o.currency || 'QAR',
      currencyRate: o.currencyRate || 1,
      account: o.account || 'CASH IN HAND',
      department: dept,
      paidTo: o.paidTo || description,
      description: description,
      narration: o.narration || description,
      postedBy: o.postedBy || 'admin@eaglefitness.com',
      amount: Number(amount || 0),
      items: o.items || [
        {
          id: id + '-item-1',
          account: expenseAccount || 'GENERAL EXPENSES-511000012',
          description: description,
          department: dept,
          billNo: billNo,
          amount: Number(amount || 0),
        },
      ],
    };
  }

  const PETTY_CASH_DATASET = [
    makePettyVoucher('pc-1', 'PTC\\PC\\26\\0064', '01-JAN-2026', 'QATARI KAFALA', 2000, 'GENERAL EXPENSES-511000012', { billNo: 'QK-2026-01' }),
    makePettyVoucher('pc-2', 'PTC\\PC\\26\\0065', '02-JAN-2026', 'ADVERTISMENT', 2000, 'MARKETING & ADS-511000019', { department: 'MARKETING', billNo: 'AD-4410' }),
    makePettyVoucher('pc-3', 'PTC\\PC\\26\\0152', '02-JAN-2026', 'AIR FRESHNER', 1065, 'CLEANING & HYGIENE-511000015', { billNo: 'AF-109' }),
    makePettyVoucher('pc-4', 'PTC\\PC\\26\\0066', '04-JAN-2026', 'OREEDO WIFI & MOBILE', 408, 'UTILITIES & WIFI-511000008', { billNo: 'ORD-8821' }),
    makePettyVoucher('pc-5', 'PTC\\PC\\26\\0067', '05-JAN-2026', 'ROOM RENT', 2900, 'RENT EXPENSES-511000001', { department: 'ADMINISTRATION', billNo: 'RM-0126' }),
    makePettyVoucher('pc-6', 'PTC\\PC\\26\\0003', '05-JAN-2026', 'EXPERT SOLUTION', 2100, 'GENERAL EXPENSES-511000012', { department: 'ADMINISTRATION', billNo: 'EXP-303' }),
    makePettyVoucher('pc-7', 'PTC\\PC\\26\\0154', '07-JAN-2026', 'ECO FRESH TISSUE', 318, 'CLEANING & HYGIENE-511000015', { billNo: 'EF-552' }),
    makePettyVoucher('pc-8', 'PTC\\PC\\26\\0069', '10-JAN-2026', 'GYM RENT', 26000, 'RENT EXPENSES-511000001', { department: 'ADMINISTRATION', billNo: 'RENT-0126' }),
    makePettyVoucher('pc-9', 'PTC\\PC\\26\\0101', '10-JAN-2026', 'WPS', 100, 'BANK CHARGES-511000028', { department: 'ADMINISTRATION' }),
    makePettyVoucher('pc-10', 'PTC\\PC\\26\\0081', '15-JAN-2026', 'NEDA SALARY', 4666, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-11', 'PTC\\PC\\26\\0085', '15-JAN-2026', 'ASHISH CLEANING BAI SALRY', 1500, 'SALARY & WAGES-511000004', { department: 'MAINTENANCE' }),
    makePettyVoucher('pc-12', 'PTC\\PC\\26\\0086', '15-JAN-2026', 'SAVAD SALARY & PT', 8480, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-13', 'PTC\\PC\\26\\0100', '15-JAN-2026', 'AC SERVICE', 1000, 'EQUIPMENT MAINTENANCE-511000022', { department: 'MAINTENANCE', billNo: 'AC-901' }),
    makePettyVoucher('pc-14', 'PTC\\PC\\26\\0083', '15-JAN-2026', 'MURSHID SALARY', 2666, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-15', 'PTC\\PC\\26\\0088', '15-JAN-2026', 'THESBIL SALARY & PT', 8428, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-16', 'PTC\\PC\\26\\0087', '15-JAN-2026', 'VISHNU SALARY & PT', 4693, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-17', 'PTC\\PC\\26\\0082', '15-JAN-2026', 'SIDHIK SALARY', 3666, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-18', 'PTC\\PC\\26\\0089', '15-JAN-2026', 'SALMAN SALARY & PT', 6043, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-19', 'PTC\\PC\\26\\0084', '15-JAN-2026', 'VASUDEV CLEANING BAI SALARY', 1700, 'SALARY & WAGES-511000004', { department: 'MAINTENANCE' }),
    makePettyVoucher('pc-20', 'PTC\\PC\\26\\0151', '15-JAN-2026', 'MANAGER SALARY', 750, 'SALARY & WAGES-511000004', { department: 'ADMINISTRATION' }),
    makePettyVoucher('pc-21', 'PTC\\PC\\26\\0102', '19-JAN-2026', 'DOOR HANDLE CHANGE', 120, 'EQUIPMENT MAINTENANCE-511000022', { department: 'MAINTENANCE', billNo: 'DH-44' }),
    makePettyVoucher('pc-22', 'PTC\\PC\\26\\0156', '24-JAN-2026', 'TONY SALARY & PT', 595, 'SALARY & WAGES-511000004', { department: 'FITNESS' }),
    makePettyVoucher('pc-23', 'PTC\\PC\\26\\0153', '29-JAN-2026', 'VISHNU A1 VISA & INSURANCE', 110, 'VISA & INSURANCE-511000025', { department: 'ADMINISTRATION', billNo: 'VS-118' }),
    makePettyVoucher('pc-24', 'PTC\\PC\\26\\0140', '31-JAN-2026', 'ELECTRICITY & WATER', 1955, 'UTILITIES & WIFI-511000008', { billNo: 'KAH-0126' }),
    makePettyVoucher('pc-25', 'PTC\\PC\\26\\0155', '31-JAN-2026', 'PIK - UP RENT', 120, 'GENERAL EXPENSES-511000012'),
    makePettyVoucher('pc-26', 'PTC\\PC\\26\\0139', '31-JAN-2026', 'BANK CHARGES', 2916, 'BANK CHARGES-511000028', { department: 'ADMINISTRATION' }),
    makePettyVoucher('pc-27', 'PTC\\PC\\26\\0308', '13-DEC-2026', 'SANITIZING & TOWEL SUPPLIES', 240, 'CLEANING & HYGIENE-511000015', { billNo: 'CL-904' }),
    makePettyVoucher('pc-28', 'PTC\\PC\\26\\0307', '11-DEC-2026', 'WATER DISPENSER REFILL (12 JARS)', 120, 'GENERAL EXPENSES-511000012', { billNo: 'WD-311' }),
    makePettyVoucher('pc-29', 'PTC\\PC\\26\\0306', '09-DEC-2026', 'CABLE MACHINE PIN REPLACEMENT', 185, 'EQUIPMENT MAINTENANCE-511000022', { department: 'MAINTENANCE', billNo: 'EQ-210' }),
  ];

  const BANK_ACCOUNT_OPTIONS = [
    'CASH IN HAND',
    'BANK GYM ACCOUNT',
    'QNB CORPORATE #4410',
    'QIB BUSINESS #2190',
    'PETTY CASH - WUKAIR',
    'POS CLEARING ACCOUNT',
  ];

  const BANK_TX_DATASET = [
    { id: 'bnk-1', docCode: 'PTC\\CE\\0054-008', date: '29-FEB-2024', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'GENERAL', fromAccount: 'CASH IN HAND', creditDepartment: 'GENERAL', toAccount: 'BANK GYM ACCOUNT', chqNo: '', chqDate: '', amount: 1.0, description: 'MONTH END', postedBy: 'admin@eaglefitness.com' },
    { id: 'bnk-2', docCode: 'PTC\\CE\\26\\0062', date: '13-DEC-2026', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'GENERAL', fromAccount: 'POS CLEARING ACCOUNT', creditDepartment: 'GENERAL', toAccount: 'QNB CORPORATE #4410', chqNo: 'POS-1312', chqDate: '13-DEC-2026', amount: 14200.0, description: 'DAILY POS BATCH SETTLEMENT - WUKAIR', postedBy: 'admin@eaglefitness.com' },
    { id: 'bnk-3', docCode: 'PTC\\CE\\26\\0061', date: '10-DEC-2026', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'GENERAL', fromAccount: 'CASH IN HAND', creditDepartment: 'GENERAL', toAccount: 'QNB CORPORATE #4410', chqNo: 'DEP-4410', chqDate: '10-DEC-2026', amount: 12000.0, description: 'BRANCH CASH COUNTER DEPOSIT', postedBy: 'admin@eaglefitness.com' },
    { id: 'bnk-4', docCode: 'PTC\\CE\\26\\0060', date: '06-DEC-2026', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'GENERAL', fromAccount: 'POS CLEARING ACCOUNT', creditDepartment: 'GENERAL', toAccount: 'QIB BUSINESS #2190', chqNo: 'NAPS-0612', chqDate: '06-DEC-2026', amount: 11450.0, description: 'NAPS / DEBIT CARD SETTLEMENT BATCH', postedBy: 'admin@eaglefitness.com' },
    { id: 'bnk-5', docCode: 'PTC\\CE\\26\\0059', date: '02-DEC-2026', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'GENERAL', fromAccount: 'CASH IN HAND', creditDepartment: 'GENERAL', toAccount: 'BANK GYM ACCOUNT', chqNo: 'CHQ-88210', chqDate: '02-DEC-2026', amount: 8500.0, description: 'WEEKLY FRONT DESK DEPOSIT', postedBy: 'admin@eaglefitness.com' },
    { id: 'bnk-6', docCode: 'PTC\\CE\\26\\0058', date: '30-NOV-2026', branch: 'WUKAIR', currency: 'QATARI RIYAL', currencyRate: 1, department: 'ADMINISTRATION', fromAccount: 'BANK GYM ACCOUNT', creditDepartment: 'ADMINISTRATION', toAccount: 'QNB CORPORATE #4410', chqNo: 'TR-9901', chqDate: '30-NOV-2026', amount: 18500.0, description: 'MONTH END FACILITY RENT RESERVE', postedBy: 'admin@eaglefitness.com' },
  ];

  function makeReturnDoc(id, date, customerCode, customerName, docNo, transaction, duration, discount, paidAmount, billNo, pkg, qty, unit, description) {
    return {
      id: id,
      date: date,
      customerCode: customerCode,
      customerName: customerName,
      customerLabel: customerCode + '-' + customerName,
      docNo: docNo,
      branch: 'WUKAIR',
      department: 'GENERAL',
      currency: 'QAR',
      currencyRate: 1,
      docType: transaction || 'CASH',
      billNo: billNo || '',
      duration: duration || '1 MONTH',
      discount: Number(discount || 0),
      paidAmount: Number(paidAmount || 0),
      description: description || '',
      postedBy: 'admin@eaglefitness.com',
      items: [
        {
          id: id + '-item-1',
          pkg: pkg || '1 MONTH SPECIAL OFFER-250',
          qty: Number(qty || 1),
          unit: unit || 'MONTH',
          rate: Number(paidAmount || 0),
        },
      ],
    };
  }

  const INVOICE_RETURNS_DATASET = [
    makeReturnDoc('ret-13', '27-SEP-2026', 'EG-01934', 'SAMI HAIDER', 'SR-0010-26-000013', 'CASH', '12 MONTH', 0, 750, 'BT-0010-26-001326', '12 MONTH OPENING PACKAGE -1000', 12, 'MONTH', 'Membership cancellation adjustment'),
    makeReturnDoc('ret-12', '29-AUG-2026', 'EG-01047', 'FAISAL', 'SR-0010-26-000012', 'CASH', '1 MONTH', 0, 650, 'CA-0010-26-000782', '1 MONTH PERSONAL TRAINING-650', 1, 'MONTH', 'PT package schedule change'),
    makeReturnDoc('ret-11', '28-AUG-2026', 'EG-09121', 'MUHAMMED ADBI', 'SR-0010-26-000010', 'CASH', '1 MONTH', 0, 700, 'CA-0010-26-000774', '1 MONTH PT + ACCESS-700', 1, 'MONTH', 'Duplicate invoice reversal'),
    makeReturnDoc('ret-10', '28-AUG-2026', 'EG-09121', 'MUHAMMED ADBI', 'SR-0010-26-000011', 'CASH', '1 MONTH', 0, 250, 'CA-0010-26-000775', '1 MONTH SPECIAL OFFER-250', 1, 'MONTH', 'Plan downgrade refund'),
    makeReturnDoc('ret-9', '31-JUL-2026', 'EG-08723', 'ABDULLA KHALIFA', 'SR-0010-26-000009', 'CASH', '3 MONTH', 0, 216, 'BT-0010-26-001104', '3 MONTH RENEWAL PLAN-350', 3, 'MONTH', 'Prorated relocation refund'),
    makeReturnDoc('ret-8', '30-APR-2026', 'EG-03473', 'MISHAL', 'SR-0010-26-000006', 'CASH', '3 MONTH', 0, 300, 'CA-0010-26-000511', '3 MONTH SPECIAL OFFER-300', 3, 'MONTH', 'Travel relocation credit'),
    makeReturnDoc('ret-7', '30-APR-2026', 'EG-02718', 'FAHAD AHMED', 'SR-0010-26-000007', 'CASH', '2 MONTH', 0, 175, 'CA-0010-26-000515', '2 MONTH SPECIAL OFFER-350', 2, 'MONTH', 'Partial balance credit'),
    makeReturnDoc('ret-6', '30-APR-2026', 'EG-01739', 'ALI ZIYAD', 'SR-0010-26-000008', 'CASH', '2 MONTH', 0, 300, 'BT-0010-26-000988', '2 MONTH SPECIAL OFFER-350', 2, 'MONTH', 'Medical freeze refund'),
    makeReturnDoc('ret-5', '30-APR-2026', 'EG-03441', 'HAMAM', 'SR-0010-26-000005', 'CASH', '2 MONTH', 0, 220, 'CA-0010-26-000501', '2 MONTH SPECIAL OFFER-350', 2, 'MONTH', 'Corporate rate adjustment'),
    makeReturnDoc('ret-4', '30-APR-2026', 'EG-03450', 'ABDULLA', 'SR-0010-26-000004', 'CASH', '2 MONTH', 0, 230, 'CA-0010-26-000499', '2 MONTH SPECIAL OFFER-350', 2, 'MONTH', 'Plan switch adjustment'),
    makeReturnDoc('ret-3', '28-MAR-2026', 'EG-01702', 'ABDUL AZIZ', 'SR-0010-26-000002', 'CASH', '3 MONTH', 0, 350, 'BT-0010-26-000712', '3 MONTH RENEWAL-350', 3, 'MONTH', 'Overpayment refund'),
    makeReturnDoc('ret-2', '28-MAR-2026', 'EG-01702', 'ABDUL AZIZ', 'SR-0010-26-000003', 'CASH', '1 MONTH', 0, 700, 'BT-0010-26-000713', '1 MONTH PERSONAL TRAINING-700', 1, 'MONTH', 'PT transfer refund'),
    makeReturnDoc('ret-1', '02-FEB-2026', 'EG-02994', 'MOHAMMED HAMZA', 'SR-0010-26-000001', 'CASH', '7 MONTH', 0, 465, 'CA-0010-26-000210', '6 MONTH + 1 FREE OFFER', 7, 'MONTH', 'Remaining months settlement'),
  ];

  const JOURNAL_ACCOUNTS = [
    'CASH IN HAND',
    'BANK GYM ACCOUNT',
    'QNB CORPORATE #4410',
    'QIB BUSINESS #2190',
    'PETTY CASH CONTROL-111000005',
    'MEMBERSHIP RECEIVABLE-112000001',
    'PREPAID RENT EXPENSE-113000004',
    'ACCRUED RENT-211000001',
    'SALARIES PAYABLE-211000002',
    'TRAINER PAYABLE-211000005',
    'FITNESS INCOME-411000001',
    'PT INCOME-411000004',
    'RENT EXPENSES-511000001',
    'STAFF PAYROLL EXPENSE-511000004',
    'PT COMMISSION EXPENSE-511000006',
    'GENERAL EXPENSES-511000012',
    'EQUIPMENT MAINTENANCE-511000022',
  ];

  const JOURNALS_DATASET = [
    {
      id: 'jrn-1',
      docNo: '0010\\JV\\26\\0006',
      docDate: '13-DEC-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'DAILY CASH COUNTER DEPOSIT CLEARING',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-1a', account: 'BANK GYM ACCOUNT', description: 'Cash counter bank clearing', debit: 12000, credit: 0 },
        { id: 'jl-1b', account: 'CASH IN HAND', description: 'Cash counter bank clearing', debit: 0, credit: 12000 },
      ],
    },
    {
      id: 'jrn-2',
      docNo: '0010\\JV\\26\\0005',
      docDate: '12-DEC-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'PT DECEMBER BATCH COMMISSION ACCRUAL',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-2a', account: 'PT COMMISSION EXPENSE-511000006', description: 'Trainer PT commission accrual', debit: 4470, credit: 0 },
        { id: 'jl-2b', account: 'TRAINER PAYABLE-211000005', description: 'Trainer payable balance', debit: 0, credit: 4470 },
      ],
    },
    {
      id: 'jrn-3',
      docNo: '0010\\JV\\26\\0004',
      docDate: '10-DEC-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'DECEMBER FACILITY RENT ACCRUAL',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-3a', account: 'RENT EXPENSES-511000001', description: 'Monthly Wukair club lease', debit: 26000, credit: 0 },
        { id: 'jl-3b', account: 'ACCRUED RENT-211000001', description: 'Lease accrued liability', debit: 0, credit: 26000 },
      ],
    },
    {
      id: 'jrn-4',
      docNo: '0010\\JV\\26\\0003',
      docDate: '05-DEC-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'PETTY CASH REPLENISHMENT RECLASSIFICATION',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-4a', account: 'PETTY CASH CONTROL-111000005', description: 'Wukair petty cash float top-up', debit: 5000, credit: 0 },
        { id: 'jl-4b', account: 'QNB CORPORATE #4410', description: 'Bank transfer to petty cash', debit: 0, credit: 5000 },
      ],
    },
    {
      id: 'jrn-5',
      docNo: '0010\\JV\\26\\0002',
      docDate: '01-DEC-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'CORPORATE MEMBERSHIP RECEIVABLE ADJUSTMENT',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-5a', account: 'MEMBERSHIP RECEIVABLE-112000001', description: 'Corporate batch billing adjustment', debit: 3200, credit: 0 },
        { id: 'jl-5b', account: 'FITNESS INCOME-411000001', description: 'Recognized membership fee', debit: 0, credit: 3200 },
      ],
    },
    {
      id: 'jrn-6',
      docNo: '0010\\JV\\26\\0001',
      docDate: '15-NOV-2026',
      branch: 'WUKAIR',
      currency: 'QAR',
      currencyRate: 1,
      description: 'EQUIPMENT MAINTENANCE & PAYROLL PROVISION',
      postedBy: 'admin@eaglefitness.com',
      lines: [
        { id: 'jl-6a', account: 'EQUIPMENT MAINTENANCE-511000022', description: 'Quarterly cable & cardio servicing', debit: 1850, credit: 0 },
        { id: 'jl-6b', account: 'STAFF PAYROLL EXPENSE-511000004', description: 'Overtime shift allowance', debit: 1150, credit: 0 },
        { id: 'jl-6c', account: 'SALARIES PAYABLE-211000002', description: 'Provision for accrued payables', debit: 0, credit: 3000 },
      ],
    },
  ];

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

  const EXPIRY_EVENTS = {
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

  const DEFAULT_MASTERS_DATA = {
    mainCategories: [
      { id: 'mc-1', code: 'CAT-01', name: 'Gym Membership', taxRate: '0%', description: 'Standard monthly, quarterly, and annual club access memberships', active: true },
      { id: 'mc-2', code: 'CAT-02', name: 'Personal Training', taxRate: '0%', description: '1-on-1 coaching, transformation, and specialized PT programs', active: true },
      { id: 'mc-3', code: 'CAT-03', name: 'Group Training', taxRate: '0%', description: 'Studio group classes, HIIT, and conditioning camps', active: true },
      { id: 'mc-4', code: 'CAT-04', name: 'Day Pass & Drop-in', taxRate: '0%', description: 'Single-day visitor access and short trial passes', active: true },
      { id: 'mc-5', code: 'CAT-05', name: 'Supplements & Apparel', taxRate: '0%', description: 'Retail protein, pre-workout, and club merchandise', active: true },
    ],
    subCategories: [
      { id: 'sc-1', code: 'SUB-101', name: 'OPEN PACKAGE', mainCategory: 'Gym Membership', durationRule: '1–12 Months', active: true },
      { id: 'sc-2', code: 'SUB-102', name: 'SPECIAL OFFER', mainCategory: 'Gym Membership', durationRule: '2–8 Months', active: true },
      { id: 'sc-3', code: 'SUB-103', name: 'RENEWAL PLAN', mainCategory: 'Gym Membership', durationRule: '90 / 180 / 365 Days', active: true },
      { id: 'sc-4', code: 'SUB-201', name: '1-ON-1 PERSONAL TRAINING', mainCategory: 'Personal Training', durationRule: '15–30 Days / 12 Sessions', active: true },
      { id: 'sc-5', code: 'SUB-301', name: 'GROUP CONDITIONING', mainCategory: 'Group Training', durationRule: '30 Days', active: true },
      { id: 'sc-6', code: 'SUB-401', name: 'DAILY / WEEKLY PASS', mainCategory: 'Day Pass & Drop-in', durationRule: '1–14 Days', active: true },
    ],
    packages: [
      { id: 'pkg-1', itemDescription: 'PER DAY 20', detailDescription: 'PER DAY 20', subCategory: 'DAILY / WEEKLY PASS', unit: 'DAYS', period: 1, rate: 20, stockItem: true, active: true },
      { id: 'pkg-2', itemDescription: '12 MONTH OPENING PACKAGE-1050', detailDescription: '12 MONTH OPENING PACKAGE-1050', subCategory: 'OPEN PACKAGE', unit: 'MONTH', period: 12, rate: 1050, stockItem: true, active: true },
      { id: 'pkg-3', itemDescription: '2 WEEKS PACKAGE 150', detailDescription: '2 WEEKS PACKAGE 150', subCategory: 'DAILY / WEEKLY PASS', unit: 'DAYS', period: 14, rate: 150, stockItem: true, active: true },
      { id: 'pkg-4', itemDescription: '1 MONTH GROUP TRAINING -300', detailDescription: '1 MONTH GROUP TRAINING -300', subCategory: 'GROUP CONDITIONING', unit: 'MONTH', period: 1, rate: 300, stockItem: true, active: true },
      { id: 'pkg-5', itemDescription: '8 MONTH SPECIAL OFFER 750', detailDescription: '8 MONTH SPECIAL OFFER 750', subCategory: 'SPECIAL OFFER', unit: 'MONTH', period: 8, rate: 750, stockItem: true, active: true },
      { id: 'pkg-6', itemDescription: '15 DAYS PERSONAL TRAINING-350', detailDescription: '15 DAYS PERSONAL TRAINING-350', subCategory: '1-ON-1 PERSONAL TRAINING', unit: 'DAYS', period: 15, rate: 350, stockItem: true, active: true },
      { id: 'pkg-7', itemDescription: '12+2 MONTH OPENING PACKAGE-1000', detailDescription: '12+2 MONTH OPENING PACKAGE-1000', subCategory: 'OPEN PACKAGE', unit: 'MONTH', period: 14, rate: 1000, stockItem: true, active: true },
      { id: 'pkg-8', itemDescription: '3+1 MONTH SPECIAL OFFER-450', detailDescription: '3+1 MONTH SPECIAL OFFER-450', subCategory: 'SPECIAL OFFER', unit: 'MONTH', period: 4, rate: 450, stockItem: true, active: true },
      { id: 'pkg-9', itemDescription: '2+1 MONTH SPECIAL OFFER-350', detailDescription: '2+1 MONTH SPECIAL OFFER-350', subCategory: 'SPECIAL OFFER', unit: 'MONTH', period: 3, rate: 350, stockItem: true, active: true },
      { id: 'pkg-10', itemDescription: '6+1 MONTH SPECIAL OFFER-650', detailDescription: '6+1 MONTH SPECIAL OFFER-650', subCategory: 'SPECIAL OFFER', unit: 'MONTH', period: 7, rate: 650, stockItem: true, active: true },
      { id: 'pkg-11', itemDescription: 'PER DAY 30', detailDescription: 'PER DAY 30', subCategory: 'DAILY / WEEKLY PASS', unit: 'DAYS', period: 1, rate: 30, stockItem: true, active: true },
      { id: 'pkg-12', itemDescription: '1 MONTH PERSONAL TRAINING 450', detailDescription: '1 MONTH PERSONAL TRAINING 450', subCategory: '1-ON-1 PERSONAL TRAINING', unit: 'MONTH', period: 1, rate: 450, stockItem: true, active: true },
      { id: 'pkg-13', itemDescription: '6 MONTH RAMADAN OFFER -500', detailDescription: '6 MONTH RAMADAN OFFER -500', subCategory: 'SPECIAL OFFER', unit: 'MONTH', period: 6, rate: 500, stockItem: true, active: true },
      { id: 'pkg-14', itemDescription: '7 DAYS PACKAGE-100', detailDescription: '7 DAYS PACKAGE-100', subCategory: 'DAILY / WEEKLY PASS', unit: 'DAYS', period: 7, rate: 100, stockItem: true, active: true },
    ],
    trainers: [
      { id: 'tr-1', name: 'THASBIL', company: 'Eagle Fitness', branch: 'Wukair', email: 'thasbil@eaglefitness.com', mobile: '+974 5510 2201', dob: '1994-05-14', gender: 'Male', bloodGroup: 'O+', nationality: 'India', specialty: 'Strength & Hypertrophy', shift: '11 AM – 11 PM', sales: 10320, pct: 21, clients: 14, avatar: '/assets/images/trainer_thasbil_1797170489823.jpg', active: true },
      { id: 'tr-2', name: 'SALMAN', company: 'Eagle Fitness', branch: 'Wukair', email: 'salman@eaglefitness.com', mobile: '+974 5510 2202', dob: '1993-08-22', gender: 'Male', bloodGroup: 'A+', nationality: 'India', specialty: 'Functional Conditioning', shift: '06 AM – 06 PM', sales: 9840, pct: 20, clients: 12, avatar: '/assets/images/trainer_salman_1797170491798.jpg', active: true },
      { id: 'tr-3', name: 'SAVAD', company: 'Eagle Fitness', branch: 'Wukair', email: 'savad@eaglefitness.com', mobile: '+974 5510 2203', dob: '1995-02-11', gender: 'Male', bloodGroup: 'B+', nationality: 'India', specialty: 'Athletic Transformation', shift: '12 AM – 12 PM', sales: 8460, pct: 17, clients: 11, avatar: '/assets/images/trainer_savad_1797170491377.jpg', active: true },
      { id: 'tr-4', name: 'TONY', company: 'Eagle Fitness', branch: 'Wukair', email: 'tony@eaglefitness.com', mobile: '+974 5510 2204', dob: '1991-11-03', gender: 'Male', bloodGroup: 'O+', nationality: 'Philippines', specialty: 'Mobility & Core', shift: '02 PM – 11 PM', sales: 7320, pct: 15, clients: 9, avatar: '/assets/images/trainer_tony_1797170491147.jpg', active: true },
      { id: 'tr-5', name: 'BILAL', company: 'Eagle Fitness', branch: 'Wukair', email: 'bilal@eaglefitness.com', mobile: '+974 5510 2205', dob: '1996-04-19', gender: 'Male', bloodGroup: 'AB+', nationality: 'Pakistan', specialty: 'HIIT & Weight Loss', shift: '08 AM – 08 PM', sales: 6880, pct: 14, clients: 8, avatar: '/assets/images/trainer_bilal_1797170492691.jpg', active: true },
      { id: 'tr-6', name: 'RACHID', company: 'Eagle Fitness', branch: 'Wukair', email: 'rachid@eaglefitness.com', mobile: '+974 5510 2206', dob: '1992-09-27', gender: 'Male', bloodGroup: 'A+', nationality: 'Morocco', specialty: 'Powerlifting & Rehab', shift: '10 AM – 10 PM', sales: 6310, pct: 13, clients: 7, avatar: '/assets/images/trainer_rachid_1797170492669.jpg', active: true },
    ],
  };

  const SECTION_DATA = {
    'masters-main-category': {
      title: 'Main Category',
      subtitle: 'Master classification of gym memberships, personal training, and retail',
      columns: ['Code', 'Category Name', 'Tax Rate', 'Active Items', 'Status'],
      rows: [],
    },
    'masters-sub-category': {
      title: 'Sub Category',
      subtitle: 'Sub-groupings under each main membership and service category',
      columns: ['Code', 'Sub Category', 'Main Category', 'Duration Rule', 'Status'],
      rows: [],
    },
    'masters-packages': {
      title: 'Packages / Items List',
      subtitle: 'Active membership plans, PT bundles, and day-pass SKUs',
      columns: ['Item Description', 'Detail Description', 'Sub Category', 'Unit#', 'Rate', 'Period', 'Stock Item', 'Active'],
      rows: [],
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
      columns: ['Voucher #', 'Date', 'Category', 'Description', 'Approved By', 'Amount (QAR)'],
      rows: [
        ['PC-308', '13 Dec 2026', 'Hygiene & Cleaning', 'Sanitizing & Towel Supplies', 'Branch Admin', '240.00'],
        ['PC-307', '11 Dec 2026', 'Pantry & Water', 'Water Dispenser Refill (12 Jars)', 'Branch Admin', '120.00'],
        ['PC-306', '09 Dec 2026', 'Equipment Repair', 'Cable Machine Pin Replacement', 'Branch Admin', '185.00'],
        ['PC-305', '08 Dec 2026', 'Stationery', 'Receipt Paper Rolls & Toner', 'Supervisor', '165.00'],
        ['PC-304', '07 Dec 2026', 'Staff Welfare', 'Trainer Shift Refreshments', 'Branch Admin', '310.00'],
        ['PC-303', '05 Dec 2026', 'Maintenance', 'Locker Room LED & Lock Fix', 'Facility Lead', '420.00'],
        ['PC-302', '04 Dec 2026', 'Courier & Admin', 'Municipality Permit Delivery', 'Supervisor', '75.00'],
        ['PC-301', '03 Dec 2026', 'Hygiene & Cleaning', 'Disinfectant & Gym Wipes Bulk', 'Branch Admin', '420.00'],
      ],
    },
    'tx-bank': {
      title: 'Bank Transactions',
      subtitle: 'Bank deposits, POS batch settlements, and branch transfers',
      columns: ['Ref #', 'Date', 'Account', 'Type', 'Channel', 'Amount (QAR)'],
      rows: [
        ['BNK-7712', '13 Dec 2026', 'QNB Corporate #4410', 'POS Settlement', 'Visa / Mastercard', '14,200.00'],
        ['BNK-7711', '10 Dec 2026', 'QNB Corporate #4410', 'Cash Deposit', 'Branch Desk', '12,000.00'],
        ['BNK-7710', '06 Dec 2026', 'QIB Business #2190', 'POS Settlement', 'NAPS / Debit', '11,450.00'],
        ['BNK-7709', '05 Dec 2026', 'QNB Corporate #4410', 'Bank Transfer', 'Corporate Wellness', '6,800.00'],
        ['BNK-7708', '04 Dec 2026', 'QIB Business #2190', 'POS Settlement', 'Visa / Mastercard', '9,350.00'],
        ['BNK-7707', '03 Dec 2026', 'QNB Corporate #4410', 'Vendor Payout', 'Electricity & Utility', '3,840.00'],
        ['BNK-7706', '02 Dec 2026', 'QNB Corporate #4410', 'Cash Deposit', 'Branch Desk', '8,500.00'],
        ['BNK-7705', '01 Dec 2026', 'QIB Business #2190', 'Standing Order', 'Facility Rent', '18,500.00'],
      ],
    },
    'tx-invoice-return': {
      title: 'Invoice Return',
      subtitle: 'Processed refunds and credit notes issued at branch desk',
      columns: ['Return #', 'Date', 'Original Invoice', 'Customer', 'Reason', 'Mode', 'Refund (QAR)'],
      rows: [
        ['RET-106', '13 Dec 2026', 'INV-2026-1012', 'Hamad Al-Naimi', 'Package Upgrade Credit', 'Credit Note', '0.00'],
        ['RET-105', '11 Dec 2026', 'INV-2026-0994', 'Majid Al-Kuwari', 'Duplicate Charge Reversal', 'Bank Reversal', '350.00'],
        ['RET-104', '09 Dec 2026', 'INV-2026-0972', 'Jassim Al-Thani', 'Medical Relocation Refund', 'Cash', '450.00'],
        ['RET-103', '06 Dec 2026', 'INV-2026-0951', 'Saad Al-Mohannadi', 'PT Session Adjustment', 'Credit Note', '200.00'],
        ['RET-102', '04 Dec 2026', 'INV-2026-0938', 'Adel Al-Marri', 'Wrong Tariff Applied', 'Card POS Refund', '150.00'],
        ['RET-101', '02 Dec 2026', 'INV-2026-0914', 'Rami Mansour', 'Cancelled Day Pass Batch', 'Cash', '90.00'],
      ],
    },
    'tx-journal': {
      title: 'Journal',
      subtitle: 'Manual accounting journal entries and month-end adjustments',
      columns: ['Entry #', 'Date', 'Debit Account', 'Credit Account', 'Narration', 'Amount (QAR)'],
      rows: [
        ['JRN-516', '13 Dec 2026', 'Bank Clearing', 'Cash in Hand', 'Daily Cash Counter Deposit', '12,000.00'],
        ['JRN-515', '12 Dec 2026', 'PT Commission Expense', 'Trainer Payable', 'PT December Batch Accrual', '4,470.00'],
        ['JRN-514', '10 Dec 2026', 'Prepaid Rent Expense', 'Accrued Rent', 'December Branch Rent Allocation', '18,500.00'],
        ['JRN-513', '08 Dec 2026', 'Equipment Maintenance', 'Petty Cash Control', 'Weekly Gym Floor Maintenance', '605.00'],
        ['JRN-512', '05 Dec 2026', 'Staff Payroll Expense', 'Salaries Payable', 'Trainer & Front Desk Mid-Cycle', '16,400.00'],
        ['JRN-511', '01 Dec 2026', 'Membership Receivable', 'Fitness Income', 'Corporate Wellness Group Batch', '6,800.00'],
      ],
    },
    'rep-soa': {
      title: 'Statement of Accounts',
      subtitle: 'Running ledger of member and branch account balances',
      columns: ['Date', 'Ref #', 'Particulars', 'Category', 'Debit (QAR)', 'Credit (QAR)', 'Balance (QAR)'],
      rows: [
        ['01 Dec 2026', 'OB-2026-12', 'Opening Balance Carried Forward', 'Opening', '0.00', '0.00', '12,800.00'],
        ['02 Dec 2026', 'RCP-9012', 'New Membership Registrations Batch', 'Membership', '0.00', '4,250.00', '17,050.00'],
        ['03 Dec 2026', 'PC-301', 'Facility Cleaning & Locker Supplies', 'Expense', '420.00', '0.00', '16,630.00'],
        ['05 Dec 2026', 'RCP-9020', '3 Month Renewal Plan Collections', 'Renewal', '0.00', '7,900.00', '24,530.00'],
        ['06 Dec 2026', 'BNK-7710', 'QIB Business #2190 POS Settlement', 'Bank Transfer', '11,450.00', '0.00', '13,080.00'],
        ['07 Dec 2026', 'RCP-9028', 'Personal Training Packages — Tony & Thasbil', 'Personal Training', '0.00', '6,400.00', '19,480.00'],
        ['09 Dec 2026', 'PC-306', 'Cable Machine Pin & Pulley Maintenance', 'Maintenance', '185.00', '0.00', '19,295.00'],
        ['10 Dec 2026', 'RCP-9034', 'Membership Renewals Batch — Wukair', 'Renewal', '0.00', '12,050.00', '31,345.00'],
        ['10 Dec 2026', 'BNK-7711', 'QNB Corporate #4410 Cash Deposit', 'Bank Transfer', '12,000.00', '0.00', '19,345.00'],
        ['11 Dec 2026', 'PC-307', 'Water Dispenser & Chiller Refill', 'Expense', '120.00', '0.00', '19,225.00'],
        ['12 Dec 2026', 'RCP-9040', 'Annual & 6 Month Offer Packages', 'Membership', '0.00', '8,650.00', '27,875.00'],
        ['13 Dec 2026', 'RCP-9042', 'Personal Training & Daily Walk-In Settlements', 'Personal Training', '0.00', '14,900.00', '42,775.00'],
        ['13 Dec 2026', 'BNK-7712', 'QNB Corporate #4410 POS Settlement', 'Bank Transfer', '29,975.00', '0.00', '12,800.00'],
      ],
    },
    'rep-pt': {
      title: 'Personal Training Report',
      subtitle: 'Coach-level PT sessions sold, revenue share, and active client count',
      columns: ['Trainer', 'Specialty', 'Shift', 'Active PT Clients', 'Sessions Done', 'Revenue (QAR)', 'Share %', 'Status'],
      rows: [
        ['Thasbil', 'Strength & Hypertrophy', '11 AM – 11 PM', '14', '148', '10,320.00', '21%', 'Top Performer'],
        ['Salman', 'Functional Conditioning', '06 AM – 06 PM', '12', '132', '9,840.00', '20%', 'Top Performer'],
        ['Savad', 'Athletic Transformation', '12 AM – 12 PM', '11', '119', '8,460.00', '17%', 'On Target'],
        ['Tony', 'Mobility & Core', '02 PM – 11 PM', '9', '96', '7,320.00', '15%', 'On Target'],
        ['Bilal', 'HIIT & Weight Loss', '08 AM – 08 PM', '8', '88', '6,880.00', '14%', 'On Target'],
        ['Rachid', 'Powerlifting & Rehab', '10 AM – 10 PM', '7', '79', '6,310.00', '13%', 'Watchlist'],
        ['Nabeel', 'Boxercise & Endurance', '03 PM – 11 PM', '5', '52', '3,950.00', '8%', 'Developing'],
        ['Fawaz', 'Body Recomposition', '07 AM – 03 PM', '4', '44', '3,120.00', '6%', 'Developing'],
      ],
    },
    'rep-package-summary': {
      title: 'Package wise summary Report',
      subtitle: 'Breakdown of sales volume and revenue across membership tiers',
      columns: ['Package Name', 'Category', 'Duration', 'Units Sold', 'Share %', 'Unit Rate (QAR)', 'Total Revenue (QAR)'],
      rows: [
        ['1 Month Standard & PT', 'Membership + PT', '1 MONTH', '368', '42%', '350.00', '19,795.00'],
        ['3 Month Renewal Plan', 'Renewal', '3 MONTH', '245', '28%', '350.00', '13,196.00'],
        ['6 Month Special Offer', 'Special Offer', '6 MONTH', '175', '20%', '550.00', '9,426.00'],
        ['12 Month Opening Package', 'Annual Plan', '12 MONTH', '88', '10%', '1,050.00', '4,713.00'],
        ['2 Month Special Offer-350', 'Special Offer', '2 MONTH', '64', '8%', '350.00', '4,200.00'],
        ['1 Month Personal Training', 'Personal Training', '1 MONTH', '52', '7%', '600.00', '6,240.00'],
        ['15 Days Personal Training', 'Personal Training', '15 DAYS', '31', '4%', '350.00', '2,450.00'],
        ['2 Weeks Trial Package', 'Short Term', '14 DAYS', '29', '3%', '150.00', '1,350.00'],
        ['Per Day Pass 30', 'Day Pass', '1 DAY', '114', '5%', '30.00', '3,420.00'],
        ['Per Day Pass 20', 'Day Pass', '1 DAY', '86', '3%', '20.00', '1,720.00'],
      ],
    },
    'rep-pnl': {
      title: 'Profit & Loss Report',
      subtitle: 'Branch revenue vs operating expenses for selected date window',
      columns: ['Type', 'Class', 'Account Head', 'Ledger', 'Doc#', 'Date', 'Debit (QAR)', 'Credit (QAR)'],
      rows: [
        ['INCOME', '4-REVENUE', 'Membership New Sales', 'FITNESS INCOME-411000001', 'BT-0010-26-003682', '13 Dec 2026', '0.00', '12,010.00'],
        ['INCOME', '4-REVENUE', 'Membership Renewals', 'FITNESS INCOME-411000001', 'RCP-0010-26-009412', '12 Dec 2026', '0.00', '18,450.00'],
        ['INCOME', '4-REVENUE', 'Personal Training Fees', 'PT INCOME-411000004', 'BT-0010-26-003670', '10 Dec 2026', '0.00', '10,320.00'],
        ['INCOME', '4-REVENUE', 'Day Pass & Supplements', 'RETAIL INCOME-411000009', 'RCP-0010-26-009390', '09 Dec 2026', '0.00', '6,350.00'],
        ['EXPENSE', '5-EXPENSE', 'Facility Utilities & Chiller', 'UTILITIES-511000002', 'PC-301', '03 Dec 2026', '1,420.00', '0.00'],
        ['EXPENSE', '5-EXPENSE', 'Equipment Maintenance', 'MAINTENANCE-511000005', 'PC-306', '09 Dec 2026', '685.00', '0.00'],
        ['EXPENSE', '5-EXPENSE', 'Trainer PT Commission', 'PAYROLL-511000001', 'JRN-511', '01 Dec 2026', '4,470.00', '0.00'],
        ['EXPENSE', '5-EXPENSE', 'Cleaning & Sanitation', 'SUPPLIES-511000008', 'PC-308', '13 Dec 2026', '240.00', '0.00'],
      ],
    },
    'rep-absent': {
      title: 'Absent Report',
      subtitle: 'Active members with zero check-ins over the past 14 days',
      columns: ['Member ID', 'Member Name', 'Mobile', 'Package', 'Last Visit', 'Days Absent', 'Assigned Coach', 'Follow-up Priority'],
      rows: [
        ['EG-09412', 'Abdulrahman Saleh', '55412098', '6 Month Special Offer', '19 Nov 2026', '24', 'Thasbil', 'Critical'],
        ['EG-09394', 'Jassim Al-Thani', '66183021', '12 Month Opening Package', '22 Nov 2026', '21', 'Salman', 'Critical'],
        ['EG-09430', 'Saad Al-Marri', '77291044', '3 Month Renewal Plan', '25 Nov 2026', '18', 'Savad', 'High'],
        ['EG-09451', 'Adham Alaa', '70607706', '2 Month Special Offer', '26 Nov 2026', '17', 'Tony', 'High'],
        ['EG-09446', 'Bilal Khoury', '50192837', '1 Month Standard', '28 Nov 2026', '15', 'Bilal', 'High'],
        ['EG-09418', 'Tariq Mansoor', '66810293', '6 Month Special Offer', '29 Nov 2026', '14', 'Rachid', 'Medium'],
        ['EG-09405', 'Nasser Hamad', '55902134', '12 Month Opening Package', '30 Nov 2026', '13', 'Salman', 'Medium'],
        ['EG-09459', 'Mohammed Abdulla', '30920009', '1 Month Opening', '01 Dec 2026', '12', 'Thasbil', 'Medium'],
        ['EG-09450', 'Abin Anand', '55379796', '1 Month Renewal', '02 Dec 2026', '11', 'Tony', 'Low'],
        ['EG-09455', 'Abdulhaq Mohommadu', '70066275', '2 Month Special Offer', '03 Dec 2026', '10', 'Bilal', 'Low'],
      ],
    },
    'rep-pt-allocation': {
      title: 'Personal Training Allocation',
      subtitle: 'Active coach-to-member session balances and remaining credits',
      columns: ['Trainer', 'Member ID', 'Member', 'Package', 'Total Sessions', 'Completed', 'Remaining', 'PT Expiry', 'Status'],
      rows: [
        ['Thasbil', 'EG-09464', 'Ihsan Ullah', '12 Sessions PT', '12', '8', '4', '12-JAN-2027', 'Active'],
        ['Savad', 'EG-09442', 'Faisal Al-Kuwari', '12 Sessions PT', '12', '5', '7', '20-JAN-2027', 'Active'],
        ['Salman', 'EG-09438', 'Nasser Hamad', '24 Sessions PT', '24', '14', '10', '15-FEB-2027', 'Active'],
        ['Tony', 'EG-09460', 'Bijoy John', '12 Sessions PT', '12', '10', '2', '08-JAN-2027', 'Expiring Soon'],
        ['Rachid', 'EG-09452', 'Mohamed Alaa Adel', '16 Sessions PT', '16', '6', '10', '20-JAN-2027', 'Active'],
        ['Bilal', 'EG-09449', 'Omar Hassan', '12 Sessions PT', '12', '11', '1', '28-DEC-2026', 'Expiring Soon'],
        ['Thasbil', 'EG-09441', 'Tariq Al-Mansoor', '20 Sessions PT', '20', '12', '8', '30-JAN-2027', 'Active'],
        ['Salman', 'EG-09435', 'Khalid Al-Sulaiti', '12 Sessions PT', '12', '12', '0', '14-DEC-2026', 'Completed'],
        ['Savad', 'EG-09429', 'Yousef Al-Dosari', '12 Sessions PT', '12', '4', '8', '02-FEB-2027', 'Active'],
        ['Tony', 'EG-09422', 'Rashed Al-Kuwari', '8 Sessions PT', '8', '7', '1', '22-DEC-2026', 'Expiring Soon'],
      ],
    },
  };

  const PAYROLL_MONTHS = ['DEC/2026', 'NOV/2026', 'OCT/2026'];

  const STAFF_DEPARTMENTS = [
    'PERSONAL TRAINING',
    'FLOOR COACH',
    'ADMINISTRATION',
    'FRONT DESK',
    'HOUSEKEEPING',
    'MAINTENANCE',
  ];

  const ATTENDANCE_GATES = [
    'MAIN STAFF BIOMETRIC #01',
    'TRAINER ZONE GATE #02',
    'RECEPTION TERMINAL #03',
    'MANUAL HR ENTRY',
  ];

  const ATTENDANCE_STATUSES = ['PRESENT', 'LATE', 'HALF DAY', 'ABSENT', 'LEAVE'];

  const EMPLOYEES_DATASET = [
    {
      id: 'emp-1',
      empCode: 'EMP-001',
      name: 'Thasbil',
      designation: 'Senior Personal Trainer',
      department: 'PERSONAL TRAINING',
      branch: 'WUKAIR',
      shift: '11:00 - 23:00',
      shiftLabel: '11 AM – 11 PM',
      biometricId: 'BIO-101',
      mobile: '55148820',
      email: 'thasbil@eaglefitness.com',
      qid: '29135601442',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '12-FEB-2023',
      basicSalary: 3500,
      allowance: 500,
      ptCommissionPct: 40,
      emergencyContact: '55148821',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_thasbil_1797170489823.jpg',
      notes: 'Lead strength & hypertrophy specialist. High PT retention.',
    },
    {
      id: 'emp-2',
      empCode: 'EMP-002',
      name: 'Salman',
      designation: 'Personal Trainer',
      department: 'PERSONAL TRAINING',
      branch: 'WUKAIR',
      shift: '06:00 - 18:00',
      shiftLabel: '06 AM – 06 PM',
      biometricId: 'BIO-102',
      mobile: '66294410',
      email: 'salman@eaglefitness.com',
      qid: '29211408721',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '04-JUN-2023',
      basicSalary: 3200,
      allowance: 400,
      ptCommissionPct: 40,
      emergencyContact: '66294411',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_salman_1797170491798.jpg',
      notes: 'Morning functional conditioning & boxing coach.',
    },
    {
      id: 'emp-3',
      empCode: 'EMP-003',
      name: 'Savad',
      designation: 'Head Coach',
      department: 'PERSONAL TRAINING',
      branch: 'WUKAIR',
      shift: '12:00 - 23:59',
      shiftLabel: '12 PM – 12 AM',
      biometricId: 'BIO-103',
      mobile: '70129945',
      email: 'savad@eaglefitness.com',
      qid: '28945109223',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '15-JAN-2022',
      basicSalary: 4200,
      allowance: 600,
      ptCommissionPct: 45,
      emergencyContact: '70129946',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_savad_1797170491377.jpg',
      notes: 'Head transformation coach and branch trainer lead.',
    },
    {
      id: 'emp-4',
      empCode: 'EMP-004',
      name: 'Tony',
      designation: 'Personal Trainer',
      department: 'PERSONAL TRAINING',
      branch: 'WUKAIR',
      shift: '14:00 - 23:00',
      shiftLabel: '02 PM – 11 PM',
      biometricId: 'BIO-104',
      mobile: '55823019',
      email: 'tony@eaglefitness.com',
      qid: '29304567112',
      nationality: 'Philippines',
      gender: 'Male',
      joiningDate: '20-SEP-2023',
      basicSalary: 3000,
      allowance: 350,
      ptCommissionPct: 35,
      emergencyContact: '55823020',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_tony_1797170491147.jpg',
      notes: 'Mobility, core stability, and beginner onboarding.',
    },
    {
      id: 'emp-5',
      empCode: 'EMP-005',
      name: 'Bilal',
      designation: 'HIIT & Conditioning Coach',
      department: 'FLOOR COACH',
      branch: 'DOHA CENTRAL',
      shift: '08:00 - 20:00',
      shiftLabel: '08 AM – 08 PM',
      biometricId: 'BIO-105',
      mobile: '50918832',
      email: 'bilal@eaglefitness.com',
      qid: '29451200891',
      nationality: 'Morocco',
      gender: 'Male',
      joiningDate: '11-MAR-2024',
      basicSalary: 2800,
      allowance: 300,
      ptCommissionPct: 30,
      emergencyContact: '50918833',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_bilal_1797170492691.jpg',
      notes: 'HIIT circuits & weight-loss group sessions.',
    },
    {
      id: 'emp-6',
      empCode: 'EMP-006',
      name: 'Rachid',
      designation: 'Strength & Rehab Coach',
      department: 'PERSONAL TRAINING',
      branch: 'AL WAKRAH',
      shift: '10:00 - 22:00',
      shiftLabel: '10 AM – 10 PM',
      biometricId: 'BIO-106',
      mobile: '66741290',
      email: 'rachid@eaglefitness.com',
      qid: '29018874312',
      nationality: 'Morocco',
      gender: 'Male',
      joiningDate: '08-NOV-2023',
      basicSalary: 3100,
      allowance: 350,
      ptCommissionPct: 35,
      emergencyContact: '66741291',
      status: 'ACTIVE',
      avatar: '/assets/images/trainer_rachid_1797170492669.jpg',
      notes: 'Powerlifting biomechanics and injury rehab.',
    },
    {
      id: 'emp-7',
      empCode: 'EMP-007',
      name: 'Neda',
      designation: 'Club Coordinator & Admin',
      department: 'ADMINISTRATION',
      branch: 'WUKAIR',
      shift: '09:00 - 18:00',
      shiftLabel: '09 AM – 06 PM',
      biometricId: 'BIO-107',
      mobile: '55410922',
      email: 'neda@eaglefitness.com',
      qid: '29500341890',
      nationality: 'Qatar',
      gender: 'Female',
      joiningDate: '01-MAY-2022',
      basicSalary: 4666,
      allowance: 500,
      ptCommissionPct: 0,
      emergencyContact: '55410923',
      status: 'ACTIVE',
      avatar: '',
      notes: 'Front-office administration, renewals & cash reconciliation.',
    },
    {
      id: 'emp-8',
      empCode: 'EMP-008',
      name: 'Vishnu',
      designation: 'Senior PT & Sales Advisor',
      department: 'PERSONAL TRAINING',
      branch: 'WUKAIR',
      shift: '13:00 - 22:00',
      shiftLabel: '01 PM – 10 PM',
      biometricId: 'BIO-108',
      mobile: '77431098',
      email: 'vishnu@eaglefitness.com',
      qid: '29388412004',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '19-AUG-2023',
      basicSalary: 3400,
      allowance: 400,
      ptCommissionPct: 35,
      emergencyContact: '77431099',
      status: 'ACTIVE',
      avatar: '',
      notes: 'Evening PT sessions and new member package onboarding.',
    },
    {
      id: 'emp-9',
      empCode: 'EMP-009',
      name: 'Sidhik',
      designation: 'Floor Trainer',
      department: 'FLOOR COACH',
      branch: 'WUKAIR',
      shift: '06:00 - 15:00',
      shiftLabel: '06 AM – 03 PM',
      biometricId: 'BIO-109',
      mobile: '33109844',
      email: 'sidhik@eaglefitness.com',
      qid: '29288103455',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '10-JAN-2024',
      basicSalary: 3666,
      allowance: 300,
      ptCommissionPct: 25,
      emergencyContact: '33109845',
      status: 'ACTIVE',
      avatar: '',
      notes: 'Early morning gym floor supervision and equipment safety.',
    },
    {
      id: 'emp-10',
      empCode: 'EMP-010',
      name: 'Murshid',
      designation: 'Evening Floor Trainer',
      department: 'FLOOR COACH',
      branch: 'WUKAIR',
      shift: '15:00 - 23:59',
      shiftLabel: '03 PM – 12 AM',
      biometricId: 'BIO-110',
      mobile: '70884312',
      email: 'murshid@eaglefitness.com',
      qid: '29611420987',
      nationality: 'India',
      gender: 'Male',
      joiningDate: '03-APR-2024',
      basicSalary: 2666,
      allowance: 250,
      ptCommissionPct: 20,
      emergencyContact: '70884313',
      status: 'ACTIVE',
      avatar: '',
      notes: 'Peak-hour floor assistance and closing checklist.',
    },
    {
      id: 'emp-11',
      empCode: 'EMP-011',
      name: 'Ashish',
      designation: 'Facility Attendant',
      department: 'HOUSEKEEPING',
      branch: 'WUKAIR',
      shift: '06:00 - 16:00',
      shiftLabel: '06 AM – 04 PM',
      biometricId: 'BIO-111',
      mobile: '30441982',
      email: 'ashish.ops@eaglefitness.com',
      qid: '29712304511',
      nationality: 'Nepal',
      gender: 'Male',
      joiningDate: '14-JUL-2023',
      basicSalary: 1500,
      allowance: 200,
      ptCommissionPct: 0,
      emergencyContact: '30441983',
      status: 'ACTIVE',
      avatar: '',
      notes: 'Morning sanitation, locker rooms & towel desk.',
    },
    {
      id: 'emp-12',
      empCode: 'EMP-012',
      name: 'Vasudev',
      designation: 'Maintenance Attendant',
      department: 'MAINTENANCE',
      branch: 'WUKAIR',
      shift: '14:00 - 23:00',
      shiftLabel: '02 PM – 11 PM',
      biometricId: 'BIO-112',
      mobile: '30992145',
      email: 'vasudev.ops@eaglefitness.com',
      qid: '29577102933',
      nationality: 'Nepal',
      gender: 'Male',
      joiningDate: '22-NOV-2023',
      basicSalary: 1700,
      allowance: 200,
      ptCommissionPct: 0,
      emergencyContact: '30992146',
      status: 'ON LEAVE',
      avatar: '',
      notes: 'Annual leave 10-DEC-2026 to 20-DEC-2026.',
    },
  ];

  function buildSeededStaffAttendance() {
    const months = [
      { code: 'DEC/2026', year: 2026, monthIdx: 11, maxDay: 14, mAbbr: 'DEC' },
      { code: 'NOV/2026', year: 2026, monthIdx: 10, maxDay: 30, mAbbr: 'NOV' },
      { code: 'OCT/2026', year: 2026, monthIdx: 9, maxDay: 31, mAbbr: 'OCT' },
    ];
    const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const pad2 = (n) => (n < 10 ? '0' + n : String(n));
    const logs = [];
    let seq = 1;

    months.forEach((mObj, mOrder) => {
      for (let day = mObj.maxDay; day >= 1; day--) {
        const dt = new Date(mObj.year, mObj.monthIdx, day);
        const dow = dt.getDay();
        const dayStr = dayNames[dow];
        const dispDate = pad2(day) + '-' + mObj.mAbbr + '-' + mObj.year;

        EMPLOYEES_DATASET.forEach((emp, eIdx) => {
          // Friday weekly off for admin/some staff unless rotating
          if (dow === 5 && (eIdx === 6 || eIdx === 10)) return;
          // In OCT/2026 only seed Mondays, Wednesdays, Saturdays to keep dataset snappy
          if (mOrder === 2 && dow !== 1 && dow !== 3 && dow !== 6) return;

          const seed = (day * 7 + eIdx * 13 + mOrder * 5) % 29;
          let status = 'PRESENT';
          if (emp.empCode === 'EMP-012' && mObj.code === 'DEC/2026' && day >= 10) {
            status = 'LEAVE';
          } else if (seed === 3 || seed === 17) {
            status = 'LATE';
          } else if (seed === 9) {
            status = 'HALF DAY';
          } else if (seed === 21) {
            status = 'ABSENT';
          } else if (seed === 26) {
            status = 'LEAVE';
          }

          const shiftStartParts = String(emp.shift || '09:00 - 18:00').split('-')[0].trim().split(':');
          const baseStartMin = (Number(shiftStartParts[0]) || 9) * 60 + (Number(shiftStartParts[1]) || 0);
          const shiftEndParts = String(emp.shift || '09:00 - 18:00').split('-')[1].trim().split(':');
          const baseEndMin = (Number(shiftEndParts[0]) || 18) * 60 + (Number(shiftEndParts[1]) || 0);
          const plannedDuration = Math.max(240, baseEndMin - baseStartMin);

          let checkIn = '—';
          let checkOut = '—';
          let workHrs = 0;
          let lateMin = 0;
          let otHrs = 0;
          let gate = emp.department === 'PERSONAL TRAINING'
            ? 'TRAINER ZONE GATE #02'
            : emp.department === 'ADMINISTRATION'
            ? 'RECEPTION TERMINAL #03'
            : 'MAIN STAFF BIOMETRIC #01';
          let remarks = '';

          const fmtMin = (totalM) => {
            const clamped = ((totalM % 1440) + 1440) % 1440;
            return pad2(Math.floor(clamped / 60)) + ':' + pad2(clamped % 60);
          };

          if (status === 'PRESENT') {
            const earlyOffset = (seed % 6);
            const otMins = seed % 5 === 0 ? 60 : seed % 7 === 0 ? 30 : 0;
            const inM = Math.max(0, baseStartMin - earlyOffset);
            const outM = Math.min(1439, baseEndMin + otMins);
            checkIn = fmtMin(inM);
            checkOut = fmtMin(outM);
            workHrs = Number(((outM - inM) / 60).toFixed(2));
            otHrs = Number((otMins / 60).toFixed(2));
            remarks = otHrs > 0 ? 'Approved overtime coverage' : 'On-time biometric punch';
          } else if (status === 'LATE') {
            lateMin = 15 + (seed % 25);
            const inM = baseStartMin + lateMin;
            const outM = Math.min(1439, baseEndMin);
            checkIn = fmtMin(inM);
            checkOut = fmtMin(outM);
            workHrs = Number((Math.max(60, outM - inM) / 60).toFixed(2));
            remarks = 'Late arrival (' + lateMin + ' mins)';
          } else if (status === 'HALF DAY') {
            const inM = baseStartMin;
            const halfDuration = Math.round(plannedDuration / 2);
            const outM = Math.min(1439, inM + halfDuration);
            checkIn = fmtMin(inM);
            checkOut = fmtMin(outM);
            workHrs = Number(((outM - inM) / 60).toFixed(2));
            remarks = 'Half-day shift approved by manager';
          } else if (status === 'LEAVE') {
            gate = 'MANUAL HR ENTRY';
            remarks = emp.empCode === 'EMP-012' ? 'Scheduled annual leave' : 'Approved paid leave';
          } else if (status === 'ABSENT') {
            gate = '—';
            remarks = 'No biometric punch recorded';
          }

          logs.push({
            id: 'att-' + seq++,
            payrollMonth: mObj.code,
            date: dispDate,
            dayName: dayStr,
            empId: emp.id,
            empCode: emp.empCode,
            empName: emp.name,
            department: emp.department,
            branch: emp.branch,
            shiftLabel: emp.shiftLabel,
            biometricId: emp.biometricId,
            gate: gate,
            checkIn: checkIn,
            checkOut: checkOut,
            workHrs: workHrs,
            lateMin: lateMin,
            otHrs: otHrs,
            status: status,
            remarks: remarks,
          });
        });
      }
    });
    return logs;
  }

  const STAFF_ATTENDANCE_DATASET = buildSeededStaffAttendance();

  const ENQUIRY_SOURCES = ['Walk-In', 'WhatsApp', 'Instagram', 'Referral', 'Website', 'Corporate'];
  const ENQUIRY_STATUSES = ['NEW', 'FOLLOW-UP', 'TRIAL BOOKED', 'CONVERTED', 'LOST'];

  const ENQUIRIES_DATASET = [
    {
      id: 'enq-1',
      enqNo: 'ENQ-2026-041',
      date: '14-DEC-2026',
      name: 'Khalid Al-Kuwari',
      mobile: '55194022',
      email: 'khalid.kuwari@mail.qa',
      gender: 'Male',
      source: 'Walk-In',
      interestedPackage: '3 MONTH RENEWAL PLAN',
      estimatedValue: 750,
      assignedStaff: 'Thasbil',
      followUpDate: '15-DEC-2026',
      branch: 'WUKAIR',
      status: 'NEW',
      notes: 'Visited evening floor tour, interested in strength coaching.',
    },
    {
      id: 'enq-2',
      enqNo: 'ENQ-2026-040',
      date: '14-DEC-2026',
      name: 'Mariam Al-Sulaiti',
      mobile: '66728190',
      email: 'mariam.s@mail.qa',
      gender: 'Female',
      source: 'WhatsApp',
      interestedPackage: '1 MONTH PERSONAL TRAINING',
      estimatedValue: 600,
      assignedStaff: 'Neda',
      followUpDate: '15-DEC-2026',
      branch: 'WUKAIR',
      status: 'TRIAL BOOKED',
      notes: 'Requested trial session for tomorrow at 10 AM.',
    },
    {
      id: 'enq-3',
      enqNo: 'ENQ-2026-039',
      date: '13-DEC-2026',
      name: 'Farhan Siddiqui',
      mobile: '77019283',
      email: 'farhan.s@mail.com',
      gender: 'Male',
      source: 'Instagram',
      interestedPackage: '6 MONTH SPECIAL OFFER',
      estimatedValue: 1100,
      assignedStaff: 'Vishnu',
      followUpDate: '14-DEC-2026',
      branch: 'WUKAIR',
      status: 'FOLLOW-UP',
      notes: 'Asked for couple discount and morning locker access.',
    },
    {
      id: 'enq-4',
      enqNo: 'ENQ-2026-038',
      date: '13-DEC-2026',
      name: 'Nasser Al-Mohannadi',
      mobile: '33829104',
      email: 'nasser.m@mail.qa',
      gender: 'Male',
      source: 'Referral',
      interestedPackage: '12 MONTH OPENING PACKAGE',
      estimatedValue: 1800,
      assignedStaff: 'Savad',
      followUpDate: '15-DEC-2026',
      branch: 'WUKAIR',
      status: 'FOLLOW-UP',
      notes: 'Referred by member EG-09464 (Ihsan Ullah).',
    },
    {
      id: 'enq-5',
      enqNo: 'ENQ-2026-037',
      date: '12-DEC-2026',
      name: 'Hamad Al-Naimi',
      mobile: '55019274',
      email: 'hamad.naimi@mail.qa',
      gender: 'Male',
      source: 'Walk-In',
      interestedPackage: '1 MONTH STANDARD & PT',
      estimatedValue: 600,
      assignedStaff: 'Tony',
      followUpDate: '12-DEC-2026',
      branch: 'WUKAIR',
      status: 'CONVERTED',
      notes: 'Converted on invoice BT-0010-26-003680.',
    },
    {
      id: 'enq-6',
      enqNo: 'ENQ-2026-036',
      date: '11-DEC-2026',
      name: 'Rami Haddad',
      mobile: '70294811',
      email: 'rami.h@mail.com',
      gender: 'Male',
      source: 'Website',
      interestedPackage: '2 MONTH SPECIAL OFFER-350',
      estimatedValue: 350,
      assignedStaff: 'Salman',
      followUpDate: '14-DEC-2026',
      branch: 'WUKAIR',
      status: 'NEW',
      notes: 'Submitted web callback form for weight-loss coaching.',
    },
    {
      id: 'enq-7',
      enqNo: 'ENQ-2026-035',
      date: '10-DEC-2026',
      name: 'Abdulaziz Al-Thani',
      mobile: '66118824',
      email: 'aziz.thani@mail.qa',
      gender: 'Male',
      source: 'Corporate',
      interestedPackage: '12 MONTH OPENING PACKAGE',
      estimatedValue: 1800,
      assignedStaff: 'Neda',
      followUpDate: '16-DEC-2026',
      branch: 'WUKAIR',
      status: 'TRIAL BOOKED',
      notes: 'Corporate wellness inquiry for 4 team members.',
    },
    {
      id: 'enq-8',
      enqNo: 'ENQ-2026-034',
      date: '09-DEC-2026',
      name: 'Suhail Al-Marri',
      mobile: '50449123',
      email: 'suhail.m@mail.qa',
      gender: 'Male',
      source: 'WhatsApp',
      interestedPackage: '3 MONTH RENEWAL PLAN',
      estimatedValue: 750,
      assignedStaff: 'Bilal',
      followUpDate: '13-DEC-2026',
      branch: 'DOHA CENTRAL',
      status: 'CONVERTED',
      notes: 'Joined Doha Central branch after WhatsApp promo.',
    },
    {
      id: 'enq-9',
      enqNo: 'ENQ-2026-033',
      date: '08-DEC-2026',
      name: 'Zainab Al-Attiyah',
      mobile: '77992104',
      email: 'zainab.a@mail.qa',
      gender: 'Female',
      source: 'Instagram',
      interestedPackage: '15 DAYS PERSONAL TRAINING',
      estimatedValue: 350,
      assignedStaff: 'Neda',
      followUpDate: '14-DEC-2026',
      branch: 'WUKAIR',
      status: 'FOLLOW-UP',
      notes: 'Comparing ladies training schedule slots.',
    },
    {
      id: 'enq-10',
      enqNo: 'ENQ-2026-032',
      date: '06-DEC-2026',
      name: 'Arjun Menon',
      mobile: '30881920',
      email: 'arjun.m@mail.com',
      gender: 'Male',
      source: 'Walk-In',
      interestedPackage: '1 MONTH STANDARD',
      estimatedValue: 250,
      assignedStaff: 'Murshid',
      followUpDate: '07-DEC-2026',
      branch: 'WUKAIR',
      status: 'CONVERTED',
      notes: 'Paid cash at front desk same evening.',
    },
    {
      id: 'enq-11',
      enqNo: 'ENQ-2026-031',
      date: '05-DEC-2026',
      name: 'Tariq Al-Jaber',
      mobile: '55778210',
      email: 'tariq.j@mail.qa',
      gender: 'Male',
      source: 'Referral',
      interestedPackage: '6 MONTH SPECIAL OFFER',
      estimatedValue: 1100,
      assignedStaff: 'Rachid',
      followUpDate: '09-DEC-2026',
      branch: 'AL WAKRAH',
      status: 'LOST',
      notes: 'Relocated closer to Lusail.',
    },
    {
      id: 'enq-12',
      enqNo: 'ENQ-2026-030',
      date: '04-DEC-2026',
      name: 'Fayzan Ahmed',
      mobile: '66810455',
      email: 'fayzan@mail.com',
      gender: 'Male',
      source: 'WhatsApp',
      interestedPackage: '1 MONTH OPENING',
      estimatedValue: 150,
      assignedStaff: 'Thasbil',
      followUpDate: '05-DEC-2026',
      branch: 'WUKAIR',
      status: 'CONVERTED',
      notes: 'Registered as member EG-09462.',
    },
    {
      id: 'enq-13',
      enqNo: 'ENQ-2026-029',
      date: '02-DEC-2026',
      name: 'Salim Al-Dosari',
      mobile: '70112299',
      email: 'salim.d@mail.qa',
      gender: 'Male',
      source: 'Walk-In',
      interestedPackage: '3 MONTH RENEWAL PLAN',
      estimatedValue: 750,
      assignedStaff: 'Sidhik',
      followUpDate: '15-DEC-2026',
      branch: 'WUKAIR',
      status: 'NEW',
      notes: 'Requested evening tour after 8 PM.',
    },
    {
      id: 'enq-14',
      enqNo: 'ENQ-2026-028',
      date: '01-DEC-2026',
      name: 'Imran Qureshi',
      mobile: '55901188',
      email: 'imran.q@mail.com',
      gender: 'Male',
      source: 'Website',
      interestedPackage: '2 MONTH SPECIAL OFFER-350',
      estimatedValue: 350,
      assignedStaff: 'Vishnu',
      followUpDate: '04-DEC-2026',
      branch: 'WUKAIR',
      status: 'LOST',
      notes: 'Did not answer 2 follow-up calls.',
    },
  ];

  const MESSAGE_TEMPLATES = [
    {
      id: 'tpl-renewal',
      name: 'Membership Renewal Reminder',
      channel: 'WhatsApp',
      text: 'Hello {name}, your Eagle Fitness ({branch}) membership ({code}) expires on {expiry}. Renew this week to unlock our loyalty rate and zero registration fee. Reply YES to reserve!',
    },
    {
      id: 'tpl-enquiry',
      name: 'Enquiry Follow-Up & Trial Pass',
      channel: 'WhatsApp',
      text: 'Hi {name}, thank you for contacting Eagle Fitness {branch} regarding {package}! Claim your complimentary 1-day trial pass this week with our certified coaches. Shall we book your slot?',
    },
    {
      id: 'tpl-balance',
      name: 'Balance Payment Reminder',
      channel: 'WhatsApp',
      text: 'Eagle Fitness Notice: Dear {name} ({code}), a balance of QAR {balance} is pending on your {package} plan. Kindly settle at reception or reply for a payment link.',
    },
    {
      id: 'tpl-winback',
      name: 'Win-Back Special Offer',
      channel: 'WhatsApp',
      text: 'We miss seeing you at Eagle Fitness {branch}, {name}! Come back before 31 Dec and get 15% OFF on 3-Month & PT packages. Show code EAGLE15 at the front desk.',
    },
    {
      id: 'tpl-pt',
      name: 'Personal Training Check-In',
      channel: 'WhatsApp',
      text: 'Hey {name}, ready to level up your training at Eagle Fitness {branch}? Book your next PT assessment slot with our coaching desk this week!',
    },
  ];

  const CAMPAIGNS_DATASET = [
    {
      id: 'cmp-103',
      sentAt: '13-DEC-2026 04:15 PM',
      title: 'December Expiring Members Notice',
      channel: 'WhatsApp',
      senderNumber: '+974 5512 8840',
      segment: 'Expiring Memberships',
      recipientCount: 14,
      deliveredCount: 14,
      messagePreview: 'Hello {name}, your Eagle Fitness membership expires soon. Renew this week to keep your rate...',
      sentBy: 'admin@eaglefitness.com',
      recipientsSample: ['EG-09460 Bijoy John', 'EG-09451 Adham Alaa', 'EG-09449 Omar Hassan'],
    },
    {
      id: 'cmp-102',
      sentAt: '10-DEC-2026 11:30 AM',
      title: 'Walk-in Trial Pass Follow-up',
      channel: 'WhatsApp',
      senderNumber: '+974 5512 8840',
      segment: 'Open Enquiries / Leads',
      recipientCount: 9,
      deliveredCount: 9,
      messagePreview: 'Hi {name}, thank you for visiting Eagle Fitness Wukair! Claim your complimentary 1-day trial pass...',
      sentBy: 'neda@eaglefitness.com',
      recipientsSample: ['Farhan Siddiqui', 'Zainab Al-Attiyah', 'Rami Haddad'],
    },
    {
      id: 'cmp-101',
      sentAt: '05-DEC-2026 09:45 AM',
      title: 'Balance Due Soft Reminder',
      channel: 'WhatsApp',
      senderNumber: '+974 5512 8840',
      segment: 'Balance Due Customers',
      recipientCount: 5,
      deliveredCount: 5,
      messagePreview: 'Eagle Fitness Notice: Dear {name}, a balance is pending on your active package...',
      sentBy: 'admin@eaglefitness.com',
      recipientsSample: ['EG-09460 Bijoy John', 'EG-09455 Abdulhaq'],
    },
  ];

  function getTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', mode === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage restrictions
    }
    return mode;
  }

  function readSavedProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProfile(updates) {
    const current = readSavedProfile();
    const merged = Object.assign({}, current, updates);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage restrictions
    }
    return merged;
  }

  function saveSession(session) {
    const profile = readSavedProfile();
    const fullSession = Object.assign(
      {
        email: 'admin@eaglefitness.com',
        name: 'Club Administrator',
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
        phone: '+974 5512 8840',
        altPhone: '',
        department: 'Operations & Management',
        primaryBranch: 'Al Wukair Branch',
        language: 'English',
        timezone: 'Asia/Qatar (GMT+3)',
        bio: 'Overseeing multi-branch gym operations, collections, and staff attendance.',
        twoFactorEnabled: true,
        loginAlerts: true,
        showShortcutBadges: true,
        lastPasswordChange: '01-DEC-2026',
        avatar: DEFAULT_USER_AVATAR,
      },
      session,
      profile
    );
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(fullSession));
    } catch {
      // Ignore storage restrictions
    }
    return fullSession;
  }

  function getSession() {
    const profile = readSavedProfile();
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        return Object.assign(
          {
            altPhone: '',
            department: 'Operations & Management',
            primaryBranch: 'Al Wukair Branch',
            language: 'English',
            timezone: 'Asia/Qatar (GMT+3)',
            bio: 'Overseeing multi-branch gym operations, collections, and staff attendance.',
            twoFactorEnabled: true,
            loginAlerts: true,
            showShortcutBadges: true,
            lastPasswordChange: '01-DEC-2026',
          },
          JSON.parse(raw),
          profile
        );
      }
    } catch {
      // Ignore parse error
    }
    return Object.assign(
      {
        email: 'admin@eaglefitness.com',
        name: 'Club Administrator',
        role: 'Branch Administrator',
        company: 'Eagle Fitness',
        branchId: 'wukair',
        branchName: 'Wukair',
        phone: '+974 5512 8840',
        altPhone: '',
        department: 'Operations & Management',
        primaryBranch: 'Al Wukair Branch',
        language: 'English',
        timezone: 'Asia/Qatar (GMT+3)',
        bio: 'Overseeing multi-branch gym operations, collections, and staff attendance.',
        twoFactorEnabled: true,
        loginAlerts: true,
        showShortcutBadges: true,
        lastPasswordChange: '01-DEC-2026',
        avatar: DEFAULT_USER_AVATAR,
      },
      profile
    );
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  function getMastersData() {
    const fallback = JSON.parse(JSON.stringify(DEFAULT_MASTERS_DATA));
    try {
      const raw = localStorage.getItem(MASTERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mainCategories: Array.isArray(parsed.mainCategories) ? parsed.mainCategories : fallback.mainCategories,
          subCategories: Array.isArray(parsed.subCategories) ? parsed.subCategories : fallback.subCategories,
          packages: Array.isArray(parsed.packages) ? parsed.packages : fallback.packages,
          trainers: Array.isArray(parsed.trainers) ? parsed.trainers : fallback.trainers,
        };
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveMastersData(data) {
    try {
      localStorage.setItem(MASTERS_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage restrictions
    }
    return data;
  }

  function getCustomersData() {
    const fallback = JSON.parse(JSON.stringify(CUSTOMERS_DATASET));
    try {
      const raw = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveCustomersData(list) {
    try {
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getInvoicesData() {
    const fallback = JSON.parse(JSON.stringify(INVOICES_DATASET));
    try {
      const raw = localStorage.getItem(INVOICES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveInvoicesData(list) {
    try {
      localStorage.setItem(INVOICES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getPettyCashData() {
    const fallback = JSON.parse(JSON.stringify(PETTY_CASH_DATASET));
    try {
      const raw = localStorage.getItem(PETTY_CASH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function savePettyCashData(list) {
    try {
      localStorage.setItem(PETTY_CASH_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getBankTxData() {
    const fallback = JSON.parse(JSON.stringify(BANK_TX_DATASET));
    try {
      const raw = localStorage.getItem(BANK_TX_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveBankTxData(list) {
    try {
      localStorage.setItem(BANK_TX_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getInvoiceReturnsData() {
    const fallback = JSON.parse(JSON.stringify(INVOICE_RETURNS_DATASET));
    try {
      const raw = localStorage.getItem(INVOICE_RETURNS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveInvoiceReturnsData(list) {
    try {
      localStorage.setItem(INVOICE_RETURNS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getJournalsData() {
    const fallback = JSON.parse(JSON.stringify(JOURNALS_DATASET));
    try {
      const raw = localStorage.getItem(JOURNALS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveJournalsData(list) {
    try {
      localStorage.setItem(JOURNALS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getEmployeesData() {
    const fallback = JSON.parse(JSON.stringify(EMPLOYEES_DATASET));
    try {
      const raw = localStorage.getItem(STAFF_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveEmployeesData(list) {
    try {
      localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getStaffAttendanceData() {
    const fallback = JSON.parse(JSON.stringify(STAFF_ATTENDANCE_DATASET));
    try {
      const raw = localStorage.getItem(STAFF_ATTENDANCE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveStaffAttendanceData(list) {
    try {
      localStorage.setItem(STAFF_ATTENDANCE_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getEnquiriesData() {
    const fallback = JSON.parse(JSON.stringify(ENQUIRIES_DATASET));
    try {
      const raw = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveEnquiriesData(list) {
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getCampaignsData() {
    const fallback = JSON.parse(JSON.stringify(CAMPAIGNS_DATASET));
    try {
      const raw = localStorage.getItem(CAMPAIGNS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveCampaignsData(list) {
    try {
      localStorage.setItem(CAMPAIGNS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getTenantConfigs() {
    const fallback = JSON.parse(JSON.stringify(DEFAULT_TENANT_CONFIGS));
    try {
      const raw = localStorage.getItem(TENANT_CONFIGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveTenantConfigs(list) {
    try {
      localStorage.setItem(TENANT_CONFIGS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage restrictions
    }
    return list;
  }

  function getSystemConfig() {
    const fallback = Object.assign({}, DEFAULT_SYSTEM_CONFIG);
    try {
      const raw = localStorage.getItem(SYSTEM_CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return Object.assign(fallback, parsed);
        }
      }
    } catch {
      // Ignore storage error
    }
    return fallback;
  }

  function saveSystemConfig(updates) {
    const merged = Object.assign({}, getSystemConfig(), updates || {});
    try {
      localStorage.setItem(SYSTEM_CONFIG_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage restrictions
    }
    return merged;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  global.FitmateData = {
    DEFAULT_USER_AVATAR,
    USER_AVATAR_PRESETS,
    FITMATE_BRANCHES,
    DEFAULT_TENANT_CONFIGS,
    DEFAULT_SYSTEM_CONFIG,
    TRAINER_PROFILES,
    BRANCH_SNAPSHOTS,
    CUSTOMERS_DATASET,
    INVOICES_DATASET,
    PNL_DATASET,
    PETTY_CASH_ACCOUNTS,
    PETTY_EXPENSE_ACCOUNTS,
    PETTY_DEPARTMENTS,
    PETTY_CASH_DATASET,
    BANK_ACCOUNT_OPTIONS,
    BANK_TX_DATASET,
    INVOICE_RETURNS_DATASET,
    JOURNAL_ACCOUNTS,
    JOURNALS_DATASET,
    PAYROLL_MONTHS,
    STAFF_DEPARTMENTS,
    ATTENDANCE_GATES,
    ATTENDANCE_STATUSES,
    EMPLOYEES_DATASET,
    STAFF_ATTENDANCE_DATASET,
    ENQUIRY_SOURCES,
    ENQUIRY_STATUSES,
    ENQUIRIES_DATASET,
    MESSAGE_TEMPLATES,
    CAMPAIGNS_DATASET,
    TIME_SLOTS,
    DAYS,
    HEATMAP_ALL,
    HEATMAP_INACTIVE,
    EXPIRY_EVENTS,
    SECTION_DATA,
    DEFAULT_MASTERS_DATA,
    getMastersData,
    saveMastersData,
    getCustomersData,
    saveCustomersData,
    getInvoicesData,
    saveInvoicesData,
    getPettyCashData,
    savePettyCashData,
    getBankTxData,
    saveBankTxData,
    getInvoiceReturnsData,
    saveInvoiceReturnsData,
    getJournalsData,
    saveJournalsData,
    getEmployeesData,
    saveEmployeesData,
    getStaffAttendanceData,
    saveStaffAttendanceData,
    getEnquiriesData,
    saveEnquiriesData,
    getCampaignsData,
    saveCampaignsData,
    getTenantConfigs,
    saveTenantConfigs,
    getSystemConfig,
    saveSystemConfig,
    getTheme,
    applyTheme,
    readSavedProfile,
    saveProfile,
    saveSession,
    getSession,
    clearSession,
    escapeHtml,
  };
})(window);
