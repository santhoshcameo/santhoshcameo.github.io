import { Education } from '@/types';

export const educationList: Education[] = [
  {
    id: 'heidelberg',
    institution: 'University of Heidelberg',
    location: 'Heidelberg, Germany',
    degree: 'PhD',
    period: 'May 2023 – May 2026',
  },
  {
    id: 'nci',
    institution: 'National College of Ireland',
    location: 'Dublin, Ireland',
    degree: 'MSc in Cloud Computing (Development Stream)',
    period: 'Jan 2017 – Jan 2018',
    honors: 'First Class Honours (1:1)',
    thesis:
      'Real-time network intrusion detection using deep learning on AWS, published at IEEE Glasgow Cyber Security Conference 2018.',
  },
  {
    id: 'anna',
    institution: 'Anna University',
    location: 'Coimbatore, India',
    degree: 'B.E. in Electronics and Communication',
    period: '',
    honors: 'First Class',
  },
];
