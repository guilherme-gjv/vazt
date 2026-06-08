import { NextLink } from '@/components/atoms/NextLink';
import VantaBackground from '@/components/atoms/VantaBackground';
import { AnimatedTitle } from '@/components/molecules/AnimatedTitle';

export default function NotFound() {
  return (
    <section className="border-b border-gray-100 min-h-[80vh] flex items-center justify-center px-4 md:px-6 overflow-hidden relative">
      <VantaBackground />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-orange-200 bg-orange-50 text-orange-600 text-sm font-medium mb-6 animate-fade-in-up"
          style={{ animationDelay: '100ms' }}
        >
          Error 404
        </div>

        <AnimatedTitle
          className="lg:!text-4xl"
          baseText="Oops! Página não encontrada"
          words={['perdida', 'inexistente', 'removida', 'quebrada', 'inválida']}
        />

        <p
          className="text-base md:text-lg lg:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mt-6 animate-fade-in-up"
          style={{ animationDelay: '200ms' }}
        >
          A página que você está tentando acessar não existe ou pode ter sido
          movida. Talvez o link esteja incorreto ou o conteúdo tenha sido
          removido.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          <NextLink
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 hover:-translate-y-0.5"
          >
            Voltar para home
          </NextLink>

          <NextLink
            href="/posts"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm hover:bg-white text-gray-700 font-medium transition-all duration-300"
          >
            Explorar posts
          </NextLink>
        </div>

        <div
          className="w-16 h-1 bg-orange-500 mx-auto mt-8 md:mt-10 rounded-full animate-fade-in-up"
          style={{ animationDelay: '400ms' }}
        />
      </div>

      {/* Decorative elements */}
      <div className="hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-orange-100/30 rounded-full blur-3xl -ml-32" />
      <div className="hidden md:block absolute bottom-0 right-0 w-96 h-96 bg-gray-200/20 rounded-full blur-3xl -mr-48 -mb-48" />
    </section>
  );
}
