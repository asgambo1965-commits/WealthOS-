import { useState } from "react";
import Head from "next/head";

// ─── CONSTANTS ────────────────────────────────────────────────
const GOLD = "#F5B731";
const GREEN = "#26de81";
const RED = "#e94560";
const BLUE = "#45aaf2";
const BG = "#07070f";
const BORDER = "rgba(255,255,255,0.08)";

const CATEGORIES = [
  { id: "transport", label: "Trotro / Transport", emoji: "🚌", color: "#f7b731" },
  { id: "food",      label: "Food & Drinks",      emoji: "🍽️", color: GREEN },
  { id: "data",      label: "Airtime & Data",     emoji: "📱", color: BLUE },
  { id: "school",    label: "School / Printing",  emoji: "📚", color: "#a55eea" },
  { id: "fun",       label: "Outings / Fun",       emoji: "🎉", color: "#fd9644" },
  { id: "other",     label: "Other",               emoji: "📦", color: "#778ca3" },
];

const STATIC_TIPS = [
  { emoji: "💡", title: "The MoMo Trick", body: "The moment any MoMo lands, immediately move 10% to savings before you touch the rest. You won't miss what you never had." },
  { emoji: "🚌", title: "Trotro Budget Hack", body: "Track your daily trotro fare for one week. ₵10/day = ₵300/month. Even cutting 20% saves ₵720/year — that's an investment." },
  { emoji: "📐", title: "The 35 Formula", body: "To reach financial freedom by 35, save & invest at least 20% of every income. Start now — even ₵50/month compounds massively." },
  { emoji: "⚡", title: "Compound Interest", body: "₵100 invested today at 15% annual return becomes over ₵400 by the time you're 35. The earlier you start, the harder your money works." },
  { emoji: "🛡️", title: "Emergency Fund First", body: "Before any investment, build 3 months of expenses in savings. It protects you from selling investments at a loss when life happens." },
  { emoji: "📱", title: "Data vs Investment", body: "Before buying a data bundle, ask: am I using this to build income or just to scroll? Productive data is an investment." },
  { emoji: "💰", title: "Side Hustle Math", body: "One digital product on Selar at ₵50, sold to 100 people = ₵5,000. Passive income — you only build it once." },
  { emoji: "🧾", title: "Track Everything", body: "Rich people know exactly where their money goes. Poor spending habits are invisible until you track them. Log every cedi." },
];

// ─── HELPERS ──────────────────────────────────────────────────
function calcWealthScore(transactions, goals, monthlyIncome) {
  if (!monthlyIncome) return 50;
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const totalSaved = goals.reduce((a, g) => a + g.saved, 0);
  let score = 40;
  const savingsRate = income > 0 ? totalSaved / income : 0;
  if (savingsRate >= 0.2) score += 25;
  else if (savingsRate >= 0.1) score += 15;
  else if (savingsRate > 0) score += 5;
  if (income > 0 && expenses < income * 0.6) score += 20;
  else if (income > 0 && expenses < income * 0.8) score += 10;
  const avgGoalPct = goals.length > 0 ? goals.reduce((a, g) => a + (g.target > 0 ? g.saved / g.target : 0), 0) / goals.length : 0;
  score += Math.round(avgGoalPct * 15);
  if (income - expenses < 0) score -= 10;
  return Math.max(0, Math.min(100, score));
}

function scoreLabel(score) {
  if (score >= 80) return { text: "Elite", emoji: "🏆", color: GOLD };
  if (score >= 60) return { text: "Strong", emoji: "💪", color: GREEN };
  if (score >= 40) return { text: "Growing", emoji: "📈", color: BLUE };
  return { text: "Building", emoji: "🌱", color: "#fd9644" };
}

const card = (extra = {}) => ({ background: "rgba(255,255,255,0.05)", border: `1px solid ${BORDER}`, borderRadius: "20px", padding: "20px", ...extra });
const inp = (extra = {}) => ({ width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", padding: "14px 16px", color: "#fff", fontSize: "15px", fontFamily: "'Georgia', serif", boxSizing: "border-box", outline: "none", ...extra });
const btn = (bg, extra = {}) => ({ background: bg, border: "none", borderRadius: "14px", padding: "15px", color: bg.includes("F5B731") || bg.includes("f7b731") || bg.includes("fd9644") ? "#1a1a2e" : "#fff", fontWeight: "800", cursor: "pointer", fontSize: "14px", fontFamily: "'Georgia', serif", width: "100%", transition: "opacity 0.2s", ...extra });

// ─── ONBOARDING ───────────────────────────────────────────────
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [income, setIncome] = useState("");
  const [goalAge, setGoalAge] = useState("35");

  return (
    <div style={{ minHeight: "100vh", background: `radial-gradient(ellipse at top, #1a1200 0%, ${BG} 60%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'Georgia', serif" }}>
      <div style={{ maxWidth: "380px", width: "100%" }}>
        {step > 0 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "32px" }}>
            {[1, 2].map(s => <div key={s} style={{ width: s <= step ? "24px" : "8px", height: "8px", borderRadius: "4px", background: s <= step ? GOLD : "rgba(255,255,255,0.15)", transition: "all 0.3s" }} />)}
          </div>
        )}
        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>💰</div>
            <div style={{ fontSize: "11px", letterSpacing: "3px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "10px" }}>Welcome to</div>
            <h1 style={{ fontSize: "30px", fontWeight: "900", margin: "0 0 4px", color: "#fff" }}>The 35 Club</h1>
            <h2 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 20px", color: GOLD }}>Wealth OS</h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", lineHeight: 1.7, margin: "0 0 36px" }}>Your personal financial operating system. Track, save, and get AI-powered advice tailored to your life.</p>
            <button onClick={() => setStep(1)} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`, { fontSize: "16px", padding: "18px" })}>Let&apos;s Build Your Wealth 🚀</button>
          </div>
        )}
        {step === 1 && (
          <div>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>👋</div>
            <h2 style={{ color: "#fff", fontSize: "22px", fontWeight: "800", margin: "0 0 6px" }}>What&apos;s your name?</h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", margin: "0 0 28px" }}>We&apos;ll personalise your Wealth OS.</p>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Nashiru" style={inp({ fontSize: "18px", fontWeight: "700", marginBottom: "20px" })} />
            <button onClick={() => name.trim() && setStep(2)} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`, { opacity: name.trim() ? 1 : 0.4 })}>Continue →</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>📊</div>
            <h2 style={{ color: "#fff", fontSize: "22px", fontWeight: "800", margin: "0 0 6px" }}>Set your baseline</h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", margin: "0 0 24px" }}>Powers your AI tips & Wealth Score.</p>
            <div style={{ marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "8px", letterSpacing: "1px" }}>MONTHLY INCOME (₵)</div>
              <input value={income} onChange={e => setIncome(e.target.value)} type="number" placeholder="e.g. 500" style={inp({ fontSize: "20px", fontWeight: "800" })} />
            </div>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "8px", letterSpacing: "1px" }}>FREEDOM BY AGE</div>
              <div style={{ display: "flex", gap: "10px" }}>
                {["30", "35", "40"].map(a => (
                  <button key={a} onClick={() => setGoalAge(a)} style={{ flex: 1, background: goalAge === a ? `rgba(245,183,49,0.2)` : "rgba(255,255,255,0.05)", border: `1px solid ${goalAge === a ? GOLD + "88" : BORDER}`, borderRadius: "12px", padding: "14px", color: goalAge === a ? GOLD : "rgba(255,255,255,0.4)", fontWeight: "800", cursor: "pointer", fontSize: "16px", fontFamily: "'Georgia', serif" }}>{a}</button>
                ))}
              </div>
            </div>
            <button onClick={() => income && onDone({ name: name.trim(), monthlyIncome: parseFloat(income), goalAge: parseInt(goalAge) })} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`, { opacity: income ? 1 : 0.4, fontSize: "16px", padding: "18px" })}>
              Launch My Wealth OS 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────
function HomeTab({ user, transactions, goals, onQuickAdd }) {
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expenses;
  const score = calcWealthScore(transactions, goals, user.monthlyIncome);
  const label = scoreLabel(score);
  const recent = transactions.slice(0, 4);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>{greeting},</div>
        <div style={{ fontSize: "26px", fontWeight: "900" }}>{user.name} 👋</div>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", marginTop: "2px" }}>Freedom goal: Age {user.goalAge} 🎯</div>
      </div>

      <div style={{ background: `linear-gradient(135deg, rgba(245,183,49,0.12), rgba(245,183,49,0.04))`, border: `1px solid rgba(245,183,49,0.25)`, borderRadius: "24px", padding: "24px", marginBottom: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "6px" }}>Wealth Score</div>
            <div style={{ fontSize: "52px", fontWeight: "900", color: GOLD, lineHeight: 1 }}>{score}</div>
            <div style={{ color: label.color, fontWeight: "700", fontSize: "14px", marginTop: "6px" }}>{label.emoji} {label.text}</div>
          </div>
          <div style={{ width: "80px", height: "80px", position: "relative" }}>
            <svg width="80" height="80" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="7" />
              <circle cx="40" cy="40" r="34" fill="none" stroke={label.color} strokeWidth="7"
                strokeDasharray={`${2 * Math.PI * 34}`} strokeDashoffset={`${2 * Math.PI * 34 * (1 - score / 100)}`}
                strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>{label.emoji}</div>
          </div>
        </div>
        <div style={{ marginTop: "16px", background: "rgba(255,255,255,0.07)", borderRadius: "6px", height: "6px" }}>
          <div style={{ background: `linear-gradient(90deg, ${GOLD}, #fd9644)`, width: `${score}%`, height: "100%", borderRadius: "6px", transition: "width 1s ease" }} />
        </div>
      </div>

      <div style={{ ...card(), marginBottom: "14px", textAlign: "center" }}>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "6px" }}>Available Balance</div>
        <div style={{ fontSize: "40px", fontWeight: "900", color: balance >= 0 ? GREEN : RED }}}>₵{balance.toFixed(2)}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
        <div style={{ background: "rgba(38,222,129,0.08)", border: "1px solid rgba(38,222,129,0.2)", borderRadius: "18px", padding: "16px" }}>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "4px" }}>📲 MoMo In</div>
          <div style={{ fontSize: "20px", fontWeight: "800", color: GREEN }}>₵{income.toFixed(2)}</div>
        </div>
        <div style={{ background: "rgba(233,69,96,0.08)", border: "1px solid rgba(233,69,96,0.2)", borderRadius: "18px", padding: "16px" }}>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "4px" }}>💸 Spent</div>
          <div style={{ fontSize: "20px", fontWeight: "800", color: RED }}>₵{expenses.toFixed(2)}</div>
        </div>
      </div>

      <button onClick={onQuickAdd} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`, { marginBottom: "20px", fontSize: "16px", padding: "18px" })}>
        ➕ Add Transaction
      </button>

      {recent.length > 0 && (
        <div style={card()}>
          <div style={{ fontSize: "11px", letterSpacing: "2px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "14px" }}>Recent</div>
          {recent.map(t => {
            const cat = CATEGORIES.find(c => c.id === t.category);
            const color = t.type === "income" ? GREEN : (cat?.color || RED);
            return (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                <div style={{ fontSize: "20px", width: "32px", textAlign: "center" }}>{t.type === "income" ? "📲" : (cat?.emoji || "💸")}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: "700" }}>{t.label}</div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>{t.date}</div>
                </div>
                <div style={{ color, fontWeight: "800", fontSize: "14px" }}>{t.type === "income" ? "+" : "-"}₵{t.amount.toFixed(2)}</div>
              </div>
            );
          })}
        </div>
      )}
      {transactions.length === 0 && <div style={{ textAlign: "center", padding: "30px", color: "rgba(255,255,255,0.2)", fontSize: "13px" }}>No transactions yet.<br />Tap &quot;Add Transaction&quot; to start!</div>}
    </div>
  );
}

// ─── BUDGET ───────────────────────────────────────────────────
function BudgetTab({ transactions, onAdd }) {
  const [form, setForm] = useState({ type: "expense", category: "food", label: "", amount: "" });
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const catTotals = CATEGORIES.map(c => ({ ...c, total: transactions.filter(t => t.type === "expense" && t.category === c.id).reduce((a, b) => a + b.amount, 0) })).filter(c => c.total > 0);

  function submit() {
    if (!form.amount || isNaN(parseFloat(form.amount))) return;
    const label = form.label.trim() || (form.type === "income" ? "MoMo Transfer" : CATEGORIES.find(c => c.id === form.category)?.label);
    onAdd({ id: Date.now(), type: form.type, category: form.type === "income" ? "momo" : form.category, label, amount: parseFloat(form.amount), date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) });
    setForm(f => ({ ...f, label: "", amount: "" }));
  }

  return (
    <div>
      <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: "14px", padding: "4px", marginBottom: "20px" }}>
        {[["income", "📲 Income", GREEN], ["expense", "💸 Expense", RED]].map(([t, l, c]) => (
          <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{ flex: 1, background: form.type === t ? c + "22" : "transparent", border: `1px solid ${form.type === t ? c + "55" : "transparent"}`, borderRadius: "10px", padding: "12px", color: form.type === t ? c : "rgba(255,255,255,0.35)", fontWeight: "800", cursor: "pointer", fontSize: "13px", fontFamily: "'Georgia', serif" }}>{l}</button>
        ))}
      </div>
      {form.type === "expense" && (
        <div style={{ marginBottom: "16px" }}>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "10px", letterSpacing: "1px" }}>CATEGORY</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setForm(f => ({ ...f, category: c.id }))} style={{ background: form.category === c.id ? c.color + "22" : "rgba(255,255,255,0.04)", border: `1px solid ${form.category === c.id ? c.color + "66" : BORDER}`, borderRadius: "12px", padding: "10px 6px", color: form.category === c.id ? c.color : "rgba(255,255,255,0.5)", fontWeight: "700", cursor: "pointer", fontSize: "11px", fontFamily: "'Georgia', serif", textAlign: "center" }}>
                <div style={{ fontSize: "18px", marginBottom: "3px" }}>{c.emoji}</div>
                <div>{c.label.split(" ")[0]}</div>
              </button>
            ))}
          </div>
        </div>
      )}
      <div style={{ marginBottom: "12px" }}>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "8px", letterSpacing: "1px" }}>DESCRIPTION</div>
        <input value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} placeholder={form.type === "income" ? "e.g. From Dad..." : "e.g. Legon trotro..."} style={inp()} />
      </div>
      <div style={{ marginBottom: "20px" }}>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "8px", letterSpacing: "1px" }}>AMOUNT (₵)</div>
        <input value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} type="number" placeholder="0.00" style={inp({ fontSize: "26px", fontWeight: "900" })} />
      </div>
      <button onClick={submit} style={btn(form.type === "income" ? `linear-gradient(135deg, ${GREEN}, #20bf6b)` : `linear-gradient(135deg, ${RED}, #c62a47)`, { marginBottom: "24px", padding: "18px", fontSize: "16px" })}>
        {form.type === "income" ? "➕ Add Income" : "➕ Record Expense"}
      </button>
      {catTotals.length > 0 && (
        <div style={card()}>
          <div style={{ fontSize: "11px", letterSpacing: "2px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "16px" }}>Spending Breakdown</div>
          {catTotals.map(c => (
            <div key={c.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                <span>{c.emoji} {c.label}</span>
                <span style={{ color: c.color, fontWeight: "800" }}>₵{c.total.toFixed(2)}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "6px", height: "6px" }}>
                <div style={{ background: c.color, width: `${expenses > 0 ? (c.total / expenses) * 100 : 0}%`, height: "100%", borderRadius: "6px", transition: "width 0.5s ease" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── GOALS ────────────────────────────────────────────────────
function GoalsTab({ goals, onAddGoal, onAddSaving }) {
  const [showForm, setShowForm] = useState(false);
  const [gForm, setGForm] = useState({ name: "", target: "", emoji: "🎯" });
  const [addTo, setAddTo] = useState(null);
  const [savAmt, setSavAmt] = useState("");
  const goalEmojis = ["🎯", "💻", "✈️", "🏠", "📱", "🎓", "💼", "🚗"];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div style={{ fontSize: "16px", fontWeight: "800" }}>Savings Goals</div>
        <button onClick={() => setShowForm(s => !s)} style={{ background: `rgba(245,183,49,0.15)`, border: `1px solid rgba(245,183,49,0.3)`, borderRadius: "10px", padding: "8px 16px", color: GOLD, fontWeight: "800", cursor: "pointer", fontSize: "13px", fontFamily: "'Georgia', serif" }}>
          {showForm ? "✕ Cancel" : "+ New Goal"}
        </button>
      </div>
      {showForm && (
        <div style={{ ...card({ marginBottom: "16px", border: `1px solid rgba(245,183,49,0.25)` }) }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
            {goalEmojis.map(e => (
              <button key={e} onClick={() => setGForm(f => ({ ...f, emoji: e }))} style={{ background: gForm.emoji === e ? `rgba(245,183,49,0.2)` : "rgba(255,255,255,0.05)", border: `1px solid ${gForm.emoji === e ? GOLD + "55" : BORDER}`, borderRadius: "10px", padding: "8px", cursor: "pointer", fontSize: "18px" }}>{e}</button>
            ))}
          </div>
          <input value={gForm.name} onChange={e => setGForm(f => ({ ...f, name: e.target.value }))} placeholder="Goal name" style={inp({ marginBottom: "12px" })} />
          <input value={gForm.target} onChange={e => setGForm(f => ({ ...f, target: e.target.value }))} type="number" placeholder="Target amount (₵)" style={inp({ marginBottom: "16px" })} />
          <button onClick={() => { if (gForm.name && gForm.target) { onAddGoal({ id: Date.now(), ...gForm, target: parseFloat(gForm.target), saved: 0 }); setGForm({ name: "", target: "", emoji: "🎯" }); setShowForm(false); } }} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`)}>Create Goal</button>
        </div>
      )}
      {goals.length === 0 && !showForm && <div style={{ textAlign: "center", padding: "40px", color: "rgba(255,255,255,0.2)", fontSize: "13px" }}>No goals yet. Tap &quot;+ New Goal&quot; to create one!</div>}
      {goals.map(g => {
        const pct = g.target > 0 ? Math.min((g.saved / g.target) * 100, 100) : 0;
        return (
          <div key={g.id} style={{ ...card({ marginBottom: "14px", border: `1px solid rgba(245,183,49,0.15)` }) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
              <div>
                <div style={{ fontSize: "22px", marginBottom: "4px" }}>{g.emoji}</div>
                <div style={{ fontSize: "15px", fontWeight: "800" }}>{g.name}</div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>₵{Math.max(g.target - g.saved, 0).toFixed(2)} to go</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: GOLD, fontSize: "22px", fontWeight: "900" }}>₵{g.saved.toFixed(2)}</div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>of ₵{g.target.toFixed(2)}</div>
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "8px", height: "8px", marginBottom: "8px" }}>
              <div style={{ background: `linear-gradient(90deg, ${GOLD}, #fd9644)`, width: `${pct}%`, height: "100%", borderRadius: "8px" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: GOLD, fontWeight: "800", fontSize: "13px" }}>{pct.toFixed(0)}% complete</span>
              <button onClick={() => setAddTo(addTo === g.id ? null : g.id)} style={{ background: `rgba(245,183,49,0.15)`, border: `1px solid rgba(245,183,49,0.3)`, borderRadius: "8px", padding: "6px 14px", color: GOLD, fontWeight: "700", cursor: "pointer", fontSize: "12px", fontFamily: "'Georgia', serif" }}>+ Add</button>
            </div>
            {addTo === g.id && (
              <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
                <input value={savAmt} onChange={e => setSavAmt(e.target.value)} type="number" placeholder="₵ Amount" style={{ flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", padding: "12px", color: "#fff", fontSize: "16px", fontWeight: "700", fontFamily: "'Georgia', serif", outline: "none" }} />
                <button onClick={() => { const a = parseFloat(savAmt); if (a) { onAddSaving(g.id, a); setSavAmt(""); setAddTo(null); } }} style={{ background: GOLD, border: "none", borderRadius: "10px", padding: "12px 18px", color: "#1a1a2e", fontWeight: "800", cursor: "pointer", fontFamily: "'Georgia', serif" }}>Save</button>
                <button onClick={() => { setAddTo(null); setSavAmt(""); }} style={{ background: "rgba(255,255,255,0.07)", border: "none", borderRadius: "10px", padding: "12px", color: "rgba(255,255,255,0.4)", cursor: "pointer" }}>✕</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── AI TIPS ──────────────────────────────────────────────────
function TipsTab({ user, transactions, goals }) {
  const [aiTips, setAiTips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [staticIdx, setStaticIdx] = useState(0);
  const [generated, setGenerated] = useState(false);

  async function generateTips() {
    setLoading(true); setError(null);
    const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
    const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
    const savingsRate = income > 0 ? ((goals.reduce((a, g) => a + g.saved, 0) / income) * 100).toFixed(1) : 0;
    const catBreakdown = CATEGORIES.map(c => ({ category: c.label, total: transactions.filter(t => t.type === "expense" && t.category === c.id).reduce((a, b) => a + b.amount, 0) })).filter(c => c.total > 0);
    const goalsSummary = goals.map(g => ({ name: g.name, target: g.target, saved: g.saved, percent: g.target > 0 ? ((g.saved / g.target) * 100).toFixed(0) + "%" : "0%" }));

    const prompt = `You are a sharp financial coach for The 35 Club — a community of young Ghanaians pursuing financial freedom before age ${user.goalAge}.

Analyze ${user.name}'s data and give 3 personalized, actionable tips. Be direct and Ghana-specific. Reference MoMo, trotro, cedis naturally.

${user.name}'s data:
- Monthly income target: ₵${user.monthlyIncome}
- Total income logged: ₵${income.toFixed(2)}
- Total expenses: ₵${expenses.toFixed(2)}
- Balance: ₵${(income - expenses).toFixed(2)}
- Savings rate: ${savingsRate}%
- Spending: ${catBreakdown.length > 0 ? JSON.stringify(catBreakdown) : "No expenses yet"}
- Goals: ${goalsSummary.length > 0 ? JSON.stringify(goalsSummary) : "No goals yet"}

Return ONLY a valid JSON array with exactly 3 objects: [{"emoji":"...","title":"...","body":"..."}]
No extra text. No markdown. Just the raw JSON array.`;

    try {
      // Calls our secure server route — API key never exposed
      const res = await fetch("/api/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");
      const clean = data.text.replace(/```json|```/g, "").trim();
      setAiTips(JSON.parse(clean));
      setGenerated(true);
    } catch (e) {
      setError("Couldn't generate tips. Try again!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, rgba(245,183,49,0.1), rgba(245,183,49,0.03))`, border: `1px solid rgba(245,183,49,0.3)`, borderRadius: "24px", padding: "24px", marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "16px" }}>
          <div style={{ fontSize: "32px" }}>🤖</div>
          <div>
            <div style={{ color: GOLD, fontWeight: "900", fontSize: "16px" }}>AI Financial Coach</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", marginTop: "3px", lineHeight: 1.5 }}>
              {generated ? "Your personalized insights based on real spending:" : `Tips built around your real numbers, ${user.name}.`}
            </div>
          </div>
        </div>
        {loading && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px", animation: "spin 1s linear infinite", display: "inline-block" }}>⚙️</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Analysing your spending...</div>
          </div>
        )}
        {error && <div style={{ color: RED, fontSize: "13px", marginBottom: "12px" }}>{error}</div>}
        {!loading && aiTips.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "16px" }}>
            {aiTips.map((tip, i) => (
              <div key={i} style={{ background: "rgba(0,0,0,0.3)", border: `1px solid rgba(245,183,49,0.15)`, borderRadius: "16px", padding: "16px" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "24px" }}>{tip.emoji}</span>
                  <div>
                    <div style={{ color: GOLD, fontWeight: "800", fontSize: "14px", marginBottom: "6px" }}>{tip.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", lineHeight: 1.6 }}>{tip.body}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && (
          <button onClick={generateTips} style={btn(`linear-gradient(135deg, ${GOLD}, #fd9644)`, { padding: "16px", fontSize: "15px", color: "#1a1a2e" })}>
            {generated ? "🔄 Regenerate My Tips" : "✨ Generate My Personal Tips"}
          </button>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
        <div style={{ flex: 1, height: "1px", background: BORDER }} />
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "2px", textTransform: "uppercase" }}>35 Club Tips</div>
        <div style={{ flex: 1, height: "1px", background: BORDER }} />
      </div>

      <div style={{ ...card({ marginBottom: "16px" }) }}>
        <div style={{ fontSize: "40px", marginBottom: "14px" }}>{STATIC_TIPS[staticIdx].emoji}</div>
        <div style={{ fontSize: "17px", fontWeight: "900", marginBottom: "10px" }}>{STATIC_TIPS[staticIdx].title}</div>
        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", lineHeight: 1.7 }}>{STATIC_TIPS[staticIdx].body}</div>
      </div>
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <button onClick={() => setStaticIdx(i => (i - 1 + STATIC_TIPS.length) % STATIC_TIPS.length)} style={btn("rgba(255,255,255,0.07)", { flex: 1, padding: "13px" })}>← Prev</button>
        <button onClick={() => setStaticIdx(i => (i + 1) % STATIC_TIPS.length)} style={btn("rgba(255,255,255,0.1)", { flex: 1, padding: "13px" })}>Next →</button>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
        {STATIC_TIPS.map((_, i) => <div key={i} onClick={() => setStaticIdx(i)} style={{ width: i === staticIdx ? "20px" : "6px", height: "6px", borderRadius: "3px", background: i === staticIdx ? GOLD : "rgba(255,255,255,0.15)", cursor: "pointer", transition: "all 0.3s" }} />)}
      </div>
    </div>
  );
}

// ─── PROFILE ──────────────────────────────────────────────────
function ProfileTab({ user, transactions, goals, onReset }) {
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const totalSaved = goals.reduce((a, g) => a + g.saved, 0);
  const score = calcWealthScore(transactions, goals, user.monthlyIncome);
  const label = scoreLabel(score);

  return (
    <div>
      <div style={{ ...card({ textAlign: "center", marginBottom: "14px", background: `linear-gradient(135deg, rgba(245,183,49,0.1), rgba(245,183,49,0.03))`, border: `1px solid rgba(245,183,49,0.2)` }) }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "32px", background: `linear-gradient(135deg, ${GOLD}, #fd9644)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: "26px", fontWeight: "900", color: "#1a1a2e" }}>
          {user.name[0]?.toUpperCase()}
        </div>
        <div style={{ fontSize: "20px", fontWeight: "900" }}>{user.name}</div>
        <div style={{ color: label.color, fontWeight: "700", fontSize: "13px", marginTop: "4px" }}>{label.emoji} {label.text} · Score {score}/100</div>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", marginTop: "4px" }}>Freedom goal: Age {user.goalAge}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
        {[[`₵${user.monthlyIncome.toFixed(0)}`, "Monthly Target", GOLD, "📊"], [`₵${totalSaved.toFixed(2)}`, "Total Saved", GREEN, "🎯"], [`₵${income.toFixed(2)}`, "Total Income", BLUE, "📲"], [`₵${expenses.toFixed(2)}`, "Total Spent", RED, "💸"]].map(([v, l, c, e]) => (
          <div key={l} style={{ background: `${c}11`, border: `1px solid ${c}33`, borderRadius: "16px", padding: "16px" }}>
            <div style={{ fontSize: "16px", marginBottom: "4px" }}>{e}</div>
            <div style={{ fontSize: "18px", fontWeight: "800", color: c }}>{v}</div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>{l}</div>
          </div>
        ))}
      </div>
      <button onClick={() => { if (window.confirm("Reset all data?")) onReset(); }} style={btn("rgba(233,69,96,0.12)", { border: `1px solid rgba(233,69,96,0.3)`, color: RED, fontSize: "13px" })}>
        🗑️ Reset All Data
      </button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────
export default function WealthOS() {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState({ name: "", monthlyIncome: 0, goalAge: 35 });
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([{ id: 1, name: "Emergency Fund", target: 500, saved: 0, emoji: "🛡️" }]);
  const [tab, setTab] = useState("home");
  const [toast, setToast] = useState(null);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(null), 2200); }
  function addTransaction(t) { setTransactions(p => [t, ...p]); showToast(t.type === "income" ? "💚 Income added!" : "🔴 Expense recorded!"); }
  function addGoal(g) { setGoals(p => [...p, g]); showToast("🎯 Goal created!"); }
  function addToGoal(id, amt) { setGoals(p => p.map(g => g.id === id ? { ...g, saved: Math.min(g.saved + amt, g.target) } : g)); showToast("✅ Savings updated!"); }
  function reset() { setTransactions([]); setGoals([{ id: 1, name: "Emergency Fund", target: 500, saved: 0, emoji: "🛡️" }]); setOnboarded(false); }

  if (!onboarded) return <Onboarding onDone={d => { setUser(d); setOnboarded(true); }} />;

  const TABS = [
    { id: "home", emoji: "🏠", label: "Home" },
    { id: "budget", emoji: "💸", label: "Budget" },
    { id: "goals", emoji: "🎯", label: "Goals" },
    { id: "tips", emoji: "🤖", label: "AI Tips" },
    { id: "profile", emoji: "👤", label: "Profile" },
  ];

  return (
    <>
      <Head>
        <title>The 35 Club — Wealth OS</title>
        <meta name="description" content="Your personal financial operating system by The 35 Club" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#07070f" />
        <link rel="manifest" href="/manifest.json" />
      </Head>

      <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Georgia', serif", color: "#fff", paddingBottom: "88px" }}>
        {toast && (
          <div style={{ position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)", background: "rgba(20,20,40,0.97)", border: `1px solid rgba(255,255,255,0.12)`, borderRadius: "20px", padding: "10px 22px", fontSize: "14px", fontWeight: "700", zIndex: 999, backdropFilter: "blur(10px)", whiteSpace: "nowrap" }}>
            {toast}
          </div>
        )}

        <div style={{ background: `linear-gradient(180deg, rgba(245,183,49,0.06) 0%, transparent 100%)`, padding: "20px 20px 0", borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ maxWidth: "420px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "2px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>The 35 Club</div>
              <div style={{ fontSize: "16px", fontWeight: "900", color: GOLD }}>Wealth OS</div>
            </div>
            <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "1px", textAlign: "right" }}>
              Freedom by<br /><span style={{ color: GOLD, fontSize: "14px", fontWeight: "900" }}>Age {user.goalAge}</span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "420px", margin: "0 auto", padding: "20px 16px" }}>
          {tab === "home"    && <HomeTab user={user} transactions={transactions} goals={goals} onQuickAdd={() => setTab("budget")} />}
          {tab === "budget"  && <BudgetTab transactions={transactions} onAdd={addTransaction} />}
          {tab === "goals"   && <GoalsTab goals={goals} onAddGoal={addGoal} onAddSaving={addToGoal} />}
          {tab === "tips"    && <TipsTab user={user} transactions={transactions} goals={goals} />}
          {tab === "profile" && <ProfileTab user={user} transactions={transactions} goals={goals} onReset={reset} />}
        </div>

        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(7,7,15,0.97)", backdropFilter: "blur(20px)", borderTop: `1px solid ${BORDER}`, padding: "10px 0 16px" }}>
          <div style={{ maxWidth: "420px", margin: "0 auto", display: "flex", justifyContent: "space-around" }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", padding: "4px 10px" }}>
                <div style={{ fontSize: "18px" }}>{t.emoji}</div>
                <div style={{ fontSize: "9px", fontWeight: tab === t.id ? "800" : "400", color: tab === t.id ? GOLD : "rgba(255,255,255,0.25)", fontFamily: "'Georgia', serif", letterSpacing: "0.5px", textTransform: "uppercase" }}>{t.label}</div>
                {tab === t.id && <div style={{ width: "16px", height: "2px", background: GOLD, borderRadius: "2px" }} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
