import { expect, test } from 'vite-plus/test';
import {
  clampSplitDiffWidth,
  readSplitDiffWidth,
  writeSplitDiffWidth,
} from '../lib/split-diff-width.ts';

const createStorage = (value?: string) => {
  const values = new Map<string, string>();
  if (value != null) {
    values.set('codiff:split-diff-width', value);
  }
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, nextValue: string) => {
      values.set(key, nextValue);
    },
  };
};

test('split diff width clamps to the configured bounds', () => {
  expect(clampSplitDiffWidth(0)).toBe(15);
  expect(clampSplitDiffWidth(42.4)).toBe(42);
  expect(clampSplitDiffWidth(100)).toBe(85);
});

test('split diff width reads and writes persisted values', () => {
  const storage = createStorage('61');

  expect(readSplitDiffWidth(storage)).toBe(61);

  writeSplitDiffWidth(92, storage);
  expect(readSplitDiffWidth(storage)).toBe(85);
});
