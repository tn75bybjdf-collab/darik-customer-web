"use client";

import { useEffect, useState } from "react";

const copy = {
  support: [
    "For help with the iPhone app, tell us your iOS version and what happened. Leave out health details, payment information and passwords. To recover access with the same Apple Account, select Restore Purchases. Your personal logs stay on the original device.",
    "للمساعدة في تطبيق آيفون، اذكر إصدار النظام وما حدث دون إرسال أي معلومات صحية أو بيانات دفع أو كلمات مرور. لاستعادة الاشتراك استخدم حساب آبل نفسه واضغط على Restore Purchases. تبقى سجلاتك على الجهاز الأصلي."
  ],
  privacy: [
    "Miracle Diet keeps weights, goals, meal checks, water logs and cycle history in protected local files excluded from device backups. We do not receive, sell or use these records for advertising. They remain until you erase them in the app or delete the app. Apple processes subscriptions. The app checks access through StoreKit without receiving card details. If you contact support, we use your contact details and message to handle your request. Contact us below about access or deletion. External services such as Apple and WhatsApp have their own privacy policies.",
    "يحفظ التطبيق الوزن والأهداف والوجبات والمياه وسجل الدورات في ملفات محمية على جهازك ومستثناة من النسخ الاحتياطي. لا نستلم هذه السجلات ولا نبيعها أو نستخدمها للإعلان. تبقى حتى تمسحها من التطبيق أو تحذف التطبيق. تعالج آبل الاشتراكات ويتحقق التطبيق منها دون استلام بيانات بطاقتك. عند التواصل معنا نستخدم بيانات الاتصال والرسالة لمعالجة طلبك. يمكنك طلب الوصول أو الحذف عبر وسائل الاتصال أدناه. تطبق سياسات الخصوصية الخاصة بآبل وواتساب عند استخدامهما."
  ],
  terms: [
    "For adults. Consult a qualified clinician before starting or repeating this plan. The app provides general information and tracking. Results vary. Eligible subscribers get seven free days with days 1–7. Annual access includes all 28 days, maintenance and restarts. Apple charges the price shown at checkout after the trial or immediately without a trial. Access renews yearly unless cancelled at least 24 hours before renewal. Manage or cancel in Apple subscriptions. Deleting the app does not cancel billing. Apple’s standard licence applies.",
    "للبالغين. استشر مختصاً صحياً قبل بدء الخطة أو تكرارها. يقدم التطبيق معلومات عامة وأدوات متابعة وتختلف النتائج. يحصل المؤهلون على تجربة مجانية لسبعة أيام تشمل الأيام من ١ إلى ٧. يشمل الاشتراك السنوي الأيام الـ٢٨ والتثبيت وإعادة البدء. تخصم آبل السعر المعروض بعد التجربة أو فوراً عند عدم الأهلية. يتجدد الاشتراك سنوياً ما لم يتم إلغاؤه قبل التجديد بـ٢٤ ساعة على الأقل عبر اشتراكات آبل. حذف التطبيق لا يلغي الاشتراك. تسري اتفاقية ترخيص آبل القياسية."
  ]
};

export function MiracleDiet({page}: {page: keyof typeof copy}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => {
      if (window.location.hash === "#miracle-diet") {
        setOpen(true);
        requestAnimationFrame(() => document.getElementById("miracle-diet")?.scrollIntoView());
      }
    };
    show();
    window.addEventListener("hashchange", show);
    return () => window.removeEventListener("hashchange", show);
  }, []);
  return <details open={open} onToggle={e => setOpen(e.currentTarget.open)} id="miracle-diet"
    style={{background:"#fff3f5",color:"#591e36",borderRadius:20,padding:"20px 24px",marginBlock:20,lineHeight:1.7,overflowWrap:"anywhere"}}>
    <summary style={{cursor:"pointer",fontWeight:700}}>Miracle Diet · {page === "support" ? "Support / الدعم" : page === "terms" ? "Terms / الشروط" : "Privacy / الخصوصية"}</summary>
    <p lang="en">{copy[page][0]}</p>
    <p dir="rtl" lang="ar">{copy[page][1]}</p>
    <div style={{display:"flex",gap:16,flexWrap:"wrap",textDecoration:"underline"}}>
      <a href="mailto:jjasaleh14@aol.com?subject=Miracle%20Diet">jjasaleh14@aol.com</a>
      <a href="tel:+962793009420">+962 79 300 9420</a>
      <a href="https://wa.me/962793009420?text=Miracle%20Diet">WhatsApp</a>
      <a href="https://apps.apple.com/account/subscriptions">Apple subscriptions</a>
      <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple EULA</a>
    </div>
    <small>Miracle Diet only · تخص هذه الفقرة تطبيق ميركل دايت فقط</small>
  </details>;
}
