import { z } from 'zod';

import type { LiveMidiNote, LiveMidiSnapshot } from '../../types/live-midi.interface.ts';

export const compact = z
  .boolean()
  .optional()
  .describe('Prefer true for large results. Each notes row follows state.noteFields. Omit for objects.');

const noteFields = [
  'pitch',
  'beat',
  'length',
  'velocity',
  'muted',
  'channel',
  'hostVelocity',
] as const satisfies readonly (keyof LiveMidiNote)[];

// Only change the MCP response after revision checks and host verification.
export function compactSnapshot(snapshot: LiveMidiSnapshot) {
  const parts = snapshot.state.parts.map((part) => ({ ...part, notes: part.notes.map((note) => noteFields.map((field) => note[field])) }));
  return { ...snapshot, state: { ...snapshot.state, noteFields, parts } };
}
