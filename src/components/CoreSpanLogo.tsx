interface CoreSpanLogoProps {
  variant?: "horizontal" | "stacked";
}

export function CoreSpanMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/corespan-mark.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain select-none`}
    />
  );
}

export function CoreSpanLogo({ variant = "horizontal" }: CoreSpanLogoProps) {
  if (variant === "stacked") {
    return (
      <div className="inline-flex flex-col items-start gap-2 select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/corespan-logo.png"
          alt="CoreSpan Technologies"
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/corespan-logo.png"
        alt="CoreSpan Technologies"
        className="h-7 sm:h-9 md:h-10 w-auto object-contain"
      />
    </div>
  );
}
