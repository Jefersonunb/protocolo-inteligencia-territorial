/* =========================================================================
   Mapa do protocolo (página Início): mapa mental com explicação em janela.
   Usa PHASES, tbl, labelTables, show, drawCycle e renderPhase de app.js.
   ========================================================================= */
{
const $id = id => document.getElementById(id);
const steps = a => '<ol class="steps">' + a.map(x => "<li><span>" + x + "</span></li>").join("") + "</ol>";
const items = a => '<ul class="errs">' + a.map(x => "<li>" + x + "</li>").join("") + "</ul>";
const kv = a => '<dl class="meta">' + a.map(([k, v]) => '<div><dt>' + k + '</dt><dd style="margin:0">' + v + "</dd></div>").join("") + "</dl>";
const t = (h, rows) => '<div class="tbl-wrap">' + tbl(h, rows) + "</div>";
const chips = a => '<div class="row" style="gap:6px">' + a.map(v => '<span class="chip p1">' + v + "</span>").join("") + "</div>";
const alerta = (x, tit) => '<div class="status-box" style="--c:var(--crit)"><b>' + (tit || "Sinal de alerta") + '</b><span class="small">' + x + "</span></div>";
const sec = (h, body) => "<h3>" + h + "</h3>" + body;
const gq = x => '<div class="qbox"><span class="eyebrow">Pergunta-guia</span>' + x + "</div>";
const nota = x => '<p class="note">' + x + "</p>";

const N = {
fin:{br:"Por quê", t:"Finalidade", s:"Duas vigilâncias, com o território à frente", go:"fundamentos",
 lead:"O protocolo articula a vigilância epidemiológica tradicional e a vigilância popular em saúde de modo que o território tenha a primeira e a última palavra sobre o que se vigia, o que os dados significam e o que se exige dos serviços.",
 body:() => sec("As duas vigilâncias", t(["Aspecto","Tradicional","Popular"],[["Quem registra","Equipes de APS e de vigilância","Pesquisadores populares"],["Onde","SINAN, e-SUS APS, LIRAa, Defesa Civil","Plataforma Ágora e cartografia social"],["O que enxerga","O que chega ao serviço","O que acontece antes ou fora do serviço"],["Limite","Não vê o que não é notificado","Fica invisível sem canal, tradução e retorno"]]))
  + sec("Preponderância do território", "<p>Nenhum dado, índice ou painel aciona ação por si só: aciona uma pergunta para a Sala de Cooperação Social. Preponderância não significa que o território decida sozinho nem que o conhecimento técnico seja dispensável.</p>")
  + sec("O que isso exige na prática", items(["Canais pactuados entre a Sala e os serviços, com interlocutor nomeado.","Prazos de resposta escritos e registro de toda resposta, inclusive da falta dela.","Escalonamento quando a resposta não vem."]))},
comp:{br:"Por quê", t:"Três compromissos", s:"Visibilização, empoderamento e governança", go:"fundamentos",
 lead:"Os três compromissos orientam cada fase do ciclo. Uma fase que não serve a nenhum deles perdeu o rumo.",
 body:() => t(["Compromisso","O que significa"],[["Visibilização social","O que o território sabe e os sistemas não registram chega, verificado, aos registros oficiais. A cartografia social é o instrumento central."],["Empoderamento","O território lê a própria realidade, contesta os dados que o descrevem e age, inclusive questionando a própria PICAPS."],["Governança participativa","A Sala define a agenda, valida e contesta dados, delibera prioridades e cobra resposta, com prazos e registro."]])},
prod:{br:"Por quê", t:"Quatro produtos", s:"O que o ciclo precisa entregar", go:"metodo",
 lead:"Se o ciclo não produz pelo menos um destes resultados, ele está produzindo dados, e não inteligência.",
 body:() => t(["Produto","Como se reconhece","Indicador"],[["Resposta aos alertas","Alertas críticos respondidos em até 72 horas","V6"],["Programação dos serviços","Prioridades do território na programação trimestral das equipes (APPT)","V8"],["Visibilização","Invisibilidades verificadas incorporadas aos registros oficiais","V5"],["Exigibilidade","Encaminhamentos respondidos pela gestão no prazo","V7"]])},

regras:{br:"Com o quê", t:"Oito regras de ouro", s:"O que nunca se negocia", go:"metodo",
 lead:"Valem para todas as fases e para todos os atores. Quando houver dúvida sobre o que fazer, comece por elas.",
 body:() => steps([["Nada sem a SCS","Nenhuma decisão sobre dados ou ações no território é tomada sem deliberação da comunidade na Sala."],["O dado informa; a Sala decide","Um valor alto no INS ou um sinal no Painel gera uma pergunta para a SCS, nunca uma ação automática."],["Dois fluxos, um mapa","Alertas populares e registros oficiais são sempre lidos juntos, sobre o mapa da cartografia social."],["72 horas","Todo alerta crítico tem resposta registrada em até 72 horas, inclusive a ausência de resposta."],["O invisível verificado torna-se registro","Toda invisibilidade verificada passa a constar do registro oficial."],["Medir não é deliberar","O INS tem pesos fixos; o território delibera sobre o uso de seus resultados."],["Devolver antes de publicar","O território conhece os resultados antes da gestão, da academia e dos financiadores."],["Resolver no nível mais próximo","Decidir perto do território, com plano de contingência para a indisponibilidade da Plataforma Ágora."]].map(([a, b]) => "<b>" + a + ".</b> " + b))},
ins:{br:"Com o quê · instrumento de leitura", t:"INS · Índice de Necessidade de Saúde", s:"Onde a necessidade é maior, entre territórios", go:"metodo",
 lead:"Compara a necessidade potencial de cuidado entre municípios (INS-M) e Regiões Administrativas do DF (INS-DF). É calculado uma vez por ano, com pesos fixos em cada versão.",
 body:() => gq("Onde a necessidade de saúde é maior?")
  + kv([["Mede","11 indicadores em 4 dimensões"],["Escala","Município e Região Administrativa"],["Ritmo","Anual"],["Quem calcula","Técnico de dados do CTIS (Nível 2)"]])
  + sec("Serve para", items(["Escolher territórios de implantação de novas Salas.","Reivindicar recursos junto à gestão, acompanhado da cartografia social e do histórico de respostas do Painel."]))
  + sec("Não serve para", items(["Comparar áreas dentro do território: isso se lê no mapa da cartografia social.","Avaliar a intervenção: isso é papel do Painel.","Somar alertas populares ou dados da Sala: a atividade da SCS seria confundida com necessidade de saúde."]))},
pvi:{br:"Com o quê · instrumento de leitura", t:"PVI · Painel de Vigilância Integrada", s:"O que as duas vigilâncias sinalizam e o que foi feito", go:"painel",
 lead:"Nove indicadores, sem agregação, calculados todo mês por microárea e território da Sala. Conduzem a reunião, sustentam a cobrança de resposta e avaliam a articulação.",
 body:() => gq("O que as duas vigilâncias sinalizam e o que foi feito?")
  + t(["Indicador","Pergunta","Meta mínima / recomendada"],[{band:"Sinais"},["V1 Sinal popular · V2 Sinal tradicional","O que cada vigilância registra?","Sem meta: leia os dois juntos"],{band:"Articulação"},["V3 Confirmação","O alerta se confirma?","—"],["V4 Antecipação","O território antecipa?","Sempre ao lado do valor esperado ao acaso"],["V5 Visibilização","O invisível passou a constar?","1 incorporação por trimestre / tendência crescente"],{band:"Resposta e governança"},["V6 Alertas críticos","O serviço responde em 72 horas?","80% / 95%"],["V7 Encaminhamentos","A gestão responde à Sala?","60% / 80%"],["V8 Programação","As prioridades entram na APPT?","50% / 75%"],{band:"Participação"},["V9 Participação","Quem participa?","Pesquisadores com registro; 2 a 4 segmentos na reunião"]])
  + nota("As metas são propostas e devem ser pactuadas na Sala e com a gestão no ciclo inaugural.")
  + alerta("Muitos alertas sem verificação indicam falha do serviço, e não da vigilância popular. Indicador de V3 a V9 abaixo da mínima por dois períodos vai à Sala com proposta de correção.")},
mapa:{br:"Com o quê · base da leitura", t:"Cartografia social", s:"O mapa sobre o qual tudo é lido", go:"leitor",
 lead:"Dentro do território, a prioridade não vem de índice: vem do mapa feito com a comunidade, com áreas de risco, pontos críticos, domicílios e famílias fora dos cadastros e as prioridades do Plano Popular, por microárea.",
 body:() => sec("Quem age primeiro: o lugar e as pessoas", t(["Leitura no mapa","Quem age primeiro","Ação típica"],[["Risco do lugar e das pessoas","APS, vigilância e Defesa Civil, em conjunto","Prioridade do ciclo; busca ativa e advocacy de infraestrutura"],["Risco do lugar","Defesa Civil, vigilância ambiental, saneamento","Drenagem, contenção de encosta, saneamento; advocacy"],["Risco das pessoas","Equipe de APS e CRAS","Busca ativa de crianças de 0 a 4 anos e idosos de 75 anos ou mais; Cadastro Único"],["Nenhum risco mapeado","—","Acompanhar e verificar se há invisibilidades ainda não registradas"]]))
  + sec("Quando o mapa muda", items(["Ponto novo trazido por pesquisador popular segue para a lista de verificação (F2).","Revisão completa da cartografia uma vez por ano (F5).","Correção de um mapa oficial de risco é <b>revisão de medida</b>: não é piora do território."]))},

scs:{br:"Centro do ciclo", t:"Sala de Cooperação Social (SCS)", s:"Onde o território delibera", go:"reuniao",
 lead:"É a instância em que o território lê os sinais, contesta os dados, prioriza e cobra resposta. Todo dado passa por ela antes de virar ação, e todo resultado volta a ela antes de ser publicado.",
 body:() => kv([["Quem conduz","Dupla de Facilitação"],["Quem fala primeiro","Pesquisadores populares"],["Quem também participa","Equipes de APS e de vigilância; segmentos comunitários"],["Quando","Reunião mensal de cerca de duas horas"]])
  + sec("O que sai da Sala", items(["Ata com prioridades, contestações e encaminhamentos com responsável, prazo e registro de ação.","Devolução dos resultados antes de qualquer publicação."]))
  + alerta("Técnicos falam mais que pesquisadores populares; nenhuma contestação por vários meses; encaminhamentos sem responsável ou prazo.")},

a72:{br:"Ciclo · atalho", t:"Alerta crítico: 72 horas", s:"Atalho de F1 direto para F4", go:"alerta",
 lead:"Quando há risco à vida ou à saúde nas próximas horas, o alerta não espera a reunião: passa de F1 diretamente a F4 e volta à Sala na reunião seguinte. A hora zero conta a partir do registro.",
 body:() => sec("Relógio de cada alerta", steps(["<b>Hora zero:</b> registro na Ágora (ou formulário físico, em contingência).","<b>A Plataforma notifica</b> a Dupla e o supervisor (em contingência, o supervisor avisa a Dupla diretamente).","<b>A Dupla comunica formalmente</b> a UBS de referência e a vigilância e registra em ata.","<b>O serviço registra</b> a ação ou a justificativa.","<b>Sem resposta em 72 horas:</b> escalonar ao Nível 2, que notifica a coordenação regional de saúde.","<b>Na reunião seguinte:</b> a resposta, ou a falta dela, é apresentada no bloco de retorno."]))
  + sec("Meta do Painel (V6)", '<div class="mm-bars"><div><span>Meta mínima</span><i style="width:80%"></i><em>80%</em></div><div><span>Recomendada</span><i style="width:95%"></i><em>95%</em></div></div>' + nota("Proporção de alertas críticos com resposta em até 72 horas, acompanhada do tempo mediano."))
  + alerta("V6 abaixo da meta mínima por dois meses consecutivos leva o histórico de alertas sem resposta ao Nível 2.")},

leitor:{br:"Como · ferramenta", t:"Leitor de sinais", s:"Classifica cada sinal e diz quem age", go:"leitor",
 lead:"Para cada microárea e agravo do cruzamento mensal (F2), duas perguntas definem a leitura: há alerta popular? Há registro oficial? O mapa diz a prioridade e quem age primeiro. O leitor não decide; prepara a pergunta para a Sala.",
 body:() => t(["Alerta popular","Registro oficial","Leitura","O que fazer"],[["Sim, antes","Sim","Antecipação","Registrar a antecipação; agir e devolver à Sala (V3, V4)"],["Sim","Sim","Convergência","Confirmar que a resposta está em curso (V3)"],["Sim","Não","Hipótese a verificar","Lista de verificação; se confirmado, incorporar (V3, V5)"],["Não","Sim","Ponto cego popular","Ver se a categoria existe e se há pesquisador ativo (V9); levar à F5"],["Não","Não","Silêncio","Em área de risco mapeada, o silêncio é pergunta: conferir V9 e a cobertura de ACS"]])
  + sec("Duas perguntas que modulam a leitura", items(["<b>Está em área de risco ou prioritária mapeada?</b> Se sim, sobe na verificação e na pauta.","<b>O risco é do lugar, das pessoas ou de ambos?</b> Define quem age primeiro (veja Cartografia social)."]))
  + alerta("Alerta com urgência máxima não espera a leitura: abre o relógio de 72 horas.", "Atenção")},
triagem:{br:"Como · ferramenta", t:"Triagem dos encaminhamentos", s:"Quatro perguntas, quatro registros de ação", go:"triagem",
 lead:"Responda na ordem: a primeira resposta “sim” define o registro de ação, o prazo, quem é acionado e o indicador do Painel em que o encaminhamento é contado.",
 body:() => t(["Pergunta","Se sim","Prazo","Aciona"],[["1. Há risco à vida ou à saúde nas próximas horas?","Resposta imediata (V6)","48 a 72 horas","UBS e vigilância, diretamente"],["2. É algo identificado pelo território, ausente do registro oficial e confirmado em verificação conjunta?","Incorporação (V5)","Até a reunião seguinte","Serviço responsável pelo registro oficial"],["3. Os serviços locais conseguem agir com os recursos de que dispõem?","Ação planejada (V7, V8)","30 a 90 dias","Responsáveis da ata; APPT"],["4. Exige decisão, recurso ou política fora do alcance local?","Advocacy (V7)","90 a 180 dias","Gestão pública, pelos Níveis 2 e 3"]])
  + "<p>Nenhum “sim”: registre como informação na ata ou reformule, com a Sala, o que se espera e de quem.</p>"
  + alerta("Problema de alto impacto e baixa capacidade de agência local não é descartado: segue para advocacy.", "Atenção")},
vis:{br:"Como · ferramenta", t:"Visibilização", s:"Do invisível ao registro oficial", go:"visib",
 lead:"O que o território revela e o serviço confirma em verificação conjunta passa a constar dos sistemas oficiais. Cada invisibilidade percorre quatro passos.",
 body:() => steps(["<b>Identificada</b> pelo território (alerta ou cartografia).","<b>Verificada</b> em conjunto com o serviço responsável.","<b>Incorporada</b> ao registro oficial, com marca de origem.","<b>Devolvida</b> à Sala na reunião seguinte; entra no cálculo de V5."])
  + sec("Quem verifica e onde passa a constar", t(["O que foi visto","Verificação","Passa a constar em"],[["Domicílios ou famílias sem cadastro","Visita do ACS com o pesquisador popular","Cadastro do e-SUS APS"],["Área de alagamento, enxurrada ou deslizamento","Vistoria da Defesa Civil com a Sala","Camada de áreas de risco"],["Criadouros e pontos críticos de vetores","Inspeção do agente de endemias","Roteiro de pontos estratégicos"],["Evento compatível com notificação compulsória","Avaliação clínica ou epidemiológica","SINAN"],["Famílias de baixa renda fora do Cadastro Único","Encaminhamento ao CRAS","Cadastro Único"]]))
  + alerta("Correção de registro oficial é revisão de medida: a área reconhecida agora já existia antes e não pode ser lida como piora do território. Meta mínima: uma incorporação por trimestre.", "Atenção")},
reuniao:{br:"Como · ferramenta", t:"Reunião da Sala", s:"Sete blocos em cerca de duas horas", go:"reuniao",
 lead:"Cada bloco responde a uma pergunta. Presença, contestações, prioridades e encaminhamentos compõem a ata ao final.",
 body:() => '<div class="mm-bars">' + [["Abertura",10],["Retorno",15],["Leitura do mapa",20],["Convergências e divergências",20],["Priorização (Matriz UIC)",30],["Encaminhamentos",15],["Ata",10]].map(([n, m]) => "<div><span>" + n + '</span><i style="width:' + (m / 30 * 100).toFixed(1) + '%"></i><em>' + m + " min</em></div>").join("") + "</div>"
  + sec("Perguntas de cada bloco", steps(["<b>Abertura:</b> quem está presente e quem está ausente?","<b>Retorno:</b> o que aconteceu com cada encaminhamento anterior, inclusive os sem resposta?","<b>Leitura do mapa:</b> onde estão os sinais das duas vigilâncias? Pesquisadores populares falam primeiro.","<b>Convergências e divergências:</b> o que as duas registraram em comum, o que apenas uma registrou e que dado oficial é contestado?","<b>Priorização:</b> o que é mais urgente, de maior impacto e sobre o que há maior capacidade de agir?","<b>Encaminhamentos:</b> quem faz o quê, até quando, por qual registro de ação?","<b>Ata:</b> todos reconhecem o que foi decidido?"]))
  + sec("Matriz UIC", "<p>Cada problema recebe nota em <b>urgência</b>, <b>impacto</b> e <b>capacidade de agência</b>. A soma ordena a discussão; a plenária pode alterar a ordem, desde que registre o motivo. A matriz prioriza problemas, nunca pondera indicadores.</p>")},

papeis:{br:"Quem e quando", t:"Papéis", s:"Sete atores, com a fase em que cada um lidera", go:"papeis",
 lead:"Cada ator tem responsabilidade primária em pelo menos uma fase. A tabela mostra onde cada um lidera e o que faz ali.",
 body:() => t(["Ator","Lidera em","O que faz ali"],[["Pesquisadores populares","F1 e F3","Registram alertas e atualizam a cartografia; falam primeiro na leitura do mapa; escrevem o Relatório de Ciclo"],["Dupla de Facilitação","F3","Conduz a reunião e assina a ata; recebe alertas críticos e aciona os serviços; confere prazos às quartas"],["Equipes de APS","F4","Respondem aos encaminhamentos; cadastram domicílios; incorporam prioridades à APPT"],["Vigilância em Saúde","F4","Investiga alertas compatíveis; responde em 72 horas; incorpora pontos críticos ao roteiro dos ACE"],["Técnico de dados do CTIS","F2","Carrega os dados às sextas; cruza os fluxos no ambiente seguro; calcula Painel e INS"],["Supervisor de campo","F5","Revisa os alertas às segundas; coordena a reflexividade e o IRS"],["Coordenação do CTIS","F5","Conduz o Nível 2 e o escalonamento; garante que nada seja publicado antes da devolução"]])},
ritmos:{br:"Quem e quando", t:"Seis ritmos", s:"Do contínuo ao anual", go:"agenda",
 lead:"Cada ritmo alimenta o seguinte: o contínuo alimenta o semanal, que alimenta o mensal, e assim sucessivamente.",
 body:() => t(["Ritmo","O que acontece","Fases"],[["Contínuo","Registro de alertas e da cartografia; fluxo de 72 horas","F1, F4"],["Semanal","Revisão dos alertas; carga dos registros oficiais; conferência de prazos","F1, F4"],["Mensal","Cruzamento e Painel; reunião deliberativa; encaminhamentos e incorporações","F2, F3, F4"],["Trimestral","Prioridades e APPT; IRS; Relatório de Ciclo","F3, F4, F5"],["Semestral","Seminário de rede; Dimensão 4 dos DPT","F2, F5"],["Anual","INS; revisão do Plano Popular, da cartografia e do currículo","F2, F5"]])
  + sec("Semana-tipo (definida por cada Sala)", t(["Dia","Tarefa","Quem"],[["Todos os dias","Registro de alertas; os críticos acionam as 72 horas","Pesquisadores populares"],["Segunda","Revisão dos alertas e destaque dos críticos","Supervisor de campo"],["Quarta","Conferência dos prazos dos encaminhamentos","Dupla de Facilitação"],["Sexta","Carga das contagens oficiais e atualização do mapa","Técnico de dados"]]))},
gov:{br:"Quem e quando", t:"Governança em três níveis", s:"Só sobe o que não se resolve abaixo", go:"gov",
 lead:"Pela subsidiariedade ascendente, cada questão se resolve no nível mais próximo do território. Quando sobe, a decisão sempre volta à Sala para conhecimento e registro em ata.",
 body:() => steps(["<b>Nível 1 · Sala (território):</b> define a agenda; valida e contesta os dados; aprova Plano Popular, encaminhamentos e publicações.","<b>Nível 2 · CTIS (metodológico):</b> responde pela Ágora, pela LGPD e pelo cálculo do INS e do Painel; conduz o escalonamento; não decide sem a Sala.","<b>Nível 3 · Institucional:</b> Fiocruz Brasília e gestão pública; financiamento e articulação com o SUS."])
  + sec("Exemplos de escalonamento", t(["Situação","Quem resolve"],[["Divergência sobre a prioridade de um alerta","Sala, pela Matriz UIC"],["Alerta crítico sem resposta em 72 horas","Nível 2 notifica a coordenação regional"],["Encaminhamento que exige decisão institucional","Níveis 2 e 3, por advocacy"],["Disputa sobre o uso institucional dos dados","Nível 3, com autorização da Sala"]]))
  + alerta("Nenhum resultado segue para a gestão, a academia ou os financiadores sem passar pela Sala.", "Regra que não se escalona")},
impl:{br:"Quem e quando", t:"Implantação", s:"Seis etapas antes da primeira reunião", go:"impl",
 lead:"Cada etapa tem uma pergunta que deve estar respondida antes da seguinte.",
 body:() => steps(["<b>Ativação das redes:</b> quem precisa participar e quem costuma ficar de fora?","<b>Diagnóstico multidimensional:</b> o que os dados oficiais revelam e o que omitem?","<b>Cartografia social:</b> o que o território sabe que os mapas oficiais não mostram?","<b>Plano Popular:</b> o que será vigiado, com que prioridade, e o que será exigido?","<b>Formação:</b> quem observa, registra e interpreta, e quem recebe nos serviços?","<b>Instalação da Sala:</b> por onde o alerta passa e quem responde?"])
  + sec("Prontidão para a primeira reunião", items(["Agenda de vigilância do Plano Popular aprovada.","Categorias de alerta da Ágora ajustadas à agenda.","<b>Interlocutor nomeado na UBS e na vigilância.</b>","Prazos pactuados por escrito, com 72 horas para alertas críticos.","Cruzamento definido no ambiente seguro, com saída agregada por microárea.","Mapa da cartografia social disponível.","Dupla de Facilitação definida e segmentos convidados.","Formulários físicos de contingência impressos."]))
  + alerta("Sem interlocutor nomeado no serviço, os alertas da vigilância popular não têm destino: não inicie o ciclo.", "Não inicie o ciclo")},
riscos:{br:"Quem e quando", t:"Riscos e contingência", s:"Quatro ameaças e o plano B", go:"riscos",
 lead:"Cada ameaça tem um sinal que aparece antes do colapso e uma contramedida definida.",
 body:() => t(["Ameaça","Sinal de alerta","Contramedida"],[["Fadiga participativa","Queda de V9; sempre as mesmas pessoas","Ajuda de custo; distribuir a carga; autonomia progressiva"],["Captura tecnocrática","Técnicos falam mais; poucas contestações em ata","Pesquisadores falam primeiro; nenhum dado se converte em ação sem deliberação"],["Desconexão entre IT e ação","Queda de V6, V7 ou V8","Escalonamento ao Nível 2; advocacy com histórico de respostas"],["Dependência tecnológica","Plataforma Ágora indisponível","Modo contingência"]])
  + sec("Modo contingência", steps(["Comunicar à Sala e aos pesquisadores que o modo está ativo.","Usar formulários físicos com local, data e hora, categoria e urgência.","Alertas críticos: a Dupla comunica a UBS e a vigilância diretamente, mantendo as 72 horas.","Reunião com mapa e Painel impressos do último mês.","Com o retorno do sistema: digitar os formulários e marcar o período como “contingência”."]))}
};

/* as cinco fases vêm do próprio conteúdo do módulo Ciclo (PHASES) */
const LEADS = ["Os dois fluxos entram no mesmo mapa: o popular, pela Plataforma Ágora e pela cartografia social; o tradicional, pelos sistemas oficiais.","Os dois fluxos são cruzados por microárea, categoria compatível e janela de tempo. O resultado vai para a Sala em forma de perguntas, não de conclusões.","A reunião mensal transforma sinais em prioridades e encaminhamentos. Quem vive no território lê o mapa primeiro.","Cada encaminhamento entra em um de quatro registros de ação, com prazo e responsável. A falta de resposta também é registrada: é o principal insumo do advocacy.","O ciclo avalia a si mesmo: onde a articulação funcionou, onde falhou e o que precisa mudar. O Relatório de Ciclo é escrito pelos pesquisadores populares."];
PHASES.forEach((p, i) => {
  N[p.id] = {br:"Ciclo · fase " + (i + 1), t:p.id + " · " + p.n, s:p.rit, go:"ciclo", ph:i, lead:LEADS[i],
    body:() => gq(p.q) + kv([["Quem", p.quem],["Quando", p.quando],["Instrumentos", p.com],["Produto", p.prod]])
      + sec("O que fazer", steps(p.passos)) + alerta(p.alerta) + sec("Evite", items(p.erros)) + sec("Indicadores do Painel", chips(p.pvi))};
});

const ORDER = ["fin","comp","prod","regras","ins","pvi","mapa","scs","F1","F2","F3","F4","F5","a72","leitor","triagem","vis","reuniao","papeis","ritmos","gov","impl","riscos"];
const BR = {mmLA:["fin","comp","prod"], mmLB:["regras","ins","pvi","mapa"], mmLC:["leitor","a72","triagem","vis","reuniao"], mmLD:["papeis","ritmos","gov","impl","riscos"]};
const modName = id => { const v = VIEWS.find(x => x.id === id); return v ? v.n : ""; };

/* ramos */
for(const [ul, ids] of Object.entries(BR)) $id(ul).innerHTML = ids.map(id => '<li><button class="mm-leaf" type="button" data-mm="' + id + '"><b>' + N[id].t + "</b><span>" + N[id].s + "</span></button></li>").join("");

/* roda */
const C = 220, R = 158, r = 46;
const ang = i => (-90 + i * 72) * Math.PI / 180;
const pt = (a, rad) => [C + rad * Math.cos(a), C + rad * Math.sin(a)];
const names = [["Captação","de sinais"],["Integração","e análise"],["Interpretação","e deliberação"],["Ação e","exigibilidade"],["Reflexividade",""]];
let w = '<defs><marker id="mm-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--grey-2)"/></marker><marker id="mm-arc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--crit)"/></marker></defs>';
const gap = Math.asin((r + 8) / R);
for(let i = 0; i < 5; i++){
  const [x0, y0] = pt(ang(i) + gap, R), [x1, y1] = pt(ang(i + 1) - gap, R);
  w += '<path d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + " A" + R + " " + R + " 0 0 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + '" fill="none" stroke="var(--grey-2)" stroke-width="1.6" marker-end="url(#mm-ar)"/>';
}
const [sx, sy] = pt(ang(0) - 0.32, R - r + 4), [ex, ey] = pt(ang(3) + 0.34, R - r + 2);
const sc = "M" + sx.toFixed(1) + " " + sy.toFixed(1) + " Q 118 200 " + ex.toFixed(1) + " " + ey.toFixed(1);
w += '<g class="mm-ph" tabindex="0" role="button" data-mm="a72" aria-label="Atalho do alerta crítico: 72 horas"><path d="' + sc + '" fill="none" stroke="var(--crit)" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#mm-arc)"/><path d="' + sc + '" fill="none" stroke="transparent" stroke-width="22"/><rect x="104" y="196" width="50" height="24" rx="12" fill="var(--sheet)" stroke="var(--crit)" stroke-width="1.5"/><text x="129" y="213" text-anchor="middle" font-family="Barlow, sans-serif" font-size="14" font-weight="600" fill="var(--crit)">72 h</text></g>';
w += '<g class="mm-ph" tabindex="0" role="button" data-mm="scs" aria-label="Sala de Cooperação Social"><circle class="mm-ring" cx="' + C + '" cy="' + C + '" r="62" fill="var(--tn)" stroke="var(--line)" stroke-width="1.5"/><text text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-weight="600" fill="var(--navy-deep)" font-size="16"><tspan x="' + C + '" y="' + (C - 8) + '">Sala de</tspan><tspan x="' + C + '" y="' + (C + 11) + '">Cooperação</tspan><tspan x="' + C + '" y="' + (C + 30) + '">Social</tspan></text></g>';
for(let i = 0; i < 5; i++){
  const [x, y] = pt(ang(i), R), id = "F" + (i + 1), X = x.toFixed(1);
  w += '<g class="mm-ph" tabindex="0" role="button" data-mm="' + id + '" aria-label="' + esc(N[id].t) + '"><circle class="mm-ring" cx="' + X + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="var(--f' + (i + 1) + ')" stroke="var(--sheet)" stroke-width="3"/><text text-anchor="middle" font-family="Barlow, sans-serif" fill="var(--mm-on)"><tspan x="' + X + '" y="' + (y - 6).toFixed(1) + '" font-size="21" font-weight="600">' + id + '</tspan><tspan x="' + X + '" y="' + (y + 12).toFixed(1) + '" font-size="11.5" font-weight="500">' + names[i][0] + "</tspan>" + (names[i][1] ? '<tspan x="' + X + '" y="' + (y + 25).toFixed(1) + '" font-size="11.5" font-weight="500">' + names[i][1] + "</tspan>" : "") + "</text></g>";
}
$id("mmWheel").innerHTML = w;

/* ligações entre a roda e os ramos (quando a coluna é larga) */
const map = $id("mm"), wires = $id("mmWires"), wheelSvg = $id("mmWheel");
function drawWires(){
  if(!map.offsetParent || getComputedStyle(wires).display === "none"){ wires.innerHTML = ""; return; }
  const m = map.getBoundingClientRect(), wb = wheelSvg.getBoundingClientRect();
  const cx = wb.left + wb.width / 2 - m.left, cy = wb.top + wb.height / 2 - m.top, rr = wb.width * 0.36;
  wires.setAttribute("viewBox", "0 0 " + m.width + " " + m.height);
  wires.innerHTML = ["mmA","mmB","mmC","mmD"].map(id => {
    const b = $id(id).getBoundingClientRect(), left = id === "mmA" || id === "mmC";
    const x2 = (left ? b.right : b.left) - m.left, y2 = b.top - m.top + b.height / 2;
    const a = Math.atan2(y2 - cy, x2 - cx), x1 = cx + rr * Math.cos(a), y1 = cy + rr * Math.sin(a), mx = (x1 + x2) / 2;
    return '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + mx.toFixed(1) + " " + y1.toFixed(1) + " " + mx.toFixed(1) + " " + y2.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1) + '"/>';
  }).join("");
}
const mmObs = new ResizeObserver(drawWires); mmObs.observe(map);
window.addEventListener("hashchange", () => setTimeout(drawWires, 50));
if(document.fonts && document.fonts.ready) document.fonts.ready.then(drawWires);

/* janela explicativa */
const dlg = $id("mmDlg"); let cur = null, opener = null;
function openNode(id){
  const n = N[id]; if(!n) return;
  cur = id;
  $id("mmK").textContent = n.br; $id("mmT").textContent = n.t; $id("mmL").textContent = n.lead;
  $id("mmB2").innerHTML = n.body();
  $id("mmB2").querySelectorAll("table.dt").forEach(tb => { const hs = [...tb.querySelectorAll("thead th")].map(th => th.textContent.trim()); tb.querySelectorAll("tbody tr").forEach(tr => { if(!tr.classList.contains("band")) [...tr.cells].forEach((td, i) => td.setAttribute("data-label", hs[i] || "")); }); });
  const go = $id("mmGo"); go.href = "#" + n.go; go.dataset.go = n.go; go.dataset.ph = n.ph != null ? n.ph : "";
  go.textContent = "Abrir o módulo " + modName(n.go) + " →";
  const i = ORDER.indexOf(id), nx = ORDER[i + 1];
  $id("mmN").textContent = (i + 1) + " de " + ORDER.length;
  $id("mmP").style.visibility = i === 0 ? "hidden" : "visible";
  $id("mmNx").textContent = nx ? "Próxima: " + N[nx].t.replace(/ ·.*$/, "") + " →" : "Concluir";
  $id("mmB2").scrollTop = 0;
  if(!dlg.open){ opener = document.activeElement; dlg.showModal(); }
}
document.addEventListener("click", e => { const el = e.target.closest("[data-mm]"); if(el) openNode(el.dataset.mm); });
$id("mmWheel").addEventListener("keydown", e => { const g = e.target.closest("[data-mm]"); if(g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); openNode(g.dataset.mm); } });
$id("mmTour").addEventListener("click", () => openNode(ORDER[0]));
$id("toMap").addEventListener("click", () => { $id("mapaProtocolo").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start"}); });
$id("mmX").addEventListener("click", () => dlg.close());
$id("mmP").addEventListener("click", () => { const i = ORDER.indexOf(cur); if(i > 0) openNode(ORDER[i - 1]); });
$id("mmNx").addEventListener("click", () => { const i = ORDER.indexOf(cur); if(i < ORDER.length - 1) openNode(ORDER[i + 1]); else dlg.close(); });
/* "Abrir o módulo": fecha a janela antes da navegação (feita pelo data-go de app.js); nas fases, abre o Ciclo na fase clicada */
$id("mmGo").addEventListener("click", e => {
  const ph = e.currentTarget.dataset.ph; opener = null; dlg.close();
  if(ph !== ""){ phaseSel = +ph; S.set("phase", phaseSel); drawCycle(); renderPhase(); }
});
dlg.addEventListener("click", e => { if(e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => { if(e.key === "ArrowRight") $id("mmNx").click(); if(e.key === "ArrowLeft" && cur !== ORDER[0]) $id("mmP").click(); });
dlg.addEventListener("close", () => { if(opener && opener.focus) opener.focus({preventScroll:true}); });
}
