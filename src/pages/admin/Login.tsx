import React, { useState, useEffect } from 'react';
import { Lock, User, AlertCircle, ArrowRight } from 'lucide-react';

interface LoginProps {
  navigate: (path: string) => void;
}

export const Login: React.FC<LoginProps> = ({ navigate }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // If already logged in, bypass
    if (localStorage.getItem('pulse_admin_logged_in') === 'true') {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Demo admin credentials
    if (username.trim() === 'admin' && password.trim() === 'admin123') {
      localStorage.setItem('pulse_admin_logged_in', 'true');
      // Trigger event for Navbar live detection
      window.dispatchEvent(new Event('storage'));
      navigate('/admin');
    } else {
      setError('Invalid admin credentials. Use admin / admin123.');
    }
  };

  return (
    <div className="bg-brand-black min-h-[90vh] text-white flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
          alt="Gym details"
          className="w-full h-full object-cover opacity-10 grayscale scale-105"
        />
        <div className="absolute inset-0 bg-brand-black/90" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-brand-charcoal border border-brand-border p-8 rounded-none shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-brand-neon/5 border border-brand-neon/20 rounded-full mb-3 text-brand-neon">
            <Lock size={28} className="animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight">ADMIN SECURE SIGN-IN</h2>
          <p className="text-xs text-brand-grey mt-1">Authorized store management dashboard entry.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-xs p-3 mb-6 flex items-start space-x-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">
              USERNAME
            </label>
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-grey" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-brand-black border border-brand-border px-11 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                placeholder="Enter admin username (admin)"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">
              PASSWORD
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-grey" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-brand-black border border-brand-border px-11 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                placeholder="Enter password (admin123)"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_10px_rgba(124,255,59,0.2)] mt-6"
          >
            <span>SIGN IN TO PORTAL</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-8 border-t border-brand-border/60 pt-4 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-[10px] font-black text-brand-grey hover:text-brand-neon uppercase tracking-widest"
          >
            ← RETURN TO WEBSITE
          </button>
        </div>
      </div>
    </div>
  );
};
