'use client';

export default function SkeletonCard() {
  return (
    <div className="h-full rounded-[2rem] bg-slate-900/70 p-8 shadow-soft">
      <div className="space-y-4">
        <div className="h-5 w-1/4 rounded-full bg-slate-800 skeleton" />
        <div className="h-4 w-3/4 rounded-full bg-slate-800 skeleton" />
        <div className="mt-8 grid gap-3">
          <div className="h-24 rounded-[1.5rem] bg-slate-900 skeleton" />
          <div className="h-24 rounded-[1.5rem] bg-slate-900 skeleton" />
        </div>
      </div>
    </div>
  );
}
