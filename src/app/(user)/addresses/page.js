'use client';

/**
 * Addresses Page - Manage shipping/billing addresses
 * Features: add/edit/delete addresses, set default, animated cards
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Modal from '@/components/ui/Modal/Modal';
import Badge from '@/components/ui/Badge/Badge';

// Mock addresses
const initialAddresses = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'John Doe',
    phone: '+91 98765 43210',
    street: '123 Baby Lane, Apartment 4B',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400001',
    country: 'India',
    isDefault: true,
    type: 'home',
  },
  {
    id: 'addr-2',
    label: 'Office',
    name: 'John Doe',
    phone: '+91 98765 43211',
    street: '456 Business Park, Tower A, Floor 12',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400051',
    country: 'India',
    isDefault: false,
    type: 'office',
  },
];

const emptyAddress = {
  label: '',
  name: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  zip: '',
  country: 'India',
  type: 'home',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.25 }
  }
};

const typeIcons = {
  home: '🏠',
  office: '🏢',
  other: '📍',
};

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.label.trim()) newErrors.label = 'Label is required';
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.street.trim()) newErrors.street = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddNew = () => {
    setEditingAddress(null);
    setFormData(emptyAddress);
    setErrors({});
    setShowModal(true);
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setFormData({
      label: address.label,
      name: address.name,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      type: address.type,
    });
    setErrors({});
    setShowModal(true);
  };

  const handleSave = () => {
    if (!validate()) return;

    if (editingAddress) {
      // Update existing
      setAddresses(prev => prev.map(a =>
        a.id === editingAddress.id
          ? { ...a, ...formData }
          : a
      ));
    } else {
      // Add new
      const newAddress = {
        id: `addr-${Date.now()}`,
        ...formData,
        isDefault: addresses.length === 0,
      };
      setAddresses(prev => [...prev, newAddress]);
    }

    setShowModal(false);
  };

  const handleDelete = useCallback((id) => {
    setAddresses(prev => {
      const remaining = prev.filter(a => a.id !== id);
      // If deleted address was default, make first remaining default
      if (remaining.length > 0 && !remaining.some(a => a.isDefault)) {
        remaining[0].isDefault = true;
      }
      return remaining;
    });
  }, []);

  const handleSetDefault = useCallback((id) => {
    setAddresses(prev => prev.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-[#2D3436]"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            My Addresses
          </h2>
          <p className="text-sm text-[#636E72] mt-1">
            Manage your shipping and billing addresses
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleAddNew}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add New Address
        </Button>
      </div>

      {/* Address Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {addresses.map((address) => (
            <motion.div
              key={address.id}
              layout
              variants={cardVariants}
              exit="exit"
              className={`bg-white rounded-2xl shadow-sm border-2 p-5 relative overflow-hidden transition-all duration-300 ${
                address.isDefault
                  ? 'border-[#FF6B9D] bg-[#FFF8FA]'
                  : 'border-[#F0F0F0] hover:border-[#E0E0E0]'
              }`}
            >
              {/* Default Badge */}
              {address.isDefault && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                    DEFAULT
                  </div>
                </div>
              )}

              {/* Label & Type */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{typeIcons[address.type] || typeIcons.other}</span>
                <h3 className="font-semibold text-[#2D3436]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  {address.label}
                </h3>
              </div>

              {/* Address Details */}
              <div className="text-sm text-[#636E72] space-y-1 mb-4">
                <p className="font-medium text-[#2D3436]">{address.name}</p>
                <p>{address.street}</p>
                <p>{address.city}, {address.state} {address.zip}</p>
                <p>{address.country}</p>
                <p className="pt-1">📞 {address.phone}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4 border-t border-[#F0F0F0]">
                <button
                  onClick={() => handleEdit(address)}
                  className="text-sm font-medium text-[#54A0FF] hover:text-[#3B82F6] transition-colors"
                >
                  Edit
                </button>
                <span className="text-[#E0E0E0]">|</span>
                <button
                  onClick={() => handleDelete(address.id)}
                  className="text-sm font-medium text-[#FF6B6B] hover:text-[#EF4444] transition-colors"
                >
                  Delete
                </button>
                {!address.isDefault && (
                  <>
                    <span className="text-[#E0E0E0]">|</span>
                    <button
                      onClick={() => handleSetDefault(address.id)}
                      className="text-sm font-medium text-[#636E72] hover:text-[#FF6B9D] transition-colors"
                    >
                      Set as Default
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))}

          {/* Add New Card */}
          <motion.button
            layout
            variants={cardVariants}
            onClick={handleAddNew}
            className="bg-white rounded-2xl shadow-sm border-2 border-dashed border-[#E0E0E0] p-8 flex flex-col items-center justify-center gap-3 hover:border-[#FF6B9D] hover:bg-[#FFF8FA] transition-all duration-300 group min-h-[200px]"
          >
            <div className="w-14 h-14 rounded-full bg-[#F8F9FA] group-hover:bg-[#FFF0F5] flex items-center justify-center transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6B9D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
            <span className="text-sm font-medium text-[#636E72] group-hover:text-[#FF6B9D] transition-colors">
              Add New Address
            </span>
          </motion.button>
        </AnimatePresence>
      </motion.div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingAddress ? 'Edit Address' : 'Add New Address'}
        size="lg"
        footer={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              {editingAddress ? 'Update Address' : 'Save Address'}
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          {/* Address Type */}
          <div>
            <label className="block text-sm font-medium text-[#636E72] mb-2">
              Address Type
            </label>
            <div className="flex gap-3">
              {[
                { value: 'home', label: 'Home', icon: '🏠' },
                { value: 'office', label: 'Office', icon: '🏢' },
                { value: 'other', label: 'Other', icon: '📍' },
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                    formData.type === type.value
                      ? 'border-[#FF6B9D] bg-[#FFF0F5] text-[#FF6B9D]'
                      : 'border-[#E8E8E8] text-[#636E72] hover:border-[#D0D0D0]'
                  }`}
                >
                  <span>{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Address Label"
              name="label"
              value={formData.label}
              onChange={handleChange}
              placeholder="e.g., Home, Office"
              error={errors.label}
              required
            />
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Recipient's full name"
              error={errors.name}
              required
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              error={errors.phone}
              required
            />
            <div className="md:col-span-2">
              <Input
                label="Street Address"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="House number, building, street"
                error={errors.street}
                required
              />
            </div>
            <Input
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              error={errors.city}
              required
            />
            <Input
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
              error={errors.state}
              required
            />
            <Input
              label="ZIP / PIN Code"
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              placeholder="400001"
              error={errors.zip}
              required
            />
            <Input
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              disabled
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}