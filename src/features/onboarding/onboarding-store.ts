import { create } from 'zustand';

type OnboardingState = {
  /** Held in memory between the age check and account creation. Never saved on the device. */
  dateOfBirth: string | null;
  setDateOfBirth: (dateOfBirth: string | null) => void;
};

export const useOnboardingStore = create<OnboardingState>()((set) => ({
  dateOfBirth: null,
  setDateOfBirth: (dateOfBirth) => set({ dateOfBirth }),
}));
