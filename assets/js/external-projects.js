 function sbProjectsLog(data, action, entityType, entityName) {
   data.projects.changeLog.unshift({
     id: sbUid("chg"),
     at: new Date().toISOString(),
     action,
     entityType,
     entityName
   });
 }
 
 function sbProjectsRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();
 
   function checklistBadges(c) {
     const items = [
       { k: "capacityPlan", label: "Capacity" },
       { k: "trainersAssigned", label: "Trainers" },
       { k: "waiverRequired", label: "Waiver" },
       { k: "commsReady", label: "Comms" }
     ];
     return items
       .map((it) => {
         const v = c && typeof c[it.k] === "boolean" ? c[it.k] : false;
         const cls = v ? "good" : "warn";
         return `<span class="badge ${cls}">${sbEscapeHtml(it.label)}: ${v ? "Yes" : "No"}</span>`;
       })
       .join(" ");
   }
 
   const rows = data.projects.externalCollabs
     .slice()
     .sort((a, b) => (b.startDate || "").localeCompare(a.startDate || ""))
     .map(
       (p) => `
         <tr>
           <td>${sbEscapeHtml(p.projectName)}</td>
           <td>${sbEscapeHtml(p.partner)}</td>
           <td><span class="pill">${sbEscapeHtml(p.type)}</span></td>
           <td>${sbEscapeHtml(p.ownerPic || "")}</td>
           <td>${sbEscapeHtml(p.startDate || "")}</td>
           <td>${sbEscapeHtml(p.endDate || "-")}</td>
           <td><span class="pill">${sbEscapeHtml(p.status)}</span></td>
           <td>${checklistBadges(p.opsChecklist)}</td>
           <td class="muted small">${sbEscapeHtml(p.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-proj="${sbEscapeHtml(p.id)}">Edit</button>
             <button class="button danger" data-del-proj="${sbEscapeHtml(p.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const logRows = data.projects.changeLog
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
     <div class="card">
       <h3>Project Registry</h3>
       <div class="stack">
         <form id="sb-proj-form" class="stack">
           <input type="hidden" id="sb-proj-id" />
           <div class="row">
             <input class="input" id="sb-proj-name" placeholder="Project name" required />
             <input class="input" id="sb-proj-partner" placeholder="Partner" required />
           </div>
           <div class="row">
             <select class="select" id="sb-proj-type" required>
               <option value="event">event</option>
               <option value="brand-collab">brand-collab</option>
               <option value="corporate">corporate</option>
               <option value="community">community</option>
               <option value="other">other</option>
             </select>
             <input class="input" id="sb-proj-owner" placeholder="Owner PIC" />
             <select class="select" id="sb-proj-status" required>
               <option value="planning">planning</option>
               <option value="active">active</option>
               <option value="done">done</option>
               <option value="cancelled">cancelled</option>
             </select>
           </div>
           <div class="row">
             <input class="input" id="sb-proj-start" placeholder="Start date (YYYY-MM-DD)" />
             <input class="input" id="sb-proj-end" placeholder="End date (YYYY-MM-DD)" />
           </div>
           <input class="input" id="sb-proj-terms" placeholder="Commercial terms (short)" />
           <div class="card" style="box-shadow:none;background:rgba(15,23,42,0.35)">
             <div class="row" style="justify-content:space-between;align-items:center">
               <div style="font-weight:650">Operational Readiness</div>
               <div class="muted small">Keep it binary so it stays trusted.</div>
             </div>
             <div class="row" style="margin-top:10px">
               <label class="badge"><input type="checkbox" id="sb-c-capacity" /> Capacity plan</label>
               <label class="badge"><input type="checkbox" id="sb-c-trainers" /> Trainers assigned</label>
               <label class="badge"><input type="checkbox" id="sb-c-waiver" /> Waiver required</label>
               <label class="badge"><input type="checkbox" id="sb-c-comms" /> Comms ready</label>
             </div>
           </div>
           <textarea class="textarea" id="sb-proj-notes" placeholder="Notes / risks / decisions"></textarea>
           <div class="row" style="justify-content:flex-end">
             <button class="button" type="button" id="sb-proj-clear">Clear</button>
             <button class="button primary" type="submit">Save Project</button>
           </div>
         </form>
 
         <table class="table">
           <thead>
             <tr>
               <th>Project</th>
               <th>Partner</th>
               <th>Type</th>
               <th>PIC</th>
               <th>Start</th>
               <th>End</th>
               <th>Status</th>
               <th>Readiness</th>
               <th>Updated</th>
               <th>Action</th>
             </tr>
           </thead>
           <tbody>
             ${rows || `<tr><td colspan="10" class="muted">No projects yet.</td></tr>`}
           </tbody>
         </table>
       </div>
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
 
   const form = document.getElementById("sb-proj-form");
   const projId = document.getElementById("sb-proj-id");
   const projName = document.getElementById("sb-proj-name");
   const projPartner = document.getElementById("sb-proj-partner");
   const projType = document.getElementById("sb-proj-type");
   const projOwner = document.getElementById("sb-proj-owner");
   const projStatus = document.getElementById("sb-proj-status");
   const projStart = document.getElementById("sb-proj-start");
   const projEnd = document.getElementById("sb-proj-end");
   const projTerms = document.getElementById("sb-proj-terms");
   const projNotes = document.getElementById("sb-proj-notes");
 
   const cCapacity = document.getElementById("sb-c-capacity");
   const cTrainers = document.getElementById("sb-c-trainers");
   const cWaiver = document.getElementById("sb-c-waiver");
   const cComms = document.getElementById("sb-c-comms");
 
   const clearBtn = document.getElementById("sb-proj-clear");
 
   function clearForm() {
     projId.value = "";
     projName.value = "";
     projPartner.value = "";
     projType.value = "event";
     projOwner.value = "";
     projStatus.value = "planning";
     projStart.value = sbNowIsoDate();
     projEnd.value = "";
     projTerms.value = "";
     cCapacity.checked = false;
     cTrainers.checked = false;
     cWaiver.checked = true;
     cComms.checked = false;
     projNotes.value = "";
   }
 
   if (!projStart.value) projStart.value = sbNowIsoDate();
   clearBtn.addEventListener("click", clearForm);
 
   form.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
 
     const payload = {
       partner: projPartner.value.trim(),
       projectName: projName.value.trim(),
       type: projType.value,
       ownerPic: projOwner.value.trim(),
       startDate: projStart.value.trim(),
       endDate: projEnd.value.trim(),
       status: projStatus.value,
       terms: projTerms.value.trim(),
       opsChecklist: {
         capacityPlan: Boolean(cCapacity.checked),
         trainersAssigned: Boolean(cTrainers.checked),
         waiverRequired: Boolean(cWaiver.checked),
         commsReady: Boolean(cComms.checked)
       },
       notes: projNotes.value.trim(),
       updatedAt: sbNowIsoDate()
     };
 
     if (projId.value) {
       const idx = next.projects.externalCollabs.findIndex((x) => x.id === projId.value);
       if (idx >= 0) {
         next.projects.externalCollabs[idx] = { ...next.projects.externalCollabs[idx], ...payload };
         sbProjectsLog(next, "update", "project", payload.projectName);
       }
     } else {
       next.projects.externalCollabs.unshift({ id: sbUid("collab"), ...payload });
       sbProjectsLog(next, "create", "project", payload.projectName);
     }
 
     sbSave(next);
     clearForm();
     sbProjectsRender();
   });
 
   mount.addEventListener("click", (e) => {
     const target = e.target;
     if (!(target instanceof HTMLElement)) return;
 
     const edit = target.getAttribute("data-edit-proj");
     if (edit) {
       const cur = sbLoad();
       const p = cur.projects.externalCollabs.find((x) => x.id === edit);
       if (!p) return;
       projId.value = p.id;
       projName.value = sbText(p.projectName);
       projPartner.value = sbText(p.partner);
       projType.value = sbText(p.type || "event");
       projOwner.value = sbText(p.ownerPic || "");
       projStatus.value = sbText(p.status || "planning");
       projStart.value = sbText(p.startDate || sbNowIsoDate());
       projEnd.value = sbText(p.endDate || "");
       projTerms.value = sbText(p.terms || "");
       projNotes.value = sbText(p.notes || "");
       cCapacity.checked = Boolean(p.opsChecklist && p.opsChecklist.capacityPlan);
       cTrainers.checked = Boolean(p.opsChecklist && p.opsChecklist.trainersAssigned);
       cWaiver.checked =
         p.opsChecklist && typeof p.opsChecklist.waiverRequired === "boolean"
           ? Boolean(p.opsChecklist.waiverRequired)
           : true;
       cComms.checked = Boolean(p.opsChecklist && p.opsChecklist.commsReady);
       return;
     }
 
     const del = target.getAttribute("data-del-proj");
     if (del) {
       const cur = sbLoad();
       const p = cur.projects.externalCollabs.find((x) => x.id === del);
       const next = sbLoad();
       next.projects.externalCollabs = next.projects.externalCollabs.filter((x) => x.id !== del);
       if (p) sbProjectsLog(next, "delete", "project", p.projectName || "project");
       sbSave(next);
       sbProjectsRender();
     }
   });
 }
 
 document.addEventListener("DOMContentLoaded", sbProjectsRender);
