"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, HomeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function NotFound() {
  const router = useRouter();

  // Se a pessoa chegou direto pela URL (sem histórico), "Voltar" leva ao início
  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-4">
      <Empty>
        <EmptyHeader>
          <EmptyTitle
            role="heading"
            aria-level={1}
            className="mask-b-from-20% mask-b-to-80% font-[family-name:var(--font-heading)] text-9xl font-extrabold"
          >
            404
          </EmptyTitle>
          <EmptyDescription className="-mt-8 text-base text-foreground/80">
            A página que você procura pode ter sido movida ou não existe.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild>
              <Link href="/">
                <HomeIcon aria-hidden="true" />
                Voltar ao início
              </Link>
            </Button>

            <Button type="button" variant="outline" onClick={handleBack}>
              <ArrowLeftIcon aria-hidden="true" />
              Voltar
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </main>
  );
}
