export default function CarouselDots({ total, activeIndex, onSelect, label = 'slide' }) {
  const stepPx = 14; // 8px dot + 6px gap

  return (
    <div className="relative flex items-center gap-[6px]" role="tablist" aria-label={`Select ${label}`}>
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === activeIndex}
          aria-label={`Show ${label} ${i + 1}`}
          onClick={() => onSelect?.(i)}
          className="h-[8px] w-[8px] rounded-full bg-cocoa/25 transition-colors duration-300 hover:bg-cocoa/45"
        />
      ))}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[8px] w-[8px] rounded-full bg-cocoa transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(${activeIndex * stepPx}px)` }}
      />
    </div>
  );
}
