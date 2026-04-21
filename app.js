const express = require("express");
const app = express();
const PORT = 3000;

const pacientes = [
  {
    id: "HC-2024-001",
    nombre: "María López",
    edad: 34,
    diagnostico: "Hipertensión",
    estado: "En tratamiento",
    ingreso: "Marzo 2024",
  },
  {
    id: "HC-2024-002",
    nombre: "Carlos Vega",
    edad: 52,
    diagnostico: "Diabetes Tipo 2",
    estado: "Estable",
    ingreso: "Enero 2024",
  },
  {
    id: "HC-2024-003",
    nombre: "Ana Quispe",
    edad: 28,
    diagnostico: "Asma",
    estado: "Alta",
    ingreso: "Febrero 2024",
  },
  {
    id: "HC-2024-004",
    nombre: "José Ramírez",
    edad: 67,
    diagnostico: "Artritis",
    estado: "En tratamiento",
    ingreso: "Abril 2024",
  },
  {
    id: "HC-2024-005",
    nombre: "Lucía Torres",
    edad: 45,
    diagnostico: "Migraña crónica",
    estado: "Estable",
    ingreso: "Enero 2024",
  },
  {
    id: "HC-2024-006",
    nombre: "Pedro Huamán",
    edad: 39,
    diagnostico: "Gastritis",
    estado: "Alta",
    ingreso: "Mayo 2024",
  },
  {
    id: "HC-2024-007",
    nombre: "Rosa Mendoza",
    edad: 61,
    diagnostico: "Insuficiencia renal",
    estado: "En tratamiento",
    ingreso: "Marzo 2024",
  },
  {
    id: "HC-2024-008",
    nombre: "Diego Salinas",
    edad: 23,
    diagnostico: "Fractura de cúbito",
    estado: "Alta",
    ingreso: "Febrero 2024",
  },
  {
    id: "HC-2024-009",
    nombre: "Camila Paredes",
    edad: 55,
    diagnostico: "Hipotiroidismo",
    estado: "Estable",
    ingreso: "Abril 2024",
  },
  {
    id: "HC-2024-010",
    nombre: "Roberto Castillo",
    edad: 48,
    diagnostico: "Angina de pecho",
    estado: "En tratamiento",
    ingreso: "Mayo 2024",
  },
];

app.get("/", (req, res) => {
  const enTratamiento = pacientes.filter(
    (p) => p.estado === "En tratamiento"
  ).length;
  const estables = pacientes.filter((p) => p.estado === "Estable").length;
  const altas = pacientes.filter((p) => p.estado === "Alta").length;

  const avatarColors = [
    ["#e0f2fe", "#0369a1"],
    ["#fce7f3", "#be185d"],
    ["#dcfce7", "#15803d"],
    ["#fef9c3", "#a16207"],
    ["#ede9fe", "#6d28d9"],
    ["#ffedd5", "#c2410c"],
    ["#cffafe", "#0e7490"],
    ["#fef2f2", "#b91c1c"],
    ["#f0fdf4", "#166534"],
    ["#fdf4ff", "#a21caf"],
  ];

  const filas = pacientes
    .map((p, i) => {
      const iniciales = p.nombre
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2);
      const [bg, color] = avatarColors[i % avatarColors.length];
      const badgeClass =
        p.estado === "Estable"
          ? "badge-green"
          : p.estado === "Alta"
          ? "badge-blue"
          : "badge-amber";
      const edadColor =
        p.edad >= 60 ? "#dc2626" : p.edad >= 40 ? "#d97706" : "#16a34a";
      return `
      <tr class="fila-paciente">
        <td>
          <div class="nombre-cell">
            <div class="avatar" style="background:${bg};color:${color}">${iniciales}</div>
            <div>
              <p class="nombre">${p.nombre}</p>
              <p class="id-code">${p.id}</p>
            </div>
          </div>
        </td>
        <td><span class="edad-badge" style="color:${edadColor};background:${bg}">${p.edad} años</span></td>
        <td><span class="diag">${p.diagnostico}</span></td>
        <td><span class="ingreso-tag">${p.ingreso}</span></td>
        <td><span class="badge ${badgeClass}">${p.estado}</span></td>
      </tr>`;
    })
    .join("");

  res.send(`
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>HealthCarePlus – Pacientes</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --teal:      #0d9488;
      --teal-dk:   #0f766e;
      --teal-lt:   #f0fdfa;
      --teal-md:   #ccfbf1;
      --green:     #16a34a;
      --green-lt:  #f0fdf4;
      --blue:      #2563eb;
      --blue-lt:   #eff6ff;
      --amber:     #d97706;
      --amber-lt:  #fffbeb;
      --gray-50:   #f8fafc;
      --gray-100:  #f1f5f9;
      --gray-200:  #e2e8f0;
      --gray-300:  #cbd5e1;
      --gray-400:  #94a3b8;
      --gray-500:  #64748b;
      --gray-600:  #475569;
      --gray-800:  #1e293b;
      --gray-900:  #0f172a;
      --white:     #ffffff;
      --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
      --shadow-md: 0 4px 16px rgba(0,0,0,.08);
    }

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: #f0f4f8;
      background-image: radial-gradient(circle at 0% 0%, rgba(13,148,136,.06) 0%, transparent 50%),
                        radial-gradient(circle at 100% 100%, rgba(37,99,235,.05) 0%, transparent 50%);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      color: var(--gray-800);
    }

    /* ── Topbar ── */
    .topbar {
      background: var(--white);
      border-bottom: 1px solid var(--gray-200);
      height: 64px;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: var(--shadow-sm);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 17px;
      font-weight: 700;
      color: var(--gray-900);
    }
    .brand-logo {
      width: 36px; height: 36px;
      background: linear-gradient(135deg, var(--teal), var(--teal-dk));
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 8px rgba(13,148,136,.35);
    }
    .brand-logo svg { width: 20px; height: 20px; stroke: white; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .brand-name { color: var(--teal-dk); }
    .topbar-right { display: flex; align-items: center; gap: 12px; }
    .pill-live {
      display: flex; align-items: center; gap: 7px;
      background: var(--green-lt); border: 1px solid #bbf7d0;
      color: var(--green); font-size: 12px; font-weight: 600;
      padding: 5px 13px; border-radius: 999px;
    }
    .pill-live::before {
      content:''; width:7px; height:7px; background:var(--green);
      border-radius:50%; animation: pulse 1.8s infinite;
    }
    @keyframes pulse {
      0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(22,163,74,.4)}
      50%{opacity:.6;box-shadow:0 0 0 4px rgba(22,163,74,0)}
    }
    .pill-date { font-size: 12px; color: var(--gray-400); font-weight: 500; }

    /* ── Main ── */
    main { flex: 1; max-width: 1140px; width: 100%; margin: 0 auto; padding: 2rem 1.5rem 3rem; }

    /* ── Hero banner ── */
    .hero {
      background: linear-gradient(135deg, var(--teal-dk) 0%, #134e4a 100%);
      border-radius: 20px;
      padding: 2rem 2.5rem;
      margin-bottom: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      box-shadow: var(--shadow-md);
      position: relative;
      overflow: hidden;
    }
    .hero::before {
      content:'';
      position: absolute;
      right: -60px; top: -60px;
      width: 220px; height: 220px;
      background: rgba(255,255,255,.04);
      border-radius: 50%;
    }
    .hero::after {
      content:'';
      position: absolute;
      right: 60px; bottom: -80px;
      width: 180px; height: 180px;
      background: rgba(255,255,255,.03);
      border-radius: 50%;
    }
    .hero-left h1 { font-size: 22px; font-weight: 700; color: white; margin-bottom: 5px; }
    .hero-left p  { font-size: 13px; color: rgba(255,255,255,.65); }
    .hero-status {
      display: flex; align-items: center; gap: 8px;
      background: rgba(255,255,255,.12);
      border: 1px solid rgba(255,255,255,.2);
      border-radius: 12px;
      padding: 10px 18px;
      color: white;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .hero-status::before {
      content:''; width:8px; height:8px; background:#4ade80;
      border-radius:50%; animation: pulse2 2s infinite;
      flex-shrink: 0;
    }
    @keyframes pulse2 { 0%,100%{opacity:1} 50%{opacity:.3} }

    /* ── Stats ── */
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 1.75rem; }
    .stat {
      background: var(--white);
      border: 1px solid var(--gray-200);
      border-radius: 16px;
      padding: 1.25rem 1.4rem;
      box-shadow: var(--shadow-sm);
      transition: transform .2s, box-shadow .2s;
      position: relative;
      overflow: hidden;
    }
    .stat:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
    .stat-accent {
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px; border-radius: 16px 16px 0 0;
    }
    .stat-accent.teal   { background: linear-gradient(90deg, var(--teal), var(--teal-dk)); }
    .stat-accent.amber  { background: linear-gradient(90deg, #f59e0b, var(--amber)); }
    .stat-accent.green  { background: linear-gradient(90deg, #22c55e, var(--green)); }
    .stat-accent.blue   { background: linear-gradient(90deg, #60a5fa, var(--blue)); }
    .stat-label { font-size: 11px; font-weight: 700; letter-spacing: .7px; text-transform: uppercase; color: var(--gray-400); margin-bottom: 8px; margin-top: 4px; }
    .stat-num { font-size: 32px; font-weight: 700; line-height: 1; margin-bottom: 3px; }
    .stat-num.teal  { color: var(--teal); }
    .stat-num.amber { color: var(--amber); }
    .stat-num.green { color: var(--green); }
    .stat-num.blue  { color: var(--blue); }
    .stat-sub { font-size: 11px; color: var(--gray-400); }

    /* ── Card ── */
    .card {
      background: var(--white);
      border: 1px solid var(--gray-200);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }

    /* ── Toolbar ── */
    .toolbar {
      display: flex; align-items: center; gap: 12px;
      padding: 1.1rem 1.5rem;
      border-bottom: 1px solid var(--gray-100);
      flex-wrap: wrap;
    }
    .toolbar-title { font-size: 14px; font-weight: 600; color: var(--gray-800); margin-right: 4px; }
    .search-wrap { position: relative; flex: 1; min-width: 200px; }
    .search-wrap svg { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); width: 14px; height: 14px; stroke: var(--gray-400); fill: none; stroke-width: 2; pointer-events: none; }
    #search {
      width: 100%; padding: 8px 12px 8px 34px;
      border: 1px solid var(--gray-200); border-radius: 10px;
      font-size: 13.5px; font-family: 'Plus Jakarta Sans', sans-serif;
      outline: none; background: var(--gray-50); color: var(--gray-800);
      transition: border .2s, box-shadow .2s;
    }
    #search:focus { border-color: var(--teal); background: white; box-shadow: 0 0 0 3px rgba(13,148,136,.1); }
    #filterEstado {
      padding: 8px 14px; border: 1px solid var(--gray-200); border-radius: 10px;
      font-size: 13.5px; font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--gray-50); color: var(--gray-800); outline: none; cursor: pointer;
      transition: border .2s;
    }
    #filterEstado:focus { border-color: var(--teal); }
    .count-pill {
      background: var(--teal-lt); color: var(--teal-dk);
      font-size: 12px; font-weight: 700;
      padding: 4px 12px; border-radius: 999px;
      border: 1px solid var(--teal-md);
      white-space: nowrap; margin-left: auto;
    }

    /* ── Table ── */
    table { width: 100%; border-collapse: collapse; }
    thead th {
      background: var(--gray-50);
      padding: 11px 16px;
      text-align: left;
      font-size: 10.5px; font-weight: 700;
      letter-spacing: .8px; text-transform: uppercase;
      color: var(--gray-400);
      border-bottom: 1px solid var(--gray-200);
    }
    .fila-paciente { border-bottom: 1px solid var(--gray-100); transition: background .15s; cursor: default; }
    .fila-paciente:last-child { border-bottom: none; }
    .fila-paciente:hover { background: var(--teal-lt); }
    td { padding: 13px 16px; font-size: 13.5px; vertical-align: middle; }

    .nombre-cell { display: flex; align-items: center; gap: 12px; }
    .avatar {
      width: 42px; height: 42px; border-radius: 50%;
      font-size: 13px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; border: 2px solid rgba(255,255,255,.8);
      box-shadow: 0 2px 6px rgba(0,0,0,.08);
    }
    .nombre { font-weight: 600; color: var(--gray-800); margin-bottom: 2px; font-size: 14px; }
    .id-code { font-size: 11px; color: var(--gray-400); font-family: 'Courier New', monospace; letter-spacing: .3px; }

    .edad-badge { font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 8px; }
    .diag { font-size: 13px; color: var(--gray-600); }
    .ingreso-tag { font-size: 12px; color: var(--gray-500); background: var(--gray-100); padding: 3px 9px; border-radius: 6px; font-weight: 500; }

    .badge { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 999px; font-size: 11.5px; font-weight: 700; }
    .badge::before { content:''; width:6px; height:6px; border-radius:50%; flex-shrink:0; }
    .badge-green  { background: var(--green-lt);  color: var(--green);  border: 1px solid #bbf7d0; }
    .badge-green::before  { background: var(--green); }
    .badge-blue   { background: var(--blue-lt);   color: var(--blue);   border: 1px solid #bfdbfe; }
    .badge-blue::before   { background: var(--blue); }
    .badge-amber  { background: var(--amber-lt);  color: var(--amber);  border: 1px solid #fde68a; }
    .badge-amber::before  { background: var(--amber); }

    .empty { text-align: center; padding: 4rem 1rem; color: var(--gray-400); }
    .empty svg { margin: 0 auto 12px; display: block; }
    .empty p { font-size: 15px; }

    /* ── Footer ── */
    footer {
      text-align: center; padding: 1.25rem;
      font-size: 12px; color: var(--gray-400);
      border-top: 1px solid var(--gray-200);
      background: var(--white);
    }
    footer span { color: var(--teal); font-weight: 600; }

    @media (max-width: 780px) {
      .stats { grid-template-columns: 1fr 1fr; }
      .hero { flex-direction: column; align-items: flex-start; }
      .id-code, .ingreso-tag { display: none; }
    }
  </style>
</head>
<body>

<header class="topbar">
  <div class="brand">
    <div class="brand-logo">
      <svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
    </div>
    <span class="brand-name">HealthCarePlus</span>
  </div>
  <div class="topbar-right">
    <span class="pill-date">2024</span>
    <div class="pill-live">Servidor activo</div>
  </div>
</header>

<main>

  <!-- Hero -->
  <div class="hero">
    <div class="hero-left">
      <h1>Sistema de Registro de Pacientes</h1>
      <p>Funcionando Correctamente — localhost:3000 · Node.js + Express</p>
    </div>
    <div class="hero-status">Funcionando Correctamente</div>
  </div>

  <!-- Stats -->
  <div class="stats">
    <div class="stat">
      <div class="stat-accent teal"></div>
      <p class="stat-label">Total pacientes</p>
      <p class="stat-num teal">${pacientes.length}</p>
      <p class="stat-sub">registrados</p>
    </div>
    <div class="stat">
      <div class="stat-accent amber"></div>
      <p class="stat-label">En tratamiento</p>
      <p class="stat-num amber">${enTratamiento}</p>
      <p class="stat-sub">activos</p>
    </div>
    <div class="stat">
      <div class="stat-accent green"></div>
      <p class="stat-label">Estables</p>
      <p class="stat-num green">${estables}</p>
      <p class="stat-sub">sin novedad</p>
    </div>
    <div class="stat">
      <div class="stat-accent blue"></div>
      <p class="stat-label">De alta</p>
      <p class="stat-num blue">${altas}</p>
      <p class="stat-sub">dados de alta</p>
    </div>
  </div>

  <!-- Table card -->
  <div class="card">
    <div class="toolbar">
      <span class="toolbar-title">Pacientes registrados</span>
      <div class="search-wrap">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input id="search" type="text" placeholder="Buscar por nombre, diagnóstico o ID..." oninput="filtrar()"/>
      </div>
      <select id="filterEstado" onchange="filtrar()">
        <option value="">Todos los estados</option>
        <option value="En tratamiento">En tratamiento</option>
        <option value="Estable">Estable</option>
        <option value="Alta">Alta</option>
      </select>
      <span class="count-pill" id="countLabel">${pacientes.length} pacientes</span>
    </div>

    <table>
      <thead>
        <tr>
          <th>Paciente</th>
          <th>Edad</th>
          <th>Diagnóstico</th>
          <th>Ingreso</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody id="tabla">
        ${filas}
      </tbody>
    </table>
    <div class="empty" id="empty" style="display:none;">
      <svg width="44" height="44" fill="none" stroke="#cbd5e1" stroke-width="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
      <p>No se encontraron pacientes</p>
    </div>
  </div>

</main>

<footer>© 2024 <span>HealthCarePlus</span> — Sistema de Registro de Pacientes · Node.js + Express</footer>

<script>
  const filas = Array.from(document.querySelectorAll('#tabla tr'));
  function filtrar() {
    const texto  = document.getElementById('search').value.toLowerCase();
    const estado = document.getElementById('filterEstado').value;
    let visibles = 0;
    filas.forEach(tr => {
      const txt  = tr.textContent.toLowerCase();
      const show = txt.includes(texto) && (!estado || txt.includes(estado.toLowerCase()));
      tr.style.display = show ? '' : 'none';
      if (show) visibles++;
    });
    document.getElementById('countLabel').textContent = visibles + ' paciente' + (visibles !== 1 ? 's' : '');
    document.getElementById('empty').style.display = visibles === 0 ? 'block' : 'none';
  }
</script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(" Servidor corriendo en http://localhost:" + PORT);
});
