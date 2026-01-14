'use client';

import React, { useState } from 'react';
import { CheckCircle, CreditCard, Zap, Crown, Rocket } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  Modal
} from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { plans, authorizedAgencies } from '@/data/mock-data';
import { Plan } from '@/types';

export default function PlansPage() {
  const { addToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Current agency (demo)
  const currentAgency = authorizedAgencies[0];
  const currentPlan = plans.find((p) => p.id === currentAgency.plan);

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

  const handleSelectPlan = (plan: Plan) => {
    if (plan.id === currentAgency.plan) {
      addToast({
        type: 'info',
        title: 'Current Plan',
        message: 'You are already on this plan'
      });
      return;
    }
    setSelectedPlan(plan);
    setShowConfirmModal(true);
  };

  const handleConfirmUpgrade = async () => {
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    addToast({
      type: 'success',
      title: 'Plan Updated',
      message: `Successfully upgraded to ${selectedPlan?.name} plan`
    });

    setLoading(false);
    setShowConfirmModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">Plans & Pricing</h1>
        <p className="text-[#6c757d] mt-1">
          Choose the plan that fits your agency&apos;s verification needs
        </p>
      </div>

      {/* Current Plan Summary */}
      <Card className="bg-gradient-to-r from-[#1e3a5f] to-[#4a90a4]">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-white">
              <p className="text-sm text-white/70">Current Plan</p>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {getPlanIcon(currentAgency.plan)}
                {currentPlan?.name} Plan
              </h2>
              <p className="text-white/80 mt-1">
                {currentAgency.plan === 'unlimited'
                  ? 'Unlimited searches'
                  : `${currentAgency.searchesUsed} of ${currentAgency.searchesLimit} searches used`}
              </p>
            </div>
            <div className="text-white text-right">
              <p className="text-sm text-white/70">Monthly Cost</p>
              <p className="text-3xl font-bold">${currentPlan?.price}</p>
              {currentAgency.plan !== 'unlimited' && (
                <div className="mt-2">
                  <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#f5a623] rounded-full"
                      style={{
                        width: `${
                          (currentAgency.searchesUsed / currentAgency.searchesLimit) * 100
                        }%`
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plans Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrentPlan = plan.id === currentAgency.plan;
          const isUpgrade = plans.indexOf(plan) > plans.findIndex((p) => p.id === currentAgency.plan);

          return (
            <Card
              key={plan.id}
              className={`relative transition-all ${
                plan.recommended
                  ? 'border-2 border-[#f5a623] shadow-lg'
                  : isCurrentPlan
                  ? 'border-2 border-[#4a90a4]'
                  : 'hover:shadow-lg'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-[#f5a623] text-[#1e3a5f]">
                    Most Popular
                  </Badge>
                </div>
              )}
              {isCurrentPlan && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-[#4a90a4] text-white">Current Plan</Badge>
                </div>
              )}

              <CardHeader className="text-center pt-8">
                <div
                  className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                    plan.id === 'basic'
                      ? 'bg-[#4a90a4]/10 text-[#4a90a4]'
                      : plan.id === 'professional'
                      ? 'bg-[#f5a623]/10 text-[#f5a623]'
                      : 'bg-[#1e3a5f]/10 text-[#1e3a5f]'
                  }`}
                >
                  {getPlanIcon(plan.id)}
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
              </CardHeader>

              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#1e3a5f]">
                    ${plan.price}
                  </span>
                  <span className="text-[#6c757d]">/month</span>
                </div>

                <p className="text-[#6c757d] mb-6">
                  {plan.searches === 'unlimited'
                    ? 'Unlimited searches'
                    : `${plan.searches} searches per month`}
                </p>

                <ul className="space-y-3 mb-6 text-left">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745] mt-0.5 shrink-0" />
                      <span className="text-[#1e3a5f]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={isCurrentPlan ? 'outline' : plan.recommended ? 'primary' : 'outline'}
                  className="w-full"
                  onClick={() => handleSelectPlan(plan)}
                  disabled={isCurrentPlan}
                >
                  {isCurrentPlan
                    ? 'Current Plan'
                    : isUpgrade
                    ? 'Upgrade'
                    : 'Downgrade'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Features Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Comparison</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-[#1e3a5f]">
                  Feature
                </th>
                <th className="text-center py-3 px-4 font-semibold text-[#1e3a5f]">
                  Basic
                </th>
                <th className="text-center py-3 px-4 font-semibold text-[#1e3a5f]">
                  Professional
                </th>
                <th className="text-center py-3 px-4 font-semibold text-[#1e3a5f]">
                  Unlimited
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">Monthly Searches</td>
                <td className="py-3 px-4 text-center">10</td>
                <td className="py-3 px-4 text-center">50</td>
                <td className="py-3 px-4 text-center">Unlimited</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">Blacklist Verification</td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">AI Profile Analysis</td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">PDF Export</td>
                <td className="py-3 px-4 text-center text-[#6c757d]">—</td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">API Access</td>
                <td className="py-3 px-4 text-center text-[#6c757d]">—</td>
                <td className="py-3 px-4 text-center text-[#6c757d]">—</td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-[#6c757d]">VIP Support</td>
                <td className="py-3 px-4 text-center text-[#6c757d]">—</td>
                <td className="py-3 px-4 text-center text-[#6c757d]">—</td>
                <td className="py-3 px-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#28a745] mx-auto" />
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-[#1e3a5f] mb-1">
              Can I change plans at any time?
            </h4>
            <p className="text-[#6c757d] text-sm">
              Yes, you can upgrade or downgrade your plan at any time. Changes
              take effect immediately, and billing is prorated.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-[#1e3a5f] mb-1">
              What happens if I exceed my search limit?
            </h4>
            <p className="text-[#6c757d] text-sm">
              You&apos;ll be notified when approaching your limit. You can
              upgrade your plan or purchase additional searches as needed.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-[#1e3a5f] mb-1">
              Do unused searches roll over?
            </h4>
            <p className="text-[#6c757d] text-sm">
              No, unused searches do not roll over to the next month. We
              recommend choosing a plan that matches your typical monthly usage.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Confirm Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Plan Change"
      >
        {selectedPlan && (
          <div className="space-y-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div
                className={`w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center ${
                  selectedPlan.id === 'basic'
                    ? 'bg-[#4a90a4]/10 text-[#4a90a4]'
                    : selectedPlan.id === 'professional'
                    ? 'bg-[#f5a623]/10 text-[#f5a623]'
                    : 'bg-[#1e3a5f]/10 text-[#1e3a5f]'
                }`}
              >
                {getPlanIcon(selectedPlan.id)}
              </div>
              <h3 className="text-xl font-bold text-[#1e3a5f]">
                {selectedPlan.name} Plan
              </h3>
              <p className="text-2xl font-bold text-[#1e3a5f] mt-2">
                ${selectedPlan.price}
                <span className="text-sm text-[#6c757d] font-normal">
                  /month
                </span>
              </p>
            </div>

            <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg text-sm">
              <CreditCard className="w-4 h-4 text-yellow-600 mt-0.5" />
              <p className="text-yellow-800">
                Your card on file will be charged the difference immediately.
                New billing cycle starts today.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                loading={loading}
                onClick={handleConfirmUpgrade}
              >
                Confirm Change
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
