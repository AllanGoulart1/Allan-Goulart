"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";

export function ProfilePhoto() {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-background-elevated">
      {!error ? (
        <Image
          src="/profile.jpg"
          alt="Allan Goulart"
          fill
          sizes="(min-width: 1024px) 40vw, 90vw"
          onError={() => setError(true)}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User size={36} />
          </span>
          <span className="text-sm">Allan Goulart</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
    </div>
  );
}
