import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Droplets, Zap, Target } from 'lucide-react';
import { CircularProgress } from '@/app/components/CircularProgress';
import { GlassCard } from '@/app/components/GlassCard';
import { WaveBackground } from '@/app/components/WaveBackground';
import { AddWaterModal } from '@/app/components/AddWaterModal';
import { toast } from 'sonner';

const quickAddAmounts = [150, 250, 350, 500];

export function Home() {
  const [totalIntake, setTotalIntake] = useState(1500);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dailyGoal = 2500;
  const progress = Math.min((totalIntake / dailyGoal) * 100, 100);

  const handleQuickAdd = (amount: number) => {
    setTotalIntake((prev) => Math.min(prev + amount, dailyGoal));
    toast.success(`Added ${amount}ml of water! 💧`);
  };

  const handleAddWater = (amount: number, type: string) => {
    setTotalIntake((prev) => Math.min(prev + amount, dailyGoal));
    const emoji = type === 'water' ? '💧' : type === 'coffee' ? '☕' : type === 'tea' ? '🍵' : '🧃';
    toast.success(`Added ${amount}ml of ${type}! ${emoji}`);
    
    if (totalIntake + amount >= dailyGoal) {
      setTimeout(() => {
        toast.success('🎉 Congrats! Daily goal achieved!', {
          duration: 5000,
        });
      }, 500);
    }
  };

  return (
    <div className="relative min-h-full px-5 pt-12 pb-8">
      <WaveBackground />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-3xl font-extralight text-gray-800 mb-2">Stay Hydrated</h1>
        <p className="text-gray-600">Keep track of your daily water intake</p>
      </motion.div>

      {/* Circular Progress */}
      <div className="flex justify-center mb-8">
        <CircularProgress progress={progress} />
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <GlassCard className="p-4" transition={{ delay: 0.1 }}>
          <Droplets className="w-6 h-6 text-cyan-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">{totalIntake}ml</div>
          <div className="text-xs text-gray-600">Today</div>
        </GlassCard>
        <GlassCard className="p-4" transition={{ delay: 0.2 }}>
          <Target className="w-6 h-6 text-blue-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">{dailyGoal}ml</div>
          <div className="text-xs text-gray-600">Goal</div>
        </GlassCard>
        <GlassCard className="p-4" transition={{ delay: 0.3 }}>
          <Zap className="w-6 h-6 text-purple-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">7</div>
          <div className="text-xs text-gray-600">Streak</div>
        </GlassCard>
      </div>

      {/* Quick Add */}
      <GlassCard className="mb-6" transition={{ delay: 0.4 }}>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Add</h3>
        <div className="grid grid-cols-4 gap-2">
          {quickAddAmounts.map((amount, index) => (
            <motion.button
              key={amount}
              onClick={() => handleQuickAdd(amount)}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100 border border-cyan-200 transition-all"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <Droplets className="w-5 h-5 text-cyan-600" />
              <span className="text-sm font-medium text-gray-700">{amount}ml</span>
            </motion.button>
          ))}
        </div>
      </GlassCard>

      {/* Floating Add Button */}
      <motion.button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full shadow-2xl flex items-center justify-center text-white z-30"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: 'spring' }}
      >
        <Plus className="w-8 h-8" />
      </motion.button>

      {/* Add Water Modal */}
      <AddWaterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddWater}
      />
    </div>
  );
}
