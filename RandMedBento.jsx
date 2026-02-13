import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────── */
const T = {
  bg: "#12181B",
  bgCard: "#171E22",
  bgCardHover: "#1C2428",
  border: "#2A2F32",
  borderHover: "#3A4448",
  sage: "#5F8D83",
  sageLight: "#7AABA0",
  sageDim: "rgba(95,141,131,0.15)",
  rose: "#8C5E5E",
  roseDim: "rgba(140,94,94,0.15)",
  moss: "#7A826D",
  mossDim: "rgba(122,130,109,0.15)",
  terra: "#8C6E53",
  terraDim: "rgba(140,110,83,0.15)",
  white: "#FFFFFF",
  textBody: "#A0A0A0",
  textMuted: "#5A6470",
};

/* ─────────────────────────────────────────
   UTILITY HOOK: intersection observer
───────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─────────────────────────────────────────
   REUSABLE ATOMS
───────────────────────────────────────── */
function Badge({ children, color = T.sage, bg }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 999,
      background: bg || `${color}22`,
      border: `1px solid ${color}44`,
      color, fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
      textTransform: "uppercase",
    }}>
      {children}
    </span>
  );
}

function IconDot({ color }) {
  return (
    <span style={{
      display: "inline-block", width: 6, height: 6, borderRadius: "50%",
      background: color, boxShadow: `0 0 6px ${color}`,
    }} />
  );
}

function Divider({ my = 20 }) {
  return <div style={{ height: 1, background: T.border, margin: `${my}px 0` }} />;
}

function BentoCard({ children, style = {}, className = "", hover = true, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered && hover ? T.bgCardHover : T.bgCard,
        border: `1px solid ${hovered && hover ? T.borderHover : T.border}`,
        borderRadius: 16, padding: 24,
        transition: "background 0.2s, border-color 0.2s, transform 0.2s, box-shadow 0.2s",
        transform: hovered && hover && onClick ? "translateY(-2px)" : "none",
        boxShadow: hovered && hover ? "0 8px 32px rgba(0,0,0,0.4)" : "0 2px 8px rgba(0,0,0,0.2)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────
   SVG ICONS (thin-stroke)
───────────────────────────────────────── */
const Icons = {
  injury: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L8 7H4l3 4-1.5 7L12 15l6.5 3L17 11l3-4h-4z"/>
    </svg>
  ),
  pain: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>
    </svg>
  ),
  ortho: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18L18 6M8 6h10M18 8v10"/>
    </svg>
  ),
  therapy: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4"/><path d="M5 20v-2a7 7 0 0114 0v2"/>
    </svg>
  ),
  auto: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17a2 2 0 104 0M15 17a2 2 0 104 0"/>
    </svg>
  ),
  clinic: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M10 14h4M12 12v4"/>
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0122 16.9z"/>
    </svg>
  ),
  calendar: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  ),
  pin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  clock: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  ),
  arrow: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  star: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>
    </svg>
  ),
  shield: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
};

/* ─────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────── */
function Counter({ value, suffix = "", duration = 1600 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const steps = 40;
    const inc = value / steps;
    let cur = 0;
    const interval = setInterval(() => {
      cur = Math.min(cur + inc, value);
      setCount(Math.round(cur));
      if (cur >= value) clearInterval(interval);
    }, duration / steps);
  }, [inView, value, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─────────────────────────────────────────
   RADIAL PROGRESS
───────────────────────────────────────── */
function RadialProgress({ pct, color, size = 72, stroke = 5, label, sublabel }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={T.border} strokeWidth={stroke} />
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1)" }}
          />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 15, fontWeight: 700, color: T.white,
        }}>
          {pct}%
        </div>
      </div>
      {label && <span style={{ fontSize: 11, color: T.textBody, textAlign: "center", lineHeight: 1.3 }}>{label}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────
   MINI SPARKLINE
───────────────────────────────────────── */
function Sparkline({ data, color, height = 40, width = 120 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon
        points={`0,${height} ${pts} ${width},${height}`}
        fill={`url(#sg-${color.replace("#", "")})`}
      />
    </svg>
  );
}

/* ─────────────────────────────────────────
   SECTION: HERO STAT BENTO TOP ROW
───────────────────────────────────────── */
function HeroStatCard({ value, suffix, label, color, spark, icon }) {
  const [ref, inView] = useInView();
  return (
    <BentoCard ref={ref} style={{ flex: 1, minWidth: 160 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `${color}18`, border: `1px solid ${color}33`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color,
        }}>
          {icon}
        </div>
        <Sparkline data={spark} color={color} width={80} height={32} />
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: T.white, letterSpacing: "-0.03em", lineHeight: 1 }}>
        {inView ? <Counter value={value} suffix={suffix} /> : `0${suffix}`}
      </div>
      <div style={{ fontSize: 12, color: T.textBody, marginTop: 6, fontWeight: 500 }}>{label}</div>
    </BentoCard>
  );
}

/* ─────────────────────────────────────────
   SERVICE CARD
───────────────────────────────────────── */
function ServiceCard({ icon, name, desc, color, badge, urgent }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? `${color}10` : T.bgCard,
        border: `1px solid ${hov ? color + "44" : T.border}`,
        borderRadius: 16, padding: "18px 20px",
        transition: "all 0.22s", cursor: "pointer",
        display: "flex", flexDirection: "column", gap: 10,
      }}
      role="listitem"
      tabIndex={0}
      aria-label={`${name}: ${desc}`}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: `${color}18`, border: `1px solid ${color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color,
        }}>
          {icon}
        </div>
        {urgent && <Badge color="#E07060"><IconDot color="#E07060" /> Same-Day</Badge>}
        {badge && !urgent && <Badge color={color}>{badge}</Badge>}
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: T.white, marginBottom: 4 }}>{name}</div>
        <div style={{ fontSize: 12, color: T.textBody, lineHeight: 1.5 }}>{desc}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color, opacity: hov ? 1 : 0, transition: "opacity 0.2s" }}>
        Learn more {Icons.arrow}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TEAM CARD
───────────────────────────────────────── */
function DoctorCard({ name, title, specialty, initials, color }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 14,
      padding: "12px 0",
      borderBottom: `1px solid ${T.border}`,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${color}20`, border: `1px solid ${color}40`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, fontWeight: 800, color, flexShrink: 0,
        letterSpacing: "-0.02em",
      }}>
        {initials}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: T.white, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
        <div style={{ fontSize: 11, color: T.textBody, marginTop: 2 }}>{title}</div>
      </div>
      <Badge color={color}>{specialty}</Badge>
    </div>
  );
}

/* ─────────────────────────────────────────
   REVIEW CARD
───────────────────────────────────────── */
function ReviewCard({ quote, author, service, rating = 5 }) {
  return (
    <div style={{
      background: T.bgCard, border: `1px solid ${T.border}`,
      borderRadius: 14, padding: 18, display: "flex", flexDirection: "column", gap: 10,
    }}>
      <div style={{ display: "flex", gap: 2, color: T.terra }}>
        {Array.from({ length: rating }).map((_, i) => <span key={i}>{Icons.star}</span>)}
      </div>
      <p style={{ fontSize: 13, color: T.textBody, lineHeight: 1.6, fontStyle: "italic" }}>
        "{quote}"
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: T.white }}>{author}</span>
        <Badge color={T.moss}>{service}</Badge>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   APPOINTMENT FORM CARD
───────────────────────────────────────── */
function AppointmentCard() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", note: "" });
  const [submitted, setSubmitted] = useState(false);
  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 10,
    background: "#0E1316", border: `1px solid ${T.border}`,
    color: T.white, fontSize: 13, outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "inherit", boxSizing: "border-box",
  };
  const labelStyle = { fontSize: 11, color: T.textBody, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 5, display: "block" };

  return (
    <BentoCard hover={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: T.white, letterSpacing: "-0.02em", margin: 0 }}>
            Book an Appointment
          </h3>
          <p style={{ fontSize: 12, color: T.textBody, margin: "4px 0 0" }}>Same-day slots available</p>
        </div>
        <Badge color={T.sage}><IconDot color={T.sage} /> Live</Badge>
      </div>

      {!submitted ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={labelStyle} htmlFor="appt-name">Full Name</label>
              <input
                id="appt-name"
                style={inputStyle}
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                onFocus={e => e.target.style.borderColor = T.sage}
                onBlur={e => e.target.style.borderColor = T.border}
                aria-label="Full name"
              />
            </div>
            <div>
              <label style={labelStyle} htmlFor="appt-phone">Phone Number</label>
              <input
                id="appt-phone"
                style={inputStyle}
                placeholder="(224) 000-0000"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                onFocus={e => e.target.style.borderColor = T.sage}
                onBlur={e => e.target.style.borderColor = T.border}
                aria-label="Phone number"
                type="tel"
              />
            </div>
          </div>
          <div>
            <label style={labelStyle} htmlFor="appt-service">Service Needed</label>
            <select
              id="appt-service"
              style={{ ...inputStyle, appearance: "none" }}
              value={form.service}
              onChange={e => setForm({ ...form, service: e.target.value })}
              onFocus={e => e.target.style.borderColor = T.sage}
              onBlur={e => e.target.style.borderColor = T.border}
              aria-label="Service needed"
            >
              <option value="" style={{ background: "#0E1316" }}>Select a service...</option>
              {["Work Injury Treatment", "Pain Management", "Auto Accident Care", "Orthopedic Care", "Physical Therapy", "Walk-In / Immediate Care"].map(s => (
                <option key={s} value={s} style={{ background: "#0E1316" }}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle} htmlFor="appt-note">Brief Description</label>
            <textarea
              id="appt-note"
              style={{ ...inputStyle, minHeight: 72, resize: "vertical" }}
              placeholder="Describe your concern..."
              value={form.note}
              onChange={e => setForm({ ...form, note: e.target.value })}
              onFocus={e => e.target.style.borderColor = T.sage}
              onBlur={e => e.target.style.borderColor = T.border}
              aria-label="Brief description of concern"
            />
          </div>
          <button
            onClick={() => form.name && form.phone && setSubmitted(true)}
            style={{
              background: T.sage, color: "#000", border: "none",
              borderRadius: 10, padding: "12px 0", fontWeight: 800,
              fontSize: 14, cursor: "pointer", letterSpacing: "-0.01em",
              transition: "background 0.2s, transform 0.1s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
            onMouseEnter={e => e.target.style.background = T.sageLight}
            onMouseLeave={e => e.target.style.background = T.sage}
            onMouseDown={e => e.target.style.transform = "scale(0.98)"}
            onMouseUp={e => e.target.style.transform = "none"}
            aria-label="Submit appointment request"
          >
            {Icons.calendar} Request Appointment
          </button>
          <p style={{ fontSize: 11, color: T.textMuted, textAlign: "center", margin: 0 }}>
            Or call directly: <a href="tel:2247353522" style={{ color: T.sage, textDecoration: "none" }}>(224) 735-3522</a>
          </p>
        </div>
      ) : (
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 12, padding: "28px 0", textAlign: "center",
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            background: T.sageDim, border: `1px solid ${T.sage}44`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: T.sage, fontSize: 22,
          }}>
            ✓
          </div>
          <h4 style={{ fontSize: 16, fontWeight: 800, color: T.white, margin: 0 }}>Request Sent!</h4>
          <p style={{ fontSize: 13, color: T.textBody, margin: 0, lineHeight: 1.5 }}>
            Our team will contact you within <strong style={{ color: T.white }}>2 hours</strong> to confirm your appointment.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", service: "", note: "" }); }}
            style={{
              background: "transparent", border: `1px solid ${T.border}`,
              borderRadius: 8, padding: "8px 20px", color: T.textBody,
              fontSize: 12, cursor: "pointer", transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.borderColor = T.sage; e.target.style.color = T.sage; }}
            onMouseLeave={e => { e.target.style.borderColor = T.border; e.target.style.color = T.textBody; }}
          >
            Book Another
          </button>
        </div>
      )}
    </BentoCard>
  );
}

/* ─────────────────────────────────────────
   COVERAGE BENTO CARD
───────────────────────────────────────── */
function CoverageCard() {
  const items = [
    { label: "Workers' Comp Covered", pct: 100, color: T.sage },
    { label: "Auto Insurance Accepted", pct: 95, color: T.terra },
    { label: "Major Insurers", pct: 88, color: T.rose },
  ];
  return (
    <BentoCard hover={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 800, color: T.white, letterSpacing: "-0.02em", margin: 0 }}>Insurance Coverage</h3>
          <p style={{ fontSize: 11, color: T.textBody, margin: "4px 0 0" }}>No out-of-pocket for workers' comp</p>
        </div>
        <div style={{ color: T.sage }}>{Icons.shield}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end" }}>
        {items.map(({ label, pct, color }) => (
          <RadialProgress key={label} pct={pct} color={color} size={72} label={label} />
        ))}
      </div>
    </BentoCard>
  );
}

/* ─────────────────────────────────────────
   LOCATION CARD
───────────────────────────────────────── */
function LocationCard() {
  return (
    <BentoCard hover={false}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div style={{ color: T.rose }}>{Icons.pin}</div>
        <h3 style={{ fontSize: 14, fontWeight: 800, color: T.white, letterSpacing: "-0.02em", margin: 0 }}>Find Us</h3>
      </div>

      {/* Mini map mockup */}
      <div style={{
        width: "100%", height: 120, borderRadius: 10,
        background: "linear-gradient(135deg, #0E1316 0%, #1A2430 100%)",
        border: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", marginBottom: 16,
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${T.border} 1px, transparent 1px), linear-gradient(90deg, ${T.border} 1px, transparent 1px)`,
          backgroundSize: "20px 20px", opacity: 0.6,
        }} />
        <div style={{
          position: "relative", width: 28, height: 28, borderRadius: "50% 50% 50% 0",
          background: T.rose, transform: "rotate(-45deg)",
          boxShadow: `0 0 20px ${T.rose}88`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff", transform: "rotate(45deg)" }} />
        </div>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at center, transparent 30%, #12181B 100%)",
        }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ color: T.textMuted, marginTop: 1, flexShrink: 0 }}>{Icons.pin}</span>
          <span style={{ fontSize: 12, color: T.textBody, lineHeight: 1.5 }}>1925 E Rand Rd.<br />Arlington Heights, IL 60004</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ color: T.textMuted, flexShrink: 0 }}>{Icons.clock}</span>
          <span style={{ fontSize: 12, color: T.textBody }}>Mon–Fri · 9:00 AM – 5:00 PM</span>
        </div>
      </div>

      <Divider my={14} />
      <a
        href="https://maps.google.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          padding: "9px 0", borderRadius: 8,
          background: "transparent", border: `1px solid ${T.border}`,
          fontSize: 12, fontWeight: 600, color: T.textBody,
          textDecoration: "none", transition: "all 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = T.rose; e.currentTarget.style.color = T.rose; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textBody; }}
        aria-label="Get directions (opens in new tab)"
      >
        Get Directions {Icons.arrow}
      </a>
    </BentoCard>
  );
}

/* ─────────────────────────────────────────
   QUICK ACTIONS
───────────────────────────────────────── */
function QuickActions() {
  const actions = [
    { label: "Call Now", sub: "(224) 735-3522", icon: Icons.phone, color: T.sage, href: "tel:2247353522" },
    { label: "Schedule Online", sub: "Same-day slots", icon: Icons.calendar, color: T.terra, href: "#" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {actions.map(({ label, sub, icon, color, href }) => (
        <a
          key={label}
          href={href}
          style={{
            display: "flex", alignItems: "center", gap: 14,
            background: `${color}12`, border: `1px solid ${color}30`,
            borderRadius: 12, padding: "14px 16px",
            textDecoration: "none", transition: "all 0.2s", cursor: "pointer",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = `${color}20`; e.currentTarget.style.borderColor = `${color}55`; }}
          onMouseLeave={e => { e.currentTarget.style.background = `${color}12`; e.currentTarget.style.borderColor = `${color}30`; }}
          aria-label={`${label}: ${sub}`}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: `${color}20`, border: `1px solid ${color}40`,
            display: "flex", alignItems: "center", justifyContent: "center", color, flexShrink: 0,
          }}>
            {icon}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.white }}>{label}</div>
            <div style={{ fontSize: 11, color: T.textBody, marginTop: 2 }}>{sub}</div>
          </div>
          <div style={{ marginLeft: "auto", color }}>{Icons.arrow}</div>
        </a>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   MARQUEE TRUST BAR
───────────────────────────────────────── */
function TrustMarquee() {
  const items = [
    "✦ Joint Commission Accredited",
    "⬡ Same-Day Work Injury Appointments",
    "★ Workers' Comp Paperwork Handled",
    "◈ All Services Under One Roof",
    "✦ Bilingual Staff — Se Habla Español",
    "⬡ Board-Certified Specialists",
    "★ No Out-of-Pocket for Workers' Comp",
    "◈ Arlington Heights, IL",
  ];
  const doubled = [...items, ...items];

  return (
    <div style={{
      width: "100%", overflow: "hidden",
      background: T.bgCard, borderRadius: 12,
      border: `1px solid ${T.border}`,
      padding: "10px 0",
      position: "relative",
    }}>
      <div style={{
        display: "flex", gap: 40,
        animation: "marqueeScroll 28s linear infinite",
        whiteSpace: "nowrap",
        width: "max-content",
      }}>
        {doubled.map((t, i) => (
          <span key={i} style={{ fontSize: 12, color: T.textBody, fontWeight: 500, flexShrink: 0 }}>
            <span style={{ color: T.sage, marginRight: 6 }}>{t.split(" ")[0]}</span>
            {t.split(" ").slice(1).join(" ")}
          </span>
        ))}
      </div>
      {/* Fade edges */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 60, background: `linear-gradient(to right, ${T.bgCard}, transparent)` }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 60, background: `linear-gradient(to left, ${T.bgCard}, transparent)` }} />
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN APP
───────────────────────────────────────── */
export default function RandMedBento() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; }

        body, #root { background: ${T.bg}; min-height: 100vh; }

        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .bento-page {
          font-family: 'Manrope', system-ui, sans-serif;
          background: ${T.bg};
          min-height: 100vh;
          padding: 0 0 60px;
          color: ${T.white};
          -webkit-font-smoothing: antialiased;
        }

        .main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .stat-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .three-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        @media (min-width: 600px) {
          .stat-row { grid-template-columns: repeat(4, 1fr); }
          .service-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 900px) {
          .service-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (min-width: 1100px) {
          .two-col {
            grid-template-columns: 1fr 340px;
            align-items: start;
          }
          .three-col {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }

        :focus-visible {
          outline: 2px solid ${T.sage};
          outline-offset: 3px;
          border-radius: 8px;
        }

        ::placeholder { color: ${T.textMuted}; }

        select option { background: #0E1316; color: ${T.white}; }

        /* scrollbar */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: ${T.textMuted}; }
      `}</style>

      <div className="bento-page">
        {/* ── NAV ─── */}
        <header
          style={{
            position: "sticky", top: 0, zIndex: 100,
            background: `${T.bg}ee`, backdropFilter: "blur(16px)",
            borderBottom: `1px solid ${T.border}`,
            padding: "0 24px",
          }}
          role="banner"
        >
          <div style={{
            maxWidth: 1280, margin: "0 auto",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            height: 60,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: T.sageDim, border: `1px solid ${T.sage}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 800, color: T.sage, fontFamily: "Manrope, sans-serif",
              }} aria-hidden="true">Rx</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: T.white, letterSpacing: "-0.02em", lineHeight: 1 }}>
                  Rand Medical
                </div>
                <div style={{ fontSize: 10, color: T.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Center
                </div>
              </div>
            </div>

            <nav role="navigation" aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {["Services", "Team", "Insurance", "Locations"].map(item => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontSize: 12, fontWeight: 600, color: T.textBody,
                    textDecoration: "none", padding: "6px 12px", borderRadius: 8,
                    transition: "color 0.2s, background 0.2s",
                    display: "none",
                  }}
                  className="nav-link"
                  onMouseEnter={e => { e.target.style.color = T.white; e.target.style.background = T.bgCard; }}
                  onMouseLeave={e => { e.target.style.color = T.textBody; e.target.style.background = "transparent"; }}
                >
                  {item}
                </a>
              ))}
              <a
                href="tel:2247353522"
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  background: T.sage, color: "#000",
                  borderRadius: 8, padding: "7px 14px",
                  fontSize: 12, fontWeight: 800,
                  textDecoration: "none", transition: "background 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = T.sageLight}
                onMouseLeave={e => e.currentTarget.style.background = T.sage}
                aria-label="Call us at (224) 735-3522"
              >
                {Icons.phone} <span style={{ display: "none" }} className="show-sm">(224) 735-3522</span>
                <span>Call Now</span>
              </a>
            </nav>
          </div>
        </header>

        <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 20px" }}>
          <div className="main-grid">

            {/* ── HERO HEADLINE ─── */}
            <div style={{ animation: "fadeSlideUp 0.6s both" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                <Badge color={T.sage}><IconDot color={T.sage} />Same-Day Available</Badge>
                <Badge color={T.rose}>Arlington Heights, IL</Badge>
                <Badge color={T.terra}>Workers' Comp Specialists</Badge>
              </div>
              <h1 style={{
                fontSize: "clamp(28px, 5vw, 52px)",
                fontWeight: 800, letterSpacing: "-0.03em",
                color: T.white, lineHeight: 1.05, marginBottom: 12,
              }}>
                Expert Injury Care,<br />
                <span style={{ color: T.sage }}>Under One Roof.</span>
              </h1>
              <p style={{
                fontSize: "clamp(13px, 2vw, 16px)",
                color: T.textBody, maxWidth: 600, lineHeight: 1.7, fontWeight: 300,
              }}>
                Pain management, orthopedics, physical therapy & surgery — plus complete
                workers' comp paperwork handling so you can focus on healing.
              </p>
            </div>

            {/* ── TRUST MARQUEE ─── */}
            <TrustMarquee />

            {/* ── STAT CARDS ROW ─── */}
            <div className="stat-row" role="list" aria-label="Key statistics">
              <HeroStatCard value={14} suffix="+" label="Cities Served" color={T.sage}
                spark={[4, 6, 5, 8, 7, 10, 9, 11, 13, 14]} icon={Icons.pin} />
              <HeroStatCard value={5} suffix="" label="Specialists" color={T.terra}
                spark={[1, 2, 2, 3, 3, 4, 4, 4, 5, 5]} icon={Icons.therapy} />
              <HeroStatCard value={100} suffix="%" label="Workers' Comp Covered" color={T.moss}
                spark={[80, 85, 90, 88, 92, 95, 98, 99, 100, 100]} icon={Icons.shield} />
              <HeroStatCard value={24} suffix="hr" label="Response Time" color={T.rose}
                spark={[48, 40, 36, 30, 28, 26, 24, 24, 24, 24]} icon={Icons.clock} />
            </div>

            {/* ── SERVICES + SIDEBAR ─── */}
            <div className="two-col">
              {/* Services grid */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>
                    Core Services
                  </h2>
                  <Badge color={T.moss}>6 Specialties</Badge>
                </div>
                <div className="service-grid" role="list" aria-label="Medical services">
                  <ServiceCard icon={Icons.injury} name="Work Injury Treatment" color={T.sage}
                    desc="Same-day appointments for all workplace injuries. We handle workers' comp paperwork end-to-end." urgent />
                  <ServiceCard icon={Icons.auto} name="Auto Accident Care" color={T.rose}
                    desc="Comprehensive evaluation and treatment for crash injuries with full documentation support." urgent />
                  <ServiceCard icon={Icons.pain} name="Pain Management" color={T.terra}
                    desc="Epidural injections, nerve blocks, radiofrequency ablation, and interventional procedures." badge="Specialist" />
                  <ServiceCard icon={Icons.ortho} name="Orthopedic Care" color={T.moss}
                    desc="Board-certified surgeons for surgical and non-surgical musculoskeletal treatment." badge="Surgery" />
                  <ServiceCard icon={Icons.therapy} name="Physical Therapy" color={T.sage}
                    desc="On-site rehabilitation to restore function, reduce pain, and prevent re-injury." badge="On-Site" />
                  <ServiceCard icon={Icons.clinic} name="Immediate Care Clinic" color={T.terra}
                    desc="Walk-in clinic for non-life-threatening conditions — no appointment needed." urgent />
                </div>
              </div>

              {/* Sidebar */}
              <div className="sidebar">
                <AppointmentCard />
                <QuickActions />
                <LocationCard />
              </div>
            </div>

            {/* ── TEAM + COVERAGE + REVIEWS ─── */}
            <div className="three-col">

              {/* Team */}
              <BentoCard hover={false}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <h2 style={{ fontSize: 15, fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>Medical Team</h2>
                  <Badge color={T.moss}>Board-Certified</Badge>
                </div>
                <p style={{ fontSize: 11, color: T.textBody, marginBottom: 12 }}>Specialists across every discipline</p>
                <div role="list" aria-label="Medical team">
                  <DoctorCard name="Dr. Krishna C. Chunduri" title="Chief Doctor · Pain Management" specialty="Pain" initials="KC" color={T.sage} />
                  <DoctorCard name="Dr. Attila A. Katona" title="Internal Medicine" specialty="Internal" initials="AK" color={T.terra} />
                  <DoctorCard name="Dr. Christos S. Giannoulias" title="Orthopedic Surgeon" specialty="Ortho" initials="CG" color={T.moss} />
                  <DoctorCard name="Dr. Thomas Poepping" title="Orthopedic Surgeon" specialty="Ortho" initials="TP" color={T.rose} />
                  <div style={{ paddingTop: 12 }}>
                    <DoctorCard name="Sheila Lynn Delizo" title="FNP-C · Family Nurse Practitioner" specialty="FNP" initials="SD" color={T.terra} />
                  </div>
                </div>
              </BentoCard>

              {/* Coverage */}
              <CoverageCard />

              {/* Reviews */}
              <BentoCard hover={false}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h2 style={{ fontSize: 15, fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>Patient Reviews</h2>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: T.terra }}>{Icons.star}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: T.white }}>4.9</span>
                    <span style={{ fontSize: 11, color: T.textBody }}>/5</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <ReviewCard
                    quote="Got seen same day after my work injury. They handled all my workers' comp paperwork — I didn't have to do anything."
                    author="Miguel R."
                    service="Work Injury"
                  />
                  <ReviewCard
                    quote="After my car accident I was confused about what to do. The team here made it so easy and the documentation was perfect for my case."
                    author="Sarah T."
                    service="Auto Accident"
                  />
                  <ReviewCard
                    quote="Dr. Chunduri's pain management treatment changed my life. Three years of back pain finally managed."
                    author="James L."
                    service="Pain Mgmt"
                  />
                </div>
              </BentoCard>
            </div>

            {/* ── DIFFERENTIATORS BANNER ─── */}
            <BentoCard hover={false} style={{ background: `linear-gradient(135deg, ${T.sage}14 0%, ${T.bgCard} 100%)` }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: T.white, marginBottom: 6 }}>
                    Why Choose Rand Medical?
                  </h2>
                  <p style={{ fontSize: 13, color: T.textBody, maxWidth: 400, lineHeight: 1.6 }}>
                    Everything you need from diagnosis to surgery to rehab — in one place.
                  </p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, flex: 1, minWidth: 280 }}>
                  {[
                    { text: "Same-day appointments", color: T.sage },
                    { text: "All workers' comp paperwork handled", color: T.sage },
                    { text: "No out-of-pocket for workers' comp", color: T.moss },
                    { text: "On-site X-ray, lab & surgery center", color: T.terra },
                    { text: "Joint Commission accredited facility", color: T.terra },
                    { text: "Bilingual staff — Se habla Español", color: T.rose },
                  ].map(({ text, color }) => (
                    <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: "50%",
                        background: `${color}20`, border: `1px solid ${color}40`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color, flexShrink: 0, marginTop: 1,
                      }}>
                        {Icons.check}
                      </div>
                      <span style={{ fontSize: 13, color: T.textBody, lineHeight: 1.4 }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>

          </div>
        </main>

        {/* ── FOOTER ─── */}
        <footer
          style={{
            borderTop: `1px solid ${T.border}`,
            background: T.bgCard,
            padding: "24px 20px",
            marginTop: 8,
          }}
          role="contentinfo"
        >
          <div style={{
            maxWidth: 1280, margin: "0 auto",
            display: "flex", flexWrap: "wrap",
            gap: 16, alignItems: "center", justifyContent: "space-between",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: T.white, marginBottom: 4 }}>Rand Medical Center</div>
              <div style={{ fontSize: 12, color: T.textMuted }}>1925 E Rand Rd. Arlington Heights, IL 60004</div>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="tel:2247353522" style={{ fontSize: 12, color: T.sage, textDecoration: "none" }}>(224) 735-3522</a>
              <a href="#" style={{ fontSize: 12, color: T.textMuted, textDecoration: "none" }}>Privacy Policy</a>
              <a href="#" style={{ fontSize: 12, color: T.textMuted, textDecoration: "none" }}>Terms of Service</a>
            </div>
            <div style={{ fontSize: 11, color: T.textMuted }}>© 2025 Rand Medical Center · Joint Commission Accredited</div>
          </div>
        </footer>
      </div>
    </>
  );
}
