-- Lote 01: Casa (4) com as cartas 5 a 10.
-- Rascunhos para revisão. Só atualiza linhas cujo campo "combinacao" está vazio.
-- Rodar no Supabase: SQL Editor > New query > colar tudo > Run.

begin;

-- Casa + Árvore
update combinacoes set
  combinacao = 'A Casa oferece estrutura e a Árvore cria raízes. Juntas, falam de uma base sólida, construída com tempo e cuidado, ligada à família, à história pessoal e ao crescimento lento e seguro.',
  amor = 'Relação com raízes, que amadurece sem pressa. Favorece quem deseja construir um lar e planos duradouros. Para quem está só, indica um vínculo que nasce aos poucos e com solidez.',
  financas = 'Estabilidade e retorno gradual. Bom momento para pensar em imóvel, patrimônio e reservas de longo prazo, sem esperar ganhos imediatos.',
  saude = 'Favorece a vitalidade quando há rotina e cuidado em casa. Vale observar hábitos e histórico familiar e manter os exames em dia.',
  familia = 'Laços fortes e senso de pertencimento. Ancestralidade, tradições e o apoio entre gerações ganham destaque.',
  amizade = 'Amizades antigas e confiáveis, que se tornam quase parte da família. Valorize quem permaneceu ao longo do tempo.',
  espiritualidade = 'Momento de se conectar com as próprias raízes e com os ancestrais. A paz cresce com práticas constantes no próprio lar.'
where carta_1 = 4 and carta_2 = 5 and coalesce(trim(combinacao), '') = '';

-- Casa + Nuvem
update combinacoes set
  combinacao = 'A Nuvem encobre a segurança da Casa. Há dúvidas, mal-entendidos ou instabilidade passageira no lar ou no trabalho. Espere a situação clarear antes de decidir algo importante.',
  amor = 'Confusão e insegurança na convivência. Conversas claras evitam que suposições virem conflito. Para quem está só, os sentimentos ainda não estão definidos.',
  financas = 'Falta de clareza nas contas da casa ou no trabalho. Revise documentos e gastos e adie compromissos grandes até entender o cenário.',
  saude = 'Ansiedade e cansaço mental podem pesar no ambiente. Procure descanso e, se o mal-estar persistir, ajuda profissional.',
  familia = 'Clima carregado e assuntos mal explicados entre parentes. A tendência é passar, desde que haja paciência e diálogo.',
  amizade = 'Ruídos de comunicação com pessoas próximas. Não tire conclusões sem ouvir o outro lado.',
  espiritualidade = 'Pede limpeza e harmonização do ambiente. Silêncio e oração ajudam a recuperar a clareza interior.'
where carta_1 = 4 and carta_2 = 6 and coalesce(trim(combinacao), '') = '';

-- Casa + Cobra
update combinacoes set
  combinacao = 'A Cobra ronda a Casa e pede atenção a intrigas, inveja ou falsidade perto da intimidade. Proteja o que é seu e escolha bem com quem divide os seus planos.',
  amor = 'Possível interferência de terceiros ou desconfiança na relação. Observe os fatos antes de acusar e preserve a vida do casal.',
  financas = 'Cuidado com acordos de confiança sem registro e com quem se aproxima por interesse. Leia tudo antes de assinar.',
  saude = 'Tensões do ambiente podem afetar o corpo e o sono. Fique atenta ou atento aos sinais e busque orientação médica se algo incomodar.',
  familia = 'Disputas, ciúmes ou segredos entre parentes. Evite alimentar fofocas e estabeleça limites com calma.',
  amizade = 'Nem toda visita deseja o seu bem. Seja discreta ou discreto e perceba quem compete ou comenta pelas costas.',
  espiritualidade = 'Momento de reforçar a proteção do lar e de si, sem alimentar medo. A prudência é a melhor defesa.'
where carta_1 = 4 and carta_2 = 7 and coalesce(trim(combinacao), '') = '';

-- Casa + Caixão
update combinacoes set
  combinacao = 'O Caixão encerra um ciclo ligado à Casa. Mudança de lar, de rotina ou de estrutura familiar abre espaço para uma renovação necessária.',
  amor = 'Um formato de relação chega ao fim e precisa ser transformado. Pode ser o término de uma convivência ou o recomeço em outras bases.',
  financas = 'Encerramento de contrato, trabalho ou fonte de renda da casa. Organize as contas e prepare a transição com cuidado.',
  saude = 'Pede repouso e recuperação. Não ignore o cansaço prolongado e procure um profissional para avaliar o que sentir.',
  familia = 'Fase de despedidas ou de grandes transformações, como alguém que sai de casa. O apoio mútuo ajuda a atravessar.',
  amizade = 'Alguns convívios perdem o sentido e se afastam naturalmente. Os que ficam se tornam mais verdadeiros.',
  espiritualidade = 'Tempo de desapego. Libertar objetos, mágoas e velhos hábitos renova a energia do lar.'
where carta_1 = 4 and carta_2 = 8 and coalesce(trim(combinacao), '') = '';

-- Casa + Buquê
update combinacoes set
  combinacao = 'O Buquê enfeita a Casa com alegria. Indica harmonia, boas visitas, celebrações e um ambiente que acolhe e ajuda a curar.',
  amor = 'Carinho e gentileza na convivência. Favorece pedidos, reconciliações e o prazer de estar junto. Para quem está só, um convite agradável pode surgir.',
  financas = 'Boas notícias para o orçamento doméstico e o trabalho. Reconhecimento, um presente ou uma melhoria no lar.',
  saude = 'Bem-estar e recuperação favorecidos por um ambiente leve. Bom momento para cuidar de si, mantendo o acompanhamento necessário.',
  familia = 'União e comemoração. Reuniões, datas especiais e reconciliações aproximam os parentes.',
  amizade = 'Amizades afetuosas e encontros em casa. Retribua a atenção que tem recebido.',
  espiritualidade = 'Gratidão e leveza elevam a energia do lar. Flores, música e preces simples fortalecem essa harmonia.'
where carta_1 = 4 and carta_2 = 9 and coalesce(trim(combinacao), '') = '';

-- Casa + Foice
update combinacoes set
  combinacao = 'A Foice faz um corte na Casa. Uma ruptura ou decisão rápida mexe com o lar, a família ou o trabalho. O que não se sustenta precisa ser separado.',
  amor = 'Separação, afastamento ou uma decisão firme sobre morar junto. Evite agir no impulso e diga o que precisa ser dito.',
  financas = 'Corte de gastos, divisão de bens ou interrupção repentina de renda. Tenha reserva e confira contratos.',
  saude = 'Atenção a acidentes domésticos e objetos cortantes. Diante de sintomas súbitos, procure atendimento sem demora.',
  familia = 'Rompimentos ou mudanças bruscas entre parentes. Colocar limites pode ser necessário para preservar a paz.',
  amizade = 'Um vínculo próximo pode ser encerrado. Prefira a sinceridade a manter uma convivência que fere.',
  espiritualidade = 'Hora de cortar influências que pesam. Faça uma limpeza no ambiente e renove as suas intenções.'
where carta_1 = 4 and carta_2 = 10 and coalesce(trim(combinacao), '') = '';

commit;

-- Conferência: deve listar 6 linhas preenchidas.
select carta_2, left(combinacao, 60) as inicio
from combinacoes
where carta_1 = 4 and carta_2 between 5 and 10
order by carta_2;
