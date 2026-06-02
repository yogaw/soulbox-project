 function sbOpsLog(data, action, entityType, entityName) {
   data.ops.changeLog.unshift({
     id: sbUid("chg"),
     at: new Date().toISOString(),
     action,
     entityType,
     entityName
   });
 }
 
 function sbSopRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();
 
   const sopRows = data.ops.sops
     .slice()
     .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
     .map((s) => {
       const steps = Array.isArray(s.steps) ? s.steps : [];
       return `
         <tr>
           <td>${sbEscapeHtml(s.title)}</td>
           <td><span class="pill">${sbEscapeHtml(s.category || "ops")}</span></td>
           <td class="muted small">${sbEscapeHtml(s.trigger || "")}</td>
           <td class="muted small">${sbEscapeHtml(steps.join(" • "))}</td>
           <td class="muted small">${sbEscapeHtml(s.escalate || "")}</td>
           <td class="muted small">${sbEscapeHtml(s.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-sop="${sbEscapeHtml(s.id)}">Edit</button>
             <button class="button danger" data-del-sop="${sbEscapeHtml(s.id)}">Delete</button>
           </td>
         </tr>
       `;
     })
     .join("");
 
   const tmplRows = data.ops.csTemplates
     .slice()
     .sort((a, b) => (a.name || "").localeCompare(b.name || ""))
     .map(
       (t) => `
         <tr>
           <td>${sbEscapeHtml(t.name)}</td>
           <td><span class="pill">${sbEscapeHtml(t.channel || "")}</span></td>
           <td class="muted small">${sbEscapeHtml(t.content || "")}</td>
           <td class="muted small">${sbEscapeHtml(t.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-tmpl="${sbEscapeHtml(t.id)}">Edit</button>
             <button class="button danger" data-del-tmpl="${sbEscapeHtml(t.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const logRows = data.ops.changeLog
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
         <h3>SOP Playbooks</h3>
         <div class="stack">
           <form id="sb-sop-form" class="stack">
             <input type="hidden" id="sb-sop-id" />
             <div class="row">
               <input class="input" id="sb-sop-title" placeholder="Title" required />
               <select class="select" id="sb-sop-category" required>
                 <option value="cs">cs</option>
                 <option value="ops">ops</option>
                 <option value="payment">payment</option>
                 <option value="vip">vip</option>
                 <option value="other">other</option>
               </select>
             </div>
             <input class="input" id="sb-sop-trigger" placeholder="Trigger (when this SOP applies)" />
             <textarea class="textarea" id="sb-sop-steps" placeholder="Steps (one per line)" required></textarea>
             <div class="split">
               <textarea class="textarea" id="sb-sop-say" placeholder="What to say (script)"></textarea>
               <textarea class="textarea" id="sb-sop-dont" placeholder="What not to do"></textarea>
             </div>
             <input class="input" id="sb-sop-escalate" placeholder="Escalate when..." />
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-sop-clear">Clear</button>
               <button class="button primary" type="submit">Save SOP</button>
             </div>
           </form>
 
           <table class="table">
             <thead>
               <tr>
                 <th>Title</th>
                 <th>Category</th>
                 <th>Trigger</th>
                 <th>Steps</th>
                 <th>Escalation</th>
                 <th>Updated</th>
                 <th>Action</th>
               </tr>
             </thead>
             <tbody>
               ${sopRows || `<tr><td colspan="7" class="muted">No SOP yet.</td></tr>`}
             </tbody>
           </table>
         </div>
       </div>
 
       <div class="card">
         <h3>CS Templates</h3>
         <div class="stack">
           <form id="sb-tmpl-form" class="stack">
             <input type="hidden" id="sb-tmpl-id" />
             <div class="row">
               <input class="input" id="sb-tmpl-name" placeholder="Template name" required />
               <select class="select" id="sb-tmpl-channel" required>
                 <option value="WhatsApp">WhatsApp</option>
                 <option value="Email">Email</option>
               </select>
             </div>
             <textarea class="textarea" id="sb-tmpl-content" placeholder="Message content" required></textarea>
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-tmpl-clear">Clear</button>
               <button class="button primary" type="submit">Save Template</button>
             </div>
           </form>
 
           <table class="table">
             <thead>
               <tr>
                 <th>Name</th>
                 <th>Channel</th>
                 <th>Content</th>
                 <th>Updated</th>
                 <th>Action</th>
               </tr>
             </thead>
             <tbody>
               ${tmplRows || `<tr><td colspan="5" class="muted">No templates yet.</td></tr>`}
             </tbody>
           </table>
         </div>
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
 
   const sopForm = document.getElementById("sb-sop-form");
   const sopId = document.getElementById("sb-sop-id");
   const sopTitle = document.getElementById("sb-sop-title");
   const sopCategory = document.getElementById("sb-sop-category");
   const sopTrigger = document.getElementById("sb-sop-trigger");
   const sopSteps = document.getElementById("sb-sop-steps");
   const sopSay = document.getElementById("sb-sop-say");
   const sopDont = document.getElementById("sb-sop-dont");
   const sopEscalate = document.getElementById("sb-sop-escalate");
   const sopClear = document.getElementById("sb-sop-clear");
 
   const tmplForm = document.getElementById("sb-tmpl-form");
   const tmplId = document.getElementById("sb-tmpl-id");
   const tmplName = document.getElementById("sb-tmpl-name");
   const tmplChannel = document.getElementById("sb-tmpl-channel");
   const tmplContent = document.getElementById("sb-tmpl-content");
   const tmplClear = document.getElementById("sb-tmpl-clear");
 
   function clearSopForm() {
     sopId.value = "";
     sopTitle.value = "";
     sopCategory.value = "cs";
     sopTrigger.value = "";
     sopSteps.value = "";
     sopSay.value = "";
     sopDont.value = "";
     sopEscalate.value = "";
   }
 
   function clearTemplateForm() {
     tmplId.value = "";
     tmplName.value = "";
     tmplChannel.value = "WhatsApp";
     tmplContent.value = "";
   }
 
   sopClear.addEventListener("click", clearSopForm);
   tmplClear.addEventListener("click", clearTemplateForm);
 
   sopForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
 
     const steps = sopSteps.value
       .split("\n")
       .map((x) => x.trim())
       .filter(Boolean);
 
     const payload = {
       title: sopTitle.value.trim(),
       category: sopCategory.value,
       trigger: sopTrigger.value.trim(),
       steps,
       say: sopSay.value.trim(),
       dont: sopDont.value.trim(),
       escalate: sopEscalate.value.trim(),
       updatedAt: sbNowIsoDate()
     };
 
     if (sopId.value) {
       const idx = next.ops.sops.findIndex((x) => x.id === sopId.value);
       if (idx >= 0) {
         next.ops.sops[idx] = { ...next.ops.sops[idx], ...payload };
         sbOpsLog(next, "update", "sop", payload.title);
       }
     } else {
       next.ops.sops.unshift({ id: sbUid("sop"), ...payload });
       sbOpsLog(next, "create", "sop", payload.title);
     }
 
     sbSave(next);
     clearSopForm();
     sbSopRender();
   });
 
   tmplForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
 
     const payload = {
       name: tmplName.value.trim(),
       channel: tmplChannel.value,
       content: tmplContent.value.trim(),
       updatedAt: sbNowIsoDate()
     };
 
     if (tmplId.value) {
       const idx = next.ops.csTemplates.findIndex((x) => x.id === tmplId.value);
       if (idx >= 0) {
         next.ops.csTemplates[idx] = { ...next.ops.csTemplates[idx], ...payload };
         sbOpsLog(next, "update", "template", payload.name);
       }
     } else {
       next.ops.csTemplates.unshift({ id: sbUid("tmpl"), ...payload });
       sbOpsLog(next, "create", "template", payload.name);
     }
 
     sbSave(next);
     clearTemplateForm();
     sbSopRender();
   });
 
   mount.addEventListener("click", (e) => {
     const target = e.target;
     if (!(target instanceof HTMLElement)) return;
 
     const editSop = target.getAttribute("data-edit-sop");
     if (editSop) {
       const cur = sbLoad();
       const s = cur.ops.sops.find((x) => x.id === editSop);
       if (!s) return;
       sopId.value = s.id;
       sopTitle.value = sbText(s.title);
       sopCategory.value = sbText(s.category || "cs");
       sopTrigger.value = sbText(s.trigger || "");
       sopSteps.value = Array.isArray(s.steps) ? s.steps.join("\n") : "";
       sopSay.value = sbText(s.say || "");
       sopDont.value = sbText(s.dont || "");
       sopEscalate.value = sbText(s.escalate || "");
       return;
     }
 
     const delSop = target.getAttribute("data-del-sop");
     if (delSop) {
       const cur = sbLoad();
       const s = cur.ops.sops.find((x) => x.id === delSop);
       const next = sbLoad();
       next.ops.sops = next.ops.sops.filter((x) => x.id !== delSop);
       if (s) sbOpsLog(next, "delete", "sop", s.title || "sop");
       sbSave(next);
       sbSopRender();
       return;
     }
 
     const editTmpl = target.getAttribute("data-edit-tmpl");
     if (editTmpl) {
       const cur = sbLoad();
       const t = cur.ops.csTemplates.find((x) => x.id === editTmpl);
       if (!t) return;
       tmplId.value = t.id;
       tmplName.value = sbText(t.name);
       tmplChannel.value = sbText(t.channel || "WhatsApp");
       tmplContent.value = sbText(t.content || "");
       return;
     }
 
     const delTmpl = target.getAttribute("data-del-tmpl");
     if (delTmpl) {
       const cur = sbLoad();
       const t = cur.ops.csTemplates.find((x) => x.id === delTmpl);
       const next = sbLoad();
       next.ops.csTemplates = next.ops.csTemplates.filter((x) => x.id !== delTmpl);
       if (t) sbOpsLog(next, "delete", "template", t.name || "template");
       sbSave(next);
       sbSopRender();
       return;
     }
   });
 }
 
 document.addEventListener("DOMContentLoaded", sbSopRender);
