import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import canvasConfetti from 'canvas-confetti';

const CadastroAluno: React.FC = () => {
  const [searchParams] = useSearchParams();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Estados do Formulário
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Estados de Feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const logoUrl = "https://fnfybutkvsozbvvacomo.supabase.co/storage/v1/object/public/imagens%20para%20plataforma/logocolorida.png";

  // 1. Efeito para pegar o email da URL
  useEffect(() => {
    const emailFromUrl = searchParams.get('email');
    if (emailFromUrl) {
      setEmail(emailFromUrl);
    } else {
      setError("Email não fornecido na URL. Por favor, use o link enviado para seu email.");
    }
  }, [searchParams]);

  // 2. Efeito dos Confetes (Apenas no fundo)
  useEffect(() => {
    if (canvasRef.current) {
      const myConfetti = canvasConfetti.create(canvasRef.current, {
        resize: true,
        useWorker: true
      });

      const frame = () => {
        myConfetti({
          particleCount: 3,
          angle: 270, // Caindo para baixo
          spread: 180, // Espalha horizontalmente
          origin: { x: 0.5, y: -0.1 }, // Começa acima da tela
          colors: ['#0044cc', '#2563EB', '#60A5FA', '#93C5FD', '#1E3A8A'], // Tons de Azul
          gravity: 0.6,
          scalar: 0.8,
          drift: 0,
          ticks: 400
        });
        requestAnimationFrame(frame);
      };

      const animationId = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(animationId);
        myConfetti.reset();
      };
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!password || !confirmPassword) {
      setError("Por favor, preencha a senha e a confirmação.");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }
    if (password.length < 6) {
        setError("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    setLoading(true);

    try {
      // Verifica aluno
      const { data: aluno, error: fetchError } = await supabase
        .from('alunos')
        .select('*')
        .eq('email', email)
        .eq('ativo', true)
        .single();

      if (fetchError || !aluno) {
        setError("Matrícula não encontrada ou inativa. Contate a secretaria.");
        setLoading(false);
        return;
      }
      
      // Cria usuário no Auth
      const { error: authError } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          data: { nome: aluno.nome, ra: aluno.ra } 
        }
      });

      if (authError) throw authError;

      setSuccess("Conta criada com sucesso! Redirecionando...");
      setTimeout(() => {
        window.location.href = "https://plataforma-de-estudos-final-wqst.vercel.app/";
      }, 3000);

    } catch (err: any) {
      if (err.message?.includes("already registered")) {
          setError("Este usuário já possui cadastro. Tente fazer login.");
      } else {
          setError(err.message || "Ocorreu um erro inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Ícones SVG
  const IconEye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  );
  const IconEyeSlash = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
  );

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-purple-900 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* 1. Canvas no Fundo (Z-0) */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* 2. Cartão Branco na Frente (Z-50) */}
      <div className="relative z-50 max-w-md w-full space-y-8 bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-200">
        
        {/* === Barra azul removida daqui === */}

        <div className="text-center">
          <img 
            className="mx-auto h-20 w-auto mb-6 drop-shadow-sm transition-transform hover:scale-105 duration-300" 
            src={logoUrl} 
            alt="Logo Cursinho" 
          />
          <h2 className="text-3xl font-extrabold text-slate-800">Parabéns!</h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Você está a poucos passos de mudar o seu futuro pra melhor!<br/>
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          
          {/* Email (Readonly) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              readOnly
              className="block w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 sm:text-sm cursor-not-allowed"
            />
          </div>

          {/* Senha */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Crie uma Senha</label>
            <div className="relative">
                <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                    placeholder="Mínimo 6 caracteres"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer hover:bg-transparent focus:outline-none text-gray-500"
                >
                    {showPassword ? <IconEyeSlash /> : <IconEye />}
                </button>
            </div>
          </div>

          {/* Confirmar Senha */}
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Confirme a Senha</label>
             <input
                type={showPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                placeholder="Repita a senha"
             />
          </div>

          {/* Mensagens de Erro/Sucesso */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center">
               <span className="mr-2">⚠️</span> {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center">
               <span className="mr-2">✅</span> {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !email || !!success}
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed shadow-md transition-transform active:scale-95"
          >
            {loading ? 'Processando...' : 'CRIAR CONTA'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CadastroAluno;