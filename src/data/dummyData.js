export const overviewData = [
  {
    title: 'Total Followers',
    value: '124.5K',
    change: 12.5,
    trend: 'up',
  },
  {
    title: 'Engagement Rate',
    value: '5.2%',
    change: -0.8,
    trend: 'down',
  },
  {
    title: 'Reach & Impressions',
    value: '1.2M',
    change: 8.4,
    trend: 'up',
  },
  {
    title: 'Growth',
    value: '+4.1%',
    change: 2.1,
    trend: 'up',
  },
];

export const followerGrowthData = [
  { name: 'Jan', followers: 100 },
  { name: 'Feb', followers: 105 },
  { name: 'Mar', followers: 108 },
  { name: 'Apr', followers: 112 },
  { name: 'May', followers: 118 },
  { name: 'Jun', followers: 124.5 },
];

export const engagementBreakdownData = [
  { name: 'Likes', value: 65, fill: 'var(--chart-1)' },
  { name: 'Comments', value: 20, fill: 'var(--chart-2)' },
  { name: 'Shares', value: 15, fill: 'var(--chart-3)' },
];

export const activeTimeData = [
  { time: '6am', users: 1200 },
  { time: '9am', users: 3500 },
  { time: '12pm', users: 4800 },
  { time: '3pm', users: 3200 },
  { time: '6pm', users: 5600 },
  { time: '9pm', users: 4100 },
];

export const postAnalyticsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    type: 'Recent',
    likes: '12.4K',
    comments: '342',
    shares: '89',
    engagementRate: '6.2%',
    caption: 'Embracing the minimalist aesthetic today ✨'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1515378960530-7c0da6231faa?auto=format&fit=crop&q=80&w=200',
    type: 'Top Performing',
    likes: '45.2K',
    comments: '1.2K',
    shares: '450',
    engagementRate: '8.4%',
    caption: 'My updated workspace setup. What do you think?'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&q=80&w=200',
    type: 'Low Engagement',
    likes: '2.1K',
    comments: '45',
    shares: '12',
    engagementRate: '1.8%',
    caption: 'A quick coffee run before the meeting.'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=200',
    type: 'Recent',
    likes: '8.9K',
    comments: '156',
    shares: '45',
    engagementRate: '4.5%',
    caption: 'Beach days are the best days 🌊'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=200',
    type: 'Top Performing',
    likes: '38.1K',
    comments: '890',
    shares: '310',
    engagementRate: '7.9%',
    caption: 'New design portfolio is live! Link in bio.'
  },
];

export const audienceDemographics = {
  ageGroups: [
    { range: '13-17', percentage: 12 },
    { range: '18-24', percentage: 45 },
    { range: '25-34', percentage: 28 },
    { range: '35-44', percentage: 10 },
    { range: '45+', percentage: 5 },
  ],
  gender: [
    { type: 'Female', percentage: 65, color: 'var(--accent-lavender)' },
    { type: 'Male', percentage: 30, color: 'var(--accent-blue)' },
    { type: 'Other', percentage: 5, color: 'var(--accent-green)' },
  ]
};

export const weeklySummaryText = "Your audience engagement is up by 4.1% this week, primarily driven by video content posted between 6 PM and 9 PM. Consider posting more visual setups, as your 'workspace' post gained 8.4% engagement rate, outperforming your average. Keep the momentum going!";
