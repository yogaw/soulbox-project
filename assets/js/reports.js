 function sbReportsLog(data, action, entityType, entityName) {
   data.reports.changeLog.unshift({
     id: sbUid("chg"),
     at: new Date().toISOString(),
     action,
     entityType,
     entityName
   });
 }
 
 function sbReportsRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();
   if (!data.reports) {
     data.reports = { weeklyScorecards: [], changeLog: [] };
     sbSave(data);
   }
 
   const rows = data.reports.weeklyScorecards
     .slice()
     .sort((a, b) => (b.weekStart || "").localeCompare(a.weekStart || ""))
     .map(
       (r) => `
         <tr>
           <td>${sbEscapeHtml(r.weekStart || "")}</td>
           <td>${sbEscapeHtml(sbFormatIdr(r.revenueIdr || 0))}</td>
           <td>${sbEscapeHtml(r.attendancePct ?? 0)}%</td>
           <td>${sbEscapeHtml(r.cancellationPct ?? 0)}%</td>
           <td>${sbEscapeHtml(r.noShowPct ?? 0)}%</td>
           <td>${sbEscapeHtml(r.utilizationPct ?? 0)}%</td>
           <td class="muted small">${sbEscapeHtml(r.notes || "")}</td>
           <td class="muted small">${sbEscapeHtml(r.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-rpt="${sbEscapeHtml(r.id)}">Edit</button>
             <button class="button danger" data-del-rpt="${sbEscapeHtml(r.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const logRows = data.reports.changeLog
     .slice(0, 12)
     .map(
       (c) => `
         <tr>
           <td class="muted small">${sbEscapeHtml(c.at)}</td>
           <td><span class="pill">${sbEscapeHtml(c.action)}</span></td>
           <td>${sbEscapeHtml(c.entityType)}</td>
           <td>${sbEscapeHtml(c.entityName)}</td>
         </tr>
       `
     )
     .join("");
 
   mount.innerHTML = `
     <div class="split">
       <div class="card">
         <h3>Weekly Scorecard</h3>
         <div class="stack">
           <form id="sb-rpt-form" class="stack">
             <input type="hidden" id="sb-rpt-id" />
             <div class="row">
               <input class="input" id="sb-rpt-week" placeholder="Week start (YYYY-MM-DD)" required />
               <input class="input" id="sb-rpt-revenue" type="number" min="0" placeholder="Revenue (IDR)" />
             </div>
             <div class="row">
               <input class="input" id="sb-rpt-att" type="number" min="0" max="100" placeholder="Attendance %" />
               <input class="input" id="sb-rpt-cancel" type="number" min="0" max="100" placeholder="Cancellation %" />
               <input class="input" id="sb-rpt-noshow" type="number" min="0" max="100" placeholder="No-show %" />
               <input class="input" id="sb-rpt-util" type="number" min="0" max="100" placeholder="Utilization %" />
             </div>
             <textarea class="textarea" id="sb-rpt-notes" placeholder="Notes (what happened / decisions / risks)"></textarea>
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-rpt-clear">Clear</button>
               <button class="button primary" type="submit">Save Scorecard</button>
             </div>
           </form>
         </div>
       </div>
 
       <div class="card">
         <h3>What this is for</h3>
         <div class="stack">
           <div class="muted small">
             Keep it consistent week-to-week so management can evaluate trends. Use notes to capture
             real decisions and operational risks.
           </div>
           <div class="row">
             <span class="badge">Attendance%</span>
             <span class="badge">Cancellation%</span>
             <span class="badge">No-show%</span>
             <span class="badge">Utilization%</span>
           </div>
         </div>
       </div>
     </div>
 
     <div class="card" style="margin-top:14px">
       <h3>Scorecards</h3>
       <table class="table">
         <thead>
           <tr>
             <th>Week Start</th>
             <th>Revenue</th>
             <th>Attendance</th>
             <th>Cancel</th>
             <th>No-show</th>
             <th>Utilization</th>
             <th>Notes</th>
             <th>Updated</th>
             <th>Action</th>
           </tr>
         </thead>
         <tbody>
           ${rows || `<tr><td colspan="9" class="muted">No scorecards yet.</td></tr>`}
         </tbody>
       </table>
     </div>
 
     <div class="card" style="margin-top:14px">
       <h3>Change Log (latest)</h3>
       <table class="table">
         <thead>
           <tr>
             <th>At</th>
             <th>Action</th>
             <th>Type</th>
             <th>Name</th>
           </tr>
         </thead>
         <tbody>
           ${logRows || `<tr><td colspan="4" class="muted">No changes logged.</td></tr>`}
         </tbody>
       </table>
     </div>
   `;
 
   const form = document.getElementById("sb-rpt-form");
   const rptId = document.getElementById("sb-rpt-id");
   const rptWeek = document.getElementById("sb-rpt-week");
   const rptRevenue = document.getElementById("sb-rpt-revenue");
   const rptAtt = document.getElementById("sb-rpt-att");
   const rptCancel = document.getElementById("sb-rpt-cancel");
   const rptNoShow = document.getElementById("sb-rpt-noshow");
   const rptUtil = document.getElementById("sb-rpt-util");
   const rptNotes = document.getElementById("sb-rpt-notes");
   const clearBtn = document.getElementById("sb-rpt-clear");
 
   function clearForm() {
     rptId.value = "";
     rptWeek.value = sbNowIsoDate();
     rptRevenue.value = "";
     rptAtt.value = "";
     rptCancel.value = "";
     rptNoShow.value = "";
     rptUtil.value = "";
     rptNotes.value = "";
   }
 
   if (!rptWeek.value) rptWeek.value = sbNowIsoDate();
   clearBtn.addEventListener("click", clearForm);
 
   form.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
     if (!next.reports) next.reports = { weeklyScorecards: [], changeLog: [] };
 
     const payload = {
       weekStart: rptWeek.value.trim(),
       revenueIdr: Number(rptRevenue.value || 0),
       attendancePct: Number(rptAtt.value || 0),
       cancellationPct: Number(rptCancel.value || 0),
       noShowPct: Number(rptNoShow.value || 0),
       utilizationPct: Number(rptUtil.value || 0),
       notes: rptNotes.value.trim(),
       updatedAt: sbNowIsoDate()
     };
 
     const name = payload.weekStart || "week";
 
     if (rptId.value) {
       const idx = next.reports.weeklyScorecards.findIndex((x) => x.id === rptId.value);
       if (idx >= 0) {
         next.reports.weeklyScorecards[idx] = { ...next.reports.weeklyScorecards[idx], ...payload };
         sbReportsLog(next, "update", "scorecard", name);
       }
     } else {
       next.reports.weeklyScorecards.unshift({ id: sbUid("rpt"), ...payload });
       sbReportsLog(next, "create", "scorecard", name);
     }
 
     sbSave(next);
     clearForm();
     sbReportsRender();
   });
 
   mount.addEventListener("click", (e) => {
     const target = e.target;
     if (!(target instanceof HTMLElement)) return;
 
     const edit = target.getAttribute("data-edit-rpt");
     if (edit) {
       const cur = sbLoad();
       const r = cur.reports && cur.reports.weeklyScorecards
         ? cur.reports.weeklyScorecards.find((x) => x.id === edit)
         : null;
       if (!r) return;
       rptId.value = r.id;
       rptWeek.value = sbText(r.weekStart || sbNowIsoDate());
       rptRevenue.value = sbText(r.revenueIdr ?? 0);
       rptAtt.value = sbText(r.attendancePct ?? 0);
       rptCancel.value = sbText(r.cancellationPct ?? 0);
       rptNoShow.value = sbText(r.noShowPct ?? 0);
       rptUtil.value = sbText(r.utilizationPct ?? 0);
       rptNotes.value = sbText(r.notes || "");
       return;
     }
 
     const del = target.getAttribute("data-del-rpt");
     if (del) {
       const cur = sbLoad();
       const r = cur.reports && cur.reports.weeklyScorecards
         ? cur.reports.weeklyScorecards.find((x) => x.id === del)
         : null;
       const next = sbLoad();
       if (!next.reports) next.reports = { weeklyScorecards: [], changeLog: [] };
       next.reports.weeklyScorecards = next.reports.weeklyScorecards.filter((x) => x.id !== del);
       if (r) sbReportsLog(next, "delete", "scorecard", r.weekStart || "week");
       sbSave(next);
       sbReportsRender();
     }
   });
 }
 
 document.addEventListener("DOMContentLoaded", sbReportsRender);
