import React from 'react';

export interface WaitlistUser {
  name: string;
  email: string;
  phone: string;
  position: number;
  referralCode: string;
  referrals: number;
}

export enum AppState {
  LANDING = 'LANDING',
  SUCCESS = 'SUCCESS',
  HOW_IT_WORKS = 'HOW_IT_WORKS',
  DEMO = 'DEMO',
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}