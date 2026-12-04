import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { lerIdCarta } from '@/lib/cartas';

export default async function PaginaCombinacoes({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const currentId = lerIdCarta(id);
  if (currentId === null) notFound();

  // 1. Busca a carta principal para o título
  const { data: cartaPrincipal } = await supabase
    .from('baralho_cigano')
    .select('nome_carta')
    .eq('id', currentId)
    .single();

  // 2. Busca todas as combinações (as 35 variações para esta carta)
  // Certifique-se de que a tabela 'combinacoes' tem as colunas: 
  // saude, familia, amizade, espiritualidade, combinacao
  const { data: lista, error } = await supabase
    .from('combinacoes')
    .select(`
      *,
      segunda_carta:baralho_cigano!carta_2 (id, nome_carta)
    `)
    .eq('carta_1', currentId)
    .order('carta_2', { ascending: true });

  if (error) throw new Error(`Erro ao buscar as combinações: ${error.message}`);

  return (
    <main className="min-h-screen bg-[#2f384b] text-slate-100 pb-20 font-cormorant">
      {/* Header Fixo de Navegação */}
      <div className="w-full bg-black/40 p-6 mb-8 border-b border-[#c4b383]/20 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href={`/cartas/${id}`} className="text-[#74b3cf] hover:text-[#c4b383] transition-all uppercase tracking-widest text-xs font-cinzel">
            ← Voltar para {cartaPrincipal?.nome_carta}
          </Link>
          <span className="font-cinzel text-[#c4b383] text-xs uppercase tracking-[0.2em]">
            Combinações de Ester
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl md:text-7xl font-cinzel text-center text-[#c4b383] mb-12 uppercase">
          {cartaPrincipal?.nome_carta} <span className="text-white/20">+</span> ...
        </h2>

        {/* Lista de Combinações em Grid */}
        <div className="grid grid-cols-1 gap-8">
          {lista.map((item) => (
            <div key={item.id} className="bg-black/20 rounded-3xl border border-white/5 p-6 md:p-10 flex flex-col lg:flex-row gap-8 hover:bg-white/5 transition-all group">
              
              {/* Visual das Cartas Lado a Lado */}
              <div className="flex items-center gap-2 shrink-0 mx-auto lg:mx-0">
                <div className="w-20 h-32 relative rounded-lg border border-[#c4b383]/30 overflow-hidden opacity-40 grayscale group-hover:opacity-60 transition-all">
                  <Image src={`/cartas/${currentId}.png`} alt="Carta 1" fill className="object-cover" />
                </div>
                <span className="text-2xl text-[#c4b383] font-cinzel">+</span>
                <div className="w-24 h-36 relative rounded-lg border-2 border-[#c4b383] overflow-hidden shadow-xl shadow-[#c4b383]/10">
                  <Image src={`/cartas/${item.segunda_carta.id}.png`} alt="Carta 2" fill className="object-cover" />
                </div>
              </div>

              {/* Textos das Áreas */}
              <div className="flex-1">
                <h3 className="text-2xl font-cinzel text-[#c4b383] mb-4 uppercase tracking-widest">
                   Com {item.segunda_carta.nome_carta}
                </h3>
                
                {/* Descrição Geral / Combinação */}
                <p className="text-lg text-slate-200 mb-6 italic border-l-2 border-[#c4b383]/30 pl-4 py-1">
                  {item.combinacao || item.descricao_geral}
                </p>

                {/* Grid de 6 áreas (baseado no seu CSV) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Amor */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#74b3cf] uppercase block mb-1 tracking-widest font-bold">Amor</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.amor}</p>
                  </div>

                  {/* Finanças */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#4884be] uppercase block mb-1 tracking-widest font-bold">Finanças</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.financas}</p>
                  </div>

                  {/* Saúde */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#74b3cf] uppercase block mb-1 tracking-widest font-bold">Saúde</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.saude}</p>
                  </div>

                  {/* Família */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#c4b383] uppercase block mb-1 tracking-widest font-bold">Família</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.familia}</p>
                  </div>

                  {/* Amizade */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#74b3cf] uppercase block mb-1 tracking-widest font-bold">Amizade</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.amizade}</p>
                  </div>

                  {/* Espiritualidade */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-cinzel text-[#c4b383] uppercase block mb-1 tracking-widest font-bold">Espiritual</span>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.espiritualidade}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}