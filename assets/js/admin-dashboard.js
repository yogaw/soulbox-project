 function sbDashboardBuildAlerts(data) {
   const alerts = [];
 
   const activePromos = data.pricing.promos.filter((p) => p.status === "active");
   for (const promo of activePromos) {
     if (!promo.endDate) {
       alerts.push({
         level: "warn",
         title: `Promo missing end date: ${promo.title}`,
         detail: "Set end date or mark promo inactive to avoid confusion."
       });
     }
   }
 
   const planningCollabs = data.projects.externalCollabs.filter((p) => p.status === "planning");
   for (const p of planningCollabs) {
     if (p.opsChecklist && p.opsChecklist.waiverRequired && !p.opsChecklist.commsReady) {
       alerts.push({
         level: "warn",
         title: `External project comms not ready: ${p.projectName}`,
         detail: `Partner: ${p.partner}`
       });
     }
   }
 
   return alerts.slice(0, 8);
 }
 
 function sbDashboardHealthBadge(alertCount) {
   if (alertCount === 0) return { cls: "good", label: "Green" };
   if (alertCount <= 2) return { cls: "warn", label: "Yellow" };
   return { cls: "bad", label: "Red" };
 }
 
 function sbDashboardRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();
 
   const packagesCount = data.pricing.packages.length;
   const activePolicies = data.governance.policies.filter((p) => p.status === "active").length;
  const reportCount =
    data.reports && Array.isArray(data.reports.weeklyScorecards) ? data.reports.weeklyScorecards.length : 0;
   const sopCount = data.ops.sops.length;
   const externalCount = data.projects.externalCollabs.length;
 
   const alerts = sbDashboardBuildAlerts(data);
   const health = sbDashboardHealthBadge(alerts.length);
 
   const alertsRows =
     alerts.length === 0
       ? `<div class="muted small">No alerts right now.</div>`
       : `<div class="stack">
           ${alerts
             .map(
               (a) => `
                 <div class="card" style="box-shadow:none;background:rgba(15,23,42,0.35)">
                   <div class="row" style="justify-content:space-between;align-items:flex-start">
                     <div class="stack" style="gap:6px">
                       <div style="font-weight:650">${sbEscapeHtml(a.title)}</div>
                       <div class="muted small">${sbEscapeHtml(a.detail)}</div>
                     </div>
                     <span class="badge ${sbEscapeHtml(a.level)}">${sbEscapeHtml(a.level.toUpperCase())}</span>
                   </div>
                 </div>
               `
             )
             .join("")}
         </div>`;
 
   mount.innerHTML = `
     <div class="grid">
       <div class="card" style="grid-column: span 12;">
         <div class="controls">
           <div class="controls-left">
             <span class="badge ${sbEscapeHtml(health.cls)}">Health: ${sbEscapeHtml(
     health.label
   )}</span>
             <span class="badge">Seeded: ${sbEscapeHtml(data.meta.seededAt)}</span>
           </div>
           <div class="controls-left">
             <a class="button primary" href="pricing.html">Update Pricing</a>
             <a class="button primary" href="governance.html">Manage Policies</a>
            <a class="button primary" href="reports.html">View Reports</a>
             <a class="button primary" href="sop.html">Open SOP</a>
           </div>
         </div>
       </div>
 
       <div class="card" style="grid-column: span 3;">
         <h3>Pricing</h3>
         <div class="kpi">
           <div class="kpi-value">${sbEscapeHtml(packagesCount)}</div>
           <span class="badge">packages</span>
         </div>
         <div class="muted small">Single source of truth for CS.</div>
       </div>
 
       <div class="card" style="grid-column: span 3;">
         <h3>Governance</h3>
         <div class="kpi">
           <div class="kpi-value">${sbEscapeHtml(activePolicies)}</div>
           <span class="badge">active policies</span>
         </div>
         <div class="muted small">Versioned rules, T&C, waivers.</div>
       </div>
 
       <div class="card" style="grid-column: span 3;">
        <h3>Reports</h3>
        <div class="kpi">
          <div class="kpi-value">${sbEscapeHtml(reportCount)}</div>
          <span class="badge">scorecards</span>
        </div>
        <div class="muted small">Weekly management evaluation.</div>
      </div>

      <div class="card" style="grid-column: span 3;">
         <h3>SOP</h3>
         <div class="kpi">
           <div class="kpi-value">${sbEscapeHtml(sopCount)}</div>
           <span class="badge">playbooks</span>
         </div>
         <div class="muted small">Guidelines for CS + escalation.</div>
       </div>
 
       <div class="card" style="grid-column: span 3;">
         <h3>External Projects</h3>
         <div class="kpi">
           <div class="kpi-value">${sbEscapeHtml(externalCount)}</div>
           <span class="badge">tracked</span>
         </div>
         <div class="muted small">Readiness checklist + decisions.</div>
       </div>
 
       <div class="card" style="grid-column: span 12;">
         <h3>Alerts / Decisions Needed</h3>
         ${alertsRows}
       </div>
     </div>
   `;
 }
 
 document.addEventListener("DOMContentLoaded", sbDashboardRender);
