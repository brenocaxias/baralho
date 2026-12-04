'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

export default function Erro({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  // Os dados vêm do servidor: é preciso recarregá-los antes de limpar o erro.
  function tentarNovamente() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="font-cinzel text-3xl text-ester-gold">O Oráculo não respondeu</h1>
      <p className="text-xl text-ester-blue-light">Verifique sua conexão e tente novamente.</p>
      <button onClick={tentarNovamente} className="rounded-full bg-ester-gold px-8 py-3 font-cinzel text-xs uppercase tracking-widest text-ester-dark cursor-pointer">
        Tentar novamente
      </button>
      <Link href="/" className="font-cinzel text-xs uppercase tracking-widest text-ester-gold border-b border-ester-gold/40 pb-1">
        ← Voltar ao Início
      </Link>
    </main>
  );
}
