'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button, Input, Card, CardContent } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const { user, error } = await supabase.auth.signIn(
        formData.email,
        formData.password
      );

      if (error) {
        addToast({
          type: 'error',
          title: 'Login Failed',
          message: error
        });
        return;
      }

      if (user) {
        addToast({
          type: 'success',
          title: 'Welcome back!',
          message: `Logged in as ${user.name}`
        });
        router.push('/dashboard');
      }
    } catch {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'An unexpected error occurred'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] via-[#2d5a8a] to-[#4a90a4] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="CareFax PRO"
              width={150}
              height={150}
              className="object-contain h-24 w-auto"
            />
          </Link>
        </div>

        <Card variant="elevated">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2">Welcome Back</h1>
              <p className="text-[#6c757d]">Sign in to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                error={errors.email}
                icon={<Mail className="w-5 h-5" />}
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  error={errors.password}
                  icon={<Lock className="w-5 h-5" />}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-[#6c757d] hover:text-[#1e3a5f]"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-[#1e3a5f] focus:ring-[#4a90a4]"
                  />
                  <span className="text-[#6c757d]">Remember me</span>
                </label>
                <a
                  href="#"
                  className="text-sm text-[#4a90a4] hover:text-[#1e3a5f] font-medium"
                >
                  Forgot password?
                </a>
              </div>

              <Button type="submit" className="w-full" loading={loading}>
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#6c757d]">
                Don&apos;t have an account?{' '}
                <Link
                  href="/register"
                  className="text-[#4a90a4] hover:text-[#1e3a5f] font-medium"
                >
                  Register your agency
                </Link>
              </p>
            </div>

            {/* Demo credentials hint */}
            <div className="mt-6 p-4 bg-[#4a90a4]/10 rounded-lg">
              <p className="text-sm text-[#1e3a5f] font-medium mb-1">
                Demo Credentials
              </p>
              <p className="text-xs text-[#6c757d]">
                Email: admin@abchomecare.com
                <br />
                Password: demo123
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-white/60 text-sm mt-6">
          By signing in, you agree to our{' '}
          <a href="#" className="text-white hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-white hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
