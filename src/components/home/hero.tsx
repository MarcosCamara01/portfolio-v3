import Link from 'next/link';
import { SplitTitle } from '@/components/common/split-title';
import { ArrowRight } from '@/components/common/icons';

export function Hero() {
  return (
    <section>
      <SplitTitle
        lines={['Marcos', 'Cámara']}
        className="mt-[18px] text-[clamp(64px,24.6vw,168px)] leading-[0.93] md:mt-5 md:leading-[0.91]"
      />

      <div className="hero-intro mt-5 flex max-w-[520px] flex-col gap-2.5 md:mt-6 md:gap-3">
        <p className="text-[19px] font-semibold leading-[1.3] md:text-xl">
          Full-stack developer at Togga.
        </p>
        <p className="text-[15px] leading-[1.55] text-sub md:text-base">
          I like building products end to end, which is what I do at Togga. Here I write about AI
          agents, the models behind them and how they behave in production.
        </p>
        <div className="label mt-3 flex flex-wrap gap-2">
          <Link
            href="/contact"
            className="btn-fill press inline-flex items-center gap-2.5 bg-inv px-4 py-3.5 text-inv-ink"
          >
            <span>Contact</span>
            <ArrowRight className="btn-arrow" />
          </Link>
          <Link href="/about" className="btn-line press inline-flex items-center gap-2 px-3 py-3.5">
            <span>About</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
