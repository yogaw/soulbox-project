 const SB_STORAGE_KEY = "sb_platform_data_v1";
 
 function sbNowIsoDate() {
   const d = new Date();
   const y = String(d.getFullYear());
   const m = String(d.getMonth() + 1).padStart(2, "0");
   const day = String(d.getDate()).padStart(2, "0");
   return `${y}-${m}-${day}`;
 }
 
 function sbUid(prefix) {
   return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;
 }
 
 function sbSeedData() {
   return {
     meta: { seededAt: sbNowIsoDate(), version: 1 },
    reports: {
      weeklyScorecards: [
        {
          id: sbUid("rpt"),
          weekStart: sbNowIsoDate(),
          revenueIdr: 0,
          attendancePct: 0,
          cancellationPct: 0,
          noShowPct: 0,
          utilizationPct: 0,
          notes: "",
          updatedAt: sbNowIsoDate()
        }
      ],
      changeLog: []
    },
     pricing: {
       packages: [
         {
           id: sbUid("pkg"),
           name: "Group Class 10-Pack",
           type: "group",
           sessions: 10,
           priceIdr: 1500000,
           validityDays: 90,
           status: "active",
           updatedAt: sbNowIsoDate()
         },
         {
           id: sbUid("pkg"),
           name: "PT 4-Pack",
           type: "pt",
           sessions: 4,
           priceIdr: 1200000,
           validityDays: 30,
           status: "active",
           updatedAt: sbNowIsoDate()
         }
       ],
       promos: [
         {
           id: sbUid("promo"),
           title: "First Class Free",
           startDate: sbNowIsoDate(),
           endDate: "",
           eligibility: "New clients only",
           rules: "One-time per client",
           status: "active",
           updatedAt: sbNowIsoDate()
         }
       ],
       changeLog: []
     },
     governance: {
       policies: [
         {
           id: sbUid("policy"),
          docUrl: "",
          title: "Group Class Cancellation Policy",
           effectiveDate: sbNowIsoDate(),
           updatedAt: sbNowIsoDate()
         }
       ],
       terms: [
         {
           id: sbUid("tc"),
          docUrl: "",
          title: "Customer Terms & Conditions v1",
          version: "v1",
           effectiveDate: sbNowIsoDate(),
           updatedAt: sbNowIsoDate()
         }
       ],
       waivers: [
         {
           id: sbUid("waiver"),
          title: "Customer Waiver",
          version: "v1",
          docUrl: "",
           content: "This is a placeholder for a liability waiver and health declaration.",
           effectiveDate: sbNowIsoDate(),
           status: "active",
           updatedAt: sbNowIsoDate()
         }
       ],
       changeLog: []
     },
     ops: {
       sops: [
         {
           id: sbUid("sop"),
           title: "Booking Confirmation (CS)",
           category: "cs",
           trigger: "New booking created or moved from waitlist",
           steps: [
             "Check booking details (class, date/time, trainer, package status)",
             "Send confirmation message using template",
             "Log confirmation result"
           ],
           say: "Kak, booking kamu sudah confirm untuk {class} pada {dateTime}. See you!",
           dont: "Jangan janjiin slot sebelum status confirm.",
           escalate: "If payment is pending or VIP override requested.",
           updatedAt: sbNowIsoDate()
         }
       ],
       csTemplates: [
         {
           id: sbUid("tmpl"),
           name: "Booking Confirm",
           channel: "WhatsApp",
           content: "Kak {name}, booking kamu sudah confirm untuk {class} {dateTime}.",
           updatedAt: sbNowIsoDate()
         }
       ],
       changeLog: []
     },
     projects: {
       externalCollabs: [
         {
           id: sbUid("collab"),
           partner: "Partner Name",
           projectName: "Weekend Activation",
           type: "event",
           ownerPic: "Ops",
           startDate: sbNowIsoDate(),
           endDate: "",
           status: "planning",
           terms: "Revenue share 60/40",
           opsChecklist: {
             capacityPlan: false,
             trainersAssigned: false,
             waiverRequired: true,
             commsReady: false
           },
           notes: "",
           updatedAt: sbNowIsoDate()
         }
       ],
       changeLog: []
     }
   };
 }
 
function sbMigrate(data) {
  const policyUrl =
    "https://docs.google.com/document/d/1UExLgrm7KNjdkl2Jkeyh6VSA5iRxTr8yKxn0wRas45U/edit?tab=t.mo7caotpwsvp#heading=h.dowp3yg0pa9";
  const commPolicyUrl =
    "https://docs.google.com/document/d/1jBKs4--7d1o7yuiSJ7yQ1XkiKG-ih5NBg_oiiApV72I/edit?tab=t.0";
  const termsUrl =
    "https://docs.google.com/document/d/1ez_16b7JwbPJZoN0fUgBFXUGXn70xVdsai_PNXLPvcg/edit?tab=t.0";
  const waiverUrl =
    "https://docs.google.com/document/d/1eFkz8LWNQnKVDdgIvM9SgQf7h6VztJaWnNmctiAkpLE/edit?tab=t.0";

  if (!data.governance) data.governance = { policies: [], terms: [], waivers: [], changeLog: [] };
  if (!Array.isArray(data.governance.policies)) data.governance.policies = [];
  if (!Array.isArray(data.governance.terms)) data.governance.terms = [];
  if (!Array.isArray(data.governance.waivers)) data.governance.waivers = [];

  const hasPolicy = data.governance.policies.some((p) => p && p.docUrl === policyUrl);
  if (!hasPolicy) {
    data.governance.policies.unshift({
      id: sbUid("policy"),
      title: "Group Class Cancellation Policy",
      docUrl: policyUrl,
      effectiveDate: sbNowIsoDate(),
      updatedAt: sbNowIsoDate()
    });
  }

  const hasCommPolicy = data.governance.policies.some((p) => p && p.docUrl === commPolicyUrl);
  if (!hasCommPolicy) {
    data.governance.policies.unshift({
      id: sbUid("policy"),
      title: "Customer Communication Policy",
      docUrl: commPolicyUrl,
      effectiveDate: sbNowIsoDate(),
      updatedAt: sbNowIsoDate()
    });
  }

  const hasTerms = data.governance.terms.some((t) => t && t.docUrl === termsUrl);
  if (!hasTerms) {
    data.governance.terms.unshift({
      id: sbUid("tc"),
      title: "Customer Terms & Conditions v1",
      version: "v1",
      docUrl: termsUrl,
      effectiveDate: sbNowIsoDate(),
      updatedAt: sbNowIsoDate()
    });
  }

  const hasWaiver = data.governance.waivers.some((w) => w && w.docUrl === waiverUrl);
  if (!hasWaiver) {
    data.governance.waivers.unshift({
      id: sbUid("waiver"),
      title: "Customer Waiver",
      version: "v1",
      docUrl: waiverUrl,
      effectiveDate: sbNowIsoDate(),
      status: "active",
      updatedAt: sbNowIsoDate()
    });
  }

  return data;
}

 function sbLoad() {
   const raw = localStorage.getItem(SB_STORAGE_KEY);
   if (!raw) {
    const seeded = sbMigrate(sbSeedData());
     localStorage.setItem(SB_STORAGE_KEY, JSON.stringify(seeded));
     return seeded;
   }
   try {
    const data = sbMigrate(JSON.parse(raw));
    sbSave(data);
    return data;
   } catch {
    const seeded = sbMigrate(sbSeedData());
     localStorage.setItem(SB_STORAGE_KEY, JSON.stringify(seeded));
     return seeded;
   }
 }
 
 function sbSave(nextData) {
   localStorage.setItem(SB_STORAGE_KEY, JSON.stringify(nextData));
 }
 
 function sbFormatIdr(amount) {
   if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return "-";
   try {
     return new Intl.NumberFormat("id-ID", {
       style: "currency",
       currency: "IDR",
       maximumFractionDigits: 0
     }).format(Number(amount));
   } catch {
     return `Rp ${String(amount)}`;
   }
 }
 
 function sbText(value) {
   return value === null || value === undefined ? "" : String(value);
 }
 
 function sbEscapeHtml(input) {
   const s = sbText(input);
   return s
     .replaceAll("&", "&amp;")
     .replaceAll("<", "&lt;")
     .replaceAll(">", "&gt;")
     .replaceAll('"', "&quot;")
     .replaceAll("'", "&#039;");
 }
