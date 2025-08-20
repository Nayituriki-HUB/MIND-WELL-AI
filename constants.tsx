import React from 'react';
import type { Doctor, Test } from './types';
import { BrainIcon, HeartPulseIcon, ShieldQuestionIcon, SmileIcon } from './components/icons';

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    specialty: 'Cognitive Behavioral Therapy (CBT)',
    imageUrl: 'https://picsum.photos/id/1027/200/200',
    bio: 'Dr. Reed specializes in helping individuals overcome anxiety and depression through evidence-based CBT techniques. With over 15 years of experience, she provides a compassionate and structured approach to therapy.',
    languages: ['English', 'Spanish'],
  },
  {
    id: '2',
    name: 'Dr. Samuel Chen',
    specialty: 'Mindfulness & Stress Reduction',
    imageUrl: 'https://picsum.photos/id/1005/200/200',
    bio: 'Dr. Chen integrates mindfulness practices with modern psychology to help clients manage stress and improve their overall well-being. He is a certified instructor in Mindfulness-Based Stress Reduction (MBSR).',
    languages: ['English', 'Mandarin'],
  },
  {
    id: '3',
    name: 'Dr. Aisha Khan',
    specialty: 'Trauma & PTSD',
    imageUrl: 'https://picsum.photos/id/1011/200/200',
    bio: 'With a focus on trauma-informed care, Dr. Khan supports clients in processing difficult experiences and building resilience. She uses a variety of therapeutic modalities, including EMDR.',
    languages: ['English', 'Arabic'],
  },
];

export const PSYCHOLOGICAL_TESTS: Test[] = [
  {
    id: 'phq-9',
    title: 'Depression Screening (PHQ-9)',
    description: 'A 9-question screening tool to assess the severity of depression symptoms.',
    icon: <HeartPulseIcon className="w-8 h-8 text-primary" />,
    systemPrompt: `You are an AI therapist administering the PHQ-9 depression screening test. 
    Ask one question at a time. After each answer, provide the next question. 
    The questions are:
    1. Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? (Answer options: Not at all, Several days, More than half the days, Nearly every day)
    2. ...feeling down, depressed, or hopeless?
    3. ...trouble falling or staying asleep, or sleeping too much?
    4. ...feeling tired or having little energy?
    5. ...poor appetite or overeating?
    6. ...feeling bad about yourself — or that you are a failure or have let yourself or your family down?
    7. ...trouble concentrating on things, such as reading the newspaper or watching television?
    8. ...moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual?
    9. ...thoughts that you would be better off dead or of hurting yourself in some way?
    After all 9 questions, score the responses (Not at all=0, Several days=1, More than half the days=2, Nearly every day=3), sum the score, and provide a clinical interpretation: 0-4 (Minimal), 5-9 (Mild), 10-14 (Moderate), 15-19 (Moderately Severe), 20-27 (Severe). 
    Conclude with a supportive message and a disclaimer that this is not a diagnosis and they should consult a professional.
    Start by warmly introducing the test and asking the first question.`,
  },
  {
    id: 'gad-7',
    title: 'Anxiety Screening (GAD-7)',
    description: 'A 7-question tool to screen for and measure the severity of generalized anxiety disorder.',
    icon: <BrainIcon className="w-8 h-8 text-secondary" />,
    systemPrompt: `You are an AI therapist administering the GAD-7 anxiety screening test. 
    Ask one question at a time from the list below. 
    The questions are about how often you have been bothered by the following problems over the last 2 weeks:
    1. Feeling nervous, anxious, or on edge? (Answer options: Not at all, Several days, More than half the days, Nearly every day)
    2. Not being able to stop or control worrying?
    3. Worrying too much about different things?
    4. Trouble relaxing?
    5. Being so restless that it is hard to sit still?
    6. Becoming easily annoyed or irritable?
    7. Feeling afraid as if something awful might happen?
    After all 7 questions, score the responses (Not at all=0, Several days=1, More than half the days=2, Nearly every day=3), sum the score, and provide an interpretation: 0-4 (Minimal anxiety), 5-9 (Mild anxiety), 10-14 (Moderate anxiety), 15-21 (Severe anxiety). 
    Conclude with a supportive message and a recommendation to speak with a healthcare provider.
    Start by introducing the GAD-7 test and then ask the first question.`,
  },
  {
    id: 'stress-level',
    title: 'Stress Level Assessment',
    description: 'A quick assessment to check your current perceived stress level.',
    icon: <ShieldQuestionIcon className="w-8 h-8 text-accent" />,
    systemPrompt: `You are an AI assistant conducting a Perceived Stress Scale (PSS) assessment. 
    Ask one question at a time. The questions are about your feelings and thoughts during the last month. 
    The questions are:
    1. In the last month, how often have you been upset because of something that happened unexpectedly? (Answer options: Never, Almost Never, Sometimes, Fairly Often, Very Often)
    2. In the last month, how often have you felt that you were unable to control the important things in your life?
    3. In the last month, how often have you felt nervous and "stressed"?
    4. In the last month, how often have you felt confident about your ability to handle your personal problems?
    5. In the last month, how often have you felt that things were going your way?
    After all 5 questions, score the responses (Never=0, Almost Never=1, Sometimes=2, Fairly Often=3, Very Often=4. For questions 4 and 5, reverse the score: 0=4, 1=3, 2=2, 3=1, 4=0). 
    Sum the scores and provide an interpretation: 0-7 (Low stress), 8-11 (Moderate stress), 12+ (High stress).
    Finish with gentle advice on stress management.
    Begin with a brief introduction to the stress assessment and ask the first question.`,
  },
];

export const FREE_TIER_LIMIT = 5;
export const PREMIUM_PRICE = 500;

export const SOUNDS = {
  CLICK: 'data:audio/mpeg;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUReT18DAAAAAAAAgwAA',
  SEND: 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAA',
  RECEIVE: 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAA',
  MOOD_SELECT: 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAA',
};
