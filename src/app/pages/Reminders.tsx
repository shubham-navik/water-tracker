import { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Plus, Clock } from 'lucide-react';
import { GlassCard } from '@/app/components/GlassCard';
import * as Switch from '@radix-ui/react-switch';

interface Reminder {
  id: number;
  time: string;
  enabled: boolean;
  label: string;
}

const initialReminders: Reminder[] = [
  { id: 1, time: '08:00', enabled: true, label: 'Morning hydration' },
  { id: 2, time: '10:00', enabled: true, label: 'Mid-morning' },
  { id: 3, time: '12:00', enabled: false, label: 'Lunch time' },
  { id: 4, time: '15:00', enabled: true, label: 'Afternoon boost' },
  { id: 5, time: '18:00', enabled: true, label: 'Evening' },
  { id: 6, time: '20:00', enabled: false, label: 'Before bed' },
];

export function Reminders() {
  const [reminders, setReminders] = useState(initialReminders);

  const toggleReminder = (id: number) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
      )
    );
  };

  return (
    <div className="min-h-full px-5 pt-12 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-extralight text-gray-800 mb-2">Reminders</h1>
        <p className="text-gray-600">Never forget to stay hydrated</p>
      </motion.div>

      {/* Reminder List */}
      <div className="space-y-3">
        {reminders.map((reminder, index) => (
          <GlassCard
            key={reminder.id}
            className="flex items-center justify-between p-5"
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className={`p-3 rounded-2xl ${
                  reminder.enabled ? 'bg-cyan-500' : 'bg-gray-300'
                }`}
                animate={{
                  backgroundColor: reminder.enabled ? '#06b6d4' : '#d1d5db',
                }}
              >
                <Bell className="w-5 h-5 text-white" />
              </motion.div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-xl font-semibold text-gray-800">{reminder.time}</span>
                </div>
                <p className="text-sm text-gray-600">{reminder.label}</p>
              </div>
            </div>

            <Switch.Root
              checked={reminder.enabled}
              onCheckedChange={() => toggleReminder(reminder.id)}
              className="relative w-14 h-8 rounded-full bg-gray-300 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-cyan-500 data-[state=checked]:to-blue-500 transition-colors outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-6 h-6 bg-white rounded-full shadow-lg transition-transform duration-200 translate-x-1 data-[state=checked]:translate-x-7" />
            </Switch.Root>
          </GlassCard>
        ))}
      </div>

      {/* Add New Reminder Button */}
      <motion.button
        className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
        whileHover={{ scale: 1.02 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Plus className="w-5 h-5" />
        Add New Reminder
      </motion.button>
    </div>
  );
}
