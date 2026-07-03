import { useState } from "react";

const days = [
  {
    day: "MON",date: "Day 1",topic: "Foundations",sections: "Sections 1–3",
    focus: "Definitions, applicability, who the Act covers",
    read: "Sections 1, 2, 3 of DPDP Act 2023",
    do: "List 5 key terms in your own words",
    tool: 'Ask AI: "Explain Data Fiduciary vs Data Processor using Indian startup examples"',
    david: "Set up Google Docs structure for team notes",
    output: "Personal glossary (5 terms minimum)",color: "#4F46E5"
  },
  {
    day: "TUE",date: "Day 2",topic: "Consent",sections: "Sections 4–6",
    focus: "When can you process data? What makes consent valid?",
    read: "Sections 4, 5, 6 — read every illustration",
    do: "Write 3 scenarios: valid consent / invalid consent / no consent needed",
    tool: 'Ask AI: "Give 3 examples of invalid consent under DPDP Act Section 6"',
    david: "Review Day 1 notes, flag errors in Slack",
    output: "3 consent scenarios (your own words)",color: "#7C3AED"
  },
  {
    day: "WED",date: "Day 3",topic: "Obligations",sections: "Sections 7–8",
    focus: "When is consent NOT needed? What must companies do to stay safe?",
    read: "Section 7 (all 9 sub-clauses) + Section 8(1)–(6)",
    do: "List 3 AI tool risks under Section 8(5) for a startup",
    tool: 'Ask AI: "What counts as reasonable security safeguards under DPDP Act Section 8(5)?"',
    david: "Post Day 2 corrections + common mistakes in Slack",
    output: "3 AI security risks identified",color: "#0891B2"
  },
  {
    day: "THU",date: "Day 4",topic: "Children + Rights",sections: "Sections 9–13",
    focus: "Children's data rules (₹200Cr penalty) + what users can demand",
    read: "Section 9 fully + Sections 11, 12, 13",
    do: "Write 5-point checklist: Is an EdTech app Section 9 compliant?",
    tool: 'Ask AI: "What must an EdTech app do to comply with Section 9 of DPDP Act 2023?"',
    david: "Review Day 3 notes, post Thursday Tip in Slack",
    output: "EdTech Section 9 checklist (5 points)",color: "#059669"
  },
  {
    day: "FRI",date: "Day 5",topic: "Penalties + Recap",sections: "Sections 10, 17, 33 + Schedule",
    focus: "Who gets fined, how much, and why",
    read: "Section 10, Section 17, Section 33 + full Schedule (penalty table)",
    do: "From memory: write the DPDP Act in 5 bullet points. Then check notes.",
    tool: 'Ask AI: "Quiz me on DPDP Act 2023 penalties with 5 questions"',
    david: "Grade everyone's one-pager, post feedback before Sunday call",
    output: "One-pager from memory (5 bullets)",color: "#DC2626"
  }
];

const penalties = [
  {v: "Security breach — S.8(5)", p: "₹250 Crore"},
  {v: "Not notifying breach — S.8(6)", p: "₹200 Crore"},
  {v: "Children violations — S.9", p: "₹200 Crore"},
  {v: "Significant Data Fiduciary — S.10", p: "₹150 Crore"},
  {v: "Other violations", p: "₹50 Crore"},
];

const roleWork = [
  {person: "Shamuvel", task: "Build AI Tool Risk Matrix (ChatGPT, Gemini, Copilot → DPDP risk per tool)"},
  {person: "David", task: "Write Answer Key: top 10 client questions + Red Lines doc"},
  {person: "Sujay", task: "Build Google Form questionnaire prototype (30 questions, tagged by DPDP section)"},
  {person: "Christopher", task: "Draft 3 LinkedIn posts + 1 blog intro (800 words) — send to David for review"},
  {person: "Alexander", task: "Build prospect list (50 leads: EdTech/FinTech/HealthTech) + cold outreach draft"},
];

const sundayAgenda = [
  {time: "0:00–0:15", item: "Each person: confidence score (1–10) + one thing still confusing"},
  {time: "0:15–0:45", item: "David: top 3 errors from the week + correct explanations"},
  {time: "0:45–1:15", item: "Show & Tell — each person presents Saturday output (5 min each)"},
  {time: "1:15–1:30", item: "Week 2 decision: ready for ISO 42001? Assign next topics."},
];

const checklist = [
  {person: "All", item: "Read Sections 1–17 + 33 + Schedule of DPDP Act"},
  {person: "All", item: "Personal notes in Google Doc (standard format)"},
  {person: "All", item: "Friday one-pager written from memory"},
  {person: "Shamuvel", item: "AI Tool Risk Matrix complete"},
  {person: "Sujay", item: "30-question audit form prototype live"},
  {person: "Christopher", item: "3 LinkedIn drafts + 1 blog intro ready"},
  {person: "Alexander", item: "50+ prospect list + cold outreach message"},
  {person: "David", item: "Answer Key + Red Lines doc shared"},
  {person: "All", item: "Attended Sunday team call"},
];

const noteFormat = `SECTION [number] — [title]
Plain English: (2–3 sentences, your words, NO copy-paste)
Real Example: (one Indian startup scenario)
Action needed: (what must a startup DO to comply?)
Penalty: (from Schedule, if any)
My question: (flag for David in Slack)`;

const checkinFormat = `Day [X] ✅
Learned: [one sentence]
Confused about: [one thing or "nothing"]
Done: [Yes / Catching up]`;

const slackChannels = [
  {ch: "#dpdp-questions", use: "Tag @David with anything confusing. He responds within 24 hrs."},
  {ch: "#daily-output", use: "Post your Google Doc link each day when notes are done."},
  {ch: "#week1-resources", use: "Drop useful articles, AI prompts, or reference links here."},
  {ch: "#general", use: "Everything else — keep it brief."},
];

const salesResponses = [
  {say: "We'll deal with it later", response: "Later could cost ₹250Cr. Our audit is ₹9,999. That's 0.004% of the potential penalty."},
  {say: "We're a small startup, they won't come after us", response: "The Board acts on user complaints. Your own customers can file against you. Size doesn't matter."},
  {say: "We don't really process sensitive data", response: "Under DPDP Act, a name + email triggers obligations. Most startups are already in scope."},
];

const TAB = ({label, active, onClick}) => (
  <button onClick={onClick} style={{
    padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer",
    fontWeight: 600, fontSize: 12,
    background: active ? "#4F46E5" : "white",
    color: active ? "white" : "#6B7280",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  }}>{label}</button>
);

const Card = ({title, children, bg = "white", titleColor = "#6B7280"}) => (
  <div style={{background: bg, borderRadius: 10, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)"}}>
    {title && <div style={{fontSize: 11, fontWeight: 700, color: titleColor, marginBottom: 8, letterSpacing: 1}}>{title}</div>}
    {children}
  </div>
);

export default function App() {
  const [tab, setTab] = useState("schedule");
  const [dayIdx, setDayIdx] = useState(0);
  const d = days[dayIdx];

  return (
    <div style={{fontFamily: "Inter, sans-serif", maxWidth: 900, margin: "0 auto", padding: 16, background: "#F9FAFB", minHeight: "100vh"}}>

      {/* Header */}
      <div style={{background: "#1E1B4B", borderRadius: 12, padding: "20px 24px", marginBottom: 16, color: "white"}}>
        <div style={{fontSize: 11, letterSpacing: 2, color: "#A5B4FC", marginBottom: 4}}>WEEK 1 STUDY TRACKER</div>
        <div style={{fontSize: 22, fontWeight: 700}}>DPDP Act 2023</div>
        <div style={{fontSize: 13, color: "#C7D2FE", marginTop: 4}}>2–3 hrs/day weekdays · 4–5 hrs Saturday · Team call Sunday</div>
      </div>

      {/* Tabs */}
      <div style={{display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap"}}>
        <TAB label="📅 Daily Plan" active={tab==="schedule"} onClick={()=>setTab("schedule")}/>
        <TAB label="📝 Notes" active={tab==="notes"} onClick={()=>setTab("notes")}/>
        <TAB label="💪 Weekend" active={tab==="weekend"} onClick={()=>setTab("weekend")}/>
        <TAB label="⚠️ Penalties" active={tab==="penalties"} onClick={()=>setTab("penalties")}/>
        <TAB label="✅ Check-in" active={tab==="checkin"} onClick={()=>setTab("checkin")}/>
      </div>

      {/* DAILY PLAN */}
      {tab === "schedule" && (
        <div>
          <div style={{display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap"}}>
            {days.map((day, i) => (
              <button key={i} onClick={()=>setDayIdx(i)} style={{
                padding: "10px 18px", borderRadius: 10, border: "none", cursor: "pointer",
                fontWeight: 700, fontSize: 13,
                background: dayIdx===i ? day.color : "white",
                color: dayIdx===i ? "white" : "#374151",
                boxShadow: "0 1px 4px rgba(0,0,0,0.12)"
              }}>{day.day}</button>
            ))}
          </div>
          <div style={{background: d.color, borderRadius: 12, padding: "16px 20px", marginBottom: 12, color: "white"}}>
            <div style={{fontSize: 11, letterSpacing: 2, opacity: 0.8, marginBottom: 2}}>{d.date} · {d.sections}</div>
            <div style={{fontSize: 20, fontWeight: 700}}>{d.topic}</div>
            <div style={{fontSize: 13, opacity: 0.9, marginTop: 4}}>{d.focus}</div>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10}}>
            <Card title="📖 READ"><div style={{fontSize: 13, color: "#1F2937", lineHeight: 1.5}}>{d.read}</div></Card>
            <Card title="✏️ DO"><div style={{fontSize: 13, color: "#1F2937", lineHeight: 1.5}}>{d.do}</div></Card>
            <Card title="🤖 AI PROMPT" bg="#FFFBEB" titleColor="#92400E"><div style={{fontSize: 12, color: "#78350F", lineHeight: 1.5, fontStyle: "italic"}}>{d.tool}</div></Card>
            <Card title="📦 OUTPUT" bg="#F0FDF4" titleColor="#166534"><div style={{fontSize: 13, color: "#14532D", lineHeight: 1.5}}>{d.output}</div></Card>
          </div>
          <Card title="👨‍💼 DAVID ONLY" bg="#EFF6FF" titleColor="#1E40AF">
            <div style={{fontSize: 13, color: "#1E3A8A"}}>{d.david}</div>
          </Card>
          <div style={{marginTop: 10, background: "#F3F4F6", borderRadius: 8, padding: "10px 16px", display: "flex", justifyContent: "space-between"}}>
            <span style={{fontSize: 12, color: "#6B7280"}}>⏱ Target: 2–3 hours</span>
            <span style={{fontSize: 12, color: "#6B7280"}}>Post check-in on WhatsApp when done</span>
          </div>
        </div>
      )}

      {/* NOTES */}
      {tab === "notes" && (
        <div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 4}}>📝 Note Format — Use for Every Section</div>
            <div style={{fontSize: 13, color: "#6B7280", marginBottom: 12}}>Copy into your Google Doc. Same format for everyone.</div>
            <pre style={{background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, padding: 16, fontSize: 12, color: "#1E293B", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "monospace"}}>{noteFormat}</pre>
          </div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 12}}>📁 Google Docs Folder Structure</div>
            {["📂 DPDP Act 2023 — Master Folder",
              "   └ 📄 Shamuvel — Personal Notes",
              "   └ 📄 Sujay — Personal Notes",
              "   └ 📄 Christopher — Personal Notes",
              "   └ 📄 Alexander — Personal Notes",
              "   └ 📄 David — Answer Key + Red Lines",
              "   └ 📄 TEAM — Master Cheat Sheet (built Sunday)"
            ].map((l,i) => <div key={i} style={{fontSize: 13, color: "#374151", marginBottom: 4, fontFamily: "monospace"}}>{l}</div>)}
          </div>
          <div style={{background: "#FFF7ED", borderRadius: 12, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.08)"}}>
            <div style={{fontSize: 14, fontWeight: 700, color: "#C2410C", marginBottom: 8}}>⚠️ AI Tool Rules</div>
            {["Read the actual Act section FIRST, then use AI to clarify",
              "Never copy-paste AI output — rewrite in your own words",
              "AI can get section numbers wrong — verify against actual text",
              "Questions for David go in Slack (not WhatsApp)",
              "Don't publish any DPDP content without David's review"
            ].map((r,i) => <div key={i} style={{fontSize: 12, color: "#7C2D12", marginBottom: 6, display: "flex", gap: 8}}><span>•</span><span>{r}</span></div>)}
          </div>
        </div>
      )}

      {/* WEEKEND */}
      {tab === "weekend" && (
        <div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12}}>
              <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937"}}>💪 Saturday — Solo Deep Work (4–5 hrs)</div>
              <div style={{fontSize: 11, background: "#FEF3C7", color: "#92400E", padding: "4px 10px", borderRadius: 20, fontWeight: 600}}>No call</div>
            </div>
            {roleWork.map((r,i) => (
              <div key={i} style={{borderLeft: "3px solid #4F46E5", paddingLeft: 12, marginBottom: 14}}>
                <div style={{fontSize: 13, fontWeight: 700, color: "#4F46E5", marginBottom: 4}}>{r.person}</div>
                <div style={{fontSize: 12, color: "#374151", lineHeight: 1.5}}>{r.task}</div>
              </div>
            ))}
          </div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12}}>
              <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937"}}>📞 Sunday — Team Call (90 min max)</div>
              <div style={{fontSize: 11, background: "#DCFCE7", color: "#166534", padding: "4px 10px", borderRadius: 20, fontWeight: 600}}>Everyone required</div>
            </div>
            {sundayAgenda.map((s,i) => (
              <div key={i} style={{display: "flex", gap: 12, marginBottom: 10}}>
                <div style={{fontSize: 11, fontWeight: 700, color: "#6B7280", minWidth: 70}}>{s.time}</div>
                <div style={{fontSize: 13, color: "#374151", lineHeight: 1.5}}>{s.item}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PENALTIES */}
      {tab === "penalties" && (
        <div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 4}}>⚠️ DPDP Act Penalty Table</div>
            <div style={{fontSize: 13, color: "#6B7280", marginBottom: 16}}>Memorize this. It's your most powerful sales tool.</div>
            {penalties.map((p,i) => (
              <div key={i} style={{display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < penalties.length-1 ? "1px solid #F3F4F6" : "none"}}>
                <div style={{fontSize: 13, color: "#374151"}}>{p.v}</div>
                <div style={{fontSize: 14, fontWeight: 700, color: "#DC2626"}}>{p.p}</div>
              </div>
            ))}
          </div>
          <div style={{background: "#FEF2F2", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)"}}>
            <div style={{fontSize: 14, fontWeight: 700, color: "#991B1B", marginBottom: 10}}>💬 Sales Responses</div>
            {salesResponses.map((s,i) => (
              <div key={i} style={{marginBottom: 14}}>
                <div style={{fontSize: 12, fontWeight: 700, color: "#B91C1C", marginBottom: 4}}>Client: "{s.say}"</div>
                <div style={{fontSize: 12, color: "#7F1D1D", lineHeight: 1.5}}>You: {s.response}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CHECK-IN */}
      {tab === "checkin" && (
        <div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 4}}>✅ Daily WhatsApp Check-in</div>
            <div style={{fontSize: 13, color: "#6B7280", marginBottom: 12}}>Copy-paste every evening after studying.</div>
            <pre style={{background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: 16, fontSize: 13, color: "#14532D", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "monospace"}}>{checkinFormat}</pre>
          </div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 12}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 12}}>📊 Slack Channel Guide</div>
            {slackChannels.map((c,i) => (
              <div key={i} style={{display: "flex", gap: 12, marginBottom: 10}}>
                <div style={{fontSize: 12, fontWeight: 700, color: "#4F46E5", minWidth: 160}}>{c.ch}</div>
                <div style={{fontSize: 12, color: "#374151"}}>{c.use}</div>
              </div>
            ))}
          </div>
          <div style={{background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.08)"}}>
            <div style={{fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 12}}>🏁 Week 1 Completion Checklist</div>
            {checklist.map((c,i) => (
              <div key={i} style={{display: "flex", gap: 10, marginBottom: 8, alignItems: "center"}}>
                <div style={{width: 16, height: 16, borderRadius: 4, border: "2px solid #D1D5DB", flexShrink: 0}}/>
                <div><span style={{fontSize: 11, fontWeight: 700, color: "#4F46E5", marginRight: 6}}>{c.person}</span><span style={{fontSize: 12, color: "#374151"}}>{c.item}</span></div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{textAlign: "center", marginTop: 16, fontSize: 11, color: "#9CA3AF"}}>
        WhatsApp = quick pings · Slack = questions & outputs · Google Docs = all notes
      </div>
    </div>
  );
}
