import { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { rooms as sampleRooms } from '@/lib/sampleData';
import { availabilityReason } from './booking';
import ExplanationPanel from './components/ExplanationPanel';
import type { ExplanationInput } from './explain';
import { checkAvailability, parseTimeToMinutes, parseDuration } from '@/lib/validation';
import { minutesToLabel } from '@/lib/format';
import type { AvailabilityResult } from '@/lib/types';
import RoomList from '@/components/RoomList';
import Timeline from '@/components/Timeline';
import ResultBanner from '@/components/ResultBanner';

function App() {
  const [rooms, setRooms] = useState(sampleRooms);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(sampleRooms[0].id);
  const [startStr, setStartStr] = useState('');
  const [duration, setDuration] = useState('');
  const [now, setNow] = useState('09:00');
  const [reasonCode, setReasonCode] = useState<ReturnType<typeof availabilityReason>>();
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const [explanationInput, setExplanationInput] = useState<ExplanationInput>();

  function clearResult() {
    setResult(null);
    setReasonCode(undefined);
    setExplanationInput(undefined);
  }

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) ?? null;

  const candidateStart = parseTimeToMinutes(startStr);
  const minutes = parseDuration(duration);
  const candidateEnd = candidateStart !== null && minutes !== null && candidateStart + minutes <= 1440
    ? candidateStart + minutes : null;

  function handleCheck() {
    setExplanationInput(undefined);
    if (!selectedRoom) return;
    const currentTime = parseTimeToMinutes(now);
    if (candidateStart === null || candidateEnd === null || currentTime === null) {
      setReasonCode('invalid_time');
      setResult({ available: false, reason: 'Enter valid times and a positive whole-minute duration that ends by midnight.' });
      return;
    }
    const request = { start: candidateStart, end: candidateEnd, now: currentTime, blocked: selectedRoom.blocked, bookings: selectedRoom.bookings };
    const code = availabilityReason(request);
    const decision = checkAvailability(selectedRoom, request.start, request.end, request.now);
    setReasonCode(code);
    setResult(decision);
    setExplanationInput({
      roomLabel: selectedRoom.name, start: minutesToLabel(request.start), end: minutesToLabel(request.end),
      isAvailable: decision.available, reasonCode: code,
    });
  }

  function handleReset() {
    setStartStr('');
    setDuration('');
    setNow('09:00');
    clearResult();
  }

  function toggleBlocked(roomId: string) {
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, blocked: !r.blocked } : r))
    );
    clearResult();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 text-white">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Smart Campus Room Availability</h1>
              <p className="text-sm text-slate-500">
                Current time: {now} · Check if a room is free
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Select a room
          </h2>
          <RoomList rooms={rooms} selectedRoomId={selectedRoomId} onSelect={(id) => { setSelectedRoomId(id); clearResult(); }} onToggleBlocked={toggleBlocked} />
        </section>

        {selectedRoom && (
          <>
            <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Check a time slot
              </h2>
              <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
                <div>
                  <label htmlFor="start" className="mb-1 block text-sm font-medium text-slate-700">
                    Start time
                  </label>
                  <input
                    type="text" id="start" name="start"
                    value={startStr}
                    onChange={(e) => { setStartStr(e.target.value); clearResult(); }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    placeholder="HH:MM"
                  />
                </div>
                <div>
                  <label htmlFor="durationMinutes" className="mb-1 block text-sm font-medium text-slate-700">
                    Duration (minutes)
                  </label>
                  <input
                    type="text" inputMode="numeric" id="durationMinutes" name="durationMinutes"
                    value={duration}
                    onChange={(e) => { setDuration(e.target.value); clearResult(); }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
                  />
                </div>
                <div>
                  <label htmlFor="now" className="mb-1 block text-sm font-medium text-slate-700">Current time</label>
                  <input type="text" id="now" name="now" value={now}
                    onChange={(e) => { setNow(e.target.value); clearResult(); }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900" />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleCheck}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Check
                  </button>
                  <button
                    onClick={handleReset}
                    className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-600 transition-colors hover:bg-slate-50"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Times are in 24-hour format. Max booking length is 120 minutes. Start must be after
                the current time.
              </p>
            </section>

            <Timeline
              room={selectedRoom}
              candidateStart={candidateStart}
              candidateEnd={candidateEnd}
              available={result?.available ?? null}
            />

            {result && (
              <section aria-live="polite" className="space-y-2">
                <ResultBanner result={result} />
                <p className="break-words text-sm text-slate-700">isAvailable: {String(result.available)} · reasonCode: {reasonCode}</p>
              </section>
            )}
            {explanationInput && (
              <ExplanationPanel
                key={JSON.stringify(explanationInput)}
                input={explanationInput}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
        Fictional sample data — for demonstration only.
      </footer>
    </div>
  );
}

export default App;
