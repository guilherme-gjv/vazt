export default function PostLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/*
        React streaming SSR puts Suspense-resolved content in <div hidden> and swaps
        it in with a <script>. Without JS that swap never runs, so the fallback stays.
        This <noscript> style makes those hidden divs visible when JS is off.
      */}
      <noscript>
        <style>{`[hidden]{display:block!important}`}</style>
      </noscript>
      {children}
    </>
  );
}
