import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Droplet, Coffee, Wine, Milk } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';

interface AddWaterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (amount: number, type: string) => void;
}

const drinkTypes = [
  { id: 'water', label: 'Water', icon: Droplet, color: 'bg-cyan-500' },
  { id: 'coffee', label: 'Coffee', icon: Coffee, color: 'bg-amber-700' },
  { id: 'tea', label: 'Tea', icon: Wine, color: 'bg-green-600' },
  { id: 'juice', label: 'Juice', icon: Milk, color: 'bg-orange-500' },
];

export function AddWaterModal({ isOpen, onClose, onAdd }: AddWaterModalProps) {
  const [selectedType, setSelectedType] = useState('water');
  const [amount, setAmount] = useState([250]);

  const handleAdd = () => {
    onAdd(amount[0], selectedType);
    onClose();
    setAmount([250]);
    setSelectedType('water');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white/95 backdrop-blur-xl rounded-t-[2rem] shadow-2xl z-50 p-6 pb-8"
          >
            {/* Handle */}
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Add Drink</h3>

            {/* Drink type selector */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-3">Select drink type</p>
              <div className="grid grid-cols-4 gap-3">
                {drinkTypes.map(({ id, label, icon: Icon, color }) => (
                  <motion.button
                    key={id}
                    onClick={() => setSelectedType(id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                      selectedType === id
                        ? 'border-cyan-500 bg-cyan-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className={`${color} p-3 rounded-xl text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-gray-700">{label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Amount slider */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-600">Amount</p>
                <span className="text-2xl font-semibold text-cyan-600">{amount[0]} ml</span>
              </div>
              <Slider.Root
                className="relative flex items-center select-none w-full h-5"
                value={amount}
                onValueChange={setAmount}
                max={1000}
                min={50}
                step={50}
              >
                <Slider.Track className="bg-gray-200 relative flex-1 rounded-full h-2">
                  <Slider.Range className="absolute bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb
                  className="block w-8 h-8 bg-white shadow-lg rounded-full border-4 border-cyan-500 hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200 transition-all"
                  aria-label="Amount"
                />
              </Slider.Root>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>50ml</span>
                <span>1000ml</span>
              </div>
            </div>

            {/* Add button */}
            <motion.button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.02 }}
            >
              Add {amount[0]} ml
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
