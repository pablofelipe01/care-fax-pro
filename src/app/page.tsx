import Image from "next/image";
import Link from "next/link";
import { Shield, Users, Search, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { Footer } from "@/components/layout";
import { plans } from "@/data/mock-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="CareFax PRO"
              width={120}
              height={120}
              className="object-contain h-14 w-auto"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="primary" size="sm">
                Register
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1e3a5f] via-[#2d5a8a] to-[#4a90a4] text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Smart Caregiver Verification
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Protect your agency and clients with comprehensive background verification,
                AI-powered profile analysis, and access to our professional caregiver network.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register">
                  <Button
                    size="lg"
                    className="bg-[#f5a623] hover:bg-[#e09600] text-[#1e3a5f] font-semibold"
                    icon={<ArrowRight className="w-5 h-5" />}
                    iconPosition="right"
                  >
                    Register My Agency
                  </Button>
                </Link>
                <Link href="/caregivers/register">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-[#1e3a5f]"
                  >
                    I&apos;m a Caregiver
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#28a745] flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Verification Complete</p>
                      <p className="text-sm text-white/70">No records found on blacklist</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745]" />
                      <span>Background check verified</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745]" />
                      <span>LinkedIn profile analyzed</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745]" />
                      <span>Social media reviewed</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745]" />
                      <span>AI assessment complete</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1e3a5f] mb-4">
              Complete Verification Solution
            </h2>
            <p className="text-[#6c757d] max-w-2xl mx-auto">
              Our comprehensive platform provides everything you need to make informed
              hiring decisions and protect your clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-[#1e3a5f]/10 flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-[#1e3a5f]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">
                Blacklist Verification
              </h3>
              <p className="text-[#6c757d]">
                Instantly check if a caregiver has been reported for misconduct,
                abuse, or negligence by any agency in our network.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-[#4a90a4]/10 flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-[#4a90a4]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">
                AI Profile Analysis
              </h3>
              <p className="text-[#6c757d]">
                Our AI analyzes LinkedIn profiles and social media to provide
                insights about experience, certifications, and red flags.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-[#f5a623]/10 flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-[#f5a623]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">
                Professional Network
              </h3>
              <p className="text-[#6c757d]">
                Access our network of verified caregivers with ratings, reviews,
                and detailed profiles from agencies like yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1e3a5f] mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-[#6c757d] max-w-2xl mx-auto">
              Choose the plan that fits your agency&apos;s needs. All plans include
              blacklist verification and AI-powered analysis.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-xl p-6 border-2 transition-all ${
                  plan.recommended
                    ? 'border-[#f5a623] bg-[#f5a623]/5 relative'
                    : 'border-gray-200 hover:border-[#4a90a4]'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f5a623] text-[#1e3a5f] text-sm font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-[#1e3a5f]">
                      ${plan.price}
                    </span>
                    <span className="text-[#6c757d]">/month</span>
                  </div>
                  <p className="text-[#6c757d]">
                    {plan.searches === 'unlimited'
                      ? 'Unlimited searches'
                      : `${plan.searches} searches/month`}
                  </p>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#28a745] flex-shrink-0" />
                      <span className="text-[#1e3a5f]">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block">
                  <Button
                    variant={plan.recommended ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1e3a5f]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-white mb-2">500+</p>
              <p className="text-white/70">Registered Agencies</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">10,000+</p>
              <p className="text-white/70">Verifications Completed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">2,000+</p>
              <p className="text-white/70">Caregivers in Network</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">98%</p>
              <p className="text-white/70">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-[#4a90a4] border-2 border-white flex items-center justify-center text-white font-semibold"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
          </div>
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-4">
            Join 500+ Agencies Already Using CareFax
          </h2>
          <p className="text-[#6c757d] mb-8 max-w-2xl mx-auto">
            Start protecting your clients today with comprehensive caregiver verification.
            No credit card required to get started.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-[#f5a623] hover:bg-[#e09600] text-[#1e3a5f]"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Register My Agency
              </Button>
            </Link>
            <Link href="/caregivers">
              <Button variant="outline" size="lg">
                Browse Caregiver Network
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
