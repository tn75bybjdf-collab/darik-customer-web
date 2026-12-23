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
      "What “weight” means",
      "Weight is the total body weight you read on a scale and enter in pounds or kilograms. It includes body fat, water, muscle and other lean tissue, bone, and food, fluid and waste in the digestive tract. “Weight loss,” “lost,” “down” and similar labels describe a decrease in recorded scale weight. The app cannot determine how much, if any, is fat loss.",
      "ماذا يعني «الوزن»؟",
      "الوزن هو وزن الجسم الإجمالي الذي تقرؤه على الميزان وتدخله بالرطل أو الكيلوغرام. يشمل الدهون والماء والعضلات والأنسجة الأخرى والعظام وما في الجهاز الهضمي من طعام وسوائل وفضلات. تعني عبارات «فقدان الوزن» و«نزول الوزن» وما شابهها انخفاض قراءة الميزان المسجّلة. لا يستطيع التطبيق تحديد ما إذا كان هذا الانخفاض يشمل فقدان الدهون أو تقدير كميتها.",
    ],
    [
      "Why the number changes",
      "A rapid change, especially in the first week, may largely reflect water shifts. Stored carbohydrate (glycogen) holds water. Changes in carbohydrate or salt intake, hydration, hormones, bowel movements, medicines and exercise can change the reading. Water weight can return without a corresponding gain in fat. A lower number alone does not establish improved health or a lasting result.",
      "لماذا يتغيّر الرقم؟",
      "قد يرجع التغيّر السريع، خصوصاً في الأسبوع الأول، بدرجة كبيرة إلى تغيّر كمية الماء في الجسم. ترتبط الكربوهيدرات المخزّنة (الغليكوجين) بالماء. وقد تتأثر القراءة بالكربوهيدرات والملح والترطيب والهرمونات والإخراج والأدوية والتمارين. قد يعود وزن الماء دون زيادة مماثلة في الدهون. انخفاض الرقم وحده لا يثبت تحسّن الصحة أو استمرار النتيجة.",
    ],
    [
      "How to read your results",
      "The app compares entries you provide. Cumulative change compares a check-in with the starting weight of that cycle. A change between entries uses the previous reading. Conversions and rounding may affect displayed figures. Day labels identify plan milestones. Late entries, corrections and missed days can affect the interval. Scale accuracy, clothing, timing and input errors can affect the result. The app does not verify readings, measure body composition or determine what caused a change.",
      "كيف تقرأ نتائجك؟",
      "يقارن التطبيق القراءات التي تدخلها. يُحسب التغيّر التراكمي مقارنة بوزن بداية الدورة الحالية، والتغيّر بين قراءتين مقارنة بالقراءة السابقة. قد يؤثر تحويل الوحدات والتقريب في الأرقام المعروضة. تشير أرقام الأيام إلى مراحل الخطة وقد تختلف المدة الفعلية بسبب التأخير أو التصحيح أو تفويت بعض الأيام. تتأثر النتائج بدقة الميزان والملابس والتوقيت وأخطاء الإدخال. لا يتحقق التطبيق من القراءات ولا يقيس تركيب الجسم أو يحدّد سبب التغيّر.",
    ],
    [
      "No promised outcome",
      "The seven days describe trial access. They are not a deadline for results. You may lose, maintain or gain weight. No amount, rate, fat reduction, permanent result or prevention of regain is promised. Maintenance and transition menus support planning. Restarting a cycle does not reset metabolism. Examples and shared cards reflect individual entries, not typical results or proof that the app caused them.",
      "لا توجد نتيجة مضمونة",
      "الأيام السبعة هي مدة التجربة وليست مهلة لتحقيق نتيجة. قد ينخفض وزنك أو يثبت أو يرتفع. لا نضمن مقداراً أو معدل نزول أو خسارة دهون أو نتيجة دائمة أو منع عودة الوزن. قوائم التثبيت والانتقال أدوات للتخطيط. إعادة الدورة لا تعيد ضبط الأيض. الأمثلة والبطاقات المنشورة تعكس إدخالات فردية ولا تمثّل نتيجة معتادة أو دليلاً على أن التطبيق سبّب التغيّر.",
    ],
    [
      "Who the plan is for",
      "Miracle Diet offers general meal planning and self-tracking for adults 18 and older. This restrictive plan has not been clinically reviewed or tailored to your health, energy or nutrient needs. It does not diagnose, treat or monitor medical conditions. No clinician monitors your entries. A target you enter is not a recommended weight. Review the full plan with a qualified clinician or registered dietitian before starting or repeating it.",
      "لمن تناسب الخطة؟",
      "يوفّر ميركل دايت تخطيطاً عاماً للوجبات ومتابعة ذاتية للبالغين من عمر ١٨ عاماً. لم تخضع هذه الخطة المقيّدة لمراجعة سريرية ولم تُصمّم وفق حالتك الصحية أو احتياجاتك من الطاقة والمغذيات. لا يشخّص التطبيق الأمراض أو يعالجها أو يراقبها، ولا يتابع مختص إدخالاتك. الوزن المستهدف الذي تدخله ليس توصية. راجع الخطة كاملة مع طبيب أو اختصاصي تغذية مرخّص قبل البدء أو التكرار.",
    ],
    [
      "When to avoid the plan",
      "Do not use this plan if you are under 18, pregnant, breastfeeding, underweight, or have a current or previous eating disorder. If you have a medical condition, especially diabetes, heart, kidney or liver disease, take medication, or have dietary or fluid restrictions, obtain medical clearance first. Never change medication or delay care because of the app.",
      "متى يجب تجنّب الخطة؟",
      "لا تتبع الخطة إذا كنت دون ١٨ عاماً، أو في فترة الحمل أو الرضاعة، أو تعاني نقص الوزن، أو لديك اضطراب أكل حالي أو سابق. احصل على موافقة طبيبك أولاً إذا كانت لديك حالة مرضية، خصوصاً السكري أو أمراض القلب أو الكلى أو الكبد، أو تتناول أدوية، أو لديك قيود غذائية أو قيود على السوائل. لا تغيّر دواءك أو تؤجّل الرعاية بسبب التطبيق.",
    ],
    [
      "Safety comes first",
      "Restrictions can lead to inadequate nutrition, dehydration or low blood sugar. Check ingredients and allergens yourself. Skip unsafe foods. A meal window or an “unlimited” option never means you must rush, overeat or ignore hunger or fullness. Never restrict fluids or force water or caffeine to change a reading. Follow clinical advice over any app instruction. Stop if you feel unwell or tracking becomes distressing. Seek medical advice promptly and contact local emergency services for severe symptoms such as fainting, chest pain or confusion.",
      "السلامة أولاً",
      "قد يؤدي التقييد الغذائي إلى نقص التغذية أو الجفاف أو هبوط السكر. تحقّق من المكوّنات ومسببات الحساسية وتجنّب أي طعام غير آمن لك. لا يعني وقت الوجبة أو وصف الكمية بأنها «غير محدودة» وجوب الإسراع أو الإفراط في الأكل أو تجاهل الجوع أو الشبع. لا تقلّل السوائل ولا تُجبر نفسك على شرب الماء أو الكافيين لتغيير القراءة. اتبع نصيحة طبيبك قبل تعليمات التطبيق. توقّف عند الشعور بتوعك أو إذا سبّبت المتابعة ضيقاً واطلب المشورة الطبية سريعاً. اتصل بالطوارئ المحلية عند أعراض شديدة مثل الإغماء أو ألم الصدر أو الارتباك.",
    ],
    [
      "Your trial and membership",
      "Accepting these terms does not start a subscription. Confirm your purchase with Apple separately. Eligible users get seven free days covering Days 1–7. Apple charges the annual price shown at checkout when the trial ends unless cancelled, or immediately if you are ineligible. Active annual access includes all 28 days, maintenance after program completion and restarts.",
      "التجربة والاشتراك",
      "الموافقة على الشروط لا تبدأ اشتراكاً. أكّد الشراء بشكل منفصل لدى آبل. يحصل المؤهلون على سبعة أيام مجاناً تشمل الأيام ١ إلى ٧. تخصم آبل السعر السنوي الظاهر عند الشراء بعد انتهاء التجربة ما لم تُلغَ، أو فوراً لغير المؤهلين. يشمل الاشتراك السنوي الساري الأيام الـ٢٨ والتثبيت بعد إتمام البرنامج وإعادة البدء.",
    ],
    [
      "Renewal and cancellation",
      "The subscription renews annually until cancelled. To avoid the next charge, cancel in Apple subscriptions at least 24 hours before the trial or current period ends. Deleting the app or erasing records does not cancel billing. Restore Purchases restores eligible access with the same Apple Account. ",
      "التجديد والإلغاء",
      "يتجدد الاشتراك سنوياً حتى تلغيه. لتجنب الخصم التالي ألغِ الاشتراك من اشتراكات آبل قبل انتهاء التجربة أو الفترة الحالية بـ٢٤ ساعة على الأقل. حذف التطبيق أو السجلات لا يلغي الاشتراك. يعيد خيار «Restore Purchases» صلاحية الاشتراك المؤهّل باستخدام حساب آبل نفسه. ",
    ],
    [
      "Access, refunds and records",
      "Cancellation stops future renewals. Access depends on the entitlement Apple verifies and may end immediately if you cancel a trial. Request refunds through Apple at reportaproblem.apple.com. Applicable refund rights remain in effect. Restoring a purchase restores eligible membership only. Keep your encrypted backup and its key separately. Erasing the app can permanently remove local records. You control any copies you share.",
      "الوصول والاسترداد والسجلات",
      "يوقف الإلغاء التجديدات المقبلة. يعتمد الوصول على حالة الاشتراك التي تتحقق منها آبل وقد ينتهي فور إلغاء التجربة. اطلب استرداد المبالغ من آبل عبر reportaproblem.apple.com. تبقى حقوق الاسترداد المقررة قانوناً سارية. استعادة المشتريات تعيد صلاحية الاشتراك المؤهّل فقط. احتفظ بالنسخة المشفّرة ومفتاحها بشكل منفصل. قد يؤدي حذف التطبيق إلى فقدان السجلات المحلية نهائياً. أنت تختار النسخ التي تشاركها.",
    ],
    [
      "Scope and responsibility",
      "These terms apply only to Miracle Diet. Apple’s standard licence governs the software. Use the plan personally. Do not misrepresent a progress card as a verified result. The app can be unavailable and entries or reminders can be missed. Do not rely on it for urgent care. To the extent permitted by law, we exclude liability for indirect losses arising from use of the app. Nothing here limits non-waivable rights, statutory remedies, or liability for fraud, gross negligence, wilful misconduct or personal injury. Contact Support below with questions or complaints.",
      "النطاق والمسؤولية",
      "تخص هذه الشروط ميركل دايت وحده وتسري اتفاقية ترخيص آبل القياسية على البرنامج. استخدم الخطة لأغراضك الشخصية ولا تعرض بطاقة التقدم على أنها نتيجة موثّقة. قد تتعطّل الخدمة أو تفوتك إدخالات أو تذكيرات. لا تعتمد عليها للرعاية العاجلة. في حدود ما يسمح به القانون، نستبعد المسؤولية عن الخسائر غير المباشرة الناشئة عن استخدام التطبيق. لا يحدّ أي بند من الحقوق التي لا يجوز التنازل عنها أو وسائل الانتصاف القانونية أو المسؤولية عن الاحتيال أو الإهمال الجسيم أو سوء السلوك المتعمّد أو الإصابة الشخصية. للاستفسارات والشكاوى استخدم رابط الدعم أدناه.",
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
        {page === "terms" ? " · v2" : ""}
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
        {page === "terms" && (
          <a href="https://reportaproblem.apple.com/">
            Request a refund · طلب استرداد
          </a>
        )}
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
