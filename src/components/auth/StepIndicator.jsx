import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function StepIndicator({ currentStep, totalSteps, steps = [] }) {
    return (
        <div className="w-full mb-8">
            {/* Progress Bar */}
            <div className="relative h-2 bg-gray-100 rounded-full mb-8 overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                />
            </div>

            {/* Steps Labels (Optional) */}
            {steps.length > 0 && (
                <div className="flex justify-between relative">
                    {steps.map((step, index) => {
                        const stepNum = index + 1
                        const isCompleted = stepNum < currentStep
                        const isCurrent = stepNum === currentStep


                        return (
                            <div key={index} className="flex flex-col items-center relative z-10">
                                <motion.div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors duration-300
                                        ${isCompleted ? 'bg-primary border-primary text-white' :
                                            isCurrent ? 'bg-white border-primary text-primary' :
                                                'bg-white border-gray-200 text-gray-300'}`}
                                    initial={false}
                                    animate={{ scale: isCurrent ? 1.1 : 1 }}
                                >
                                    {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
                                </motion.div>
                                <span className={`text-xs mt-2 font-medium hidden sm:block
                                    ${isCurrent ? 'text-primary' : 'text-gray-400'}`}>
                                    {step}
                                </span>
                            </div>
                        )
                    })}

                    {/* Connecting Lines for Labels */}
                    <div className="absolute top-4 left-0 w-full h-[2px] bg-gray-100 -z-0 hidden sm:block" />
                </div>
            )}
        </div>
    )
}
