'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  XCircle,
  CreditCard,
  Lock,
  Calendar,
  Zap,
  Rocket,
  Crown,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { Button, Input, Card, CardContent, Modal, Badge } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { plans } from '@/data/mock-data';
import { Plan } from '@/types';

type Step = 'register' | 'choose-plan' | 'payment' | 'success';

export default function RegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('register');
  const [loading, setLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [formData, setFormData] = useState({
    agencyName: '',
    licenseNumber: '',
    email: '',
    phone: ''
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.agencyName) {
      newErrors.agencyName = 'Agency name is required';
    }

    if (!formData.licenseNumber) {
      newErrors.licenseNumber = 'License number is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};

    if (!paymentData.cardNumber || paymentData.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Valid card number is required';
    }

    if (!paymentData.expiry || !/^\d{2}\/\d{2}$/.test(paymentData.expiry)) {
      newErrors.expiry = 'Valid expiry date is required (MM/YY)';
    }

    if (!paymentData.cvv || paymentData.cvv.length < 3) {
      newErrors.cvv = 'Valid CVV is required';
    }

    if (!paymentData.cardName) {
      newErrors.cardName = 'Name on card is required';
    }

    setPaymentErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) {
      return digits.slice(0, 2) + '/' + digits.slice(2);
    }
    return digits;
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const { exists } = await supabase.db.agencies.checkRegistration(
        formData.email,
        formData.licenseNumber
      );

      if (exists) {
        setCurrentStep('choose-plan');
      } else {
        setShowErrorModal(true);
      }
    } catch {
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validatePayment()) return;

    setLoading(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setLoading(false);
    setCurrentStep('success');
  };

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'basic':
        return <Zap className="w-6 h-6" />;
      case 'professional':
        return <Rocket className="w-6 h-6" />;
      case 'unlimited':
        return <Crown className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] via-[#2d5a8a] to-[#4a90a4] flex items-center justify-center p-4">
      <div className={`w-full ${currentStep === 'choose-plan' ? 'max-w-4xl' : 'max-w-md'}`}>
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
        {currentStep !== 'success' && (
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className={`flex items-center gap-2 ${currentStep === 'register' ? 'text-white' : 'text-white/50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentStep === 'register' ? 'bg-white text-[#1e3a5f]' : 'bg-white/20'}`}>
                1
              </div>
              <span className="text-sm hidden sm:inline">Register</span>
            </div>
            <div className="w-8 h-0.5 bg-white/30"></div>
            <div className={`flex items-center gap-2 ${currentStep === 'choose-plan' ? 'text-white' : 'text-white/50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentStep === 'choose-plan' ? 'bg-white text-[#1e3a5f]' : 'bg-white/20'}`}>
                2
              </div>
              <span className="text-sm hidden sm:inline">Choose Plan</span>
            </div>
            <div className="w-8 h-0.5 bg-white/30"></div>
            <div className={`flex items-center gap-2 ${currentStep === 'payment' ? 'text-white' : 'text-white/50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentStep === 'payment' ? 'bg-white text-[#1e3a5f]' : 'bg-white/20'}`}>
                3
              </div>
              <span className="text-sm hidden sm:inline">Payment</span>
            </div>
          </div>
        )}

        {/* Step 1: Register */}
        {currentStep === 'register' && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Register Your Agency
                </h1>
                <p className="text-[#6c757d]">
                  Join our network of verified healthcare agencies
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <Input
                  label="Agency Name"
                  type="text"
                  placeholder="Enter your agency name"
                  value={formData.agencyName}
                  onChange={(e) =>
                    setFormData({ ...formData, agencyName: e.target.value })
                  }
                  error={errors.agencyName}
                  icon={<Building2 className="w-5 h-5" />}
                />

                <Input
                  label="License/Registration Number"
                  type="text"
                  placeholder="e.g., HHA-12345"
                  value={formData.licenseNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, licenseNumber: e.target.value })
                  }
                  error={errors.licenseNumber}
                  icon={<FileText className="w-5 h-5" />}
                />

                <Input
                  label="Corporate Email"
                  type="email"
                  placeholder="Enter your corporate email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  error={errors.email}
                  icon={<Mail className="w-5 h-5" />}
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(555) 555-5555"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  error={errors.phone}
                  icon={<Phone className="w-5 h-5" />}
                />

                <Button type="submit" className="w-full" loading={loading}>
                  Continue to Plans
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-[#6c757d]">
                  Already have an account?{' '}
                  <Link
                    href="/login"
                    className="text-[#4a90a4] hover:text-[#1e3a5f] font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              {/* Demo hint */}
              <div className="mt-6 p-4 bg-[#4a90a4]/10 rounded-lg">
                <p className="text-sm text-[#1e3a5f] font-medium mb-1">
                  Demo: Try These Registered Agencies
                </p>
                <p className="text-xs text-[#6c757d]">
                  License: HHA-12345 (ABC Home Care)
                  <br />
                  License: HHA-67890 (Sunshine Caregivers)
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Choose Plan */}
        {currentStep === 'choose-plan' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">
                Choose Your Plan
              </h1>
              <p className="text-white/70">
                Select the plan that best fits your agency&apos;s needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative cursor-pointer transition-all hover:scale-105 overflow-visible ${
                    plan.recommended ? 'ring-2 ring-[#f5a623] mt-4' : ''
                  }`}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {plan.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f5a623] text-[#1e3a5f] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      Popular
                    </span>
                  )}
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                        plan.id === 'basic'
                          ? 'bg-[#4a90a4]/10 text-[#4a90a4]'
                          : plan.id === 'professional'
                          ? 'bg-[#f5a623]/10 text-[#f5a623]'
                          : 'bg-[#1e3a5f]/10 text-[#1e3a5f]'
                      }`}
                    >
                      {getPlanIcon(plan.id)}
                    </div>
                    <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">
                      {plan.name}
                    </h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-[#1e3a5f]">
                        ${plan.price}
                      </span>
                      <span className="text-[#6c757d]">/month</span>
                    </div>
                    <p className="text-sm text-[#6c757d] mb-4">
                      {plan.searches === 'unlimited'
                        ? 'Unlimited searches'
                        : `${plan.searches} searches/month`}
                    </p>
                    <ul className="text-left space-y-2 mb-6">
                      {plan.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#28a745] shrink-0" />
                          <span className="text-[#6c757d]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={plan.recommended ? 'primary' : 'outline'}
                      className="w-full"
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                    >
                      Select Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {currentStep === 'payment' && selectedPlan && (
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                  Payment Details
                </h1>
                <p className="text-[#6c757d]">
                  Complete your subscription to {selectedPlan.name} Plan
                </p>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#6c757d]">Plan</span>
                  <span className="font-medium text-[#1e3a5f]">{selectedPlan.name}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#6c757d]">Searches</span>
                  <span className="font-medium text-[#1e3a5f]">
                    {selectedPlan.searches === 'unlimited' ? 'Unlimited' : `${selectedPlan.searches}/month`}
                  </span>
                </div>
                <div className="border-t border-gray-200 my-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1e3a5f]">Total</span>
                    <span className="text-xl font-bold text-[#1e3a5f]">${selectedPlan.price}/month</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <Input
                  label="Name on Card"
                  type="text"
                  placeholder="John Smith"
                  value={paymentData.cardName}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, cardName: e.target.value })
                  }
                  error={paymentErrors.cardName}
                />

                <Input
                  label="Card Number"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, cardNumber: formatCardNumber(e.target.value) })
                  }
                  error={paymentErrors.cardNumber}
                  icon={<CreditCard className="w-5 h-5" />}
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    type="text"
                    placeholder="MM/YY"
                    value={paymentData.expiry}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, expiry: formatExpiry(e.target.value) })
                    }
                    error={paymentErrors.expiry}
                    icon={<Calendar className="w-5 h-5" />}
                  />
                  <Input
                    label="CVV"
                    type="text"
                    placeholder="123"
                    maxLength={4}
                    value={paymentData.cvv}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })
                    }
                    error={paymentErrors.cvv}
                    icon={<Lock className="w-5 h-5" />}
                  />
                </div>

                <Button type="submit" className="w-full" loading={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Processing Payment...
                    </>
                  ) : (
                    `Pay $${selectedPlan.price}/month`
                  )}
                </Button>
              </form>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#6c757d]">
                <Lock className="w-4 h-4" />
                <span>Secure payment powered by Stripe</span>
              </div>

              <button
                onClick={() => setCurrentStep('choose-plan')}
                className="w-full mt-4 text-center text-sm text-[#4a90a4] hover:text-[#1e3a5f]"
              >
                ← Back to plans
              </button>

              {/* Demo hint */}
              <div className="mt-6 p-4 bg-[#4a90a4]/10 rounded-lg">
                <p className="text-sm text-[#1e3a5f] font-medium mb-1">
                  Demo: Use any card details
                </p>
                <p className="text-xs text-[#6c757d]">
                  Card: 4242 4242 4242 4242
                  <br />
                  Expiry: 12/25, CVV: 123
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Success */}
        {currentStep === 'success' && selectedPlan && (
          <Card variant="elevated">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-[#28a745]/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#28a745]" />
              </div>
              <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                Welcome to CareFax PRO!
              </h1>
              <p className="text-[#6c757d] mb-6">
                Your payment was successful and your account is now active.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-[#1e3a5f] mb-3">Account Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#6c757d]">Agency</span>
                    <span className="font-medium text-[#1e3a5f]">{formData.agencyName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6c757d]">Plan</span>
                    <span className="font-medium text-[#1e3a5f]">{selectedPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6c757d]">Email</span>
                    <span className="font-medium text-[#1e3a5f]">{formData.email}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleGoToDashboard}
                className="w-full bg-[#f5a623] hover:bg-[#e09600] text-[#1e3a5f]"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Go to Dashboard
              </Button>

              <p className="text-sm text-[#6c757d] mt-4">
                A confirmation email has been sent to {formData.email}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Footer text */}
        {currentStep === 'register' && (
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

      {/* Error Modal */}
      <Modal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        size="sm"
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-[#dc3545]/10 flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-[#dc3545]" />
          </div>
          <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">
            Agency Not Found
          </h3>
          <p className="text-[#6c757d] mb-6">
            Your agency is not registered in our network. Please contact CareFax
            to register your agency.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-[#1e3a5f] font-medium mb-1">
              Contact Support
            </p>
            <p className="text-sm text-[#6c757d]">
              Email: support@carefax.net
              <br />
              Phone: (305) 555-0100
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            <a href="https://carefax.net" target="_blank" rel="noopener noreferrer">
              <Button variant="primary">Visit CareFax.net</Button>
            </a>
            <Button variant="outline" onClick={() => setShowErrorModal(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
