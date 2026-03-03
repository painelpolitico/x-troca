import { useState, useEffect, useRef } from "react";

const mockMatches = [
  { id: 1, title: "Apto 3Q - Asa Sul", city: "Brasília-DF", area: 98, value: 680000, torna: 0, score: 94, img: "🏢", verified: true, tags: ["Piscina", "Academia", "2 Vagas"] },
  { id: 2, title: "Casa 4Q - Lago Norte", city: "Brasília-DF", area: 220, value: 1200000, torna: 520000, score: 87, img: "🏠", verified: true, tags: ["Quintal", "3 Vagas", "Churrasqueira"] },
  { id: 3, title: "Apto 2Q - Sudoeste", city: "Brasília-DF", area: 72, value: 550000, torna: -130000, score: 81, img: "🏗️", verified: false, tags: ["Varanda", "1 Vaga"] },
  { id: 4, title: "Cobertura - Noroeste", city: "Brasília-DF", area: 310, value: 1850000, torna: 1170000, score: 76, img: "🏙️", verified: true, tags: ["Terraço", "Vista Panorâmica", "3 Vagas"] },
];

const tributos = {
  itbi: 3,
  ganhoCapital: 15,
  laudemio: 2.5,
};

export default function XTrocaApp() {
  const [activeTab, setActiveTab] = useState("matches");
  const [calcValues, setCalcValues] = useState({ imovelA: 680000, imovelB: 950000, dataAquisicao: 2018, custosImovelA: 45000 });
  const [calcResult, setCalcResult] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { from: "system", text: "Conexão anônima estabelecida com Usuário #4821. Seus dados pessoais estão protegidos." }
  ]);
  const [points, setPoints] = useState(340);
  const [notifications, setNotifications] = useState(3);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [escrowStep, setEscrowStep] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [verifyDone, setVerifyDone] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourAngle, setTourAngle] = useState(0);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  useEffect(() => {
    if (tourActive) {
      const interval = setInterval(() => setTourAngle(a => (a + 1) % 360), 30);
      return () => clearInterval(interval);
    }
  }, [tourActive]);

  const calcularTributos = () => {
    const torna = calcValues.imovelB - calcValues.imovelA;
    const itbi = (calcValues.imovelA + Math.max(0, torna)) * (tributos.itbi / 100);
    const valorAquisicao = calcValues.custosImovelA;
    const ganhoCapital = Math.max(0, calcValues.imovelA - valorAquisicao) * (tributos.ganhoCapital / 100);
    const total = itbi + ganhoCapital;
    setCalcResult({ torna, itbi, ganhoCapital, total, isento: ganhoCapital < 5000 });
  };

  const sendMsg = () => {
    if (!chatMsg.trim()) return;
    setChatHistory(h => [...h,
      { from: "user", text: chatMsg },
      { from: "bot", text: "Mensagem recebida com segurança. O proprietário será notificado em breve. Lembre-se: seus dados só são revelados após assinatura de interesse mútuo." }
    ]);
    setChatMsg("");
  };

  const startVerify = () => {
    setVerifying(true);
    setVerifyDone(false);
    setTimeout(() => { setVerifying(false); setVerifyDone(true); }, 3000);
  };

  const tabs = [
    { id: "matches", label: "Matches IA", icon: "⚡" },
    { id: "calc", label: "Calculadora", icon: "🧮" },
    { id: "verify", label: "Verificação IA", icon: "🔍" },
    { id: "escrow", label: "Escrow Digital", icon: "🔒" },
    { id: "community", label: "Comunidade", icon: "🏘️" },
  ];

  const escrowSteps = [
    { title: "Acordo Firmado", desc: "Ambas as partes confirmaram os termos da permuta" },
    { title: "Depósito Torna", desc: "Torna depositada em conta escrow via Pix" },
    { title: "Análise Jurídica", desc: "Documentos verificados por cartório parceiro" },
    { title: "Escritura Lavrada", desc: "Escritura de permuta registrada em cartório" },
    { title: "Liberação Fundos", desc: "Torna liberada ao beneficiário automaticamente" },
  ];

  const forumPosts = [
    { user: "Corretor BSB", time: "2h", text: "Alguém tem imóvel no Noroeste para permutar por casa em Sobradinho? Tenho apto 3Q documentado.", likes: 12 },
    { user: "Ana P.", time: "5h", text: "Minha permuta foi concluída em 18 dias com o escrow digital! Processo muito mais seguro que o convencional.", likes: 34 },
    { user: "Invest DF", time: "1d", text: "Dica fiscal: vendedores com imóvel há +5 anos têm redução progressiva no ganho de capital. Use a calculadora!", likes: 27 },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2a 50%, #091428 100%)",
      minHeight: "100vh",
      color: "#e8dcc8",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Ambient texture */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(201,162,78,0.06) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(139,195,220,0.04) 0%, transparent 50%)`,
      }} />

      {/* Header */}
      <header style={{
        position: "relative", zIndex: 10,
        borderBottom: "1px solid rgba(201,162,78,0.2)",
        background: "rgba(10,15,30,0.9)",
        backdropFilter: "blur(20px)",
        padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "64px"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "8px",
            background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: "900", fontSize: "16px", color: "#0a0f1e"
          }}>X</div>
          <div>
            <div style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "0.05em", color: "#e8dcc8" }}>
              X-TROCA
            </div>
            <div style={{ fontSize: "10px", color: "#c9a24e", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Permuta Inteligente
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{
            background: "rgba(201,162,78,0.12)", border: "1px solid rgba(201,162,78,0.3)",
            borderRadius: "20px", padding: "4px 14px", display: "flex", alignItems: "center", gap: "6px"
          }}>
            <span style={{ fontSize: "14px" }}>⭐</span>
            <span style={{ color: "#c9a24e", fontWeight: "700", fontSize: "14px" }}>{points} pts</span>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "rgba(201,162,78,0.15)", border: "1px solid rgba(201,162,78,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", cursor: "pointer"
            }}>🔔</div>
            {notifications > 0 && (
              <div style={{
                position: "absolute", top: "-4px", right: "-4px",
                background: "#e8452a", borderRadius: "50%", width: "18px", height: "18px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "10px", fontWeight: "700", color: "white"
              }}>{notifications}</div>
            )}
          </div>
          <div style={{
            width: "36px", height: "36px", borderRadius: "50%",
            background: "linear-gradient(135deg, #c9a24e44, #c9a24e22)",
            border: "1px solid rgba(201,162,78,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
          }}>👤</div>
        </div>
      </header>

      {/* Tab Nav */}
      <nav style={{
        position: "relative", zIndex: 10,
        borderBottom: "1px solid rgba(201,162,78,0.1)",
        background: "rgba(10,15,30,0.7)",
        backdropFilter: "blur(10px)",
        display: "flex", overflowX: "auto",
        padding: "0 16px"
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "14px 20px", whiteSpace: "nowrap",
            color: activeTab === t.id ? "#c9a24e" : "#8a9ab0",
            fontFamily: "inherit", fontSize: "13px", fontWeight: activeTab === t.id ? "700" : "400",
            letterSpacing: "0.05em",
            borderBottom: activeTab === t.id ? "2px solid #c9a24e" : "2px solid transparent",
            transition: "all 0.2s", display: "flex", alignItems: "center", gap: "6px"
          }}>
            <span>{t.icon}</span> {t.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ position: "relative", zIndex: 5, maxWidth: "1100px", margin: "0 auto", padding: "28px 20px" }}>

        {/* ===== MATCHES ===== */}
        {activeTab === "matches" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "22px", color: "#e8dcc8", fontWeight: "700" }}>Matches Inteligentes</h2>
                <p style={{ margin: "4px 0 0", color: "#8a9ab0", fontSize: "13px" }}>
                  IA analisou 1.847 imóveis · 4 matches de alta compatibilidade encontrados
                </p>
              </div>
              <button style={{
                background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
                border: "none", borderRadius: "8px", padding: "10px 20px",
                color: "#0a0f1e", fontWeight: "700", fontSize: "13px",
                cursor: "pointer", fontFamily: "inherit"
              }}>
                + Cadastrar Imóvel
              </button>
            </div>

            {/* Filters */}
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,162,78,0.12)",
              borderRadius: "12px", padding: "16px", marginBottom: "24px",
              display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center"
            }}>
              <span style={{ color: "#8a9ab0", fontSize: "12px", letterSpacing: "0.08em" }}>FILTROS:</span>
              {["Brasília-DF", "Sem Torna", "Até R$200k torna", "Verificados IA"].map(f => (
                <button key={f} style={{
                  background: f === "Brasília-DF" ? "rgba(201,162,78,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${f === "Brasília-DF" ? "rgba(201,162,78,0.5)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: "20px", padding: "5px 14px",
                  color: f === "Brasília-DF" ? "#c9a24e" : "#8a9ab0",
                  fontSize: "12px", cursor: "pointer", fontFamily: "inherit"
                }}>{f}</button>
              ))}
            </div>

            {/* Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
              {mockMatches.map(m => (
                <div key={m.id} onClick={() => setSelectedMatch(m)} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${m.score > 90 ? "rgba(201,162,78,0.35)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: "14px", overflow: "hidden", cursor: "pointer",
                  transition: "transform 0.2s, border-color 0.2s",
                  position: "relative"
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  {/* Score badge */}
                  <div style={{
                    position: "absolute", top: "12px", right: "12px",
                    background: m.score > 90 ? "linear-gradient(135deg,#c9a24e,#e8c97a)" : "rgba(255,255,255,0.08)",
                    borderRadius: "20px", padding: "3px 10px",
                    fontSize: "12px", fontWeight: "700",
                    color: m.score > 90 ? "#0a0f1e" : "#8a9ab0"
                  }}>{m.score}% match</div>

                  {/* Verified badge */}
                  {m.verified && (
                    <div style={{
                      position: "absolute", top: "12px", left: "12px",
                      background: "rgba(56,200,120,0.2)", border: "1px solid rgba(56,200,120,0.4)",
                      borderRadius: "4px", padding: "2px 7px", fontSize: "10px", color: "#38c878"
                    }}>✓ IA Verificado</div>
                  )}

                  <div style={{
                    height: "140px", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "60px",
                    background: "linear-gradient(135deg, rgba(201,162,78,0.05), rgba(13,27,42,0.8))"
                  }}>{m.img}</div>

                  <div style={{ padding: "16px" }}>
                    <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "4px" }}>{m.title}</div>
                    <div style={{ color: "#8a9ab0", fontSize: "12px", marginBottom: "10px" }}>
                      {m.city} · {m.area}m²
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                      <div>
                        <div style={{ fontSize: "11px", color: "#8a9ab0" }}>Valor</div>
                        <div style={{ fontWeight: "700", color: "#c9a24e" }}>
                          R$ {(m.value / 1000).toFixed(0)}k
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "11px", color: "#8a9ab0" }}>Torna</div>
                        <div style={{ fontWeight: "700", color: m.torna === 0 ? "#38c878" : m.torna > 0 ? "#e8c97a" : "#e8452a" }}>
                          {m.torna === 0 ? "Sem torna" : m.torna > 0 ? `+R$ ${(m.torna/1000).toFixed(0)}k` : `R$ ${(m.torna/1000).toFixed(0)}k`}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginBottom: "12px" }}>
                      {m.tags.map(t => (
                        <span key={t} style={{
                          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: "4px", padding: "2px 7px", fontSize: "10px", color: "#8a9ab0"
                        }}>{t}</span>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={e => { e.stopPropagation(); setChatOpen(true); }} style={{
                        flex: 1, background: "rgba(201,162,78,0.12)", border: "1px solid rgba(201,162,78,0.3)",
                        borderRadius: "8px", padding: "8px", color: "#c9a24e",
                        fontSize: "12px", cursor: "pointer", fontFamily: "inherit"
                      }}>💬 Chat Anônimo</button>
                      <button onClick={e => { e.stopPropagation(); setTourActive(true); setActiveTab("verify"); }} style={{
                        flex: 1, background: "rgba(139,195,220,0.08)", border: "1px solid rgba(139,195,220,0.2)",
                        borderRadius: "8px", padding: "8px", color: "#8bc3dc",
                        fontSize: "12px", cursor: "pointer", fontFamily: "inherit"
                      }}>🔍 Tour 360°</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Boost CTA */}
            <div style={{
              marginTop: "24px",
              background: "linear-gradient(135deg, rgba(201,162,78,0.08), rgba(201,162,78,0.03))",
              border: "1px solid rgba(201,162,78,0.2)", borderRadius: "14px", padding: "20px 24px",
              display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px"
            }}>
              <div>
                <div style={{ fontWeight: "700", fontSize: "15px", color: "#c9a24e", marginBottom: "4px" }}>
                  ⚡ Boost Premium — R$99,90/mês
                </div>
                <div style={{ color: "#8a9ab0", fontSize: "13px" }}>
                  Destaque nos matches · Alertas prioritários · +50 pontos por match aceito · Relatório semanal
                </div>
              </div>
              <button style={{
                background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
                border: "none", borderRadius: "8px", padding: "10px 24px",
                color: "#0a0f1e", fontWeight: "700", fontSize: "13px",
                cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap"
              }}>Ativar Boost</button>
            </div>
          </div>
        )}

        {/* ===== CALCULADORA ===== */}
        {activeTab === "calc" && (
          <div style={{ maxWidth: "700px" }}>
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ margin: "0 0 6px", fontSize: "22px" }}>Calculadora Tributária</h2>
              <p style={{ margin: 0, color: "#8a9ab0", fontSize: "13px" }}>
                Simulação de ITBI, ganho de capital e torna — integração Receita Federal & CRECI
              </p>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,162,78,0.15)",
              borderRadius: "14px", padding: "24px", marginBottom: "20px"
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                {[
                  { label: "Valor do seu imóvel (R$)", key: "imovelA", hint: "Avaliação DataZAP" },
                  { label: "Valor do imóvel desejado (R$)", key: "imovelB", hint: "Avaliação DataZAP" },
                  { label: "Ano de aquisição do seu imóvel", key: "dataAquisicao", hint: "Para fator de redução" },
                  { label: "Custo de aquisição + reformas (R$)", key: "custosImovelA", hint: "Dedutível no ganho de capital" },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ display: "block", fontSize: "12px", color: "#8a9ab0", marginBottom: "6px", letterSpacing: "0.04em" }}>
                      {field.label}
                    </label>
                    <input
                      type="number"
                      value={calcValues[field.key]}
                      onChange={e => setCalcValues(v => ({ ...v, [field.key]: Number(e.target.value) }))}
                      style={{
                        width: "100%", boxSizing: "border-box",
                        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px", padding: "10px 12px",
                        color: "#e8dcc8", fontFamily: "inherit", fontSize: "14px",
                        outline: "none"
                      }}
                    />
                    <div style={{ fontSize: "10px", color: "#5a6a7a", marginTop: "3px" }}>💡 {field.hint}</div>
                  </div>
                ))}
              </div>

              <button onClick={calcularTributos} style={{
                width: "100%", background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
                border: "none", borderRadius: "10px", padding: "14px",
                color: "#0a0f1e", fontWeight: "700", fontSize: "15px",
                cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.05em"
              }}>
                🧮 CALCULAR TRIBUTOS
              </button>
            </div>

            {calcResult && (
              <div style={{
                background: "rgba(56,200,120,0.05)", border: "1px solid rgba(56,200,120,0.2)",
                borderRadius: "14px", padding: "24px"
              }}>
                <div style={{ fontSize: "13px", color: "#38c878", letterSpacing: "0.08em", marginBottom: "16px" }}>
                  ✓ RESULTADO DA SIMULAÇÃO
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {[
                    { label: "Torna da Permuta", value: calcResult.torna === 0 ? "Sem torna" : `R$ ${calcResult.torna.toLocaleString("pt-BR")}`, color: calcResult.torna === 0 ? "#38c878" : calcResult.torna > 0 ? "#c9a24e" : "#e8452a" },
                    { label: "ITBI Estimado (3%)", value: `R$ ${calcResult.itbi.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`, color: "#e8dcc8" },
                    { label: "Ganho de Capital (15%)", value: calcResult.isento ? "Isento" : `R$ ${calcResult.ganhoCapital.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`, color: calcResult.isento ? "#38c878" : "#e8dcc8" },
                    { label: "TOTAL TRIBUTOS", value: `R$ ${calcResult.total.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`, color: "#c9a24e" },
                  ].map(item => (
                    <div key={item.label} style={{
                      background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "14px"
                    }}>
                      <div style={{ fontSize: "11px", color: "#8a9ab0", marginBottom: "6px" }}>{item.label}</div>
                      <div style={{ fontSize: "18px", fontWeight: "700", color: item.color }}>{item.value}</div>
                    </div>
                  ))}
                </div>
                {calcResult.isento && (
                  <div style={{
                    marginTop: "14px", background: "rgba(56,200,120,0.08)",
                    border: "1px solid rgba(56,200,120,0.2)", borderRadius: "8px", padding: "10px 14px",
                    fontSize: "12px", color: "#38c878"
                  }}>
                    ✓ Ganho de capital abaixo de R$5.000 — provavelmente isento. Consulte seu contador.
                  </div>
                )}
                <div style={{ marginTop: "14px", fontSize: "11px", color: "#5a6a7a" }}>
                  * Valores estimados com base nas alíquotas federais vigentes. Para DF: ITBI 3%, alíquotas municipais podem variar.
                  Consulte a Receita Federal e um advogado imobiliário para confirmação.
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== VERIFICAÇÃO IA ===== */}
        {activeTab === "verify" && (
          <div>
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ margin: "0 0 6px", fontSize: "22px" }}>Verificação IA de Imóveis</h2>
              <p style={{ margin: 0, color: "#8a9ab0", fontSize: "13px" }}>
                Validação automática de certidões, IPTU, ônus reais e avaliação via ML — integração DataZAP
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
              {/* Upload */}
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(201,162,78,0.25)",
                borderRadius: "14px", padding: "28px", textAlign: "center"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>📄</div>
                <div style={{ fontWeight: "700", marginBottom: "8px" }}>Upload de Documentos</div>
                <div style={{ color: "#8a9ab0", fontSize: "13px", marginBottom: "16px" }}>
                  Certidão de ônus reais, IPTU, matrícula, escritura
                </div>
                <button onClick={startVerify} style={{
                  background: "rgba(201,162,78,0.15)", border: "1px solid rgba(201,162,78,0.35)",
                  borderRadius: "8px", padding: "10px 20px",
                  color: "#c9a24e", fontFamily: "inherit", fontSize: "13px",
                  cursor: "pointer", fontWeight: "600"
                }}>
                  {verifying ? "⏳ Analisando..." : verifyDone ? "✓ Análise Concluída" : "📎 Enviar para IA"}
                </button>
              </div>

              {/* Status */}
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px", padding: "24px"
              }}>
                <div style={{ fontSize: "13px", color: "#8a9ab0", letterSpacing: "0.08em", marginBottom: "16px" }}>
                  STATUS DE VERIFICAÇÃO
                </div>
                {[
                  { label: "Certidão de Ônus Reais", status: verifyDone ? "ok" : "pending" },
                  { label: "Débitos de IPTU", status: verifyDone ? "ok" : "pending" },
                  { label: "Matrícula Atualizada", status: verifyDone ? "ok" : "pending" },
                  { label: "Avaliação ML (DataZAP)", status: verifyDone ? "ok" : "pending" },
                  { label: "Fotos 360° Autênticas", status: verifyDone ? "warning" : "pending" },
                  { label: "Risco de Evicção", status: verifyDone ? "ok" : "pending" },
                ].map(item => (
                  <div key={item.label} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)"
                  }}>
                    <span style={{ fontSize: "13px" }}>{item.label}</span>
                    <span style={{
                      fontSize: "11px", fontWeight: "700", padding: "2px 8px", borderRadius: "4px",
                      background: item.status === "ok" ? "rgba(56,200,120,0.15)" : item.status === "warning" ? "rgba(232,200,122,0.15)" : "rgba(255,255,255,0.05)",
                      color: item.status === "ok" ? "#38c878" : item.status === "warning" ? "#e8c97a" : "#5a6a7a"
                    }}>
                      {item.status === "ok" ? "✓ OK" : item.status === "warning" ? "⚠ Revisar" : "Aguardando"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 360 Tour */}
            <div style={{
              background: "rgba(139,195,220,0.04)", border: "1px solid rgba(139,195,220,0.15)",
              borderRadius: "14px", padding: "24px", display: "flex", gap: "24px",
              alignItems: "center", flexWrap: "wrap"
            }}>
              <div style={{
                width: "160px", height: "160px", flexShrink: 0,
                borderRadius: "50%", overflow: "hidden", position: "relative",
                background: "linear-gradient(135deg, #1a2a3a, #0d1b2a)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "2px solid rgba(139,195,220,0.2)"
              }}>
                <div style={{
                  fontSize: "80px",
                  transform: `rotateY(${tourAngle}deg)`,
                  transition: "none",
                  display: "inline-block"
                }}>🏠</div>
                {tourActive && (
                  <div style={{
                    position: "absolute", bottom: "8px", left: "50%", transform: "translateX(-50%)",
                    background: "rgba(139,195,220,0.8)", borderRadius: "4px", padding: "2px 8px",
                    fontSize: "10px", color: "#0a0f1e", fontWeight: "700"
                  }}>360° AO VIVO</div>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "8px" }}>
                  Tour Virtual 360°
                </div>
                <div style={{ color: "#8a9ab0", fontSize: "13px", marginBottom: "16px" }}>
                  Explore o imóvel virtualmente antes de agendar visita presencial.
                  Autenticidade das fotos verificada por IA anti-fraude.
                </div>
                <button
                  onClick={() => setTourActive(!tourActive)}
                  style={{
                    background: tourActive ? "rgba(232,69,42,0.15)" : "rgba(139,195,220,0.12)",
                    border: `1px solid ${tourActive ? "rgba(232,69,42,0.3)" : "rgba(139,195,220,0.3)"}`,
                    borderRadius: "8px", padding: "10px 20px",
                    color: tourActive ? "#e8452a" : "#8bc3dc",
                    fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontWeight: "600"
                  }}>
                  {tourActive ? "⏹ Parar Tour" : "▶ Iniciar Tour 360°"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===== ESCROW ===== */}
        {activeTab === "escrow" && (
          <div style={{ maxWidth: "680px" }}>
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ margin: "0 0 6px", fontSize: "22px" }}>Escrow Digital</h2>
              <p style={{ margin: 0, color: "#8a9ab0", fontSize: "13px" }}>
                Depósito seguro de torna via Pix/PagSeguro com liberação automática pós-escritura
              </p>
            </div>

            {/* Steps */}
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "14px", padding: "24px", marginBottom: "20px"
            }}>
              {escrowSteps.map((step, i) => (
                <div key={i} style={{
                  display: "flex", gap: "16px", marginBottom: i < escrowSteps.length - 1 ? "20px" : 0
                }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "50%",
                      background: i < escrowStep ? "linear-gradient(135deg,#38c878,#2aa86a)" : i === escrowStep ? "linear-gradient(135deg,#c9a24e,#e8c97a)" : "rgba(255,255,255,0.05)",
                      border: i === escrowStep ? "2px solid #c9a24e" : "none",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontWeight: "700", fontSize: "14px",
                      color: i <= escrowStep ? "#0a0f1e" : "#5a6a7a",
                      flexShrink: 0
                    }}>{i < escrowStep ? "✓" : i + 1}</div>
                    {i < escrowSteps.length - 1 && (
                      <div style={{
                        width: "2px", flex: 1, minHeight: "20px",
                        background: i < escrowStep ? "#38c878" : "rgba(255,255,255,0.08)",
                        margin: "4px 0"
                      }} />
                    )}
                  </div>
                  <div style={{ paddingTop: "6px", flex: 1 }}>
                    <div style={{
                      fontWeight: "700", fontSize: "14px",
                      color: i <= escrowStep ? "#e8dcc8" : "#5a6a7a"
                    }}>{step.title}</div>
                    <div style={{ fontSize: "12px", color: "#8a9ab0", marginTop: "3px" }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {escrowStep < escrowSteps.length && (
              <div style={{
                background: "rgba(201,162,78,0.05)", border: "1px solid rgba(201,162,78,0.2)",
                borderRadius: "12px", padding: "20px"
              }}>
                <div style={{ fontWeight: "700", marginBottom: "12px" }}>
                  Etapa atual: {escrowSteps[escrowStep].title}
                </div>
                <div style={{ color: "#8a9ab0", fontSize: "13px", marginBottom: "16px" }}>
                  {escrowStep === 0 && "Ambas as partes precisam confirmar os termos antes de prosseguir."}
                  {escrowStep === 1 && "Efetue o depósito da torna via Pix para a conta escrow da plataforma."}
                  {escrowStep === 2 && "Cartório parceiro realizará análise dos documentos em até 48h."}
                  {escrowStep === 3 && "Agendamento da escritura de permuta no cartório escolhido."}
                  {escrowStep === 4 && "Liberação automática após confirmação do registro em cartório."}
                </div>

                {escrowStep === 1 && (
                  <div style={{
                    background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "16px",
                    marginBottom: "16px", textAlign: "center"
                  }}>
                    <div style={{ fontSize: "11px", color: "#8a9ab0", marginBottom: "8px" }}>CHAVE PIX ESCROW</div>
                    <div style={{
                      background: "rgba(201,162,78,0.1)", border: "1px solid rgba(201,162,78,0.3)",
                      borderRadius: "8px", padding: "12px", fontFamily: "monospace",
                      fontSize: "13px", color: "#c9a24e", letterSpacing: "0.05em"
                    }}>escrow@x-troca.com</div>
                    <div style={{ fontSize: "11px", color: "#5a6a7a", marginTop: "6px" }}>
                      Depósito identificado automaticamente por CPF do remetente
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => setEscrowStep(s => Math.min(s + 1, escrowSteps.length))}
                    style={{
                      background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
                      border: "none", borderRadius: "8px", padding: "11px 24px",
                      color: "#0a0f1e", fontWeight: "700", fontSize: "13px",
                      cursor: "pointer", fontFamily: "inherit"
                    }}>
                    {escrowStep === 0 ? "✓ Confirmar Acordo" : escrowStep === 1 ? "✓ Confirmar Depósito" : "→ Avançar Etapa"}
                  </button>
                  {escrowStep > 0 && (
                    <button
                      onClick={() => setEscrowStep(s => Math.max(s - 1, 0))}
                      style={{
                        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px", padding: "11px 16px",
                        color: "#8a9ab0", fontFamily: "inherit", fontSize: "13px", cursor: "pointer"
                      }}>← Voltar</button>
                  )}
                </div>
              </div>
            )}

            {escrowStep >= escrowSteps.length && (
              <div style={{
                background: "rgba(56,200,120,0.08)", border: "1px solid rgba(56,200,120,0.3)",
                borderRadius: "12px", padding: "24px", textAlign: "center"
              }}>
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>🎉</div>
                <div style={{ fontWeight: "700", fontSize: "18px", color: "#38c878", marginBottom: "8px" }}>
                  Permuta Concluída com Sucesso!
                </div>
                <div style={{ color: "#8a9ab0", fontSize: "13px", marginBottom: "16px" }}>
                  Torna de R$130.000 liberada automaticamente para sua conta.
                  +100 pontos adicionados ao seu perfil!
                </div>
                <button onClick={() => { setEscrowStep(0); setPoints(p => p + 100); }} style={{
                  background: "rgba(56,200,120,0.15)", border: "1px solid rgba(56,200,120,0.3)",
                  borderRadius: "8px", padding: "10px 20px", color: "#38c878",
                  fontFamily: "inherit", fontSize: "13px", cursor: "pointer"
                }}>Nova Permuta</button>
              </div>
            )}
          </div>
        )}

        {/* ===== COMUNIDADE ===== */}
        {activeTab === "community" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
              <div>
                <h2 style={{ margin: "0 0 6px", fontSize: "22px" }}>Comunidade Brasília-DF</h2>
                <p style={{ margin: 0, color: "#8a9ab0", fontSize: "13px" }}>
                  Fórum regional · Alertas personalizados · Relatórios semanais
                </p>
              </div>
              <div style={{
                background: "rgba(56,200,120,0.1)", border: "1px solid rgba(56,200,120,0.25)",
                borderRadius: "8px", padding: "6px 14px", fontSize: "12px", color: "#38c878"
              }}>📍 347 membros ativos</div>
            </div>

            {/* Alertas */}
            <div style={{
              background: "rgba(201,162,78,0.05)", border: "1px solid rgba(201,162,78,0.15)",
              borderRadius: "12px", padding: "18px 20px", marginBottom: "24px"
            }}>
              <div style={{ fontSize: "12px", color: "#c9a24e", letterSpacing: "0.08em", marginBottom: "12px" }}>
                🔔 SEUS ALERTAS PERSONALIZADOS
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {[
                  "Asa Sul · Apto 3Q · Até R$800k",
                  "Lago Norte · Casa · Sem torna",
                  "Noroeste · Qualquer · 90m²+",
                ].map(alert => (
                  <div key={alert} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "20px", padding: "5px 14px", fontSize: "12px", color: "#e8dcc8",
                    display: "flex", alignItems: "center", gap: "6px"
                  }}>
                    ✓ {alert}
                    <span style={{ color: "#5a6a7a", cursor: "pointer" }}>×</span>
                  </div>
                ))}
                <button style={{
                  background: "rgba(201,162,78,0.1)", border: "1px dashed rgba(201,162,78,0.3)",
                  borderRadius: "20px", padding: "5px 14px", fontSize: "12px", color: "#c9a24e",
                  cursor: "pointer", fontFamily: "inherit"
                }}>+ Novo Alerta</button>
              </div>
            </div>

            {/* Forum Posts */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "24px" }}>
              {forumPosts.map((post, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px", padding: "18px"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{
                        width: "28px", height: "28px", borderRadius: "50%",
                        background: "rgba(201,162,78,0.2)", display: "flex", alignItems: "center",
                        justifyContent: "center", fontSize: "12px"
                      }}>👤</div>
                      <span style={{ fontWeight: "700", fontSize: "13px" }}>{post.user}</span>
                      <span style={{ color: "#5a6a7a", fontSize: "11px" }}>· {post.time}</span>
                    </div>
                    <div style={{ color: "#8a9ab0", fontSize: "12px" }}>❤ {post.likes}</div>
                  </div>
                  <p style={{ margin: 0, color: "#c8c0b0", fontSize: "13px", lineHeight: "1.6" }}>{post.text}</p>
                </div>
              ))}
            </div>

            {/* Weekly Report CTA */}
            <div style={{
              background: "rgba(139,195,220,0.05)", border: "1px solid rgba(139,195,220,0.15)",
              borderRadius: "12px", padding: "18px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px"
            }}>
              <div>
                <div style={{ fontWeight: "700", fontSize: "14px", color: "#8bc3dc" }}>
                  📊 Relatório Semanal de Matches
                </div>
                <div style={{ color: "#8a9ab0", fontSize: "12px", marginTop: "3px" }}>
                  Receba toda segunda-feira: novos imóveis compatíveis, alertas de mercado e tendências DF
                </div>
              </div>
              <button style={{
                background: "rgba(139,195,220,0.12)", border: "1px solid rgba(139,195,220,0.3)",
                borderRadius: "8px", padding: "9px 18px", color: "#8bc3dc",
                fontFamily: "inherit", fontSize: "13px", cursor: "pointer", fontWeight: "600"
              }}>Ativar Relatório</button>
            </div>
          </div>
        )}
      </main>

      {/* Chat Anônimo Modal */}
      {chatOpen && (
        <div style={{
          position: "fixed", bottom: "20px", right: "20px", zIndex: 100,
          width: "340px", borderRadius: "16px", overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          border: "1px solid rgba(201,162,78,0.25)",
          background: "#0d1b2a"
        }}>
          <div style={{
            padding: "14px 16px",
            background: "linear-gradient(135deg, rgba(201,162,78,0.12), rgba(201,162,78,0.05))",
            borderBottom: "1px solid rgba(201,162,78,0.15)",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ fontWeight: "700", fontSize: "14px" }}>💬 Chat Anônimo</div>
              <div style={{ fontSize: "11px", color: "#38c878" }}>● Conectado com Usuário #4821</div>
            </div>
            <button onClick={() => setChatOpen(false)} style={{
              background: "rgba(255,255,255,0.07)", border: "none", borderRadius: "6px",
              padding: "5px 10px", color: "#8a9ab0", cursor: "pointer", fontFamily: "inherit"
            }}>✕</button>
          </div>

          <div style={{ height: "220px", overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {chatHistory.map((msg, i) => (
              <div key={i} style={{
                padding: "8px 12px", borderRadius: "10px", maxWidth: "85%", fontSize: "12px", lineHeight: "1.5",
                alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                background: msg.from === "user" ? "rgba(201,162,78,0.2)" :
                  msg.from === "system" ? "rgba(56,200,120,0.1)" : "rgba(255,255,255,0.05)",
                color: msg.from === "system" ? "#38c878" : "#e8dcc8",
                border: msg.from === "system" ? "1px solid rgba(56,200,120,0.2)" : "none"
              }}>{msg.text}</div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div style={{
            padding: "10px 12px", borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex", gap: "8px"
          }}>
            <input
              value={chatMsg}
              onChange={e => setChatMsg(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMsg()}
              placeholder="Mensagem anônima..."
              style={{
                flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px", padding: "8px 12px",
                color: "#e8dcc8", fontFamily: "inherit", fontSize: "12px", outline: "none"
              }}
            />
            <button onClick={sendMsg} style={{
              background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
              border: "none", borderRadius: "8px", padding: "8px 14px",
              color: "#0a0f1e", fontWeight: "700", cursor: "pointer", fontFamily: "inherit", fontSize: "13px"
            }}>→</button>
          </div>
        </div>
      )}

      {/* Chat FAB */}
      {!chatOpen && (
        <button onClick={() => setChatOpen(true)} style={{
          position: "fixed", bottom: "24px", right: "24px", zIndex: 90,
          width: "52px", height: "52px", borderRadius: "50%",
          background: "linear-gradient(135deg, #c9a24e, #e8c97a)",
          border: "none", cursor: "pointer", fontSize: "22px",
          boxShadow: "0 8px 24px rgba(201,162,78,0.4)"
        }}>💬</button>
      )}
    </div>
  );
}
