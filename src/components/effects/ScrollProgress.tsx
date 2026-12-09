export function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        id="scroll-progress-bar"
        className="h-full w-full origin-left bg-cream"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
