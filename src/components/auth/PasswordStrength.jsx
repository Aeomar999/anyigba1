import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function PasswordStrength({ password }) {
    const [strength, setStrength] = useState(0)
    const [requirements, setRequirements] = useState([
        { id: 'length', label: 'At least 12 characters', met: false },
        { id: 'upper', label: 'Uppercase letter', met: false },
        { id: 'lower', label: 'Lowercase letter', met: false },
        { id: 'number', label: 'Number', met: false },
        { id: 'special', label: 'Special character', met: false },
    ])

    useEffect(() => {
        const newRequirements = [
            { id: 'length', label: 'At least 12 characters', met: password.length >= 12 },
            { id: 'upper', label: 'Uppercase letter', met: /[A-Z]/.test(password) },
            { id: 'lower', label: 'Lowercase letter', met: /[a-z]/.test(password) },
            { id: 'number', label: 'Number', met: /[0-9]/.test(password) },
            { id: 'special', label: 'Special character', met: /[^A-Za-z0-9]/.test(password) },
        ]

        setRequirements(newRequirements)

        const metCount = newRequirements.filter(r => r.met).length
        setStrength(metCount)
    }, [password])

    const getStrengthColor = () => {
        if (strength <= 2) return 'bg-red-500'
        if (strength <= 4) return 'bg-yellow-500'
        return 'bg-green-500'
    }

    const getStrengthLabel = () => {
        if (strength === 0) return ''
        if (strength <= 2) return 'Weak'
        if (strength <= 4) return 'Medium'
        return 'Strong'
    }

    if (!password) return null

    return (
        <div className="mt-3 space-y-3">
            {/* Progress Bar */}
            <div className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-gray-500">
                    <span>Password Strength</span>
                    <span className={
                        strength <= 2 ? 'text-red-500' :
                            strength <= 4 ? 'text-yellow-600' : 'text-green-600'
                    }>
                        {getStrengthLabel()}
                    </span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        className={`h-full ${getStrengthColor()}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(strength / 5) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Requirements List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {requirements.map((req) => (
                    <div
                        key={req.id}
                        className={`flex items-center gap-2 text-xs transition-colors duration-200 
                            ${req.met ? 'text-green-600' : 'text-gray-400'}`}
                    >
                        {req.met ? (
                            <Check className="w-3.5 h-3.5 flex-shrink-0" />
                        ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex-shrink-0" />
                        )}
                        <span>{req.label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
