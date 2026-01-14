'use client';

import React, { useState } from 'react';
import {
  Search,
  AlertTriangle,
  CheckCircle,
  Linkedin,
  Globe,
  Brain,
  FileDown,
  User,
  Calendar,
  Building2,
  Shield
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Badge
} from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { formatSSN, validateSSN, formatDate } from '@/lib/utils';
import { SearchResult, BlacklistEntry } from '@/types';

export default function SearchPage() {
  const [formData, setFormData] = useState({
    name: '',
    ssn: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [blacklistData, setBlacklistData] = useState<BlacklistEntry | null>(null);

  const handleSSNChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatSSN(e.target.value);
    setFormData({ ...formData, ssn: formatted });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Caregiver's full name is required";
    }

    if (!formData.ssn) {
      newErrors.ssn = 'SSN is required';
    } else if (!validateSSN(formData.ssn)) {
      newErrors.ssn = 'Please enter a valid SSN (XXX-XX-XXXX)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setResult(null);
    setBlacklistData(null);

    try {
      // Check blacklist
      const blacklistEntry = await supabase.db.blacklist.check(formData.ssn);

      if (blacklistEntry) {
        // Person is on blacklist
        setBlacklistData(blacklistEntry);
        setResult({
          found: true,
          status: 'blacklisted',
          person: {
            name: blacklistEntry.name,
            ssn: formData.ssn,
            reason: blacklistEntry.reason,
            date: blacklistEntry.date,
            reportedBy: blacklistEntry.reportedBy
          }
        });
      } else {
        // Person is clean - simulate AI analysis
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setResult({
          found: false,
          status: 'clean',
          person: {
            name: formData.name,
            ssn: formData.ssn
          },
          profileAnalysis: {
            linkedin: {
              found: true,
              experience: '5 years experience in healthcare',
              certifications: 'CNA Certification verified',
              recommendations: 3
            },
            socialMedia: {
              reviewed: true,
              concerns: false,
              notes: 'No concerning content found. Posts about geriatric care.'
            },
            aiAssessment:
              'Profile consistent with experience in senior care. Stable professional trajectory observed. Certifications align with claimed qualifications.'
          }
        });
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNewSearch = () => {
    setFormData({ name: '', ssn: '' });
    setResult(null);
    setBlacklistData(null);
    setErrors({});
  };

  const maskSSN = (ssn: string) => {
    const parts = ssn.split('-');
    return `***-**-${parts[2]}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">
          Caregiver Verification
        </h1>
        <p className="text-[#6c757d] mt-1">
          Search our database to verify a caregiver&apos;s background
        </p>
      </div>

      {/* Search Form */}
      {!result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Verify Caregiver
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Caregiver's Full Name"
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                error={errors.name}
                icon={<User className="w-5 h-5" />}
              />

              <Input
                label="Social Security Number (SSN)"
                type="text"
                placeholder="XXX-XX-XXXX"
                value={formData.ssn}
                onChange={handleSSNChange}
                error={errors.ssn}
                maxLength={11}
                className="ssn-input"
                icon={<Shield className="w-5 h-5" />}
                hint="Format: XXX-XX-XXXX"
              />

              <Button
                type="submit"
                className="w-full"
                loading={loading}
                icon={<Search className="w-4 h-4" />}
              >
                {loading ? 'Verifying...' : 'Verify Caregiver'}
              </Button>
            </form>

            {/* Demo hint */}
            <div className="mt-6 p-4 bg-[#4a90a4]/10 rounded-lg">
              <p className="text-sm text-[#1e3a5f] font-medium mb-1">
                Demo: Try These SSNs
              </p>
              <p className="text-xs text-[#6c757d]">
                Blacklisted: 123-45-6789 (Maria Garcia)
                <br />
                Clean: Any other SSN format
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results - Blacklisted */}
      {result && result.status === 'blacklisted' && blacklistData && (
        <Card className="border-2 border-[#dc3545]">
          <CardHeader className="bg-[#dc3545]/10">
            <CardTitle className="flex items-center gap-2 text-[#dc3545]">
              <AlertTriangle className="w-6 h-6" />
              ALERT - PERSON NOT RECOMMENDED
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#dc3545]/10 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-[#dc3545]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1e3a5f]">
                    {blacklistData.name}
                  </h3>
                  <p className="text-[#6c757d]">SSN: {maskSSN(formData.ssn)}</p>
                </div>
              </div>

              <div className="bg-[#dc3545]/5 rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#dc3545] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#1e3a5f]">Reason</p>
                    <p className="text-[#6c757d]">{blacklistData.reason}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#dc3545] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#1e3a5f]">Incident Date</p>
                    <p className="text-[#6c757d]">
                      {formatDate(blacklistData.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#dc3545] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#1e3a5f]">Reported By</p>
                    <p className="text-[#6c757d]">{blacklistData.reportedBy}</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Warning:</strong> This person has been reported in our
                  database for breach of responsibilities. We recommend against
                  hiring this individual for caregiving positions.
                </p>
              </div>

              <Button
                onClick={handleNewSearch}
                variant="outline"
                className="w-full"
              >
                Start New Search
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results - Clean */}
      {result && result.status === 'clean' && result.profileAnalysis && (
        <Card className="border-2 border-[#28a745]">
          <CardHeader className="bg-[#28a745]/10">
            <CardTitle className="flex items-center gap-2 text-[#28a745]">
              <CheckCircle className="w-6 h-6" />
              VERIFICATION COMPLETED
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Person Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#28a745]/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#28a745]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1e3a5f]">
                    {result.person?.name}
                  </h3>
                  <p className="text-[#6c757d]">
                    SSN: {maskSSN(result.person?.ssn || '')}
                  </p>
                  <Badge variant="success" className="mt-1">
                    Not found on blacklist
                  </Badge>
                </div>
              </div>

              {/* Profile Analysis */}
              <div>
                <h4 className="font-semibold text-[#1e3a5f] mb-3 flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  PUBLIC PROFILE ANALYSIS
                </h4>

                <div className="space-y-4">
                  {/* LinkedIn */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Linkedin className="w-5 h-5 text-[#0077b5]" />
                      <span className="font-medium text-[#1e3a5f]">LinkedIn</span>
                      <Badge variant="success" size="sm">
                        Found
                      </Badge>
                    </div>
                    <ul className="space-y-1 text-sm text-[#6c757d] ml-7">
                      <li>• {result.profileAnalysis.linkedin.experience}</li>
                      <li>• {result.profileAnalysis.linkedin.certifications}</li>
                      <li>
                        • {result.profileAnalysis.linkedin.recommendations}{' '}
                        employer recommendations
                      </li>
                    </ul>
                  </div>

                  {/* Social Media */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="w-5 h-5 text-[#4a90a4]" />
                      <span className="font-medium text-[#1e3a5f]">
                        Social Media
                      </span>
                      <Badge variant="success" size="sm">
                        Reviewed
                      </Badge>
                    </div>
                    <ul className="space-y-1 text-sm text-[#6c757d] ml-7">
                      <li>
                        • No concerning content{' '}
                        {result.profileAnalysis.socialMedia.concerns
                          ? 'found'
                          : ''}
                      </li>
                      <li>• {result.profileAnalysis.socialMedia.notes}</li>
                    </ul>
                  </div>

                  {/* AI Assessment */}
                  <div className="bg-[#1e3a5f]/5 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-5 h-5 text-[#1e3a5f]" />
                      <span className="font-medium text-[#1e3a5f]">
                        AI Assessment
                      </span>
                    </div>
                    <p className="text-sm text-[#6c757d] ml-7 italic">
                      &ldquo;{result.profileAnalysis.aiAssessment}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  className="flex-1"
                  icon={<FileDown className="w-4 h-4" />}
                  onClick={() => alert('PDF download feature coming soon!')}
                >
                  Download PDF Report
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleNewSearch}
                >
                  Start New Search
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {loading && (
        <Card>
          <CardContent className="p-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#4a90a4]/10 mb-4">
                <Search className="w-8 h-8 text-[#4a90a4] animate-pulse" />
              </div>
              <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">
                Verifying Caregiver...
              </h3>
              <p className="text-[#6c757d]">
                Please wait while we check our database and analyze public profiles.
              </p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm text-[#6c757d]">
                  <div className="w-2 h-2 rounded-full bg-[#28a745] animate-pulse"></div>
                  Checking blacklist database...
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#6c757d]">
                  <div className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse"></div>
                  Analyzing LinkedIn profile...
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#6c757d]">
                  <div className="w-2 h-2 rounded-full bg-[#4a90a4] animate-pulse"></div>
                  Running AI assessment...
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
