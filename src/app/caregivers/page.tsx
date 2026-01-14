'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, MapPin, Award, Filter, ChevronLeft } from 'lucide-react';
import {
  Card,
  CardContent,
  Button,
  Input,
  Select,
  Avatar,
  Rating,
  Badge,
  EmptyState
} from '@/components/ui';
import { Header, Footer } from '@/components/layout';
import { caregivers } from '@/data/mock-data';
import { SPECIALTIES, LOCATIONS } from '@/lib/constants';

export default function CaregiversPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const filteredCaregivers = useMemo(() => {
    return caregivers.filter((caregiver) => {
      // Search filter
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        if (
          !caregiver.name.toLowerCase().includes(term) &&
          !caregiver.specialty.toLowerCase().includes(term) &&
          !caregiver.location.toLowerCase().includes(term)
        ) {
          return false;
        }
      }

      // Specialty filter
      if (specialtyFilter && caregiver.specialty !== specialtyFilter) {
        return false;
      }

      // Location filter
      if (locationFilter && caregiver.location !== locationFilter) {
        return false;
      }

      // Rating filter
      if (ratingFilter) {
        const minRating = parseFloat(ratingFilter);
        if (caregiver.rating < minRating) {
          return false;
        }
      }

      return true;
    });
  }, [searchTerm, specialtyFilter, locationFilter, ratingFilter]);

  const clearFilters = () => {
    setSearchTerm('');
    setSpecialtyFilter('');
    setLocationFilter('');
    setRatingFilter('');
  };

  const hasFilters = searchTerm || specialtyFilter || locationFilter || ratingFilter;

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-[#4a90a4] hover:text-[#1e3a5f] mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1e3a5f] mb-2">
            Caregiver Network
          </h1>
          <p className="text-[#6c757d]">
            Browse our network of verified and rated caregivers
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <Input
                  placeholder="Search by name, specialty, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-4 h-4" />}
                />
              </div>
              <Select
                value={specialtyFilter}
                onChange={setSpecialtyFilter}
                placeholder="All Specialties"
                options={SPECIALTIES.map((s) => ({ value: s, label: s }))}
              />
              <Select
                value={locationFilter}
                onChange={setLocationFilter}
                placeholder="All Locations"
                options={LOCATIONS.map((l) => ({ value: l, label: l }))}
              />
              <Select
                value={ratingFilter}
                onChange={setRatingFilter}
                placeholder="Any Rating"
                options={[
                  { value: '4.5', label: '4.5+ Stars' },
                  { value: '4', label: '4+ Stars' },
                  { value: '3.5', label: '3.5+ Stars' },
                  { value: '3', label: '3+ Stars' }
                ]}
              />
            </div>
            {hasFilters && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-[#6c757d]">
                  <Filter className="w-4 h-4" />
                  <span>{filteredCaregivers.length} caregivers found</span>
                </div>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {filteredCaregivers.length === 0 ? (
          <EmptyState
            icon="users"
            title="No caregivers found"
            description="Try adjusting your filters to find more caregivers"
            action={{
              label: 'Clear Filters',
              onClick: clearFilters
            }}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCaregivers.map((caregiver) => (
              <Link key={caregiver.id} href={`/caregivers/${caregiver.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <Avatar
                        name={caregiver.name}
                        size="xl"
                        className="mx-auto mb-3"
                      />
                      <h3 className="font-semibold text-[#1e3a5f] text-lg">
                        {caregiver.name}
                      </h3>
                      <p className="text-sm text-[#6c757d]">
                        {caregiver.specialty}
                      </p>
                    </div>

                    <div className="flex justify-center mb-4">
                      <Rating value={caregiver.rating} showValue size="sm" />
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-[#6c757d]">
                        <MapPin className="w-4 h-4" />
                        <span>{caregiver.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6c757d]">
                        <Award className="w-4 h-4" />
                        <span>{caregiver.yearsExperience} years experience</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex flex-wrap gap-1">
                        {caregiver.certifications.slice(0, 3).map((cert, idx) => (
                          <Badge key={idx} variant="info" size="sm">
                            {cert}
                          </Badge>
                        ))}
                        {caregiver.certifications.length > 3 && (
                          <Badge variant="default" size="sm">
                            +{caregiver.certifications.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 text-center text-sm text-[#6c757d]">
                      {caregiver.reviews} reviews
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
