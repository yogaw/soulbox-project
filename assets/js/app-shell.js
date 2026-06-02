 function sbNavItems() {
   return [
     { href: "admin-dashboard.html", label: "Dashboard" },
     { href: "pricing.html", label: "Pricing" },
     { href: "governance.html", label: "Policies / T&C" },
    { href: "reports.html", label: "Reports" },
     { href: "sop.html", label: "SOP (CS)" },
     { href: "external-projects.html", label: "External Projects" }
   ];
 }
 
 function sbSetActiveNav(currentFile) {
   const links = document.querySelectorAll("[data-sb-nav] a");
   for (const a of links) {
     const href = a.getAttribute("href") || "";
     a.classList.toggle("active", href === currentFile);
   }
 }
 
 function sbRenderShell() {
   const root = document.getElementById("sb-app");
   if (!root) return;
 
   const pageTitle = root.getAttribute("data-page-title") || "SoulBox Platform";
   const pageSubtitle = root.getAttribute("data-page-subtitle") || "";
   const currentFile = root.getAttribute("data-current") || "";
 
   const nav = sbNavItems()
     .map(
       (item) =>
         `<a href="${sbEscapeHtml(item.href)}"><span>${sbEscapeHtml(item.label)}</span></a>`
     )
     .join("");
 
   root.innerHTML = `
     <div class="app">
       <aside class="sidebar">
         <div class="brand">
           <div>
             <div class="brand-title">SoulBox Ops</div>
             <div class="brand-subtitle">Trusted internal dashboard</div>
           </div>
           <span class="badge">v0</span>
         </div>
         <nav class="nav" data-sb-nav>
           ${nav}
         </nav>
       </aside>
       <main class="main">
         <div class="header">
           <div>
             <div class="page-title">${sbEscapeHtml(pageTitle)}</div>
             ${pageSubtitle ? `<div class="page-subtitle">${sbEscapeHtml(pageSubtitle)}</div>` : ""}
           </div>
         </div>
         <div id="sb-page"></div>
       </main>
     </div>
   `;
 
   sbSetActiveNav(currentFile);
 }
 
 document.addEventListener("DOMContentLoaded", sbRenderShell);
