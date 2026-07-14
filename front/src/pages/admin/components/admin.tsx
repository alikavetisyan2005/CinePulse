import { motion, type Variants } from "framer-motion";
import {
  DollarSign,
  Users,
  Film,
  CalendarDays,
  Plus,
  BarChart3,
} from "lucide-react";
import "./AdminDashboard.css";
import { useGetMovies } from "./hooks/use-get-movies";
import { useGetUsers } from "./hooks/use-get-users";
import { Link } from "react-router-dom";
import { useGetScreeningsHook } from "./screenings/hooks/use-get-screenings-hook";
import { StatsCards } from "./StatsCards";
import { QuickActionsPanel } from "./QuickActionsPanel";
import { PopularMoviesTable } from "./PopularMoviesTable";

export const Admin = () => {
  const { data: users = [] } = useGetUsers();
  const { data: movies = [] } = useGetMovies();
  const { data: screenings = [] } = useGetScreeningsHook();

  const stats = [
    {
      label: "Total Amount",
      value: "$284,520",
      icon: DollarSign,
      detail: "vs last month",
    },
    { label: "Users", value: users.length, icon: Users },
    { label: "Movies Listed", value: movies.length, icon: Film, detail: "in catalog" },
    { label: "Screenings", value: screenings.length, icon: CalendarDays, detail: "across theaters" },
  ];

  const quickActions = [
    { label: "Add Movie", icon: Plus, description: "Add a new title to the catalog", link: "/admin/movies/add" },
    { label: "Schedule Screening", icon: CalendarDays, link: "screenings/add", description: "Create a new showtime" },
    { label: "Manage Users", icon: Users, description: "View and manage accounts", link: "/admin/users" },
    { label: "View Reports", icon: BarChart3, description: "Analytics & insights" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeInOut" } },
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      className="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ── Header ── */}
      <motion.div className="dashboard-header" variants={itemVariants}>
        <div>
          <h1 className="dashboard-title">
            Welcome back, <span className="text-gradient-ruby">Admin</span>
          </h1>
          <p className="dashboard-subtitle">{today}</p>
        </div>
        <motion.button
          className="dashboard-cta"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={16} />
          <Link to={"movies/add"}>Add Movie</Link>
        </motion.button>
      </motion.div>

      <StatsCards stats={stats} />
      <QuickActionsPanel actions={quickActions} />
      <PopularMoviesTable movies={movies} />
    </motion.div>
  );
};
