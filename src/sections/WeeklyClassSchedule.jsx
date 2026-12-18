import { useState } from 'react';
import { Clock } from 'lucide-react';
import { CLASS_FORMATS } from '../data/classFormats';
import {
  TIMETABLE_CATEGORIES,
  TIMETABLE_DAYS,
  TIMETABLE_MANDATORY_NOTICE,
  TIMETABLE_SLOTS,
  WEEKLY_TIMETABLE,
} from '../data/weeklyClassTimetable';
import { formatDuration } from '../utils/formatDuration';
import { SectionHeading } from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import InformationDialog from '../components/InformationDialog';

export default function WeeklyClassSchedule() {
  const [selectedDay, setSelectedDay] = useState('All Days');
  const [selectedCategory, setSelectedCategory] = useState('All Classes');
  const [selectedSession, setSelectedSession] = useState(null);

  const visibleDays =
    selectedDay === 'All Days' ? TIMETABLE_DAYS : [selectedDay];

  const matchesCategory = (session) =>
    selectedCategory === 'All Classes' || session.category === selectedCategory;

  return (
    <section
      id="timetable"
      aria-labelledby="timetable-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE WEEKLY CIRCLE · 26 SAMPLE SESSIONS"
          title="Discover Your Preferred Practice Time."
          description="Explore eight canonical class formats organised across a sample recurring week. Select any class cell to view illustrative details."
        />

        {/* Eight Canonical Class Formats Overview */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLASS_FORMATS.map((fmt) => (
            <div
              key={fmt.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E0DACF] bg-[#FFFFFF] px-4 py-3"
            >
              <span className="text-sm font-medium text-[#292B48]">{fmt.title}</span>
              <span className="shrink-0 rounded-full bg-[#F0E9DB] px-2.5 py-0.5 text-xs font-semibold text-[#91452F]">
                {formatDuration(fmt.durationMinutes)}
              </span>
            </div>
          ))}
        </div>

        {/* Timetable Filters */}
        <div className="mt-8 space-y-4 rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/50 p-5">
          <div>
            <p className="editorial-label text-[#91452F] mb-2">Filter by Day</p>
            <div className="flex flex-wrap gap-2">
              {['All Days', ...TIMETABLE_DAYS].map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  aria-pressed={selectedDay === day}
                  className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    selectedDay === day
                      ? 'bg-[#91452F] text-[#FAF8F2]'
                      : 'border border-[#E0DACF] bg-[#FAF8F2] text-[#292B48] hover:border-[#91452F]'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="editorial-label text-[#91452F] mb-2">Filter by Practice Style</p>
            <div className="flex flex-wrap gap-2">
              {TIMETABLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#292B48] text-[#FAF8F2]'
                      : 'border border-[#E0DACF] bg-[#FAF8F2] text-[#292B48] hover:border-[#292B48]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Timetable Grid */}
        <div className="mt-8 hidden lg:block overflow-x-auto rounded-2xl border border-[#E0DACF] bg-[#FFFFFF]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E0DACF] bg-[#F0E9DB]/70">
                <th className="p-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48]">
                  Day
                </th>
                {TIMETABLE_SLOTS.map((slot) => (
                  <th
                    key={slot}
                    className="p-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48]"
                  >
                    {slot}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0DACF]">
              {visibleDays.map((day) => (
                <tr key={day} className="hover:bg-[#FAF8F2]/60">
                  <th scope="row" className="p-4 font-display text-xl text-[#292B48] align-top">
                    {day}
                  </th>
                  {TIMETABLE_SLOTS.map((slot) => {
                    const session = WEEKLY_TIMETABLE.find(
                      (s) => s.day === day && s.startTime === slot
                    );
                    if (!session) {
                      return (
                        <td key={slot} className="p-4 text-xs italic text-[#6C6973]">
                          No Sample Class
                        </td>
                      );
                    }
                    const visible = matchesCategory(session);
                    return (
                      <td key={slot} className="p-3 align-top">
                        {visible ? (
                          <button
                            type="button"
                            onClick={() => setSelectedSession(session)}
                            className="w-full rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-3 text-left transition-all hover:border-[#91452F] hover:bg-[#F3E0D8]/40 cursor-pointer"
                          >
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#91452F]">
                              {session.category}
                            </span>
                            <span className="mt-0.5 block font-medium text-sm text-[#292B48]">
                              {session.displayLabel}
                            </span>
                            <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#6C6973]">
                              <Clock className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                              {formatDuration(session.durationMinutes)}
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs text-[#6C6973]/50">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Day-Based List */}
        <div className="mt-8 space-y-5 lg:hidden">
          {visibleDays.map((day) => {
            const daySessions = WEEKLY_TIMETABLE.filter(
              (s) => s.day === day && matchesCategory(s)
            );
            return (
              <div
                key={day}
                className="rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-5"
              >
                <h3 className="font-display text-2xl text-[#292B48] border-b border-[#E0DACF] pb-2 mb-3">
                  {day}
                </h3>
                {daySessions.length > 0 ? (
                  <div className="space-y-2.5">
                    {daySessions.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSession(s)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-3.5 text-left cursor-pointer"
                      >
                        <div>
                          <span className="block text-sm font-semibold text-[#91452F]">
                            {s.startTime} · {formatDuration(s.durationMinutes)}
                          </span>
                          <span className="block font-medium text-base text-[#292B48]">
                            {s.displayLabel}
                          </span>
                          <span className="block text-xs text-[#6C6973]">
                            {s.category}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#292B48]">Details</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm italic text-[#6C6973]">
                    No Sample Class matching selected filter.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <DemoNotice className="mt-8">{TIMETABLE_MANDATORY_NOTICE}</DemoNotice>
      </div>

      <InformationDialog
        isOpen={Boolean(selectedSession)}
        onClose={() => setSelectedSession(null)}
        subtitle={`${selectedSession?.day || ''} · ${selectedSession?.startTime || ''}`}
        title={selectedSession?.classTitle || ''}
      >
        {selectedSession && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 text-xs">
              <span className="rounded-full bg-[#F0E9DB] px-3 py-1 font-semibold text-[#91452F]">
                {selectedSession.category}
              </span>
              <span className="rounded-full bg-[#EEECF6] px-3 py-1 font-semibold text-[#292B48]">
                Sample Duration: {formatDuration(selectedSession.durationMinutes)}
              </span>
            </div>
            <p className="text-base leading-relaxed text-[#303039]">
              {selectedSession.description}
            </p>
            <p className="text-sm text-[#6C6973]">
              <strong>Fictional Instructor Role:</strong> {selectedSession.instructorRole}
            </p>
            <DemoNotice>{TIMETABLE_MANDATORY_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
