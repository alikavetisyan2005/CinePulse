import { motion } from "framer-motion";
import {
  Users as UsersIcon,
  Mail,
  UserCheck,
  Calendar,
  User,
  Trash2,
} from "lucide-react";
import { useGetUsers } from "../hooks/use-get-users";
import { useDeleteUserHook } from "../hooks/use-delete-user";
import { Skeleton } from "../Skeleton";

export const Users = () => {
  const { data: users, isLoading } = useGetUsers();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };
  const { mutate: deleteUser } = useDeleteUserHook();
  const handleRemove = (id: number) => {
    deleteUser(id);
  };

  return (
    <div className="min-h-full py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 border border-white/10">
              <UsersIcon size={16} />
              Users
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-white tracking-tight">
              All users
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400 mt-2">
              Manage and view all registered users with their profiles and
              roles.
            </p>
          </div>
        </div>

        {isLoading ? (
          <Skeleton type="user" count={4} />
        ) : users?.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {users.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="glass-card p-5 border border-white/10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.18)] hover:border-white/20 transition-all duration-200"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#800517]/20 to-[#1a1a2e]/20 flex-shrink-0 flex items-center justify-center">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={`${user.name} avatar`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const parent = e.currentTarget.parentElement;
                            if (parent) {
                              const icon = document.createElement("div");
                              icon.innerHTML =
                                '<svg class="w-8 h-8" style="color: #800517;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
                              parent.appendChild(icon);
                            }
                          }}
                        />
                      ) : (
                        <User size={32} className="text-[#800517]" />
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#800517]/10 text-[#ffdde0] border border-[#800517]/15 text-xs font-semibold">
                      #{user.id}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold text-white tracking-tight">
                      {user.name}
                    </h2>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300">
                      <UserCheck size={14} className="text-[#a8a8b3]" />
                      <span className="capitalize">{user.role}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Mail
                        size={14}
                        className="text-[#a8a8b3] flex-shrink-0"
                      />
                      <span className="truncate">{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Calendar
                        size={14}
                        className="text-[#a8a8b3] flex-shrink-0"
                      />
                      <span>{formatDate(user.createdAt)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(user.id)}
                    type="button"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-[#800517]/25 bg-[#800517]/10 px-4 py-2 text-sm font-semibold text-[#ffdde0] transition-all duration-200 hover:bg-[#800517]/20 hover:border-[#800517]/40"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 rounded-[24px] border border-white/10 text-center text-zinc-400">
            No users available yet.
          </div>
        )}
      </motion.div>
    </div>
  );
};
