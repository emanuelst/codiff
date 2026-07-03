const SPLIT_DIFF_WIDTH_STORAGE_KEY = 'codiff:split-diff-width';

export const SPLIT_DIFF_DEFAULT_WIDTH = 42;
export const SPLIT_DIFF_MAX_WIDTH = 85;
export const SPLIT_DIFF_MIN_WIDTH = 15;

type SplitDiffWidthStorage = Pick<Storage, 'getItem' | 'setItem'>;

export const SPLIT_DIFF_SNAP_WIDTH = 50;
const SPLIT_DIFF_SNAP_THRESHOLD = 1.5;

export const clampSplitDiffWidth = (width: number): number => {
  const snapped =
    Math.abs(width - SPLIT_DIFF_SNAP_WIDTH) <= SPLIT_DIFF_SNAP_THRESHOLD
      ? SPLIT_DIFF_SNAP_WIDTH
      : width;
  return Math.min(SPLIT_DIFF_MAX_WIDTH, Math.max(SPLIT_DIFF_MIN_WIDTH, Math.round(snapped)));
};

export const readSplitDiffWidth = (storage: SplitDiffWidthStorage = localStorage): number => {
  const raw = storage.getItem(SPLIT_DIFF_WIDTH_STORAGE_KEY);
  if (!raw) {
    return SPLIT_DIFF_DEFAULT_WIDTH;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? clampSplitDiffWidth(parsed) : SPLIT_DIFF_DEFAULT_WIDTH;
};

export const writeSplitDiffWidth = (
  width: number,
  storage: SplitDiffWidthStorage = localStorage,
) => {
  storage.setItem(SPLIT_DIFF_WIDTH_STORAGE_KEY, String(clampSplitDiffWidth(width)));
};
