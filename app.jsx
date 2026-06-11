import React, { useState } from 'react';

export default function App() {
  // === ESTADOS DO APLICATIVO (O COFRE TEMPORÁRIO) ===
  const [usuario, setUsuario] = useState(null); // Porteiro (Login)
  const [isPremium, setIsPremium] = useState(false); // Etiqueta Mágica (Dinheiro)
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Cobrar cliente João (Pix R$ 297)', status: 'pendente' },
    { id: 2, texto: 'Enviar acesso do curso para Maria', status: 'pendente' },
  ]);

  // === LÓGICA DE SWIPE (O ARRASTAR DO DEDO) ===
  const [touchStartX, setTouchStartX] = useState(0);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (id, e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diferenca = touchEndX - touchStartX;

    if (diferenca > 70) {
      // Arrastou para a DIREITA (Reagendar / Sucesso)
      if (isPremium) {
        atualizarStatus(id, 'sucesso');
        alert('✨ [Premium] Cobrança reagendada e notificada automaticamente!');
      } else {
        alert('🔒 Assine o Premium para ativar o reagendamento automático.');
      }
    } else if (diferenca < -70) {
      // Arrastou para a ESQUERDA (Excluir / Falha)
      atualizarStatus(id, 'falha');
      setTimeout(() => removerTarefa(id), 800); // Exclui após a animação
    }
  };

  const atualizarStatus = (id, novoStatus) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, status: novoStatus } : t));
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  // === SIMULAÇÃO DE LOGIN ===
  const fazerLogin = () => {
    setUsuario({ nome: 'M. Krupp', email: 'krupp@maestriadigital.com' });
  };

  // === TELA DE LOGIN ===
  if (!usuario) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 font-sans">
        <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">ÁPICE</h1>
        <p className="text-slate-400 mb-10 text-center">Sua memória financeira figital.</p>
        <button 
          onClick={fazerLogin}
          className="w-full max-w-xs bg-white text-slate-900 font-bold py-4 px-6 rounded-2xl shadow-[0_6px_0_0_#cbd5e1] active:shadow-none active:translate-y-[6px] transition-all"
        >
          📱 Entrar com o Google
        </button>
        <div className="mt-12 text-slate-600 text-[10px] font-bold tracking-widest uppercase">
          2026 MAESTRIA DIGITAL - M. KRUPP
        </div>
      </div>
    );
  }

  // === TELA PRINCIPAL (GOVERNANÇA) ===
  return (
    <div className="min-h-screen bg-slate-900 p-4 font-sans text-slate-100 overflow-x-hidden">
      
      {/* CABEÇALHO */}
      <header className="flex justify-between items-center mb-8 mt-4">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight">Governança</h2>
          <p className="text-sm text-slate-400">Bem-vindo, {usuario.nome}</p>
        </div>
        
        {/* BOTÃO DE UPGRADE PREMIUM */}
        <button 
          onClick={() => setIsPremium(!isPremium)}
          className={`px-4 py-2 rounded-full font-bold text-sm transition-all shadow-[0_4px_0_0_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[4px] ${isPremium ? 'bg-amber-400 text-amber-900 shadow-amber-600' : 'bg-blue-600 text-white shadow-blue-800'}`}
        >
          {isPremium ? '👑 Premium Ativo' : '⭐ Fazer Upgrade'}
        </button>
      </header>

      {/* ÁREA DE MONETIZAÇÃO */}
      {!isPremium && (
        <div className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6 flex flex-col items-center justify-center text-center">
          <span className="text-xs text-slate-500 mb-1">Anúncio Patrocinado</span>
          <p className="text-slate-300 text-sm font-medium">Conheça o novo curso de Gestão Empresarial.</p>
          <p className="text-xs text-slate-500 mt-2">Assine o Premium para remover anúncios.</p>
        </div>
      )}

      {/* LISTA DE TAREFAS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Ações Pendentes</h3>
        
        {tarefas.length === 0 ? (
          <p className="text-center text-slate-500 py-10">Nenhuma perda financeira hoje. Você está no controle.</p>
        ) : (
          tarefas.map(tarefa => (
            <div 
              key={tarefa.id}
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) => handleTouchEnd(tarefa.id, e)}
              className={`
                relative p-5 rounded-2xl transition-all duration-300 select-none
                ${tarefa.status === 'pendente' ? 'bg-slate-800 border-2 border-slate-700 shadow-[0_6px_0_0_#334155]' : ''}
                ${tarefa.status === 'sucesso' ? 'bg-blue-600 border-2 border-blue-500 shadow-[0_6px_0_0_#1e3a8a] scale-95' : ''}
                ${tarefa.status === 'falha' ? 'bg-red-900 border-2 border-red-700 shadow-[0_6px_0_0_#7f1d1d] opacity-50 translate-x-[-20px] rotate-[-2deg]' : ''}
              `}
            >
              <div className="flex justify-between items-center">
                <span className={`font-semibold ${tarefa.status === 'pendente' ? 'text-slate-200' : 'text-white'}`}>
                  {tarefa.texto}
                </span>
              </div>
              
              {/* DICAS DE SWIPE */}
              {tarefa.status === 'pendente' && (
                <div className="flex justify-between mt-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>← Excluir</span>
                  <span>Reagendar →</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* BOTÃO FLUTUANTE DE NOVA TAREFA */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black shadow-[0_6px_0_0_#1e3a8a] active:shadow-none active:translate-y-[6px] transition-all">
        +
      </button>

      {/* FOOTER MAESTRIA DIGITAL */}
      <div className="mt-12 mb-4 text-center text-slate-600 text-[10px] font-bold tracking-widest uppercase">
        2026 MAESTRIA DIGITAL - M. KRUPP
      </div>
    </div>
  );
}
