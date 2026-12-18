import { CLASS_FORMAT_MAP } from './classFormats.js';

export const TIMETABLE_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const TIMETABLE_SLOTS = ['6:00 AM', '8:00 AM', '5:30 PM', '7:00 PM'];

export const TIMETABLE_CATEGORIES = [
  'All Classes',
  'Traditional Yoga',
  'Flow Yoga',
  'Beginner Yoga',
  'Gentle Practice',
  'Supported Movement',
  'Meditation',
  'Breath Awareness',
];

const RAW_SESSIONS = [
  // Monday (4)
  { id: 'mon-0600', day: 'Monday', startTime: '6:00 AM', classId: 'hatha-foundations' },
  { id: 'mon-0800', day: 'Monday', startTime: '8:00 AM', classId: 'beginner-yoga-class' },
  { id: 'mon-1730', day: 'Monday', startTime: '5:30 PM', classId: 'vinyasa-flow' },
  { id: 'mon-1900', day: 'Monday', startTime: '7:00 PM', classId: 'meditation-awareness' },
  // Tuesday (4)
  { id: 'tue-0600', day: 'Tuesday', startTime: '6:00 AM', classId: 'vinyasa-flow' },
  { id: 'tue-0800', day: 'Tuesday', startTime: '8:00 AM', classId: 'chair-yoga-supported', shortLabel: 'Chair Yoga' },
  { id: 'tue-1730', day: 'Tuesday', startTime: '5:30 PM', classId: 'hatha-foundations' },
  { id: 'tue-1900', day: 'Tuesday', startTime: '7:00 PM', classId: 'pranayama-education' },
  // Wednesday (4)
  { id: 'wed-0600', day: 'Wednesday', startTime: '6:00 AM', classId: 'ashtanga-introduction' },
  { id: 'wed-0800', day: 'Wednesday', startTime: '8:00 AM', classId: 'gentle-restorative-yoga', shortLabel: 'Gentle Yoga' },
  { id: 'wed-1730', day: 'Wednesday', startTime: '5:30 PM', classId: 'beginner-yoga-class' },
  { id: 'wed-1900', day: 'Wednesday', startTime: '7:00 PM', classId: 'meditation-awareness' },
  // Thursday (4)
  { id: 'thu-0600', day: 'Thursday', startTime: '6:00 AM', classId: 'hatha-foundations' },
  { id: 'thu-0800', day: 'Thursday', startTime: '8:00 AM', classId: 'chair-yoga-supported', shortLabel: 'Chair Yoga' },
  { id: 'thu-1730', day: 'Thursday', startTime: '5:30 PM', classId: 'vinyasa-flow' },
  { id: 'thu-1900', day: 'Thursday', startTime: '7:00 PM', classId: 'pranayama-education' },
  // Friday (4)
  { id: 'fri-0600', day: 'Friday', startTime: '6:00 AM', classId: 'vinyasa-flow' },
  { id: 'fri-0800', day: 'Friday', startTime: '8:00 AM', classId: 'beginner-yoga-class' },
  { id: 'fri-1730', day: 'Friday', startTime: '5:30 PM', classId: 'gentle-restorative-yoga', shortLabel: 'Gentle Yoga' },
  { id: 'fri-1900', day: 'Friday', startTime: '7:00 PM', classId: 'meditation-awareness' },
  // Saturday (4)
  { id: 'sat-0600', day: 'Saturday', startTime: '6:00 AM', classId: 'ashtanga-introduction' },
  { id: 'sat-0800', day: 'Saturday', startTime: '8:00 AM', classId: 'hatha-foundations' },
  { id: 'sat-1730', day: 'Saturday', startTime: '5:30 PM', classId: 'gentle-restorative-yoga', shortLabel: 'Gentle Yoga' },
  { id: 'sat-1900', day: 'Saturday', startTime: '7:00 PM', classId: 'meditation-awareness' },
  // Sunday (2)
  { id: 'sun-0600', day: 'Sunday', startTime: '6:00 AM', classId: 'hatha-foundations' },
  { id: 'sun-0800', day: 'Sunday', startTime: '8:00 AM', classId: 'meditation-awareness' },
];

export const WEEKLY_TIMETABLE = RAW_SESSIONS.map((session) => {
  const format = CLASS_FORMAT_MAP[session.classId];
  return {
    ...session,
    classTitle: format.title,
    displayLabel: session.shortLabel || format.title,
    category: format.category,
    durationMinutes: format.durationMinutes,
    description: format.description,
    instructorRole: format.instructorRole,
    demonstrationStatus: 'Fictional demonstration schedule entry',
  };
});

export const TIMETABLE_MANDATORY_NOTICE =
  'This recurring weekly timetable is a fictional website demonstration. It does not represent actual scheduled classes, verified instructor availability or bookable sessions.';
