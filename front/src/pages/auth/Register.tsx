import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useRegiter } from "./hooks/useRegister";
import type { registerdata } from "./types/register";
import logo from "../../assets/5335070769094007126.jpg";
import { AuthBackground } from "./components/AuthBackground";
import { AuthSlidePanel } from "./components/AuthSlidePanel";
import { SocialLoginButtons } from "./components/SocialLoginButtons";

export const Register: React.FC = () => {
  const { mutate, isPending } = useRegiter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<registerdata>();

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const passwordRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  const isFormTopInView = useInView(formTopRef, { once: true, amount: 0.3 });
  const isEmailInView = useInView(emailRef, { once: true, amount: 0.3 });
  const isNameInView = useInView(nameRef, { once: true, amount: 0.3 });
  const isPasswordInView = useInView(passwordRef, { once: true, amount: 0.3 });
  const isActionsInView = useInView(actionsRef, { once: true, amount: 0.3 });
  const isSocialInView = useInView(socialRef, { once: true, amount: 0.3 });

  const scrollFadeIn = (inView: boolean, delay: number = 0) => ({
    opacity: inView ? 1 : 0,
    y: inView ? 0 : 18,
    transition: { duration: 0.5, ease: "easeOut" as const, delay },
  });

  const navigate = useNavigate();
  const onSubmit = (data: registerdata) => {
    mutate(
      { name: data.name, email: data.email, password: data.password },
      { onSuccess: () => navigate("/login") },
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
          className="w-full md:w-[40%] flex flex-col bg-[#080B11] border-b md:border-b-0 md:border-r border-white/5 relative z-10"
        >
          {/* Logo */}
          <div className="flex items-center space-x-3 p-6 sm:p-8 lg:p-10 pb-0 flex-shrink-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#800517] to-[#E27676] flex items-center justify-center shadow-[0_0_12px_rgba(205,92,92,0.35)]">
              <img src={logo} alt="CinePulse logo" className="rounded-xl" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              CinePulse
            </span>
          </div>

          {/* Scrollable Form */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-6 sm:px-8 lg:px-10 py-4 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style>{`.register-scroll-hide::-webkit-scrollbar { display: none; }`}</style>
            <div className="register-scroll-hide">
              <motion.div ref={formTopRef} animate={scrollFadeIn(isFormTopInView)} className="mb-6">
                <h2 className="text-2xl font-extrabold text-white tracking-tight mb-1.5">Get Started</h2>
                <p className="text-zinc-400 text-xs sm:text-sm font-medium">Sign up to continue</p>
              </motion.div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <motion.div ref={emailRef} animate={scrollFadeIn(isEmailInView)} className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Email Address</label>
                  {errors.email && <span className="text-red-500 text-xs">{errors.email.message as string}</span>}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
                      <Mail size={16} />
                    </div>
                    <input
                      {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" } })}
                      type="email"
                      placeholder="name@example.com"
                      className="w-full pl-11 pr-4 py-2.5 bg-[#121620] border border-white/5 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
                    />
                  </div>
                </motion.div>

                <motion.div ref={nameRef} animate={scrollFadeIn(isNameInView)} className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Name</label>
                  {errors.name && <span className="text-red-500 text-xs">{errors.name.message as string}</span>}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
                      <User size={16} />
                    </div>
                    <input
                      {...register("name", { required: "Name is required" })}
                      type="text"
                      placeholder="John"
                      className="w-full pl-11 pr-4 py-2.5 bg-[#121620] border border-white/5 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
                    />
                  </div>
                </motion.div>

                <motion.div ref={passwordRef} animate={scrollFadeIn(isPasswordInView)} className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Password</label>
                  {errors.password && <span className="text-red-500 text-xs">{errors.password.message as string}</span>}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
                      <Lock size={16} />
                    </div>
                    <input
                      {...register("password", { required: "Password is required", minLength: 6 })}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-2.5 bg-[#121620] border border-white/5 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-500 hover:text-white transition-colors duration-200"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </motion.div>

                <motion.div ref={actionsRef} animate={scrollFadeIn(isActionsInView)}>
                  <div className="flex items-center justify-between text-xs font-semibold pt-1">
                    <label className="flex items-center space-x-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                      />
                      <span className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${rememberMe ? "bg-[#800517] border-[#800517] text-white shadow-[0_0_6px_rgba(205,92,92,0.4)]" : "border-white/10 bg-[#121620] group-hover:border-[#800517]/50"}`}>
                        {rememberMe && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      <span className="text-zinc-400 group-hover:text-zinc-300 transition-colors">Remember me</span>
                    </label>
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isPending}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="w-full py-3 px-4 bg-white text-zinc-950 font-bold rounded-xl shadow-[0_4px_12px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(205,92,92,0.45)] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer mt-3"
                  >
                    <span>Sign Up</span>
                    <ArrowRight size={14} />
                  </motion.button>
                </motion.div>
              </form>

              <motion.div ref={socialRef} animate={scrollFadeIn(isSocialInView)}>
                <SocialLoginButtons variant="register" />
              </motion.div>
            </div>
          </div>

          <div className="text-center text-xs sm:text-sm text-zinc-400 p-6 sm:p-8 lg:p-10 pt-0 flex-shrink-0 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-[#800517] font-bold hover:underline transition-all">
              Sign In
            </Link>
          </div>
        </motion.div>

        <AuthSlidePanel />
      </motion.div>
    </div>
  );
};
