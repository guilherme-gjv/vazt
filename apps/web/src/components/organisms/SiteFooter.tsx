export default function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 md:py-16 px-4 md:px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="text-xl font-extrabold text-white">
            Junc<span className="text-orange-500">o</span>Soft
          </span>
          <p className="text-sm text-gray-500">
            Conectando empresas à tecnologia desde 2020
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto border-t border-gray-800 mt-10 md:mt-12 pt-8 text-center text-[10px] uppercase tracking-widest font-semibold">
        © {new Date().getFullYear()} JuncoSoft. Todos os direitos reservados.
      </div>
    </footer>
  );
}
