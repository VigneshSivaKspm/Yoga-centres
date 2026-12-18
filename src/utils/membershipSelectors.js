import { MEMBERSHIP_PLANS } from '../data/membershipPlans';

export const MEMBERSHIP_PERIOD_FILTERS = [
  'Exploring Options',
  'Single Class',
  'One Month',
  'Three Months',
  'Six Months',
  'Twelve Months',
];

export const MEMBERSHIP_LEARNING_INTERESTS = [
  'General Yoga Classes',
  'Meditation',
  'Breath Awareness',
  'Individual Instruction',
  'Yoga Workshops',
  'Complete Practice',
];

export const MEMBERSHIP_PRICE_RANGES = [
  'Exploring Options',
  'Below ₹500',
  '₹500–₹2,000',
  'Above ₹2,000–₹5,000',
  'Above ₹5,000–₹8,000',
  'Above ₹8,000–₹12,000',
  'Above ₹12,000',
];

export function filterMembershipPlans({ period, learningInterest, priceRange }) {
  return MEMBERSHIP_PLANS.filter((plan) => {
    if (period && period !== 'Exploring Options' && plan.durationFilterKey !== period) {
      return false;
    }

    if (learningInterest === 'Meditation' && plan.meditationEligibility !== 'Included') {
      return false;
    }
    if (learningInterest === 'Breath Awareness' && plan.breathAwarenessEligibility !== 'Included') {
      return false;
    }
    if (learningInterest === 'Individual Instruction' && plan.individualSessionCount < 1) {
      return false;
    }
    if (learningInterest === 'Yoga Workshops' && plan.workshopParticipationCount < 1) {
      return false;
    }
    if (learningInterest === 'Complete Practice' && plan.id !== 'complete-journey') {
      return false;
    }

    if (priceRange && priceRange !== 'Exploring Options') {
      if (priceRange === 'Below ₹500' && plan.price >= 500) return false;
      if (priceRange === '₹500–₹2,000' && (plan.price < 500 || plan.price > 2000)) return false;
      if (priceRange === 'Above ₹2,000–₹5,000' && (plan.price <= 2000 || plan.price > 5000)) return false;
      if (priceRange === 'Above ₹5,000–₹8,000' && (plan.price <= 5000 || plan.price > 8000)) return false;
      if (priceRange === 'Above ₹8,000–₹12,000' && (plan.price <= 8000 || plan.price > 12000)) return false;
      if (priceRange === 'Above ₹12,000' && plan.price <= 12000) return false;
    }

    return true;
  });
}
