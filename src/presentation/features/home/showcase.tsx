import Image from "next/image";

export function Showcase() {
  return (
    <section
      aria-label="Restaurant management app"
      className="overflow-hidden bg-background px-6 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-5xl pb-[8%]">
        {/* Tablet: web dashboard */}
        <div className="w-[88%] rounded-[clamp(0.75rem,2.4vw,1.75rem)] bg-[#0a0a0a] p-[1.2%] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.55)] ring-1 ring-white/40">
          <Image
            src="/showcase/dashboard.png"
            alt="Web dashboard showing sales, order progress, top dishes and recent orders"
            width={1361}
            height={763}
            sizes="(min-width: 1072px) 880px, 82vw"
            className="h-auto w-full rounded-[clamp(0.5rem,1.6vw,1.1rem)]"
          />
        </div>

        {/* Phone: responsive layout */}
        <div className="absolute bottom-0 right-0 w-[25%] animate-hero-image">
          <div className="rounded-[clamp(0.9rem,3.4vw,2.6rem)] bg-[#0a0a0a] p-[3.5%] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/50">
            <div className="overflow-hidden rounded-[clamp(0.75rem,3vw,2.25rem)] bg-[#0a0a0a]">
              <div className="flex aspect-[400/36] items-center justify-center">
                <span className="h-[45%] w-[28%] rounded-full bg-[#222]" />
              </div>
              <Image
                src="/showcase/mobile.png"
                alt="Mobile view showing the floor tables and their ordering sessions"
                width={400}
                height={676}
                sizes="(min-width: 1072px) 240px, 24vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
