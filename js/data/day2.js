window.AI_ACADEMY.pages['day2'] = {
  id: 'day2',
  badge: '02 • التخطيط قبل الكود',
  title: 'التخطيط قبل الكود: اختيار الـ Stack، توزيع الأدوار، وتحديد الـ MVP في PRD.md',
  desc: 'شرح متكامل لماذا نخطط قبل كتابة سطر كود واحد، كيف ولماذا نختار الـ Tech Stack، كيف نوزع أدوار الـ AI، كيف نضيّق نطاق المشروع لميزة واحدة عبر Q&A، وما فائدة CLAUDE.md و .gitignore قبل أول commit.',
  meta: ['🧱 Tech Stack & Why', '🎭 توزيع الأدوار', '📄 PRD.md + Q&A + .gitignore'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. لماذا التخطيط قبل الكود؟ (وماذا يحدث بدونه؟)</h2>
        <p><strong>ما هو؟</strong> مرحلة كتابية قصيرة بتحوّل فكرة عامة في دماغك إلى وثيقة واضحة ومحددة (<code>PRD.md</code>) قبل ما تفتح محرر الكود أو تطلب من الـ AI إنشاء ملف واحد.</p>
        <p><strong>لماذا تفعل ذلك؟</strong> لأن الـ AI ممتاز في <em>التنفيذ</em> لكنه سيء في <em>تحديد الأولويات</em>. لو قلت له "ابني تطبيق SaaS لكذا"، هيحط لك 10 ميزات معقدة، جداول زيادة، وتكاملات غير مطلوبة، وفي نص الطريق الكود بيتشابك والمشروع يقف وما يخلصش أبداً. التخطيط بيضمن لك:</p>
        <ul>
          <li><strong>التركيز على ميزة أساسية واحدة (MVP):</strong> تطلع منتج شغّال على الإنترنت بسرعة بدل مشروع ضخم غير مكتمل.</li>
          <li><strong>مرجعية واحدة ثابتة:</strong> أي جلسة AI جديدة بتقرأ نفس الـ <code>PRD.md</code> فما تغيّرش اتجاه المشروع.</li>
          <li><strong>أقل تكلفة وتعديل:</strong> تغيير سطر في ملف خطة أسهل بـ 100 مرة من إعادة هيكلة 15 ملف كود.</li>
        </ul>
      </section>

      <section class="doc-section">
        <h2>2. اختيار الـ Tech Stack ولماذا؟</h2>
        <p><strong>ما هو القرار هنا؟</strong> اختيار اللغات والأطر وقواعد البيانات ومنصة الاستضافة اللي هتبني بيها مشروعك.<br/>
        <strong>لماذا اختيار Stack مناسب للـ AI يفرق جذرياً؟</strong> مش كل التقنيات بتتعامل معها أدوات الـ AI بنفس الكفاءة:</p>

        <div class="grid-2">
          <div class="mini-card">
            <div class="mini-card-title">🤖 1. وفرة الأمثلة في تدريب الـ AI</div>
            <p><strong>لماذا تختاره؟</strong> أطر مثل <strong>Next.js + TypeScript + Tailwind CSS</strong> و <strong>Supabase / Convex</strong> مشهورة جداً وموجودة بكثافة في بيانات تدريب الموديلات، فالـ AI بيكتبها بدقة عالية وأقل هلوسة مقارنةً بمكتبات نادرة أو حديثة جداً.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">🛡️ 2. الفحص التلقائي للأخطاء (Type Safety)</div>
            <p><strong>ماذا يفعل ولماذا تستخدمه؟</strong> استخدام <strong>TypeScript + Zod</strong> (أو Python + Pydantic) بيجبر الكود يكشف أخطاء الأسماء والأنواع لحظياً عند تشغيل <code>typecheck</code>؛ وبكده الـ Agent يكتشف غلطاته ويصلحها قبل ما توصل للمتصفح.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">⚡ 3. خدمات جاهزة بدل إدارة السيرفرات</div>
            <p><strong>لماذا تستخدمها؟</strong> استخدام قواعد بيانات وخدمات مصادقة جاهزة (مثل Supabase أو Convex أو Clerk) بيوفر عليك أسابيع من إعداد الأمان والـ Backups والـ Auth، ويخليك تركز في قيمة التطبيق الأساسية.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">☁️ 4. النشر السريع (Zero-Ops Hosting)</div>
            <p><strong>لماذا تستخدمه؟</strong> منصات مثل <strong>Vercel</strong> أو <strong>Render</strong> أو <strong>Railway</strong> بتتربط بـ GitHub وتنشر التطبيق تلقائياً مع كل Push وبتوفر Preview URL لكل فرع.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>3. توزيع الأدوار بين أدوات وجلسات الـ AI (PM / Tech Lead / Executor)</h2>
        <p><strong>ما هي الفكرة؟</strong> بدل ما تطلب من محادثة واحدة تفكر في احتياج المستخدم، وتختار المعمارية، وتكتب الكود في نفس الوقت، بتقسم الشغل على 3 أدوار ذهنية منفصلة (في جلسات مستقلة أو بأدوات مختلفة):</p>
        <p><strong>لماذا تفعل ذلك؟</strong> لأن دمج الأدوار الثلاثة في محادثة واحدة بيعمل "تضارب أهداف": الـ AI وهو بيكتب الكود بيتساهل في قرارات التصميم أو بيخترع متطلبات مش في الخطة. فصل الأدوار بيخلي كل مرحلة تراجع اللي قبلها:</p>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>الدور</th>
                <th>ماذا يفعل؟</th>
                <th>لماذا نستخدمه منفصلاً؟</th>
                <th>المخرج المكتوب</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Product Manager (PM)</strong></td>
                <td>يسألك أسئلة، يحدد المشكلة، يقص الميزات الثانوية، ويصيغ الميزة الواحدة.</td>
                <td>عشان يركز 100% على قيمة المستخدم بدون ما يتشتت بتفاصيل الكود والـ APIs.</td>
                <td><code>PRD.md</code></td>
              </tr>
              <tr>
                <td><strong>2. Tech Lead / Architect</strong></td>
                <td>يصمم تدفق البيانات، يختار المكتبات، يضع قواعد الأمان، ويقسم الشغل لمراحل.</td>
                <td>عشان يضمن إن الهيكل متماسك وبسيط وما فيهوش Over-engineering.</td>
                <td><code>CLAUDE.md</code> / <code>AGENTS.md</code> + <code>tasks.md</code></td>
              </tr>
              <tr>
                <td><strong>3. Executor (المنفذ)</strong></td>
                <td>ينفذ مهمة واحدة محددة من الخطة، يكتب الكود والاختبارات، ويشغل الـ Build.</td>
                <td>عشان يلتزم بالخطة حرفياً ولا يخترع ميزات خارج النطاق.</td>
                <td>Code + Clean Commits</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="doc-section">
        <h2>4. تحديد نطاق الـ MVP بجولة أسئلة وأجوبة (Q&amp;A) مع الـ AI</h2>
        <p><strong>ما هي جولة الـ Q&amp;A؟</strong> بدلاً من أن تكتب للـ AI أمراً مباشراً بكتابة الـ PRD أو الكود، تطلب منه أولاً أن يعمل معك <strong>مقابلة قصيرة (5 إلى 7 أسئلة)</strong> حول فكرتك.<br/>
        <strong>لماذا تفعل ذلك؟</strong> لأنك غالباً بتكون شايف الفكرة بشكل عام وفيها فجوات (مين المستخدم بالضبط؟ هل نحتاج Login؟ إيه اللي ممكن نستغنى عنه؟). أسئلة الـ AI بتكشف الغموض ده وتجبرك تختار <strong>ميزة أساسية واحدة فقط</strong>.</p>

        <h3>مثال عملي كامل: من فكرة ضخمة إلى PRD.md بميزة واحدة</h3>
        <div class="steps-list">
          <div class="step-card">
            <div class="step-num">1</div>
            <div class="step-body">
              <h4>الطلب الأول (تفعيل دور الـ PM)</h4>
              ${H.code('text', 'Prompt جولة الـ Q&A', `أنت Product Manager خبير في إطلاق مشاريع Micro-SaaS.
فكرتي: تطبيق للمستقلين لإدارة مشاريعهم، إرسال عروض أسعار، متابعة الفواتير، والدردشة مع العملاء.
قبل كتابة أي وثيقة أو كود: اسألني 5 أسئلة محددة تساعدنا نحدد ميزة أساسية واحدة فقط للـ MVP، وماذا نحذف الآن.`)}
            </div>
          </div>

          <div class="step-card">
            <div class="step-num">2</div>
            <div class="step-body">
              <h4>الأسئلة التي يطرحها الـ AI وإجابات التضييق</h4>
              <ul>
                <li><strong>س1: ما أكثر خطوة تستهلك وقت المستقل وتسبب له خسارة فرص؟</strong> ← <em>ج:</em> كتابة عرض سعر (Proposal) مقنع وسريع عند استلام وصف المشروع من العميل.</li>
                <li><strong>س2: لو التطبيق يقوم بعمل واحد فقط في النسخة الأولى، ما هو؟</strong> ← <em>ج:</em> يدخل وصف المشروع + سعر الساعة، فيخرج له عرض سعر منظم جاهز للنسخ.</li>
                <li><strong>س3: هل المستخدم محتاج تسجيل دخول (Auth) لتجربة الميزة دي؟</strong> ← <em>ج:</em> لا! إزالة الـ Auth بتخلي أي زائر يجرب الأداة في 5 ثواني.</li>
                <li><strong>س4: إيه الحاجات اللي لازم نحطها في قائمة "مش هعملها دلوقتي"؟</strong> ← <em>ج:</em> الفواتير، الدردشة، الدفع، ولوحة إدارة العملاء.</li>
              </ul>
            </div>
          </div>

          <div class="step-card">
            <div class="step-num">3</div>
            <div class="step-body">
              <h4>النتيجة: وثيقة <code>PRD.md</code> واضحة ومحددة</h4>
              ${H.code('markdown', 'PRD.md (الناتج النهائي للخطة)', `# PRD: ProposalSnap (MVP)

## 1. المشكلة (Problem)
المستقلون يقضون 1-2 ساعة في صياغة كل عرض سعر يدوياً، مما يؤخر الرد على العملاء.

## 2. الميزة الأساسية الواحدة (Single Core Feature)
تحويل وصف مشروع العميل + سعر الساعة إلى عرض سعر منظم (المخرجات، الجدول الزمني، التسعير) قابل للنسخ الفوري.

## 3. الـ Tech Stack المختار ولماذا
- Next.js (App Router) + TypeScript + Tailwind: لسرعة بناء الواجهة والـ API في مشروع واحد.
- Zod: للتحقق الصارم من المدخلات.
- Upstash Ratelimit: لحماية الـ Endpoint العام من الاستهلاك العشوائي.
- Vercel: نشر فوري وبيئة Preview.

## 4. خارج النطاق حالياً (Non-Goals / اللي مش هعمله)
- ❌ تسجيل دخول وحسابات مستخدمين (No Auth)
- ❌ قاعدة بيانات لحفظ العروض السابقة
- ❌ بوابة دفع أو إرسال إيميلات أو دردشة`)}
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>5. ملفات <code>CLAUDE.md</code> (أو <code>AGENTS.md</code>) و <code>.gitignore</code> قبل أول Commit</h2>
        <p>قبل ما تنشئ أي ملف كود وتنفذ أول <code>git commit</code>، هناك ملفان وجودهما من البداية يحمي مشروعك:</p>

        <div class="grid-2">
          <div class="mini-card">
            <div class="mini-card-title">🛡️ <code>.gitignore</code> — ما هو ولماذا قبل أول Commit؟</div>
            <p><strong>ما هو؟</strong> قائمة بالملفات والمجلدات التي يجب على Git تجاهلها وعدم تتبعها.<br/>
            <strong>لماذا قبل أول Commit؟</strong> لو عملت Commit وفيه ملف <code>.env</code> بالغلط، مفتاح الـ API بتاعك بيتخزن في تاريخ الـ Git للأبد! حتى لو مسحته في Commit تاني، أي حد يقدر يشوفه في الـ History. وجود <code>.gitignore</code> من الصفر يمنع الكارثة دي.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">📜 <code>CLAUDE.md</code> / <code>AGENTS.md</code> — ما هو ولماذا؟</div>
            <p><strong>ما هو؟</strong> ملف قواعد المشروع الدائمة للـ AI (الـ Stack، أوامر البناء، قواعد الأمان، وأسلوب الكود).<br/>
            <strong>لماذا من البداية؟</strong> عشان من أول ملف يكتبه الـ Agent يلتزم بقواعدك (مثلاً: استخدم Zod، لا تكتب أسرار في الكود، لا تعدل ملفات خارج المهمة) بدل ما تعيد تصحيح الكود بعدين.</p>
          </div>
        </div>

        ${H.callout('info', 'ملاحظة بخصوص Spec Kit', `
          <p>لو سمعت عن أداة <strong>Spec Kit</strong> (التي تُستخدم أحياناً لتوليد مواصفات ضخمة قبل الكود)، اعلم إنها مبنية على منهجية <em>Spec-Driven Development</em>. المنهجية دي بتضيف خطوات وملفات كتير قد تكون ثقيلة على مشاريع الـ MVP، وهنشرح نقدها الكامل وإمتى تستغني عنها في القسم 05 وقسم التوسع.</p>
        `)}
      </section>
    `;
  }
};
