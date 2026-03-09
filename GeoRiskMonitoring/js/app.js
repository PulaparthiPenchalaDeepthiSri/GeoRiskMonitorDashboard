/* ============================================================
   GEOSHIELD — AI GEO-RISK INTELLIGENCE APP.JS (v2)
   ============================================================ */

'use strict';

// ── DATA ────────────────────────────────────────────────────

const OFFICES = [
  { id: 1,  city: 'Bangalore',  name: 'Embassy Tech Village',     zone: 'Whitefield',      employees: 340, status: 'critical',   risks: ['Flooding','Traffic'],              source: 'IMD + NewsAPI' },
  { id: 2,  city: 'Bangalore',  name: 'Prestige Tech Park',        zone: 'Marathahalli',    employees: 210, status: 'critical',   risks: ['Flooding'],                        source: 'IMD Weather API' },
  { id: 3,  city: 'Bangalore',  name: 'RMZ Ecoworld',              zone: 'Outer Ring Road', employees: 185, status: 'watch',      risks: ['Traffic'],                         source: 'Google Traffic API' },
  { id: 4,  city: 'Bangalore',  name: 'Global Technology Park',    zone: 'Byappanahalli',   employees: 120, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 5,  city: 'Hyderabad',  name: 'Salarpuria Knowledge City', zone: 'Hitec City',      employees: 180, status: 'disruption', risks: ['Political Rally'],                  source: 'NewsAPI' },
  { id: 6,  city: 'Hyderabad',  name: 'Phoenix Aquila',            zone: 'Kondapur',        employees: 95,  status: 'watch',      risks: ['Traffic Strike'],                  source: 'NewsAPI' },
  { id: 7,  city: 'Mumbai',     name: 'Nirlon Knowledge Park',     zone: 'Goregaon',        employees: 220, status: 'watch',      risks: ['Air Quality'],                     source: 'AQICN API' },
  { id: 8,  city: 'Mumbai',     name: 'Nesco IT Park',             zone: 'Goregaon East',   employees: 140, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 9,  city: 'Mumbai',     name: 'Mindspace Business Park',   zone: 'Malad',           employees: 175, status: 'normal',     risks: [],                                  source: 'Google Traffic API' },
  { id: 10, city: 'Pune',       name: 'Hinjewadi Phase 2',         zone: 'Hinjewadi',       employees: 120, status: 'disruption', risks: ['Road Closure', 'Metro Construction'], source: 'TomTom API' },
  { id: 11, city: 'Pune',       name: 'Magarpatta Cybercity',      zone: 'Hadapsar',        employees: 98,  status: 'normal',     risks: [],                                  source: 'Google Traffic API' },
  { id: 12, city: 'Chennai',    name: 'Tidel Park',                zone: 'Taramani',        employees: 160, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 13, city: 'Chennai',    name: 'DLF IT Park',               zone: 'Manapakkam',      employees: 105, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 14, city: 'Gurgaon',    name: 'Unitech Cyber Park',        zone: 'Sector 39',       employees: 230, status: 'watch',      risks: ['Air Quality (AQI 282)'],            source: 'AQICN API' },
  { id: 15, city: 'Vadodara',   name: 'Vadodara IT Hub',           zone: 'Waghodia Road',   employees: 88,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 16, city: 'Noida',      name: 'Sector 62 Tech Zone',       zone: 'Sector 62',       employees: 115, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 17, city: 'Coimbatore', name: 'TIDEL Park Coimbatore',     zone: 'Vilankurichi',    employees: 72,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 18, city: 'Kolkata',    name: 'Sector V IT Campus',        zone: 'Salt Lake',       employees: 140, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 19, city: 'New Jersey', name: 'NJ Tech Center',            zone: 'Parsippany',      employees: 180, status: 'normal',     risks: [],                                  source: 'Google Traffic API' },
  { id: 20, city: 'Chicago',    name: 'Chicago Innovation Hub',    zone: 'Downtown',        employees: 120, status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 21, city: 'Dallas',     name: 'Dallas Operations Center',  zone: 'Plano',           employees: 95,  status: 'watch',      risks: ['Severe Thunderstorm Watch'],       source: 'NWS Weather API' },
  { id: 22, city: 'San Jose',   name: 'Silicon Valley Office',     zone: 'North San Jose',  employees: 140, status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 23, city: 'Atlanta',    name: 'Atlanta Delivery Center',   zone: 'Midtown',         employees: 110, status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 24, city: 'London',     name: 'London UK Office',          zone: 'Canary Wharf',    employees: 85,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 25, city: 'Amsterdam',  name: 'Amsterdam EU Office',       zone: 'Zuidas',          employees: 60,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 26, city: 'Singapore',  name: 'Singapore APAC Hub',        zone: 'Marina Bay',      employees: 75,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 27, city: 'Sydney',     name: 'Sydney Australia Office',   zone: 'CBD',             employees: 55,  status: 'normal',     risks: [],                                  source: 'Internal' },
  { id: 28, city: 'Toronto',    name: 'Toronto Canada Office',     zone: 'Financial District', employees: 70, status: 'normal',   risks: [],                                  source: 'Internal' },
  { id: 29, city: 'Hyderabad',  name: 'Hyderabad Tech Park 3',     zone: 'Gachibowli',      employees: 130, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 30, city: 'Bangalore',  name: 'Bangalore Whitefield 2',    zone: 'Whitefield',      employees: 95,  status: 'normal',     risks: [],                                  source: 'Google Traffic API' },
  { id: 31, city: 'Mumbai',     name: 'Mumbai BKC Office',         zone: 'Bandra Kurla',    employees: 115, status: 'normal',     risks: [],                                  source: 'TomTom API' },
  { id: 32, city: 'Chennai',    name: 'Chennai OMR Office',        zone: 'Old Mahabalipuram Rd', employees: 90, status: 'normal', risks: [],                                  source: 'Internal' },
];

const PLAYBOOKS = [
  {
    id: 'flood', icon: '🌧️', title: 'Flooding / Waterlogging',
    desc: 'Response protocol for office inaccessibility due to flooding, waterlogging, or heavy rainfall events.',
    steps: [
      { title: 'Immediate Assessment', desc: 'Confirm flooding via IMD alerts, local news, and on-ground security team. Estimate severity (Low/Medium/High/Critical).' },
      { title: 'Notify Leadership', desc: 'Alert HR Head, Facilities Manager, and BCP Lead via email + MS Teams within 15 minutes of confirmation.' },
      { title: 'Trigger WFH Advisory', desc: 'Send pre-built WFH advisory email to all affected office employees with clear timeframe and instructions.' },
      { title: 'Security Check', desc: 'Confirm with building security that premises are safe. Disable non-critical systems remotely if required.' },
      { title: 'Client Communication', desc: 'Inform client POCs of potential delays. Share ETR (Estimated Time to Resume) if available.' },
      { title: 'Monitor & Update', desc: 'Issue status updates every 2 hours until resolved. Use GeoShield live feed for ground truth.' },
      { title: 'Resumption Protocol', desc: 'Once clear, send "All Clear" notification. Facilities to inspect before employees return.' },
    ]
  },
  {
    id: 'unrest', icon: '🪧', title: 'Protests / Civil Unrest',
    desc: 'Procedure for managing employee safety and office access during political rallies, strikes, or civil unrest.',
    steps: [
      { title: 'Intelligence Gathering', desc: 'Verify event via police/local govt announcements, news sources, and social media monitoring.' },
      { title: 'Risk Zoning', desc: 'Map affected roads using Traffic APIs. Identify employees within 5km radius using affected transport routes.' },
      { title: 'Staggered Advisory', desc: 'Issue alternate timing / route advisory for affected employees. Do not trigger WFH unless situation escalates.' },
      { title: 'Security Brief', desc: 'Brief on-site security to restrict visitor access and stay alert. Escalation: Security Lead → Facilities → HR.' },
      { title: 'Escalation Trigger', desc: 'If unrest reaches within 1km of office, escalate to WFH + lock office premises. Notify police if needed.' },
      { title: 'Leadership Update', desc: 'Send leadership situational report every 30 minutes with status, actions taken, and expected resolution.' },
    ]
  },
  {
    id: 'traffic', icon: '🚧', title: 'Road Closures / Traffic',
    desc: 'Action plan for major road closures, metro work, or severe traffic congestion affecting office access.',
    steps: [
      { title: 'Source Confirmation', desc: 'Verify via TomTom/Google Traffic API + local traffic police. Check expected duration.' },
      { title: 'Alternate Route Planning', desc: 'Identify alternate routes via traffic APIs. Communicate to employees with maps if possible.' },
      { title: 'Flex-time Advisory', desc: 'Issue flexible check-in advisory (+90 minutes). No WFH unless duration exceeds 4 hours or full blockage.' },
      { title: 'Transport Coordination', desc: 'If company transport is used, reroute vehicles. Update driver briefing from operations.' },
      { title: 'Monitor Duration', desc: 'Set GeoShield alert for route clearance. Notify employees once route reopens.' },
    ]
  },
  {
    id: 'weather', icon: '⛈️', title: 'Extreme Weather',
    desc: 'Response to cyclones, heat waves, extreme cold, or other severe weather events affecting operations.',
    steps: [
      { title: 'IMD Alert Monitoring', desc: 'Subscribe to IMD alerts via API. Classify event: Yellow/Orange/Red warning → escalate accordingly.' },
      { title: 'Yellow Warning', desc: 'Internal advisory only. No action needed unless conditions deteriorate. Monitor every 2 hours.' },
      { title: 'Orange Warning', desc: 'Issue advisory to plan for WFH. Prepare security protocols. Alert facilities for generator + water backup.' },
      { title: 'Red Warning', desc: 'Mandatory WFH. Lock office. Activate BCP. Leadership notification and client communication required.' },
      { title: 'Post-event Clearance', desc: 'Facilities inspection before resumption. Confirm power, internet, transport availability.' },
    ]
  },
  {
    id: 'power', icon: '⚡', title: 'Power / Telecom Outage',
    desc: 'Handling extended power cuts, internet outages, or data center disruptions affecting operations.',
    steps: [
      { title: 'Outage Confirmation', desc: 'Confirm with building management, DISCOM helpline, and ISP. Estimate restoration time (ERT).' },
      { title: 'Generator Activation', desc: 'If ERT > 30 mins, activate DG set for critical servers, access control, and essential workstations.' },
      { title: 'Mobile Hotspot Protocol', desc: 'Critical teams to switch to mobile data. IT to issue approved hotspot list.' },
      { title: 'ERT Communication', desc: 'Communicate ERT to all employees. WFH advisory if ERT > 3 hours.' },
      { title: 'Vendor Escalation', desc: 'Escalate to ISP/DISCOM regional manager if ERT exceeds stated window. Log incident number.' },
    ]
  },
  {
    id: 'health', icon: '🦠', title: 'Health / Epidemic Alert',
    desc: 'Response to disease outbreaks, government health advisories, or significant health risks near offices.',
    steps: [
      { title: 'Official Alert Monitoring', desc: 'Track Ministry of Health, WHO, and state government bulletins. Integrate with health API feed.' },
      { title: 'Level 1 — Watch', desc: 'Internal memo. Hygiene protocols reminder. No office closure.' },
      { title: 'Level 2 — Disruption', desc: 'Voluntary WFH for high-risk individuals. Enforce masking in office.' },
      { title: 'Level 3 — Critical', desc: 'Mandatory WFH. Close office. Sanitization drive. HR contact tracing if needed.' },
      { title: 'Client & Compliance', desc: 'Notify key clients. Ensure compliance with local health authority directives. Document all actions.' },
    ]
  },
];

// ── THEME TOGGLE ─────────────────────────────────────────────

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);

  const label = document.getElementById('themeLabel');
  if (label) label.textContent = newTheme === 'dark' ? '🌙 Dark' : '☀️ Light';

  localStorage.setItem('gsTheme', newTheme);
}

function loadSavedTheme() {
  const saved = localStorage.getItem('gsTheme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const label = document.getElementById('themeLabel');
  if (label) label.textContent = saved === 'dark' ? '🌙 Dark' : '☀️ Light';
}

// ── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadSavedTheme();
  initClock();
  initTabs();
  populateOfficeTable();
  populateOfficesTab();
  populatePlaybooksTab();
  populateAllAlerts();
  startScanCounter();
  startSignalCounter();

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });
});

// ── CLOCK ─────────────────────────────────────────────────────

function initClock() {
  const el = document.getElementById('liveTime');
  if (!el) return;
  function tick() {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Calcutta' }));
    const h = String(ist.getHours()).padStart(2, '0');
    const m = String(ist.getMinutes()).padStart(2, '0');
    const s = String(ist.getSeconds()).padStart(2, '0');
    el.textContent = `${h}:${m}:${s} IST`;
  }
  tick();
  setInterval(tick, 1000);
}

// ── TABS ──────────────────────────────────────────────────────

function initTabs() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      const target = tab.dataset.tab;
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.main-content').forEach(c => c.classList.add('hidden'));
      const show = document.getElementById(`tab${capitalize(target)}`);
      if (show) show.classList.remove('hidden');
      // Show live widget only on dashboard
      const widget = document.getElementById('liveWidget');
      if (widget) widget.style.display = target === 'dashboard' ? 'flex' : 'none';
    });
  });
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ── OFFICE TABLE ──────────────────────────────────────────────

function populateOfficeTable() {
  const tbody = document.getElementById('officeTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const filter = (document.getElementById('filterStatus') || {}).value || 'all';
  const statusOrder = { critical: 0, disruption: 1, watch: 2, normal: 3 };
  const filtered = OFFICES
    .filter(o => filter === 'all' || o.status === filter)
    .sort((a, b) => (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9));

  filtered.forEach(o => {
    const risks = o.risks.length ? o.risks.join(', ') : '—';
    const updated = randomTimeAgo();
    tbody.innerHTML += `
      <tr>
        <td>${o.name}</td>
        <td>${o.city}</td>
        <td>${o.zone}</td>
        <td><span class="status-chip ${o.status}">${statusLabel(o.status)}</span></td>
        <td style="max-width:180px;white-space:normal;font-size:11px">${risks}</td>
        <td>${o.employees.toLocaleString()}</td>
        <td style="font-size:10px;color:var(--text-dimmer)">${updated}</td>
        <td><span class="source-tag">${o.source}</span></td>
      </tr>
    `;
  });
  // update stat counts dynamically
  const critical   = OFFICES.filter(o=>o.status==='critical').length;
  const disruption = OFFICES.filter(o=>o.status==='disruption').length;
  const watch      = OFFICES.filter(o=>o.status==='watch').length;
  const clear      = OFFICES.filter(o=>o.status==='normal').length;
  const setEl = (id,v) => { const e=document.getElementById(id); if(e) e.textContent=v; };
  setEl('statTotal', OFFICES.length);
  setEl('statCritical', critical);
  setEl('statDisruption', disruption);
  setEl('statWatch', watch);
  setEl('statClear', clear);
}

function filterOfficeTable() { populateOfficeTable(); }

function statusLabel(s) {
  return { normal: '🟢 Clear', watch: '🟡 Watch', disruption: '🟠 Disruption', critical: '🔴 Critical' }[s] || s;
}

function randomTimeAgo() {
  const mins = Math.floor(Math.random() * 25) + 1;
  return `${mins} min ago`;
}

// ── OFFICES TAB ───────────────────────────────────────────────

function populateOfficesTab() {
  const grid = document.getElementById('officesGrid');
  if (!grid) return;
  const cities = [...new Set(OFFICES.map(o => o.city))];
  cities.forEach(city => {
    const cityOffices = OFFICES.filter(o => o.city === city);
    const worstStatus = getWorstStatus(cityOffices.map(o => o.status));
    const totalEmp = cityOffices.reduce((s, o) => s + o.employees, 0);
    const activeRisks = cityOffices.flatMap(o => o.risks).filter(Boolean).length;

    grid.innerHTML += `
      <div class="office-card" onclick="showOfficeDetail('${city}')">
        <div class="office-card-header">
          <div>
            <div class="office-city">${city}</div>
            <div class="office-name-sub">${cityOffices.length} office${cityOffices.length > 1 ? 's' : ''}</div>
          </div>
          <span class="status-chip ${worstStatus}">${statusLabel(worstStatus)}</span>
        </div>
        <div style="font-size:11px;color:var(--text-dimmer);margin-bottom:8px">
          ${cityOffices.map(o => o.name).join(' · ')}
        </div>
        <div class="office-stats-grid">
          <div class="office-stat">
            <div class="os-label">Employees</div>
            <div class="os-val" style="color:var(--cyan)">${totalEmp.toLocaleString()}</div>
          </div>
          <div class="office-stat">
            <div class="os-label">Active Risks</div>
            <div class="os-val" style="color:${activeRisks > 0 ? 'var(--orange)' : 'var(--green)'}">${activeRisks}</div>
          </div>
        </div>
      </div>
    `;
  });
}

function getWorstStatus(statuses) {
  if (statuses.includes('critical')) return 'critical';
  if (statuses.includes('disruption')) return 'disruption';
  if (statuses.includes('watch')) return 'watch';
  return 'normal';
}

// ── PLAYBOOKS TAB ─────────────────────────────────────────────

function populatePlaybooksTab() {
  const grid = document.getElementById('playbooksGrid');
  if (!grid) return;
  PLAYBOOKS.forEach(pb => {
    grid.innerHTML += `
      <div class="playbook-card" onclick="openPlaybookById('${pb.id}')">
        <div class="playbook-icon">${pb.icon}</div>
        <div class="playbook-title">${pb.title}</div>
        <div class="playbook-desc">${pb.desc}</div>
        <div class="playbook-steps-count">${pb.steps.length} STEPS · CLICK TO VIEW</div>
      </div>
    `;
  });
}

function openPlaybookById(id) {
  const pb = PLAYBOOKS.find(p => p.id === id);
  if (!pb) return;
  document.getElementById('playbookTitle').textContent = `${pb.icon} ${pb.title} Playbook`;
  document.getElementById('playbookContent').innerHTML = `
    <p style="color:var(--text-dim);font-size:13px;margin-bottom:20px;line-height:1.6">${pb.desc}</p>
    ${pb.steps.map((s, i) => `
      <div class="playbook-step">
        <span class="step-num">0${i + 1}</span>
        <div>
          <div class="step-title">${s.title}</div>
          <div class="step-desc">${s.desc}</div>
        </div>
      </div>
    `).join('')}
    <div class="modal-actions">
      <button class="btn-secondary" onclick="closeModal('playbookModal')">Close</button>
      <button class="btn-primary" onclick="showToast('Playbook exported as PDF')">⬇ Export Playbook</button>
    </div>
  `;
  openModal('playbookModal');
}

// ── ALL ALERTS TAB ────────────────────────────────────────────

function populateAllAlerts() {
  const list = document.getElementById('allAlertsList');
  if (!list) return;
  const allAlerts = [
    { level: 'critical',   type: '🌧️ FLOODING',     title: 'Heavy flooding near Koramangala, Bangalore',            city: 'Bangalore', affected: '340 employees', time: '12 min ago', action: 'WFH Advisory issued' },
    { level: 'disruption', type: '🪧 PROTEST',       title: 'Political rally near Hitec City, Hyderabad',            city: 'Hyderabad', affected: '180 employees', time: '34 min ago', action: 'Advisory pending' },
    { level: 'disruption', type: '🚧 ROADBLOCK',     title: 'Metro construction closure on Outer Ring Road, Pune',   city: 'Pune',      affected: '120 employees', time: '1 hr ago',   action: 'Route advisory sent' },
    { level: 'watch',      type: '☁️ AIR QUALITY',  title: 'AQI 282 detected in Gurgaon Sector 39 zone',           city: 'Gurgaon',   affected: '230 employees', time: '1.5 hr ago', action: 'Monitoring' },
    { level: 'watch',      type: '🚌 TRANSPORT',     title: 'Transport union strike signals in Hyderabad news',      city: 'Hyderabad', affected: '275 employees', time: '2 hr ago',   action: 'Monitoring' },
    { level: 'normal',     type: '✅ RESOLVED',      title: 'Power outage at Vadodara IT Hub restored',             city: 'Vadodara',  affected: '88 employees',  time: '4 hr ago',   action: 'All clear sent' },
  ];

  list.innerHTML = allAlerts.map(a => `
    <div class="alert-item ${a.level}" style="margin-bottom:10px">
      <div class="alert-severity-bar"></div>
      <div class="alert-body">
        <div class="alert-top">
          <span class="alert-badge ${a.level}">${a.level.toUpperCase()}</span>
          <span class="alert-type">${a.type}</span>
          <span class="alert-time">${a.time}</span>
        </div>
        <div class="alert-title">${a.title}</div>
        <div class="alert-meta" style="display:flex;gap:16px;flex-wrap:wrap">
          <span>📍 ${a.city}</span>
          <span>👥 ${a.affected}</span>
          <span>📋 ${a.action}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ── OFFICE DETAIL MODAL ───────────────────────────────────────

function showOfficeDetail(city) {
  const cityOffices = OFFICES.filter(o => o.city === city);
  const totalEmp = cityOffices.reduce((s, o) => s + o.employees, 0);
  const allRisks = [...new Set(cityOffices.flatMap(o => o.risks).filter(Boolean))];
  const worstStatus = getWorstStatus(cityOffices.map(o => o.status));
  const statusEmoji = { critical: '🔴', disruption: '🟠', watch: '🟡', normal: '🟢' };

  document.getElementById('modalCityName').textContent = `${city} — ${statusEmoji[worstStatus] || ''} ${capitalize(worstStatus)}`;

  const riskColors = {
    'Flooding': '#3b82f6', 'Traffic': '#fbbf24', 'Political Rally': '#fb923c',
    'Road Closure': '#fb923c', 'Metro Construction': '#a78bfa',
    'Air Quality (AQI 282)': '#d97706', 'Traffic Strike': '#f87171', 'Air Quality': '#d97706'
  };

  document.getElementById('modalBody').innerHTML = `
    <div class="office-risk-overview">
      <div class="risk-stat-box">
        <div class="rsb-num" style="color:var(--cyan)">${cityOffices.length}</div>
        <div class="rsb-label">Offices</div>
      </div>
      <div class="risk-stat-box">
        <div class="rsb-num">${totalEmp.toLocaleString()}</div>
        <div class="rsb-label">Employees</div>
      </div>
      <div class="risk-stat-box">
        <div class="rsb-num" style="color:${allRisks.length > 0 ? 'var(--orange)' : 'var(--green)'}">${allRisks.length}</div>
        <div class="rsb-label">Active Risks</div>
      </div>
    </div>
    ${allRisks.length > 0 ? `
      <div class="risk-types-row">
        ${allRisks.map(r => `<span class="risk-type-tag" style="background:${riskColors[r]||'#555'}22;color:${riskColors[r]||'#aaa'};border-color:${riskColors[r]||'#666'}55">${r}</span>`).join('')}
      </div>` : '<p style="color:var(--green);font-size:13px;margin-bottom:16px">✅ No active risks detected.</p>'}
    <div class="activity-title">Office List & Status</div>
    ${cityOffices.map(o => `
      <div class="activity-item">
        <div class="activity-dot" style="background:${statusColor(o.status)}"></div>
        <div>
          <span style="font-weight:600">${o.name}</span>
          <span style="margin-left:10px;color:var(--text-dimmer);font-size:11px">${o.zone} · ${o.employees} emp</span>
          <span style="margin-left:8px"><span class="status-chip ${o.status}" style="font-size:9px">${statusLabel(o.status)}</span></span>
        </div>
      </div>
    `).join('')}
    <div class="modal-actions" style="margin-top:20px">
      <button class="btn-secondary" onclick="closeModal('officeModal')">Close</button>
      <button class="btn-primary" onclick="sendAlert(event,'${city}','advisory');closeModal('officeModal')">📧 Send Alert</button>
    </div>
  `;
  openModal('officeModal');
}

function statusColor(s) {
  return { normal: '#10f07a', watch: '#fbbf24', disruption: '#f97316', critical: '#ef4444' }[s] || '#888';
}

// ── ALERT MODAL ───────────────────────────────────────────────

function sendAlert(event, city, type) {
  if (event) event.stopPropagation();
  const typeMap = {
    flooding:  { subject: `⚠️ WFH Advisory — Flooding Alert`,    atype: 'WFH Advisory',           msg: `Dear Team,\n\nDue to heavy flooding near ${city}, we recommend all employees to work from home today.\n\n🌧️ Risk: Heavy rainfall and flooding near office zones\n⏱ Expected Duration: 3–4 hours\n\nAction Required:\n• Work from home immediately\n• Keep your manager informed\n• Update availability on portal\n\nStay safe. Updates will be shared every 2 hours.\n\nRegards,\nAscendion BCP Team` },
    rally:     { subject: `⚠️ Travel Advisory — Political Event`, atype: 'Route Change Advisory',  msg: `Dear Team,\n\nA political rally is scheduled near the ${city} office today.\n\n🪧 Risk: Traffic disruption near rally route\n⏱ Expected Duration: 1–2 hours\n\nRecommendations:\n• Use alternate routes\n• Consider staggered arrival/departure\n• Avoid affected corridors\n\nRegards,\nAscendion Facilities Team` },
    roadblock: { subject: `⚠️ Route Change Advisory — ${city}`,  atype: 'Route Change Advisory',  msg: `Dear Team,\n\nMetro construction has caused a road closure near the ${city} office.\n\n🚧 Expected Until: Evening\n\nPlease use alternate routes. Flex timing (+90 min) is available today.\n\nRegards,\nAscendion Operations Team` },
    advisory:  { subject: `ℹ️ Advisory — ${city} Office`,        atype: 'Safety Alert',            msg: `Dear Team,\n\nThis is an advisory regarding conditions near our ${city} office. Please exercise caution and follow all guidance from the BCP team.\n\nRegards,\nAscendion BCP Team` },
  };

  const data = typeMap[type] || typeMap['advisory'];
  document.getElementById('alertSubject').value = `${data.subject} [${new Date().toLocaleDateString('en-GB')}]`;
  document.getElementById('alertBody').value = data.msg;
  document.getElementById('alertTypeSelect').value = data.atype;
  document.getElementById('recipientSelect').innerHTML = `
    <option>All ${city} Employees</option>
    <option>${city} Leadership</option>
    <option>All India Employees</option>
    <option>BCP Team Only</option>
  `;
  openModal('alertModal');
}

function dispatchAlert() {
  const subject = document.getElementById('alertSubject').value;
  const channels = [];
  document.querySelectorAll('#alertModal input[type="checkbox"]').forEach((cb, i) => {
    if (cb.checked) channels.push(['Email', 'MS Teams', 'SMS'][i]);
  });
  closeModal('alertModal');
  showToast(`✅ Alert dispatched via ${channels.join(' + ')}`);
  const badge = document.getElementById('alertCount');
  const count = parseInt(badge.textContent);
  if (count > 0) {
    badge.textContent = count - 1;
    const el = document.getElementById('statAlerts');
    if (el) el.textContent = Math.max(0, count - 1);
  }
}

// ── PLAYBOOK BUTTON ───────────────────────────────────────────

function openPlaybook(event, type) {
  if (event) event.stopPropagation();
  openPlaybookById(type);
}

// ── DISMISS ALERT ─────────────────────────────────────────────

function dismissAlert(event, btn) {
  if (event) event.stopPropagation();
  const item = btn.closest('.alert-item');
  item.style.opacity = '0.35';
  item.style.filter = 'grayscale(1)';
  item.style.pointerEvents = 'none';
  showToast('✓ Alert acknowledged');
}

// ── EXPAND ALERT ──────────────────────────────────────────────

function expandAlert(el) { el.classList.toggle('expanded'); }

// ── MANUAL SCAN ───────────────────────────────────────────────

function triggerManualScan() {
  showToast('🔍 Manual scan triggered — scanning 12 data sources...');
  setTimeout(() => showToast('✅ Scan complete — no new threats detected'), 3000);

  let count = parseInt(document.getElementById('statScanned').textContent.replace(/,/g, ''));
  const target = count + Math.floor(Math.random() * 200 + 50);
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 20);
    if (count >= target) { count = target; clearInterval(interval); }
    document.getElementById('statScanned').textContent = count.toLocaleString();
  }, 50);
}

// ── SCAN COUNTER ──────────────────────────────────────────────

function startScanCounter() {
  let lastMins = 2;
  setInterval(() => {
    lastMins++;
  }, 60000);
}

function startSignalCounter() {
  setInterval(() => {
    const el = document.getElementById('statScanned');
    if (!el) return;
    const current = parseInt(el.textContent.replace(/,/g, ''));
    el.textContent = (current + Math.floor(Math.random() * 12 + 2)).toLocaleString();
  }, 8000);
}

// ── EXPORT CSV ────────────────────────────────────────────────

function exportCSV() {
  const headers = ['Office', 'City', 'Zone', 'Status', 'Active Risks', 'Employees'];
  const rows = OFFICES.map(o => [
    `"${o.name}"`, o.city, o.zone, o.status, `"${o.risks.join(', ')}"`, o.employees
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `GeoShield_OfficeStatus_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 Office status exported as CSV');
}

// ── MODALS ────────────────────────────────────────────────────

function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function showAllAlerts() { document.querySelector('.nav-tab[data-tab="alerts"]').click(); }

// ── TOAST ─────────────────────────────────────────────────────

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}
