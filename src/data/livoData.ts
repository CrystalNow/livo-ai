export interface Participant {
  id: 'conrad' | 'elena' | 'sofia' | 'maya';
  name: string;
  role: string;
  videoSrc: string;
  avatarSrc: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  defaultMuted: boolean;
  timestamp: string;
  quote: string;
  trailingWord: string;
  insight: string;
}

export const PARTICIPANTS: Participant[] = [
  {
    id: 'conrad',
    name: 'Conrad',
    role: 'Product Lead',
    videoSrc: '/assets/participants/conrad_video.png',
    avatarSrc: '/assets/participants/conrad_avatar.png',
    position: 'top-left',
    defaultMuted: false,
    timestamp: '05:45',
    quote: 'The only thing left is to get the final illustration,',
    trailingWord: 'and',
    insight: 'Action item detected: Assign illustration handoff to design team.',
  },
  {
    id: 'elena',
    name: 'Elena',
    role: 'Engineering Manager',
    videoSrc: '/assets/participants/elena_video.png',
    avatarSrc: '/assets/participants/elena_avatar.png',
    position: 'top-right',
    defaultMuted: false,
    timestamp: '06:02',
    quote: 'Staging passes all checks. We can ship once QA signs off on',
    trailingWord: 'mobile',
    insight: 'Milestone noted: Release candidate ready pending mobile QA.',
  },
  {
    id: 'sofia',
    name: 'Sofia',
    role: 'Design Director',
    videoSrc: '/assets/participants/sofia_video.png',
    avatarSrc: '/assets/participants/sofia_avatar.png',
    position: 'bottom-left',
    defaultMuted: true,
    timestamp: '04:34',
    quote: 'Go with the slim variant. The thick one is only for the web',
    trailingWord: 'dashboard',
    insight: 'Decision recorded: Slim icon variant approved for mobile layout.',
  },
  {
    id: 'maya',
    name: 'Maya',
    role: 'Research Lead',
    videoSrc: '/assets/participants/maya_video.png',
    avatarSrc: '/assets/participants/maya_avatar.png',
    position: 'bottom-right',
    defaultMuted: true,
    timestamp: '06:18',
    quote: 'Usability interviews show teams cut note-taking time down by',
    trailingWord: 'half',
    insight: 'Key metric shared: 50% reduction in manual meeting recaps.',
  },
];

export const WAVEFORM_HEIGHTS = [
  16, 22, 12, 34, 48, 20, 14, 52, 68, 38, 18, 42, 74, 56, 26, 18, 60, 44, 22,
  14, 30, 58, 82, 46, 24, 36, 62, 40, 20, 16, 52, 70, 32, 22, 44, 66, 38, 18,
  26, 54, 40, 22, 16, 28, 36, 20, 14, 24, 18, 12,
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: string;
  detail: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Join any live call',
    description:
      'Invite Livo AI to Zoom, Google Meet, or Microsoft Teams in one click. No browser extensions or manual recording setup required.',
    icon: 'ri-vidicon-line',
    detail: 'Calendar auto-sync joins scheduled meetings on time.',
  },
  {
    number: '02',
    title: 'Real-time speaker analysis',
    description:
      'Voice fingerprinting identifies every speaker accurately and streams live transcripts alongside context-aware prompts as the conversation moves.',
    icon: 'ri-voiceprint-line',
    detail: '98.4% speaker attribution accuracy across 36 languages.',
  },
  {
    number: '03',
    title: 'Instant action summaries',
    description:
      'The moment the call ends, owners, decisions, and next steps are structured and synced directly into Slack, Linear, Notion, or HubSpot.',
    icon: 'ri-sparkling-2-line',
    detail: 'Delivered within 12 seconds after the meeting concludes.',
  },
];

export interface UseCaseItem {
  id: string;
  label: string;
  headline: string;
  summary: string;
  metric: string;
  metricLabel: string;
  speaker: string;
  time: string;
  snippet: string;
  actions: string[];
}

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'product',
    label: 'Product & Engineering',
    headline: 'Keep sprint reviews focused on shipping',
    summary:
      'Capture technical decisions, blockers, and design trade-offs while Livo creates ticket-ready follow-ups automatically.',
    metric: '4.6 hrs',
    metricLabel: 'Saved per engineer every week',
    speaker: 'Conrad',
    time: '05:45',
    snippet:
      'The only thing left is to get the final illustration, then Elena can flip the mobile feature flag before Friday QA.',
    actions: [
      'Assign final illustration export to Design by Thursday 14:00',
      'Flag mobile slim variant in Figma handoff document',
      'Confirm staging migration checklist with Elena',
    ],
  },
  {
    id: 'sales',
    label: 'Sales & Discovery',
    headline: 'Close deals without typing into your CRM',
    summary:
      'Surface pricing objections, competitor mentions, and live talk-track hints during discovery calls, then push structured notes to HubSpot or Salesforce.',
    metric: '+28%',
    metricLabel: 'Faster deal cycle across mid-market teams',
    speaker: 'Elena',
    time: '12:18',
    snippet:
      'Security review is their only remaining blocker before moving forward with the 120-seat annual rollout next quarter.',
    actions: [
      'Send SOC 2 Type II packet to procurement lead',
      'Draft 120-seat annual quote with Q1 onboarding schedule',
      'Loop Solutions Engineer into Tuesday architecture review',
    ],
  },
  {
    id: 'success',
    label: 'Customer Success',
    headline: 'Spot renewal risk before the QBR',
    summary:
      'Track sentiment shifts and unresolved feature requests across every customer check-in with searchable voice highlights.',
    metric: '94%',
    metricLabel: 'On-time follow-up completion rate',
    speaker: 'Sofia',
    time: '18:40',
    snippet:
      'Their analytics team loves the weekly digest, though they asked for CSV exports before expanding to the EMEA group.',
    actions: [
      'Log EMEA CSV export request in product feedback board',
      'Share custom digest template link with account champion',
      'Schedule 30-day onboarding pulse check',
    ],
  },
  {
    id: 'leadership',
    label: 'Executive Syncs',
    headline: 'Turn weekly alignments into clear accountability',
    summary:
      'Distill 60-minute leadership meetings into a concise decision log with owner assignments and direct audio timestamps.',
    metric: '12 sec',
    metricLabel: 'Average summary turnaround after wrap',
    speaker: 'Maya',
    time: '41:05',
    snippet:
      'Let us lock Q3 hiring at four engineers and revisit customer support headcount once self-serve activation passes 62%.',
    actions: [
      'Update Q3 hiring plan to 4 engineering requisitions',
      'Track self-serve activation threshold in weekly scorecard',
      'Share decision brief with department leads before noon',
    ],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For individuals and small teams eliminating manual notes.',
    monthlyPrice: 14,
    annualPrice: 11,
    ctaLabel: 'Start 31-day trial',
    features: [
      'Up to 25 recorded hours per month',
      'Real-time speaker recognition',
      'Instant meeting summaries & tasks',
      'Zoom, Meet & Teams support',
      'Slack & email recap delivery',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For growing teams needing live coaching and workflow sync.',
    monthlyPrice: 29,
    annualPrice: 23,
    highlighted: true,
    ctaLabel: 'Start for free',
    features: [
      'Unlimited meeting recordings',
      'Live recommendations during calls',
      'Custom CRM & Linear sync',
      '36-language transcription & search',
      'Team workspaces & shared highlights',
      '50% off for your first 3 months',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For organizations with strict governance and custom integrations.',
    monthlyPrice: null,
    annualPrice: null,
    ctaLabel: 'Contact sales',
    features: [
      'SSO, SAML & granular RBAC',
      'Dedicated data retention controls',
      'SOC 2 Type II & GDPR compliance',
      'Custom API & webhook pipelines',
      'Dedicated customer success architect',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does Livo AI work with Zoom, Google Meet, and Microsoft Teams?',
    answer:
      'Yes. Livo AI connects natively to Zoom, Google Meet, Microsoft Teams, and Webex. It can join automatically from your calendar or via an instant invite link.',
  },
  {
    question: 'How accurate is real-time speaker recognition?',
    answer:
      'Our acoustic diarization model recognizes individual voices with 98.4% attribution accuracy—even in fast-paced discussions with overlapping speakers and diverse accents.',
  },
  {
    question: 'How is our meeting audio and transcript data protected?',
    answer:
      'All recordings and transcripts are encrypted in transit (TLS 1.3) and at rest (AES-256). We are SOC 2 Type II certified, GDPR compliant, and never train public AI models on your private conversations.',
  },
  {
    question: 'What happens after the 31-day free trial?',
    answer:
      'You can explore every Pro feature with no credit card required. If you choose to upgrade, the current promo gives you 50% off premium features for your first 3 months. Otherwise, you can cancel anytime.',
  },
  {
    question: 'Can I share just specific moments or action items with teammates?',
    answer:
      'Yes. Every line of the transcript links directly to its audio waveform timestamp so you can send a single clip, decision note, or full summary straight to Slack, Notion, or Jira.',
  },
];
