import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Checkbox } from '../ui/Checkbox'
import StepIndicator from './StepIndicator'
import PasswordStrength from './PasswordStrength'

export default function BuyerRegistration() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Form State
    const [formData, setFormData] = useState({
        // Step 1: Basic Info
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        country: 'Ghana',
        termsAccepted: false,

        // Step 2: Verification
        otp: ['', '', '', '', '', ''],

        // Step 3: Profile
        locations: [],
        propertyTypes: [],
        budgetRange: '',
        timeline: '',
        newsletter: true,
        marketing: false
    })

    // Validation State
    const [errors, setErrors] = useState({})

    // Constants
    const LOCATIONS = ['Accra', 'Kumasi', 'Tema', 'Sekondi-Takoradi', 'Tamale', 'Cape Coast', 'Sunyani', 'Koforidua']
    const PROPERTY_TYPES = ['Residential Land', 'Commercial Land', 'Industrial Land', 'Agricultural Land', 'Mixed-use']
    const BUDGET_RANGES = ['$0 - $50,000', '$50,000 - $100,000', '$100,000 - $200,000', '$200,000 - $500,000', '$500,000+']
    const TIMELINES = ['0-3 months', '3-6 months', '6-12 months', '12+ months']

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))

        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }))
        }
    }

    const handleCheckboxChange = (name, checked) => {
        setFormData(prev => ({ ...prev, [name]: checked }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return
        const newOtp = [...formData.otp]
        newOtp[index] = value
        setFormData(prev => ({ ...prev, otp: newOtp }))

        // Auto-focus next input
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`).focus()
        }
    }

    const handleMultiSelect = (field, value) => {
        setFormData(prev => {
            const current = prev[field]
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value]
            return { ...prev, [field]: updated }
        })
    }

    // Validation Logic
    const validateStep1 = () => {
        const newErrors = {}
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
        if (!formData.email.trim()) newErrors.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'

        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'

        if (!formData.password) newErrors.password = 'Password is required'
        else if (formData.password.length < 12) newErrors.password = 'Password must be at least 12 characters'

        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'

        if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the Terms & Conditions'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep2 = () => {
        const otpString = formData.otp.join('')
        if (otpString.length !== 6) {
            setErrors({ otp: 'Please enter the complete 6-digit code' })
            return false
        }
        return true
    }

    const handleNext = async () => {
        if (step === 1) {
            if (!validateStep1()) return
            setIsLoading(true)
            // Simulate API call
            setTimeout(() => {
                setIsLoading(false)
                setStep(2)
            }, 1000)
        } else if (step === 2) {
            if (!validateStep2()) return
            setIsLoading(true)
            // Simulate API call
            setTimeout(() => {
                setIsLoading(false)
                setStep(3)
            }, 1000)
        } else {
            // Final submit
            setIsLoading(true)
            // Simulate API call
            setTimeout(() => {
                setIsLoading(false)
                // Redirect to dashboard
                navigate('/buyer')
            }, 1500)
        }
    }

    return (
        <div className="w-full">
            <StepIndicator
                currentStep={step}
                totalSteps={3}
                steps={['Account', 'Verification', 'Profile']}
            />

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Full Name *</label>
                                <Input
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    error={errors.fullName}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Email Address *</label>
                                <Input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="john@example.com"
                                    error={errors.email}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Phone Number *</label>
                                <Input
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="+233 XX XXX XXXX"
                                    error={errors.phone}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="relative">
                                    <label className="block text-sm font-medium mb-1 text-gray-700">Password *</label>
                                    <div className="relative">
                                        <Input
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            placeholder="••••••••••••"
                                            error={errors.password}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <PasswordStrength password={formData.password} />
                                </div>

                                <div className="relative">
                                    <label className="block text-sm font-medium mb-1 text-gray-700">Confirm Password *</label>
                                    <div className="relative">
                                        <Input
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            placeholder="••••••••••••"
                                            error={errors.confirmPassword}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Country *</label>
                                <Select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                >
                                    <option value="Ghana">Ghana</option>
                                    <option value="Nigeria">Nigeria</option>
                                    <option value="Kenya">Kenya</option>
                                    <option value="South Africa">South Africa</option>
                                    <option value="Other">Other</option>
                                </Select>
                            </div>

                            <div className="pt-2">
                                <Checkbox
                                    id="termsAccepted"
                                    checked={formData.termsAccepted}
                                    onChange={(e) => handleCheckboxChange('termsAccepted', e.target.checked)}
                                    error={errors.termsAccepted}
                                    label={
                                        <span>
                                            I agree to the <a href="#" className="text-primary hover:underline">Terms & Conditions</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
                                        </span>
                                    }
                                />
                            </div>
                        </div>

                        <Button
                            className="w-full h-12 text-lg font-semibold"
                            onClick={handleNext}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing...' : 'Create Account'}
                        </Button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="text-center space-y-2">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Verify your email</h3>
                            <p className="text-gray-500">
                                We&apos;ve sent a 6-digit code to <span className="font-medium text-gray-900">{formData.email}</span>
                            </p>
                        </div>

                        <div className="flex justify-center gap-2 sm:gap-4">
                            {formData.otp.map((digit, index) => (
                                <input
                                    key={index}
                                    id={`otp-${index}`}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors"
                                />
                            ))}
                        </div>
                        {errors.otp && <p className="text-center text-error text-sm">{errors.otp}</p>}

                        <div className="text-center text-sm text-gray-500">
                            Didn&apos;t receive the code? <button className="text-primary font-medium hover:underline">Resend</button>
                        </div>

                        <Button
                            className="w-full h-12 text-lg font-semibold"
                            onClick={handleNext}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Verifying...' : 'Verify Email'}
                        </Button>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="bg-blue-50 p-4 rounded-xl flex gap-3 border border-blue-100">
                            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-blue-700">
                                Help us personalize your experience. These details are optional but recommended.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Preferred Locations (Max 5)</label>
                                <div className="flex flex-wrap gap-2">
                                    {LOCATIONS.map(loc => (
                                        <button
                                            key={loc}
                                            onClick={() => handleMultiSelect('locations', loc)}
                                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all
                                                ${formData.locations.includes(loc)
                                                    ? 'bg-primary text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                                        >
                                            {loc}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Property Types</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {PROPERTY_TYPES.map(type => (
                                        <div key={type} className="flex items-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => handleMultiSelect('propertyTypes', type)}>
                                            <Checkbox
                                                id={`type-${type}`}
                                                checked={formData.propertyTypes.includes(type)}
                                                onChange={() => { }} // Handled by parent div click for better UX
                                                className="pointer-events-none" // Let parent handle click
                                            />
                                            <span className="ml-3 text-sm font-medium text-gray-700">{type}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-700">Budget Range</label>
                                    <Select
                                        name="budgetRange"
                                        value={formData.budgetRange}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select range</option>
                                        {BUDGET_RANGES.map(range => (
                                            <option key={range} value={range}>{range}</option>
                                        ))}
                                    </Select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-700">Investment Timeline</label>
                                    <Select
                                        name="timeline"
                                        value={formData.timeline}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select timeline</option>
                                        {TIMELINES.map(time => (
                                            <option key={time} value={time}>{time}</option>
                                        ))}
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-3 pt-2 border-t border-gray-100">
                                <Checkbox
                                    id="newsletter"
                                    checked={formData.newsletter}
                                    onChange={(e) => handleCheckboxChange('newsletter', e.target.checked)}
                                    label="Subscribe to Newsletter"
                                />
                                <Checkbox
                                    id="marketing"
                                    checked={formData.marketing}
                                    onChange={(e) => handleCheckboxChange('marketing', e.target.checked)}
                                    label="Receive Marketing Emails"
                                />
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 h-12"
                                onClick={() => navigate('/buyer')}
                            >
                                Skip
                            </Button>
                            <Button
                                className="flex-[2] h-12 text-lg font-semibold"
                                onClick={handleNext}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Completing...' : 'Complete Profile'}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
