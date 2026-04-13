// SC Buildworks — Language Toggle (EN / 中文)
const translations = {
  // Nav
  'nav-home': { en: 'Home', zh: '首頁' },
  'nav-services': { en: 'Services', zh: '服務項目' },
  'nav-estimate': { en: 'Estimate', zh: '估價' },
  'nav-projects': { en: 'Projects', zh: '作品' },
  'nav-gallery': { en: 'Gallery', zh: '相簿' },
  'nav-about': { en: 'About', zh: '關於我們' },
  'nav-quote': { en: 'Get a Quote', zh: '免費報價' },

  // Hero
  'hero-kicker': { en: 'QBCC Licensed Builder', zh: 'QBCC 持牌建築商' },
  'hero-location': { en: 'Brisbane, Gold Coast & South East Queensland', zh: '布里斯班、黃金海岸及昆士蘭東南部' },
  'hero-tagline': { en: 'Solid Craftsmanship. Superior Construction.', zh: '精湛工藝，卓越建造。' },
  'hero-subtitle': { en: 'Bathroom & kitchen renovations, room layout changes, landscaping, fencing & decking — and commercial joinery.', zh: '浴室及廚房翻新、室內格局變更、園藝景觀、圍欄及露台 — 以及商業木工裝修。' },
  'hero-cta-quote': { en: 'Get a Free Quote', zh: '免費報價' },
  'hero-cta-work': { en: 'View Our Work', zh: '查看作品' },

  // Pain section
  'pain-kicker': { en: 'Is your bathroom telling you something?', zh: '你的浴室是不是在告訴你什麼？' },
  'pain-title': { en: 'Mould. Leaks. Cracked grout.<br>It\'s more than just ugly.', zh: '發霉、漏水、瓷磚裂縫。<br>不只是不好看而已。' },
  'pain-subtitle': { en: 'Most homeowners ignore the early signs. By the time it becomes obvious, the damage behind the wall has already spread — and the repair bill has doubled.', zh: '大多數屋主都忽略早期跡象。等到問題明顯時，牆後的損壞已經擴大 — 維修費用也翻倍了。' },
  'pain-h3-1': { en: 'Leaking shower or taps?', zh: '淋浴或水龍頭漏水？' },
  'pain-p-1': { en: 'Even a small leak behind tiles can soak into the wall framing for years. The timber rots, the structure weakens — and what could have been a $15k renovation becomes a $40k structural repair.', zh: '即使瓷磚後面的小漏水，也會多年滲入牆體框架。木材腐爛、結構削弱 — 原本 $15,000 的翻新變成 $40,000 的結構維修。' },
  'pain-h3-2': { en: 'Mould & damp walls?', zh: '發霉和潮濕的牆壁？' },
  'pain-p-2': { en: 'Persistent mould means moisture is trapped inside your walls. That attracts termites, breaks down plaster and creates ongoing health risks — especially for kids and elderly family members.', zh: '持續的霉菌代表水氣困在牆內。這會招來白蟻、破壞石膏板，並持續危害健康 — 尤其是小孩和長輩。' },
  'pain-h3-3': { en: 'Cracked tiles or grout?', zh: '瓷磚或填縫劑裂開？' },
  'pain-p-3': { en: 'Cracked grout means your waterproofing is broken. Water seeps in silently every shower, spreads under the floor, and you won\'t notice — until the subfloor collapses or the ceiling below stains.', zh: '填縫劑裂開代表防水層已破損。每次淋浴時水都在悄悄滲入、擴散到地板下 — 直到地板塌陷或天花板出現水漬才會發現。' },
  'pain-truth': { en: 'The hard truth about waiting', zh: '拖延的代價' },
  'pain-act-now': { en: 'Act now', zh: '現在行動' },
  'pain-act-now-desc': { en: 'Full bathroom renovation', zh: '完整浴室翻新' },
  'pain-wait': { en: 'Wait 2–3 years', zh: '等待 2-3 年' },
  'pain-wait-desc': { en: 'Renovation + structural repairs + termite treatment', zh: '翻新 + 結構維修 + 白蟻處理' },
  'pain-note': { en: 'Figures are indicative ranges only. Every home is different — but the pattern is consistent: the longer you wait, the more it costs.', zh: '以上數字僅供參考。每個家庭情況不同 — 但規律是一致的：拖得越久，花費越高。' },
  'pain-cta-text': { en: 'Find out what your bathroom renovation would actually cost — in 2 minutes.', zh: '2 分鐘內了解你的浴室翻新實際費用。' },
  'pain-cta-btn': { en: 'Get My Free Instant Estimate', zh: '免費即時估價' },
  'pain-cta-sub': { en: 'No obligation. No site visit needed to get started.', zh: '無需義務。無需現場勘查即可開始。' },

  // Services
  'services-title': { en: 'What We Do', zh: '我們的服務' },
  'services-subtitle': { en: 'From bathroom and kitchen renovations to outdoor landscaping and commercial joinery — quality work under one builder.', zh: '從浴室和廚房翻新到戶外景觀和商業木工 — 一個建築商，全方位品質工程。' },
  'svc-1-eyebrow': { en: 'Bathrooms', zh: '浴室' },
  'svc-1-title': { en: 'Bathroom Renovations', zh: '浴室翻新' },
  'svc-1-desc': { en: 'Full bathroom strip-out and rebuild including waterproofing, tiling, vanity, fixtures and final finishes. We also handle ensuite and laundry upgrades.', zh: '完整浴室拆除重建，包括防水、瓷磚、浴櫃、衛浴設備及最終裝修。我們也處理套房浴室和洗衣房升級。' },
  'svc-2-eyebrow': { en: 'Kitchens', zh: '廚房' },
  'svc-2-title': { en: 'Kitchen Renovations', zh: '廚房翻新' },
  'svc-2-desc': { en: 'Kitchen makeovers and full renovations covering cabinetry, benchtops, splashbacks, appliance integration and layout changes.', zh: '廚房改造和全面翻新，涵蓋櫥櫃、檯面、防濺板、家電整合和格局變更。' },
  'svc-3-eyebrow': { en: 'Interior', zh: '室內' },
  'svc-3-title': { en: 'Room Layout Changes', zh: '室內格局變更' },
  'svc-3-desc': { en: 'Wall removal, partition work and interior reconfiguration to open up spaces or improve room flow — coordinated with trades throughout.', zh: '拆牆、隔間和室內重新配置，打開空間或改善動線 — 全程協調各工種。' },
  'svc-4-eyebrow': { en: 'Outdoor', zh: '戶外' },
  'svc-4-title': { en: 'Landscaping, Decking & Fencing', zh: '園藝景觀、露台及圍欄' },
  'svc-4-desc': { en: 'Outdoor projects including decks, fencing, patio slabs, retaining walls and landscaping works that add usable space and street appeal.', zh: '戶外工程包括露台、圍欄、庭院地板、擋土牆和景觀工程，增加使用空間和街道吸引力。' },
  'svc-5-eyebrow': { en: 'Commercial', zh: '商業' },
  'svc-5-title': { en: 'Commercial Joinery & Fitout Carpentry', zh: '商業木工及裝修工程' },
  'svc-5-desc': { en: 'Joinery installation, cabinetry, tiling and carpentry works for cafés, retail tenancies and commercial spaces. We handle the trade carpentry and fitout scope — ideal as a specialist subcontractor or direct engagement.', zh: '咖啡廳、零售商舖及商業空間的木工安裝、櫥櫃、瓷磚和木工工程。我們負責專業木工和裝修範圍 — 適合作為專業分包商或直接委託。' },
  'svc-6-eyebrow': { en: 'Carpentry', zh: '木工服務' },
  'svc-6-title': { en: 'Carpentry Services for Builders', zh: '建築商木工服務' },
  'svc-6-desc': { en: 'We provide reliable carpentry labour for builders and contractors — from wall framing, roof framing and lock-up through to fix-out, door hanging, trim and finish carpentry. Available as a subcontractor on residential and commercial builds across South East Queensland.', zh: '為建築商和承包商提供可靠的木工勞務 — 從牆體框架、屋頂框架和封閉工程，到收尾、門安裝、飾條和精細木工。可作為分包商承接昆士蘭東南部的住宅和商業建築項目。' },
  'svc-6-link': { en: 'Enquire about carpentry rates →', zh: '諮詢木工報價 →' },
  'svc-7-eyebrow': { en: 'Maintenance', zh: '維修保養' },
  'svc-7-title': { en: 'House Maintenance', zh: '房屋維修保養' },
  'svc-7-desc': { en: 'On-call property maintenance for homeowners and landlords. Report an issue and we\'ll arrange prompt inspection and repair — no need to chase multiple trades. Available on a contract basis for ongoing peace of mind.', zh: '為屋主和房東提供隨叫隨到的物業維修。報告問題，我們會安排及時檢查和維修 — 不需要找多個工種。可簽訂合約，長期無憂。' },
  'svc-7-link': { en: 'Enquire about a maintenance contract →', zh: '諮詢維修保養合約 →' },

  // Estimate section
  'estimate-title': { en: 'Bathroom Renovation Instant Estimate', zh: '浴室翻新即時估價' },
  'estimate-subtitle': { en: 'Answer a few questions about your bathroom and get an instant budget estimate range. Final pricing will be confirmed after a site inspection.', zh: '回答幾個關於你浴室的問題，即可獲得即時預算估價範圍。最終價格將在現場勘查後確認。' },

  // About
  'about-title': { en: 'About SC Buildworks', zh: '關於 SC Buildworks' },

  // Contact
  'contact-title': { en: 'Get In Touch', zh: '聯繫我們' },
  'contact-subtitle': { en: 'Ready to start your project? Contact us for a free, no-obligation quote.', zh: '準備開始你的項目？聯繫我們獲取免費、無義務報價。' },
  'contact-phone': { en: 'Phone', zh: '電話' },
  'contact-email': { en: 'Email', zh: '電郵' },
  'contact-area': { en: 'Service Area', zh: '服務地區' },
  'contact-area-desc': { en: 'Brisbane, Gold Coast & South East Queensland', zh: '布里斯班、黃金海岸及昆士蘭東南部' },
  'contact-ig': { en: '@sc_buildworks — DM us anytime', zh: '@sc_buildworks — 隨時私訊我們' },
  'contact-licence': { en: 'Licensed & Insured', zh: '持牌及投保' },
  'contact-licence-desc': { en: 'QBCC Licensed Builder', zh: 'QBCC 持牌建築商' },
  'contact-send': { en: 'Send Enquiry', zh: '發送查詢' },

  // FAB
  'fab-call': { en: 'Call Us', zh: '致電我們' },
  'fab-quote': { en: 'Get a Quote', zh: '免費報價' },
  'fab-estimate': { en: 'Estimate', zh: '估價' },
  'fab-work': { en: 'Our Work', zh: '作品' },
  'fab-gallery': { en: 'Gallery', zh: '相簿' },
  'fab-ig': { en: 'Instagram', zh: 'Instagram' },

  // Footer
  'footer-tagline': { en: 'Solid Craftsmanship. Superior Construction.', zh: '精湛工藝，卓越建造。' },
};

let currentLang = localStorage.getItem('sc_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('sc_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] && translations[key][lang]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[key][lang];
      } else {
        el.innerHTML = translations[key][lang];
      }
    }
  });

  // Update toggle button text
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.textContent = lang === 'en' ? '中文' : 'EN';
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.addEventListener('click', function() {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en');
    });
  }
  if (currentLang !== 'en') {
    applyLanguage(currentLang);
  }
});
