import { OPEN_VISIBLE_SECONDS, SEEN_SECONDS } from "./constants";

export type OpenSignals = {
  jsRan: boolean;
  visibleSeconds: number;
  actions: number;
  owner: boolean;
};

export function isOpened(signals: OpenSignals): boolean {
  return (
    signals.jsRan &&
    signals.visibleSeconds >= OPEN_VISIBLE_SECONDS &&
    signals.actions > 0 &&
    !signals.owner
  );
}

export type SectionTime = {
  secondsHalfOnScreen: number;
};

export function isSeen(section: SectionTime): boolean {
  return section.secondsHalfOnScreen >= SEEN_SECONDS;
}