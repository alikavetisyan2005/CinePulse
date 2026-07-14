import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type StatItem = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  detail?: string;
};

type StatsCardsProps = {
  stats: StatItem[];
};

export const StatsCards = ({ stats }: StatsCardsProps) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  return (
    <motion.div className="stats-grid" variants={containerVariants}>
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="stat-card glass-card"
          whileHover={{ y: -3, transition: { duration: 0.2 } }}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-detail">{stat.detail}</div>
        </motion.div>
      ))}
    </motion.div>
  );
};
