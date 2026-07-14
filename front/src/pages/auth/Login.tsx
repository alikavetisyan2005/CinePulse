import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useLogin, type loginData } from "./hooks/useLogin";
import logo from "../../assets/5335070769094007126.jpg";
import { AuthBackground } from "./components/AuthBackground";
import { AuthSlidePanel } from "./components/AuthSlidePanel";
import { SocialLoginButtons } from "./components/SocialLoginButtons";

type LoginResponse = { token: string; user: { id: number; email: string; role: string } };

export const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginData>();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();

  const onSubmit = (data: loginData) => {
    mutate(
      { email: data.email, password: data.password },
      {
        onSuccess: (data: LoginResponse) => {
          localStorage.setItem("token", data.token);
          navigate(data.user.role === "ADMIN" ? "/admin" : "/");
        },
      },
    );
  };

  return (
    <div className="relative min-h-screen w-full bg-[#05070C] text-white flex items-center justify-center p-4 md:p-8 overflow-hidden font-sans select-none">
      <AuthBackground />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl min-h-[660px] h-auto md:h-[80vh] max-h-[760px] bg-[#0E121A]/90 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col md:flex-row overflow-hidden"
      >
        {/* Left Panel */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="w-full md:w-[40%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#080B11] border-b md:border-b-0 md:border-r border-white/5 relative z-10"
        >
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#800517] to-[#E27676] flex items-center justify-center shadow-[0_0_12px_rgba(205,92,92,0.35)]">
              <img src={logo} alt="CinePulse logo" className="rounded-xl" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">CinePulse</span>
          </div>

          <div className="my-auto py-2">
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-white tracking-tight mb-1.5">Welcome Back</h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-medium">Sign in to continue</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Email Address</label>
                {errors.email && <span className="text-red-500 text-xs">{errors.email.message as string}</span>}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200"><Mail size={16} /></div>
                  <input
                    type="email"
                    {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" } })}
                    placeholder="name@example.com"
                    className="w-full pl-11 pr-4 py-2.5 bg-[#121620] border border-white/5 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200"><Lock size={16} /></div>
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", { required: "Password is required" })}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-2.5 bg-[#121620] border border-white/5 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-500 hover:text-white transition-colors duration-200">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold pt-1">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="sr-only" />
                  <span className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${rememberMe ? "bg-[#800517] border-[#800517] text-white shadow-[0_0_6px_rgba(205,92,92,0.4)]" : "border-white/10 bg-[#121620] group-hover:border-[#800517]/50"}`}>
                    {rememberMe && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className="text-zinc-400 group-hover:text-zinc-300 transition-colors">Remember me</span>
                </label>
                <a href="#forgot" className="text-zinc-400 hover:text-[#800517] transition-colors duration-200">Forgot Password?</a>
              </div>

              <motion.button disabled={isPending} type="submit" whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
                className="w-full py-3 px-4 bg-white text-zinc-950 font-bold rounded-xl shadow-[0_4px_12px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(205,92,92,0.45)] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer mt-3"
              >
                <span>Sign In</span><ArrowRight size={14} />
              </motion.button>
            </form>

            <SocialLoginButtons variant="login" />
          </div>

          <div className="text-center text-xs sm:text-sm text-zinc-400 mt-5 md:mt-0 font-medium">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#800517] font-bold hover:underline transition-all">Sign Up</Link>
          </div>
        </motion.div>

        <AuthSlidePanel />
      </motion.div>
    </div>
  );
};
