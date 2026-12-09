export {};

declare global {
  interface Window {
    __redrawBgTerrain?: () => void;
    __triggerBgRipple?: (x: number, y: number) => void;
    __skillHighlightTimer?: ReturnType<typeof setTimeout>;
    __eduHighlightTimer?: ReturnType<typeof setTimeout>;
  }
}
