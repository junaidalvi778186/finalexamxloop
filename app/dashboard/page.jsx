import DashboardClient from './DashboardClient';

// ensure runtime stays dynamic in dev
export const dynamic = 'force-dynamic';

export default function Dashboard() {
  return <DashboardClient />;
}
