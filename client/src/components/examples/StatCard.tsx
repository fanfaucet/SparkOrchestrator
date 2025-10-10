import StatCard from "../StatCard";
import { MessageSquare, Zap, Users, TrendingUp } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-background">
      <StatCard
        title="Total Conversations"
        value="2,847"
        description="+12% from last month"
        icon={MessageSquare}
      />
      <StatCard
        title="Tokens Used"
        value="1.2M"
        description="+8% from last month"
        icon={Zap}
      />
      <StatCard
        title="Active Users"
        value="892"
        description="+23% from last month"
        icon={Users}
      />
      <StatCard
        title="Response Time"
        value="1.2s"
        description="-15% faster"
        icon={TrendingUp}
      />
    </div>
  );
}
