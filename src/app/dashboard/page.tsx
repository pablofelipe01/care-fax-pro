'use client';

import React from 'react';
import Link from 'next/link';
import {
  Search,
  TrendingUp,
  Users,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Clock
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  Avatar,
  Rating
} from '@/components/ui';
import { authorizedAgencies, searchHistory, caregivers } from '@/data/mock-data';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  // Get current agency (demo uses first agency)
  const currentAgency = authorizedAgencies[0];
  const recentSearches = searchHistory.slice(0, 5);
  const topCaregivers = caregivers
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const searchesRemaining =
    currentAgency.plan === 'unlimited'
      ? 'Unlimited'
      : currentAgency.searchesLimit - currentAgency.searchesUsed;

  const usagePercentage =
    currentAgency.plan === 'unlimited'
      ? 0
      : (currentAgency.searchesUsed / currentAgency.searchesLimit) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">
            Welcome back, {currentAgency.name}!
          </h1>
          <p className="text-[#6c757d] mt-1">
            Here&apos;s your verification dashboard overview
          </p>
        </div>
        <Link href="/dashboard/search">
          <Button
            icon={<Search className="w-4 h-4" />}
            className="bg-[#f5a623] hover:bg-[#e09600] text-[#1e3a5f]"
          >
            New Verification
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Plan Card */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#1e3a5f]/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#1e3a5f]" />
              </div>
              <Badge variant="info" size="sm">
                {currentAgency.plan.charAt(0).toUpperCase() +
                  currentAgency.plan.slice(1)}
              </Badge>
            </div>
            <p className="text-sm text-[#6c757d]">Current Plan</p>
            <p className="text-xl font-bold text-[#1e3a5f]">
              {searchesRemaining} searches left
            </p>
            {currentAgency.plan !== 'unlimited' && (
              <div className="mt-2">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4a90a4] rounded-full transition-all"
                    style={{ width: `${usagePercentage}%` }}
                  />
                </div>
                <p className="text-xs text-[#6c757d] mt-1">
                  {currentAgency.searchesUsed} of {currentAgency.searchesLimit} used
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Total Searches */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#4a90a4]/10 flex items-center justify-center">
                <Search className="w-5 h-5 text-[#4a90a4]" />
              </div>
            </div>
            <p className="text-sm text-[#6c757d]">Total Searches</p>
            <p className="text-xl font-bold text-[#1e3a5f]">
              {currentAgency.searchesUsed}
            </p>
            <p className="text-xs text-[#28a745] mt-1">This month</p>
          </CardContent>
        </Card>

        {/* Clean Results */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#28a745]/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#28a745]" />
              </div>
            </div>
            <p className="text-sm text-[#6c757d]">Clean Results</p>
            <p className="text-xl font-bold text-[#1e3a5f]">
              {searchHistory.filter((s) => s.result === 'clean').length}
            </p>
            <p className="text-xs text-[#6c757d] mt-1">Not on blacklist</p>
          </CardContent>
        </Card>

        {/* Flagged Results */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#dc3545]/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#dc3545]" />
              </div>
            </div>
            <p className="text-sm text-[#6c757d]">Flagged Results</p>
            <p className="text-xl font-bold text-[#1e3a5f]">
              {searchHistory.filter((s) => s.result === 'blacklisted').length}
            </p>
            <p className="text-xs text-[#dc3545] mt-1">On blacklist</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Searches */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Searches
            </CardTitle>
            <Link href="/dashboard/history">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentSearches.length === 0 ? (
                <div className="p-6 text-center text-[#6c757d]">
                  No searches yet. Start by verifying a caregiver.
                </div>
              ) : (
                recentSearches.map((search) => (
                  <div
                    key={search.id}
                    className="flex items-center justify-between px-6 py-3 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          search.result === 'clean'
                            ? 'bg-[#28a745]/10'
                            : 'bg-[#dc3545]/10'
                        }`}
                      >
                        {search.result === 'clean' ? (
                          <CheckCircle className="w-4 h-4 text-[#28a745]" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-[#dc3545]" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-[#1e3a5f]">
                          {search.name}
                        </p>
                        <p className="text-xs text-[#6c757d]">
                          SSN: {search.ssn}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          search.result === 'clean' ? 'success' : 'danger'
                        }
                        size="sm"
                      >
                        {search.result === 'clean' ? 'Clean' : 'Flagged'}
                      </Badge>
                      <p className="text-xs text-[#6c757d] mt-1">
                        {formatDate(search.date)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Rated Caregivers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Top Rated Caregivers
            </CardTitle>
            <Link href="/caregivers">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {topCaregivers.map((caregiver) => (
                <Link
                  key={caregiver.id}
                  href={`/caregivers/${caregiver.id}`}
                  className="flex items-center justify-between px-6 py-3 hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={caregiver.name} size="md" />
                    <div>
                      <p className="font-medium text-[#1e3a5f]">
                        {caregiver.name}
                      </p>
                      <p className="text-xs text-[#6c757d]">
                        {caregiver.specialty}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Rating value={caregiver.rating} size="sm" showValue />
                    <p className="text-xs text-[#6c757d] mt-1">
                      {caregiver.reviews} reviews
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/dashboard/search">
              <div className="p-4 bg-[#1e3a5f]/5 rounded-xl hover:bg-[#1e3a5f]/10 transition-colors text-center">
                <Search className="w-6 h-6 text-[#1e3a5f] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#1e3a5f]">
                  New Search
                </p>
              </div>
            </Link>
            <Link href="/dashboard/history">
              <div className="p-4 bg-[#4a90a4]/5 rounded-xl hover:bg-[#4a90a4]/10 transition-colors text-center">
                <Clock className="w-6 h-6 text-[#4a90a4] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#1e3a5f]">
                  View History
                </p>
              </div>
            </Link>
            <Link href="/caregivers">
              <div className="p-4 bg-[#f5a623]/5 rounded-xl hover:bg-[#f5a623]/10 transition-colors text-center">
                <Users className="w-6 h-6 text-[#f5a623] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#1e3a5f]">
                  Find Caregivers
                </p>
              </div>
            </Link>
            <Link href="/dashboard/plans">
              <div className="p-4 bg-[#28a745]/5 rounded-xl hover:bg-[#28a745]/10 transition-colors text-center">
                <TrendingUp className="w-6 h-6 text-[#28a745] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#1e3a5f]">
                  Upgrade Plan
                </p>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
