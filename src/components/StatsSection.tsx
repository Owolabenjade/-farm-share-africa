import StatCard from "@/components/StatCard";
import { stats } from "@/data/mockData";

const StatsSection = () => (
  <section className="py-12 border-y border-border bg-card/50">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatCard value={stats.totalInvestors} label="Investors" suffix="+" />
        <StatCard value={stats.totalFarmsListed} label="Farms Listed" />
        <StatCard value={stats.totalFunded / 1000} label="Total Funded" prefix="$" suffix="K" />
        <StatCard value={stats.avgROI} label="Avg. ROI" suffix="%" />
      </div>
    </div>
  </section>
);

export default StatsSection;
