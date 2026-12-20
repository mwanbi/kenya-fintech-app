import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 p-10 font-sans">
      <div className="max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-700">Web Copilot Studio Ready</span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Build Modern Websites &amp; Web Apps</h1>
        <p className="text-base text-slate-600">Describe your app in the Copilot chat on the right, or launch a 1-click Kenyan &amp; SaaS Blueprint from the left sidebar.</p>
      </div>
    </div>
  );
}