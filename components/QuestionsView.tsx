
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MOCK_QUESTIONS } from '../constants';
import QuestionCard from './QuestionCard';
import { UserStats } from '../types';

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

interface QuestionsViewProps {
  userStats?: UserStats;
  onNavigateToPremium?: () => void;
}

const QuestionsView: React.FC<QuestionsViewProps> = ({ userStats, onNavigateToPremium }) => {
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  
  // Estado para rastrear respostas na sessão atual
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, AnswerStatus>>({});

  // Estados dos Filtros
  const [ciclo, setCiclo] = useState<'Ciclo Básico' | 'Ciclo Clínico' | null>(null);
  const [moduloTitle, setModuloTitle] = useState('');
  const [modalidade, setModalidade] = useState('Todos');
  const [problema, setProblema] = useState('Todos');
  const [tema, setTema] = useState('');
  const [quantidade, setQuantidade] = useState<string>('10');

  // Lógica de Limite Diário
  const DAILY_LIMIT = 15;
  const isOverLimit = !userStats?.isPremium && (userStats?.questionsToday || 0) >= DAILY_LIMIT;

  const modulesBasico = [
    { id: 1, title: 'ASE 1 — Introdução ao Estudo da Medicina', color: 'border-blue-500' },
    { id: 2, title: 'ASE 2 — Proliferação, Alteração do Crescimento e Diferenciação Celular', color: 'border-blue-400' },
    { id: 3, title: 'ASE 3 — Funções Biológicas 1', color: 'border-blue-300' },
    { id: 4, title: 'ASE 4 — Funções Biológicas 2', color: 'border-cyan-500' },
    { id: 5, title: 'ASE 5 — Metabolismo e Nutrição', color: 'border-emerald-500' },
    { id: 6, title: 'ASE 6 — Mecanismo de Agressão e Defesa', color: 'border-orange-500' },
    { id: 7, title: 'ASE 7 — Concepção, Formação do Ser Humano e Gestação', color: 'border-rose-500' },
    { id: 8, title: 'ASE 8 — Nascimento, Crescimento e Desenvolvimento da Criança e do Adolescente', color: 'border-yellow-500' },
    { id: 9, title: 'ASE 9 — Vida Adulta e Processo de Envelhecimento', color: 'border-amber-600' },
    { id: 10, title: 'ASE 10 — Percepção, Consciência e Emoções', color: 'border-purple-500' },
    { id: 11, title: 'ASE 11 — Febre, Inflamação e Infecção', color: 'border-red-600' },
    { id: 12, title: 'ASE 12 — Fadiga, Perda de Peso e Anemias', color: 'border-neutral-500' },
  ];

  const modulesClinico = [
    { id: 13, title: 'ASE 13 — Disúria, Edema e Proteinúria', color: 'border-indigo-500' },
    { id: 14, title: 'ASE 14 — Perda de Sangue', color: 'border-red-700' },
    { id: 15, title: 'ASE 15 — Mente e Comportamento', color: 'border-violet-600' },
  ];

  const filteredQuestions = useMemo(() => {
    if (!moduloTitle) return [];
    
    let results = MOCK_QUESTIONS.filter(q => {
      const matchesModulo = q.modulo.includes(moduloTitle) || moduloTitle.includes(q.modulo);
      const matchesModalidade = modalidade === 'Todos' || q.modalidade === modalidade;
      const matchesProblema = problema === 'Todos' || q.problema.toString() === problema;
      const matchesTema = tema === '' || q.tema.toLowerCase().includes(tema.toLowerCase());
      
      return matchesModulo && matchesModalidade && matchesProblema && matchesTema;
    });

    if (quantidade === 'Todas') return results;
    return results.slice(0, parseInt(quantidade));
  }, [moduloTitle, modalidade, problema, tema, quantidade]);

  const handleModuleSelect = (m: {id: number, title: string}, c: 'Ciclo Básico' | 'Ciclo Clínico') => {
    setCiclo(c);
    setSelectedModuleId(m.id);
    setModuloTitle(m.title);
    setIsGenerated(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerate = () => {
    if (isOverLimit) return;
    setSessionAnswers({});
    setIsGenerated(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerChange = (id: string, status: 'correct' | 'incorrect') => {
    setSessionAnswers(prev => ({ ...prev, [id]: status }));
  };

  const scrollToQuestion = (id: string) => {
    const element = document.getElementById(`q-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadPDF = async () => {
    if (!pdfRef.current || filteredQuestions.length === 0) return;
    setExporting(true);
    try {
      const { jsPDF } = (window as any).jspdf;
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', putOnlyUsedFonts: true });
      await pdf.html(pdfRef.current, {
        callback: (doc: any) => {
          doc.save(`NexusBQ_Questoes_${moduloTitle.split(' — ')[0]}.pdf`);
          setExporting(false);
        },
        x: 10, y: 10, width: 190, windowWidth: 794, autoPaging: 'text',
      });
    } catch (err) {
      alert("Erro ao gerar PDF.");
      setExporting(false);
    }
  };

  const resetModule = () => {
    setSelectedModuleId(null);
    setModuloTitle('');
    setIsGenerated(false);
    setSessionAnswers({});
  };

  if (isGenerated) {
    return (
      <div className="max-w-[1600px] mx-auto animate-in fade-in duration-500">
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">{ciclo}</span>
              <span className="text-neutral-700">/</span>
              <span className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.3em] truncate max-w-[400px]">{moduloTitle}</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight">Prática de Questões</h2>
          </div>
          <div className="flex gap-3">
            <button onClick={handleDownloadPDF} disabled={exporting} className="text-xs font-black text-white flex items-center gap-2 transition-all bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-xl shadow-xl disabled:opacity-50 uppercase tracking-widest">
              {exporting ? 'Otimizando...' : 'Exportar PDF'}
            </button>
            <button onClick={() => setIsGenerated(false)} className="text-xs font-bold text-neutral-400 hover:text-white flex items-center gap-2 transition-colors bg-neutral-900 px-6 py-3 rounded-xl border border-neutral-800 uppercase tracking-widest">
              Configurar Sessão
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-9 space-y-6">
            {filteredQuestions.length > 0 ? (
              <>
                {filteredQuestions.map(q => (
                  <QuestionCard key={q.id} question={q} onAnswer={(status) => handleAnswerChange(q.id, status)} />
                ))}
                <div className="py-20 text-center">
                  <button onClick={resetModule} className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl text-md font-black transition-all uppercase tracking-widest">
                    Finalizar e Voltar
                  </button>
                </div>
              </>
            ) : (
              <div className="py-40 text-center border border-dashed border-neutral-800 rounded-[3rem]">
                <h3 className="text-white text-2xl font-bold mb-4">Sem questões para os filtros aplicados</h3>
                <button onClick={() => setIsGenerated(false)} className="text-blue-500 font-black uppercase tracking-widest">Ajustar Filtros</button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-4">
              <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xs font-black text-neutral-500 uppercase tracking-[0.2em] mb-4 text-center">Progresso</h3>
                <div className="flex items-center justify-between mb-6">
                  <div className="text-center">
                    <p className="text-[10px] text-emerald-500 font-bold uppercase">Acertos</p>
                    <p className="text-2xl font-black text-emerald-500">{Object.values(sessionAnswers).filter(s => s === 'correct').length}</p>
                  </div>
                  <div className="h-10 w-px bg-neutral-800"></div>
                  <div className="text-center">
                    <p className="text-[10px] text-red-500 font-bold uppercase">Erros</p>
                    <p className="text-2xl font-black text-red-500">{Object.values(sessionAnswers).filter(s => s === 'incorrect').length}</p>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {filteredQuestions.map((q, idx) => {
                    const status = sessionAnswers[q.id] || 'unanswered';
                    let bgColor = 'bg-neutral-800 text-neutral-500 border-transparent';
                    if (status === 'correct') bgColor = 'bg-emerald-600 text-white border-emerald-400';
                    else if (status === 'incorrect') bgColor = 'bg-red-600 text-white border-red-400';
                    return (
                      <button key={q.id} onClick={() => scrollToQuestion(q.id)} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-black border transition-all ${bgColor}`}>
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
              {userStats?.isPremium ? (
                 <div className="bg-blue-600/10 border border-blue-600/30 p-4 rounded-xl text-center">
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Acesso Ilimitado Ativo</p>
                 </div>
              ) : (
                <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-xl text-center">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold mb-1">Limite Diário</p>
                  <div className="text-xs font-bold text-white mb-2">{userStats?.questionsToday || 0} / {DAILY_LIMIT} questões</div>
                  <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full transition-all" style={{ width: `${Math.min(((userStats?.questionsToday || 0) / DAILY_LIMIT) * 100, 100)}%` }}></div>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  if (selectedModuleId) {
    return (
      <div className="max-w-[1000px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button onClick={resetModule} className="mb-8 flex items-center gap-2 text-neutral-500 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          <span className="text-sm font-medium uppercase tracking-widest">Voltar para Grade</span>
        </button>

        <div className="bg-neutral-900/30 border border-neutral-800 p-12 md:p-16 rounded-[3rem] shadow-2xl relative">
          {/* AVISO DE LIMITE ATINGIDO */}
          {isOverLimit && (
            <div className="absolute inset-0 z-20 bg-neutral-950/90 backdrop-blur-md rounded-[3rem] flex items-center justify-center p-8 text-center animate-in fade-in duration-300">
              <div className="max-w-md">
                <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Limite Diário Atingido</h3>
                <p className="text-neutral-400 mb-8 leading-relaxed">
                  Você atingiu o limite de <span className="text-white font-bold">{DAILY_LIMIT} questões diárias</span> do plano básico. 
                  Seu acesso será liberado novamente amanhã.
                </p>
                <div className="space-y-4">
                  <button 
                    onClick={onNavigateToPremium}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl transition-all shadow-xl shadow-blue-600/20 uppercase tracking-widest"
                  >
                    Conhecer Plano Premium
                  </button>
                  <button onClick={resetModule} className="w-full text-neutral-500 hover:text-white text-xs font-bold uppercase tracking-widest py-2">
                    Voltar para o Módulo
                  </button>
                </div>
              </div>
            </div>
          )}

          <header className="mb-12 text-center">
            <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] block mb-2">{ciclo}</span>
            <h2 className="text-3xl font-black text-white tracking-tighter">{moduloTitle}</h2>
          </header>

          <div className="space-y-10">
            <section>
              <label className="block text-[10px] font-black text-neutral-500 uppercase tracking-[0.4em] mb-4">Quantidade de Questões</label>
              <div className="grid grid-cols-5 gap-3">
                {['5', '10', '20', '30', 'Todas'].map((q) => (
                  <button key={q} onClick={() => setQuantidade(q)} className={`py-4 rounded-xl border text-xs font-black transition-all uppercase tracking-widest ${quantidade === q ? 'bg-blue-600 border-blue-600 text-white shadow-xl' : 'bg-neutral-950 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}>
                    {q}
                  </button>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-neutral-600 uppercase tracking-widest mb-3">Modalidade</label>
                <select value={modalidade} onChange={(e) => setModalidade(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-4 px-6 text-sm text-white focus:border-blue-600 outline-none cursor-pointer">
                  <option value="Todos">Todas as modalidades</option>
                  <option value="PBL">Tutoria / PBL</option>
                  <option value="Morfofuncional">Morfofuncional / Tradicional</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-neutral-600 uppercase tracking-widest mb-3">Problema</label>
                <select value={problema} onChange={(e) => setProblema(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-4 px-6 text-sm text-white focus:border-blue-600 outline-none cursor-pointer">
                  <option value="Todos">Todos os problemas</option>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n.toString()}>Problema {n}</option>)}
                </select>
              </div>
            </section>

            <section>
              <label className="block text-[10px] font-black text-neutral-600 uppercase tracking-widest mb-3">Palavra-chave do Tema</label>
              <input type="text" placeholder="Ex: Anatomia, Fisiologia..." className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-4 px-8 text-sm text-white focus:border-blue-600 outline-none" value={tema} onChange={(e) => setTema(e.target.value)} />
            </section>

            <div className="pt-6 border-t border-neutral-800">
              <button 
                onClick={handleGenerate} 
                disabled={isOverLimit}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-6 rounded-2xl transition-all shadow-2xl shadow-blue-600/20 text-lg uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
              >
                Iniciar Prática
                <span className="bg-white/20 text-[10px] px-3 py-1 rounded-full border border-white/10 font-bold">
                  {filteredQuestions.length} questões disponíveis
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-4 pb-32 animate-in fade-in duration-500">
      <header className="mb-16">
        <h2 className="text-6xl font-black text-white mb-6 tracking-tighter italic">Questões</h2>
        <p className="text-neutral-400 text-2xl font-light max-w-4xl leading-relaxed">Selecione um módulo para praticar questões baseadas no método PBL e morfofuncional.</p>
      </header>

      <div className="space-y-16">
        <section>
          <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
             Ciclo Básico <div className="h-px w-full bg-blue-500/20"></div>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {modulesBasico.map((m) => (
              <div key={m.id} onClick={() => handleModuleSelect(m, 'Ciclo Básico')} className={`bg-neutral-900/30 border-2 ${m.color} p-8 rounded-3xl cursor-pointer hover:bg-neutral-900 hover:scale-[1.02] transition-all flex flex-col justify-between h-52 group shadow-lg`}>
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">ASE {m.id}</span>
                <h4 className="text-lg font-bold text-neutral-100 leading-tight group-hover:text-white">{m.title}</h4>
                <span className="text-[10px] font-bold uppercase text-neutral-500 group-hover:text-blue-500 transition-colors">Praticar Questões →</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-black text-indigo-500 uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
             Ciclo Clínico <div className="h-px w-full bg-indigo-500/20"></div>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {modulesClinico.map((m) => (
              <div key={m.id} onClick={() => handleModuleSelect(m, 'Ciclo Clínico')} className={`bg-neutral-900/30 border-2 ${m.color} p-8 rounded-3xl cursor-pointer hover:bg-neutral-900 hover:scale-[1.02] transition-all flex flex-col justify-between h-52 group shadow-lg`}>
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">ASE {m.id}</span>
                <h4 className="text-lg font-bold text-neutral-100 leading-tight group-hover:text-white">{m.title}</h4>
                <span className="text-[10px] font-bold uppercase text-neutral-500 group-hover:text-indigo-500 transition-colors">Praticar Questões →</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default QuestionsView;
