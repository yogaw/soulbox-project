 function sbPricingLog(data, action, entityType, entityName) {
   data.pricing.changeLog.unshift({
     id: sbUid("chg"),
     at: new Date().toISOString(),
     action,
     entityType,
     entityName
   });
 }
 
 function sbPricingRender() {
   const mount = document.getElementById("sb-page");
   if (!mount) return;
 
   const data = sbLoad();
 
   const packagesRows = data.pricing.packages
     .slice()
     .sort((a, b) => (a.name || "").localeCompare(b.name || ""))
     .map(
       (p) => `
         <tr>
           <td>${sbEscapeHtml(p.name)}</td>
           <td><span class="pill">${sbEscapeHtml(p.type)}</span></td>
           <td>${sbEscapeHtml(p.sessions)}</td>
           <td>${sbEscapeHtml(sbFormatIdr(p.priceIdr))}</td>
           <td>${sbEscapeHtml(p.validityDays)}</td>
           <td><span class="pill">${sbEscapeHtml(p.status)}</span></td>
           <td class="muted small">${sbEscapeHtml(p.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-package="${sbEscapeHtml(p.id)}">Edit</button>
             <button class="button danger" data-del-package="${sbEscapeHtml(p.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const promosRows = data.pricing.promos
     .slice()
     .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
     .map(
       (p) => `
         <tr>
           <td>${sbEscapeHtml(p.title)}</td>
           <td>${sbEscapeHtml(p.startDate || "")}</td>
           <td>${sbEscapeHtml(p.endDate || "-")}</td>
           <td class="muted small">${sbEscapeHtml(p.eligibility || "")}</td>
           <td class="muted small">${sbEscapeHtml(p.rules || "")}</td>
           <td><span class="pill">${sbEscapeHtml(p.status)}</span></td>
           <td class="muted small">${sbEscapeHtml(p.updatedAt || "")}</td>
           <td>
             <button class="button" data-edit-promo="${sbEscapeHtml(p.id)}">Edit</button>
             <button class="button danger" data-del-promo="${sbEscapeHtml(p.id)}">Delete</button>
           </td>
         </tr>
       `
     )
     .join("");
 
   const logRows = data.pricing.changeLog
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
         <h3>Packages</h3>
         <div class="stack">
           <form id="sb-package-form" class="stack">
             <input type="hidden" id="sb-package-id" />
             <div class="row">
               <input class="input" id="sb-package-name" placeholder="Package name" required />
               <select class="select" id="sb-package-type" required>
                 <option value="group">group</option>
                 <option value="yoga">yoga</option>
                 <option value="pt">pt</option>
                 <option value="combo">combo</option>
                 <option value="addon">addon</option>
               </select>
             </div>
             <div class="row">
               <input class="input" id="sb-package-sessions" type="number" placeholder="Sessions" min="0" required />
               <input class="input" id="sb-package-price" type="number" placeholder="Price (IDR)" min="0" required />
               <input class="input" id="sb-package-validity" type="number" placeholder="Validity days" min="0" required />
               <select class="select" id="sb-package-status" required>
                 <option value="active">active</option>
                 <option value="inactive">inactive</option>
               </select>
             </div>
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-package-clear">Clear</button>
               <button class="button primary" type="submit">Save Package</button>
             </div>
           </form>
 
           <table class="table">
             <thead>
               <tr>
                 <th>Name</th>
                 <th>Type</th>
                 <th>Sessions</th>
                 <th>Price</th>
                 <th>Validity</th>
                 <th>Status</th>
                 <th>Updated</th>
                 <th>Action</th>
               </tr>
             </thead>
             <tbody>
               ${packagesRows || `<tr><td colspan="8" class="muted">No packages.</td></tr>`}
             </tbody>
           </table>
         </div>
       </div>
 
       <div class="card">
         <h3>Promos</h3>
         <div class="stack">
           <form id="sb-promo-form" class="stack">
             <input type="hidden" id="sb-promo-id" />
             <div class="row">
               <input class="input" id="sb-promo-title" placeholder="Promo title" required />
               <select class="select" id="sb-promo-status" required>
                 <option value="active">active</option>
                 <option value="inactive">inactive</option>
               </select>
             </div>
             <div class="row">
               <input class="input" id="sb-promo-start" placeholder="Start date (YYYY-MM-DD)" />
               <input class="input" id="sb-promo-end" placeholder="End date (YYYY-MM-DD)" />
             </div>
             <div class="row">
               <input class="input" id="sb-promo-elig" placeholder="Eligibility" />
             </div>
             <textarea class="textarea" id="sb-promo-rules" placeholder="Rules"></textarea>
             <div class="row" style="justify-content:flex-end">
               <button class="button" type="button" id="sb-promo-clear">Clear</button>
               <button class="button primary" type="submit">Save Promo</button>
             </div>
           </form>
 
           <table class="table">
             <thead>
               <tr>
                 <th>Title</th>
                 <th>Start</th>
                 <th>End</th>
                 <th>Eligibility</th>
                 <th>Rules</th>
                 <th>Status</th>
                 <th>Updated</th>
                 <th>Action</th>
               </tr>
             </thead>
             <tbody>
               ${promosRows || `<tr><td colspan="8" class="muted">No promos.</td></tr>`}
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
 
   const pkgForm = document.getElementById("sb-package-form");
   const pkgId = document.getElementById("sb-package-id");
   const pkgName = document.getElementById("sb-package-name");
   const pkgType = document.getElementById("sb-package-type");
   const pkgSessions = document.getElementById("sb-package-sessions");
   const pkgPrice = document.getElementById("sb-package-price");
   const pkgValidity = document.getElementById("sb-package-validity");
   const pkgStatus = document.getElementById("sb-package-status");
   const pkgClear = document.getElementById("sb-package-clear");
 
   const promoForm = document.getElementById("sb-promo-form");
   const promoId = document.getElementById("sb-promo-id");
   const promoTitle = document.getElementById("sb-promo-title");
   const promoStatus = document.getElementById("sb-promo-status");
   const promoStart = document.getElementById("sb-promo-start");
   const promoEnd = document.getElementById("sb-promo-end");
   const promoElig = document.getElementById("sb-promo-elig");
   const promoRules = document.getElementById("sb-promo-rules");
   const promoClear = document.getElementById("sb-promo-clear");
 
   function clearPackageForm() {
     pkgId.value = "";
     pkgName.value = "";
     pkgType.value = "group";
     pkgSessions.value = "";
     pkgPrice.value = "";
     pkgValidity.value = "";
     pkgStatus.value = "active";
   }
 
   function clearPromoForm() {
     promoId.value = "";
     promoTitle.value = "";
     promoStatus.value = "active";
     promoStart.value = sbNowIsoDate();
     promoEnd.value = "";
     promoElig.value = "";
     promoRules.value = "";
   }
 
   if (!promoStart.value) promoStart.value = sbNowIsoDate();
 
   pkgClear.addEventListener("click", clearPackageForm);
   promoClear.addEventListener("click", clearPromoForm);
 
   pkgForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
 
     const payload = {
       name: pkgName.value.trim(),
       type: pkgType.value,
       sessions: Number(pkgSessions.value || 0),
       priceIdr: Number(pkgPrice.value || 0),
       validityDays: Number(pkgValidity.value || 0),
       status: pkgStatus.value,
       updatedAt: sbNowIsoDate()
     };
 
     if (pkgId.value) {
       const idx = next.pricing.packages.findIndex((p) => p.id === pkgId.value);
       if (idx >= 0) {
         next.pricing.packages[idx] = { ...next.pricing.packages[idx], ...payload };
         sbPricingLog(next, "update", "package", payload.name);
       }
     } else {
       next.pricing.packages.unshift({ id: sbUid("pkg"), ...payload });
       sbPricingLog(next, "create", "package", payload.name);
     }
 
     sbSave(next);
     clearPackageForm();
     sbPricingRender();
   });
 
   promoForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const next = sbLoad();
 
     const payload = {
       title: promoTitle.value.trim(),
       startDate: promoStart.value.trim(),
       endDate: promoEnd.value.trim(),
       eligibility: promoElig.value.trim(),
       rules: promoRules.value.trim(),
       status: promoStatus.value,
       updatedAt: sbNowIsoDate()
     };
 
     if (promoId.value) {
       const idx = next.pricing.promos.findIndex((p) => p.id === promoId.value);
       if (idx >= 0) {
         next.pricing.promos[idx] = { ...next.pricing.promos[idx], ...payload };
         sbPricingLog(next, "update", "promo", payload.title);
       }
     } else {
       next.pricing.promos.unshift({ id: sbUid("promo"), ...payload });
       sbPricingLog(next, "create", "promo", payload.title);
     }
 
     sbSave(next);
     clearPromoForm();
     sbPricingRender();
   });
 
   mount.addEventListener("click", (e) => {
     const target = e.target;
     if (!(target instanceof HTMLElement)) return;
 
     const editPkg = target.getAttribute("data-edit-package");
     if (editPkg) {
       const current = sbLoad();
       const p = current.pricing.packages.find((x) => x.id === editPkg);
       if (!p) return;
       pkgId.value = p.id;
       pkgName.value = sbText(p.name);
       pkgType.value = sbText(p.type || "group");
       pkgSessions.value = sbText(p.sessions);
       pkgPrice.value = sbText(p.priceIdr);
       pkgValidity.value = sbText(p.validityDays);
       pkgStatus.value = sbText(p.status || "active");
       return;
     }
 
     const delPkg = target.getAttribute("data-del-package");
     if (delPkg) {
       const current = sbLoad();
       const p = current.pricing.packages.find((x) => x.id === delPkg);
       const next = sbLoad();
       next.pricing.packages = next.pricing.packages.filter((x) => x.id !== delPkg);
       if (p) sbPricingLog(next, "delete", "package", p.name || "package");
       sbSave(next);
       sbPricingRender();
       return;
     }
 
     const editPromo = target.getAttribute("data-edit-promo");
     if (editPromo) {
       const current = sbLoad();
       const p = current.pricing.promos.find((x) => x.id === editPromo);
       if (!p) return;
       promoId.value = p.id;
       promoTitle.value = sbText(p.title);
       promoStatus.value = sbText(p.status || "active");
       promoStart.value = sbText(p.startDate || sbNowIsoDate());
       promoEnd.value = sbText(p.endDate || "");
       promoElig.value = sbText(p.eligibility || "");
       promoRules.value = sbText(p.rules || "");
       return;
     }
 
     const delPromo = target.getAttribute("data-del-promo");
     if (delPromo) {
       const current = sbLoad();
       const p = current.pricing.promos.find((x) => x.id === delPromo);
       const next = sbLoad();
       next.pricing.promos = next.pricing.promos.filter((x) => x.id !== delPromo);
       if (p) sbPricingLog(next, "delete", "promo", p.title || "promo");
       sbSave(next);
       sbPricingRender();
       return;
     }
   });
 }
 
 document.addEventListener("DOMContentLoaded", sbPricingRender);
