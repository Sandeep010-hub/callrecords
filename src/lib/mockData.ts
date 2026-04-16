export interface Recording {
  id: string;
  ani: string;
  dnis: string;
  startTime: string;
  callFlow: string;
  duration: string;
  direction: 'Inbound' | 'Outbound';
  agent: {
    name: string;
    initials: string;
    color: string;
  };
  queue: string;
  mediaType: 'Audio' | 'Video';
}

export const mockRecordings: Recording[] = [
  {
    id: 'REC-001',
    ani: '+1 (512) 555-0123',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-16 10:24:15',
    callFlow: 'Main Support',
    duration: '04:32',
    direction: 'Inbound',
    agent: { name: 'Alex Chen', initials: 'AC', color: 'bg-blue-500' },
    queue: 'Customer Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-002',
    ani: '+1 (415) 555-9876',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-16 09:15:30',
    callFlow: 'Billing',
    duration: '12:45',
    direction: 'Inbound',
    agent: { name: 'Sarah Miller', initials: 'SM', color: 'bg-emerald-500' },
    queue: 'Billing & Payments',
    mediaType: 'Audio'
  },
  {
    id: 'REC-003',
    ani: 'Internal',
    dnis: '+1 (212) 555-4433',
    startTime: '2026-04-16 08:45:00',
    callFlow: 'Outbound Sales',
    duration: '02:15',
    direction: 'Outbound',
    agent: { name: 'James Wilson', initials: 'JW', color: 'bg-amber-500' },
    queue: 'Sales Dept',
    mediaType: 'Audio'
  },
  {
    id: 'REC-004',
    ani: '+1 (312) 555-2211',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-15 16:30:10',
    callFlow: 'Technical Escalation',
    duration: '25:10',
    direction: 'Inbound',
    agent: { name: 'Emily Davis', initials: 'ED', color: 'bg-purple-500' },
    queue: 'L2 Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-005',
    ani: '+1 (617) 555-7788',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-15 14:20:45',
    callFlow: 'Main Support',
    duration: '08:05',
    direction: 'Inbound',
    agent: { name: 'Michael Brown', initials: 'MB', color: 'bg-rose-500' },
    queue: 'Customer Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-006',
    ani: 'Internal',
    dnis: '+1 (404) 555-1122',
    startTime: '2026-04-15 11:05:22',
    callFlow: 'Feedback Loop',
    duration: '05:30',
    direction: 'Outbound',
    agent: { name: 'Sarah Miller', initials: 'SM', color: 'bg-emerald-500' },
    queue: 'Customer Experience',
    mediaType: 'Audio'
  },
  {
    id: 'REC-007',
    ani: '+1 (702) 555-3344',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-14 17:55:10',
    callFlow: 'Billing',
    duration: '03:45',
    direction: 'Inbound',
    agent: { name: 'Alex Chen', initials: 'AC', color: 'bg-blue-500' },
    queue: 'Billing & Payments',
    mediaType: 'Audio'
  },
  {
    id: 'REC-008',
    ani: '+1 (503) 555-6677',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-14 15:10:00',
    callFlow: 'Main Support',
    duration: '06:20',
    direction: 'Inbound',
    agent: { name: 'Emily Davis', initials: 'ED', color: 'bg-purple-500' },
    queue: 'Customer Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-009',
    ani: 'Internal',
    dnis: '+1 (206) 555-8899',
    startTime: '2026-04-13 14:40:15',
    callFlow: 'Outbound Sales',
    duration: '10:15',
    direction: 'Outbound',
    agent: { name: 'James Wilson', initials: 'JW', color: 'bg-amber-500' },
    queue: 'Sales Dept',
    mediaType: 'Audio'
  },
  {
    id: 'REC-010',
    ani: '+1 (303) 555-0011',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-13 09:30:45',
    callFlow: 'Main Support',
    duration: '07:45',
    direction: 'Inbound',
    agent: { name: 'Sarah Miller', initials: 'SM', color: 'bg-emerald-500' },
    queue: 'Customer Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-011',
    ani: '+1 (415) 555-2233',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-12 11:20:10',
    callFlow: 'Technical Escalation',
    duration: '32:45',
    direction: 'Inbound',
    agent: { name: 'Emily Davis', initials: 'ED', color: 'bg-purple-500' },
    queue: 'L2 Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-012',
    ani: 'Internal',
    dnis: '+1 (718) 555-4455',
    startTime: '2026-04-11 15:15:00',
    callFlow: 'Outbound Sales',
    duration: '04:10',
    direction: 'Outbound',
    agent: { name: 'James Wilson', initials: 'JW', color: 'bg-amber-500' },
    queue: 'Sales Dept',
    mediaType: 'Audio'
  },
  {
    id: 'REC-013',
    ani: '+1 (305) 555-6677',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-10 10:05:30',
    callFlow: 'Billing',
    duration: '09:20',
    direction: 'Inbound',
    agent: { name: 'Sarah Miller', initials: 'SM', color: 'bg-emerald-500' },
    queue: 'Billing & Payments',
    mediaType: 'Audio'
  },
  {
    id: 'REC-014',
    ani: '+1 (214) 555-8899',
    dnis: '+1 (800) 123-4567',
    startTime: '2026-04-09 14:10:45',
    callFlow: 'Main Support',
    duration: '05:45',
    direction: 'Inbound',
    agent: { name: 'Michael Brown', initials: 'MB', color: 'bg-rose-500' },
    queue: 'Customer Support',
    mediaType: 'Audio'
  },
  {
    id: 'REC-015',
    ani: 'Internal',
    dnis: '+1 (617) 555-0011',
    startTime: '2026-04-08 09:45:15',
    callFlow: 'Follow Up',
    duration: '03:10',
    direction: 'Outbound',
    agent: { name: 'Alex Chen', initials: 'AC', color: 'bg-blue-500' },
    queue: 'Customer Success',
    mediaType: 'Audio'
  }
];
