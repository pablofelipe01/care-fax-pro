'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  MapPin,
  Award,
  Mail,
  Phone,
  Calendar,
  Building2,
  ChevronLeft,
  Star,
  MessageSquare
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Avatar,
  Rating,
  Badge,
  Modal,
  Input
} from '@/components/ui';
import { Header, Footer } from '@/components/layout';
import { useToast } from '@/components/ui/Toast';
import { supabase } from '@/lib/supabase';
import { Caregiver, Review } from '@/types';
import { formatDate } from '@/lib/utils';

export default function CaregiverProfilePage() {
  const params = useParams();
  const { addToast } = useToast();
  const [caregiver, setCaregiver] = useState<Caregiver | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: ''
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const id = parseInt(params.id as string);
      const [caregiverData, reviewsData] = await Promise.all([
        supabase.db.caregivers.getById(id),
        supabase.db.reviews.getForCaregiver(id)
      ]);
      setCaregiver(caregiverData);
      setReviews(reviewsData);
      setLoading(false);
    };

    loadData();
  }, [params.id]);

  const handleSubmitReview = async () => {
    if (!newReview.comment.trim()) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Please write a comment'
      });
      return;
    }

    setSubmittingReview(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const review: Review = {
      id: Math.floor(Math.random() * 10000),
      caregiverId: caregiver?.id || 0,
      agencyId: 1,
      agencyName: 'ABC Home Care',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      verified: true
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
    setShowReviewModal(false);
    setSubmittingReview(false);

    addToast({
      type: 'success',
      title: 'Review Submitted',
      message: 'Thank you for your feedback!'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa]">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <Card>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="w-32 h-32 rounded-full bg-gray-200"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!caregiver) {
    return (
      <div className="min-h-screen bg-[#f8f9fa]">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-[#1e3a5f] mb-4">
            Caregiver Not Found
          </h1>
          <Link href="/caregivers">
            <Button>Back to Network</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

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

        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar name={caregiver.name} size="xl" className="w-32 h-32 text-2xl" />

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-[#1e3a5f]">
                      {caregiver.name}
                    </h1>
                    <p className="text-[#4a90a4] font-medium">
                      {caregiver.specialty}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Rating value={caregiver.rating} showValue />
                      <span className="text-sm text-[#6c757d]">
                        ({reviews.length} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowReviewModal(true)}
                      icon={<Star className="w-4 h-4" />}
                    >
                      Write Review
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => setShowContactModal(true)}
                      icon={<MessageSquare className="w-4 h-4" />}
                    >
                      Contact
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="flex items-center gap-2 text-sm text-[#6c757d]">
                    <MapPin className="w-4 h-4" />
                    <span>{caregiver.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#6c757d]">
                    <Award className="w-4 h-4" />
                    <span>{caregiver.yearsExperience} years exp.</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#6c757d]">
                    <Mail className="w-4 h-4" />
                    <span>{caregiver.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#6c757d]">
                    <Phone className="w-4 h-4" />
                    <span>{caregiver.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#6c757d] leading-relaxed">{caregiver.bio}</p>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Work Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {caregiver.experience?.map((exp) => (
                    <div
                      key={exp.id}
                      className="relative pl-6 pb-4 border-l-2 border-[#4a90a4] last:pb-0"
                    >
                      <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-[#4a90a4]"></div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-[#1e3a5f]">
                            {exp.role}
                          </h4>
                          <p className="text-sm text-[#4a90a4] flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            {exp.company}
                          </p>
                        </div>
                        <p className="text-xs text-[#6c757d] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(exp.startDate)} -{' '}
                          {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                        </p>
                      </div>
                      <p className="text-sm text-[#6c757d] mt-1">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Reviews ({reviews.length})</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReviewModal(true)}
                >
                  Write Review
                </Button>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <p className="text-center text-[#6c757d] py-4">
                    No reviews yet. Be the first to write one!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div
                        key={review.id}
                        className="pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-[#1e3a5f]">
                                {review.agencyName}
                              </p>
                              {review.verified && (
                                <Badge variant="success" size="sm">
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <Rating value={review.rating} size="sm" />
                          </div>
                          <p className="text-xs text-[#6c757d]">
                            {formatDate(review.date)}
                          </p>
                        </div>
                        <p className="text-sm text-[#6c757d]">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle>Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {caregiver.certifications.map((cert, idx) => (
                    <Badge key={idx} variant="info">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#6c757d]">Overall Rating</span>
                  <span className="font-semibold text-[#1e3a5f]">
                    {caregiver.rating.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c757d]">Total Reviews</span>
                  <span className="font-semibold text-[#1e3a5f]">
                    {reviews.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c757d]">Experience</span>
                  <span className="font-semibold text-[#1e3a5f]">
                    {caregiver.yearsExperience} years
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c757d]">Certifications</span>
                  <span className="font-semibold text-[#1e3a5f]">
                    {caregiver.certifications.length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Write a Review"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Your Rating
            </label>
            <Rating
              value={newReview.rating}
              interactive
              onChange={(value) => setNewReview({ ...newReview, rating: value })}
              size="lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Your Review
            </label>
            <textarea
              value={newReview.comment}
              onChange={(e) =>
                setNewReview({ ...newReview, comment: e.target.value })
              }
              placeholder="Share your experience working with this caregiver..."
              rows={4}
              maxLength={500}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4a90a4] focus:border-transparent resize-none"
            />
            <p className="text-xs text-[#6c757d] text-right mt-1">
              {newReview.comment.length}/500
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowReviewModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              loading={submittingReview}
              onClick={handleSubmitReview}
            >
              Submit Review
            </Button>
          </div>
        </div>
      </Modal>

      {/* Contact Modal */}
      <Modal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        title="Contact Caregiver"
      >
        <div className="space-y-4">
          <p className="text-[#6c757d]">
            Send a message to {caregiver.name} to discuss potential work
            opportunities.
          </p>

          <Input
            label="Subject"
            placeholder="e.g., Job Opportunity"
            defaultValue="Job Opportunity at ABC Home Care"
          />

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Message
            </label>
            <textarea
              placeholder="Write your message..."
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4a90a4] focus:border-transparent resize-none"
              defaultValue={`Hello ${caregiver.name},\n\nI saw your profile on CareFax PRO and would like to discuss a potential position at our agency.\n\nPlease let me know if you're interested in learning more.\n\nBest regards`}
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowContactModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                setShowContactModal(false);
                addToast({
                  type: 'success',
                  title: 'Message Sent',
                  message: `Your message has been sent to ${caregiver.name}`
                });
              }}
            >
              Send Message
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
