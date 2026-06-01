import { motion } from 'motion/react';
import { User, Target, Moon, Info, ChevronRight } from 'lucide-react';
import { GlassCard } from '@/app/components/GlassCard';
import { WaveBackground } from '@/app/components/WaveBackground';
import * as Switch from '@radix-ui/react-switch';
import { useState } from 'react';

export function Profile() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="relative min-h-full px-5 pt-12 pb-8">
      <WaveBackground />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-3xl font-extralight text-gray-800 mb-2">Profile</h1>
        <p className="text-gray-600">Manage your settings and goals</p>
      </motion.div>

      {/* Profile Card */}
      <GlassCard className="mb-6 text-center" transition={{ delay: 0.1 }}>
        <motion.div
          className="relative w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
        >
          <User className="w-12 h-12 text-white" />
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 opacity-0"
            animate={{
              opacity: [0, 0.3, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">Alex Johnson</h2>
        <p className="text-gray-600">alex@example.com</p>
      </GlassCard>

      {/* Daily Goal Setting */}
      <GlassCard className="mb-6" transition={{ delay: 0.2 }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Daily Goal</h3>
              <p className="text-sm text-gray-600">Set your water target</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-semibold text-cyan-600">2.5L</div>
          </div>
        </div>
        <div className="flex gap-2">
          {[2000, 2500, 3000, 3500].map((amount) => (
            <button
              key={amount}
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100 border border-cyan-200 text-sm font-medium text-gray-700 transition-all"
            >
              {amount / 1000}L
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Settings */}
      <GlassCard className="mb-6" transition={{ delay: 0.3 }}>
        <h3 className="font-semibold text-gray-800 mb-4">Settings</h3>
        
        <div className="flex items-center justify-between py-3 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-gray-600" />
            <span className="text-gray-800">Dark Mode</span>
          </div>
          <Switch.Root
            checked={darkMode}
            onCheckedChange={setDarkMode}
            className="relative w-14 h-8 rounded-full bg-gray-300 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-indigo-500 transition-colors outline-none cursor-pointer"
          >
            <Switch.Thumb className="block w-6 h-6 bg-white rounded-full shadow-lg transition-transform duration-200 translate-x-1 data-[state=checked]:translate-x-7" />
          </Switch.Root>
        </div>

        <button className="flex items-center justify-between w-full py-3 border-b border-gray-200 hover:bg-gray-50 -mx-6 px-6 transition-colors">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-gray-600" />
            <span className="text-gray-800">About</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </GlassCard>

      {/* Version Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-gray-500"
      >
        Version 1.0.0
      </motion.div>
    </div>
  );
}
