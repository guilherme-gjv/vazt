import VantaBackground from '@/components/atoms/VantaBackground';
import { AnimatedTitle } from '@/components/molecules/AnimatedTitle';
import { animatedTitleContent } from '@/lib/constants/animated-title-content';

export default function HeroSection() {
  return (
    <section className="h-[50vh] sm:h-auto border-b border-gray-100 py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden relative">
      <VantaBackground />

      <div className="max-w-4xl font-bold mx-auto h-full text-center relative z-10 justify-between sm:justify-normal flex flex-col">
        <AnimatedTitle
          words={animatedTitleContent.words}
          baseText={animatedTitleContent.baseText}
        />
        <div>
          <p
            className="text-base md:text-lg lg:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            Compartilhando conhecimento, histórias e insights sobre
            desenvolvimento de software, tecnologia e tudo o que envolve o
            universo dos devs.
          </p>
          <div
            className="w-16 h-1 bg-orange-500 mx-auto mt-6 md:mt-10 rounded-full animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          />
        </div>
      </div>

      {/* Decorative elements (opcional manter, agora que tem o Vanta) */}
      <div className="hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-orange-100/30 rounded-full blur-3xl -ml-32" />
      <div className="hidden md:block absolute bottom-0 right-0 w-96 h-96 bg-gray-200/20 rounded-full blur-3xl -mr-48 -mb-48" />
    </section>
  );
}
