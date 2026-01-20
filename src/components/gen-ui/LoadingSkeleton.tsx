"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
  return (
    <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50 shadow-2xl overflow-hidden animate-pulse">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32 bg-slate-700" />
          <Skeleton className="h-5 w-16 rounded-full bg-slate-700" />
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-10 w-40 bg-slate-700" />
          <Skeleton className="h-4 w-24 bg-slate-700" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <Skeleton className="h-3 w-20 mb-2 bg-slate-700" />
            <Skeleton className="h-6 w-16 bg-slate-700" />
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <Skeleton className="h-3 w-20 mb-2 bg-slate-700" />
            <Skeleton className="h-6 w-16 bg-slate-700" />
          </div>
        </div>

        <div className="space-y-3">
          <Skeleton className="h-3 w-28 bg-slate-700" />
          <Skeleton className="h-3 w-full rounded-full bg-slate-700" />
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <Skeleton className="h-3 w-16 bg-slate-700" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
