import { Home, TrendingUp, Bell, User } from 'lucide-react';
import { NavLink } from 'react-router';
import { motion } from 'motion/react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/stats', icon: TrendingUp, label: 'Stats' },
  { path: '/reminders', icon: Bell, label: 'Reminders' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white/80 backdrop-blur-xl border-t border-white/40 shadow-lg">
      <div className="flex items-center justify-around px-4 py-3">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink key={path} to={path} end={path === '/'}>
            {({ isActive }) => (
              <motion.button
                className="relative flex flex-col items-center gap-1 px-4 py-2"
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    color: isActive ? '#06b6d4' : '#64748b',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Icon className="w-6 h-6" />
                </motion.div>
                <motion.span
                  className="text-xs"
                  animate={{
                    color: isActive ? '#06b6d4' : '#64748b',
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {label}
                </motion.span>
                {isActive && (
                  <motion.div
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-500"
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
