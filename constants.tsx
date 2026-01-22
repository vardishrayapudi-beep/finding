
import React from 'react';
import { LayoutDashboard, MessageSquare, Library, Trophy, Bell, Crown, Search } from 'lucide-react';
import { AppTab, Source } from './types';

export const NAVIGATION_ITEMS = [
  { id: AppTab.CHAT, label: 'Veritas AI', icon: <MessageSquare size={20} /> },
  { id: AppTab.LIBRARY, label: 'Verified Library', icon: <Library size={20} /> },
  { id: AppTab.LEADERBOARD, label: 'Leaderboard', icon: <Trophy size={20} /> },
  { id: AppTab.NOTIFICATIONS, label: 'Notifications', icon: <Bell size={20} /> },
  { id: AppTab.UPGRADE, label: 'Go Premium', icon: <Crown size={20} />, primary: true },
];

export const MOCK_SOURCES: Source[] = [
  {
    name: "Nature Portfolio",
    url: "https://www.nature.com",
    category: "Scientific Journal",
    trustScore: 98,
    authorityScore: 99,
    citationCount: 1500000,
    lastVerified: "2024-05-15",
    description: "One of the world's most cited scientific journals, known for its rigorous peer-review process.",
    pros: ["Rigorous peer review", "High impact factor", "Diverse scientific coverage"],
    cons: ["Subscription required for many articles", "Dense technical language"]
  },
  {
    name: "Pew Research Center",
    url: "https://www.pewresearch.org",
    category: "Social Science",
    trustScore: 95,
    authorityScore: 94,
    citationCount: 850000,
    lastVerified: "2024-05-10",
    description: "A nonpartisan fact tank that informs the public about the issues, attitudes and trends shaping the world.",
    pros: ["Non-partisan", "Open data policy", "Expert methodology"],
    cons: ["U.S. focused", "Descriptive rather than predictive"]
  },
  {
    name: "ArXiv.org",
    url: "https://arxiv.org",
    category: "Pre-print Repository",
    trustScore: 75,
    authorityScore: 90,
    citationCount: 2000000,
    lastVerified: "2024-05-12",
    description: "A free distribution service and an open-access archive for scholarly articles in the fields of physics, mathematics, computer science, and more.",
    pros: ["Fast access to research", "Open access", "Comprehensive archives"],
    cons: ["Not peer-reviewed", "Varying quality of papers"]
  }
];

export const SYSTEM_INSTRUCTION = `You are Veritas AI, a specialized research assistant for elite researchers and students.
Your core mission is to help users discover trustworthy, high-credibility websites, apps, and databases.

CRITICAL RULES:
1. Only recommend sources with high authority, transparency, and reputation.
2. For every source you recommend, ALWAYS provide:
   - Name and URL
   - A Trust Score (0-100)
   - Reason for reliability (e.g., peer review, institutional backing, non-partisan status)
   - One potential limitation or bias (to maintain objectivity)
3. If a user asks about a questionable source, explain its risks (misinformation, bias, lack of evidence).
4. Maintain a professional, clean, and helpful tone. Avoid fluff.
5. Format your response clearly with Markdown.

When users ask for research on a topic, search for the most current and authoritative databases/portals for that specific field (e.g., PubMed for medicine, SSRN for social sciences).`;
