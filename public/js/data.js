(function (global) {
  const THEME_STORAGE_KEY = 'nexilo-fitmate-theme';
  const SESSION_STORAGE_KEY = 'nexilo-fitmate-session';
  const PROFILE_STORAGE_KEY = 'nexilo-fitmate-profile';
  const MASTERS_STORAGE_KEY = 'nexilo-fitmate-masters-v1';
  const CUSTOMERS_STORAGE_KEY = 'nexilo-fitmate-customers-v1';
  const INVOICES_STORAGE_KEY = 'nexilo-fitmate-invoices-v1';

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
    { id: 'cust-1', registration: '13-DEC-2026', fingerId: 'F-9467', code: 'EG-09467', name: 'ABED AZEZ', mobile: '70590005', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '13-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29584102341', dob: '1995-03-18', email: 'abed.azez@mail.qa', country: 'Qatar', landmark: 'Al Wukair Plaza', zone: '91', streetNo: '42', streetName: 'Al Mashaf Rd', flatNo: '12', buildingNo: '18', buildingName: 'Wukair Residences', floorNo: '2', age: 31, height: '176', weight: '74', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_thasbil_1797170489823.jpg' },
    { id: 'cust-2', registration: '12-DEC-2026', fingerId: 'F-9466', code: 'EG-09466', name: 'FAYZAN', mobile: '51023322', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29612049811', dob: '1996-07-09', email: 'fayzan@mail.qa', country: 'India', landmark: 'Ezdan Oasis', zone: '91', streetNo: '14', streetName: 'Oasis St', flatNo: '4', buildingNo: '7', buildingName: 'Oasis Block C', floorNo: '1', age: 30, height: '174', weight: '71', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_salman_1797170491798.jpg' },
    { id: 'cust-3', registration: '12-DEC-2026', fingerId: 'F-9465', code: 'EG-09465', name: 'ZAYAN', mobile: '77002428', gender: 'Male', packageAmount: 150, paidAmount: 150, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '27-DEC-2026', status: 'ACTIVE', isNew: true, isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29805118204', dob: '1998-01-22', email: 'zayan@mail.qa', country: 'Pakistan', landmark: 'Wakrah Souq', zone: '90', streetNo: '21', streetName: 'Corniche Rd', flatNo: '8', buildingNo: '3', buildingName: 'Pearl Suites', floorNo: '3', age: 28, height: '178', weight: '76', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_savad_1797170491377.jpg' },
    { id: 'cust-4', registration: '10-DEC-2026', fingerId: 'F-9464', code: 'EG-09464', name: 'IHSAN ULLAH', mobile: '66549539', gender: 'Male', packageAmount: 500, paidAmount: 500, balance: 0, ptJoin: '12-DEC-2026', trainer: 'THASBIL', ptExpiry: '12-JAN-2027', ptInvoiceNo: '11421', ptAmount: 600, ptBalance: 0, expiryDate: '12-JUN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29311084512', dob: '1993-11-12', email: 'ihsan.ullah@mail.qa', country: 'Pakistan', landmark: 'Al Wukair Park', zone: '91', streetNo: '5', streetName: 'Al Wakrah Main', flatNo: '2B', buildingNo: '11', buildingName: 'Al Noor Tower', floorNo: '2', age: 33, height: '180', weight: '82', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_tony_1797170491147.jpg' },
    { id: 'cust-5', registration: '10-DEC-2026', fingerId: 'F-9463', code: 'EG-09463', name: 'MITHIN', mobile: '55022418', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '10-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29408127319', dob: '1994-08-25', email: 'mithin@mail.qa', country: 'India', landmark: 'Barwa Village', zone: '91', streetNo: '9', streetName: 'Barwa Rd', flatNo: '14', buildingNo: '22', buildingName: 'Barwa Bldg 22', floorNo: '1', age: 32, height: '175', weight: '72', emailNotify: true, smsNotify: false, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_bilal_1797170492691.jpg' },
    { id: 'cust-6', registration: '09-DEC-2026', fingerId: 'F-9462', code: 'EG-09462', name: 'IMRAN SHERIF', mobile: '30376689', gender: 'Male', packageAmount: 350, paidAmount: 350, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '09-FEB-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29109044123', dob: '1991-09-04', email: 'imran.sherif@mail.qa', country: 'India', landmark: 'Ezdan 18', zone: '91', streetNo: '31', streetName: 'Al Wukair South', flatNo: '6', buildingNo: '4', buildingName: 'Ezdan Villa 4', floorNo: 'G', age: 35, height: '177', weight: '79', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '/assets/images/trainer_rachid_1797170492669.jpg' },
    { id: 'cust-7', registration: '07-DEC-2026', fingerId: 'F-9460', code: 'EG-09460', name: 'BIJOY JOHN', mobile: '70200480', gender: 'Male', packageAmount: 600, paidAmount: 300, balance: 300, ptJoin: '08-DEC-2026', trainer: 'TONY', ptExpiry: '08-JAN-2027', ptInvoiceNo: '11409', ptAmount: 600, ptBalance: 0, expiryDate: '08-JUN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29004198233', dob: '1990-04-19', email: 'bijoy.john@mail.qa', country: 'India', landmark: 'Al Wakrah Mall', zone: '90', streetNo: '18', streetName: 'Al Janoub Blvd', flatNo: '19', buildingNo: '12', buildingName: 'Janoub Court', floorNo: '4', age: 36, height: '173', weight: '75', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-8', registration: '07-DEC-2026', fingerId: 'F-9459', code: 'EG-09459', name: 'MOHAMMED ABDULLA', mobile: '30920009', gender: 'Male', packageAmount: 250, paidAmount: 250, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '07-JAN-2027', status: 'ACTIVE', isNew: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29706152209', dob: '1997-06-15', email: 'm.abdulla@mail.qa', country: 'Qatar', landmark: 'Wukair Health Center', zone: '91', streetNo: '62', streetName: 'Al Wukair West', flatNo: '3', buildingNo: '2', buildingName: 'Al Sadd Apt', floorNo: '1', age: 29, height: '179', weight: '78', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-9', registration: '06-DEC-2026', fingerId: 'F-9458', code: 'EG-09458', name: 'GANAPATHI', mobile: '77328573', gender: 'Male', packageAmount: 650, paidAmount: 650, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SAVAD', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11405', ptAmount: 750, ptBalance: 0, expiryDate: '06-JUN-2027', status: 'ACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '28911220394', dob: '1989-11-22', email: 'ganapathi@mail.qa', country: 'India', landmark: 'Madinatna', zone: '91', streetNo: '11', streetName: 'Madinatna Ave', flatNo: '302', buildingNo: '19', buildingName: 'Cluster 19', floorNo: '3', age: 37, height: '171', weight: '69', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-10', registration: '06-DEC-2026', fingerId: 'F-9457', code: 'EG-09457', name: 'JEGATHEESH KUMAR', mobile: '30914166', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: '06-DEC-2026', trainer: 'SALMAN', ptExpiry: '06-JAN-2027', ptInvoiceNo: '11401', ptAmount: 700, ptBalance: 0, expiryDate: '06-APR-2027', status: 'ACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29203091844', dob: '1992-03-09', email: 'jegatheesh@mail.qa', country: 'India', landmark: 'Al Mashaf', zone: '91', streetNo: '27', streetName: 'Mashaf North', flatNo: '101', buildingNo: '9', buildingName: 'Mashaf Residency', floorNo: '1', age: 34, height: '175', weight: '74', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-11', registration: '04-DEC-2026', fingerId: 'F-9442', code: 'EG-09442', name: 'KHALID AL-SULAITI', mobile: '55194022', gender: 'Male', packageAmount: 950, paidAmount: 0, balance: 950, ptJoin: '04-DEC-2026', trainer: 'BILAL', ptExpiry: '04-JAN-2027', ptInvoiceNo: '11389', ptAmount: 600, ptBalance: 250, expiryDate: '10-DEC-2026', status: 'ACTIVE', isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '29402148872', dob: '1994-02-14', email: 'khalid.sulaiti@mail.qa', country: 'Qatar', landmark: 'Wukair Sports Club', zone: '91', streetNo: '8', streetName: 'Al Thumama Ext', flatNo: 'Villa 8', buildingNo: '8', buildingName: 'Sulaiti Villas', floorNo: 'G', age: 32, height: '182', weight: '84', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-12', registration: '02-DEC-2026', fingerId: 'F-9431', code: 'EG-09431', name: 'TARIQ AL-MANSOOR', mobile: '66018411', gender: 'Male', packageAmount: 1850, paidAmount: 1550, balance: 300, ptJoin: '02-DEC-2026', trainer: 'RACHID', ptExpiry: '02-JAN-2027', ptInvoiceNo: '11372', ptAmount: 850, ptBalance: 0, expiryDate: '25-DEC-2026', status: 'ACTIVE', isExpiring: true, company: 'Eagle Fitness', branch: 'Wukair', qid: '28807190021', dob: '1988-07-19', email: 'tariq.mansoor@mail.qa', country: 'Qatar', landmark: 'Al Wakrah Hospital', zone: '90', streetNo: '3', streetName: 'Hospital Blvd', flatNo: '204', buildingNo: '14', buildingName: 'Al Mansoor Plaza', floorNo: '2', age: 38, height: '181', weight: '86', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-13', registration: '15-SEP-2026', fingerId: 'F-8910', code: 'EG-08910', name: 'YOUSEF AL-DOSARI', mobile: '55901122', gender: 'Male', packageAmount: 450, paidAmount: 450, balance: 0, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '02-NOV-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29501083391', dob: '1995-01-08', email: 'yousef.dosari@mail.qa', country: 'Qatar', landmark: 'Ezdan 24', zone: '91', streetNo: '44', streetName: 'Ezdan Loop', flatNo: '7', buildingNo: '24', buildingName: 'Ezdan 24', floorNo: '1', age: 31, height: '176', weight: '77', emailNotify: false, smsNotify: true, biometricBlocked: true, frozenDays: 0, avatar: '' },
    { id: 'cust-14', registration: '04-AUG-2026', fingerId: 'F-8744', code: 'EG-08744', name: 'HAMAD AL-NAIMI', mobile: '33489012', gender: 'Male', packageAmount: 650, paidAmount: 400, balance: 250, ptJoin: 'N/A', trainer: 'N/A', ptExpiry: 'N/A', ptInvoiceNo: 'N/A', ptAmount: 0, ptBalance: 0, expiryDate: '04-OCT-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29305227190', dob: '1993-05-22', email: 'hamad.naimi@mail.qa', country: 'Qatar', landmark: 'Al Wakrah Metro', zone: '90', streetNo: '19', streetName: 'Metro Link Rd', flatNo: '501', buildingNo: '6', buildingName: 'Metro Tower', floorNo: '5', age: 33, height: '178', weight: '80', emailNotify: true, smsNotify: false, biometricBlocked: false, frozenDays: 0, avatar: '' },
    { id: 'cust-15', registration: '11-JUL-2026', fingerId: 'F-8612', code: 'EG-08612', name: 'OMAR HASSAN', mobile: '77412209', gender: 'Male', packageAmount: 1400, paidAmount: 400, balance: 1000, ptJoin: '11-JUL-2026', trainer: 'THASBIL', ptExpiry: '11-AUG-2026', ptInvoiceNo: '10841', ptAmount: 600, ptBalance: 0, expiryDate: '11-OCT-2026', status: 'INACTIVE', company: 'Eagle Fitness', branch: 'Wukair', qid: '29112031984', dob: '1991-12-03', email: 'omar.hassan@mail.qa', country: 'Egypt', landmark: 'Doha Central', zone: '91', streetNo: '50', streetName: 'Al Khaleej St', flatNo: '9', buildingNo: '15', buildingName: 'Khaleej Court', floorNo: '3', age: 35, height: '183', weight: '88', emailNotify: true, smsNotify: true, biometricBlocked: false, frozenDays: 0, avatar: '' },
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
        return Object.assign({}, JSON.parse(raw), profile);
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
    TRAINER_PROFILES,
    BRANCH_SNAPSHOTS,
    CUSTOMERS_DATASET,
    INVOICES_DATASET,
    PNL_DATASET,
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
