import { YOGA_PROGRAMMES } from './yogaProgrammes.js';
import { CLASS_FORMATS } from './classFormats.js';
import { MEMBERSHIP_PLANS } from './membershipPlans.js';
import { WORKSHOPS } from './workshops.js';

export const CONSULTATION_OPTIONS = {
  practiceInterests: [
    'Traditional Yoga',
    'Flowing Movement',
    'Gentle Practice',
    'Beginner Yoga',
    'Supported Movement',
    'Meditation',
    'Breath Awareness',
    'Yoga Philosophy',
    'Individual Instruction',
    'Exploring Options',
  ],
  experienceLevels: [
    'First-Time Yoga Explorer',
    'Beginner',
    'Returning to Yoga',
    'Regular Practitioner',
    'Experienced Practitioner',
    'Exploring Options',
  ],
  programmes: YOGA_PROGRAMMES.map((p) => p.title),
  learningFormats: [
    'Group Yoga',
    'Individual Yoga',
    'Small Group Learning',
    'Meditation Session',
    'Workshop',
    'Mixed Learning Formats',
    'Exploring Options',
  ],
  classCategories: CLASS_FORMATS.map((c) => c.title),
  meditationInterests: [
    'General Meditation Introduction',
    'Seated Meditation',
    'Guided Reflection',
    'Quiet Group Practice',
    'Exploring Options',
    'Not Applicable',
  ],
  breathInterests: [
    'General Breath Awareness',
    'Pranayama Terminology',
    'Instructor-Led Breath Awareness Education',
    'Exploring Options',
    'Not Applicable',
  ],
  philosophyInterests: [
    'Introduction to Yoga Philosophy',
    'Eight Limbs of Yoga',
    'Traditional Yoga Learning',
    'Reflective Practice',
    'Exploring Options',
  ],
  durations: [
    '30 Minutes',
    '45 Minutes',
    '60 Minutes',
    '75 Minutes',
    '90 Minutes',
    'Flexible Duration',
  ],
  timePreferences: [
    'Early Morning',
    'Morning',
    'Afternoon',
    'Evening',
    'Weekend',
    'Flexible Timing',
  ],
  environments: [
    'Traditional-Inspired Yoga Hall',
    'Contemporary Indoor Studio',
    'Quiet Meditation Space',
    'Supported Practice Space',
    'Outdoor Practice Inspiration',
    'Exploring Environments',
  ],
  membershipPlans: MEMBERSHIP_PLANS.map((m) => m.title),
  membershipDurations: [
    'Single Class',
    'One Month',
    'Three Months',
    'Six Months',
    'Twelve Months',
    'Exploring Options',
  ],
  workshops: WORKSHOPS.map((w) => w.title),
  priceScenarios: [
    'Below ₹500',
    '₹500–₹2,000',
    'Above ₹2,000–₹5,000',
    'Above ₹5,000–₹8,000',
    'Above ₹8,000–₹12,000',
    'Above ₹12,000',
    'Exploring Options',
  ],
  studioVisitInterests: [
    'Explore Studio Photographs',
    'Discover the Guided Walkthrough',
    'Review Class Information',
    'Compare Memberships',
    'Explore How a Studio Visit Works',
  ],
};

export const CONSULTATION_DEFAULT = {
  practiceInterest: 'Exploring Options',
  experienceLevel: 'Exploring Options',
  preferredProgramme: 'Beginner Yoga',
  learningFormat: 'Exploring Options',
  classCategory: 'Hatha Foundations',
  meditationInterest: 'Exploring Options',
  breathInterest: 'Exploring Options',
  philosophyInterest: 'Exploring Options',
  duration: 'Flexible Duration',
  timePreference: 'Flexible Timing',
  environment: 'Exploring Environments',
  membershipPlan: 'Monthly Practice',
  membershipDuration: 'Exploring Options',
  workshopInterest: 'Introduction to Yoga Foundations',
  priceScenario: 'Exploring Options',
  studioVisitInterest: 'Explore Studio Photographs',
};

export const CONSULTATION_TOP_NOTICE =
  'Yoga consultation preview only. No actual enrolment, booking, medical assessment or payment service is available.';

export const CONSULTATION_SUBMIT_MESSAGE =
  'This is a yoga centre website demonstration. No personal or health information has been collected, no consultation request has been submitted, no yoga class or studio visit has been booked and no membership or payment has been created.';
