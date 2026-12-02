import type { Room } from './types';

export const rooms: Room[] = [
  {
    id: 'r1',
    name: 'Room A-101',
    building: 'North Wing',
    capacity: 200,
    blocked: false,
    bookings: [
      { id: 'b1', start: 600, end: 660, bookedBy: 'B1' }, // 10:00–11:00
      { id: 'b2', start: 840, end: 900, bookedBy: 'B2' },
    ],
  },
];
