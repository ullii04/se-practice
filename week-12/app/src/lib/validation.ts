import { bookingRejectionReason } from '../booking';
import type { Room, AvailabilityResult } from './types';

export function checkAvailability(
  room: Room,
  start: number,
  end: number,
  currentTime: number
): AvailabilityResult {
  const reason = bookingRejectionReason({
    start, end, now: currentTime, blocked: room.blocked, bookings: room.bookings,
  });
  return reason === null ? { available: true } : { available: false, reason };
}

export function parseTimeToMinutes(value: string): number | null {
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function parseDuration(value: string): number | null {
  if (!/^[0-9]+$/.test(value)) return null;
  const minutes = Number(value);
  return Number.isSafeInteger(minutes) && minutes > 0 ? minutes : null;
}
