import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

type ActionItem = {
  label: string;
  icon: LucideIcon;
  description: string;
  link?: string;
};

type QuickActionsPanelProps = {
  actions: ActionItem[];
};

export const QuickActionsPanel = ({ actions }: QuickActionsPanelProps) => {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  return (
    <motion.div variants={itemVariants}>
      <h2 className="section-title">Quick Actions</h2>
      <div className="quick-actions-grid">
        {actions.map((action) => {
          const content = (
            <>
              <div className="quick-action-icon">
                <action.icon size={20} />
              </div>
              <div className="quick-action-text">
                <span className="quick-action-label">{action.label}</span>
                <span className="quick-action-desc">
                  {action.description}
                </span>
              </div>
              <ArrowUpRight size={16} className="quick-action-arrow" />
            </>
          );

          return action.link ? (
            <motion.div
              key={action.label}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Link
                to={action.link}
                className="quick-action-card glass-card-interactive"
              >
                {content}
              </Link>
            </motion.div>
          ) : (
            <motion.button
              key={action.label}
              className="quick-action-card glass-card-interactive"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {content}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
