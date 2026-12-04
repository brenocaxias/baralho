import Link from 'next/link';

export default function NaoEncontrada() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="font-cinzel text-3xl text-ester-gold">Carta não encontrada</h1>
      <p className="text-xl text-ester-blue-light">Este caminho não existe no baralho.</p>
      <Link href="/cartas" className="font-cinzel text-xs uppercase tracking-widest text-ester-gold border-b border-ester-gold/40 pb-1">
        ← Voltar ao Deck
      </Link>
    </main>
  );
}
