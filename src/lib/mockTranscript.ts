export interface TranscriptLine {
  id: string;
  speaker: 'Agent' | 'Customer';
  startTime: number; // in seconds
  endTime: number;
  text: string;
}

export const mockTranscript: TranscriptLine[] = [
  { id: '1', speaker: 'Agent', startTime: 0, endTime: 2.5, text: 'Hello, thank you for calling CallRecords Support. My name is Alex. How can I help you today?' },
  { id: '2', speaker: 'Customer', startTime: 3.0, endTime: 6.2, text: 'Hi Alex, I’m calling about a refund status for my last transcription batch.' },
  { id: '3', speaker: 'Agent', startTime: 6.8, endTime: 11.5, text: 'I’d be happy to look into that for you. May I have your account number or the recording ID?' },
  { id: '4', speaker: 'Customer', startTime: 12.0, endTime: 15.0, text: 'Sure, it’s REC-004-99-ALPHA.' },
  { id: '5', speaker: 'Agent', startTime: 15.5, endTime: 18.2, text: 'Thank you. Just a moment while I pull up the records...' },
  { id: '6', speaker: 'Agent', startTime: 22.0, endTime: 27.5, text: 'Okay, I see here that the refund was processed yesterday, April 15th, at 4:30 PM.' },
  { id: '7', speaker: 'Customer', startTime: 28.0, endTime: 31.5, text: 'Oh, that’s great news! I haven’t seen it in my bank yet though.' },
  { id: '8', speaker: 'Agent', startTime: 32.0, endTime: 36.8, text: 'It typically takes 3 to 5 business days for the funds to appear in your account depending on your bank.' },
  { id: '9', speaker: 'Customer', startTime: 37.5, endTime: 40.2, text: 'Alright, I will keep an eye out for it. Thanks for the quick update.' },
  { id: '10', speaker: 'Agent', startTime: 40.8, endTime: 44.0, text: 'You’re very welcome! Is there anything else I can assist you with today?' },
  { id: '11', speaker: 'Customer', startTime: 44.5, endTime: 46.0, text: 'No, that’s all. Have a good day.' },
  { id: '12', speaker: 'Agent', startTime: 46.5, endTime: 48.0, text: 'Thank you, you too! Goodbye.' },
];
