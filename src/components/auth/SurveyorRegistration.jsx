import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Upload, CheckCircle2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import StepIndicator from './StepIndicator'
import PasswordStrength from './PasswordStrength'

export default function SurveyorRegistration() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Form State (Mocking pre-filled data from admin invitation)
    const [formData, setFormData] = useState({
        // Step 1: Account Setup
        fullName: 'Samuel Kusi', // Pre-filled
        email: 'samuel.kusi@example.com', // Pre-filled
        phone: '+233 50 234 5678', // Pre-filled
        password: '',
        confirmPassword: '',

        // Step 2: Verification
        otp: ['', '', '', '', '', ''],

        // Step 3: Professional Details
        licenseNumber: 'SRV-2025-001', // Pre-filled
        licenseType: 'Professional Surveyor', // Pre-filled
        professionalBody: 'Ghana Institution of Surveyors', // Pre-filled
        licenseExpiry: '',
        yearsExperience: '',
        certificate: null,
        specializations: [],
        bio: ''
    })

    const [errors, setErrors] = useState({})

    const SPECIALIZATIONS = ['Land Surveying', 'Boundary Surveys', 'Site Plans', 'Settlement Plans', 'Topographic Surveys']

    // Helpers
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({ ...prev, certificate: file }))
            if (errors.certificate) setErrors(prev => ({ ...prev, certificate: null }))
        }
    }

    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return
        const newOtp = [...formData.otp]
        newOtp[index] = value
        setFormData(prev => ({ ...prev, otp: newOtp }))
        if (value && index < 5) document.getElementById(`otp-${index + 1}`).focus()
    }

    const handleSpecializationToggle = (spec) => {
        setFormData(prev => {
            const current = prev.specializations
            const updated = current.includes(spec)
                ? current.filter(s => s !== spec)
                : [...current, spec]
            return { ...prev, specializations: updated }
        })
    }

    // Validation
    const validateStep1 = () => {
        const newErrors = {}
        if (!formData.password) newErrors.password = 'Required'
        if (formData.password.length < 12) newErrors.password = 'Min 12 chars'
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Mismatch'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep2 = () => {
        if (formData.otp.join('').length !== 6) {
            setErrors({ otp: 'Incomplete code' })
            return false
        }
        return true
    }

    const validateStep3 = () => {
        const newErrors = {}
        if (!formData.licenseExpiry) newErrors.licenseExpiry = 'Required'
        if (!formData.yearsExperience) newErrors.yearsExperience = 'Required'
        if (!formData.certificate) newErrors.certificate = 'Required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleNext = () => {
        if (step === 1 && !validateStep1()) return
        if (step === 2 && !validateStep2()) return
        if (step === 3 && !validateStep3()) return

        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            if (step < 4) setStep(step + 1)
            else navigate('/surveyor')
        }, 1000)
    }

    return (
        <div className="w-full">
            <StepIndicator
                currentStep={step}
                totalSteps={4}
                steps={['Account', 'Verify', 'Professional', 'Complete']}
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
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-4">
                            <p className="text-sm text-gray-500 mb-1">Invited as</p>
                            <p className="font-bold text-gray-900">{formData.fullName}</p>
                            <p className="text-sm text-gray-600">{formData.email}</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Phone Number</label>
                                <Input name="phone" value={formData.phone} onChange={handleInputChange} />
                            </div>
                            <div className="relative">
                                <label className="block text-sm font-medium mb-1 text-gray-700">Set Password *</label>
                                <div className="relative">
                                    <Input name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleInputChange} placeholder="••••••••••••" error={errors.password} />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                <PasswordStrength password={formData.password} />
                            </div>
                            <div className="relative">
                                <label className="block text-sm font-medium mb-1 text-gray-700">Confirm Password *</label>
                                <div className="relative">
                                    <Input name="confirmPassword" type={showConfirmPassword ? "text" : "password"} value={formData.confirmPassword} onChange={handleInputChange} placeholder="••••••••••••" error={errors.confirmPassword} />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Setting up...' : 'Next: Verify Email'}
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
                            <p className="text-gray-500">Code sent to <span className="font-medium text-gray-900">{formData.email}</span></p>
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
                                    className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                                />
                            ))}
                        </div>
                        {errors.otp && <p className="text-center text-error text-sm">{errors.otp}</p>}

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Verifying...' : 'Next: Professional Details'}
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
                        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl">
                            <div>
                                <label className="text-xs text-gray-500">License Number</label>
                                <p className="font-medium">{formData.licenseNumber}</p>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500">Type</label>
                                <p className="font-medium">{formData.licenseType}</p>
                            </div>
                            <div className="col-span-2">
                                <label className="text-xs text-gray-500">Professional Body</label>
                                <p className="font-medium">{formData.professionalBody}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">License Expiry *</label>
                                <Input name="licenseExpiry" type="date" value={formData.licenseExpiry} onChange={handleInputChange} error={errors.licenseExpiry} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Years Exp. *</label>
                                <Input name="yearsExperience" type="number" value={formData.yearsExperience} onChange={handleInputChange} error={errors.yearsExperience} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Specializations</label>
                            <div className="flex flex-wrap gap-2">
                                {SPECIALIZATIONS.map(spec => (
                                    <button
                                        key={spec}
                                        onClick={() => handleSpecializationToggle(spec)}
                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${formData.specializations.includes(spec) ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}
                                    >
                                        {spec}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Professional Bio</label>
                            <Textarea name="bio" value={formData.bio} onChange={handleInputChange} rows={3} placeholder="Brief professional background..." />
                        </div>

                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Professional Certificate *
                            </label>
                            <input type="file" onChange={handleFileChange} className="hidden" id="cert-upload" />
                            <label htmlFor="cert-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                {formData.certificate ? formData.certificate.name : 'Click to upload'}
                            </label>
                            {errors.certificate && <p className="text-error text-xs mt-1">{errors.certificate}</p>}
                        </div>

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Saving...' : 'Complete Profile'}
                        </Button>
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        key="step4"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6 py-8"
                    >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Setup Complete!</h2>
                            <p className="text-gray-600 max-w-sm mx-auto">
                                Your profile is now pending admin verification. You will be notified once approved.
                            </p>
                        </div>
                        <Button className="w-full h-12" onClick={() => navigate('/surveyor')}>
                            Go to Dashboard
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
