'use client';

import React, { useState } from 'react';
import {
  User,
  Building2,
  Mail,
  Phone,
  Lock,
  Bell,
  Shield,
  Save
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
import { Tabs, TabList, Tab, TabPanel } from '@/components/ui/Tabs';
import { useToast } from '@/components/ui/Toast';
import { authorizedAgencies } from '@/data/mock-data';

export default function SettingsPage() {
  const { addToast } = useToast();
  const currentAgency = authorizedAgencies[0];
  const [loading, setLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    agencyName: currentAgency.name,
    licenseNumber: currentAgency.licenseNumber,
    email: currentAgency.email,
    phone: currentAgency.phone || '',
    address: '123 Healthcare Ave, Miami, FL 33101',
    website: 'https://abchomecare.com'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailSearchAlerts: true,
    emailWeeklyReport: true,
    emailPlanUpdates: true,
    emailNewFeatures: false,
    pushNotifications: true
  });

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

  const handleChangePassword = async () => {
    if (!passwordData.currentPassword) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Please enter your current password'
      });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'New passwords do not match'
      });
      return;
    }

    if (passwordData.newPassword.length < 8) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Password must be at least 8 characters'
      });
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    addToast({
      type: 'success',
      title: 'Password Changed',
      message: 'Your password has been updated successfully'
    });
  };

  const handleSaveNotifications = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    addToast({
      type: 'success',
      title: 'Preferences Saved',
      message: 'Your notification preferences have been updated'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">Settings</h1>
        <p className="text-[#6c757d] mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabList>
          <Tab value="profile">
            <span className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Profile
            </span>
          </Tab>
          <Tab value="security">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Security
            </span>
          </Tab>
          <Tab value="notifications">
            <span className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </span>
          </Tab>
        </TabList>

        {/* Profile Tab */}
        <TabPanel value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Agency Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Agency Name"
                  value={profileData.agencyName}
                  onChange={(e) =>
                    setProfileData({ ...profileData, agencyName: e.target.value })
                  }
                  icon={<Building2 className="w-5 h-5" />}
                />
                <div>
                  <Input
                    label="License Number"
                    value={profileData.licenseNumber}
                    disabled
                    icon={<Shield className="w-5 h-5" />}
                  />
                  <p className="text-xs text-[#6c757d] mt-1">
                    Contact support to update your license number
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                  icon={<Mail className="w-5 h-5" />}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                  icon={<Phone className="w-5 h-5" />}
                />
              </div>

              <Input
                label="Business Address"
                value={profileData.address}
                onChange={(e) =>
                  setProfileData({ ...profileData, address: e.target.value })
                }
              />

              <Input
                label="Website"
                type="url"
                value={profileData.website}
                onChange={(e) =>
                  setProfileData({ ...profileData, website: e.target.value })
                }
              />

              <div className="pt-4 border-t border-gray-100">
                <Button
                  onClick={handleSaveProfile}
                  loading={loading}
                  icon={<Save className="w-4 h-4" />}
                >
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-[#6c757d]">Account Type</p>
                  <p className="font-semibold text-[#1e3a5f]">Agency</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-[#6c757d]">Current Plan</p>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#1e3a5f] capitalize">
                      {currentAgency.plan}
                    </p>
                    <Badge variant="success" size="sm">
                      Active
                    </Badge>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-[#6c757d]">Member Since</p>
                  <p className="font-semibold text-[#1e3a5f]">January 2024</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabPanel>

        {/* Security Tab */}
        <TabPanel value="security">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value
                  })
                }
                icon={<Lock className="w-5 h-5" />}
              />

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value
                    })
                  }
                  hint="Minimum 8 characters"
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value
                    })
                  }
                />
              </div>

              <div className="pt-4 border-t border-gray-100">
                <Button
                  onClick={handleChangePassword}
                  loading={loading}
                  icon={<Lock className="w-4 h-4" />}
                >
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Two-Factor Authentication */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1e3a5f]">
                    Enhance your account security
                  </p>
                  <p className="text-sm text-[#6c757d]">
                    Add an extra layer of protection to your account
                  </p>
                </div>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Sessions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-[#1e3a5f]">
                      Chrome on macOS
                    </p>
                    <p className="text-sm text-[#6c757d]">
                      Miami, FL • Current session
                    </p>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-[#1e3a5f]">Safari on iPhone</p>
                    <p className="text-sm text-[#6c757d]">
                      Miami, FL • Last active 2 hours ago
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[#dc3545]">
                    Revoke
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabPanel>

        {/* Notifications Tab */}
        <TabPanel value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  key: 'emailSearchAlerts',
                  title: 'Search Alerts',
                  description: 'Get notified when a search returns a blacklisted result'
                },
                {
                  key: 'emailWeeklyReport',
                  title: 'Weekly Report',
                  description: 'Receive a summary of your verification activity'
                },
                {
                  key: 'emailPlanUpdates',
                  title: 'Plan Updates',
                  description: 'Get notified about your plan usage and renewals'
                },
                {
                  key: 'emailNewFeatures',
                  title: 'New Features',
                  description: 'Learn about new CareFax features and improvements'
                }
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-[#1e3a5f]">{item.title}</p>
                    <p className="text-sm text-[#6c757d]">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={
                        notifications[item.key as keyof typeof notifications]
                      }
                      onChange={(e) =>
                        setNotifications({
                          ...notifications,
                          [item.key]: e.target.checked
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#4a90a4] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4a90a4]"></div>
                  </label>
                </div>
              ))}

              <div className="pt-4 border-t border-gray-100">
                <Button
                  onClick={handleSaveNotifications}
                  loading={loading}
                  icon={<Save className="w-4 h-4" />}
                >
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Push Notifications */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Push Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-[#1e3a5f]">
                    Browser Notifications
                  </p>
                  <p className="text-sm text-[#6c757d]">
                    Receive real-time updates in your browser
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.pushNotifications}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        pushNotifications: e.target.checked
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#4a90a4] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4a90a4]"></div>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabPanel>
      </Tabs>

      {/* Danger Zone */}
      <Card className="border-[#dc3545]">
        <CardHeader>
          <CardTitle className="text-[#dc3545]">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[#1e3a5f]">Delete Account</p>
              <p className="text-sm text-[#6c757d]">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Button variant="danger">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
