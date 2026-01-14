'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Award,
  Camera,
  Save,
  Plus,
  Trash2,
  ChevronLeft,
  Star
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Select,
  Badge,
  Avatar,
  Rating
} from '@/components/ui';
import { Header, Footer } from '@/components/layout';
import { useToast } from '@/components/ui/Toast';
import { caregivers, reviews } from '@/data/mock-data';
import { SPECIALTIES, LOCATIONS, CERTIFICATIONS } from '@/lib/constants';
import { formatDate } from '@/lib/utils';

export default function CaregiverProfileEditPage() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  // Using first caregiver as demo
  const caregiver = caregivers[0];
  const caregiverReviews = reviews.filter((r) => r.caregiverId === caregiver.id);

  const [profileData, setProfileData] = useState({
    name: caregiver.name,
    email: caregiver.email || '',
    phone: caregiver.phone || '',
    location: caregiver.location,
    specialty: caregiver.specialty,
    bio: caregiver.bio,
    yearsExperience: caregiver.yearsExperience.toString()
  });

  const [certifications, setCertifications] = useState(caregiver.certifications);
  const [newCertification, setNewCertification] = useState('');

  const handleSaveProfile = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your profile has been saved successfully'
    });
  };

  const handleAddCertification = () => {
    if (newCertification && !certifications.includes(newCertification)) {
      setCertifications([...certifications, newCertification]);
      setNewCertification('');
    }
  };

  const handleRemoveCertification = (cert: string) => {
    setCertifications(certifications.filter((c) => c !== cert));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/caregivers"
          className="inline-flex items-center gap-1 text-[#4a90a4] hover:text-[#1e3a5f] mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Network
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1e3a5f]">My Caregiver Profile</h1>
          <p className="text-[#6c757d] mt-1">
            Manage your public profile visible to healthcare agencies
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Photo */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Photo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar name={profileData.name} size="xl" className="w-24 h-24 text-2xl" />
                    <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center hover:bg-[#2d5a8a]">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      Upload Photo
                    </Button>
                    <p className="text-xs text-[#6c757d] mt-2">
                      JPG, PNG or GIF. Max size 5MB.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={profileData.name}
                    onChange={(e) =>
                      setProfileData({ ...profileData, name: e.target.value })
                    }
                    icon={<User className="w-5 h-5" />}
                  />
                  <Input
                    label="Years of Experience"
                    type="number"
                    value={profileData.yearsExperience}
                    onChange={(e) =>
                      setProfileData({ ...profileData, yearsExperience: e.target.value })
                    }
                    icon={<Briefcase className="w-5 h-5" />}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData({ ...profileData, email: e.target.value })
                    }
                    icon={<Mail className="w-5 h-5" />}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) =>
                      setProfileData({ ...profileData, phone: e.target.value })
                    }
                    icon={<Phone className="w-5 h-5" />}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Select
                    label="Location"
                    value={profileData.location}
                    onChange={(value) =>
                      setProfileData({ ...profileData, location: value })
                    }
                    options={LOCATIONS.map((l) => ({ value: l, label: l }))}
                  />
                  <Select
                    label="Specialty"
                    value={profileData.specialty}
                    onChange={(value) =>
                      setProfileData({ ...profileData, specialty: value })
                    }
                    options={SPECIALTIES.map((s) => ({ value: s, label: s }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-1.5">
                    Bio
                  </label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) =>
                      setProfileData({ ...profileData, bio: e.target.value })
                    }
                    placeholder="Tell agencies about yourself, your experience, and what makes you a great caregiver..."
                    rows={5}
                    maxLength={1000}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4a90a4] focus:border-transparent resize-none"
                  />
                  <p className="text-xs text-[#6c757d] text-right mt-1">
                    {profileData.bio.length}/1000
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {certifications.map((cert) => (
                    <Badge key={cert} variant="info" className="flex items-center gap-1">
                      {cert}
                      <button
                        onClick={() => handleRemoveCertification(cert)}
                        className="ml-1 hover:text-[#dc3545]"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Select
                    value={newCertification}
                    onChange={setNewCertification}
                    placeholder="Select certification"
                    options={CERTIFICATIONS.filter(
                      (c) => !certifications.includes(c)
                    ).map((c) => ({ value: c, label: c }))}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    onClick={handleAddCertification}
                    disabled={!newCertification}
                    icon={<Plus className="w-4 h-4" />}
                  >
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleSaveProfile}
                loading={loading}
                icon={<Save className="w-4 h-4" />}
                size="lg"
              >
                Save Profile
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Rating value={caregiver.rating} showValue size="lg" className="justify-center" />
                  <p className="text-sm text-[#6c757d] mt-1">
                    Based on {caregiverReviews.length} reviews
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#1e3a5f]">
                      {caregiverReviews.length}
                    </p>
                    <p className="text-xs text-[#6c757d]">Reviews</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#1e3a5f]">
                      {certifications.length}
                    </p>
                    <p className="text-xs text-[#6c757d]">Certifications</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  Recent Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                {caregiverReviews.length === 0 ? (
                  <p className="text-center text-[#6c757d] py-4">
                    No reviews yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {caregiverReviews.slice(0, 3).map((review) => (
                      <div
                        key={review.id}
                        className="pb-3 border-b border-gray-100 last:border-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <Rating value={review.rating} size="sm" />
                          <span className="text-xs text-[#6c757d]">
                            {formatDate(review.date)}
                          </span>
                        </div>
                        <p className="text-sm text-[#6c757d] line-clamp-2">
                          {review.comment}
                        </p>
                        <p className="text-xs text-[#4a90a4] mt-1">
                          - {review.agencyName}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Profile Visibility */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Visibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-3 bg-[#28a745]/10 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#28a745]"></div>
                    <span className="text-sm font-medium text-[#1e3a5f]">
                      Public
                    </span>
                  </div>
                  <Badge variant="success" size="sm">
                    Active
                  </Badge>
                </div>
                <p className="text-xs text-[#6c757d] mt-2">
                  Your profile is visible to all registered agencies in the
                  CareFax network.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
