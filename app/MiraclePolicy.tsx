"use client";

import { useEffect, useState } from "react";

const documents = {
  privacy: [
    [
      "Your records stay on your iPhone",
      "Miracle Diet uses your weights, goal, meal checks, water log, preferences and cycle and maintenance history to show your plan and progress. Protected local files are excluded from automatic device backups. We don’t receive these records, sell them, track you across apps or use your records for ads. When you accept, the app saves the policy version and time locally.",
      "سجلاتك على جهازك",
      "يستخدم تطبيق ميركل دايت وزنك وهدفك وسجل الوجبات والمياه وتفضيلاتك وسجل الدورات والتثبيت لعرض خطتك وتقدمك. تُحفظ البيانات في ملفات محمية على جهازك ومستثناة من النسخ الاحتياطي التلقائي. لا نستلم هذه السجلات ولا نبيعها أو نستخدمها للإعلانات ولا نتتبعك عبر التطبيقات. عند موافقتك يُحفظ إصدار الوثيقتين ووقت الموافقة على جهازك.",
    ],
    [
      "Backups and deletion",
      "Use Settings → Erase my records or delete the app to remove local records. You can export an encrypted backup to a destination you choose. Keep its recovery key separately. We cannot recover the key. Restoring replaces local progress. Delete exported files separately, including any cloud copies.",
      "النسخ الاحتياطي والحذف",
      "لمسح السجلات المحلية، اختر «Erase my records» في إعدادات التطبيق أو احذف التطبيق. يمكنك تصدير نسخة مشفّرة إلى وجهة تختارها. احفظ مفتاح الاسترداد بشكل منفصل، إذ لا يمكننا استعادته. تحل النسخة المستعادة محل السجلات الحالية. احذف النسخ المصدّرة والسحابية بشكل منفصل.",
    ],
    [
      "Optional reminders and sharing",
      "Reminders are scheduled on your device with permission. They can appear on your lock screen and omit your weight. Turn them off in Settings. A progress card may reveal your weight change. Review it before sharing. Only you choose where to send it. Copies outside the app remain subject to the recipient’s or service’s practices.",
      "التذكيرات والمشاركة الاختيارية",
      "تُجدول التذكيرات على جهازك بإذنك وقد تظهر على شاشة القفل دون عرض وزنك. يمكنك إيقافها من الإعدادات. قد تُظهر بطاقة التقدم مقدار التغير في وزنك. راجعها قبل مشاركتها واختر وجهتها بنفسك. تخضع النسخ خارج التطبيق لممارسات المستلم أو الخدمة التي تختارها.",
    ],
    [
      "Apple and support",
      "Apple processes payments. StoreKit provides membership status and dates without sharing your card details with us. If you ask for help, we use your contact details and message to respond. We keep correspondence as needed to resolve the request and meet legal obligations. Use the support link below for questions about access, correction or deletion. Never send weights, passwords, payment details or backup keys. External sites and messaging services apply their own policies.",
      "آبل والدعم",
      "تتولى آبل الدفع ويزوّدنا نظامها بحالة الاشتراك وتواريخه دون بيانات بطاقتك. نستخدم رسالتك ومعلومات الاتصال للرد ونحتفظ بالمراسلات بقدر الحاجة لمعالجة طلبك والوفاء بالالتزامات القانونية. استخدم رابط الدعم أدناه لطلب الاطلاع أو التصحيح أو الحذف. لا ترسل وزنك أو كلمات المرور أو بيانات الدفع أو مفاتيح الاسترداد. للمواقع وخدمات المراسلة الخارجية سياساتها الخاصة.",
    ],
  ],
  terms: [
    [
      "Before you start",
      "Miracle Diet is for adults 18 and older. It provides general meal planning and progress tracking. This restrictive plan has not been clinically reviewed. Consult a registered dietitian or qualified clinician before starting or repeating it. The app does not provide medical advice, diagnosis or treatment. Results vary. No weight loss or metabolic reset is guaranteed.",
      "قبل البدء",
      "ميركل دايت للبالغين من عمر ١٨ عاماً. يوفّر تخطيطاً عاماً للوجبات ومتابعة التقدم. هذه الخطة مقيّدة ولم تخضع لمراجعة سريرية. استشر اختصاصي تغذية مرخّصاً أو طبيباً قبل البدء أو التكرار. لا يقدّم التطبيق مشورة طبية أو تشخيصاً أو علاجاً. تختلف النتائج ولا نضمن نزول الوزن أو إعادة ضبط الأيض.",
    ],
    [
      "Your trial and membership",
      "Accepting these terms does not start a subscription. Confirm your purchase with Apple separately. Eligible users get seven free days covering Days 1–7. Apple charges the annual price shown at checkout when the trial ends unless cancelled, or immediately if you are ineligible. Active annual access includes all 28 days, maintenance after program completion and restarts.",
      "التجربة والاشتراك",
      "الموافقة على الشروط لا تبدأ اشتراكاً. أكّد الشراء بشكل منفصل لدى آبل. يحصل المؤهلون على سبعة أيام مجاناً تشمل الأيام ١ إلى ٧. تخصم آبل السعر السنوي الظاهر عند الشراء بعد انتهاء التجربة ما لم تُلغَ، أو فوراً لغير المؤهلين. يشمل الاشتراك السنوي الساري الأيام الـ٢٨ والتثبيت بعد إتمام البرنامج وإعادة البدء.",
    ],
    [
      "Renewal and cancellation",
      "The subscription renews annually until cancelled. To avoid the next charge, cancel in Apple subscriptions at least 24 hours before the trial or current period ends. Deleting the app or erasing records does not cancel billing. Restore Purchases restores eligible access with the same Apple Account. Recovering progress requires your own backup and key.",
      "التجديد والإلغاء",
      "يتجدد الاشتراك سنوياً حتى تلغيه. لتجنب الخصم التالي ألغِ الاشتراك من اشتراكات آبل قبل انتهاء التجربة أو الفترة الحالية بـ٢٤ ساعة على الأقل. حذف التطبيق أو السجلات لا يلغي الاشتراك. يعيد خيار «Restore Purchases» صلاحية الاشتراك المؤهّل باستخدام حساب آبل نفسه. تتطلب استعادة تقدمك نسختك الاحتياطية ومفتاحها.",
    ],
    [
      "Personal use",
      "Apple’s standard licence governs use of the app. Use the program for personal purposes. Review any progress card before sharing it. These terms do not limit your mandatory consumer rights. Contact us below for help.",
      "الاستخدام الشخصي",
      "تسري اتفاقية ترخيص آبل القياسية على استخدام التطبيق. استخدم البرنامج لأغراض شخصية وراجع بطاقات التقدم قبل مشاركتها. لا تحدّ هذه الشروط من حقوقك الإلزامية كمستهلك. تواصل معنا أدناه للمساعدة.",
    ],
  ],
};

export function MiracleDiet({ page }: { page: keyof typeof documents }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => {
      if (window.location.hash === "#miracle-diet") {
        setOpen(true);
        requestAnimationFrame(() =>
          document.getElementById("miracle-diet")?.scrollIntoView(),
        );
      }
    };
    show();
    window.addEventListener("hashchange", show);
    return () => window.removeEventListener("hashchange", show);
  }, []);
  return (
    <details
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      id="miracle-diet"
      style={{
        background: "#fff3f5",
        color: "#591e36",
        borderRadius: 20,
        padding: "20px 24px",
        marginBlock: 20,
        lineHeight: 1.7,
        overflowWrap: "anywhere",
      }}
    >
      <summary style={{ cursor: "pointer", fontWeight: 700 }}>
        Miracle Diet ·{" "}
        {page === "terms" ? "Terms / الشروط" : "Privacy / الخصوصية"}
      </summary>

      <p style={{ fontSize: 14 }}>
        Miracle Diet for iPhone · 23 Dec 2026 · ٢٣ ديسمبر ٢٠٢٦
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 310px),1fr))",
          gap: 28,
        }}
      >
        {([0, 2] as const).map((i) => (
          <div
            key={i}
            dir={i ? "rtl" : "ltr"}
            lang={i ? "ar" : "en"}
            style={{ textAlign: "start" }}
          >
            {documents[page].map((row) => (
              <section
                key={row[0]}
                style={{ borderTop: "1px solid #e7cdd5", paddingBlock: "15px" }}
              >
                <h3
                  style={{
                    fontSize: 18,
                    lineHeight: 1.35,
                    margin: "0 0 6px",
                    color: "#821841",
                  }}
                >
                  {row[i]}
                </h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75 }}>
                  {row[i + 1]}
                </p>
              </section>
            ))}
          </div>
        ))}
      </div>
      <nav
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          textDecoration: "underline",
          paddingBlock: 12,
        }}
      >
        <a
          href={
            page === "terms" ? "/privacy#miracle-diet" : "/terms#miracle-diet"
          }
        >
          {page === "terms"
            ? "Privacy Policy · الخصوصية"
            : "Terms of Use · الشروط"}
        </a>
        <a href="/support#miracle-diet">Support · الدعم</a>
        <a href="https://www.apple.com/legal/privacy/">
          Apple Privacy · خصوصية آبل
        </a>
      </nav>

      <div
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          textDecoration: "underline",
        }}
      >
        <a href="https://apps.apple.com/account/subscriptions">
          Apple subscriptions
        </a>
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
          Apple EULA
        </a>
      </div>
      <small>Miracle Diet only · تخص هذه الفقرة تطبيق ميركل دايت فقط</small>
    </details>
  );
}
