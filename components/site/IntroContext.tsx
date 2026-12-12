'use client';
import { createContext, useContext } from 'react';

export const IntroContext = createContext<boolean>(true);

export function useIntroReady(): boolean {
  return useContext(IntroContext);
}
