import { MetricsCard } from "@/components/dashboard/MetricsCard";
import { ComplaintStatusChart } from "@/components/dashboard/ComplaintStatusChart";
import { RecentComplaints } from "@/components/dashboard/RecentComplaints";
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Users,
  Building2
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Municipal complaints management overview</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Total Complaints"
          value="195"
          description="Active complaints in system"
          icon={FileText}
          trend={{ value: 12, isPositive: true }}
        />
        <MetricsCard
          title="Pending Actions"
          value="75"
          description="Requires immediate attention"
          icon={Clock}
          variant="warning"
          trend={{ value: -5, isPositive: false }}
        />
        <MetricsCard
          title="Resolved This Month"
          value="120"
          description="Successfully completed"
          icon={CheckCircle}
          variant="success"
          trend={{ value: 23, isPositive: true }}
        />
        <MetricsCard
          title="Critical Issues"
          value="8"
          description="High priority complaints"
          icon={AlertTriangle}
          variant="destructive"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricsCard
          title="Active Departments"
          value="12"
          description="Currently handling complaints"
          icon={Building2}
        />
        <MetricsCard
          title="Field Workers"
          value="45"
          description="Available for assignments"
          icon={Users}
        />
        <MetricsCard
          title="Avg Resolution Time"
          value="3.2 days"
          description="Average time to resolve"
          icon={Clock}
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ComplaintStatusChart />
        <RecentComplaints />
      </div>
    </div>
  );
}