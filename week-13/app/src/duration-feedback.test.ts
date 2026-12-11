import { describe, expect, it } from 'vitest';
import { availabilityReason, bookingRejectionReason } from './booking';

const bookings = [{ start: 600, end: 660 }, { start: 840, end: 900 }];

describe('Week 13 fixed scenarios', () => {
  const cases = [
    ['C1', 690, 0, false, 'invalid_time'],
    ['C2', 690, 120, false, 'available'],
    ['C3', 690, 121, false, 'too_long'],
    ['C4', 630, 60, false, 'overlap'],
    ['C5', 690, 60, true, 'room_blocked'],
    ['C6', 780, 60, false, 'available'],
  ] as const;

  for (const [id, start, duration, blocked, expected] of cases) {
    it(`${id}: ${expected}`, () => {
      const request = { start, end: start + duration, now: 540, blocked, bookings };
      expect(availabilityReason(request)).toBe(expected);
      if (id === 'C3') console.info(bookingRejectionReason(request));
    });
  }

  it('C7: both bookings remain unchanged after C1–C6', () => {
    const original = [{ start: 600, end: 660 }, { start: 840, end: 900 }];
    const checkedBookings = original.map((booking) => ({ ...booking }));
    for (const [, start, duration, blocked] of cases) {
      availabilityReason({ start, end: start + duration, now: 540, blocked, bookings: checkedBookings });
    }
    expect(checkedBookings).toEqual(original);
  });

  it('C3: 121 minutes is too_long and feedback gives the input, limit and remedy', () => {
    const request = { start: 690, end: 811, now: 540, blocked: false, bookings };
    expect(availabilityReason(request)).toBe('too_long');
    expect(bookingRejectionReason(request)).toBe(
      '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.',
    );
  });
});
