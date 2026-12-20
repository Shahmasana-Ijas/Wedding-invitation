import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'weddingRsvp';

function loadStoredRsvp() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
        guests:
          typeof parsed.guests === 'number' && parsed.guests >= 1 && parsed.guests <= 20
            ? parsed.guests
            : 1,
      };
    }
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
  return null;
}

function saveStoredRsvp(payload) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}

const stored = loadStoredRsvp();

const initialState = {
  step: 'initial', // 'initial' | 'form' | 'confirmed' | 'declined'
  name: stored?.name ?? '',
  phone: stored?.phone ?? '',
  guests: stored?.guests ?? 1,
  error: null,
  hasSubmitted: Boolean(stored?.name && stored?.phone),
};

const rsvpSlice = createSlice({
  name: 'rsvp',
  initialState,
  reducers: {
    selectChoice(state, action) {
      state.error = null;
      if (action.payload === 'yes') {
        state.step = 'form';
      } else {
        state.step = 'declined';
      }
    },
    goBack(state) {
      state.error = null;
      state.step = 'initial';
    },
    setName(state, action) {
      state.name = action.payload;
      if (state.error) state.error = null;
    },
    setPhone(state, action) {
      state.phone = action.payload;
      if (state.error) state.error = null;
    },
    incrementGuests(state) {
      if (state.guests < 20) {
        state.guests += 1;
      }
    },
    decrementGuests(state) {
      if (state.guests > 1) {
        state.guests -= 1;
      }
    },
    confirmRsvp(state) {
      const trimmedName = state.name.trim();
      const trimmedPhone = state.phone.trim();

      if (!trimmedName || !trimmedPhone) {
        state.error = 'Please enter your name and phone number to confirm.';
        return;
      }

      state.name = trimmedName;
      state.phone = trimmedPhone;
      state.error = null;
      state.hasSubmitted = true;
      state.step = 'confirmed';

      saveStoredRsvp({
        name: trimmedName,
        phone: trimmedPhone,
        guests: state.guests,
      });
    },
    resetRsvp(state) {
      state.error = null;
      state.step = 'initial';
    },
  },
});

export const {
  selectChoice,
  goBack,
  setName,
  setPhone,
  incrementGuests,
  decrementGuests,
  confirmRsvp,
  resetRsvp,
} = rsvpSlice.actions;

export default rsvpSlice.reducer;
