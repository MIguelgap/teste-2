:root {
  --background: #08111f;
  --surface: #111827;
  --surface-light: #1f2937;
  --text: #f8fafc;
  --muted: #94a3b8;
  --primary: #38bdf8;
  --accent: #22c55e;
  --danger: #fb7185;
  --border: rgba(255, 255, 255, 0.12);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at top left, rgba(56, 189, 248, 0.25), transparent 34rem),
    radial-gradient(circle at top right, rgba(34, 197, 94, 0.14), transparent 28rem),
    var(--background);
}

.hero {
  min-height: 78vh;
  padding: 24px clamp(20px, 6vw, 90px);
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 14px 20px;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(10px);
}

nav strong {
  color: var(--text);
}

.hero-content {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 50px;
  align-items: center;
  padding-top: 92px;
}

.tag {
  width: fit-content;
  padding: 8px 13px;
  color: #bae6fd;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 999px;
  font-weight: 700;
}

h1 {
  font-size: clamp(42px, 7vw, 84px);
  line-height: 0.95;
  margin: 18px 0;
}

h2 {
  margin-top: 0;
}

.hero p {
  max-width: 740px;
  color: var(--muted);
  font-size: 1.12rem;
  line-height: 1.7;
}

.button,
button {
  border: none;
  color: #06111f;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  padding: 14px 20px;
  border-radius: 14px;
  font-weight: 800;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  box-shadow: 0 20px 50px rgba(56, 189, 248, 0.18);
}

.cpu-card {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 310px;
  border: 1px solid var(--border);
  border-radius: 30px;
  background: linear-gradient(145deg, rgba(17, 24, 39, 0.9), rgba(31, 41, 55, 0.72));
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.cpu-card::before {
  content: "";
  position: absolute;
  inset: -40%;
  background: conic-gradient(from 180deg, transparent, rgba(56, 189, 248, 0.42), transparent);
  animation: spin 7s linear infinite;
}

.cpu-core {
  position: relative;
  display: grid;
  place-items: center;
  width: 170px;
  height: 170px;
  border-radius: 28px;
  background: #020617;
  border: 2px solid rgba(56, 189, 248, 0.55);
  font-size: 2.4rem;
  font-weight: 900;
  letter-spacing: 4px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

main {
  padding: 0 clamp(20px, 6vw, 90px) 50px;
}

.panel {
  border: 1px solid var(--border);
  background: rgba(15, 23, 42, 0.75);
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.25);
}

.panel-title {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: start;
}

.panel-title p,
.muted {
  color: var(--muted);
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: end;
}

label {
  color: var(--muted);
  font-weight: 700;
  display: grid;
  gap: 8px;
}

select,
input {
  min-width: 180px;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 13px 14px;
  color: var(--text);
  background: var(--surface-light);
  outline: none;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.process-list {
  display: grid;
  gap: 12px;
}

.process {
  display: grid;
  grid-template-columns: 12px 1fr;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--border);
  background: rgba(31, 41, 55, 0.7);
  border-radius: 16px;
}

.process-color {
  width: 12px;
  height: 100%;
  border-radius: 999px;
}

.process strong {
  display: block;
}

.process span,
.summary span {
  color: var(--muted);
  font-size: 0.92rem;
}

.summary {
  display: grid;
  gap: 12px;
}

.metric {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px;
  background: rgba(31, 41, 55, 0.62);
  border: 1px solid var(--border);
  border-radius: 16px;
}

.metric strong {
  color: var(--primary);
}

.timeline {
  display: flex;
  align-items: stretch;
  min-height: 100px;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 18px;
  background: rgba(2, 6, 23, 0.7);
  padding: 12px;
}

.block {
  min-width: 90px;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 14px;
  border-radius: 14px;
  margin-right: 8px;
  color: #020617;
  font-weight: 900;
  box-shadow: inset 0 -16px 30px rgba(0, 0, 0, 0.2);
  animation: arrive 0.35s ease both;
}

.block small {
  display: block;
  margin-top: 5px;
  color: rgba(2, 6, 23, 0.72);
}

.idle {
  background: #94a3b8 !important;
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.96);
  }
}

footer {
  text-align: center;
  color: var(--muted);
  padding: 35px;
}

@media (max-width: 800px) {
  .hero-content,
  .grid {
    grid-template-columns: 1fr;
  }

  .hero-content {
    padding-top: 48px;
  }
}
