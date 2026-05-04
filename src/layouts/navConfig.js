import {
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileUp,
  LayoutDashboard,
  Mail,
  Newspaper,
  Settings,
  Shield,
  TrendingUp,
  Users,
} from 'lucide-react'

export const ADMIN_NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/clients', label: 'Clients', icon: Users },
  { to: '/admin/plans', label: 'Plans Management', icon: ClipboardList },
  { to: '/admin/reports', label: 'Reports Upload', icon: FileUp },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/users', label: 'Users Management', icon: Shield },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export const RECEPTIONIST_NAV = [
  { to: '/receptionist/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/receptionist/clients', label: 'Clients', icon: Users },
  { to: '/receptionist/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/receptionist/plans', label: 'Plan Tracking', icon: TrendingUp },
  { to: '/receptionist/notifications', label: 'Notifications', icon: Mail },
  { to: '/receptionist/blogs', label: 'Blogs / Content', icon: Newspaper },
  { to: '/receptionist/calendar', label: 'Calendar', icon: CalendarDays },
]

export const CLIENT_NAV = [
  { to: '/client/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/client/plans', label: 'My Plans', icon: ClipboardList },
  { to: '/client/health', label: 'Health Form', icon: ClipboardList },
  { to: '/client/reports', label: 'Reports', icon: FileUp },
  { to: '/client/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/client/payments', label: 'Payments', icon: CreditCard },
]
