import { NextLink } from '../atoms/NextLink';
import { PageHeader } from '../molecules/PageHeader';
import { CreateUserForm } from '../organisms/CreateUserForm';
import { SiteHeader } from '../organisms/SiteHeader';

export function CreateUserTemplate() {
  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <SiteHeader />
      <main className="max-w-lg mx-auto w-full px-4 md:px-6 py-10 md:py-16 flex-grow">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 animate-fade-in-up">
          <NextLink href="/" className="hover:text-orange-500 transition-colors">
            Home
          </NextLink>
          <span>/</span>
          <span className="text-gray-900">Cadastrar</span>
        </div>
        <PageHeader
          title="Cadastrar"
          subtitle="Cadastre-se para se juntar ao Blog da JuncoSoft."
        />
        <CreateUserForm />
      </main>
    </div>
  );
}
