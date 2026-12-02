window.AI_ACADEMY.pages['final'] = {
  id: 'final',
  badge: '06-07 • المشروع النهائي',
  title: 'الدليل التطبيقي الكامل لبناء وإطلاق مشروع حقيقي للـ Production',
  desc: 'شرح وافي لكل خطوة من خطوات بناء وإطلاق تطبيقك النهائي (Web App أو Micro-SaaS أو Bot/API): لماذا نلتزم بميزة واحدة وبدون Auth غير ضروري؟ كيف نرسم الـ Architecture Diagram؟ ولماذا نقسم الشغل إلى بناء ثم تدقيق ونشر ومراقبة؟',
  meta: ['🎯 ميزة واحدة + لا Auth زائد', '📐 Mermaid / Excalidraw', '📡 معايير الإطلاق الـ 7'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. قاعدة النطاق الذهبية: لماذا ميزة واحدة فقط وبدون Auth غير ضروري؟</h2>
        <p><strong>ما هي قاعدة النطاق؟</strong> حصر النسخة الأولى (MVP) في <strong>ميزة أساسية واحدة فقط</strong>، وعدم إضافة نظام تسجيل دخول (Auth) إلا إذا كان التطبيق مستحيلاً بدونه (مثل حفظ بيانات خاصة بكل مستخدم على حدة).</p>
        <p><strong>لماذا نلتزم بهذه القاعدة بصرامة؟</strong></p>
        <ul>
          <li><strong>كل ميزة إضافية تضاعف التعقيد والأخطاء:</strong> إضافة Auth + Profile + Settings + Dashboard بتزود 15–20 ملف وبتفتح باب ثغرات الصلاحيات والـ Session والـ IDOR، وده غالباً بيخلي المشروع يقف قبل ما يوصل للـ Production.</li>
          <li><strong>الهدف الحقيقي:</strong> مشروع صغير منشور على رابط حقيقي ومختبَر ومراقَب بالتنبيهات أحسن بكتير من مشروع ضخم شغال على <code>localhost</code> بس ومش مكتمل.</li>
        </ul>
      </section>

      <section class="doc-section">
        <h2>2. المرحلة الأولى (التصميم والبناء المنظم)</h2>
        <div class="steps-list">
          <div class="step-card">
            <div class="step-num">1</div>
            <div class="step-body">
              <h4>كتابة <code>PRD.md</code> مختصر</h4>
              <p><strong>ما هو ولماذا؟</strong> وثيقة من صفحة واحدة بتحفظ تركيزك وتركيز الـ AI على المشكلة والميزة الواحدة والـ Tech Stack وما هو خارج النطاق (Non-Goals).</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-num">2</div>
            <div class="step-body">
              <h4>رسم Architecture / Data Flow Diagram (بـ Excalidraw أو Mermaid.js)</h4>
              <p><strong>ما هو؟</strong> رسم بياني بيوضح رحلة البيانات من لحظة ما المستخدم يضغط الزرار في المتصفح لحد ما النتيجة ترجع له (مروراً بالـ Validation والـ Rate Limit والـ DB/LLM والمراقبة).</p>
              <p><strong>لماذا نرسمه قبل الكود؟</strong> لأن الرسم بيكشف أي حلقة مفقودة في التصميم (مثلاً: مين بيعمل Rate Limit؟ هل الـ LLM بيتنادى من السيرفر ولا المتصفح؟)، وكمان لما تحط كود Mermaid.js في <code>README.md</code>، GitHub بيعرضه كرسم بياني واضح للـ Agents ولأي مطور يقرأ المشروع:</p>
              ${H.code('mermaid', 'مثال Architecture & Data Flow Diagram بـ Mermaid.js', `flowchart LR
    U[User Browser] -->|1. Submit Input| API["Next.js /api/process"]
    API -->|2. Zod Validation| VAL{Valid?}
    VAL -- No --> ERR[400 Bad Request]
    VAL -- Yes --> RL[Upstash Rate Limit]
    RL -->|3. Untrusted XML Tags| LLM[LLM Provider]
    LLM -->|4. Structured JSON| API
    API -->|5. Final Output| U
    UR[UptimeRobot] -->|Every 5m| H["/api/health (200 OK)"]
    U -.->|Sessions & Errors| PH[PostHog]`)}
            </div>
          </div>
          <div class="step-card">
            <div class="step-num">3</div>
            <div class="step-body">
              <h4>إعداد <code>AGENTS.md</code> + <code>.gitignore</code> والبناء بـ Commits منظمة</h4>
              <p><strong>ماذا نفعل ولماذا؟</strong> تأسيس قواعد الـ Agent ومنع تسريب <code>.env</code> أولاً، ثم بناء الميزة على مراحل صغيرة (Backend ثم UI) مع فحص <code>git diff</code> وعمل Commit مستقل لكل مرحلة شغالة عشان تضمن سهولة التراجع والمراجعة.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>3. المرحلة الثانية (المراجعة والأمان والإطلاق والمراقبة)</h2>
        <p><strong>لماذا نفصل مرحلة الإطلاق عن مرحلة البناء؟</strong> لما تخلص كتابة الكود، دماغك بتبقى متحمسة للنتيجة فبتعدّي على التفاصيل بسرعة. تخصيص مرحلة مستقلة للمراجعة والأمان والمراقبة بيمنع تسرب الثغرات للـ Production:</p>
        <div class="grid-2">
          <div class="mini-card">
            <div class="mini-card-title">🔍 1. المراجعة + Security Audit</div>
            <p><strong>ماذا تفعل ولماذا؟</strong> مراجعة الـ <code>git diff</code> يدوياً، ثم تشغيل Security Audit Sub-agent في جلسة نظيفة لفحص Validation و Rate Limiting و Middleware و Prompt Injection وإصلاح كل الثغرات قبل الرفع العام.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">☁️ 2. النشر على الاستضافة</div>
            <p><strong>ماذا تفعل ولماذا؟</strong> ربط مستودع GitHub بمنصة مثل <strong>Vercel</strong> أو <strong>Render</strong> أو <strong>Railway</strong>، وإدخال متغيرات البيئة (Environment Variables) في إعدادات المنصة حتى تظل الأسرار معزولة تماماً عن الكود المصدري.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">🧪 3. الاختبار اليدوي على الـ Production</div>
            <p><strong>لماذا؟</strong> لأن تقرير الـ Agent أو نجاح الاختبار محلياً لا يضمن إن الرابط الحي شغال. افتح الرابط في متصفح Incognito، نفذ الميزة كاملة، وراقب DevTools Network &amp; Console.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">📡 4. المراقبة وإثبات التنبيهات</div>
            <p><strong>لماذا؟</strong> تشغيل PostHog لرصد أي أخطاء عند المستخدمين، وربط UptimeRobot/Better Stack بمسار <code>/api/health</code> مع تجربة إرسال تنبيه فعلي إلى Telegram أو Discord أو الإيميل للتأكد إن نظام الإنذار شغّال.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>4. نماذج مشاريع MVP متكاملة (اختر الفكرة والـ Stack الأنسب)</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>نوع التطبيق</th>
                <th>الميزة الواحدة</th>
                <th>الـ Tech Stack المقترح</th>
                <th>أهم نقطة أمان تحميها</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Web App (بدون Auth)</strong></td>
                <td>محلل عقود أو عروض أسعار يكشف البنود الغامضة والمخاطر</td>
                <td>Next.js + Zod + Upstash + Vercel</td>
                <td>حماية الـ Prompt Injection + Rate Limit</td>
              </tr>
              <tr>
                <td><strong>Micro-SaaS (Real-time)</strong></td>
                <td>Webhook Debugger يعرض طلبات HTTP الواردة لحظياً للمطورين</td>
                <td>Next.js + Convex + Clerk + Vercel</td>
                <td>حد أقصى لحجم الـ Payload + عزل بيانات كل مستخدم (IDOR)</td>
              </tr>
              <tr>
                <td><strong>Bot / API</strong></td>
                <td>بوت يراقب مصادر RSS أو وظائف ويُرسل تنبيهات مفلترة على Telegram</td>
                <td>Node.js / FastAPI + Cron + Render/Railway</td>
                <td>التحقق من توقيع Webhook Telegram + حماية الـ Bot Token</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="doc-section">
        <h2>5. المعايير الـ 7 لاكتمال المشروع النهائي (ولماذا كل معيار مهم؟)</h2>
        <ol>
          <li><strong><code>PRD.md</code> مختصر + Architecture / Data Flow Diagram:</strong> يثبت وضوح الرؤية وتدفق البيانات قبل الكود.</li>
          <li><strong><code>AGENTS.md</code> نظيف ومختصر:</strong> يثبت إنك تدير سياق الـ AI بقواعد هندسية منضبطة.</li>
          <li><strong>GitHub Repo بـ Commits منظمة وبدون أي <code>.env</code> أو API keys:</strong> يثبت انضباط Git وحماية الأسرار.</li>
          <li><strong>نتيجة Security Audit مع إصلاح الثغرات المكتشفة:</strong> يثبت إن الكود مفحوص ضد ثغرات الإدخال والـ Rate Limit و Prompt Injection.</li>
          <li><strong>اختبار يدوي للميزة الأساسية على الـ Production:</strong> يثبت إنك اختبرت التطبيق بنفسك ولم تكتفِ بتقرير الـ Agent.</li>
          <li><strong>رابط شغال على Vercel أو Render أو Railway:</strong> يثبت إن التطبيق وصل بالفعل لبيئة إنتاج متاحة للجمهور.</li>
          <li><strong>لقطة للمراقبة (PostHog / UptimeRobot / Better Stack) + إثبات تفعيل التنبيه:</strong> يثبت إنك تراقب الأعطال لحظياً بعد الإطلاق.</li>
        </ol>
      </section>
    `;
  }
};
