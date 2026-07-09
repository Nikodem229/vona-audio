import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import { useRef } from 'react';
import { EASE_OUT_EXPO } from '../constants/motion';
import {
  EXPERIENCE_CALLOUTS,
  EXPERIENCE_MOBILE_STATS,
  EXPERIENCE_SCROLL_STEPS,
} from '../data/experience';
import { useMotionValueState } from '../hooks/useMotionValueState';
import InteractiveHeadphones, { useHeadphoneScrollTransforms } from './InteractiveHeadphones';

function ViewerCallout({ title, sub, visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="pointer-events-none rounded-md border border-zinc-700/60 bg-zinc-950/65 px-3 py-2 text-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-[2px] sm:text-left"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-100">{title}</p>
          <p className="mt-1 text-[11px] tracking-wide text-zinc-300">{sub}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ScrollStep({ progress, step, accentClass }) {
  const opacity = useTransform(
    progress,
    [step.at - 0.04, step.at + 0.06, step.end - 0.08, step.end],
    [0, 1, 1, 0],
  );
  const y = useTransform(progress, [step.at, step.end], [28, -28]);

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">{step.tag}</p>
      <h2 className="font-display mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-zinc-100 sm:text-5xl xl:text-6xl">
        {step.titleLine1}
        <br />
        <span className={accentClass}>{step.titleLine2}</span>
      </h2>
      <p className="mt-7 max-w-md text-base leading-[1.85] text-zinc-400">{step.body}</p>
    </motion.div>
  );
}

function ScrollIndicator({ progress }) {
  const height = useTransform(progress, [0, 1], ['0%', '100%']);
  const hintOpacity = useTransform(progress, [0, 0.1], [1, 0]);

  return (
    <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 lg:left-auto lg:right-10 lg:translate-x-0">
      <motion.div style={{ opacity: hintOpacity }} className="flex flex-col items-center gap-2">
        <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-600">Przewiń</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-zinc-600"
        >
          ↓
        </motion.span>
      </motion.div>
      <div className="relative h-20 w-px bg-zinc-800/80">
        <motion.div className="absolute inset-x-0 top-0 bg-zinc-400" style={{ height }} />
      </div>
    </div>
  );
}

function ScrollProgressLabel({ progress }) {
  const scrollProgress = useMotionValueState(progress);
  const formatted = Math.round(scrollProgress * 100).toString().padStart(3, '0');

  return (
    <div className="flex items-baseline gap-1 font-mono text-[10px] tracking-widest text-zinc-600">
      <span className="text-zinc-500">{formatted}</span>
      <span className="text-zinc-700">/ 100</span>
    </div>
  );
}

function ExperienceAmbient({ glowColor }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 90% 80% at 35% 50%, ${glowColor} 0%, transparent 55%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-zinc-950/80 lg:to-zinc-950/40" />
    </>
  );
}

function HeadphoneViewer({ variantId, explode, rotation, explodeAmount }) {
  return (
    <div className="relative flex h-full items-center justify-center px-4 py-10 sm:px-8 sm:py-12 lg:px-10">
      <div className="relative flex h-[min(66vh,620px)] w-full max-w-xl items-center justify-center lg:h-[min(72vh,680px)] lg:max-w-2xl">
        <InteractiveHeadphones
          key={variantId}
          variantId={variantId}
          explodeMotion={explode}
          rotationMotion={rotation}
          className="h-full w-full"
        />

        {EXPERIENCE_CALLOUTS.map((callout) => (
          <div key={callout.id} className={`absolute ${callout.position}`}>
            <ViewerCallout
              title={callout.title}
              sub={callout.sub}
              visible={explodeAmount >= callout.threshold}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileSteps({ accentClass }) {
  return (
    <div className="space-y-10 lg:hidden">
      {EXPERIENCE_SCROLL_STEPS.slice(1).map((step) => (
        <div key={step.id}>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">{step.tag}</p>
          <h3 className="font-display mt-3 text-2xl font-bold text-zinc-100">
            {step.titleLine1}{' '}
            <span className={accentClass}>{step.titleLine2}</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-500">{step.body}</p>
        </div>
      ))}

      <div className="grid grid-cols-3 gap-6 border-t border-zinc-800/60 pt-8">
        {EXPERIENCE_MOBILE_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-xl font-bold text-zinc-100">
              {stat.value}
              <span className="text-sm text-zinc-500">{stat.unit}</span>
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-wider text-zinc-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience({ activeVariant }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const { rotation, explode } = useHeadphoneScrollTransforms(scrollYProgress);
  const explodeAmount = useMotionValueState(explode);

  return (
    <section id="experience" ref={sectionRef} className="relative border-t border-zinc-800/60">
      {/* Tall scroll track — height controls animation duration (see data/experience.js) */}
      <div className="relative h-[260vh] overflow-x-clip lg:h-[300vh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <ExperienceAmbient glowColor={activeVariant.glowColor} />

          <div className="absolute left-6 top-24 z-20 lg:left-12 lg:top-28">
            <ScrollProgressLabel progress={scrollYProgress} />
          </div>

          <div className="relative mx-auto flex h-full max-w-[1600px] lg:grid lg:grid-cols-2">
            <HeadphoneViewer
              variantId={activeVariant.id}
              explode={explode}
              rotation={rotation}
              explodeAmount={explodeAmount}
            />

            <div className="relative hidden lg:block lg:px-16 xl:px-24">
              <div className="relative h-full">
                {EXPERIENCE_SCROLL_STEPS.map((step) => (
                  <ScrollStep
                    key={step.id}
                    progress={scrollYProgress}
                    step={step}
                    accentClass={activeVariant.accentClass}
                  />
                ))}
              </div>
            </div>
          </div>

          <ScrollIndicator progress={scrollYProgress} />
        </div>
      </div>

      <div className="border-t border-zinc-800/60 px-6 py-16 sm:px-10 lg:hidden">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-500">Doświadczenie</p>
        <h2 className="font-display mt-4 text-3xl font-bold text-zinc-100">
          Cisza, która <span className={activeVariant.accentClass}>mówi</span>
        </h2>
        <div className="mt-10">
          <MobileSteps accentClass={activeVariant.accentClass} />
        </div>
      </div>
    </section>
  );
}
