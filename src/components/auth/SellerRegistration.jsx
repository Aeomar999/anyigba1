import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Upload, FileText, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import StepIndicator from './StepIndicator'

export default function SellerRegistration() {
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
        entityType: 'individual', // individual or business
        country: 'Ghana',
        region: '',
        companyName: '',
        taxId: '',
        nationalId: '',

        // Step 2: Identity Verification
        idDocument: null,
        addressProof: null,
        businessLicense: null,

        // Step 3: Seller Type Classification
        sellerType: 'owner', // owner or delegate
        ownerName: '',
        ownerEmail: '',
        ownerPhone: '',
        ownerContactAddress: '',
        delegationDocument: null,
        powerOfAttorney: null,

        // Step 4: Email Verification
        otp: ['', '', '', '', '', ''],

        // Step 5: Terms & Conditions
        sellerAgreement: false,
        privacyPolicy: false,
        listingStandards: false
    })

    const [errors, setErrors] = useState({})

    // Helpers
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleFileChange = (e, field) => {
        const file = e.target.files[0]
        if (file) {
            if (file.size > 15 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, [field]: 'File size must be less than 15MB' }))
                return
            }
            setFormData(prev => ({ ...prev, [field]: file }))
            if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
        }
    }

    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return
        const newOtp = [...formData.otp]
        newOtp[index] = value
        setFormData(prev => ({ ...prev, otp: newOtp }))
        if (value && index < 5) document.getElementById(`otp-${index + 1}`).focus()
    }

    // Validation
    const validateStep1 = () => {
        const newErrors = {}
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
        if (!formData.email.trim()) newErrors.email = 'Email is required'
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
        if (!formData.password) newErrors.password = 'Password is required'
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
        if (!formData.region) newErrors.region = 'Region is required'

        if (formData.entityType === 'business') {
            if (!formData.companyName) newErrors.companyName = 'Company name is required'
            if (!formData.taxId) newErrors.taxId = 'Tax ID is required'
        } else {
            if (!formData.nationalId) newErrors.nationalId = 'National ID is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep2 = () => {
        const newErrors = {}
        if (!formData.idDocument) newErrors.idDocument = 'ID document is required'
        if (!formData.addressProof) newErrors.addressProof = 'Address proof is required'
        if (formData.entityType === 'business' && !formData.businessLicense) {
            newErrors.businessLicense = 'Business license is required'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep3 = () => {
        const newErrors = {}
        if (formData.sellerType === 'delegate') {
            if (!formData.ownerName.trim()) newErrors.ownerName = 'Owner name is required'
            if (!formData.ownerEmail.trim()) newErrors.ownerEmail = 'Owner email is required'
            else if (!/\S+@\S+\.\S+/.test(formData.ownerEmail)) newErrors.ownerEmail = 'Invalid email format'
            if (!formData.delegationDocument) newErrors.delegationDocument = 'Delegation document is required'
            if (!formData.powerOfAttorney) newErrors.powerOfAttorney = 'Power of attorney document is required'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep4 = () => {
        if (formData.otp.join('').length !== 6) {
            setErrors({ otp: 'Please enter complete code' })
            return false
        }
        return true
    }

    const validateStep5 = () => {
        const newErrors = {}
        if (!formData.sellerAgreement) newErrors.sellerAgreement = 'Required'
        if (!formData.privacyPolicy) newErrors.privacyPolicy = 'Required'
        if (!formData.listingStandards) newErrors.listingStandards = 'Required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleNext = () => {
        if (step === 1 && !validateStep1()) return
        if (step === 2 && !validateStep2()) return
        if (step === 3 && !validateStep3()) return
        if (step === 4 && !validateStep4()) return
        if (step === 5 && !validateStep5()) return

        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            if (step < 5) setStep(step + 1)
            else navigate('/seller')
        }, 1000)
    }

    return (
        <div className="w-full">
            <StepIndicator
                currentStep={step}
                totalSteps={5}
                steps={['Basic Info', 'Identity', 'Seller Type', 'Verify', 'Agreements']}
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
                        {/* Entity Type Toggle */}
                        <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
                            <button
                                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${formData.entityType === 'individual' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}
                                onClick={() => setFormData(prev => ({ ...prev, entityType: 'individual' }))}
                            >
                                Individual Seller
                            </button>
                            <button
                                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${formData.entityType === 'business' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}
                                onClick={() => setFormData(prev => ({ ...prev, entityType: 'business' }))}
                            >
                                Business Entity
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-1 text-gray-700">Full Name *</label>
                                <Input name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Kofi Mensah" error={errors.fullName} />
                            </div>

                            {formData.entityType === 'business' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Company Name *</label>
                                        <Input name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="Kofi Lands Ltd" error={errors.companyName} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Tax ID (TIN) *</label>
                                        <Input name="taxId" value={formData.taxId} onChange={handleInputChange} placeholder="P0012345678" error={errors.taxId} />
                                    </div>
                                </>
                            )}

                            {formData.entityType === 'individual' && (
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium mb-1 text-gray-700">National ID Number *</label>
                                    <Input name="nationalId" value={formData.nationalId} onChange={handleInputChange} placeholder="GHA-123456789-0" error={errors.nationalId} />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Email Address *</label>
                                <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="email@example.com" error={errors.email} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Phone Number *</label>
                                <Input name="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="+233 XX XXX XXXX" error={errors.phone} />
                            </div>

                            <div>
                                <label htmlFor="seller-country" className="block text-sm font-medium mb-2 text-gray-700">Country *</label>
                                <Select
                                    id="seller-country"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select your country</option>
                                    <option value="Ghana">Ghana</option>
                                    <option value="Nigeria">Nigeria</option>
                                    <option value="Kenya">Kenya</option>
                                    <option value="SouthAfrica">South Africa</option>
                                </Select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Region *</label>
                                <Input name="region" value={formData.region} onChange={handleInputChange} placeholder="Greater Accra" error={errors.region} />
                            </div>

                            <div className="relative">
                                <label className="block text-sm font-medium mb-1 text-gray-700">Password *</label>
                                <div className="relative">
                                    <Input name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleInputChange} placeholder="••••••••••••" error={errors.password} />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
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
                            {isLoading ? 'Processing...' : 'Next: Identity Verification'}
                        </Button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3">
                            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                            <div className="text-sm text-amber-800">
                                <p className="font-bold mb-1">Document Requirements:</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Max file size: 15MB per file</li>
                                    <li>Formats: PDF, JPG, PNG</li>
                                    <li>Must be clear and legible</li>
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                <label className="block text-sm font-medium text-gray-900 mb-1">
                                    National ID / Passport *
                                </label>
                                <input type="file" onChange={(e) => handleFileChange(e, 'idDocument')} className="hidden" id="id-upload" />
                                <label htmlFor="id-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                    {formData.idDocument ? formData.idDocument.name : 'Click to upload'}
                                </label>
                                {errors.idDocument && <p className="text-error text-xs mt-1">{errors.idDocument}</p>}
                            </div>

                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                <label className="block text-sm font-medium text-gray-900 mb-1">
                                    Proof of Address *
                                </label>
                                <input type="file" onChange={(e) => handleFileChange(e, 'addressProof')} className="hidden" id="address-upload" />
                                <label htmlFor="address-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                    {formData.addressProof ? formData.addressProof.name : 'Click to upload (Utility Bill, Lease)'}
                                </label>
                                {errors.addressProof && <p className="text-error text-xs mt-1">{errors.addressProof}</p>}
                            </div>

                            {formData.entityType === 'business' && (
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                                    <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                    <label className="block text-sm font-medium text-gray-900 mb-1">
                                        Business License *
                                    </label>
                                    <input type="file" onChange={(e) => handleFileChange(e, 'businessLicense')} className="hidden" id="license-upload" />
                                    <label htmlFor="license-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                        {formData.businessLicense ? formData.businessLicense.name : 'Click to upload'}
                                    </label>
                                    {errors.businessLicense && <p className="text-error text-xs mt-1">{errors.businessLicense}</p>}
                                </div>
                            )}
                        </div>

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Uploading...' : 'Next: Seller Type'}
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
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                            <div className="text-blue-600 flex-shrink-0 mt-0.5">ℹ️</div>
                            <div className="text-sm text-blue-800">
                                <p className="font-bold mb-1">Seller Type Classification:</p>
                                <p>If you are representing someone else, you&apos;ll need to provide documentation proving your authority to act on their behalf.</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-700">Are you the direct owner of the properties you wish to list? *</label>
                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        className={`flex-1 py-3 px-4 rounded-xl border transition-all ${formData.sellerType === 'owner' ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-gray-200 hover:border-gray-300'}`}
                                        onClick={() => setFormData(prev => ({ ...prev, sellerType: 'owner' }))}
                                    >
                                        Yes, I&apos;m the Owner
                                    </button>
                                    <button
                                        type="button"
                                        className={`flex-1 py-3 px-4 rounded-xl border transition-all ${formData.sellerType === 'delegate' ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-gray-200 hover:border-gray-300'}`}
                                        onClick={() => setFormData(prev => ({ ...prev, sellerType: 'delegate' }))}
                                    >
                                        No, I&apos;m a Delegate/Agent
                                    </button>
                                </div>
                            </div>

                            {formData.sellerType === 'delegate' && (
                                <div className="space-y-4 border-t border-gray-100 pt-6">
                                    <h3 className="font-medium text-gray-900">Delegate Information</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Owner&apos;s Full Name *</label>
                                            <Input
                                                name="ownerName"
                                                value={formData.ownerName}
                                                onChange={handleInputChange}
                                                placeholder="John Doe"
                                                error={errors.ownerName}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Owner&apos;s Email *</label>
                                            <Input
                                                name="ownerEmail"
                                                type="email"
                                                value={formData.ownerEmail}
                                                onChange={handleInputChange}
                                                placeholder="owner@example.com"
                                                error={errors.ownerEmail}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Owner&apos;s Phone Number</label>
                                            <Input
                                                name="ownerPhone"
                                                type="tel"
                                                value={formData.ownerPhone}
                                                onChange={handleInputChange}
                                                placeholder="+233 XX XXX XXXX"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Owner&apos;s Contact Address</label>
                                            <Input
                                                name="ownerContactAddress"
                                                value={formData.ownerContactAddress}
                                                onChange={handleInputChange}
                                                placeholder="123 Main St, Accra"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                                            <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                                Proof of Delegation *
                                            </label>
                                            <input type="file" onChange={(e) => handleFileChange(e, 'delegationDocument')} className="hidden" id="delegation-upload" />
                                            <label htmlFor="delegation-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                                {formData.delegationDocument ? formData.delegationDocument.name : 'Click to upload'}
                                            </label>
                                            <p className="text-xs text-gray-500 mt-1">Document proving you have authority to act on behalf of the owner</p>
                                            {errors.delegationDocument && <p className="text-error text-xs mt-1">{errors.delegationDocument}</p>}
                                        </div>

                                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary transition-colors">
                                            <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                                Power of Attorney *
                                            </label>
                                            <input type="file" onChange={(e) => handleFileChange(e, 'powerOfAttorney')} className="hidden" id="poa-upload" />
                                            <label htmlFor="poa-upload" className="text-primary text-sm cursor-pointer hover:underline">
                                                {formData.powerOfAttorney ? formData.powerOfAttorney.name : 'Click to upload'}
                                            </label>
                                            <p className="text-xs text-gray-500 mt-1">Legal document granting you authority to act on behalf of the owner</p>
                                            {errors.powerOfAttorney && <p className="text-error text-xs mt-1">{errors.powerOfAttorney}</p>}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Processing...' : 'Next: Email Verification'}
                        </Button>
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        key="step4"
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
                            {isLoading ? 'Verifying...' : 'Next: Agreements'}
                        </Button>
                    </motion.div>
                )}

                {step === 5 && (
                    <motion.div
                        key="step5"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="space-y-4">
                            <label className="flex items-start gap-3 p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                <input type="checkbox" name="sellerAgreement" checked={formData.sellerAgreement} onChange={handleInputChange} className="mt-1 h-4 w-4 text-primary rounded" />
                                <div>
                                    <span className="font-medium text-gray-900">Seller Agreement</span>
                                    <p className="text-sm text-gray-500">I agree to the terms and conditions for selling on Anyigba.</p>
                                </div>
                            </label>
                            {errors.sellerAgreement && <p className="text-error text-xs ml-8">{errors.sellerAgreement}</p>}

                            <label className="flex items-start gap-3 p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                <input type="checkbox" name="privacyPolicy" checked={formData.privacyPolicy} onChange={handleInputChange} className="mt-1 h-4 w-4 text-primary rounded" />
                                <div>
                                    <span className="font-medium text-gray-900">Privacy Policy</span>
                                    <p className="text-sm text-gray-500">I consent to the collection and processing of my personal data.</p>
                                </div>
                            </label>
                            {errors.privacyPolicy && <p className="text-error text-xs ml-8">{errors.privacyPolicy}</p>}

                            <label className="flex items-start gap-3 p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                <input type="checkbox" name="listingStandards" checked={formData.listingStandards} onChange={handleInputChange} className="mt-1 h-4 w-4 text-primary rounded" />
                                <div>
                                    <span className="font-medium text-gray-900">Listing Standards</span>
                                    <p className="text-sm text-gray-500">I agree to adhere to the property listing quality standards.</p>
                                </div>
                            </label>
                            {errors.listingStandards && <p className="text-error text-xs ml-8">{errors.listingStandards}</p>}
                        </div>

                        <Button className="w-full h-12" onClick={handleNext} disabled={isLoading}>
                            {isLoading ? 'Submitting...' : 'Submit Application'}
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
