export const DEPARTMENTS = [
  { value: 'eng', label: 'Engineering' },
  { value: 'hr',  label: 'Human Resources' },
  { value: 'fin', label: 'Finance' },
  { value: 'ops', label: 'Operations' },
  { value: 'mkt', label: 'Marketing' },
  { value: 'edu', label: 'Academics' },
];

export const ROLES = [
  { value: 'admin',   label: 'Admin' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'staff',   label: 'Staff' },
  { value: 'student', label: 'Student' },
  { value: 'parent',  label: 'Parent' },
  { value: 'hr',      label: 'HR Manager' },
];

export const SKILLS_LIST = [
  { value: 'js',    label: 'JavaScript' },
  { value: 'py',    label: 'Python' },
  { value: 'react', label: 'React' },
  { value: 'node',  label: 'Node.js' },
  { value: 'sql',   label: 'SQL' },
  { value: 'excel', label: 'Excel' },
];

export const CITIES = [
  { value: 'del', label: 'Delhi' },
  { value: 'mum', label: 'Mumbai' },
  { value: 'blr', label: 'Bengaluru' },
  { value: 'hyd', label: 'Hyderabad' },
  { value: 'che', label: 'Chennai' },
  { value: 'pun', label: 'Pune' },
  { value: 'kol', label: 'Kolkata' },
  { value: 'ahm', label: 'Ahmedabad' },
];

const NAMES = [
  'Priya Sharma','Arjun Mehta','Sneha Patel','Rahul Singh','Ananya Iyer',
  'Vikram Nair','Kavita Reddy','Rohan Gupta','Meera Joshi','Aditya Kumar',
];

export const sampleStudents = Array.from({ length: 52 }, (_, i) => ({
  id: i + 1,
  name: NAMES[i % 10],
  rollNo: `2024${String(i + 1).padStart(3, '0')}`,
  class: ['10-A','10-B','11-A','11-B','12-A'][i % 5],
  status: ['Active','Active','Active','Inactive','Active'][i % 5],
  fee: i % 3 === 0 ? 'Pending' : 'Paid',
  score: Math.floor(70 + Math.random() * 30),
  joinDate: `${2024 - (i % 3)}-${String((i % 12) + 1).padStart(2,'0')}-01`,
}));

const LEAD_NAMES = ['Rajesh Kumar','Sunita Verma','Amit Shah','Pooja Malhotra','Deepak Jain'];

export const sampleLeads = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  name: LEAD_NAMES[i % 5],
  phone: `+91 9${String(800000000 + i * 12345).slice(0, 9)}`,
  course: ['B.Tech','MBA','B.Com','BCA','M.Tech'][i % 5],
  status: ['new','contacted','qualified','converted','lost'][i % 5],
  source: ['Website','Referral','Social Media','Walk-in','Newspaper'][i % 5],
  date: `2025-${String((i % 12) + 1).padStart(2,'0')}-${String((i % 28) + 1).padStart(2,'0')}`,
}));

export const CHART_MONTHLY = [
  { label: 'Jan', value: 145 }, { label: 'Feb', value: 189 },
  { label: 'Mar', value: 203 }, { label: 'Apr', value: 178 },
  { label: 'May', value: 234 }, { label: 'Jun', value: 267 },
  { label: 'Jul', value: 198 }, { label: 'Aug', value: 312 },
  { label: 'Sep', value: 287 }, { label: 'Oct', value: 341 },
  { label: 'Nov', value: 298 }, { label: 'Dec', value: 376 },
];

export const ENQ_BY_COURSE = [
  { label: 'B.Tech', value: 145 },
  { label: 'MBA',    value: 98  },
  { label: 'B.Com',  value: 67  },
  { label: 'BCA',    value: 54  },
  { label: 'M.Tech', value: 41  },
];
