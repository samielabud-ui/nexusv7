
import { Question } from './types';

const mapGabarito: Record<string, number> = { "A": 0, "B": 1, "C": 2, "D": 3 };

const mapJsonToQuestions = (json: any[]): Question[] => {
  return json.map(q => ({
    id: q.id.toString(),
    ciclo: q.ciclo,
    modalidade: q.modalidade === "Tradicional" ? "Morfofuncional" : "PBL",
    modulo: q.modulo,
    tema: q.tema,
    problema: q.problema,
    enunciado: q.enunciado,
    alternativas: [
      q.alternativas.A,
      q.alternativas.B,
      q.alternativas.C,
      q.alternativas.D
    ],
    gabarito: mapGabarito[q.gabarito] ?? 0
  }));
};

// --- BASE DE DADOS REAL (MÓDULO 7) ---
const RAW_DATA_M7 = [
  { "id": 0, "ciclo": "Ciclo Básico", "modalidade": "Tradicional", "modulo": "ASE 1 — Introdução ao Estudo da Medicina", "tema": "Ética e Profissionalismo", "problema": 1, "status": "Nao Respondida", "enunciado": "De acordo com os princípios da bioética, qual conceito define a obrigação do médico de agir no melhor interesse do paciente e maximizar os benefícios?", "alternativas": { "A": "Autonomia", "B": "Não maleficência", "C": "Beneficência", "D": "Justiça" }, "gabarito": "C" },
  { "id": 1, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Ciclo Menstrual", "problema": 1, "status": "Nao Respondida", "enunciado": "O controle central do ciclo menstrual reside no hipotálamo, especificamente no núcleo arqueado. Sobre a secreção do Hormônio Liberador de Gonadotrofina (GnRH), assinale a alternativa que descreve corretamente sua característica fundamental para a manutenção da função do eixo:", "alternativas": { "A": "Sua secreção deve ser contínua e linear para manter os níveis estáveis de FSH e LH.", "B": "A liberação ocorre em pulsos rítmicos; uma secreção contínua levaria à desensibilização (down-regulation) dos receptores hipofisários.", "C": "O GnRH é secretado exclusivamente em resposta ao pico de progesterona na fase lútea.", "D": "A pulsatilidade do GnRH é controlada diretamente pelos níveis de inibina B, sem influência neural." }, "gabarito": "B" },
  { "id": 2, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Ovariana", "problema": 1, "status": "Nao Respondida", "enunciado": "A teoria das \"Duas Células, Duas Gonadotrofinas\" explica a produção de estrogênio no folículo ovariano. Qual é a função específica das Células da Teca neste processo?", "alternativas": { "A": "Converter androgênios em estradiol através da enzima aromatase.", "B": "Produzir progesterona para sustentar o corpo lúteo inicial.", "C": "Captar colesterol e convertê-lo em androgênios sob estímulo do LH.", "D": "Captar colesterol e convertê-lo em androgênios sob estímulo do FSH." }, "gabarito": "C" },
  { "id": 3, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Ovariana", "problema": 1, "status": "Nao Respondida", "enunciado": "As Células da Granulosa desempenham um papel crucial na foliculogênese. Por que elas dependem das Células da Teca para produzir estradiol?", "alternativas": { "A": "Porque as Células da Granulosa não possuem receptores para FSH.", "B": "Porque elas não possuem a enzima aromatase necessária para the conversão final.", "C": "Porque elas não conseguem produzir os androgênios precursores, pois não possuem as enzimas necessárias para essa etapa inicial.", "D": "Porque o LH inibe a produção de estradiol diretamente na Granulosa." }, "gabarito": "C" },
  { "id": 4, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Ciclo Menstrual", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual enzima, induzida pelo FSH nas células da granulosa, é responsável pela conversão de androstenediona e testosterona em estradiol?", "alternativas": { "A": "5-alfa-redutase.", "B": "Aromatase.", "C": "Colesterol desmolase.", "D": "17-hidroxilase." }, "gabarito": "B" },
  { "id": 5, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Feedback Hormonal", "problema": 1, "status": "Nao Respondida", "enunciado": "Para que ocorra o Pico de LH e a consequente ovulação, é necessário um evento específico de feedback positivo. Quais são as condições críticas de nível de estradiol e duração necessárias para disparar este evento?", "alternativas": { "A": "Estradiol > 100 pg/mL por 24 horas.", "B": "Estradiol > 200 pg/mL por cerca de 50 horas.", "C": "Estradiol > 400 pg/mL por 12 horas.", "D": "Queda abrupta do estradiol seguida de aumento de progesterona." }, "gabarito": "B" },
  { "id": 6, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Ovulação", "problema": 1, "status": "Nao Respondida", "enunciado": "O pico de LH desencadeia uma série de eventos que culminam na ovulação. Dentre os eventos citados abaixo, qual NÃO é desencadeado diretamente por este pico?", "alternativas": { "A": "Retomada da meiose do oócito (de prófase I para metáfase II).", "B": "Produção de enzimas proteolíticas como a colagenase.", "C": "Início da secreção de FSH para recrutamento da próxima coorte folicular.", "D": "Ruptura folicular e liberação do ovócito." }, "gabarito": "C" },
  { "id": 7, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Ovulação", "problema": 1, "status": "Nao Respondida", "enunciado": "Cronologicamente, quanto tempo após o início do pico de LH ocorre a ovulação?", "alternativas": { "A": "2 a 4 horas.", "B": "10 a 12 horas.", "C": "16 a 32 horas.", "D": "48 a 72 horas." }, "gabarito": "C" },
  { "id": 8, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Ciclo Menstrual", "problema": 1, "status": "Nao Respondida", "enunciado": "Se não houver fecundação, o corpo lúteo degenera. Qual é o mecanismo fisiológico imediato que leva à menstruação (descamação endometrial)?", "alternativas": { "A": "Aumento súbito de FSH causando necrose tecidual.", "B": "Queda abrupta da progesterona causando constrição das artérias espiraladas e isquemia.", "C": "Excesso de produção de hCG pelo endométrio não receptivo.", "D": "Inibição direta do endométrio pela prolactina." }, "gabarito": "B" },
  { "id": 9, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação - Lei 14.443/2022", "problema": 1, "status": "Nao Respondida", "enunciado": "A Lei 14.443/2022 trouxe mudanças significativas para o planejamento familiar no Brasil. Em relação ao consentimento para esterilização cirúrgica (laqueadura ou vasectomia), o que mudou?", "alternativas": { "A": "O consentimento do cônjuge continua obrigatório apenas para mulheres.", "B": "O consentimento do cônjuge continua obrigatório apenas para homens.", "C": "A autorização do cônjuge foi dispensada, tornando a decisão um ato personalíssimo.", "D": "É necessária a autorização de uma junta médica em caso de discordância conjugal." }, "gabarito": "C" },
  { "id": 10, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação - Lei 14.443/2022", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual é a nova idade mínima para realização de esterilização cirúrgica voluntária no Brasil, segundo a Lei 14.443/2022?", "alternativas": { "A": "18 anos.", "B": "21 anos.", "C": "25 anos.", "D": "30 anos." }, "gabarito": "B" },
  { "id": 11, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação - Planejamento Familiar", "problema": 1, "status": "Nao Respondida", "enunciado": "Existe uma exceção à regra da idade mínima para esterilização cirúrgica. Em qual situação uma pessoa com menos de 21 anos pode realizar o procedimento?", "alternativas": { "A": "Se tiver autorização judicial.", "B": "Se tiver o consentimento dos pais.", "C": "Se tiver pelo menos dois filhos vivos.", "D": "Se for casada civilmente há mais de 2 anos." }, "gabarito": "C" },
  { "id": 12, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação - Planejamento Familiar", "problema": 1, "status": "Nao Respondida", "enunciado": "Sobre a realização de laqueadura durante o período de parto, o que determina a legislação atual (Lei 14.443/2022)?", "alternativas": { "A": "É estritamente proibida, devido ao risco de arrependimento puerperal.", "B": "É permitida apenas se a paciente tiver tido cesáreas anteriores sucessivas.", "C": "É permitida, desde que a vontade tenha sido manifestada com no mínimo 60 dias de antecedência.", "D": "É permitida sem restrições de prazo, bastando o consentimento verbal na hora do parto." }, "gabarito": "C" },
  { "id": 13, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Critérios de Elegibilidade OMS", "problema": 1, "status": "Nao Respondida", "enunciado": "Segundo os Critérios Médicos de Elegibilidade da OMS, como é definida a Categoria 4?", "alternativas": { "A": "Uma condição em que as vantagens do método superam os riscos teóricos ou comprovados.", "B": "Uma condição onde os riscos teóricos ou comprovados superam as vantagens.", "C": "Uma condição que representa um risco inaceitável à saúde se o método for utilizado (contraindicação absoluta).", "D": "Uma condição para a qual não há restrições ao uso do método." }, "gabarito": "C" },
  { "id": 14, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Critérios de Elegibilidade OMS", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual das situações abaixo representa um exemplo clássico de Categoria 4 da OMS para o uso de contraceptivos contendo estrogênio?", "alternativas": { "A": "Tabagismo em mulheres com menos de 35 anos.", "B": "História familiar de câncer de mama.", "C": "Enxaqueca com aura (focal).", "D": "Obesidade (IMC > 30)." }, "gabarito": "C" },
  { "id": 15, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Critérios de Elegibilidade OMS", "problema": 1, "status": "Nao Respondida", "enunciado": "O uso de pílulas combinadas em lactantes entre 6 semanas e 6 meses pós-parto é classificado como Categoria 3. O que isso significa na prática clínica?", "alternativas": { "A": "O método é a primeira escolha.", "B": "O método não deve ser usado, pois os riscos superam os benefícios, a menos que não haja outra opção disponível.", "C": "O uso é irrestrito e seguro.", "D": "É uma contraindicação absoluta e fatal." }, "gabarito": "B" },
  { "id": 16, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Contracepção - DIU", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual é o principal mecanismo de ação do Dispositivo Intrauterino (DIU) de Cobre?", "alternativas": { "A": "Inibição da ovulação através da liberação sistêmica de íons.", "B": "Atrofia severa do endométrio impedindo a nidação.", "C": "Criação de um ambiente intrauterino hostil via íons de cobre, que possuem ação espermicida e impedem a fertilização.", "D": "Espessamento do muco cervical sem afetar a motilidade dos espermatozoides." }, "gabarito": "C" },
  { "id": 17, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Contracepção - SIU Mirena", "problema": 1, "status": "Nao Respondida", "enunciado": "Sobre o SIU de Levonorgestrel (Mirena), é correto afirmar que:", "alternativas": { "A": "Ele inibe a ovulação em 100% das usuárias.", "B": "A amenorreia observada é causada pela inibição total do eixo hipotálamo-hipófise.", "C": "Atua localmente atrofiando o endométrio e espessando o muco cervical; a anovulação ocorre em apenas 20-30% das usuárias.", "D": "Seu mecanismo principal é espermicida, similar ao cobre." }, "gabarito": "C" },
  { "id": 18, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Contracepção - Injetáveis", "problema": 1, "status": "Nao Respondida", "enunciado": "O Acetato de Medroxiprogesterona de Depósito (injetável trimestral) está associado a alguns efeitos adversos específicos devido à sua alta potência na inibição do eixo. Qual das opções abaixo cita corretamente esses efeitos?", "alternativas": { "A": "Aumento excessivo da densidade mineral óssea e retorno imediato da fertilidade.", "B": "Redução reversível da densidade mineral óssea e retorno tardio da fertilidade (9 a 12 meses).", "C": "Aumento do risco de câncer de ovário e retorno da fertilidade em 1 mês.", "D": "Hiperplasia endometrial e sangramento excessivo." }, "gabarito": "B" },
  { "id": 19, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Sífilis", "problema": 1, "status": "Nao Respondida", "enunciado": "No diagnóstico da sífilis, os testes treponêmicos e não-treponêmicos têm funções distintas. Qual é a principal característica dos testes treponêmicos (ex: Teste Rápido, FTA-Abs)?", "alternativas": { "A": "São utilizados quantitativamente para controle de cura.", "B": "Negativam alguns meses após o tratamento eficaz.", "C": "Permanecem positivos por toda a vida (cicatriz sorológica) na maioria dos casos.", "D": "Estão sujeitos ao efeito prozona em altas titulações." }, "gabarito": "C" },
  { "id": 20, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Sífilis", "problema": 1, "status": "Nao Respondida", "enunciado": "O que é o \"Efeito Prozona\" que pode ocorrer no diagnóstico da sífilis secundária?", "alternativas": { "A": "Um falso-positivo causado por reação cruzada com outras doenças.", "B": "Um falso-negativo no teste não-treponêmico (VDRL) devido ao excesso de anticorpos na amostra não diluída.", "C": "A reativação da sífilis após tratamento inadequado.", "D": "A positividade persistente mesmo após a cura bacteriológica." }, "gabarito": "B" },
  { "id": 21, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Sífilis", "problema": 1, "status": "Nao Respondida", "enunciado": "Para o controle de cura da sífilis, qual tipo de teste é o indicado?", "alternativas": { "A": "Teste Rápido.", "B": "FTA-Abs.", "C": "ELISA.", "D": "VDRL (Teste não-treponêmico)." }, "gabarito": "D" },
  { "id": 22, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Tratamento", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual é o esquema de tratamento recomendado pelo Ministério da Saúde para um paciente diagnosticado com Sífilis Latente Tardia (mais de 1 ano de evolução) ou de duração ignorada?", "alternativas": { "A": "Penicilina Benzatina 2,4 milhões UI, dose única.", "B": "Penicilina Benzatina 2,4 milhões UI, semanal, por 3 semanas (Total: 7,2 milhões UI).", "C": "Ceftriaxona 1g dose única.", "D": "Doxiciclina 100mg por 7 dias." }, "gabarito": "B" },
  { "id": 23, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Tratamento", "problema": 1, "status": "Nao Respondida", "enunciado": "Para o tratamento da Sífilis Recente (Primária, Secundária ou Latente < 1 ano), a dose recomendada de Penicilina Benzatina é:", "alternativas": { "A": "1,2 milhão UI, dose única.", "B": "2,4 milhões UI, dose única.", "C": "4,8 milhões UI, divididas em duas doses.", "D": "7,2 milhões UI, divididas em três semanas." }, "gabarito": "B" },
  { "id": 24, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Tratamento", "problema": 1, "status": "Nao Respondida", "enunciado": "No manejo sindrômico ou etiológico de uretrites/cervicites causadas por Gonorreia e Clamídia, qual é o tratamento preferencial atual?", "alternativas": { "A": "Ciprofloxacino 500mg VO dose única.", "B": "Penicilina Benzatina 2,4 milhões UI.", "C": "Ceftriaxona 500mg IM + Azitromicina 1g VO.", "D": "Metronidazol 2g VO dose única." }, "gabarito": "C" },
  { "id": 25, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - HIV", "problema": 1, "status": "Nao Respondida", "enunciado": "Sobre a infecção aguda pelo HIV e o diagnóstico, o termo \"janela imunológica\" refere-se a:", "alternativas": { "A": "Período em que o vírus está latente e não é transmissível.", "B": "Intervalo entre a infecção e a detecção de anticorpos ou antígenos pelos testes diagnósticos.", "C": "Período em que o paciente apresenta sintomas de gripe forte.", "D": "Tempo necessário para o vírus destruir todo o sistema imune." }, "gabarito": "B" },
  { "id": 26, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - HIV", "problema": 1, "status": "Nao Respondida", "enunciado": "Os testes de HIV de 4ª geração representaram um avanço significativo no diagnóstico precoce. O que eles detectam que permite reduzir a janela imunológica para cerca de 15-20 dias?", "alternativas": { "A": "Apenas anticorpos IgG e IgM.", "B": "O RNA viral diretamente.", "C": "O antígeno p24 simultaneamente aos anticorpos.", "D": "A transcriptase reversa viral." }, "gabarito": "C" },
  { "id": 27, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - HIV", "problema": 1, "status": "Nao Respondida", "enunciado": "De acordo com os fluxogramas de diagnóstico do HIV no Brasil, se um teste de triagem (ex: teste rápido ou imunoensaio) for reagente, qual é a conduta imediata?", "alternativas": { "A": "Iniciar o tratamento antirretroviral imediatamente, sem novos exames.", "B": "Repetir o mesmo teste em 30 dias.", "C": "Realizar um teste confirmatório mais específico (como Western Blot, Imunoblot ou teste molecular) para descartar falso-positivos.", "D": "Considerar o paciente negativo se ele for assintomático." }, "gabarito": "C" },
  { "id": 28, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Tratamento", "problema": 1, "status": "Nao Respondida", "enunciado": "O tratamento das parcerias sexuais é obrigatório em casos de ISTs como clamídia e gonorreia. Qual é o principal objetivo dessa medida?", "alternativas": { "A": "Apenas reduzir a axiedade do parceiro.", "B": "Quebrar a cadeia de transmissão e evitar a reinfecção do paciente tratado (efeito \"ping-pong\").", "C": "Cumprir uma exigência burocrática da notificação compulsória.", "D": "Garantir a esterilidade do casal." }, "gabarito": "B" },
  { "id": 29, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Hormonal", "problema": 1, "status": "Nao Respondida", "enunciado": "Na farmacologia, o uso de análogos de GnRH de forma contínua é utilizado para tratar endometriose e puberdade precoce. Qual mecanismo fisiológico explica a eficácia desse tratamento?", "alternativas": { "A": "Estímulo da pulsatilidade natural.", "B": "Aumento da sensibilidade dos receptores hipofisários.", "C": "Desensibilização (down-regulation) dos receptores e bloqueio da liberação de gonadotrofinas.", "D": "Conversão periférica de GnRH em estrogênio." }, "gabarito": "C" },
  { "id": 30, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação", "problema": 1, "status": "Nao Respondida", "enunciado": "A exigência de autorização do cônjuge para procedimentos de esterilização na lei antiga (9.263/1996) era frequentemente criticada. Qual termo era utilizado pelos críticos para describe essa submissão da autonomia corporal da mulher?", "alternativas": { "A": "Proteção familiar.", "B": "Tutela conjugal ou servidão patriarcal.", "C": "Responsabilidade compartilhada.", "D": "Consentimento informado mútuo." }, "gabarito": "B" },
  { "id": 31, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Farmacologia - Contraindicações", "problema": 1, "status": "Nao Respondida", "enunciado": "Por que o estrogênio é contraindicado (Categoria 4) em pacientes com enxaqueca com aura?", "alternativas": { "A": "Porque aumenta a frequência das crises de dor.", "B": "Porque anula o efeito dos analgésicos.", "C": "Devido ao risco sinérgico elevado de Acidente Vascular Cerebral (AVC) isquêmico.", "D": "Porque causa hipotensão severa nessas pacientes." }, "gabarito": "C" },
  { "id": 32, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Legislação - Prazos", "problema": 1, "status": "Nao Respondida", "enunciado": "A Lei 14.443/2022 mantém um prazo mínimo de reflexão entre a manifestação da vontade de esterilização e a cirurgia. Qual é a duração desse prazo e seu objetivo?", "alternativas": { "A": "30 dias, para agendamento hospitalar.", "B": "60 dias, visando garantir o consentimento informado e reduzir riscos de arrependimento.", "C": "90 dias, para avaliação psicológica obrigatória.", "D": "180 dias, para tentativa de outros métodos reversíveis." }, "gabarito": "B" },
  { "id": 33, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia - Foliculogênese", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual hormônio é responsável por estimular as células da granulosa a produzirem a enzima aromatase?", "alternativas": { "A": "LH.", "B": "FSH.", "C": "GnRH.", "D": "Progesterona." }, "gabarito": "B" },
  { "id": 34, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infectologia - Tratamento", "problema": 1, "status": "Nao Respondida", "enunciado": "Qual é o única droga considerada segura e eficaz para prevenir a transmissão vertical da sífilis (sífilis congênita) durante a gestação?", "alternativas": { "A": "Doxiciclina.", "B": "Eritromicina.", "C": "Ceftriaxona.", "D": "Penicilina Benzatina." }, "gabarito": "D" },
  { "id": 35, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Gametogênese", "problema": 2, "status": "Nao Respondida", "enunciado": "A ovogênese difere da espermatogênese por apresentar períodos de latência (paradas) na meiose. Em qual fase da divisão celular o ovócito primário estaciona desde a vida fetal até a puberdade?", "alternativas": { "A": "Metáfase II.", "B": "Prófase I.", "C": "Telófase I.", "D": "Anáfase II." }, "gabarito": "B" },
  { "id": 36, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Gametogênese", "problema": 2, "status": "Nao Respondida", "enunciado": "A conclusão da Meiose II no ovócito secundário é um evento condicional. O que é estritamente necessário para que essa etapa se complete?", "alternativas": { "A": "O pico de LH.", "B": "A ovulação.", "C": "A fertilização pelo espermatozoide.", "D": "A implantação no endométrio." }, "gabarito": "C" },
  { "id": 37, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia da Fecundação", "problema": 2, "status": "Nao Respondida", "enunciado": "Além da motilidade flagelar própria, qual fator auxilia o transporte dos espermatozoides até a ampola da tuba uterina?", "alternativas": { "A": "A gravidade.", "B": "Os batimentos ciliares da tuba em direção ao útero.", "C": "Contrações uterinas estimuladas por prostaglandinas presentes no plasma seminal.", "D": "A atração quimiotáxica exclusiva do ovário esquerdo." }, "gabarito": "C" },
  { "id": 38, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia da Fecundação", "problema": 2, "status": "Nao Respondida", "enunciado": "Antes de ser capaz de fertilizar o ovócito, o espermatozoide deve passar por um processo fisiológico de cerca de 7 horas, que envolve a remoção de glicoproteínas da membrana. Qual é o nome desse processo?", "alternativas": { "A": "Reação Acrossômica.", "B": "Capacitação.", "C": "Reação Cortical.", "D": "Espermiogênese." }, "gabarito": "B" },
  { "id": 39, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia da Fecundação", "problema": 2, "status": "Nao Respondida", "enunciado": "A reação acrossômica é mediada pela ligação a qual receptor específico na zona pelúcida?", "alternativas": { "A": "ZP1.", "B": "ZP2.", "C": "ZP3.", "D": "Integrina beta." }, "gabarito": "C" },
  { "id": 40, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia da Fecundação", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual é o principal mechanism biológico que previne a poliespermia (entrada de mais de um espermatozoide) logo após a fusão das membranas?", "alternativas": { "A": "Reação Cortical (ou Zonal), com liberação de enzimas lisossomais.", "B": "Degeneração imediata da zona pelúcida.", "C": "Apoptose dos espermatozoides supranumerários.", "D": "Fechamento do canal cervical." }, "gabarito": "A" },
  { "id": 41, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - 1ª Semana", "problema": 2, "status": "Nao Respondida", "enunciado": "No 4º dia do desenvolvimento, ao entrar na cavidade uterina, a mórula desenvolve uma cavidade cheia de fluido, diferenciando-se em duas populações celulares principais: embrioblasto e trofoblasto. Qual é o nome desta estrutura?", "alternativas": { "A": "Zigoto.", "B": "Gástrula.", "C": "Blastocisto.", "D": "Nêurula." }, "gabarito": "C" },
  { "id": 42, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - Implantação", "problema": 2, "status": "Nao Respondida", "enunciado": "O trofoblasto diferencia-se em duas camadas para iniciar a nidação. Qual camada é responsável pela invasão direta do endométrio e produção inicial de hCG?", "alternativas": { "A": "Citotrofoblasto.", "B": "Sinciciotrofoblasto.", "C": "Epiblasto.", "D": "Mesoderma extraembrionário." }, "gabarito": "B" },
  { "id": 43, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - 2ª Semana", "problema": 2, "status": "Nao Respondida", "enunciado": "A segunda semana é conhecida como a formação do disco bilaminar. Quais são os dois folhetos que compõem este disco?", "alternativas": { "A": "Ectoderma e Mesoderma.", "B": "Epiblasto e Hipoblasto.", "C": "Citotrofoblasto e Sinciciotrofoblasto.", "D": "Endoderma e Ectoderma." }, "gabarito": "B" },
  { "id": 44, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - 3ª Semana", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual é o evento marco da terceira semana de desenvolvimento, responsável pela conversão do disco bilaminar em trilaminar (Ectoderma, Mesoderma e Endoderma)?", "alternativas": { "A": "Neurulação.", "B": "Gastrulação.", "C": "Clivagem.", "D": "Dobramento." }, "gabarito": "B" },
  { "id": 45, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - 3ª Semana", "problema": 2, "status": "Nao Respondida", "enunciado": "Durante a neurulação, qual estrutura é responsável por induzir o ectoderma sobrejacente a formar a placa neural e, consequentemente, o tubo neural?", "alternativas": { "A": "Linha primitiva.", "B": "Notocorda.", "C": "Saco vitelino.", "D": "Alantoide." }, "gabarito": "B" },
  { "id": 46, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - Organogênese", "problema": 2, "status": "Nao Respondida", "enunciado": "O período da 4ª à 8ª semana é crítico para a morfogênese. Qual evento, ocorrendo ao final da 8ª semana, é um marco da separação dos dedos das mãos e pés?", "alternativas": { "A": "Necrose isquêmica.", "B": "Apoptose das membranas interdigitais.", "C": "Expansão do mesênquima.", "D": "Ação mecânica do líquido amniótico." }, "gabarito": "B" },
  { "id": 47, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Classificação", "problema": 2, "status": "Nao Respondida", "enunciado": "Na classificação das anomalias congênitas, como é definido o termo \"Malformação\"?", "alternativas": { "A": "Uma destruição de tecido que era previamente normal (ex: por bandas amnióticas).", "B": "Um defeito intrínseco na programação do desenvolvimento de um órgão ou parte dele.", "C": "Uma alteração na forma ou posição de uma estrutura por forças mecânicas.", "D": "Um padrão de anomalias múltiplas sem causa conhecida." }, "gabarito": "B" },
  { "id": 48, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Classificação", "problema": 2, "status": "Nao Respondida", "enunciado": "A amputação de um membro fetal causada por bandas amnióticas é um exemplo clássico de:", "alternativas": { "A": "Malformação.", "B": "Disrupção.", "C": "Deformidade.", "D": "Síndrome genética." }, "gabarito": "B" },
  { "id": 49, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Classificação", "problema": 2, "status": "Nao Respondida", "enunciado": "Um pé torto congênito causado pela compressão uterina em casos de oligodramnia (pouco líquido amniótico) é classificado como:", "alternativas": { "A": "Deformidade.", "B": "Malformação.", "C": "Mutação.", "D": "Displasia." }, "gabarito": "A" },
  { "id": 50, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Período Crítico", "problema": 2, "status": "Nao Respondida", "enunciado": "A exposição a teratógenos durante as duas primeiras semanas de desenvolvimento (perírio pré-embrionário) geralmente resulta em qual desfecho?", "alternativas": { "A": "Malformações cardíacas graves.", "B": "Fenômeno do \"tudo ou nada\" (perda gestacional ou recuperação total).", "C": "Defeitos de fechamento do tubo neural.", "D": "Retardo de crescimento intrauterino apenas." }, "gabarito": "B" },
  { "id": 51, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Infecções", "problema": 2, "status": "Nao Respondida", "enunciado": "A \"Tríade de Sabin\", composta por hidrocefalia, calcificações intracranianas difusas e coriorretinite, é característica de qual infecção congênita?", "alternativas": { "A": "Rubéola.", "B": "Citomegalovírus.", "C": "Toxoplasmose.", "D": "Sífilis." }, "gabarito": "C" },
  { "id": 52, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Infecções", "problema": 2, "status": "Nao Respondida", "enunciado": "A Síndrome da Rubéola Congênita é classicamente identificada pela \"Tríade de Gregg\". Quais são os componentes desta tríade?", "alternativas": { "A": "Microcefalia, hepatoesplenomegalia e pênfigo palmoplantar.", "B": "Catarata/microftalmia, surdez neurossensorial e cardiopatia (persistência do canal arterial).", "C": "Hidrocefalia, calcificações e coriorretinite.", "D": "Rinite, periostite e dentes de Hutchinson." }, "gabarito": "B" },
  { "id": 53, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Infecções", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual é o principal agente viral causador de retardo mental e surdez congênita, frequentemente associado a calcificações periventriculares?", "alternativas": { "A": "Zika Vírus.", "B": "Vírus Herpes Simples.", "C": "Citomegalovírus (CMV).", "D": "Parvovírus B19." }, "gabarito": "C" },
  { "id": 54, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Infecções", "problema": 2, "status": "Nao Respondida", "enunciado": "Por que as lesões destrutivas da Sífilis Congênita (como nariz em sela e dentes de Hutchinson) são consideradas tardias ou menos frequentes no início da gestação?", "alternativas": { "A": "Porque o T. pallidum não é patogênico no primeiro trimestre.", "B": "Porque a espiroqueta geralmente só ultrapassa a barreira placentária após a atrofia do citotrofoblasto (16ª-20ª semana).", "C": "Porque o tratamento materno é sempre eficaz nel início.", "D": "Porque o feto possui imunidade natural até a 20ª semana." }, "gabarito": "B" },
  { "id": 55, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Definição", "problema": 2, "status": "Nao Respondida", "enunciado": "Tecnicamente, qual é a definição de abortamento baseada na Idade Gestacional (IG) e peso fetal?", "alternativas": { "A": "Interrupção antes de 28 semanas ou peso < 1000g.", "B": "Interrupção antes de 20-22 semanas ou peso < 500g.", "C": "Interrupção antes de 12 semanas apenas.", "D": "Interrupção em qualquer idade gestacional se o feto não sobreviver." }, "gabarito": "B" },
  { "id": 56, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Etiologia", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual é a causa mais frequente de abortamentos espontâneos no primeiro trimestre (cerca de 60% dos casos)?", "alternativas": { "A": "Insuficiência istmo-cervical.", "B": "Infecções maternas.", "C": "Anomalias cromossômicas (aneuploidias).", "D": "Trauma abdominal." }, "gabarito": "C" },
  { "id": 57, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Etiologia", "problema": 2, "status": "Nao Respondida", "enunciado": "Dentre as anomalias cromossômicas encontradas em abortos, qual é a anomalia isolada mais frequente?", "alternativas": { "A": "Trissomia do 21.", "B": "Trissomia do 18.", "C": "Triploidia.", "D": "Síndrome de Turner (45,X0)." }, "gabarito": "D" },
  { "id": 58, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Clínica", "problema": 2, "status": "Nao Respondida", "enunciado": "Uma gestante apresenta sangramento genital discreto (\"borra de café\") e cólicas leves. Ao exame, o colo uterino encontra-se fechado e o ultrassom confirma embrião vivo. Qual é o diagnóstico?", "alternativas": { "A": "Abortamento Inevitável.", "B": "Ameaça de Abortamento.", "C": "Abortamento Retido.", "D": "Gravidez Ectópica." }, "gabarito": "B" },
  { "id": 59, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Clínica", "problema": 2, "status": "Nao Respondida", "enunciado": "No diagnóstico diferencial clínico, qual é o sinal determinante que classifica um abortamento como \"Inevitável\" ou \"Incompleto\" em oposição à \"Ameaça\"?", "alternativas": { "A": "A intensidade da dor.", "B": "A cor do sangramento.", "C": "O colo uterino aberto (dilatado).", "D": "A presença de febre." }, "gabarito": "C" },
  { "id": 60, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Conduta", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual é a conduta recomendada para um caso de Abortamento Incompleto (sangramento contínuo, colo aberto, restos ovulares no útero)?", "alternativas": { "A": "Repouso absoluto e progesterona.", "B": "Esvaziamento uterino cirúrgico imediato (AMIU ou Curetagem).", "C": "Aguardar expulsão espontânea por 4 semanas.", "D": "Antibioticoterapia isolada." }, "gabarito": "B" },
  { "id": 61, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Clínica", "problema": 2, "status": "Nao Respondida", "enunciado": "Como é caracterizado o Abortamento Retido?", "alternativas": { "A": "Expulsão total do concepto com fechamento posterior do colo.", "B": "Regressão dos sintomas gravídicos, colo fechado e ausência de batimentos cardíacos fetais (BCF) ao ultrassom.", "C": "Sangramento vivo intenso com dilatação total do colo.", "D": "Presença de secreção purulenta e febre." }, "gabarito": "B" },
  { "id": 62, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento - Conduta", "problema": 2, "status": "Nao Respondida", "enunciado": "Diante de um Abortamento Infectado, qual deve ser a abordagem terapêutica imediata?", "alternativas": { "A": "Apenas curetagem uterina.", "B": "Antibioticoterapia de amplo espectro seguida de esvaziamento uterino.", "C": "Apenas antibioticoterapia oral e alta médica.", "D": "Histerectomia total em todos os casos." }, "gabarito": "B" },
  { "id": 63, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento Habitual", "problema": 2, "status": "Nao Respondida", "enunciado": "A Insuficiência Istmo-Cervical é uma causa anatômica importante de abortamento habitual. Qual é a característica clínica típica dessas perdas?", "alternativas": { "A": "Ocorrem no primeiro trimestre com muita cólica.", "B": "São perdas tardias (segundo trimestre), indolores e com expulsão de feto vivo/normal.", "C": "Estão sempre associadas a infecções.", "D": "São causadas por trombofilias." }, "gabarito": "B" },
  { "id": 64, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Teratologia - Zika", "problema": 2, "status": "Nao Respondida", "enunciado": "O Zika Vírus apresenta intenso neurotropismo. Qual é a anomalia congênita mais marcante associada a esta infecção?", "alternativas": { "A": "Macrocefalia.", "B": "Microcefalia grave com calcificações subcorticais e artrogripose.", "C": "Anencefalia.", "D": "Espinha bífida." }, "gabarito": "B" },
  { "id": 65, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - Organogênese", "problema": 2, "status": "Nao Respondida", "enunciado": "Qual sinal de maturação esquelética ocorre e pode ser identificado ao final da 8ª semana do desenvolvimento embrionário?", "alternativas": { "A": "Ossificação completa do crânio.", "B": "Início da ossificação primária do fêmur.", "C": "Formação total da coluna vertebral óssea.", "D": "Fusão das epífises ósseas." }, "gabarito": "B" },
  { "id": 66, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Embriogênese - 2ª Semana", "problema": 2, "status": "Nao Respondida", "enunciado": "Durante a formação do disco bilaminar, qual cavidade se forma em relação direta com as células do Epiblasto?", "alternativas": { "A": "Saco Vitelino (Vesícula vitelina).", "B": "Cavidade Amniótica.", "C": "Celoma Extraembrionário.", "D": "Blastocisto." }, "gabarito": "B" },
  { "id": 67, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Gametogênese", "problema": 2, "status": "Nao Respondida", "enunciado": "Quantos espermatozoides funcionais (espermátides) são gerados a partir de um único espermatócito primário?", "alternativas": { "A": "1.", "B": "2.", "C": "4.", "D": "8." }, "gabarito": "C" },
  { "id": 68, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Abortamento Habitual", "problema": 2, "status": "Nao Respondida", "enunciado": "A Síndrome Antifosfolipídio (SAF) é uma causa tratável de abortamento habitual. Qual é o mecanismo fisiopatológico básico que leva à perda gestacional nestes casos?", "alternativas": { "A": "Infecção crônica do endométrio.", "B": "Trombose dos vasos placentários e infartos, prejudicando a perfusão.", "C": "Má formação fetal genética.", "D": "Incompetência do colo uterino." }, "gabarito": "B" },
  { "id": 69, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia da Fecundação", "problema": 2, "status": "Nao Respondida", "enunciado": "A enzima acrosina, liberada durante a reação acrossômica, tem a função principal de:", "alternativas": { "A": "Digerir a membrana plasmática do ovócito.", "B": "Digerir a matriz da zona pelúcida, facilitando a penetração.", "C": "Bloquear outros espermatozoides.", "D": "Ativar o metabolismo do ovócito." }, "gabarito": "B" },
  { "id": 70, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Cardiovascular", "problema": 3, "status": "Nao Respondida", "enunciado": "Durante a gestação, o sistema cardiovascular sofre profundas alterações para suprir a demanda fetal. Sobre a volemia materna, é correto afirmar que:", "alternativas": { "A": "Ocorre uma hipovolemia fisiológica para evitar sobrecarga cardíaca.", "B": "O volume plasmático aumenta proporcionalmente à massa eritrocitária, mantendo o hematócrito estável.", "C": "Ocorre uma hipervolemia de 40-45%, onde o aumento do volume plasmático supera o da massa eritrocitária, resultando em hemodiluição (anemia fisiológica).", "D": "A volemia permanece inalterada até o momento do parto." }, "gabarito": "C" },
  { "id": 71, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Cardiovascular", "problema": 3, "status": "Nao Respondida", "enunciado": "A pressão arterial (PA) da gestante tende a apresentar um comportamento específico ao longo dos trimestres. Qual é o padrão fisiológico esperado?", "alternativas": { "A": "Aumento progressivo desde o primeiro trimestre até o parto.", "B": "Diminuição no 1º e 2º trimestres devido à vasodilatação periférica, retornando aos níveis pré-gravídicos no 3º trimestre.", "C": "Mantém-se inalterada durante toda a gestação devido aos mecanismos compensatórios renais.", "D": "Diminuição apenas no 3º trimestre devido à compressão da veia cava." }, "gabarito": "B" },
  { "id": 72, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Cardiovascular", "problema": 3, "status": "Nao Respondida", "enunciado": "A \"Síndrome da Hipotensão Supina\" é um evento comum na gestação avançada. Qual é o mecanismo fisiopatológico responsável por este quadro?", "alternativas": { "A": "Vasodilatação excessiva causada pela progesterona.", "B": "Compressão da aorta abdominal pelo útero, reduzindo o fluxo arterial.", "C": "Compressão da veia cava inferior pelo útero gravídico em decúbito dorsal, retornando venoso.", "D": "Hipoglicemia reativa devido ao consumo fetal." }, "gabarito": "C" },
  { "id": 73, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Hematológica", "problema": 3, "status": "Nao Respondida", "enunciado": "O estado de coagulação na gravidez é descrito como de \"hipercoagulabilidade fisiológica\". Qual é o objetivo biológico dessa alteração e qual seu risco associado?", "alternativas": { "A": "Prevenir hemorragia no parto; aumenta o risco de tromboembolismo.", "B": "Facilitar a passagem de sangue pela placenta; aumenta o risco de hemorragia.", "C": "Reduzir a viscosidade sanguínea; aumenta o risco de anemia.", "D": "Combater infecções puerperais; não possui riscos associados." }, "gabarito": "A" },
  { "id": 74, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Respiratória", "problema": 3, "status": "Nao Respondida", "enunciado": "As alterações respiratórias na gestação incluem uma hiperventilação induzida pela progesterona. Qual é a consequência gasométrica desse fenômeno?", "alternativas": { "A": "Acidose respiratória compensada.", "B": "Alcalose respiratória compensada (queda da PCO2), facilitando a transferência de CO2 do feto para a mãe.", "C": "Acidose metabólica devido ao acúmulo de ácido lático.", "D": "Aumento do volume residual pulmonar." }, "gabarito": "B" },
  { "id": 75, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Renal", "problema": 3, "status": "Nao Respondida", "enunciado": "Sobre as modificações do sistema renal e urinário, assinale a alternativa correta:", "alternativas": { "A": "A Taxa de Filtração Glomerular (TFG) diminui, elevando a creatinina sérica.", "B": "Ocorre dilatação ureteral (hidronefrose fisiológica), mais comum à direita, predispondo à estase urinária e pielonefrite.", "C": "Há uma perda excessiva de sódio, exigindo suplementação salina.", "D": "A progesterona aumenta o tônus vesical, prevenindo infecções." }, "gabarito": "B" },
  { "id": 76, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Metabólica", "problema": 3, "status": "Nao Respondida", "enunciado": "A gestação é considerada um estado \"diabetogênico\", especialmente na segunda metade. Quais hormônios são responsáveis por aumentar a resistência à insulina materna?", "alternativas": { "A": "Insulina fetal e glucagon.", "B": "Ocitocina e prolactina.", "C": "Lactogênio Placentário (hPL), cortisol e progesterona.", "D": "Estradiol e hCG." }, "gabarito": "C" },
  { "id": 77, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Digestória", "problema": 3, "status": "Nao Respondida", "enunciado": "Queixas de pirose (azia) e constipação são frequentes na gravidez. Qual é a causa fisiológica primária desses sintomas?", "alternativas": { "A": "Compressão mecânica do estômago pelo feto apenas.", "B": "Ação da progesterona, que relaxa o esfíncter esofágico inferior e reduz a motilidade intestinal.", "C": "Aumento da acidez gástrica induzido pelo estrogênio.", "D": "Diminuição da absorção de água no cólon." }, "gabarito": "B" },
  { "id": 78, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Semiolgia Obstétrica", "problema": 3, "status": "Nao Respondida", "enunciado": "No exame físico da gestante, a coloração violácea/cianótica da mucosa vaginal e vulvar devido à hiperemia é conhecida como:", "alternativas": { "A": "Sinal de Hegar.", "B": "Sinal de Goodell.", "C": "Sinal de Chadwick (ou Jacquemier).", "D": "Sinal de Piskacek." }, "gabarito": "C" },
  { "id": 79, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Semiolgia Obstétrica", "problema": 3, "status": "Nao Respondida", "enunciado": "O Sinal de Hegar, importante no diagnóstico clínico de gravidez, refere-se a:", "alternativas": { "A": "Amolecimento do istmo uterino, permitindo mobilidade entre colo e corpo.", "B": "Assimetria uterina no local da nidação.", "C": "Amolecimento da cérvice uterina.", "D": "Preenchimento dos fundos de saco vaginais." }, "gabarito": "A" },
  { "id": 80, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Cálculos", "problema": 3, "status": "Nao Respondida", "enunciado": "Uma gestante relata que a data da sua última menstruação (DUM) foi dia 13/09/2024. Utilizando a Regra de Naegele (Dia + 7 / Mês - 3 ou +9), qual é a Data Provável do Parto (DPP)?", "alternativas": { "A": "20/05/2025.", "B": "20/06/2025.", "C": "13/06/2025.", "D": "06/06/2025." }, "gabarito": "B" },
  { "id": 81, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Datação", "problema": 3, "status": "Nao Respondida", "enunciado": "Se a Data da Última Menstruação (DUM) for desconhecida ou incerta, qual é o exame padrão-ouro para definir a Idade Gestacional?", "alternativas": { "A": "Altura uterina.", "B": "Ultrassonografia de 1º trimestre (medida do Comprimento Cabeça-Nádega - CCN).", "C": "Ultrassonografia de 3º trimestre (medida do Fêmur).", "D": "Dosagem quantitativa de Beta-hCG." }, "gabarito": "B" },
  { "id": 82, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Exames", "problema": 3, "status": "Nao Respondida", "enunciado": "Dentre os exames de rotina do 1º trimestre (entrada no pré-natal), qual das alternativas contém apenas exames recomendados pelo Ministério da Saúde?", "alternativas": { "A": "Tipagem Sanguínea, Ecocardiograma fetal e TSH.", "B": "Hemograma, VDRL, Anti-HIV, Glicemia jejum, Toxoplasmose e Urina I.", "C": "Cariótipo fetal, Colposcopia e Cultura de Orofaringe.", "D": "Curva glicêmica (TOTG), USG 4D e Dosagem de Progesterona." }, "gabarito": "B" },
  { "id": 83, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Exames", "problema": 3, "status": "Nao Respondida", "enunciado": "Qual é o momento recomendado para a realização do Teste Oral de Tolerância à Glicose (TOTG 75g) para rastreio universal de Diabetes Gestacional?", "alternativas": { "A": "Na primeira consulta, independentemente da IG.", "B": "Entre 16 e 20 semanas.", "C": "Entre 24 e 28 semanas.", "D": "Apenas após 32 semanas." }, "gabarito": "C" },
  { "id": 84, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Exames", "problema": 3, "status": "Nao Respondida", "enunciado": "A pesquisa de Estreptococo do Grupo B (EGB) através de cultura vaginal/anal deve ser realizada preferencialmente em qual período?", "alternativas": { "A": "No início do pré-natal.", "B": "Entre 20 e 24 semanas.", "C": "Entre 35 e 37 semanas.", "D": "Apenas no momento do parto." }, "gabarito": "C" },
  { "id": 85, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Vacinação", "problema": 3, "status": "Nao Respondida", "enunciado": "Sobre a vacinação na gestação, qual das seguintes vacinas é contraindicada por ser composta de vírus vivos atenuados?", "alternativas": { "A": "Influenza.", "B": "Tríplice Viral (Sarampo, Caxumba e Rubéola).", "C": "Hepatite B.", "D": "dTpa (Difteria, Tétano e Coqueluche acelular)." }, "gabarito": "B" },
  { "id": 86, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Vacinação", "problema": 3, "status": "Nao Respondida", "enunciado": "A vacina dTpa é recomendada a partir da 20ª semana a cada gestação. Qual é o objetivo principal desta estratégia?", "alternativas": { "A": "Proteger a mãe contra o tétano neonatal.", "B": "Transferir anticorpos contra a coqueluche para o feto, protegendo-o nos primeiros meses de vida.", "C": "Imunizar a mãe contra difteria de forma definitiva.", "D": "Evitar o parto prematuro." }, "gabarito": "B" },
  { "id": 87, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Gestação na Adolescência", "problema": 3, "status": "Nao Respondida", "enunciado": "A gravidez na adolescência (10 a 19 anos) é considerada de alto risco. Dentre os riscos biológicos aumentados nesta faixa etária, destacam-se:", "alternativas": { "A": "Diabetes tipo 2 e hipotireoidismo.", "B": "Placenta prévia e macrossomia fetal.", "C": "Toxemia Gravídica (Pré-eclâmpsia), Anemia e Desproporção Céfalo-Pélvica (em <15 anos).", "D": "Gestação pós-termo e polidrâmnio." }, "gabarito": "C" },
  { "id": 88, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto Vaginal", "problema": 3, "status": "Nao Respondida", "enunciado": "O parto vaginal apresenta diversos benefícios fisiológicos para o recém-nascido. Um deles é:", "alternativas": { "A": "Ausência total de dor.", "B": "Expulsão do líquido pulmonar fetal devido à compressão torácica durante a passagem pelo canal de parto.", "C": "Menor contato com a microbiota materna.", "D": "Aceleração da icterícia neonatal." }, "gabarito": "B" },
  { "id": 89, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Lacerações", "problema": 3, "status": "Nao Respondida", "enunciado": "Como é classificada uma laceração perineal que atinge o esfíncter anal externo, mas preserva a mucosa retal?", "alternativas": { "A": "1º Grau.", "B": "2º Grau.", "C": "3º Grau.", "D": "4º Grau." }, "gabarito": "C" },
  { "id": 90, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Contraindicações", "problema": 3, "status": "Nao Respondida", "enunciado": "Qual das situações abaixo representa uma contraindicação absoluta ao parto vaginal?", "alternativas": { "A": "Feto com circular de cordão.", "B": "Placenta prévia total.", "C": "Gestação gemelar com ambos cefálicos.", "D": "Cesárea anterior única." }, "gabarito": "B" },
  { "id": 91, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Cesárea", "problema": 3, "status": "Nao Respondida", "enunciado": "A cesariana é uma cirurgia fundamental para salvar vidas em situações específicas. Qual das alternativas lista indicações reais para o procedimento?", "alternativas": { "A": "Desejo materno sem indicação clínica e feto pequeno.", "B": "Prolapso de cordão, Descolamento Prematuro de Placenta (DPP) e Sofrimento fetal agudo.", "C": "Circular de cordão e idade materna avançada.", "D": "Bacia androide sem prova de trabalho de parto." }, "gabarito": "B" },
  { "id": 92, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Cesárea", "problema": 3, "status": "Nao Respondida", "enunciado": "Em gestantes portadoras de HIV, quando a cesariana eletiva é indicada para reduzir a transmissão vertical?", "alternativas": { "A": "Em todos os casos, independentemente da carga viral.", "B": "Quando a carga viral for indetectável.", "C": "Quando a carga viral for elevada (>1.000 cópias) perto do parto.", "D": "Apenas se houver coinfecção com Hepatite B." }, "gabarito": "C" },
  { "id": 93, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Renal", "problema": 3, "status": "Nao Respondida", "enunciado": "A estase urinária na gestação, fator de risco para infecções, ocorre devido à compressão uterina e ao relaxamento muscular. Qual hormônio é o principal responsável por esse relaxamento da musculatura lisa ureteral?", "alternativas": { "A": "Estradiol.", "B": "Prolactina.", "C": "Progesterona.", "D": "Aldosterona." }, "gabarito": "C" },
  { "id": 94, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal", "problema": 3, "status": "Nao Respondida", "enunciado": "O Ministério da Saúde recomenda um número mínimo de consultas de pré-natal para considerar a assistência adequada. Qual é esse número?", "alternativas": { "A": "4 consultas.", "B": "6 consultas.", "C": "8 consultas.", "D": "10 consultas." }, "gabarito": "B" },
  { "id": 95, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Metabólica", "problema": 3, "status": "Nao Respondida", "enunciado": "O cálcio é crucial para o feto. Como o organismo materno supre essa demanda sem causar descalcificação óssea significativa na mãe?", "alternativas": { "A": "Aumentando a reabsorção renal de cálcio.", "B": "Retirando cálcio dos dentes maternos.", "C": "Dobrando a absorção intestinal de cálcio mediada pelo aumento da Vitamina D.", "D": "Diminuindo a excreção de cálcio pelo suor." }, "gabarito": "C" },
  { "id": 96, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Exames", "problema": 3, "status": "Nao Respondida", "enunciado": "A urocultura é solicitada no primeiro trimestre mesmo em pacientes sem sintomas urinários. Qual é o objetivo desse rastreio?", "alternativas": { "A": "Diagnosticar câncer de bexiga.", "B": "Identificar e tratar bacteriúria assintomática para prevenir pielonefrite e parto prematuro.", "C": "Avaliar a função renal.", "D": "Verificar a presença de glicose na urina." }, "gabarito": "B" },
  { "id": 97, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Complicações", "problema": 3, "status": "Nao Respondida", "enunciado": "A \"iteratividade\" (duas ou mais cesáreas prévias) é uma indicação relativa para nova cesárea. Qual é o principal risco associado ao parto vaginal nesses casos?", "alternativas": { "A": "Prolapso uterino.", "B": "Rotura uterina.", "C": "Atonia uterina.", "D": "Embolia amniótica." }, "gabarito": "B" },
  { "id": 98, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Vacinação", "problema": 3, "status": "Nao Respondida", "enunciado": "Qual é o esquema recomendado para a vacina de Influenza na gestação?", "alternativas": { "A": "Dose única apenas no primeiro trimestre.", "B": "Dose única anual, em qualquer idade gestacional.", "C": "Duas doses com intervalo de 30 dias.", "D": "Contraindicada na gestação." }, "gabarito": "B" },
  { "id": 99, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Semiolgia Obstétrica", "problema": 3, "status": "Nao Respondida", "enunciado": "O Sinal de Nobile-Budin, verificado no toque vaginal, refere-se a:", "alternativas": { "A": "Percepção do pulso arterial vaginal.", "B": "Preenchimento dos fundos de saco vaginais pelo útero globoso.", "C": "Dor à mobilização do colo.", "D": "Saída de colostro pela papila." }, "gabarito": "B" },
  { "id": 100, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Parto - Lacerações", "problema": 3, "status": "Nao Respondida", "enunciado": "Uma laceração de 4º grau no parto vaginal envolve a lesão de qual estrutura crítica, aumentando o risco de incontinência?", "alternativas": { "A": "Músculo bulbocavernoso.", "B": "Pele do períneo apenas.", "C": "Mucosa retal.", "D": "Uretra." }, "gabarito": "C" },
  { "id": 101, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Gestação na Adolescência", "problema": 3, "status": "Nao Respondida", "enunciado": "Além dos riscos biológicos, a gravidez na adolescência está fortemente associada a impactos sociais. Qual das opções abaixo é uma consequência comum citada?", "alternativas": { "A": "Aumento da escolaridade materna.", "B": "Melhoria da renda familiar.", "C": "Abandono escolar e perpetuação do ciclo de pobreza.", "D": "Maior adesão ao pré-natal em comparação a adultas." }, "gabarito": "C" },
  { "id": 102, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Cardiovascular", "problema": 3, "status": "Nao Respondida", "enunciado": "O débito cardíaco materno aumenta significativamente na gestação (30-50%). Em qual momento ele atinge seu pico máximo?", "alternativas": { "A": "No início do primeiro trimestre.", "B": "No final do segundo trimestre.", "C": "Imediatamente após a concepção.", "D": "No puerpério tardio." }, "gabarito": "B" },
  { "id": 103, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Pré-Natal - Cálculos", "problema": 3, "status": "Nao Respondida", "enunciado": "Ao calcular a idade gestacional, a Regra de Naegele é usada para estimar a DPP. Se a DUM for 01/01/2024, qual a DPP? (Dica: Dia+7, Mês-3 ou +9).", "alternativas": { "A": "08/09/2024.", "B": "08/10/2024.", "C": "01/10/2024.", "D": "08/08/2024." }, "gabarito": "B" },
  { "id": 104, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Anatomia", "problema": 4, "status": "Nao Respondida", "enunciado": "O crânio fetal possui pontos de referência cruciais para o diagnóstico obstétrico. A \"Grande Fontanela\" ou Fontanela Bregmática é caracterizada por:", "alternativas": { "A": "Ter forma triangular e ser o encontro de 3 suturas.", "B": "Ter forma losangular e ser formada pelo encontro das suturas sagital, metópica e coronais.", "C": "Estar localizada na região posterior do crânio.", "D": "Ser o ponto de referência das apresentações fletidas." }, "gabarito": "B" },
  { "id": 105, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Anatomia", "problema": 4, "status": "Nao Respondida", "enunciado": "Qual sutura craniana separa os dois ossos parietais seguindo a linha anteroposterior?", "alternativas": { "A": "Coronal.", "B": "Metópica.", "C": "Lambdoide.", "D": "Sagital." }, "gabarito": "D" },
  { "id": 106, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Definições", "problema": 4, "status": "Nao Respondida", "enunciado": "Na estática fetal, como é definido o conceito de \"Situação\"?", "alternativas": { "A": "Relação das partes fetais entre si (ex: fletida).", "B": "Relação do maior eixo fetal com o maior eixo materno (útero).", "C": "Parte fetal que ocupa a área do estreito superior.", "D": "Relação do dorso fetal com o lado direito ou esquerdo da mãe." }, "gabarito": "B" },
  { "id": 107, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Apresentação", "problema": 4, "status": "Nao Respondida", "enunciado": "Nas apresentações cefálicas defletidas de 1º grau, qual é o ponto de referência fetal utilizado para determinar a variedade de posição?", "alternativas": { "A": "Occipício (Lambda).", "B": "Glabela (Naso).", "C": "Bregma.", "D": "Mento (Queixo)." }, "gabarito": "C" },
  { "id": 108, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Apresentação", "problema": 4, "status": "Nao Respondida", "enunciado": "Quando o ponto de referência fetal é o Mento (queixo), estamos diante de qual tipo de apresentação?", "alternativas": { "A": "Cefálica fletida.", "B": "Cefálica defletida de 1º grau (Bregma).", "C": "Cefálica defletida de 2º grau (Fronte).", "D": "Cefálica defletida de 3º grau (Face)." }, "gabarito": "D" },
  { "id": 109, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Planos de De Lee", "problema": 4, "status": "Nao Respondida", "enunciado": "Nos Planos de De Lee, utilizados para avaliar a altura da apresentação, o \"Ponto Zero\" (0) corresponde a qual referência anatômica materna?", "alternativas": { "A": "Borda superior da sínfise púbica.", "B": "Espinhas isquiáticas.", "C": "Promontório sacral.", "D": "Introito vaginal." }, "gabarito": "B" },
  { "id": 110, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Insinuação", "problema": 4, "status": "Nao Respondida", "enunciado": "O movimento acessório de flexão da cabeça fetal durante a insinuação tem um objetivo mecânico específico. Qual é ele?", "alternativas": { "A": "Aumentar a velocidade de descida.", "B": "Substituir diâmetros maiores (occipitofrontal) por menores (suboccipitobregmático).", "C": "Permitir a rotação externa imediata.", "D": "Proteger os olhos do feto." }, "gabarito": "B" },
  { "id": 111, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Insinuação", "problema": 4, "status": "Nao Respondida", "enunciado": "Quando a sutura sagital do feto está equidistante do púbis e do sacro maternos, dizemos que ocorreu:", "alternativas": { "A": "Assinclitismo Anterior.", "B": "Assinclitismo Posterior.", "C": "Sinclitismo.", "D": "Deflexão." }, "gabarito": "C" },
  { "id": 112, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Assinclitismo", "problema": 4, "status": "Nao Respondida", "enunciado": "O Assinclitismo Posterior, também conhecido como Obliquidade de Litzmann, ocorre quando:", "alternativas": { "A": "A sutura sagital está próxima ao sacro e o parietal anterior desce primeiro.", "B": "A sutura sagital está centralizada.", "C": "A sutura sagital está próxima ao púbis e o parietal posterior desce primeiro.", "D": "A cabeça fetal está defletida." }, "gabarito": "C" },
  { "id": 113, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Assinclitismo", "problema": 4, "status": "Nao Respondida", "enunciado": "O Assinclitismo Anterior é historicamente conhecido pelo epônimo:", "alternativas": { "A": "Obliquidade de Litzmann.", "B": "Obliquidade de Nägele.", "C": "Manobra de Bracht.", "D": "Movimento de Zweifel." }, "gabarito": "B" },
  { "id": 114, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Rotação", "problema": 4, "status": "Nao Respondida", "enunciado": "No segundo tempo do mecanismo de parto (descida e rotação interna), qual é o objetivo da rotação interna da cabeça fetal?", "alternativas": { "A": "Alinhar o maior diâmetro fetal (anteroposterior) com o maior diâmetro da saída pélvica (anteroposterior).", "B": "Alinhar os ombros no diâmetro transverso.", "C": "Posicionar o occipício para o sacro materno (rotação para sacra) na maioria dos casos.", "D": "Impedir a flexão da cabeça." }, "gabarito": "A" },
  { "id": 115, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Desprendimento", "problema": 4, "status": "Nao Respondida", "enunciado": "O desprendimento cefálico ocorre através de um movimento de alavanca onde o suboccipício se apoia no arco púbico. Que movimento é esse?", "alternativas": { "A": "Flexão máxima.", "B": "Rotação lateral.", "C": "Deflexão (extensão).", "D": "Abdução." }, "gabarito": "C" },
  { "id": 116, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Restituição", "problema": 4, "status": "Nao Respondida", "enunciado": "Após o desprendimento da cabeça, ela realiza um giro espontâneo para o lado onde estava o dorso fetal. Este movimento é chamado de:", "alternativas": { "A": "Rotação Interna.", "B": "Assinclitismo.", "C": "Insinuação.", "D": "Restituição (Rotação Externa)." }, "gabarito": "D" },
  { "id": 117, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Espáduas", "problema": 4, "status": "Nao Respondida", "enunciado": "No desprendimento das espáduas (ombros), qual é a sequência fisiológica usual?", "alternativas": { "A": "Ombro posterior primeiro, depois ombro anterior.", "B": "Ombro anterior (sob o púbis) primeiro, depois ombro posterior.", "C": "Ambos os ombros saem simultaneamente.", "D": "Rotação para posição sacra e saída posterior." }, "gabarito": "B" },
  { "id": 118, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - Pródromos", "problema": 4, "status": "Nao Respondida", "enunciado": "O período premonitório (pródromos) antecede o trabalho de parto franco. Qual das alternativas NÃO é uma característica desta fase?", "alternativas": { "A": "Descida do fundo uterino com melhora respiratória.", "B": "Eliminação do tampão mucoso.", "C": "Aumento das contrações de Braxton-Hicks.", "D": "Dilatação cervical rápida e regular de 1cm por hora." }, "gabarito": "D" },
  { "id": 119, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - 1º Período", "problema": 4, "status": "Nao Respondida", "enunciado": "O 1º Período do parto é conhecido como período de Dilatação. A fase ativa do trabalho de parto é geralmente caracterizada por uma dilatação cervical a partir de:", "alternativas": { "A": "2 cm.", "B": "4 cm.", "C": "6 cm.", "D": "9 cm." }, "gabarito": "C" },
  { "id": 120, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - 1º Período", "problema": 4, "status": "Nao Respondida", "enunciado": "Sobre o fenômeno do apagamento (esvaecimento) do colo uterino, qual a diferença entre primíparas e multíparas?", "alternativas": { "A": "Multíparas apagam totalmente antes de começar a dilatar.", "B": "Primíparas dilatam totalmente antes de começar a apagar.", "C": "Primíparas apagam (encurtam) o colo primeiro, para depois dilatar; Multíparas fazem os dois processos simultaneamente.", "D": "Não há diferença fisiológica entre os grupos." }, "gabarito": "C" },
  { "id": 121, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - 2º Período", "problema": 4, "status": "Nao Respondida", "enunciado": "O 2º Período do parto (Expulsão) é clinicamente caracterizado pela presença de:", "alternativas": { "A": "Contrações de Braxton-Hicks.", "B": "Dilatação total e puxos (esforço voluntário + contração uterina).", "C": "Saída da placenta.", "D": "Formação da bolsa das águas." }, "gabarito": "B" },
  { "id": 122, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - 3º Período", "problema": 4, "status": "Nao Respondida", "enunciado": "O 3º Período do parto é denominado Dequitação ou Secundamento. Qual é o tempo máximo considerado fisiológico para a expulsão da placenta?", "alternativas": { "A": "5 minutos.", "B": "10 minutos.", "C": "30 minutos.", "D": "60 minutos." }, "gabarito": "C" },
  { "id": 123, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - Dequitação", "problema": 4, "status": "Nao Respondida", "enunciado": "No mecanismo de dequitação tipo Baudelocque-Schultze, a placenta desprende-se:", "alternativas": { "A": "Pela borda lateral/inferior.", "B": "Pela parte central, saindo pela face fetal (brilhante) com sangramento visível apenas após a saída (\"guarda-chuva\").", "C": "Pela parte marginal, saindo pela face materna (cotilédones) com sangramento prévio.", "D": "Fragmentada em pedaços." }, "gabarito": "B" },
  { "id": 124, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fases Clínicas - Dequitação", "problema": 4, "status": "Nao Respondida", "enunciado": "O mecanismo de Baudelocque-Duncan, presente em cerca de 25% dos casos, caracteriza-se por:", "alternativas": { "A": "Saída da face fetal primeiro.", "B": "Ausência de sangramento.", "C": "Descolamento marginal, saída pela face materna e sangramento exteriorizado antes/durante a saída da placenta.", "D": "Retenção placentária obrigatória." }, "gabarito": "C" },
  { "id": 125, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Período de Greenberg", "problema": 4, "status": "Nao Respondida", "enunciado": "O 4º Período do parto, ou Período de Greenberg, compreende:", "alternativas": { "A": "A primeira hora pós-parto, sendo o momentol crítico para hemostasia.", "B": "O período de dilatação total.", "C": "As primeiras 24 horas do recém-nascido.", "D": "A fase latente do trabalho de parto." }, "gabarito": "A" },
  { "id": 126, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Período de Greenberg", "problema": 4, "status": "Nao Respondida", "enunciado": "Qual é o primeiro mecanismo de hemostasia uterina, conhecido como \"Ligaduras Vivas de Pinard\"?", "alternativas": { "A": "Trombotamponagem (coagulação).", "B": "Miotamponagem (contração tônica das fibras musculares estrangulando os vasos).", "C": "Sutura cirúrgica.", "D": "Indiferença miouterina." }, "gabarito": "B" },
  { "id": 127, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Período de Greenberg", "problema": 4, "status": "Nao Respondida", "enunciado": "Durante o Período de Greenberg, a fase de \"Indiferença Miouterina\" representa um momento de risco. Por quê?", "alternativas": { "A": "O útero sofre espasmos dolorosos.", "B": "Ocorre um relaxamento fisiológico onde o útero se torna apático, podendo acumular sangue se a miotamponagem falhar.", "C": "Ocorre a formação excessiva de trombos.", "D": "O colo uterino se fecha completamente." }, "gabarito": "B" },
  { "id": 128, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Período de Greenberg", "problema": 4, "status": "Nao Respondida", "enunciado": "A hemostasia definitiva e a segurança clínica nel 4º período são confirmadas pela presença do \"Globo de Segurança de Pinard\". Isso corresponde a qual fase?", "alternativas": { "A": "Miotamponagem inicial.", "B": "Trombotamponagem.", "C": "Contração Uterina Fixa.", "D": "Indiferença Miouterina." }, "gabarito": "C" },
  { "id": 129, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Posição", "problema": 4, "status": "Nao Respondida", "enunciado": "Se no toque vaginal o obstetra palpa a pequena fontanela (Lambda) voltada para a eminência ileopectínea esquerda da mãe, qual é a variedade de posição?", "alternativas": { "A": "ODP (Occipito-Direita-Posterior).", "B": "OEA (Occipito-Esquerda-Anterior).", "C": "OET (Occipito-Esquerda-Transversa).", "D": "OP (Occipito-Púbica)." }, "gabarito": "B" },
  { "id": 130, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Insinuação", "problema": 4, "status": "Nao Respondida", "enunciado": "Qual diâmetro da cabeça fetal é considerado o \"menor\" e mais favorável para a insinuação em apresentações fletidas?", "alternativas": { "A": "Occipitofrontal (11 cm).", "B": "Biparietal.", "C": "Suboccipitobregmático (9,5 cm).", "D": "Occipitomentoniano." }, "gabarito": "C" },
  { "id": 131, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Apresentação", "problema": 4, "status": "Nao Respondida", "enunciado": "A apresentação pélvica pode ser classificada de diferentes formas. Na apresentação pélvica incompleta modo nádegas (agrípa), o feto apresenta:", "alternativas": { "A": "Pernas fletidas e pés junto às nádegas.", "B": "Pernas estendidas para cima, com apenas as nádegas ocupando o estreito superior.", "C": "Um pé prolapsado.", "D": "Cabeça defletida." }, "gabarito": "B" },
  { "id": 132, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Anatomia", "problema": 4, "status": "Nao Respondida", "enunciado": "A fontanela Lambdoide (Pequena Fontanela) é o ponto de referência das apresentações fletidas. Qual é a sua forma geométrica e quantas suturas a formam?", "alternativas": { "A": "Losangular; 4 suturas.", "B": "Triangular; 3 suturas (sagital e lambdoides).", "C": "Circular; sem suturas.", "D": "Quadrada; 4 suturas." }, "gabarito": "B" },
  { "id": 133, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Planos de De Lee", "problema": 4, "status": "Nao Respondida", "enunciado": "Uma altura da apresentação classificada como \"+3\" nos Planos de De Lee indica que a apresentação está:", "alternativas": { "A": "Alta e móvel, acima das espinhas isquiáticas.", "B": "Encaixada nel nível zero.", "C": "Baixa, abaixo das espinhas isquiáticas, próxima ou nel período expulsivo.", "D": "Flutuante fora da pelve." }, "gabarito": "C" },
  { "id": 134, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Nomenclatura", "problema": 4, "status": "Nao Respondida", "enunciado": "Na nomenclatura das variedades de posição, o que significa a sigla \"ODP\"?", "alternativas": { "A": "Occipito-Direita-Púbica.", "B": "Occipito-Direita-Posterior.", "C": "Occipito-Direita-Profunda.", "D": "Occipito-Dorsal-Posterior." }, "gabarito": "B" },
  { "id": 135, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Sequência", "problema": 4, "status": "Nao Respondida", "enunciado": "Qual é o ordem cronológica correta dos tempos principais do mecanismo de parto?", "alternativas": { "A": "Desprendimento -> Rotação Interna -> Insinuação.", "B": "Insinuação -> Descida/Rotação Interna -> Desprendimento (Deflexão) -> Restitution.", "C": "Rotação Externa -> Descida -> Insinuação.", "D": "Descida -> Insinuação -> Desprendimento." }, "gabarito": "B" },
  { "id": 136, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Estática Fetal - Apresentação", "problema": 4, "status": "Nao Respondida", "enunciado": "Quando o eixo fetal é perpendicular ao eixo materno (Situação Transversa), qual é a apresentação fetal correspondente?", "alternativas": { "A": "Cefálica.", "B": "Pélvica.", "C": "Córmica (Ombro/Acrômio).", "D": "Podálica." }, "gabarito": "C" },
  { "id": 137, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mecanismo de Parto - Rotação", "problema": 4, "status": "Nao Respondida", "enunciado": "Em uma variedade de posição OEA (Occipito-Esquerda-Anterior), quantos graus a cabeça deve rodar internamente para alcançar a posição OP (Occipito-Púbica)?", "alternativas": { "A": "45 graus.", "B": "90 graus.", "C": "135 graus.", "D": "180 graus." }, "gabarito": "A" },
  { "id": 138, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Puerpério", "problema": 5, "status": "Nao Respondida", "enunciado": "O puerpério é o período de retorno do organismo materno às condições pré-gravídicas. Qual é a duração média cronológica considerada para este período?", "alternativas": { "A": "30 dias.", "B": "42 dias (6 semanas).", "C": "3 meses.", "D": "1 ano." }, "gabarito": "B" },
  { "id": 139, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Puerpério", "problema": 5, "status": "Nao Respondida", "enunciado": "O Puerpério Imediato compreende um período de grandes transformações e maiores riscos de complicações como hemorragias. Qual é o intervalo de tempo que define esta fase?", "alternativas": { "A": "As primeiras 24 horas apenas.", "B": "Do 1º ao 10º dia pós-parto.", "C": "Do 11º ao 45º dia pós-parto.", "D": "Até o retorno da menstruação." }, "gabarito": "B" },
  { "id": 140, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Puerpério", "problema": 5, "status": "Nao Respondida", "enunciado": "A involução uterina é um marcador clínico importante. Imediatamente após a saída da placenta, onde se encontra o fundo uterino e qual a taxa média de descida diária?", "alternativas": { "A": "Na sínfise púbica; desce 2 cm/dia.", "B": "No apêndice xifoide; desce 1 cm/dia.", "C": "Na cicatriz umbilical; desce aproximadamente 1 cm/dia.", "D": "Intrapélvico; não é palpável." }, "gabarito": "C" },
  { "id": 141, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Puerpério - Lóquios", "problema": 5, "status": "Nao Respondida", "enunciado": "Sobre a evolução dos lóquios (lochia), como é caracterizada a Lochia Rubra e em qual período ela ocorre?", "alternativas": { "A": "Secreção branco-amarelada, após o 10º dia.", "B": "Secreção serossanguinolenta, do 4º ao 10º dia.", "C": "Secreção vermelho vivo, podendo conter pequenos coágulos, do 1º ao 3º dia.", "D": "Secreção purulenta e fétida, indicando infecção imediata." }, "gabarito": "C" },
  { "id": 142, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia do Puerpério - Lóquios", "problema": 5, "status": "Nao Respondida", "enunciado": "A partir do 10º dia pós-parto, a secreção vaginal torna-se branco-amarelada, cremosa e rica em leucócitos. Qual é o nome dessa fase loquial?", "alternativas": { "A": "Lochia Rubra.", "B": "Lochia Serosa.", "C": "Lochia Alba.", "D": "Lochia Purnulenta." }, "gabarito": "C" },
  { "id": 143, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Sistêmica", "problema": 5, "status": "Nao Respondida", "enunciado": "No puerpério imediato, o hemograma pode apresentar alterações fisiológicas que não devem ser confundidas com infecção. Qual é o limite de leucócitos considerado normal nessa fase, desde que sem desvio à esquerda?", "alternativas": { "A": "Até 10.000/mm³.", "B": "Até 15.000/mm³.", "C": "Até 25.000/mm³.", "D": "Até 40.000/mm³." }, "gabarito": "C" },
  { "id": 144, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Hormônios", "problema": 5, "status": "Nao Respondida", "enunciado": "A produção e a ejeção do leite são controladas por hormônios distintos. Qual hormônio é responsável pela produção do leite e é estimulado pela sucção?", "alternativas": { "A": "Ocitocina.", "B": "Prolactina.", "C": "Estrogênio.", "D": "Progesterona." }, "gabarito": "B" },
  { "id": 145, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Hormônios", "problema": 5, "status": "Nao Respondida", "enunciado": "A Ocitocina, secretada pela neuro-hipófise, tem qual função primordial na amamentação?", "alternativas": { "A": "Produção de gordura no leite.", "B": "Inibição da ovulação.", "C": "Ejeção do leite através da contração das células mioepiteliais.", "D": "Crescimento ductal mamário." }, "gabarito": "C" },
  { "id": 146, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Fisiologia", "problema": 5, "status": "Nao Respondida", "enunciado": "O que desencadeia a Lactogênese (início da secreção láctea) logo após o parto?", "alternativas": { "A": "O aumento do estrogênio.", "B": "A queda abrupta da progesterona, que deixa de inibir a prolactina.", "C": "A primeira sucção do bebê.", "D": "A administração de ocitocina exógena." }, "gabarito": "B" },
  { "id": 147, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Composição", "problema": 5, "status": "Nao Respondida", "enunciado": "O colostro, produzido nos primeiros dias (1-5 dias), difere do leite maduro. Qual é sua principal característica imunológica?", "alternativas": { "A": "Rico em IgA secretora (\"primeira vacina\").", "B": "Rico em IgG transplacentária.", "C": "Pobre em proteínas.", "D": "Altíssimo teor de gordura." }, "gabarito": "A" },
  { "id": 148, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Composição", "problema": 5, "status": "Nao Respondida", "enunciado": "Durante uma mamada, a composição do leite muda. O leite posterior (do final da mamada) é caracterizado por ter maior concentração de:", "alternativas": { "A": "Água.", "B": "Lactose.", "C": "Gordura, promovendo saciedade.", "D": "Imunoglobulinas." }, "gabarito": "C" },
  { "id": 149, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Fisiologia", "problema": 5, "status": "Nao Respondida", "enunciado": "A \"Apojadura\" ou descida do leite ocorre geralmente entre o 3º e 5º dia pós-parto. Qual sintoma é comumente associado a este evento fisiológico?", "alternativas": { "A": "Febre alta e calafrios.", "B": "Ingurgitamento mamário fisiológico.", "C": "Fissura mamilar.", "D": "Ausência total de leite." }, "gabarito": "B" },
  { "id": 150, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é a definição volumétrica de Hemorragia Pós-Parto (HPP) em um parto vaginal?", "alternativas": { "A": "Perda > 300 ml.", "B": "Perda > 500 ml.", "C": "Perda > 1000 ml.", "D": "Perda > 1500 ml." }, "gabarito": "B" },
  { "id": 151, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto", "problema": 5, "status": "Nao Respondida", "enunciado": "Dentre os \"4 T's\" da etiologia da hemorragia puerperal, qual é a principal causa, responsável por cerca de 70% dos casos?", "alternativas": { "A": "Trauma (lacerações).", "B": "Tecido (restos placentários).", "C": "Trombina (coagulopatias).", "D": "Tônus (Atonia Uterina)." }, "gabarito": "D" },
  { "id": 152, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto", "problema": 5, "status": "Nao Respondida", "enunciado": "Quais são fatores de risco clássicos para Atonia Uterina (Tônus)?", "alternativas": { "A": "Nuliparidade e feto pequeno para a idade gestacional.", "B": "Sobredistensão uterina (gêmeos, polidrâmnio), multiparidade e trabalho de parto prolongado.", "C": "Cesárea anterior e placenta prévia.", "D": "Pré-eclâmpsia leve." }, "gabarito": "B" },
  { "id": 153, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto", "problema": 5, "status": "Nao Respondida", "enunciado": "O \"T\" de \"Tecido\" na classificação etiológica da hemorragia refere-se a:", "alternativas": { "A": "Rotura uterina.", "B": "Coagulopatias como Von Willebrand.", "C": "Retenção de restos placentários/coágulos ou acretismo placentário.", "D": "Lacerações do trajeto." }, "gabarito": "C" },
  { "id": 154, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto - Manejo", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é a primeira linha de manejo medicamentoso e mecânico para a Atonia Uterina?", "alternativas": { "A": "Histerectomia imediata.", "B": "Massagem uterina bimanual + Ocitocina.", "C": "Transfusão de plaquetas.", "D": "Curetagem uterina." }, "gabarito": "B" },
  { "id": 155, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infecção Puerperal", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é a definição clínica padrão de infecção puerperal?", "alternativas": { "A": "Qualquer febre isolada nel primeiro dia pós-parto.", "B": "Febre (> 38ºC) por 2 dias consecutivos nos primeiros 10 dias pós-parto, excluindo as primeiras 24 horas.", "C": "Febre persistente por mais de 20 dias.", "D": "Presença de lóquios serosos." }, "gabarito": "B" },
  { "id": 156, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infecção Puerperal", "problema": 5, "status": "Nao Respondida", "enunciado": "A Endometrite é a infecção nel revestimento uterino. Qual é o principal fator de risco para o seu desenvolvimento?", "alternativas": { "A": "Parto vaginal espontâneo.", "B": "Multiparidade.", "C": "Cesariana.", "D": "Amamentação exclusiva." }, "gabarito": "C" },
  { "id": 157, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infecção Puerperal", "problema": 5, "status": "Nao Respondida", "enunciado": "A Tríade de Bumm é característica da Endometrite Puerperal. Quais são seus componentes?", "alternativas": { "A": "Hipertensão, proteinúria e edema.", "B": "Útero doloroso/amolecido, subinvolução uterina e lóquios fétidos/purulentos.", "C": "Febre, calafrios e dor mamária.", "D": "Hemorragia, taquicardia e hipotensão." }, "gabarito": "B" },
  { "id": 158, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infecção Puerperal - Tratamento", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é o esquema antibiótico padrão-ouro para o tratamento da endometrite puerperal?", "alternativas": { "A": "Amoxicilina via oral.", "B": "Ceftriaxona isolada.", "C": "Clindamicina + Gentamicina endovenosas.", "D": "Ciprofloxacino." }, "gabarito": "C" },
  { "id": 159, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mastite", "problema": 5, "status": "Nao Respondida", "enunciado": "A mastite puerperal é uma infecção frequente. Qual é o agente etiológico mais comum e qual é a porta de entrada típica?", "alternativas": { "A": "Escherichia coli; ductos lactíferos.", "B": "Staphylococcus aureus; fissuras mamárias por pega incorreta.", "C": "Streptococcus agalactiae; corrente sanguínea.", "D": "Candida albicans; boca do bebê." }, "gabarito": "B" },
  { "id": 160, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mastite - Manejo", "problema": 5, "status": "Nao Respondida", "enunciado": "Diante de um quadro de mastite infecciosa sem abscesso, qual a conduta em relação à amamentação?", "alternativas": { "A": "Suspender imediatamente e secar o leite.", "B": "Suspender temporariamente apenas na mama afetada.", "C": "Manter a amamentação (ou ordenha) para esvaziar a mama, associada a antibióticos.", "D": "Internar o recém-nascido para profilaxia." }, "gabarito": "C" },
  { "id": 161, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Saúde Mental", "problema": 5, "status": "Nao Respondida", "enunciado": "A Disforia Puerperal (Maternity Blues) é muito comum (50-80%). Quais são suas características principais?", "alternativas": { "A": "Início tardio (após 1 mês), anedonia grave e risco de suicídio.", "B": "Início precoce (3º-4º dia), choro fácil, tristeza leve, labilidade emocional e caráter autolimitado (desaparece em 2 semanas).", "C": "Delírios e alucinações visuais.", "D": "Rejeição total ao recém-nascido." }, "gabarito": "B" },
  { "id": 162, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Saúde Mental", "problema": 5, "status": "Nao Respondida", "enunciado": "A Psicose Puerperal é uma emergência psiquiátrica rara (0,1-0,2%). O quadro clínico inclui:", "alternativas": { "A": "Tristeza leve e passageira.", "B": "Preocupação excessiva com a estética.", "C": "Delírios, alucinações, confusão mental e risco de suicídio/infanticídio.", "D": "Insônia leve apenas." }, "gabarito": "C" },
  { "id": 163, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mortalidade Materna", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é a definição de Morte Materna?", "alternativas": { "A": "Morte de mulher em idade fértil.", "B": "Morte de mulher durante a gestação ou até 42 dias após o término, devida a causas relacionadas ou agravadas pela gravidez (excluindo causas acidentais).", "C": "Morte de mulher até 1 ano após o parto.", "D": "Morte fetal intrauterina." }, "gabarito": "B" },
  { "id": 164, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mortalidade Materna", "problema": 5, "status": "Nao Respondida", "enunciado": "Como são classificadas as mortes resultantes de complicações obstétricas diretas (gravidez, parto, puerpério) ou de intervenções incorretas?", "alternativas": { "A": "Morte Obstétrica Indireta.", "B": "Morte Obstétrica Direta.", "C": "Morte Acidental.", "D": "Morte Tardia." }, "gabarito": "B" },
  { "id": 165, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Mortalidade Materna", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual das alternativas abaixo é um exemplo de causa de Morte Obstétrica Indireta?", "alternativas": { "A": "Hemorragia Pós-Parto.", "B": "Infecção Puerperal.", "C": "Eclâmpsia.", "D": "Cardiopatia prévia agravada pela gestação." }, "gabarito": "D" },
  { "id": 166, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Galactopoiese", "problema": 5, "status": "Nao Respondida", "enunciado": "A manutenção da produção de leite (Galactopoiese) depende essencialmente de qual fator mecânico/fisiológico?", "alternativas": { "A": "Ingestão de cerveja preta.", "B": "Esvaziamento da mama pela sucção (\"mama vazia estimula produção\").", "C": "Uso de compressas quentes.", "D": "Suplementação de cálcio." }, "gabarito": "B" },
  { "id": 167, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Puerpério - Classificação", "problema": 5, "status": "Nao Respondida", "enunciado": "O Puerpério Tardio compreende qual intervalo de tempo?", "alternativas": { "A": "1º ao 10º dia.", "B": "11º ao 45º dia.", "C": "A partir nel 45º dia.", "D": "Primeiros 3 meses." }, "gabarito": "B" },
  { "id": 168, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Infecção - Mastite", "problema": 5, "status": "Nao Respondida", "enunciado": "Diferente da mastite, o ingurgitamento mamário fisiológico geralmente apresenta-se como:", "alternativas": { "A": "Unilateral e com pus.", "B": "Bilateral, com melhora após ordenha/mamada e sem sinais flogísticos infecciosos intensos.", "C": "Com necrose tecidual.", "D": "Indolor." }, "gabarito": "B" },
  { "id": 169, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia - Etiologia", "problema": 5, "status": "Nao Respondida", "enunciado": "Em relação aos \"4 T's\", coagulopatias prévias (como Von Willebrand) ou adquiridas (como CIVD) classificam-se como problemas de:", "alternativas": { "A": "Tônus.", "B": "Trauma.", "C": "Tecido.", "D": "Trombina." }, "gabarito": "D" },
  { "id": 170, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Saúde Mental", "problema": 5, "status": "Nao Respondida", "enunciado": "A Depressão Pós-Parto difere nel \"Blues\" por:", "alternativas": { "A": "Ser mais leve e rápida.", "B": "Surgir em semanas, com anedonia, culpa e risco ao vínculo mãe-bebê, exigindo tratamento (psicoterapia/fármacos).", "C": "Causar alucinações.", "D": "Acometer 100% das puérperas." }, "gabarito": "B" },
  { "id": 171, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Fisiologia Sistêmica - Ovulação", "problema": 5, "status": "Nao Respondida", "enunciado": "Qual é o mecanismo pelo qual a lactação exclusiva atua como método contraceptivo (amenorreia lactacional)?", "alternativas": { "A": "A prolactina elevada suprime o GnRH, inibindo a ovulação.", "B": "A ocitocina destrói os folículos ovarianos.", "C": "O leite contém hormônios anti-ovulatórios.", "D": "O útero atrófico impede a nidação." }, "gabarito": "A" },
  { "id": 172, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Lactação - Fases", "problema": 5, "status": "Nao Respondida", "enunciado": "A fase de desenvolvimento da glândula mamária que ocorre durante a gestação, sob ação de estrogênio, progesterona e hPL, é chamada de:", "alternativas": { "A": "Lactogênese.", "B": "Galactopoiese.", "C": "Mammogênese.", "D": "Apojadura." }, "gabarito": "C" },
  { "id": 173, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 7 — Concepção, Formação do Ser Humano e Gestação", "tema": "Hemorragia Pós-Parto", "problema": 5, "status": "Nao Respondida", "enunciado": "Para uma cesariana, qual é o volume de perda sanguínea que define a Hemorragia Pós-Parto?", "alternativas": { "A": "> 500 ml.", "B": "> 750 ml.", "C": "> 1000 ml.", "D": "> 2000 ml." }, "gabarito": "C" }
];

// --- BLOCO REAL MÓDULO 8 (IDs 175-214) ---
const REAL_DATA_M8_BLOCK = [
  {
    "id": 175,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Triagem Neonatal",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Ao nascimento de um recém-nascido (RN), a decisão de manter o bebê junto à mãe ou levá-lo à mesa de reanimação baseia-se em três perguntas fundamentais. Quais são elas?",
    "alternativas": {
      "A": "Gestação a termo? O líquido amniótico é claro? Tem bom tônus muscular?",
      "B": "Gestação a termo? Está respirando ou chorando? Tem bom tônus muscular?",
      "C": "O peso é adequado? Está respirando ou chorando? A frequência cardíaca é > 100 bpm?",
      "D": "Gestação a termo? Tem mecônio? A mãe fez pré-natal?"
    },
    "gabarito": "B"
  },
  {
    "id": 176,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Clampeamento do Cordão",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Para um RN com boa vitalidade (respondeu \"Sim\" às três perguntas iniciais), recomenda-se o clampeamento tardio do cordão umbilical. Qual é o tempo recomendado e o principal benefício dessa prática?",
    "alternativas": {
      "A": "30 a 60 segundos; previne icterícia.",
      "B": "1 a 3 minutos; aumenta os estoques de ferro e previne anemia nos primeiros meses.",
      "C": "Imediatemente após o nascimento; evita policitemia.",
      "D": "Após 5 minutos; melhora o vínculo mãe-bebê."
    },
    "gabarito": "B"
  },
  {
    "id": 177,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Clampeamento do Cordão",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Em qual das situações abaixo o clampeamento do cordão umbilical deve ser imediato, independentemente da vitalidade fetal?",
    "alternativas": {
      "A": "Prematuridade tardia.",
      "B": "Cesariana eletiva.",
      "C": "Placenta prévia ou descolamento prematuro de placenta (DPP).",
      "D": "Presença de mecônio fluido."
    },
    "gabarito": "C"
  },
  {
    "id": 178,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Os \"Passos Iniciais\" da estabilização devem ser realizados no chamado \"Minuto de Ouro\". Qual é o tempo máximo ideal para completar esses passos e reavaliar o RN?",
    "alternativas": {
      "A": "15 segundos.",
      "B": "30 segundos.",
      "C": "60 segundos.",
      "D": "90 segundos."
    },
    "gabarito": "B"
  },
  {
    "id": 179,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais - Ambiente",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "A hipotermia é prejudicial ao recém-nascido. Qual é a faixa de temperatura ambiente recomendada para a sala de parto e reanimação?",
    "alternativas": {
      "A": "20-22°C.",
      "B": "23-26°C.",
      "C": "26-28°C.",
      "D": "18-21°C."
    },
    "gabarito": "B"
  },
  {
    "id": 180,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais - Sequência",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é a sequência correta do mnemônico \"A.P.A.S.\" utilizado nos passos iniciais da reanimação?",
    "alternativas": {
      "A": "Aspirar, Posicionar, Aquecer, Secar.",
      "B": "Aquecer, Posicionar, Aspirar (se necessário), Secar.",
      "C": "Avaliar, Palpar, Auscultar, Segurar.",
      "D": "Aquecer, Pesar, Aspirar, Sondar."
    },
    "gabarito": "B"
  },
  {
    "id": 181,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais - Posicionamento",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "O posicionamento correto da cabeça do RN é crucial para a permeabilidade das vias aéreas. Como deve ser esse posicionamento?",
    "alternativas": {
      "A": "Flexão máxima do pescoço (queixo no peito).",
      "B": "Hiperextensão acentuada.",
      "C": "Leve extensão (\"posição olfativa\").",
      "D": "Rotação lateral para a direita."
    },
    "gabarito": "C"
  },
  {
    "id": 182,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais - Aspiração",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "A aspiração de vias aéreas não é rotineira. Quando indicada (obstrução por secreção), qual deve ser a ordem correta?",
    "alternativas": {
      "A": "Narinas primeiro, depois a boca.",
      "B": "Boca primeiro, depois as narinas.",
      "C": "Apenas a boca.",
      "D": "Apenas as narinas."
    },
    "gabarito": "B"
  },
  {
    "id": 183,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Avaliação",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Após os passos iniciais, qual parâmetro fisiológico é o principal determinante para a decisão de iniciar a reanimação (Ventilação com Pressão Positiva)?",
    "alternativas": {
      "A": "Saturação de Oxigênio.",
      "B": "Cor da pele (cianose).",
      "C": "Frequência Cardíaca.",
      "D": "Pressão Arterial."
    },
    "gabarito": "C"
  },
  {
    "id": 184,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "VPP - Indicações",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Quais são as indicações precisas para iniciar a Ventilação com Pressão Positiva (VPP) nos primeiros 60 segundos de vida?",
    "alternativas": {
      "A": "Cianose central persistente apenas.",
      "B": "Apneia, respiração irregular (gasping) ou Frequência Cardíaca < 100 bpm.",
      "C": "Frequência Cardíaca < 60 bpm apenas.",
      "D": "Baixo peso ao nascer."
    },
    "gabarito": "B"
  },
  {
    "id": 185,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "VPP - Técnica",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Ao iniciar a VPP em um RN ≥ 34 semanas, qual concentração de oxigênio (FiO2) deve ser utilizada inicialmente?",
    "alternativas": {
      "A": "100% (Oxigênio puro).",
      "B": "50%.",
      "C": "21% (Ar ambiente).",
      "D": "10%."
    },
    "gabarito": "C"
  },
  {
    "id": 186,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Monitorização",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Para a monitorização correta da saturação de oxigênio pré-ductal durante a reanimação, onde deve ser instalado o sensor do oxímetro de pulso?",
    "alternativas": {
      "A": "No membro superior esquerdo.",
      "B": "No membro superior direito.",
      "C": "Em qualquer membro inferior.",
      "D": "No lóbulo da orelha."
    },
    "gabarito": "B"
  },
  {
    "id": 187,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "VPP - Técnica",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é o ritmo recomendado para a realização da Ventilação com Pressão Positiva?",
    "alternativas": {
      "A": "\"Aperta / Solta\".",
      "B": "\"Aperta / Solta / Solta\" (40 a 60 movimentos/minuto).",
      "C": "\"Aperta / Aperta / Solta\".",
      "D": "\"Um / Dois / Três / Ventila\"."
    },
    "gabarito": "B"
  },
  {
    "id": 188,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - MR SOPA",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Se após iniciar a VPP a frequência cardíaca não subir, deve-se checar a técnica de ventilação utilizando o mnemônico MR. SOPA. O que significam as letras \"M\" e \"R\"?",
    "alternativas": {
      "A": "Massagem cardíaca e Respiração.",
      "B": "Medicação e Reavaliação.",
      "C": "Máscara (ajustar) e Reposicionar a cabeça.",
      "D": "Monitorização e Raio-X."
    },
    "gabarito": "C"
  },
  {
    "id": 189,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - MR SOPA",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "No protocolo MR. SOPA de correção da ventilação, o que indica a letra \"O\"?",
    "alternativas": {
      "A": "Oxigênio a 100%.",
      "B": "Boca Aberta (Oral).",
      "C": "Oximetria.",
      "D": "Observação."
    },
    "gabarito": "B"
  },
  {
    "id": 190,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Massagem Cardíaca",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é a indicação precisa para iniciar a Massagem Cardíaca externa no recém-nascido?",
    "alternativas": {
      "A": "Assim que o bebê nasce em apneia.",
      "B": "FC < 100 bpm após os passos iniciais.",
      "C": "FC < 60 bpm após 30 segundos de VPP efetiva (com intubação).",
      "D": "FC < 80 bpm com cianose."
    },
    "gabarito": "C"
  },
  {
    "id": 191,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Massagem Cardíaca",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é a técnica preferencial para a realização da massagem cardíaca neonatal?",
    "alternativas": {
      "A": "Técnica dos dois dedos (indicador e médio).",
      "B": "Técnica dos dois polegares no terço inferior do esterno.",
      "C": "Compressão com a palma da mão.",
      "D": "Compressão no lado esquerdo do tórax."
    },
    "gabarito": "B"
  },
  {
    "id": 192,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Massagem Cardíaca",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Durante a reanimação cardiopulmonar avançada (massagem + ventilação), qual é a relação compressão:ventilação correta?",
    "alternativas": {
      "A": "15:2.",
      "B": "30:2.",
      "C": "3:1 (Três compressões para uma ventilação).",
      "D": "1:1."
    },
    "gabarito": "C"
  },
  {
    "id": 193,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Oxigênio",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Quando a massagem cardíaca é iniciada, a concentração de oxigênio (FiO2) deve ser ajustada para:",
    "alternativas": {
      "A": "Manter em 21%.",
      "B": "Aumentar para 40%.",
      "C": "Aumentar para 100%.",
      "D": "Depende exclusivamente da saturação no momento."
    },
    "gabarito": "C"
  },
  {
    "id": 194,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Medicação",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é a droga de escolha na reanimação neonatal se a frequência cardíaca permanecer < 60 bpm apesar de ventilação e massagem adequadas?",
    "alternativas": {
      "A": "Atropina.",
      "B": "Naloxona.",
      "C": "Bicarbonato de Sódio.",
      "D": "Adrenalina."
    },
    "gabarito": "D"
  },
  {
    "id": 195,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Boletim de Apgar",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "O Boletim de Apgar é uma ferramenta importante na neonatologia. Qual é a sua função principal no contexto da sala de parto?",
    "alternativas": {
      "A": "Decidir o início da reanimação.",
      "B": "Avaliar retrospectivamente a vitalidade e a resposta às manobras.",
      "C": "Diagnosticar a causa da asfixia.",
      "D": "Determinar a idade gestacional."
    },
    "gabarito": "B"
  },
  {
    "id": 196,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Boletim de Apgar",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Um recém-nascido apresenta: Frequência Cardíaca de 90 bpm, respiração lenta/irregular, alguma flexão de membros, careta à estimulação e corpo róseo com extremidades cianóticas (acrocianose). Qual é a pontuação de Apgar?",
    "alternativas": {
      "A": "3.",
      "B": "4.",
      "C": "5.",
      "D": "6."
    },
    "gabarito": "C"
  },
  {
    "id": 197,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Boletim de Apgar",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "No Boletim de Apgar, uma Frequência Cardíaca > 100 bpm recebe qual pontuação?",
    "alternativas": {
      "A": "0.",
      "B": "1.",
      "C": "2.",
      "D": "3."
    },
    "gabarito": "C"
  },
  {
    "id": 198,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Cuidados de Rotina",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "A administração de Vitamina K (Fitomenadiona) 1 mg intramuscular ao nascer tem como objetivo prevenir:",
    "alternativas": {
      "A": "Icterícia Neonatal.",
      "B": "Doença Hemorrágica do Recém-Nascido.",
      "C": "Infecção ocular.",
      "D": "Raquitismo."
    },
    "gabarito": "B"
  },
  {
    "id": 199,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Cuidados de Rotina",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "O Método de Credé, realizado com Nitrato de Prata a 1% (ou PVPI/eritromicina), visa prevenir qual patologia?",
    "alternativas": {
      "A": "Conjuntivite química.",
      "B": "Catarata congênita.",
      "C": "Oftalmia Neonatal (cegueira) por gonococo.",
      "D": "Glaucoma."
    },
    "gabarito": "C"
  },
  {
    "id": 200,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Triagem Neonatal",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "A presença de mecônio no líquido amniótico altera a conduta inicial de um RN que nasce vigoroso (respirando e com bom tônus)?",
    "alternativas": {
      "A": "Sim, deve ser intubado imediatamente para aspirar a traqueia.",
      "B": "Sim, deve ter o cordão clampeado imediatamente.",
      "C": "Não, o RN pode ir para o contato pele a pele com a mãe.",
      "D": "Não, mas deve ser levado à mesa de reanimação para observação."
    },
    "gabarito": "C"
  },
  {
    "id": 201,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Procedimento",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "O \"Ouro da Reanimação Neonatal\", considerado o procedimento mais importante e efetivo, é:",
    "alternativas": {
      "A": "A intubação traqueal.",
      "B": "A massagem cardíaca.",
      "C": "A Ventilação com Pressiva Positiva (VPP).",
      "D": "O uso de Adrenalina."
    },
    "gabarito": "C"
  },
  {
    "id": 202,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais - Aspiração",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Por que se deve evitar a aspiração vigorosa e rotineira da faringe posterior no RN?",
    "alternativas": {
      "A": "Pode causar laringoespasmo e bradicardia vagal.",
      "B": "Aumenta o risco de infecção.",
      "C": "Não remove secreções adequadamente.",
      "D": "Pode causar hipertensão pulmonar."
    },
    "gabarito": "A"
  },
  {
    "id": 203,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Via Aérea",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "No mnemônico MR. SOPA, a letra \"A\" refere-se a considerar uma via aérea alternativa. Qual procedimento isso implica geralmente?",
    "alternativas": {
      "A": "Traqueostomia.",
      "B": "Intubação Orotraqueal (IOT) ou Máscara Laríngea.",
      "C": "Cateter nasal de oxigênio.",
      "D": "CPAP nasal."
    },
    "gabarito": "B"
  },
  {
    "id": 204,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Passos Iniciais",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Qual é a recomendação para o passo \"Secar\" em prematuros extremos (<34 semanas, embora o texto foque em >=34, menciona exceção)?",
    "alternativas": {
      "A": "Secar vigorosamente com dois campos.",
      "B": "Não secar; envolver o corpo em saco plástico transparente para evitar perda de calor.",
      "C": "Secar apenas a cabeça.",
      "D": "Dar banho morno imediatamente."
    },
    "gabarito": "B"
  },
  {
    "id": 205,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Boletim de Apgar",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Se o Apgar for menor que 7 no 5º minuto, qual é a conduta em relação à avaliação do escore?",
    "alternativas": {
      "A": "Parar de avaliar.",
      "B": "Continuar avaliando a cada 5 minutos (até 20 minutos de vida).",
      "C": "Avaliar a cada hora.",
      "D": "Repetir imediatamente."
    },
    "gabarito": "B"
  },
  {
    "id": 206,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação - Medicação",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "A via preferencial para administração de adrenalina na sala de parto, quando o acesso venoso é necessário, é:",
    "alternativas": {
      "A": "Veia periférica no braço.",
      "B": "Veia umbilical.",
      "C": "Intraóssea.",
      "D": "Intramuscular."
    },
    "gabarito": "B"
  },
  {
    "id": 207,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Metabolismo",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A produção elevada de bilirrubina no recém-nascido é um fator predisponente para a icterícia. Qual é a principal causa fisiológica desse aumento na produção?",
    "alternativas": {
      "A": "Maior capacidade de conjugação hepática.",
      "B": "Ausência de circulação êntero-hepática.",
      "C": "Maior massa eritrocitária e menor meia-vida das hemácias (70-90 dias) em comparação ao adulto.",
      "D": "Baixa ingestão de líquidos nas primeiras horas."
    },
    "gabarito": "C"
  },
  {
    "id": 208,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Metabolismo",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "No fígado, a conversão da Bilirrubina Indireta (lipossolúvel) em Bilirrubina Direta (hidrossolúvel) é mediada por qual enzima, que se encontra imatura no recém-nascido?",
    "alternativas": {
      "A": "Beta-glicuronidase.",
      "B": "Glicuroniltransferase.",
      "C": "Heme-oxigenase.",
      "D": "Biliverdina redutase."
    },
    "gabarito": "B"
  },
  {
    "id": 209,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Metabolismo",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "O ciclo êntero-hepático da bilirrubina é exacerbado no neonato. Qual enzima, presente na mucosa intestinal e no leite materno, é responsável por desconjugar a bilirrubina, permitindo sua reabsorção?",
    "alternativas": {
      "A": "Glicuroniltransferase.",
      "B": "Lactase.",
      "C": "Beta-glicuronidase.",
      "D": "Lipase."
    },
    "gabarito": "C"
  },
  {
    "id": 210,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Classificação",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A Icterícia Fisiológica é um evento comum no recém-nascido a termo. Qual é a sua característica cronológica típica?",
    "alternativas": {
      "A": "Início nas primeiras 24 horas de vida.",
      "B": "Início após 24 horas, com pico entre o 3º e 5º dia.",
      "C": "Persistência por mais de 30 dias.",
      "D": "Início tardio após a segunda semana de vida."
    },
    "gabarito": "B"
  },
  {
    "id": 211,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Classificação",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual dos sinais abaixo é um critério de alerta para Icterícia Patológica?",
    "alternativas": {
      "A": "Aparecimento nas primeiras 24 horas de vida.",
      "B": "Níveis de bilirrubina estáveis.",
      "C": "Resolução espontânea em 5 dias.",
      "D": "Aparecimento nel 3º dia de vida."
    },
    "gabarito": "A"
  },
  {
    "id": 212,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Classificação",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A \"Icterícia nel Aleitamento\" (Breastfeeding Jaundice) ocorre na primeira semana de vida e tem uma etiologia distinta da \"Icterícia nel Leite Materno\". Qual é a causa principal da Icterícia nel Aleitamento?",
    "alternativas": {
      "A": "Fatores intrínsecos nel leite que inibem a conjugação.",
      "B": "Falha na amamentação (baixa ingestão/desidratação), levando ao aumento da circulação êntero-hepática.",
      "C": "Hemólise por incompatibilidade sanguínea.",
      "D": "Infecção neonatal."
    },
    "gabarito": "B"
  },
  {
    "id": 213,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Classificação",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A Icterícia nel Leite Materno (Breast Milk Jaundice) é caracterizada por:",
    "alternativas": {
      "A": "Ocorrer nas primeiras 24h devido à hemólise.",
      "B": "Ser causada pela perda de peso excessiva nel bebê.",
      "C": "Ser tardia (após a 1ª semana), causada por fatores nel leite que aumentam o ciclo êntero-hepático, em bebês saudáveis e ganhando peso.",
      "D": "Exigir a suspensão definitiva da amamentação."
    },
    "gabarito": "C"
  },
  {
    "id": 214,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Diagnóstico",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "As Zonas de Kramer são utilizadas para estimar visualmente o nível de bilirrubina. A icterícia que atinge até a região nel umbigo corresponde a qual zona e nível aproximado?",
    "alternativas": {
      "A": "Zona 1 (~6 mg/dL).",
      "B": "Zona 2 (~9 mg/dL).",
      "C": "Zona 3 (~12 mg/dL).",
      "D": "Zona 4 (~15 mg/dL)."
    },
    "gabarito": "B"
  }
];

// --- BLOCO REAL MÓDULO 8 (IDs 215-254) ---
const REAL_DATA_M8_BLOCK_2 = [
  {
    "id": 215,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Diagnóstico",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A presença de icterícia nas palmas das mãos e plantas dos pés (Zona 5 de Kramer) sugere níveis de bilirrubina superiores a:",
    "alternativas": {
      "A": "9 mg/dL.",
      "B": "12 mg/dL.",
      "C": "15 mg/dL.",
      "D": "20 mg/dL."
    },
    "gabarito": "C"
  },
  {
    "id": 216,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Tratamento",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual é o mecanismo de ação da fototerapia no tratamento da hiperbilirrubinemia?",
    "alternativas": {
      "A": "Aumenta a conjugação hepática através da indução enzimática.",
      "B": "Converte a bilirrubina tóxica em isômeros hidrossolúveis (lumirrubina) através da luz, permitindo excreção sem conjugação.",
      "C": "Bloqueia a reabsorção intestinal de bilirrubina.",
      "D": "Destrói as hemácias velhas."
    },
    "gabarito": "B"
  },
  {
    "id": 217,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Hematologia - Vitamina K",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A Vitamina K é um cofator essencial para a ativação de quais fatores de coagulação?",
    "alternativas": {
      "A": "I, II, V e VIII.",
      "B": "II, VII, IX e X.",
      "C": "III, V, XI e XII.",
      "D": "Apenas Fator VIII e IX."
    },
    "gabarito": "B"
  },
  {
    "id": 218,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Hematologia - Vitamina K",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Por que o recém-nascido é particularmente vulnerável à deficiência de Vitamina K?",
    "alternativas": {
      "A": "Porque o leite materno é excessivamente rico na vitamina, causando toxicidade.",
      "B": "Devido à alta transferência placentária que inibe a produção endógena.",
      "C": "Devido ao intestino estéril ao nascer (ausência de síntese bacteriana) e baixa transferência placentária.",
      "D": "Devido à maturação precoce do fígado."
    },
    "gabarito": "C"
  },
  {
    "id": 219,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Hematologia - Profilaxia",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual é a medida profilática padrão realizada ao nascimento para prevenir a Doença Hemorrágica do Recém-Nascido?",
    "alternativas": {
      "A": "Transfusão de plasma fresco congelado.",
      "B": "Administração de 1 mg de Vitamina K intramuscular.",
      "C": "Suplementação oral de ferro.",
      "D": "Banho de luz."
    },
    "gabarito": "B"
  },
  {
    "id": 220,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Doença Hemorrágica",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A forma tardia da Doença Hemorrágica do RN (2ª a 12ª semana) é considerada mais grave devido ao alto risco de:",
    "alternativas": {
      "A": "Sangramento umbilical leve.",
      "B": "Hemorragia intracraniana.",
      "C": "Sangramento gengival.",
      "D": "Epistaxe."
    },
    "gabarito": "B"
  },
  {
    "id": 221,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vitaminas - Vitamina A",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A deficiência de Vitamina A afeta a integridade dos epitélios e a visão. Qual é um sinal patognomônico ocular dessa carência?",
    "alternativas": {
      "A": "Catarata congênita.",
      "B": "Glaucoma.",
      "C": "Manchas de Bitot (placas de queratina na conjuntiva).",
      "D": "Estrabismo."
    },
    "gabarito": "C"
  },
  {
    "id": 222,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vitaminas - Vitamina A",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A queratomalácia, consequência grave da avitaminose A, caracteriza-se por:",
    "alternativas": {
      "A": "Endurecimento do cristalino.",
      "B": "Amolecimento e ulceração da córnea, podendo levar à cegueira irreversível.",
      "C": "Inflamação da retina.",
      "D": "Perda da visão de cores apenas."
    },
    "gabarito": "B"
  },
  {
    "id": 223,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Inata",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "O sistema imune inato do recém-nascido apresenta algumas limitações funcionais. Uma delas é uma deficiência no sistema complemento (níveis baixos de C3), o que prejudica qual processo?",
    "alternativas": {
      "A": "A produção de anticorpos.",
      "B": "A opsonização de bactérias encapsuladas.",
      "C": "A maturação dos linfócitos T.",
      "D": "A barreira da pele."
    },
    "gabarito": "B"
  },
  {
    "id": 224,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Anticorpos",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A Hipogamaglobulinemia Transitória da Infância (\"vale\" imunológico) ocorre devido ao catabolismo dos anticorpos maternos transferidos via placenta antes que a produção própria do bebê seja suficiente. Em qual período esse vale é mais acentuado?",
    "alternativas": {
      "A": "Na primeira semana de vida.",
      "B": "Entre o 3º e o 6º mês de vida.",
      "C": "Após 1 ano de idade.",
      "D": "Durante a vida intrauterina."
    },
    "gabarito": "B"
  },
  {
    "id": 225,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Aleitamento",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "O leite materno desempenha um papel imunológico crucial ao fornecer uma imunoglobulina que não atravessa a barreira placentária. Qual é ela?",
    "alternativas": {
      "A": "IgG.",
      "B": "IgM.",
      "C": "IgA Secretora.",
      "D": "IgE."
    },
    "gabarito": "C"
  },
  {
    "id": 226,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Riscos",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A principal preocupação clínica com a hiperbilirrubinemia neonatal grave é o risco de neurotoxicidade pelo depósito de bilirrubina no cérebro. Como é chamada essa condição?",
    "alternativas": {
      "A": "Hidropsia fetal.",
      "B": "Kernicterus.",
      "C": "Doença da Membrana Hialina.",
      "D": "Síndrome deaspiração meconial."
    },
    "gabarito": "B"
  },
  {
    "id": 227,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Metabolismo",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A bilirrubina indireta circula no sangue ligada a qual proteína plasmática para chegar ao fígado?",
    "alternativas": {
      "A": "Globulina.",
      "B": "Albumina.",
      "C": "Hemoglobina.",
      "D": "Ferritina."
    },
    "gabarito": "B"
  },
  {
    "id": 228,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Diagnóstico",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A Zona 3 de Kramer refere-se à coloração amarelada (icterícia) atingindo qual parte do corpo?",
    "alternativas": {
      "A": "Cabeça e pescoço.",
      "B": "Até o umbigo.",
      "C": "Até os joelhos.",
      "D": "Mãos e pés."
    },
    "gabarito": "C"
  },
  {
    "id": 229,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Fototerapia",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Na fototerapia, a luz azul converte a bilirrubina indireta em uma substância hidrossolúvel chamada:",
    "alternativas": {
      "A": "Biliverdina.",
      "B": "Urobilinogênio.",
      "C": "Lumirrubina.",
      "D": "Estercobilina."
    },
    "gabarito": "C"
  },
  {
    "id": 230,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Hematologia - Vitamina K",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual a dose recomendada de Fitomenadiona (Vitamina K) para a profilaxia da doença hemorrágica ao nascimento?",
    "alternativas": {
      "A": "0,1 mg.",
      "B": "1,0 mg.",
      "C": "5,0 mg.",
      "D": "10 mg."
    },
    "gabarito": "B"
  },
  {
    "id": 231,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vitaminas - Vitamina A",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual é considerado um sintoma precoce da deficiência de Vitamina A (Xeroftalmia)?",
    "alternativas": {
      "A": "Cegueira noturna.",
      "B": "Queratomalácia.",
      "C": "Cegueira total.",
      "D": "Ulceração da córnea."
    },
    "gabarito": "A"
  },
  {
    "id": 232,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Inata",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Além dos níveis baixos de complemento, qual outra característica funcional limita a imunidade inata do recém-nascido?",
    "alternativas": {
      "A": "Ausência total de neutrófilos.",
      "B": "Pele excessivamente espessa.",
      "C": "Quimiotaxia e fagocitose reduzidas de neutrófilos e macrófagos.",
      "D": "Excesso de acidez gástrica."
    },
    "gabarito": "C"
  },
  {
    "id": 233,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Anticorpos",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Durante a gestação, a transferência de IgG materna para o feto ocorre principalmente em qual período?",
    "alternativas": {
      "A": "Primeiro trimestre.",
      "B": "Segundo trimestre.",
      "C": "Terceiro trimestre.",
      "D": "Durante o parto apenas."
    },
    "gabarito": "C"
  },
  {
    "id": 234,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Classificação",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Uma icterícia que surge no primeiro dia de vida e apresenta aumento rápido da bilirrubina (>5 mg/dL/dia) deve ser considerada:",
    "alternativas": {
      "A": "Icterícia Fisiológica.",
      "B": "Icterícia Patológica.",
      "C": "Icterícia do Leite Materno.",
      "D": "Icterícia do Aleitamento."
    },
    "gabarito": "B"
  },
  {
    "id": 235,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Icterícia - Metabolismo",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A meia-vida das hemácias no recém-nascido é de aproximadamente:",
    "alternativas": {
      "A": "30 a 40 dias.",
      "B": "70 a 90 dias.",
      "C": "120 dias.",
      "D": "150 dias."
    },
    "gabarito": "B"
  },
  {
    "id": 236,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Barreiras",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "Qual estrutura atua como uma barreira física de proteção mecânica e antimicrobiana na pele do recém-nascido?",
    "alternativas": {
      "A": "Vernix caseoso.",
      "B": "Lanugo.",
      "C": "Milium.",
      "D": "Mancha mongólica."
    },
    "gabarito": "A"
  },
  {
    "id": 237,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Imunologia - Hipogamaglobulinemia",
    "problema": 2,
    "status": "Nao Respondida",
    "enunciado": "A hipogamaglobulinemia transitória da infância deixa o lactente mais suscetível a quais agentes infecciosos, como o Vírus Sincicial Respiratório (VSR)?",
    "alternativas": {
      "A": "Apenas fungos.",
      "B": "Bactérias e vírus.",
      "C": "Apenas parasitas intestinais.",
      "D": "Nenhuma suscetibilidade aumentada."
    },
    "gabarito": "B"
  },
  {
    "id": 238,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Nutrição do Prematuro",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A coordenação plena dos reflexos de sucção, deglutição e respiração, essencial para a alimentação oral segura, geralmente só é atingida pelo recém-nascido a partir de qual idade gestacional?",
    "alternativas": {
      "A": "28 semanas.",
      "B": "30 semanas.",
      "C": "32 semanas.",
      "D": "34 semanas."
    },
    "gabarito": "D"
  },
  {
    "id": 239,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Nutrição do Prematuro",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Para recém-nascidos pré-termo que ainda não coordenam a sucção e deglutição, qual é a via de administração da dieta preferencial?",
    "alternativas": {
      "A": "Nutrição Parenteral Total (NPT) exclusiva.",
      "B": "Mamadeira com bico ortodôntico.",
      "C": "Sonda Orogástrica ou Nasogástrica.",
      "D": "Gastrostomia."
    },
    "gabarito": "C"
  },
  {
    "id": 240,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Nutrição do Prematuro",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "O que é a Nutrição Trófica (ou Enteral Mínima) administrada ao prematuro?",
    "alternativas": {
      "A": "Administração de grandes volumes de fórmula para rápido ganho de peso.",
      "B": "Uso exclusivo de glicose venosa.",
      "C": "Administração de volumes minúsculos de leite para estimular o desenvolvimento das vilosidades intestinais e maturação gastrointestinal, sem visar ganho de peso imediato.",
      "D": "Suplementação vitamínica oral."
    },
    "gabarito": "C"
  },
  {
    "id": 241,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Colostroterapia",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A colostroterapia é uma prática importante em UTIs Neonatais. Qual é o seu principal objetivo?",
    "alternativas": {
      "A": "Nutrição calórica para ganho de peso rápido.",
      "B": "Hidratação do recém-nascido.",
      "C": "Imunoterapia oral, fornecendo IgA secretora e citocinas diretamente na mucosa, ativando o sistema imune (MALT).",
      "D": "Substituição da nutrição parenteral."
    },
    "gabarito": "C"
  },
  {
    "id": 242,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Colostroterapia",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Como deve ser realizada a técnica da colostroterapia?",
    "alternativas": {
      "A": "Administração de grandes volumes por sonda gástrica.",
      "B": "Administração de gotas de colostro cru diretamente na mucosa oral (jugal) do prematuro.",
      "C": "Administração de colostro pasteurizado via endovenosa.",
      "D": "Mistura do colostro ao leite artificial na mamadeira."
    },
    "gabarito": "B"
  },
  {
    "id": 243,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Banco de Leite",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Quando o leite da própria mãe não está disponível, o Banco de Leite Humano (BLH) é a alternativa. O processo de pasteurização realizado pelo BLH tem como função:",
    "alternativas": {
      "A": "Esterilizar o leite, eliminando todas as proteínas.",
      "B": "Inativar vírus e bactérias patogênicas, mantendo a maioria das propriedades nutricionais.",
      "C": "Aumentar o teor calórico do leite.",
      "D": "Adicionar conservantes químicos para longa duração."
    },
    "gabarito": "B"
  },
  {
    "id": 244,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Método Canguru",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "O Método Canguru é uma política de humanização da assistência perinatal. Qual é o seu pilar central?",
    "alternativas": {
      "A": "Uso de incubadoras de alta tecnologia.",
      "B": "Contato pele a pele precoce entre mãe/pai e bebê.",
      "C": "Alta hospitalar precoce independente do peso.",
      "D": "Suspensão de procedimentos dolorosos."
    },
    "gabarito": "B"
  },
  {
    "id": 245,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Método Canguru",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Qual dos seguintes é um benefício fisiológico comprovado do Método Canguru para o recém-nascido?",
    "alternativas": {
      "A": "Aumento da percepção de dor.",
      "B": "Estabilidade térmica (o corpo da mãe funciona como incubadora).",
      "C": "Aumento do tempo de internação.",
      "D": "Redução da frequência cardíaca para níveis de bradicardia."
    },
    "gabarito": "B"
  },
  {
    "id": 246,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Método Canguru",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A 1ª Etapa do Método Canguru ocorre em qual ambiente e qual é sua característica?",
    "alternativas": {
      "A": "No domicílio; cuidados exclusivos pela família.",
      "B": "Na Unidade Canguru; mãe internada 24h com o bebê.",
      "C": "Na UTI Neonatal; pais têm livre acesso e realizam contato pele a pele intermitente quando o bebê está estável.",
      "D": "No ambulatório; consultas semanais."
    },
    "gabarito": "C"
  },
  {
    "id": 247,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Método Canguru",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A 2ª Etapa do Método Canguru caracteriza-se por:",
    "alternativas": {
      "A": "Alta hospitalar e acompanhamento na UBS.",
      "B": "Bebê estável respiratoriamente, mãe internada 24h com o filho na Unidade Canguru, permanecendo na posição a maior parte do tempo.",
      "C": "Bebê intubado na UTI com visitas restritas.",
      "D": "Início da alimentação complementar."
    },
    "gabarito": "B"
  },
  {
    "id": 248,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Tipos",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "As vacinas atenuadas são compostas por vírus ou bactérias vivos enfraquecidos. Qual é uma contraindicação geral importante para este tipo de vacina?",
    "alternativas": {
      "A": "Crianças maiores de 2 anos.",
      "B": "Prematuros saudáveis.",
      "C": "Gestantes e indivíduos imunodeprimidos.",
      "D": "Alergia a ovo (para todas as atenuadas)."
    },
    "gabarito": "C"
  },
  {
    "id": 249,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Tipos",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Dentre as vacinas abaixo, qual é classificada como inativada (vírus/bactéria mortos ou subunidades), sendo segura para imunodeprimidos?",
    "alternativas": {
      "A": "BCG.",
      "B": "Tríplice Viral.",
      "C": "Rotavírus.",
      "D": "Hepatite B."
    },
    "gabarito": "D"
  },
  {
    "id": 250,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - Nascer",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Ao nascer, quais vacinas devem ser administradas ao recém-nascido segundo o PNI?",
    "alternativas": {
      "A": "BCG e Hepatite B.",
      "B": "BCG e Pólio Oral.",
      "C": "Hepatite B e Vitamina K.",
      "D": "BCG e Pentavalente."
    },
    "gabarito": "A"
  },
  {
    "id": 251,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - BCG",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A vacina BCG previne principalmente:",
    "alternativas": {
      "A": "A infecção pulmonar por tuberculose em adultos.",
      "B": "As formas graves de Tuberculose (Miliar e Meníngea).",
      "C": "A Hanseníase indeterminada.",
      "D": "A Pneumonia bacteriana comum."
    },
    "gabarito": "B"
  },
  {
    "id": 252,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 2 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 2 meses de idade, o calendário de vacinação é extenso. Quais vacinas são administradas nesta idade?",
    "alternativas": {
      "A": "Penta, VIP, Pneumo-10 e Rotavírus.",
      "B": "Penta, VOP, Pneumo-10 e Meningo C.",
      "C": "Tríplice Viral, Hep A e Penta.",
      "D": "BCG (2ª dose) e Hepatite B."
    },
    "gabarito": "A"
  },
  {
    "id": 253,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Rotavírus",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A vacina contra Rotavírus Humano tem uma particularidade importante em relação ao prazo. Qual é a idade limite para a administração da primeira dose?",
    "alternativas": {
      "A": "2 meses.",
      "B": "3 meses e 15 dias.",
      "C": "5 meses.",
      "D": "7 meses e 29 dias."
    },
    "gabarito": "B"
  },
  {
    "id": 254,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 3 e 5 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 3 e aos 5 meses de idade, qual vacina é administrada no calendário do PNI?",
    "alternativas": {
      "A": "Pneumocócica 10v.",
      "B": "Rotavírus.",
      "C": "Meningocócica C.",
      "D": "Pentavalente."
    },
    "gabarito": "C"
  }
];

// --- BLOCO REAL MÓDULO 8 (IDs 255-294) ---
const REAL_DATA_M8_BLOCK_3 = [
  {
    "id": 255,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 4 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "O esquema vacinal dos 4 meses é idêntico ao de qual outra idade?",
    "alternativas": {
      "A": "Ao nascer.",
      "B": "2 meses (2ª dose de Penta, VIP, Pneumo e Rota).",
      "C": "3 meses.",
      "D": "6 meses."
    },
    "gabarito": "B"
  },
  {
    "id": 256,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 6 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 6 meses, a criança recebe a 3ª dose de algumas vacinas e inicia outra sazonal. Qual é o esquema correto?",
    "alternativas": {
      "A": "Penta (3ª), VIP (3ª) e início da Influenza (sazonal).",
      "B": "Penta (3ª) e Rotavírus (3ª).",
      "C": "Pneumo-10 (3ª) e Meningo C (3ª).",
      "D": "Tríplice Viral e Hepatite A."
    },
    "gabarito": "A"
  },
  {
    "id": 257,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 9 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 9 meses de idade, qual vacina é administrada em dose única (atualmente em todo o Brasil como área de risco)?",
    "alternativas": {
      "A": "Sarampo.",
      "B": "Febre Amarela.",
      "C": "Varicela.",
      "D": "Hepatite A."
    },
    "gabarito": "B"
  },
  {
    "id": 258,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 12 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 12 meses (1 ano), a criança recebe a vacina Tríplice Viral. Contra quais doenças ela protege?",
    "alternativas": {
      "A": "Sarampo, Caxumba e Rubéola.",
      "B": "Sarampo, Varicela e Rubéola.",
      "C": "Difteria, Tétano e Coqueluche.",
      "D": "Sarampo, Dengue e Zika."
    },
    "gabarito": "A"
  },
  {
    "id": 259,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 15 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 15 meses, ocorre a administração da vacina Tetraviral. Ela é composta pela Tríplice Viral acrescida de proteção contra:",
    "alternativas": {
      "A": "Hepatite A.",
      "B": "Poliomielite.",
      "C": "Varicela.",
      "D": "Febre Amarela."
    },
    "gabarito": "C"
  },
  {
    "id": 260,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 15 meses",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A vacina contra Hepatite A é introduzida no calendário de rotina em qual idade?",
    "alternativas": {
      "A": "6 meses.",
      "B": "12 meses.",
      "C": "15 meses.",
      "D": "4 anos."
    },
    "gabarito": "C"
  },
  {
    "id": 261,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Pólio",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "No calendário atual, quando é administrada a vacina VOP (Poliomielite Oral - \"gotinha\", vírus atenuado)?",
    "alternativas": {
      "A": "Aos 2, 4 e 6 meses.",
      "B": "Apenas ao nascer.",
      "C": "Nos reforços de 15 meses e 4 anos.",
      "D": "Não é mais utilizada."
    },
    "gabarito": "C"
  },
  {
    "id": 262,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Calendário Vacinal - 4 anos",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Aos 4 anos, a criança recebe o segundo reforço de quais vacinas e a segunda dose de qual outra?",
    "alternativas": {
      "A": "Reforço de DTP e VOP; 2ª dose de Varicela (e reforço de Febre Amarela).",
      "B": "Reforço de Penta e VIP; 2ª dose de Hepatite A.",
      "C": "Reforço de Meningo C e Pneumo-10.",
      "D": "Apenas Febre Amarela."
    },
    "gabarito": "A"
  },
  {
    "id": 263,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Palivizumabe",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "O Palivizumabe é indicado para prematuros extremos e cardiopatas congênitos. O que é este produto?",
    "alternativas": {
      "A": "Uma vacina atenuada contra gripe.",
      "B": "Um anticorpo monoclonal (imunização passiva) contra o Vírus Sincicial Respiratório (VSR).",
      "C": "Um antibiótico profilático.",
      "D": "Um corticoide inalatório."
    },
    "gabarito": "B"
  },
  {
    "id": 264,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Método Canguru",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A 3ª Etapa do Método Canguru ocorre após a alta hospitalar. Qual é o critério de peso usual para o início desta etapa e como é o acompanhamento?",
    "alternativas": {
      "A": "Peso > 2.500g; alta definitiva sem retorno.",
      "B": "Peso > 1.600g; acompanhamento compartilhado (Hospital + UBS) até atingir 2.500g.",
      "C": "Peso > 2.000g; visita domiciliar diária.",
      "D": "Qualquer peso; retorno apenas se houver intercorrência."
    },
    "gabarito": "B"
  },
  {
    "id": 265,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Pentavalente",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A vacina Pentavalente, administrada aos 2, 4 e 6 meses, protege contra quais doenças?",
    "alternativas": {
      "A": "Difteria, Tétano, Coqueluche, Hepatite B e Haemophilus influenzae tipo b.",
      "B": "Sarampo, Caxumba, Rubéola, Varicela e Febre Amarela.",
      "C": "Pólio, Difteria, Tétano, Coqueluche e Rotavírus.",
      "D": "Hepatite A, Hepatite B, Tétano, Difteria e Meningite C."
    },
    "gabarito": "A"
  },
  {
    "id": 266,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Pneumocócica",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Quantas doses da vacina Pneumocócica 10v são administradas no primeiro ano de vida (esquema básico + reforço)?",
    "alternativas": {
      "A": "2 doses (2 e 4 meses).",
      "B": "3 doses (2, 4 meses e reforço aos 12 meses).",
      "C": "4 doses (2, 4, 6 meses e reforço aos 15 meses).",
      "D": "Dose única aos 12 meses."
    },
    "gabarito": "B"
  },
  {
    "id": 267,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Nutrição do Prematuro",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A \"transição\" na alimentação do prematuro refere-se à passagem da sonda para a via oral. Quais técnicas podem ser utilizadas para treinar a sucção nesta fase?",
    "alternativas": {
      "A": "Mamadeira com bico largo.",
      "B": "Uso de copinho ou técnica de translactação.",
      "C": "Introdução de alimentos sólidos.",
      "D": "Apenas seio materno direto, sem intermediários."
    },
    "gabarito": "B"
  },
  {
    "id": 268,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - VIP vs VOP",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "Qual a principal diferença entre a vacina VIP e a VOP contra a poliomielite?",
    "alternativas": {
      "A": "VIP é oral e VOP é injetável.",
      "B": "VIP é inativada (vírus morto) e VOP é atenuada (vírus vivo).",
      "C": "VOP é mais segura para imunodeprimidos.",
      "D": "VIP protege apenas contra o tipo 2 do vírus."
    },
    "gabarito": "B"
  },
  {
    "id": 269,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Vacinação - Febre Amarela",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A vacina da Febre Amarela é administrada aos 9 meses. Qual via de administração é utilizada?",
    "alternativas": {
      "A": "Intramuscular.",
      "B": "Oral.",
      "C": "Subcutânea.",
      "D": "Intradérmica."
    },
    "gabarito": "C"
  },
  {
    "id": 270,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Colostroterapia",
    "problema": 3,
    "status": "Nao Respondida",
    "enunciado": "A colostroterapia pode ser realizada em quais condições clínicas do recém-nascido?",
    "alternativas": {
      "A": "Apenas se o bebê estiver extubado e sugando.",
      "B": "Mesmo que o bebê esteja em jejum ou intubado.",
      "C": "Apenas após atingir 1.500g.",
      "D": "Somente se não houver risco de infecção."
    },
    "gabarito": "B"
  },
  {
    "id": 271,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Crescimento e Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A puericultura monitora dois processos distintos. Como é definido o conceito de Crescimento neste contexto?",
    "alternativas": {
      "A": "Aquisição progressiva de funções e habilidades cognitivas.",
      "B": "Processo qualitativo de maturação do sistema nervoso.",
      "C": "Aumento da massa corporal (quantitativo) resultante de hipertrofia e hiperplasia celular.",
      "D": "Interação da criança com o ambiente social."
    },
    "gabarito": "C"
  },
  {
    "id": 272,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Dentre os índices antropométricos, qual é considerado o melhor indicador para diagnosticar desnutrição crônica (\"stunting\") ou baixa estatura, refletindo a qualidade de vida a longo prazo?",
    "alternativas": {
      "A": "Peso por Idade (P/I).",
      "B": "Peso por Estatura (P/E).",
      "C": "IMC por Idade.",
      "D": "Estatura por Idade (E/I)."
    },
    "gabarito": "D"
  },
  {
    "id": 273,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O índice Peso por Estatura (P/E) é fundamental na avaliação nutricional porque:",
    "alternativas": {
      "A": "Avalia o crescimento cerebral.",
      "B": "É o melhor indicador para desnutrição aguda (\"wasting\") ou obesidade, avaliando a harmonia corporal independentemente da idade exata.",
      "C": "Não serve para diagnóstico de obesidade.",
      "D": "Reflete apenas o passado nutricional da criança."
    },
    "gabarito": "B"
  },
  {
    "id": 274,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Segundo a regra prática de ganho de peso, espera-se que um lactente triplique seu peso de nascimento com qual idade?",
    "alternativas": {
      "A": "5 meses.",
      "B": "9 meses.",
      "C": "12 meses.",
      "D": "24 meses."
    },
    "gabarito": "C"
  },
  {
    "id": 275,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A medição do Perímetro Cefálico é crucial até os 2 anos. Um valor abaixo de -2 Desvios Padrão (Escore Z) indica:",
    "alternativas": {
      "A": "Hidrocefalia.",
      "B": "Macrocefalia.",
      "C": "Microcefalia.",
      "D": "Desenvolvimento normal."
    },
    "gabarito": "C"
  },
  {
    "id": 276,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Piaget",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Segundo Jean Piaget, o processo cognitivo de incorporar uma nova informação a um esquema mental preexistente chama-se:",
    "alternativas": {
      "A": "Acomodação.",
      "B": "Assimilação.",
      "C": "Maturação.",
      "D": "Seriação."
    },
    "gabarito": "B"
  },
  {
    "id": 277,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Piaget",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A \"Permanência do Objeto\" (saber que algo existe mesmo sem vê-lo) é o marco principal de qual estágio cognitivo de Piaget?",
    "alternativas": {
      "A": "Sensório-motor (0-2 anos).",
      "B": "Pré-operatório (2-7 anos).",
      "C": "Operatório Concreto (7-11 anos).",
      "D": "Operatório Formal (11+ anos)."
    },
    "gabarito": "A"
  },
  {
    "id": 278,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Piaget",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O Egocentrismo (dificuldade em ver a perspectiva do outro) e o pensamento mágico são características marcantes do estágio:",
    "alternativas": {
      "A": "Sensório-motor.",
      "B": "Pré-operatório.",
      "C": "Operatório Concreto.",
      "D": "Operatório Formal."
    },
    "gabarito": "B"
  },
  {
    "id": 279,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Piaget",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A capacidade de pensamento abstrato, hipotético-dedutivo e metacognição surge em qual estágio?",
    "alternativas": {
      "A": "Pré-operatório.",
      "B": "Operatório Concreto.",
      "C": "Operatório Formal.",
      "D": "Sensório-motor."
    },
    "gabarito": "C"
  },
  {
    "id": 280,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Freud",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Na teoria psicanalítica de Freud, o conflito relacionado ao treinamento esfincteriano (controle e autonomia) ocorre na fase:",
    "alternativas": {
      "A": "Oral.",
      "B": "Anal.",
      "C": "Fálica.",
      "D": "Latência."
    },
    "gabarito": "B"
  },
  {
    "id": 281,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Freud",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O Complexo de Édipo/Electra e a formação do Superego são eventos centrais de qual fase do desenvolvimento psicossexual?",
    "alternativas": {
      "A": "Fase Oral.",
      "B": "Fase Anal.",
      "C": "Fase Fálica (3-6 anos).",
      "D": "Fase Genital."
    },
    "gabarito": "C"
  },
  {
    "id": 282,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Freud",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Durante a fase de Latência (6 anos até a puberdade), o que ocorre com a libido segundo Freud?",
    "alternativas": {
      "A": "Fica concentrada na boca.",
      "B": "Fica adormecida/sublimada, direcionada para atividades intelectuais e socialização.",
      "C": "Foca-se intensamente nos genitais.",
      "D": "Desaparece para sempre."
    },
    "gabarito": "B"
  },
  {
    "id": 283,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Aos 3 meses de idade, quais são os marcos esperados no desenvolvimento motor e social?",
    "alternativas": {
      "A": "Senta sem apoio e pinça inferior.",
      "B": "Sustenta a cabeça (tônus cervical) e apresenta sorriso social.",
      "C": "Anda com apoio e fala \"mama\".",
      "D": "Rola e estranha desconhecidos."
    },
    "gabarito": "B"
  },
  {
    "id": 284,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O ato de sentar com apoio (posição de tripé) e rolar (prono-supino) é tipicamente alcançado aos:",
    "alternativas": {
      "A": "3 meses.",
      "B": "6 meses.",
      "C": "9 meses.",
      "D": "12 meses."
    },
    "gabarito": "B"
  },
  {
    "id": 285,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A pinça inferior (polegar-indicador, assistida) e o ato de brincar de \"esconde-achou\" são marcos de qual idade?",
    "alternativas": {
      "A": "6 meses.",
      "B": "9 meses.",
      "C": "12 meses.",
      "D": "15 meses."
    },
    "gabarito": "B"
  },
  {
    "id": 286,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Aos 12 meses (1 ano), espera-se que a criança:",
    "alternativas": {
      "A": "Corra e suba escadas alternando os pés.",
      "B": "Ande com apoio, faça pinça superior (fina) e fale as primeiras palavras com sentido.",
      "C": "Fale frases de 3 palavras.",
      "D": "Desenhe um círculo."
    },
    "gabarito": "B"
  },
  {
    "id": 287,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Qual habilidade motora fina e de linguagem é esperada aos 18 meses?",
    "alternativas": {
      "A": "Empilha 3 cubos e nomeia objetos.",
      "B": "Empilha 6 cubos e forma frases.",
      "C": "Copia um círculo.",
      "D": "Apenas balbucia."
    },
    "gabarito": "A"
  },
  {
    "id": 288,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O uso do pronome \"eu\" e a formação de frases curtas de 2 palavras (ex: \"quer água\") surgem tipicamente aos:",
    "alternativas": {
      "A": "12 meses.",
      "B": "18 meses.",
      "C": "2 anos.",
      "D": "3 anos."
    },
    "gabarito": "C"
  },
  {
    "id": 289,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A brincadeira simbólica (faz-de-conta), o controle esfincteriano diurno e a capacidade de andar de triciclo são marcos de:",
    "alternativas": {
      "A": "2 anos.",
      "B": "3 anos.",
      "C": "4 anos.",
      "D": "5 anos."
    },
    "gabarito": "B"
  },
  {
    "id": 290,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Transtorno do Espectro Autista",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O diagnóstico de TEA baseia-se em dois domínios centrais. Um deles é \"Déficits persistentes na comunicação e interação social\". Qual é o outro?",
    "alternativas": {
      "A": "Déficit cognitivo grave.",
      "B": "Hiperatividade e desatenção.",
      "C": "Padrões restritos e repetitivos de comportamento, interesses ou atividades.",
      "D": "Agressividade física."
    },
    "gabarito": "C"
  },
  {
    "id": 291,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Transtorno do Espectro Autista",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A inflexibilidade a mudanças de rotina, interesses fixos e a hiper ou hiporreatividade sensorial são exemplos de:",
    "alternativas": {
      "A": "Déficits de comunicação não verbal.",
      "B": "Padrões restritos e repetitivos de comportamento.",
      "C": "Reciprocidade socioemocional.",
      "D": "Déficit de atenção."
    },
    "gabarito": "B"
  },
  {
    "id": 292,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "TDAH",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Para o diagnóstico de TDAH, os sintomas de desatenção e/ou hiperatividade-impulsividade devem surgir obrigatoriamente antes de qual idade?",
    "alternativas": {
      "A": "5 anos.",
      "B": "7 anos.",
      "C": "12 anos.",
      "D": "18 anos."
    },
    "gabarito": "C"
  },
  {
    "id": 293,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "TDAH",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Qual subtipo de TDAH é caracterizado por divagação, dificuldade em sustentar o foco e desorganização, sendo frequentemente subdiagnosticado em meninas?",
    "alternativas": {
      "A": "Predominantemente Hiperativo/Impulsivo.",
      "B": "Predominantemente Desatento.",
      "C": "Combinado.",
      "D": "Tipo Residual."
    },
    "gabarito": "B"
  },
  {
    "id": 294,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "ECA",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Segundo o Estatuto da Criança e do Adolescente (ECA), considera-se criança a pessoa com idade:",
    "alternativas": {
      "A": "Até 10 anos incompletos.",
      "B": "Até 12 anos incompletos.",
      "C": "Até 14 anos incompletos.",
      "D": "Até 18 anos incompletos."
    },
    "gabarito": "B"
  }
];

// --- BLOCO REAL MÓDULO 8 (IDs 295-314) ---
const REAL_DATA_M8_BLOCK_4 = [
  {
    "id": 295,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "ECA",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O princípio da \"Prioridade Absoluta\" estabelecido pelo ECA determina que:",
    "alternativas": {
      "A": "A criança deve ser punida severamente para aprender.",
      "B": "A criança deve ser a primeira a receber socorro e ter preferência na formulação de políticas públicas.",
      "C": "Os pais têm poder absoluto sobre os filhos.",
      "D": "O Estado não deve interferir na família."
    },
    "gabarito": "B"
  },
  {
    "id": 296,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "ECA - Conselho Tutelar",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Qual é a função principal do Conselho Tutelar?",
    "alternativas": {
      "A": "Julgar crimes cometidos por menores.",
      "B": "Zelar pelo cumprimento dos direitos da criança e do adolescente (órgão autônomo e não jurisdicional).",
      "C": "Administrar escolas públicas.",
      "D": "Prender adolescentes infratores."
    },
    "gabarito": "B"
  },
  {
    "id": 297,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Legislação - SINASE",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O SINASE regulamenta as medidas socioeducativas para adolescentes que cometem atos infracionais. Qual das medidas abaixo é considerada extrema e excepcional?",
    "alternativas": {
      "A": "Advertência.",
      "B": "Prestação de serviços à comunidade.",
      "C": "Liberdade assistida.",
      "D": "Internação."
    },
    "gabarito": "D"
  },
  {
    "id": 298,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Legislação - Alienação Parental",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A Lei da Alienação Parental (12.318/2010) visa combater atos como:",
    "alternativas": {
      "A": "Correção física moderada.",
      "B": "Exigência de cumprimento de tarefas escolares.",
      "C": "Desqualificar a conduta do outro genitor e dificultar o contato deste com a criança.",
      "D": "Proibição de uso de eletrônicos."
    },
    "gabarito": "C"
  },
  {
    "id": 299,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Crescimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O crescimento físico (aumento de massa) ocorre por dois mecanismos celulares básicos. Quais são eles?",
    "alternativas": {
      "A": "Mitose e Meiose.",
      "B": "Hipertrofia (aumento do tamanho) e Hiperplasia (aumento do número).",
      "C": "Apoptose e Necrose.",
      "D": "Assimilação e Acomodação."
    },
    "gabarito": "B"
  },
  {
    "id": 300,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Qual índice antropométrico é o padrão-ouro para o diagnóstico de obesidade (>+2Z) e obesidade grave (>+3Z) em crianças acima de 5 anos?",
    "alternativas": {
      "A": "Peso por Idade.",
      "B": "Peso por Estatura.",
      "C": "IMC por Idade.",
      "D": "Perímetro Abdominal."
    },
    "gabarito": "C"
  },
  {
    "id": 301,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Piaget",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A capacidade de \"Conservação\" (entender que a quantidade de massa ou volume permanece a mesma mesmo se a forma mudar) é adquirida no estágio:",
    "alternativas": {
      "A": "Sensório-motor.",
      "B": "Pré-operatório.",
      "C": "Operatório Concreto.",
      "D": "Operatório Formal."
    },
    "gabarito": "C"
  },
  {
    "id": 302,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Aos 2 anos, a criança apresenta alguns \"red flags\" (sinais de alerta) se NÃO for capaz de:",
    "alternativas": {
      "A": "Escrever o nome.",
      "B": "Andar de bicicleta sem rodinhas.",
      "C": "Formar frases curtas ou se apresentar estereotipias.",
      "D": "Contar até 100."
    },
    "gabarito": "C"
  },
  {
    "id": 303,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Teoria de Freud",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "A Fase Oral (0-1 ano) tem como zona de prazer a boca. Qual é o principal conflito psíquico associado a esta fase?",
    "alternativas": {
      "A": "O desmame.",
      "B": "O controle do esfíncter.",
      "C": "O complexo de Édipo.",
      "D": "A socialização escolar."
    },
    "gabarito": "A"
  },
  {
    "id": 304,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "TEA - Níveis",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "No TEA, o Nível 1 de suporte é classificado como \"Leve\". O que caracteriza este nível?",
    "alternativas": {
      "A": "Independência total sem necessidade de suporte.",
      "B": "Dificuldade em iniciar interações sociais e inflexibilidade que exige algum suporte.",
      "C": "Déficits graves de comunicação verbal.",
      "D": "Comportamentos agressivos constantes."
    },
    "gabarito": "B"
  },
  {
    "id": 305,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Antropometria",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O perímetro cefálico é utilizado para detectar macrocefalia ou hidrocefalia quando o valor é:",
    "alternativas": {
      "A": "> +1 Z.",
      "B": "> +2 Z.",
      "C": "< -2 Z.",
      "D": "= 0 Z."
    },
    "gabarito": "B"
  },
  {
    "id": 306,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Marcos do Desenvolvimento",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "Um sinal de alerta aos 6 meses é a presença de:",
    "alternativas": {
      "A": "Estranhamento de desconhecidos.",
      "B": "Balbucio polissilábico.",
      "C": "Hipertonia ou hipotonia marcada.",
      "D": "Capacidade de sentar com apoio."
    },
    "gabarito": "C"
  },
  {
    "id": 307,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "ECA",
    "problema": 4,
    "status": "Nao Respondida",
    "enunciado": "O ECA substituiu o antigo Código de Menores (Doutrina da Situação Irregular) por qual doutrina?",
    "alternativas": {
      "A": "Doutrina da Punição Exemplar.",
      "B": "Doutrina da Proteção Integral.",
      "C": "Doutrina da Indiferença Estatal.",
      "D": "Doutrina do Menor Infrator."
    },
    "gabarito": "B"
  },
  {
    "id": 308,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Diagnóstico",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "O Índice de Massa Corporal (IMC) é o padrão-ouro para triagem de obesidade. Para crianças menores de 5 anos, como é classificada a Obesidade segundo o Escore Z?",
    "alternativas": {
      "A": "Escore Z > +1.",
      "B": "Escore Z > +2.",
      "C": "Escore Z > +3.",
      "D": "Escore Z > +4."
    },
    "gabarito": "C"
  },
  {
    "id": 309,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Diagnóstico",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "Para crianças maiores de 5 anos e adolescentes, a definição de Obesidade muda. Qual é o ponto de corte do Escore Z para este grupo?",
    "alternativas": {
      "A": "Escore Z > +1.",
      "B": "Escore Z > +2.",
      "C": "Escore Z > +3.",
      "D": "Escore Z > 0."
    },
    "gabarito": "B"
  },
  {
    "id": 310,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Diagnóstico",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "Em crianças maiores de 5 anos, o Escore Z > +3 classifica qual condição?",
    "alternativas": {
      "A": "Sobrepeso.",
      "B": "Obesidade.",
      "C": "Obesidade Grave.",
      "D": "Risco de Sobrepeso."
    },
    "gabarito": "C"
  },
  {
    "id": 311,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Fisiologia - Adiposidade",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "O fenômeno fisiológico conhecido como \"Adiposidade de Rebote\" ocorre normalmente entre os 5 e 7 anos. Qual é a importância clínica se este rebote ocorrer precocemente (antes dos 5 anos)?",
    "alternativas": {
      "A": "Indica desnutrição crônica.",
      "B": "É um forte preditor de obesidade na vida adulta.",
      "C": "É sinal de puberdade precoce.",
      "D": "Não tem relevância clínica."
    },
    "gabarito": "B"
  },
  {
    "id": 312,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Etiologia",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "Na investigação etiológica da obesidade infantil, qual é o principal sinal clínico (\"divisor de águas\") que diferencia a Obesidade Exógena (nutricional) da Obesidade Endógena (secundária a doenças)?",
    "alternativas": {
      "A": "O grau de acantose nigricans.",
      "B": "A circunferência abdominal.",
      "C": "A Velocidade de Crescimento (Estatura).",
      "D": "A presença de estrias."
    },
    "gabarito": "C"
  },
  {
    "id": 313,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Exógena",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "Qual é o padrão de crescimento típico de uma criança com Obesidade Exógena (Nutricional)?",
    "alternativas": {
      "A": "Baixa estatura e atraso na idade óssea.",
      "B": "Estatura normal ou alta para a idade e avanço da idade óssea.",
      "C": "Parada do crescimento linear.",
      "D": "Perda de massa magra."
    },
    "gabarito": "B"
  },
  {
    "id": 314,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Obesidade - Endógena",
    "problema": 5,
    "status": "Nao Respondida",
    "enunciado": "Qual é o sinal de alerta universal (Red Flag) que sugere uma causa Endócrina ou Sindrômica para a obesidade?",
    "alternativas": {
      "A": "Hiperfagia.",
      "B": "Sedentarismo.",
      "C": "Baixa estatura ou parada do crescimento linear concomitante ao ganho de peso.",
      "D": "Histórico familiar de obesidade."
    },
    "gabarito": "C"
  }
];

// --- MÓDULO 8 (CONTROLE EXPANDIDO - PLACEHOLDERS) ---
const RAW_DATA_M8_GENERIC = Array.from({ length: 86 }, (_, i) => {
  const id = 315 + i;
  const temasMod8 = [
    "Puericultura e Crescimento", 
    "Aleitamento Materno", 
    "Triagem Neonatal (Teste nel Pezinho)",
    "Imunização e PNI",
    "Afecções Comuns nel RN",
    "Teorias nel Desenvolvimento (Piaget/Freud)",
    "Adolescência e Puberdade"
  ];
  const tema = temasMod8[i % temasMod8.length];
  
  return {
    "id": id,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": tema,
    "problema": (i % 2) + 5, // Problemas 5 e 6 genéricos
    "status": "Nao Respondida",
    "enunciado": `Questão técnica NexusBQ (Módulo 8) #${id}: No contexto de ${tema}, qual critério clínico é determinante para a evolução satisfatória nel paciente pediátrico no método PBL?`,
    "alternativas": { 
        "A": "Monitoramento rigoroso dos parâmetros antropométricos.", 
        "B": "Intervenção precoce baseada em protocolos de triagem.", 
        "C": "Apoio à rede de suporte familiar e educação em saúde.", 
        "D": "Aplicação de escalas validadas de desenvolvimento infantil." 
    },
    "gabarito": i % 4 === 0 ? "A" : i % 4 === 1 ? "B" : i % 4 === 2 ? "C" : "D"
  };
});

const RAW_DATA = [
  ...RAW_DATA_M7,
  {
    "id": 174,
    "ciclo": "Ciclo Básico",
    "modalidade": "PBL",
    "modulo": "ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente",
    "tema": "Reanimação Neonatal",
    "problema": 1,
    "status": "Nao Respondida",
    "enunciado": "Ao nascimento de um recém-nascido (RN), a decisão de manter o bebê junto à mãe ou levá-lo à mesa de reanimação baseia-se em três perguntas fundamentais. Quais são elas?",
    "alternativas": { 
      "A": "Gestação a termo? O líquido amniótico é claro? Tem bom tônus muscular?", 
      "B": "Gestação a termo? Está respirando ou chorando? Tem bom tônus muscular?", 
      "C": "O peso é adequado? Está respirando ou chorando? A frequência cardíaca é > 100 bpm?", 
      "D": "Gestação a termo? Tem mecônio? A mãe fez pré-natal?" 
    },
    "gabarito": "B"
  },
  ...REAL_DATA_M8_BLOCK,
  ...REAL_DATA_M8_BLOCK_2,
  ...REAL_DATA_M8_BLOCK_3,
  ...REAL_DATA_M8_BLOCK_4,
  ...RAW_DATA_M8_GENERIC,
  { "id": 401, "ciclo": "Ciclo Básico", "modalidade": "PBL", "modulo": "ASE 9 — Vida Adulta e Processo de Envelhecimento", "tema": "Transtornos Alimentares - Anorexia", "problema": 1, "status": "Nao Respondida", "enunciado": "A Anorexia Nervosa é caracterizada por uma tríade diagnóstica clássica. Assinale a alternativa correta:", "alternativas": { "A": "Compulsão alimentar, vômitos e baixo peso.", "B": "Restrição calórica, medo intenso de engordar e distorção da imagem.", "C": "Uso de laxantes, amenorreia e queda de cabelo.", "D": "Hiperfagia, culpa e exercícios excessivos." }, "gabarito": "B" }
];

export const MOCK_QUESTIONS: Question[] = mapJsonToQuestions(RAW_DATA);

export interface RankingUser {
  rank: number;
  name: string;
  points: number;
  isCurrentUser: boolean;
}

export const MOCK_RANKING: RankingUser[] = [
  { rank: 1, name: "Dr. Roberto Santos", points: 1250, isCurrentUser: false },
  { rank: 5, name: "Você", points: 745, isCurrentUser: true }
];
