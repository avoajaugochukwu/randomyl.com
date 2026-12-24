import type { ReactNode } from 'react';

// The line above a generator's results: what came out on the left, its buttons on the right.
export function ResultHeader({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex justify-between items-center mb-2">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}
