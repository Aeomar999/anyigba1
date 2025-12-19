import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export function Checkbox({ checked, onChange, label, id, error, className = '' }) {
    return (
        <div className={`flex items-start gap-3 ${className}`}>
            <div className="relative flex items-center mt-0.5">
                <input
                    type="checkbox"
                    id={id}
                    checked={checked}
                    onChange={onChange}
                    className="peer sr-only" // Hide default checkbox
                />
                <motion.div
                    className={`w-5 h-5 border-2 rounded-md flex items-center justify-center cursor-pointer transition-colors
                        ${checked ? 'bg-primary border-primary' : 'bg-white border-gray-300 hover:border-primary'}
                        ${error ? 'border-red-500' : ''}
                    `}
                    onClick={() => document.getElementById(id).click()}
                    whileTap={{ scale: 0.9 }}
                >
                    <motion.div
                        initial={false}
                        animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    </motion.div>
                </motion.div>
            </div>
            {label && (
                <div className="flex-1">
                    <label
                        htmlFor={id}
                        className={`text-sm cursor-pointer select-none ${error ? 'text-red-600' : 'text-gray-700'}`}
                    >
                        {label}
                    </label>
                    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                </div>
            )}
        </div>
    )
}
