 function sbGovLog(data, action, entityType, entityName) {
   data.governance.changeLog.unshift({
     id: sbUid("chg"),
     at: new Date().toISOString(),
     action,
     entityType,
     entityName
   });
 }
 
 function sbGovRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();

  const policies = Array.isArray(data.governance?.policies) ? data.governance.policies : [];
  const terms = Array.isArray(data.governance?.terms) ? data.governance.terms : [];
  const waivers = Array.isArray(data.governance?.waivers) ? data.governance.waivers : [];

  const policyRowsSimple = policies
    .slice()
    .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
    .map(
      (p) => `
        <tr>
          <td>${sbEscapeHtml(p.title)}</td>
          <td class="cell-doc">${p.docUrl ? `<a class="button primary" href="${sbEscapeHtml(p.docUrl)}" target="_blank" rel="noopener">Open</a>` : `<span class="muted small">—</span>`}</td>
        </tr>
      `
    )
    .join("");

  const termsRowsSimple = terms
    .slice()
    .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
    .map(
      (t) => `
        <tr>
          <td>${sbEscapeHtml(t.title)}</td>
          <td class="cell-doc">${t.docUrl ? `<a class="button primary" href="${sbEscapeHtml(t.docUrl)}" target="_blank" rel="noopener">Open</a>` : `<span class="muted small">—</span>`}</td>
        </tr>
      `
    )
    .join("");

  const waiverRowsSimple = waivers
    .slice()
    .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
    .map(
      (w) => `
        <tr>
          <td>${sbEscapeHtml(w.title)}</td>
          <td class="cell-doc">${w.docUrl ? `<a class="button primary" href="${sbEscapeHtml(w.docUrl)}" target="_blank" rel="noopener">Open</a>` : `<span class="muted small">—</span>`}</td>
        </tr>
      `
    )
    .join("");

  mount.innerHTML = `
    <div class="split">
      <div class="card">
        <h3>Policies</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Title</th>
              <th class="cell-doc">Doc</th>
            </tr>
          </thead>
          <tbody>
            ${policyRowsSimple || `<tr><td colspan="2" class="muted">No policies yet.</td></tr>`}
          </tbody>
        </table>
      </div>

      <div class="stack">
        <div class="card">
          <h3>Terms & Conditions</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Title</th>
                <th class="cell-doc">Doc</th>
              </tr>
            </thead>
            <tbody>
              ${termsRowsSimple || `<tr><td colspan="2" class="muted">No terms yet.</td></tr>`}
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3>Waiver</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Title</th>
                <th class="cell-doc">Doc</th>
              </tr>
            </thead>
            <tbody>
              ${waiverRowsSimple || `<tr><td colspan="2" class="muted">No waivers yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  return;
 
   const policyRows = data.governance.policies
     .slice()
     .sort((a, b) => (b.effectiveDate || "").localeCompare(a.effectiveDate || ""))
     .map(
       (p) => `
         <tr>
           <td>${sbEscapeHtml(p.title)}</td>
           <td><span class="pill">${sbEscapeHtml(p.category)}</span></td>
          <td>
            ${
              p.docUrl
                ? `<a class="button" href="${sbEscapeHtml(p.docUrl)}" target="_blank" rel="noopener">Open</a>`
                : `<span class="muted small">-</span>`
            }
          </td>
           <td>${sbEscapeHtml(p.effectiveDate || "")}</td>
           <td><span class="pill">${sbEscapeHtml(p.status)}</span></td>
           <td class="muted small">${sbEscapeHtml(p.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-policy="${sbEscapeHtml(p.id)}">Edit</button>
             <button class="button danger" data-del-policy="${sbEscapeHtml(p.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const termsRows = data.governance.terms
     .slice()
     .sort((a, b) => (b.effectiveDate || "").localeCompare(a.effectiveDate || ""))
     .map(
       (t) => `
         <tr>
           <td>${sbEscapeHtml(t.title)}</td>
           <td><span class="pill">${sbEscapeHtml(t.version)}</span></td>
          <td>
            ${
              t.docUrl
                ? `<a class="button" href="${sbEscapeHtml(t.docUrl)}" target="_blank" rel="noopener">Open</a>`
                : `<span class="muted small">-</span>`
            }
          </td>
           <td>${sbEscapeHtml(t.effectiveDate || "")}</td>
           <td><span class="pill">${sbEscapeHtml(t.status)}</span></td>
           <td class="muted small">${sbEscapeHtml(t.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-terms="${sbEscapeHtml(t.id)}">Edit</button>
             <button class="button danger" data-del-terms="${sbEscapeHtml(t.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const waiverRows = data.governance.waivers
     .slice()
     .sort((a, b) => (b.effectiveDate || "").localeCompare(a.effectiveDate || ""))
     .map(
       (w) => `
         <tr>
           <td>${sbEscapeHtml(w.title)}</td>
           <td><span class="pill">${sbEscapeHtml(w.version)}</span></td>
           <td class="muted small">${sbEscapeHtml(w.content)}</td>
           <td>${sbEscapeHtml(w.effectiveDate || "")}</td>
           <td><span class="pill">${sbEscapeHtml(w.status)}</span></td>
           <td class="muted small">${sbEscapeHtml(w.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-waiver="${sbEscapeHtml(w.id)}">Edit</button>
             <button class="button danger" data-del-waiver="${sbEscapeHtml(w.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const logRows = data.governance.changeLog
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
         <h3>Policies</h3>
         <div class="stack">
           <form id="sb-policy-form" class="stack">
             <input type="hidden" id="sb-policy-id" />
             <div class="row">
               <input class="input" id="sb-policy-title" placeholder="Policy title" required />
               <select class="select" id="sb-policy-category" required>
                 <option value="booking">booking</option>
                 <option value="payment">payment</option>
                 <option value="facility">facility</option>
                 <option value="vip">vip</option>
                 <option value="other">other</option>
               </select>
             </div>
              <input class="input" id="sb-policy-docurl" placeholder="Google Doc URL" />
             <div class="row">
               <input class="input" id="sb-policy-effective" placeholder="Effective date (YYYY-MM-DD)" />
               <select class="select" id="sb-policy-status" required>
                 <option value="active">active</option>
                 <option value="inactive">inactive</option>
               </select>
             </div>
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-policy-clear">Clear</button>
               <button class="button primary" type="submit">Save Policy</button>
             </div>
           </form>
 
           <table class="table">
             <thead>
               <tr>
                 <th>Title</th>
                 <th>Category</th>
                <th>Doc</th>
                 <th>Effective</th>
                 <th>Status</th>
                 <th>Updated</th>
                 <th>Action</th>
               </tr>
             </thead>
             <tbody>
               ${policyRows || `<tr><td colspan="7" class="muted">No policies.</td></tr>`}
             </tbody>
           </table>
         </div>
       </div>
 
       <div class="stack">
         <div class="card">
           <h3>Terms & Conditions</h3>
           <div class="stack">
             <form id="sb-terms-form" class="stack">
               <input type="hidden" id="sb-terms-id" />
               <div class="row">
                 <input class="input" id="sb-terms-title" placeholder="Title" required />
                 <input class="input" id="sb-terms-version" placeholder="Version (e.g., v1)" required />
               </div>
              <input class="input" id="sb-terms-docurl" placeholder="Google Doc URL" />
               <div class="row">
                 <input class="input" id="sb-terms-effective" placeholder="Effective date (YYYY-MM-DD)" />
                 <select class="select" id="sb-terms-status" required>
                   <option value="active">active</option>
                   <option value="inactive">inactive</option>
                 </select>
               </div>
               <div class="row" style="justify-content:flex-end">
                 <button class="button" type="button" id="sb-terms-clear">Clear</button>
                 <button class="button primary" type="submit">Save T&C</button>
               </div>
             </form>
 
             <table class="table">
               <thead>
                 <tr>
                   <th>Title</th>
                   <th>Version</th>
                  <th>Doc</th>
                   <th>Effective</th>
                   <th>Status</th>
                   <th>Updated</th>
                   <th>Action</th>
                 </tr>
               </thead>
               <tbody>
                 ${termsRows || `<tr><td colspan="7" class="muted">No terms yet.</td></tr>`}
               </tbody>
             </table>
           </div>
         </div>
 
         <div class="card">
           <h3>Waiver</h3>
           <div class="stack">
             <form id="sb-waiver-form" class="stack">
               <input type="hidden" id="sb-waiver-id" />
               <div class="row">
                 <input class="input" id="sb-waiver-title" placeholder="Title" required />
                 <input class="input" id="sb-waiver-version" placeholder="Version (e.g., v1)" required />
               </div>
               <textarea class="textarea" id="sb-waiver-content" placeholder="Waiver content" required></textarea>
               <div class="row">
                 <input class="input" id="sb-waiver-effective" placeholder="Effective date (YYYY-MM-DD)" />
                 <select class="select" id="sb-waiver-status" required>
                   <option value="active">active</option>
                   <option value="inactive">inactive</option>
                 </select>
               </div>
               <div class="row" style="justify-content:flex-end">
                 <button class="button" type="button" id="sb-waiver-clear">Clear</button>
                 <button class="button primary" type="submit">Save Waiver</button>
               </div>
             </form>
 
             <table class="table">
               <thead>
                 <tr>
                   <th>Title</th>
                   <th>Version</th>
                   <th>Content</th>
                   <th>Effective</th>
                   <th>Status</th>
                   <th>Updated</th>
                   <th>Action</th>
                 </tr>
               </thead>
               <tbody>
                 ${waiverRows || `<tr><td colspan="7" class="muted">No waivers yet.</td></tr>`}
               </tbody>
             </table>
           </div>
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
 
   const policyForm = document.getElementById("sb-policy-form");
   const policyId = document.getElementById("sb-policy-id");
   const policyTitle = document.getElementById("sb-policy-title");
   const policyCategory = document.getElementById("sb-policy-category");
  const policyDocUrl = document.getElementById("sb-policy-docurl");
   const policyEffective = document.getElementById("sb-policy-effective");
   const policyStatus = document.getElementById("sb-policy-status");
   const policyClear = document.getElementById("sb-policy-clear");
 
   const termsForm = document.getElementById("sb-terms-form");
   const termsId = document.getElementById("sb-terms-id");
   const termsTitle = document.getElementById("sb-terms-title");
   const termsVersion = document.getElementById("sb-terms-version");
  const termsDocUrl = document.getElementById("sb-terms-docurl");
   const termsEffective = document.getElementById("sb-terms-effective");
   const termsStatus = document.getElementById("sb-terms-status");
   const termsClear = document.getElementById("sb-terms-clear");
 
   const waiverForm = document.getElementById("sb-waiver-form");
   const waiverId = document.getElementById("sb-waiver-id");
   const waiverTitle = document.getElementById("sb-waiver-title");
   const waiverVersion = document.getElementById("sb-waiver-version");
   const waiverContent = document.getElementById("sb-waiver-content");
   const waiverEffective = document.getElementById("sb-waiver-effective");
   const waiverStatus = document.getElementById("sb-waiver-status");
   const waiverClear = document.getElementById("sb-waiver-clear");
 
   function clearPolicyForm() {
     policyId.value = "";
     policyTitle.value = "";
     policyCategory.value = "booking";
    policyDocUrl.value = "";
     policyEffective.value = sbNowIsoDate();
     policyStatus.value = "active";
   }
 
   function clearTermsForm() {
     termsId.value = "";
     termsTitle.value = "";
     termsVersion.value = "v1";
    termsDocUrl.value = "";
     termsEffective.value = sbNowIsoDate();
     termsStatus.value = "active";
   }
 
   function clearWaiverForm() {
     waiverId.value = "";
     waiverTitle.value = "";
     waiverVersion.value = "v1";
     waiverContent.value = "";
     waiverEffective.value = sbNowIsoDate();
     waiverStatus.value = "active";
   }
 
   if (!policyEffective.value) policyEffective.value = sbNowIsoDate();
   if (!termsEffective.value) termsEffective.value = sbNowIsoDate();
   if (!waiverEffective.value) waiverEffective.value = sbNowIsoDate();
 
   policyClear.addEventListener("click", clearPolicyForm);
   termsClear.addEventListener("click", clearTermsForm);
   waiverClear.addEventListener("click", clearWaiverForm);
 
   policyForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
     const payload = {
       title: policyTitle.value.trim(),
       category: policyCategory.value,
      docUrl: policyDocUrl.value.trim(),
       effectiveDate: policyEffective.value.trim(),
       status: policyStatus.value,
       updatedAt: sbNowIsoDate()
     };
 
     if (policyId.value) {
       const idx = next.governance.policies.findIndex((x) => x.id === policyId.value);
       if (idx >= 0) {
         next.governance.policies[idx] = { ...next.governance.policies[idx], ...payload };
         sbGovLog(next, "update", "policy", payload.title);
       }
     } else {
       next.governance.policies.unshift({ id: sbUid("policy"), ...payload });
       sbGovLog(next, "create", "policy", payload.title);
     }
 
     sbSave(next);
     clearPolicyForm();
     sbGovRender();
   });
 
   termsForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
     const payload = {
       title: termsTitle.value.trim(),
       version: termsVersion.value.trim(),
      docUrl: termsDocUrl.value.trim(),
       effectiveDate: termsEffective.value.trim(),
       status: termsStatus.value,
       updatedAt: sbNowIsoDate()
     };
 
     if (termsId.value) {
       const idx = next.governance.terms.findIndex((x) => x.id === termsId.value);
       if (idx >= 0) {
         next.governance.terms[idx] = { ...next.governance.terms[idx], ...payload };
         sbGovLog(next, "update", "terms", payload.title);
       }
     } else {
       next.governance.terms.unshift({ id: sbUid("tc"), ...payload });
       sbGovLog(next, "create", "terms", payload.title);
     }
 
     sbSave(next);
     clearTermsForm();
     sbGovRender();
   });
 
   waiverForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
     const payload = {
       title: waiverTitle.value.trim(),
       version: waiverVersion.value.trim(),
       content: waiverContent.value.trim(),
       effectiveDate: waiverEffective.value.trim(),
       status: waiverStatus.value,
       updatedAt: sbNowIsoDate()
     };
 
     if (waiverId.value) {
       const idx = next.governance.waivers.findIndex((x) => x.id === waiverId.value);
       if (idx >= 0) {
         next.governance.waivers[idx] = { ...next.governance.waivers[idx], ...payload };
         sbGovLog(next, "update", "waiver", payload.title);
       }
     } else {
       next.governance.waivers.unshift({ id: sbUid("waiver"), ...payload });
       sbGovLog(next, "create", "waiver", payload.title);
     }
 
     sbSave(next);
     clearWaiverForm();
     sbGovRender();
   });
 
   mount.addEventListener("click", (e) => {
     const target = e.target;
     if (!(target instanceof HTMLElement)) return;
 
     const editPolicy = target.getAttribute("data-edit-policy");
     if (editPolicy) {
       const cur = sbLoad();
       const p = cur.governance.policies.find((x) => x.id === editPolicy);
       if (!p) return;
       policyId.value = p.id;
       policyTitle.value = sbText(p.title);
       policyCategory.value = sbText(p.category || "booking");
      policyDocUrl.value = sbText(p.docUrl || "");
       policyEffective.value = sbText(p.effectiveDate || sbNowIsoDate());
       policyStatus.value = sbText(p.status || "active");
       return;
     }
 
     const delPolicy = target.getAttribute("data-del-policy");
     if (delPolicy) {
       const cur = sbLoad();
       const p = cur.governance.policies.find((x) => x.id === delPolicy);
       const next = sbLoad();
       next.governance.policies = next.governance.policies.filter((x) => x.id !== delPolicy);
       if (p) sbGovLog(next, "delete", "policy", p.title || "policy");
       sbSave(next);
       sbGovRender();
       return;
     }
 
     const editTerms = target.getAttribute("data-edit-terms");
     if (editTerms) {
       const cur = sbLoad();
       const t = cur.governance.terms.find((x) => x.id === editTerms);
       if (!t) return;
       termsId.value = t.id;
       termsTitle.value = sbText(t.title);
       termsVersion.value = sbText(t.version || "v1");
      termsDocUrl.value = sbText(t.docUrl || "");
       termsEffective.value = sbText(t.effectiveDate || sbNowIsoDate());
       termsStatus.value = sbText(t.status || "active");
       return;
     }
 
     const delTerms = target.getAttribute("data-del-terms");
     if (delTerms) {
       const cur = sbLoad();
       const t = cur.governance.terms.find((x) => x.id === delTerms);
       const next = sbLoad();
       next.governance.terms = next.governance.terms.filter((x) => x.id !== delTerms);
       if (t) sbGovLog(next, "delete", "terms", t.title || "terms");
       sbSave(next);
       sbGovRender();
       return;
     }
 
     const editWaiver = target.getAttribute("data-edit-waiver");
     if (editWaiver) {
       const cur = sbLoad();
       const w = cur.governance.waivers.find((x) => x.id === editWaiver);
       if (!w) return;
       waiverId.value = w.id;
       waiverTitle.value = sbText(w.title);
       waiverVersion.value = sbText(w.version || "v1");
       waiverContent.value = sbText(w.content);
       waiverEffective.value = sbText(w.effectiveDate || sbNowIsoDate());
       waiverStatus.value = sbText(w.status || "active");
       return;
     }
 
     const delWaiver = target.getAttribute("data-del-waiver");
     if (delWaiver) {
       const cur = sbLoad();
       const w = cur.governance.waivers.find((x) => x.id === delWaiver);
       const next = sbLoad();
       next.governance.waivers = next.governance.waivers.filter((x) => x.id !== delWaiver);
       if (w) sbGovLog(next, "delete", "waiver", w.title || "waiver");
       sbSave(next);
       sbGovRender();
       return;
     }
   });
 }
 
 document.addEventListener("DOMContentLoaded", sbGovRender);
