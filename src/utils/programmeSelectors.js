import { YOGA_PROGRAMMES } from '../data/yogaProgrammes';
import { CLASS_FORMATS } from '../data/classFormats';
import { MEMBERSHIP_PLANS } from '../data/membershipPlans';

const INTEREST_TO_PROGRAMMES = {
  'Traditional Yoga': ['hatha-yoga', 'ashtanga-yoga', 'yoga-philosophy'],
  'Flowing Movement': ['vinyasa-yoga', 'working-professionals'],
  'Structured Yoga Learning': ['ashtanga-yoga', 'hatha-yoga'],
  'Gentle Yoga': ['gentle-restorative', 'chair-yoga'],
  'Beginner Yoga': ['beginner-yoga', 'hatha-yoga'],
  Meditation: ['meditation-mindfulness'],
  'Breath Awareness': ['pranayama-breath'],
  'Supported Movement': ['chair-yoga', 'gentle-restorative'],
  'Yoga Philosophy': ['yoga-philosophy'],
  'Individual Guidance': ['individual-instruction'],
  'Exploring Options': YOGA_PROGRAMMES.map((p) => p.id),
};

const ENVIRONMENT_TO_AREAS = {
  'Traditional-Inspired Yoga Hall': ['sunrise-hall'],
  'Contemporary Indoor Studio': ['flow-studio', 'sunrise-hall'],
  'Quiet Meditation Space': ['quiet-circle', 'reflection-corner'],
  'Outdoor Practice Inspiration': ['sunrise-hall', 'quiet-circle', 'flow-studio'],
  'Chair-Supported Practice Space': ['gentle-practice-room'],
  'Exploring Environments': null,
};

export function matchPracticeCircleProgrammes(prefs) {
  let matches = [...YOGA_PROGRAMMES];

  // Filter by practice interest
  const interestIds = INTEREST_TO_PROGRAMMES[prefs.practiceInterest];
  if (interestIds && prefs.practiceInterest !== 'Exploring Options') {
    matches = matches.filter((p) => interestIds.includes(p.id));
  }

  // Filter by environment
  const envAreas = ENVIRONMENT_TO_AREAS[prefs.environment];
  if (envAreas) {
    matches = matches.filter((p) =>
      p.studioAreaIds.some((areaId) => envAreas.includes(areaId))
    );
  }

  // Filter by format
  if (prefs.learningFormat === 'Meditation Session') {
    matches = matches.filter((p) =>
      ['meditation-mindfulness', 'pranayama-breath', 'yoga-philosophy'].includes(p.id)
    );
  } else if (prefs.learningFormat === 'Individual Yoga Session') {
    matches = matches.filter((p) =>
      ['individual-instruction', 'beginner-yoga', 'hatha-yoga', 'womens-yoga', 'chair-yoga'].includes(p.id)
    );
  }

  // Filter by duration against associated classes
  if (prefs.duration && prefs.duration !== 'Flexible Duration') {
    const mins = parseInt(prefs.duration, 10);
    if (!Number.isNaN(mins)) {
      matches = matches.filter((p) =>
        p.classIds.some((cid) => {
          const cf = CLASS_FORMATS.find((c) => c.id === cid);
          return cf ? cf.durationMinutes === mins : true;
        })
      );
    }
  }

  // Derive relevant classes & memberships
  const classIds = [...new Set(matches.flatMap((p) => p.classIds))];
  const classes = CLASS_FORMATS.filter((c) => classIds.includes(c.id));

  const memIds = [...new Set(matches.flatMap((p) => p.membershipIds))];
  const memberships = MEMBERSHIP_PLANS.filter((m) => memIds.includes(m.id));

  return {
    programmes: matches,
    classes,
    memberships,
  };
}
