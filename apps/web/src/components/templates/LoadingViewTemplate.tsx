'use client';

import React from 'react';

export function LoadingViewTemplate() {
  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-gradient-to-br from-white via-orange-50 to-white">
      {/* Glow Background */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-orange-100/40 blur-3xl animate-pulse" />

      {/* Center Loader */}
      <div className="relative flex min-h-screen items-center justify-center px-6">
        <div className="relative">
          {/* Glow */}
          <div className="absolute inset-0 scale-150 rounded-full bg-orange-500/20 blur-3xl animate-pulse" />

          {/* Main Card */}
          <div className="relative flex h-32 w-32 items-center justify-center rounded-[2.5rem] border border-orange-100 bg-white/90 shadow-2xl backdrop-blur-xl">
            {/* Outer Ring */}
            <div className="absolute h-20 w-20 rounded-full border-[3px] border-orange-100" />

            {/* Spinner */}
            <div className="absolute h-20 w-20 rounded-full border-[3px] border-transparent border-t-orange-500 border-r-orange-400 animate-spin" />

            {/* Inner Ring */}
            <div className="absolute h-10 w-10 rounded-full border border-orange-200" />

            {/* Center Dot */}
            <div className="h-3 w-3 rounded-full bg-orange-500 animate-pulse" />
          </div>
        </div>

        {/* Bottom Loading Bar */}
        <div className="absolute bottom-0 left-0 h-1 w-full overflow-hidden bg-orange-100">
          <div className="animate-loading-bar h-full w-1/3 rounded-full bg-orange-500" />
        </div>
      </div>
    </div>
  );
}

export default LoadingViewTemplate;
