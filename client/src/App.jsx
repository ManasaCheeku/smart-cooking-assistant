import { useState, useEffect } from "react";

// ── Design tokens ──────────────────────────────────────────────────────────
const COLORS = {
  linen: "#F7F3ED",
  saffron: "#E8A020",
  basil: "#2D5A3D",
  basilLight: "#4A8560",
  brick: "#C0422A",
  cream: "#EDE7DC",
  ink: "#1C1A17",
  muted: "#7A6F62",
  border: "#D9CEBF",
  white: "#FFFFFF",
  alertBg: "#FFF4E0",
  alertBorder: "#E8A020",
  errorBg: "#FDF0EE",
  errorBorder: "#C0422A",
  successBg: "#EAF4EC",
  successBorder: "#2D5A3D",
};

const STEP_LABELS = ["Who are you?", "Your Diet", "Allergies", "Meals", "Preferences", "Constraints"];

const DIETARY = ["Vegetarian", "Non-Vegetarian", "Vegan", "Jain"];
const ALLERGY_OPTS = ["Milk", "Peanut", "Egg", "Seafood", "Gluten"];
const MEAL_OPTS = ["Breakfast", "Lunch", "Snacks", "Dinner"];
const PREF_OPTS = ["High Protein", "Weight Loss", "Fruits Only", "Vegetables Only", "Balanced Diet"];

function Tag({ label, selected, onClick, color = "basil" }) {
  const bg = selected ? (color === "brick" ? COLORS.brick : COLORS.basil) : COLORS.white;
  const txt = selected ? COLORS.white : COLORS.ink;
  const border = color === "brick" ? COLORS.brick : COLORS.basil;
  return (
    <button
      onClick={onClick}
      type="button"
      style={{
        background: bg, color: txt,
        border: `1.5px solid ${selected ? border : COLORS.border}`,
        borderRadius: 8, padding: "8px 16px",
        cursor: "pointer", fontSize: 14, fontWeight: 500,
        transition: "all 0.15s", margin: "4px",
        fontFamily: "inherit",
      }}
    >{label}</button>
  );
}

function Input({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "10px 14px", fontSize: 15,
          border: `1.5px solid ${COLORS.border}`, borderRadius: 8,
          background: COLORS.white, color: COLORS.ink,
          fontFamily: "inherit", outline: "none", boxSizing: "border-box",
        }}
      />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontSize: 13, fontWeight: 700, color: COLORS.basil, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{title}</h3>
      {children}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: COLORS.white, borderRadius: 12,
      border: `1px solid ${COLORS.border}`,
      padding: 20, marginBottom: 16, ...style
    }}>{children}</div>
  );
}

function Alert({ type = "info", children }) {
  const map = {
    info: { bg: COLORS.alertBg, border: COLORS.alertBorder, icon: "⚠️" },
    error: { bg: COLORS.errorBg, border: COLORS.errorBorder, icon: "🚫" },
    success: { bg: COLORS.successBg, border: COLORS.successBorder, icon: "✅" },
  };
  const { bg, border, icon } = map[type];
  return (
    <div style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 8, padding: "10px 14px", marginBottom: 12, fontSize: 14, display: "flex", gap: 8 }}>
      <span>{icon}</span><span>{children}</span>
    </div>
  );
}

function GroceryTag({ item, purchased, onToggle }) {
  return (
    <button onClick={onToggle} style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      background: purchased ? COLORS.successBg : COLORS.cream, 
      border: `1px solid ${purchased ? COLORS.successBorder : COLORS.border}`,
      borderRadius: 20, padding: "5px 13px", fontSize: 13,
      fontWeight: 500, margin: "3px", color: purchased ? COLORS.muted : COLORS.ink,
      boxShadow: purchased ? "none" : "1px 1px 0 rgba(0,0,0,0.06)",
      cursor: "pointer", transition: "all 0.2s ease",
      textDecoration: purchased ? "line-through" : "none",
      fontFamily: "inherit"
    }}>
      {purchased ? "✅" : "🛒"} {item}
    </button>
  );
}

function TodoItem({ step, done, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        padding: "10px 14px", borderRadius: 8, cursor: "pointer",
        background: done ? COLORS.successBg : COLORS.white,
        border: `1px solid ${done ? COLORS.successBorder : COLORS.border}`,
        marginBottom: 8, transition: "all 0.15s",
      }}
    >
      <span style={{ fontSize: 18, marginTop: 1 }}>{done ? "✅" : "⬜"}</span>
      <span style={{ fontSize: 14, color: done ? COLORS.muted : COLORS.ink, textDecoration: done ? "line-through" : "none", flex: 1 }}>{step}</span>
    </div>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
export default function CookingApp() {
  const [step, setStep] = useState(0);
  
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem('cooking-app-form');
    return saved ? JSON.parse(saved) : {
      name: "", age: "",
      diet: "", allergies: [], customAllergy: "",
      meals: [], preferences: [],
      budget: "", availableIngredients: "", cookingTime: "",
    };
  });

  const [persistentGrocery, setPersistentGrocery] = useState(() => {
    const saved = localStorage.getItem('cooking-app-grocery');
    return saved ? JSON.parse(saved) : [];
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem('cooking-app-form', JSON.stringify(form));
  }, [form]);

  useEffect(() => {
    localStorage.setItem('cooking-app-grocery', JSON.stringify(persistentGrocery));
  }, [persistentGrocery]);

  const toggle = (field, val) => {
    setForm(f => ({
      ...f,
      [field]: f[field].includes(val) ? f[field].filter(x => x !== val) : [...f[field], val],
    }));
  };

  const toggleGroceryItem = (itemText) => {
    setPersistentGrocery(prev => prev.map(g => 
      g.item === itemText ? { ...g, purchased: !g.purchased } : g
    ));
  };

  const canNext = () => {
    if (step === 0) return form.name.trim() && form.age;
    if (step === 1) return !!form.diet;
    if (step === 3) return form.meals.length > 0;
    if (step === 4) return form.preferences.length > 0;
    return true;
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    try {
      const allAllergies = [...form.allergies];
      if (form.customAllergy) {
        allAllergies.push(...form.customAllergy.split(',').map(a => a.trim()));
      }

      const payload = {
        name: form.name,
        age: form.age,
        diet: form.diet,
        allergies: allAllergies,
        meals: form.meals,
        preferences: form.preferences,
        budget: form.budget,
        availableIngredients: form.availableIngredients,
        cookingTime: form.cookingTime
      };

      const res = await fetch("http://localhost:3001/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate plan");
      
      setResult(data);
      setTodos(data.cookingTodoList?.map(s => ({ text: s, done: false })) || []);
      
      // Update persistent grocery list with new items
      if (data.groceryList && data.groceryList.length > 0) {
        setPersistentGrocery(prev => {
          const updated = [...prev];
          data.groceryList.forEach(item => {
            if (!updated.some(g => g.item === item)) {
              updated.push({ item, purchased: false });
            }
          });
          return updated;
        });
      }

      setStep(6);
    } catch (e) {
      setError(e.message || "Failed to generate meal plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = i => setTodos(ts => ts.map((t, idx) => idx === i ? { ...t, done: !t.done } : t));
  const donePct = todos.length ? Math.round((todos.filter(t => t.done).length / todos.length) * 100) : 0;

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={{ background: COLORS.linen, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: COLORS.ink }}>
      {/* Header */}
      <div style={{ background: COLORS.basil, padding: "18px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 28 }}>🍳</span>
        <div>
          <div style={{ color: COLORS.saffron, fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>KitchenAI</div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}>Your personal meal planner</div>
        </div>
        {step === 6 && (
          <button onClick={() => { setStep(0); setResult(null); }}
            style={{ marginLeft: "auto", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", color: COLORS.white, padding: "7px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            ↩ Edit Preferences
          </button>
        )}
      </div>

      <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 16px" }}>
        {/* Progress */}
        {step < 6 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.basil }}>{STEP_LABELS[step]}</span>
              <span style={{ fontSize: 12, color: COLORS.muted }}>Step {step + 1} of {STEP_LABELS.length}</span>
            </div>
            <div style={{ height: 4, background: COLORS.border, borderRadius: 4 }}>
              <div style={{ height: "100%", background: COLORS.saffron, borderRadius: 4, width: `${((step + 1) / STEP_LABELS.length) * 100}%`, transition: "width 0.3s" }} />
            </div>
          </div>
        )}

        {/* Step 0: Registration */}
        {step === 0 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Welcome! 👋</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Let's personalize your meal experience</div>
            <Input label="Your Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="e.g. Priya" />
            <Input label="Your Age" type="number" value={form.age} onChange={v => setForm(f => ({ ...f, age: v }))} placeholder="e.g. 28" />
          </Card>
        )}

        {/* Step 1: Diet */}
        {step === 1 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Dietary Preference</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>We'll strictly respect your choice</div>
            {DIETARY.map(d => (
              <div key={d} onClick={() => setForm(f => ({ ...f, diet: d }))}
                style={{
                  padding: "14px 18px", borderRadius: 10, marginBottom: 10, cursor: "pointer",
                  border: `2px solid ${form.diet === d ? COLORS.basil : COLORS.border}`,
                  background: form.diet === d ? COLORS.successBg : COLORS.white,
                  display: "flex", alignItems: "center", gap: 12, transition: "all 0.15s",
                }}>
                <span style={{ fontSize: 20 }}>{d === "Vegetarian" ? "🥦" : d === "Non-Vegetarian" ? "🍗" : d === "Vegan" ? "🌱" : "🙏"}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{d}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>
                    {d === "Vegetarian" && "No meat, fish, seafood, or eggs"}
                    {d === "Non-Vegetarian" && "All foods including meat & seafood"}
                    {d === "Vegan" && "No animal products of any kind"}
                    {d === "Jain" && "No root vegetables, no meat or eggs"}
                  </div>
                </div>
                {form.diet === d && <span style={{ marginLeft: "auto", color: COLORS.basil, fontSize: 18 }}>✓</span>}
              </div>
            ))}
          </Card>
        )}

        {/* Step 2: Allergies */}
        {step === 2 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Allergies</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Optional — we'll exclude these completely</div>
            <Section title="Common Allergens">
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {ALLERGY_OPTS.map(a => (
                  <Tag key={a} label={a} selected={form.allergies.includes(a)} onClick={() => toggle("allergies", a)} color="brick" />
                ))}
              </div>
            </Section>
            <Input label="Custom Allergy (optional)" value={form.customAllergy} onChange={v => setForm(f => ({ ...f, customAllergy: v }))} placeholder="e.g. Soy, Mustard" />
            {form.allergies.length === 0 && !form.customAllergy && (
              <Alert type="info">No allergies selected — we'll include all safe ingredients for your diet.</Alert>
            )}
          </Card>
        )}

        {/* Step 3: Meals */}
        {step === 3 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Select Your Meals</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Pick which meals you'd like planned today</div>
            {MEAL_OPTS.map(m => {
              const icons = { Breakfast: "🌅", Lunch: "☀️", Snacks: "🍎", Dinner: "🌙" };
              const sel = form.meals.includes(m);
              return (
                <div key={m} onClick={() => toggle("meals", m)}
                  style={{
                    padding: "14px 18px", borderRadius: 10, marginBottom: 10, cursor: "pointer",
                    border: `2px solid ${sel ? COLORS.saffron : COLORS.border}`,
                    background: sel ? COLORS.alertBg : COLORS.white,
                    display: "flex", alignItems: "center", gap: 12, transition: "all 0.15s",
                  }}>
                  <span style={{ fontSize: 22 }}>{icons[m]}</span>
                  <span style={{ fontWeight: 600 }}>{m}</span>
                  {sel && <span style={{ marginLeft: "auto", color: COLORS.saffron, fontSize: 18 }}>✓</span>}
                </div>
              );
            })}
          </Card>
        )}

        {/* Step 4: Preferences */}
        {step === 4 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Meal Preferences</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Choose one or more goals</div>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {PREF_OPTS.map(p => (
                <Tag key={p} label={p} selected={form.preferences.includes(p)} onClick={() => toggle("preferences", p)} />
              ))}
            </div>
          </Card>
        )}

        {/* Step 5: Constraints */}
        {step === 5 && (
          <Card>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Daily Constraints</div>
            <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Help us plan within your limits</div>
            <Input label="Budget (₹, optional)" type="number" value={form.budget} onChange={v => setForm(f => ({ ...f, budget: v }))} placeholder="e.g. 300" />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Available Ingredients (optional)</label>
              <textarea value={form.availableIngredients} onChange={e => setForm(f => ({ ...f, availableIngredients: e.target.value }))}
                placeholder="e.g. rice, tomato, onion, lentils, ginger"
                rows={3}
                style={{ width: "100%", padding: "10px 14px", fontSize: 15, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white, color: COLORS.ink, fontFamily: "inherit", outline: "none", boxSizing: "border-box", resize: "vertical" }} />
            </div>
            <Input label="Cooking Time Available (minutes)" type="number" value={form.cookingTime} onChange={v => setForm(f => ({ ...f, cookingTime: v }))} placeholder="e.g. 45" />

            {error && <Alert type="error">{error}</Alert>}

            <button onClick={generate} disabled={loading}
              style={{
                width: "100%", padding: "14px", background: loading ? COLORS.muted : COLORS.basil,
                color: COLORS.white, border: "none", borderRadius: 10, fontSize: 16,
                fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginTop: 8,
                fontFamily: "inherit", letterSpacing: "0.01em",
              }}>
              {loading ? "🍳 Generating your meal plan..." : "✨ Generate My Meal Plan"}
            </button>
          </Card>
        )}

        {/* Step 6: Results Dashboard */}
        {step === 6 && result && (
          <div>
            {/* Welcome banner */}
            <div style={{ background: COLORS.basil, borderRadius: 12, padding: "18px 20px", marginBottom: 20, color: COLORS.white }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>🎉 {form.name}'s Meal Plan is Ready!</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{form.diet} · {form.preferences.join(", ")} · {form.meals.join(", ")}</div>
              {result.estimatedTotalCost && <div style={{ marginTop: 10, background: "rgba(255,255,255,0.12)", borderRadius: 8, padding: "8px 14px", display: "inline-block", fontSize: 14, fontWeight: 600 }}>💰 Est. Total: {result.estimatedTotalCost}</div>}
            </div>

            {/* Alerts */}
            {result.alerts?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                {result.alerts.map((a, i) => {
                  const type = a.includes("exceeds") ? "error" : "success";
                  return <Alert key={i} type={type}>{a}</Alert>;
                })}
              </div>
            )}
            {result.missingIngredients?.length > 0 && (
              <Alert type="info">Missing {result.missingIngredients.length} ingredient(s): {result.missingIngredients.join(", ")}. Added to your persistent grocery list!</Alert>
            )}

            {/* Meal Plan */}
            <Card style={{ borderLeft: `4px solid ${COLORS.saffron}` }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: COLORS.ink }}>🍽️ Your Meal Plan</h2>
              {["breakfast", "lunch", "snacks", "dinner"].map(meal => {
                const data = result.mealPlan?.[meal];
                if (!data) return null;
                const icons = { breakfast: "🌅", lunch: "☀️", snacks: "🍎", dinner: "🌙" };
                return (
                  <div key={meal} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${COLORS.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span>{icons[meal]}</span>
                        <div>
                          <div style={{ fontWeight: 700, textTransform: "capitalize" }}>{meal}</div>
                          <div style={{ fontWeight: 600, color: COLORS.basil, fontSize: 15 }}>{data.name}</div>
                        </div>
                      </div>
                      {data.estimatedCost && <span style={{ fontSize: 12, background: COLORS.cream, padding: "3px 10px", borderRadius: 20, color: COLORS.muted, fontWeight: 600 }}>{data.estimatedCost}</span>}
                    </div>
                    {data.description && <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 6, paddingLeft: 28 }}>{data.description}</div>}
                  </div>
                );
              })}
              {Object.values(result.mealPlan).every(m => !m) && (
                <p style={{color: COLORS.muted, fontSize: 14}}>No meals found matching your strict dietary constraints. Try adjusting allergies or time limits.</p>
              )}
            </Card>

            {/* Nutrition */}
            {result.nutritionSummary && (
              <Card style={{ background: COLORS.successBg, borderLeft: `4px solid ${COLORS.basil}` }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.basil, marginBottom: 4 }}>🥗 NUTRITION SUMMARY</div>
                <div style={{ fontSize: 14 }}>{result.nutritionSummary}</div>
              </Card>
            )}

            {/* Ingredients */}
            <Card>
              <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>🥕 Ingredients Needed</h2>
              <Section title="Required">
                <div style={{ display: "flex", flexWrap: "wrap" }}>
                  {result.ingredientsRequired?.map(ing => (
                    <span key={ing} style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: "4px 12px", fontSize: 13, margin: 3, textTransform: 'capitalize' }}>{ing}</span>
                  ))}
                  {result.ingredientsRequired?.length === 0 && <span style={{fontSize: 13, color: COLORS.muted}}>None</span>}
                </div>
              </Section>
              {result.availableIngredients?.length > 0 && (
                <Section title="✅ You Already Have">
                  <div style={{ display: "flex", flexWrap: "wrap" }}>
                    {result.availableIngredients.map(ing => (
                      <span key={ing} style={{ background: COLORS.successBg, border: `1px solid ${COLORS.successBorder}`, borderRadius: 20, padding: "4px 12px", fontSize: 13, margin: 3, color: COLORS.basil, textTransform: 'capitalize' }}>{ing}</span>
                    ))}
                  </div>
                </Section>
              )}
            </Card>

            {/* Persistent Grocery List */}
            <Card style={{ borderLeft: `4px solid ${COLORS.brick}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <h2 style={{ fontSize: 16, fontWeight: 700 }}>🛒 Persistent Grocery List</h2>
                <span style={{ fontSize: 12, color: COLORS.muted }}>Saves automatically</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {persistentGrocery.length > 0 ? persistentGrocery.map(g => (
                  <GroceryTag 
                    key={g.item} 
                    item={g.item} 
                    purchased={g.purchased}
                    onToggle={() => toggleGroceryItem(g.item)} 
                  />
                )) : (
                  <span style={{ fontSize: 13, color: COLORS.muted }}>No items in grocery list.</span>
                )}
              </div>
            </Card>

            {/* Substitutions */}
            {result.substitutions?.length > 0 && (
              <Card>
                <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>🔄 Smart Substitutions</h2>
                {result.substitutions.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10, padding: "10px", background: COLORS.linen, borderRadius: 8 }}>
                    <span style={{ fontSize: 16 }}>🔁</span>
                    <div>
                      <div style={{ fontSize: 14, textTransform: 'capitalize' }}><span style={{ textDecoration: "line-through", color: COLORS.muted }}>{s.original}</span> → <span style={{ fontWeight: 600, color: COLORS.basil }}>{s.substitute}</span></div>
                      {s.reason && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{s.reason}</div>}
                    </div>
                  </div>
                ))}
              </Card>
            )}

            {/* Cooking To-Do List */}
            {todos.length > 0 && (
              <Card>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>📋 Cooking To-Do List</h2>
                  <span style={{ fontSize: 13, color: COLORS.muted }}>{todos.filter(t => t.done).length}/{todos.length} done</span>
                </div>
                {/* Progress bar */}
                <div style={{ height: 6, background: COLORS.border, borderRadius: 4, marginBottom: 16 }}>
                  <div style={{ height: "100%", background: COLORS.saffron, borderRadius: 4, width: `${donePct}%`, transition: "width 0.3s" }} />
                </div>
                {todos.map((t, i) => <TodoItem key={i} step={t.text} done={t.done} onToggle={() => toggleTodo(i)} />)}
                {donePct === 100 && <Alert type="success">All cooking steps complete! Enjoy your meal 🎉</Alert>}
              </Card>
            )}
          </div>
        )}

        {/* Navigation */}
        {step < 6 && (
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)}
                style={{ flex: 1, padding: "12px", background: COLORS.white, border: `1.5px solid ${COLORS.border}`, borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", color: COLORS.ink }}>
                ← Back
              </button>
            )}
            {step < 5 && (
              <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                style={{ flex: 2, padding: "12px", background: canNext() ? COLORS.basil : COLORS.border, color: canNext() ? COLORS.white : COLORS.muted, border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: canNext() ? "pointer" : "not-allowed", fontFamily: "inherit" }}>
                Continue →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
