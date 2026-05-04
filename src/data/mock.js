export const MOCK_CLIENTS = [
  {
    id: '1',
    name: 'Ananya Rao',
    plan: 'Premium Nutrition',
    status: 'Active',
    lastActivity: '2h ago',
  },
  {
    id: '2',
    name: 'Rohit Mehta',
    plan: 'Weight Management',
    status: 'Pending',
    lastActivity: '1d ago',
  },
  {
    id: '3',
    name: 'Neha Kapoor',
    plan: 'Therapeutic Diet',
    status: 'Completed',
    lastActivity: '3d ago',
  },
]

export const REVENUE_CHART = [
  { month: 'Jan', revenue: 42000 },
  { month: 'Feb', revenue: 38500 },
  { month: 'Mar', revenue: 51000 },
  { month: 'Apr', revenue: 47800 },
  { month: 'May', revenue: 56200 },
  { month: 'Jun', revenue: 60400 },
]

export const MOCK_PAYMENTS = [
  {
    id: 'rzp_A1',
    client: 'Ananya Rao',
    amount: '₹12,499',
    status: 'Captured',
    method: 'Razorpay',
    date: '2026-04-28',
  },
  {
    id: 'rzp_A2',
    client: 'Rohit Mehta',
    amount: '₹8,999',
    status: 'Captured',
    method: 'Razorpay',
    date: '2026-04-26',
  },
]

export const MOCK_APPOINTMENTS = [
  { id: 'a1', title: 'Follow-up — Ananya', date: '2026-05-02', time: '10:30', status: 'Pending' },
  { id: 'a2', title: 'Initial consult — Rohit', date: '2026-05-02', time: '14:00', status: 'Completed' },
  { id: 'a3', title: 'Plan review — Neha', date: '2026-05-03', time: '11:15', status: 'Pending' },
]
