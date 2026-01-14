'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Award,
  FileText,
  Upload,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Clock
} from 'lucide-react';
import { Button, Input, Card, CardContent, Select } from '@/components/ui';
import { SPECIALTIES, LOCATIONS } from '@/lib/constants';

type Step = 'personal' | 'professional' | 'documents' | 'review' | 'submitted';

const CERTIFICATIONS = [
  'CNA (Certified Nursing Assistant)',
  'HHA (Home Health Aide)',
  'CPR/First Aid',
  'BLS (Basic Life Support)',
  'Alzheimer\'s/Dementia Care',
  'Medication Administration',
  'Hospice Care',
  'Pediatric Care'
];

export default function CaregiverRegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('personal');
  const [loading, setLoading] = useState(false);

  const [personalData, setPersonalData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    address: ''
  });

  const [professionalData, setProfessionalData] = useState({
    specialty: '',
    yearsExperience: '',
    bio: '',
    certifications: [] as string[]
  });

  const [documentsData, setDocumentsData] = useState({
    resume: null as File | null,
    certificationDocs: null as File | null,
    idDocument: null as File | null,
    backgroundCheckConsent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validatePersonal = () => {
    const newErrors: Record<string, string> = {};
    if (!personalData.firstName) newErrors.firstName = 'First name is required';
    if (!personalData.lastName) newErrors.lastName = 'Last name is required';
    if (!personalData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!personalData.phone) newErrors.phone = 'Phone number is required';
    if (!personalData.location) newErrors.location = 'Location is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateProfessional = () => {
    const newErrors: Record<string, string> = {};
    if (!professionalData.specialty) newErrors.specialty = 'Specialty is required';
    if (!professionalData.yearsExperience) newErrors.yearsExperience = 'Years of experience is required';
    if (!professionalData.bio) newErrors.bio = 'Bio is required';
    if (professionalData.certifications.length === 0) newErrors.certifications = 'Select at least one certification';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateDocuments = () => {
    const newErrors: Record<string, string> = {};
    if (!documentsData.backgroundCheckConsent) {
      newErrors.backgroundCheckConsent = 'You must consent to a background check';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 'personal' && validatePersonal()) {
      setCurrentStep('professional');
    } else if (currentStep === 'professional' && validateProfessional()) {
      setCurrentStep('documents');
    } else if (currentStep === 'documents' && validateDocuments()) {
      setCurrentStep('review');
    }
  };

  const handleBack = () => {
    if (currentStep === 'professional') setCurrentStep('personal');
    else if (currentStep === 'documents') setCurrentStep('professional');
    else if (currentStep === 'review') setCurrentStep('documents');
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setCurrentStep('submitted');
  };

  const toggleCertification = (cert: string) => {
    setProfessionalData((prev) => ({
      ...prev,
      certifications: prev.certifications.includes(cert)
        ? prev.certifications.filter((c) => c !== cert)
        : [...prev.certifications, cert]
    }));
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'personal': return 1;
      case 'professional': return 2;
      case 'documents': return 3;
      case 'review': return 4;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] via-[#2d5a8a] to-[#4a90a4] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="CareFax PRO"
              width={150}
              height={150}
              className="object-contain h-24 w-auto mx-auto"
            />
          </Link>
        </div>

        {/* Progress Steps */}
        {currentStep !== 'submitted' && (
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3, 4].map((step) => (
              <React.Fragment key={step}>
                <div className={`flex items-center gap-2 ${getStepNumber() >= step ? 'text-white' : 'text-white/50'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    getStepNumber() >= step ? 'bg-white text-[#1e3a5f]' : 'bg-white/20'
                  }`}>
                    {step}
                  </div>
                  <span className="text-sm hidden sm:inline">
                    {step === 1 ? 'Personal' : step === 2 ? 'Professional' : step === 3 ? 'Documents' : 'Review'}
                  </span>
                </div>
                {step < 4 && <div className="w-8 h-0.5 bg-white/30"></div>}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Step 1: Personal Information */}
        {currentStep === 'personal' && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Personal Information
                </h1>
                <p className="text-[#6c757d]">
                  Tell us about yourself
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    placeholder="John"
                    value={personalData.firstName}
                    onChange={(e) => setPersonalData({ ...personalData, firstName: e.target.value })}
                    error={errors.firstName}
                    icon={<User className="w-5 h-5" />}
                  />
                  <Input
                    label="Last Name"
                    placeholder="Doe"
                    value={personalData.lastName}
                    onChange={(e) => setPersonalData({ ...personalData, lastName: e.target.value })}
                    error={errors.lastName}
                  />
                </div>

                <Input
                  label="Email"
                  type="email"
                  placeholder="john.doe@email.com"
                  value={personalData.email}
                  onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
                  error={errors.email}
                  icon={<Mail className="w-5 h-5" />}
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(555) 555-5555"
                  value={personalData.phone}
                  onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                  error={errors.phone}
                  icon={<Phone className="w-5 h-5" />}
                />

                <Select
                  label="Location"
                  value={personalData.location}
                  onChange={(value) => setPersonalData({ ...personalData, location: value })}
                  placeholder="Select your location"
                  options={LOCATIONS.map((l) => ({ value: l, label: l }))}
                  error={errors.location}
                />

                <Input
                  label="Address"
                  placeholder="123 Main St, City, State"
                  value={personalData.address}
                  onChange={(e) => setPersonalData({ ...personalData, address: e.target.value })}
                  icon={<MapPin className="w-5 h-5" />}
                />

                <Button onClick={handleNext} className="w-full" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                  Continue
                </Button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-[#6c757d]">
                  Are you an agency?{' '}
                  <Link href="/register" className="text-[#4a90a4] hover:text-[#1e3a5f] font-medium">
                    Register your agency
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Professional Information */}
        {currentStep === 'professional' && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Professional Information
                </h1>
                <p className="text-[#6c757d]">
                  Tell us about your experience
                </p>
              </div>

              <div className="space-y-4">
                <Select
                  label="Primary Specialty"
                  value={professionalData.specialty}
                  onChange={(value) => setProfessionalData({ ...professionalData, specialty: value })}
                  placeholder="Select your specialty"
                  options={SPECIALTIES.map((s) => ({ value: s, label: s }))}
                  error={errors.specialty}
                />

                <Input
                  label="Years of Experience"
                  type="number"
                  placeholder="5"
                  value={professionalData.yearsExperience}
                  onChange={(e) => setProfessionalData({ ...professionalData, yearsExperience: e.target.value })}
                  error={errors.yearsExperience}
                  icon={<Briefcase className="w-5 h-5" />}
                />

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Certifications
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {CERTIFICATIONS.map((cert) => (
                      <label
                        key={cert}
                        className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                          professionalData.certifications.includes(cert)
                            ? 'border-[#4a90a4] bg-[#4a90a4]/10'
                            : 'border-gray-200 hover:border-[#4a90a4]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={professionalData.certifications.includes(cert)}
                          onChange={() => toggleCertification(cert)}
                          className="w-4 h-4 rounded border-gray-300 text-[#4a90a4] focus:ring-[#4a90a4]"
                        />
                        <span className="text-sm text-[#1e3a5f]">{cert}</span>
                      </label>
                    ))}
                  </div>
                  {errors.certifications && (
                    <p className="text-sm text-red-500 mt-1">{errors.certifications}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Bio / About You
                  </label>
                  <textarea
                    placeholder="Tell agencies about yourself, your experience, and why you're passionate about caregiving..."
                    value={professionalData.bio}
                    onChange={(e) => setProfessionalData({ ...professionalData, bio: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a90a4] min-h-[120px] resize-none"
                  />
                  {errors.bio && <p className="text-sm text-red-500 mt-1">{errors.bio}</p>}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1" icon={<ArrowLeft className="w-4 h-4" />}>
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Continue
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Documents */}
        {currentStep === 'documents' && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Documents & Verification
                </h1>
                <p className="text-[#6c757d]">
                  Upload your documents for verification
                </p>
              </div>

              <div className="space-y-4">
                {/* Resume Upload */}
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Resume / CV (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-[#4a90a4] transition-colors">
                    <Upload className="w-8 h-8 text-[#6c757d] mx-auto mb-2" />
                    <p className="text-sm text-[#6c757d] mb-2">
                      {documentsData.resume ? documentsData.resume.name : 'Drag & drop or click to upload'}
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setDocumentsData({ ...documentsData, resume: e.target.files?.[0] || null })}
                      className="hidden"
                      id="resume-upload"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="inline-block px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-[#1e3a5f]"
                    >
                      Choose File
                    </label>
                  </div>
                </div>

                {/* Certification Docs Upload */}
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Certification Documents (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-[#4a90a4] transition-colors">
                    <Award className="w-8 h-8 text-[#6c757d] mx-auto mb-2" />
                    <p className="text-sm text-[#6c757d] mb-2">
                      {documentsData.certificationDocs ? documentsData.certificationDocs.name : 'Upload your certifications'}
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.png"
                      onChange={(e) => setDocumentsData({ ...documentsData, certificationDocs: e.target.files?.[0] || null })}
                      className="hidden"
                      id="cert-upload"
                    />
                    <label
                      htmlFor="cert-upload"
                      className="inline-block px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-[#1e3a5f]"
                    >
                      Choose File
                    </label>
                  </div>
                </div>

                {/* ID Document Upload */}
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Government ID (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-[#4a90a4] transition-colors">
                    <FileText className="w-8 h-8 text-[#6c757d] mx-auto mb-2" />
                    <p className="text-sm text-[#6c757d] mb-2">
                      {documentsData.idDocument ? documentsData.idDocument.name : 'Upload ID for verification'}
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.png"
                      onChange={(e) => setDocumentsData({ ...documentsData, idDocument: e.target.files?.[0] || null })}
                      className="hidden"
                      id="id-upload"
                    />
                    <label
                      htmlFor="id-upload"
                      className="inline-block px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-[#1e3a5f]"
                    >
                      Choose File
                    </label>
                  </div>
                </div>

                {/* Background Check Consent */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={documentsData.backgroundCheckConsent}
                      onChange={(e) => setDocumentsData({ ...documentsData, backgroundCheckConsent: e.target.checked })}
                      className="w-5 h-5 mt-0.5 rounded border-gray-300 text-[#4a90a4] focus:ring-[#4a90a4]"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#1e3a5f]">
                        Background Check Consent
                      </p>
                      <p className="text-xs text-[#6c757d] mt-1">
                        I consent to a background check as part of the verification process. I understand this is required to join the CareFax network.
                      </p>
                    </div>
                  </label>
                  {errors.backgroundCheckConsent && (
                    <p className="text-sm text-red-500 mt-2">{errors.backgroundCheckConsent}</p>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1" icon={<ArrowLeft className="w-4 h-4" />}>
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Review Application
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Review */}
        {currentStep === 'review' && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Review Your Application
                </h1>
                <p className="text-[#6c757d]">
                  Please review your information before submitting
                </p>
              </div>

              <div className="space-y-6">
                {/* Personal Info Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#1e3a5f] mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-[#6c757d]">Name:</span>
                      <span className="ml-2 text-[#1e3a5f]">{personalData.firstName} {personalData.lastName}</span>
                    </div>
                    <div>
                      <span className="text-[#6c757d]">Email:</span>
                      <span className="ml-2 text-[#1e3a5f]">{personalData.email}</span>
                    </div>
                    <div>
                      <span className="text-[#6c757d]">Phone:</span>
                      <span className="ml-2 text-[#1e3a5f]">{personalData.phone}</span>
                    </div>
                    <div>
                      <span className="text-[#6c757d]">Location:</span>
                      <span className="ml-2 text-[#1e3a5f]">{personalData.location}</span>
                    </div>
                  </div>
                </div>

                {/* Professional Info Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#1e3a5f] mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Professional Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-[#6c757d]">Specialty:</span>
                      <span className="ml-2 text-[#1e3a5f]">{professionalData.specialty}</span>
                    </div>
                    <div>
                      <span className="text-[#6c757d]">Experience:</span>
                      <span className="ml-2 text-[#1e3a5f]">{professionalData.yearsExperience} years</span>
                    </div>
                    <div>
                      <span className="text-[#6c757d]">Certifications:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {professionalData.certifications.map((cert) => (
                          <span key={cert} className="text-xs bg-[#4a90a4]/10 text-[#4a90a4] px-2 py-1 rounded">
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Documents Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#1e3a5f] mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Documents
                  </h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 ${documentsData.resume ? 'text-[#28a745]' : 'text-gray-300'}`} />
                      <span className={documentsData.resume ? 'text-[#1e3a5f]' : 'text-[#6c757d]'}>
                        Resume: {documentsData.resume ? documentsData.resume.name : 'Not uploaded'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 ${documentsData.certificationDocs ? 'text-[#28a745]' : 'text-gray-300'}`} />
                      <span className={documentsData.certificationDocs ? 'text-[#1e3a5f]' : 'text-[#6c757d]'}>
                        Certifications: {documentsData.certificationDocs ? documentsData.certificationDocs.name : 'Not uploaded'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 ${documentsData.idDocument ? 'text-[#28a745]' : 'text-gray-300'}`} />
                      <span className={documentsData.idDocument ? 'text-[#1e3a5f]' : 'text-[#6c757d]'}>
                        ID Document: {documentsData.idDocument ? documentsData.idDocument.name : 'Not uploaded'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#28a745]" />
                      <span className="text-[#1e3a5f]">Background check consent provided</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1" icon={<ArrowLeft className="w-4 h-4" />}>
                    Back
                  </Button>
                  <Button onClick={handleSubmit} className="flex-1" loading={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Application'
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Submitted */}
        {currentStep === 'submitted' && (
          <Card variant="elevated">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-[#4a90a4]/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-[#4a90a4]" />
              </div>
              <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                Application Submitted!
              </h1>
              <p className="text-[#6c757d] mb-6">
                Thank you for applying to join the CareFax network. Our team will review your application and get back to you within 2-3 business days.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-[#1e3a5f] mb-3">What happens next?</h3>
                <ul className="space-y-2 text-sm text-[#6c757d]">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#28a745] mt-0.5 shrink-0" />
                    <span>Our team will verify your documents and certifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#28a745] mt-0.5 shrink-0" />
                    <span>We&apos;ll conduct a background check with your consent</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#28a745] mt-0.5 shrink-0" />
                    <span>You&apos;ll receive an email with your account details once approved</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#28a745] mt-0.5 shrink-0" />
                    <span>Your profile will be visible to agencies in our network</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => router.push('/caregivers')}
                  className="w-full"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Browse Caregiver Network
                </Button>
                <Link href="/" className="block">
                  <Button variant="outline" className="w-full">
                    Return to Home
                  </Button>
                </Link>
              </div>

              <p className="text-sm text-[#6c757d] mt-6">
                A confirmation email has been sent to {personalData.email}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Footer text */}
        {currentStep === 'personal' && (
          <p className="text-center text-white/60 text-sm mt-6">
            By registering, you agree to our{' '}
            <a href="#" className="text-white hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-white hover:underline">
              Privacy Policy
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
