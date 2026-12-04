import { createContext, useContext, useState } from 'react';

const PROFILE_KEY = 'oceancare-profiles';
const ACTIVE_PROFILE_KEY = 'oceancare-active-profile';
const AuthContext = createContext(null);

function readProfiles() {
  const savedProfiles = window.localStorage.getItem(PROFILE_KEY);
  if (!savedProfiles) return [];

  const profiles = JSON.parse(savedProfiles);
  if (!Array.isArray(profiles) || profiles.some((profile) => typeof profile?.name !== 'string')) {
    throw new Error('Saved OceanCare profiles are invalid. Clear this site’s local storage and try again.');
  }
  return profiles;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => window.localStorage.getItem(ACTIVE_PROFILE_KEY) || '');

  function signUp(name) {
    const profiles = readProfiles();
    const existing = profiles.some((profile) => profile.name.toLocaleLowerCase() === name.toLocaleLowerCase());
    if (existing) {
      return { ok: false, message: 'A profile with that name already exists on this browser. Sign in instead.' };
    }

    window.localStorage.setItem(PROFILE_KEY, JSON.stringify([...profiles, { name }]));
    window.localStorage.setItem(ACTIVE_PROFILE_KEY, name);
    setUser(name);
    return { ok: true };
  }

  function signIn(name) {
    const profile = readProfiles().find((saved) => saved.name.toLocaleLowerCase() === name.toLocaleLowerCase());
    if (!profile) {
      return { ok: false, message: 'No local profile with that name was found. Create a profile on this browser first.' };
    }

    window.localStorage.setItem(ACTIVE_PROFILE_KEY, profile.name);
    setUser(profile.name);
    return { ok: true };
  }

  function signOut() {
    window.localStorage.removeItem(ACTIVE_PROFILE_KEY);
    setUser('');
  }

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
