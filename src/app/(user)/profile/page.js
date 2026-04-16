'use client';

/**
 * Profile Page - User profile management
 * Features: editable form, avatar upload, animated sections
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    dateOfBirth: '1990-05-15',
    gender: 'male',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // API call would go here
    setIsEditing(false);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Profile Header Card */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] overflow-hidden"
      >
        {/* Banner */}
        <div
          className="h-32 relative"
          style={{
            background: 'linear-gradient(135deg, #FF6B9D 0%, #6C5CE7 50%, #54A0FF 100%)',
          }}
        >
          <div className="absolute inset-0 opacity-20">
            {/* Decorative pattern */}
            <svg width="100%" height="100%" opacity="0.3">
              <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>
        </div>

        {/* Avatar & Name */}
        <div className="px-6 pb-6 -mt-12 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            {/* Avatar */}
            <div className="relative">
              <div
                className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] flex items-center justify-center text-white text-3xl font-bold shadow-lg border-4 border-white"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                {formData.firstName[0]}{formData.lastName[0]}
              </div>
              <button
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white shadow-md border border-[#F0F0F0] flex items-center justify-center text-[#636E72] hover:text-[#FF6B9D] transition-colors"
                aria-label="Change avatar"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </button>
            </div>

            <div className="flex-1">
              <h2
                className="text-xl font-bold text-[#2D3436]"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                {formData.firstName} {formData.lastName}
              </h2>
              <p className="text-sm text-[#636E72]">Member since January 2024</p>
            </div>

            <Button
              variant={isEditing ? 'outline' : 'primary'}
              size="sm"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            >
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Personal Information */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
      >
        <h3
          className="text-lg font-semibold text-[#2D3436] mb-6"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Personal Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            disabled={!isEditing}
            required
          />
          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            disabled={!isEditing}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            required
            helperText="We'll never share your email"
          />
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <Input
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <div>
            <label
              className="block text-sm font-medium text-[#636E72] mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Gender
            </label>
            <div className="flex gap-4">
              {['male', 'female', 'other'].map((gender) => (
                <label
                  key={gender}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all duration-200 text-sm capitalize ${
                    formData.gender === gender
                      ? 'border-[#FF6B9D] bg-[#FFF0F5] text-[#FF6B9D]'
                      : 'border-[#E8E8E8] text-[#636E72] hover:border-[#D0D0D0]'
                  } ${!isEditing ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={formData.gender === gender}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      formData.gender === gender
                        ? 'border-[#FF6B9D]'
                        : 'border-[#D0D0D0]'
                    }`}
                  >
                    {formData.gender === gender && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-[#FF6B9D]"
                      />
                    )}
                  </span>
                  {gender}
                </label>
              ))}
            </div>
          </div>
        </div>

        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 mt-6 pt-6 border-t border-[#F0F0F0]"
          >
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
            <Button variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Change Password */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
      >
        <h3
          className="text-lg font-semibold text-[#2D3436] mb-6"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Change Password
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
          <div className="md:col-span-2">
            <Input
              label="Current Password"
              name="currentPassword"
              type="password"
              placeholder="Enter current password"
            />
          </div>
          <Input
            label="New Password"
            name="newPassword"
            type="password"
            placeholder="Enter new password"
            helperText="At least 8 characters with uppercase, lowercase, and number"
          />
          <Input
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm new password"
          />
        </div>

        <div className="mt-6 pt-6 border-t border-[#F0F0F0]">
          <Button variant="outline">Update Password</Button>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-sm border border-[#FF6B6B]/20 p-6"
      >
        <h3
          className="text-lg font-semibold text-[#FF6B6B] mb-2"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Danger Zone
        </h3>
        <p className="text-sm text-[#636E72] mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button
          className="px-4 py-2 text-sm font-medium text-[#FF6B6B] border-2 border-[#FF6B6B]/30 rounded-xl hover:bg-[#FEF2F2] transition-colors"
        >
          Delete Account
        </button>
      </motion.div>
    </motion.div>
  );
}