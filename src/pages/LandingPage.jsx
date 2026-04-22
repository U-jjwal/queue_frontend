import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Smartphone, Building2, ArrowRight, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col relative overflow-hidden transition-colors duration-500">
      {/* Animated Background */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-500/20 dark:bg-brand-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-pink-500/20 dark:bg-pink-600/20 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-xl font-black text-white">Q</span>
          </div>
          <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">QueueX</span>
        </div>
        
        <div className="flex items-center gap-4">
          <Link to="/user/login" className="hidden sm:block text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">
            User Login
          </Link>
          <Link to="/admin/login" className="hidden sm:block text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">
            Business Login
          </Link>
          <Link to="/user/register" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-full font-semibold hover:scale-105 active:scale-95 transition-all shadow-lg">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 text-center mt-12 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 font-semibold px-4 py-1.5 rounded-full mb-6 border border-brand-500/20"
        >
          ✨ The Future of Waiting is Here
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tight max-w-4xl leading-tight mb-6"
        >
          Never stand in a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-pink-500">physical queue</span> again.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10"
        >
          Join queues remotely from your smartphone, track your live position, and arrive exactly when it's your turn. Perfect for hospitals, banks, and retail.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/user/register" className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-brand-500/25 hover:shadow-2xl hover:-translate-y-1 transition-all">
            Join as a User <ArrowRight size={20} />
          </Link>
          <Link to="/admin/register" className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
            <Building2 size={20} /> Register Business
          </Link>
        </motion.div>
      </main>

      {/* Features Section */}
      <section className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md py-24 relative z-10 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">Why Choose QueueX?</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">We streamline the waiting experience for both customers and businesses with real-time updates and smart routing.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Smartphone className="text-brand-500" size={32} />}
              title="Remote Queuing"
              description="Join lines from anywhere. Get a digital token on your phone and relax until it's your turn."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Clock className="text-pink-500" size={32} />}
              title="Live Time Estimates"
              description="Our smart algorithms calculate real-time wait times so you know exactly when to arrive."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Zap className="text-amber-500" size={32} />}
              title="Boost Business"
              description="Improve customer satisfaction, eliminate crowded waiting rooms, and manage staff efficiently."
              delay={0.3}
            />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 py-8 border-t border-slate-200 dark:border-slate-800 text-center relative z-10">
        <p className="text-slate-500 dark:text-slate-400 text-sm">© 2026 QueueX Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-brand-500/10 hover:border-brand-500/30 transition-all group"
    >
      <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
