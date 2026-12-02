window.AI_ACADEMY.pages['day3'] = {
  id: 'day3',
  badge: '03 • من الفكرة للتنفيذ',
  title: 'إدارة السياق والـ Agents: AGENTS.md، tasks.md، /compact، Orchestrator، و Skills',
  desc: 'شرح وافي ومفصل لكل أداة ومنهجية في مرحلة التنفيذ: لماذا نراجع الـ PRD يدوياً؟ كيف يعمل AGENTS.md ولماذا ينجو من الـ Compaction؟ كيف نقسم tasks.md؟ متى نستخدم /compact؟ وكيف يعمل نمط Orchestrator والـ Custom Skills؟',
  meta: ['📜 AGENTS.md & tasks.md', '🗜️ Context & /compact', '🤖 Orchestrator & Skills'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. مراجعة <code>PRD.md</code> يدوياً قبل بدء الكود</h2>
        <p><strong>ما هي؟</strong> قراءة وثيقة المتطلبات التي كتبها الـ AI سطراً بسطر وتعديلها بيدك قبل ما تتحول لمهام تنفيذية.<br/>
        <strong>لماذا تفعل ذلك؟</strong> لأن الـ AI أحياناً يضيف جملة تبدو بريئة في الـ PRD (مثل: <em>"ويمكن للمستخدم تعديل إعدادات حسابه لاحقاً"</em>) لو مرّرتها من غير حذف، الـ Agent المنفذ هيفترض إنك عايز قاعدة بيانات وشاشة تسجيل دخول وملف شخصي! مراجعتك اليدوية بتضمن إن كل سطر في الـ PRD مقصود فعلاً، وإن حدود الأمان (مثل الحد الأقصى لحجم الملف أو طول النص) محددة بوضوح.</p>
      </section>

      <section class="doc-section">
        <h2>2. ملف <code>AGENTS.md</code>: ما هو؟ كيف يعمل؟ ولماذا يجب أن يكون قصيراً ودقيقاً؟</h2>
        <p><strong>ما هو؟</strong> ملف نصي بصيغة Markdown يُوضع في جذر المشروع، يضم القواعد الثابتة للمشروع (التقنيات، أوامر الفحص، القيود الهندسية، والمحظورات).</p>
        <p><strong>ماذا يفعل وكيف يعمل تقنياً؟</strong></p>
        <ul>
          <li><strong>يُحقن تلقائياً في سياق كل Agent:</strong> سواء بدأت محادثة رئيسية في OpenCode أو Antigravity أو استدعيت 4 Sub-agents بالتوازي، الأداة تقرأ <code>AGENTS.md</code> وتضعه في مقدمة ذاكرة كل Agent.</li>
          <li><strong>محصّن ضد الـ Compaction:</strong> عندما تطول المحادثة ويتم تلخيصها (<code>/compact</code>)، رسائل الحوار القديمة تُختصر، لكن ملف <code>AGENTS.md</code> يُعاد تحميله بالكامل في السياق، فلا تضيع قواعد مشروعك أبداً.</li>
        </ul>
        <p><strong>لماذا يجب أن يكون قصيراً ودقيقاً (40 إلى 90 سطر)؟</strong><br/>
        لو حوّلت <code>AGENTS.md</code> لمقال طويل من 500 سطر، بيحصل مشكلتين: (1) بيستهلك مساحة من Context Window كل Sub-agent في كل خطوة، و(2) الموديلات بتعاني من ظاهرة <em>"Lost in the Middle"</em> لما التعليمات تطول فتبدأ تنسى قواعد مهمة في وسط الملف. الاختصار والصرامة هم سر التزام الـ AI.</p>

        ${H.code('markdown', 'AGENTS.md — نموذج عملي قصير ومضبوط', `# AGENTS.md

## Project & Stack
- ProposalSnap MVP: Next.js 15 (App Router), TypeScript strict, Tailwind CSS, Zod.
- Keep business logic inside \`src/services/\` and Zod schemas inside \`src/schemas/\`.

## Verification Commands
- \`npm run typecheck\` (must pass with 0 errors after each milestone)
- \`npm run lint\`
- \`npm run build\`

## Hard Rules
1. Never hardcode API keys or secrets; read from \`process.env\` on the server only.
2. Validate every API input with Zod \`safeParse\` and return HTTP 400 on failure.
3. Keep files modular (< 200 lines); reuse helpers instead of duplicating code.
4. Before modifying 3+ files, enter Plan Mode and wait for approval.
5. Do not report a feature as working unless commands/tests actually passed.

## Known Stack Gotchas
- Next.js 15: \`params\`, \`searchParams\`, and \`cookies()\` are async — always \`await\` them.`)}
      </section>

      <section class="doc-section">
        <h2>3. تقسيم المشروع في <code>tasks.md</code> (Milestones ← مهام تفصيلية)</h2>
        <p><strong>ما هو <code>tasks.md</code>؟</strong> خريطة طريق تنفيذية تترجم <code>PRD.md</code> إلى مراحل كبرى (Milestones)، وتحت كل مرحلة مهام صغيرة ذرية (Atomic Tasks).<br/>
        <strong>لماذا نستخدمه؟</strong> لو قلت للـ AI <em>"ابني التطبيق الموجود في PRD.md"</em> دفعة واحدة، هيحاول يكتب 20 ملف مع بعض، ينسى يربط الـ Types، وتظهر عشرات الأخطاء المتداخلة. أما التقسيم بيخليك:</p>
        <ul>
          <li>تنفذ مهمة واحدة واضحة في كل خطوة.</li>
          <li>تتأكد إن كل Milestone ينتهي بـ Build ناجح + <strong>Git Commit</strong> مستقل تقدر ترجع له.</li>
          <li>تتابع التقدم الفعلي وتمنع الـ Agent من القفز لميزات غير مطلوبة.</li>
        </ul>

        ${H.code('markdown', 'tasks.md — مثال عملي منظم', `# Implementation Plan (tasks.md)

## Milestone 1: Foundation & Health Check
- Task 1.1: Initialize Next.js 15 + TypeScript strict + Tailwind CSS.
- Task 1.2: Verify \`.gitignore\` excludes \`.env*\` and create \`.env.example\`.
- Task 1.3: Add \`GET /api/health\` returning \`200 OK\`.
- Done Criteria: \`npm run build\` passes cleanly.

## Milestone 2: Core Feature Backend
- Task 2.1: Create Zod schema \`ProposalInputSchema\` in \`src/schemas/proposal.ts\`.
- Task 2.2: Build \`POST /api/generate\` with Zod validation and rate limiting.
- Done Criteria: Valid JSON returns 200; invalid input returns 400.

## Milestone 3: Core Feature UI & Manual QA
- Task 3.1: Build input form + loading/error states + copyable proposal view.
- Done Criteria: Tested end-to-end manually in browser with 0 console errors.`)}
      </section>

      <section class="doc-section">
        <h2>4. أمر <code>/compact</code> و <code>Plan Mode</code>: كيف نحمي جودة السياق؟</h2>

        <div class="grid-2">
          <div class="mini-card">
            <div class="mini-card-title">🗜️ ما هو <code>/compact</code> ولماذا نستخدمه بين المراحل؟</div>
            <p><strong>المشكلة (Context Rot):</strong> مع استمرار الشات، الذاكرة بتتملي برسائل أخطاء قديمة، نواتج Terminal طويلة، ومحاولات تصحيح منتهية؛ ده بيشتت انتباه الموديل ويقلل ذكاءه ويزيد التكلفة.</p>
            <p style="margin-top:8px"><strong>ماذا يفعل <code>/compact</code>؟</strong> بيلخص المحادثة السابقة في ملخص مركز يحفظ القرارات المهمة والملفات اللي اتعدلت، ويمسح الحشو الزائد. <strong>لماذا هو أفضل من البدء من الصفر بين المراحل؟</strong> لأنه بيحفظ تسلسل الفهم بين Milestone 1 و Milestone 2 مع استرجاع مساحة السياق النظيفة (أما عند الانتقال لميزة مختلفة تماماً أو قبل الفحص الأمني، ففتح Session جديدة أفضل).</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">📐 ما هو <code>Plan Mode</code> ولماذا قبل تعديل ملفات كتير؟</div>
            <p><strong>ما هو؟</strong> وضع بيجبر الـ Agent يقرأ المشروع ويكتب خطة مفصلة (أي ملفات ستنشأ أو تتعدل، وماذا سيتغير في كل منها) بدون ما يلمس أي ملف فعلياً.</p>
            <p style="margin-top:8px"><strong>لماذا تفعّله؟</strong> لو المهمة بتعدل 4 أو 5 ملفات، غلطة واحدة في فهم المعمارية هتخرب كل الملفات دي. مراجعة الخطة الأول تمنع الأخطاء الكارثية وتوفر وقت التصحيح والتراجع.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>5. نمط الـ Orchestrator وتوزيع المهام على Sub-agents بالتوازي</h2>
        <p><strong>ما هو؟</strong> نمط معماري لإدارة الـ AI يشبه مدير الفريق والموظفين المتخصصين: وكيل رئيسي (<strong>Orchestrator</strong>) يقرأ الخطة ولا يغرق نفسه في التفاصيل، بل يوزع المهام المستقلة على وكلاء فرعيين (<strong>Sub-agents</strong>) يعملون في نفس الوقت (بالتوازي).</p>
        <p><strong>ماذا يفعل ولماذا نستخدمه؟</strong></p>
        <ul>
          <li><strong>عزل السياق (Context Isolation):</strong> الـ Sub-agent اللي بيبحث في التوثيق وبيقرأ 10 ملفات بيرجع للمدير بملخص 10 أسطر فقط — فـ سياق المدير يفضل نظيفاً!</li>
          <li><strong>السرعة (Parallelism):</strong> بدل ما تستنى مهمة تخلص عشان تبدأ اللي بعدها، Sub-agent بيبني الـ Backend والتاني بيبني الـ UI أو الاختبارات في وقت واحد (عند عدم وجود اعتمادية متبادلة).</li>
          <li><strong>تخصص الدور:</strong> Sub-agent يركز على التنفيذ، و Sub-agent تاني بسياق نظيف تماماً يراجع الكود ويكتشف الثغرات.</li>
        </ul>

        <div class="diagram-box">
          <svg viewBox="0 0 760 215" width="100%" height="215" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-weight="700" text-anchor="middle">
              <rect x="265" y="15" width="230" height="58" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>
              <text x="380" y="40" fill="#e0e7ff" font-size="14">Orchestrator Agent</text>
              <text x="380" y="59" fill="#a5b4fc" font-size="11">يقرأ الخطة ويوزع المهام المستقلة</text>

              <line x1="315" y1="73" x2="120" y2="125" stroke="#818cf8" stroke-width="2" marker-end="url(#arr3)"/>
              <line x1="380" y1="73" x2="380" y2="125" stroke="#818cf8" stroke-width="2" marker-end="url(#arr3)"/>
              <line x1="445" y1="73" x2="640" y2="125" stroke="#818cf8" stroke-width="2" marker-end="url(#arr3)"/>

              <rect x="20" y="130" width="200" height="68" rx="10" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="120" y="156" fill="#f1f5f9" font-size="13">Sub-agent 1: Researcher</text>
              <text x="120" y="177" fill="#94a3b8" font-size="11">يفحص الـ Docs دون تلويث السياق</text>

              <rect x="280" y="130" width="200" height="68" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="380" y="156" fill="#f1f5f9" font-size="13">Sub-agent 2: Builder</text>
              <text x="380" y="177" fill="#94a3b8" font-size="11">ينفذ الكود حسب tasks.md</text>

              <rect x="540" y="130" width="200" height="68" rx="10" fill="#1e293b" stroke="#f43f5e" stroke-width="2"/>
              <text x="640" y="156" fill="#f1f5f9" font-size="13">Sub-agent 3: Reviewer</text>
              <text x="640" y="177" fill="#94a3b8" font-size="11">يفحص الجودة والأمان بحياد</text>
            </g>
          </svg>
        </div>
      </section>

      <section class="doc-section">
        <h2>6. Skills مخصصة (<code>SKILL.md</code> و <code>skill-creator</code>)</h2>
        <p><strong>ما هي الـ Skill؟</strong> مجلد صغير جوه المشروع (يبدأ بملف <code>SKILL.md</code>) بيحتوي على تعليمات متخصصة، أنماط كود حديثة، أو خطوات تشغيل لأداة معينة.<br/>
        <strong>لماذا نستخدمها وما المشكلة التي تحلها؟</strong></p>
        <ul>
          <li><strong>مشكلة المعلومات القديمة (Training Cutoff):</strong> الـ AI ممكن يكتب لك كود قديم (Deprecated) لمكتبة اتحدثت بعد ما اتدرب عليها. لما تحط له Skill محدثة بالتوثيق الجديد، بيكتب الكود الصحيح من أول مرة!</li>
          <li><strong>مشكلة حشو <code>AGENTS.md</code>:</strong> بدل ما تحط تفاصيل كل مكتبة جوه <code>AGENTS.md</code>، الـ Agent بيشوف بس اسم ووصف الـ Skill (سطرين)، وما بيفتحش ملف <code>SKILL.md</code> بالكامل إلا لما يشتغل فعلاً على الجزء ده (Progressive Disclosure).</li>
          <li><strong>ما هو <code>skill-creator</code>؟</strong> أداة أو Skill جاهزة بتساعدك تولّد هيكل ملفات الـ <code>SKILL.md</code> بالصيغة القياسية تلقائياً وتتحقق من صحة كتابتها.</li>
        </ul>

        ${H.code('markdown', '.agents/skills/modern-nextjs-api/SKILL.md', `---
name: modern-nextjs-api
description: Modern Next.js 15 App Router patterns for Route Handlers, async params/cookies, and Zod validation. Load when creating or editing API routes.
---

# Next.js 15 API Standard

## Critical Updates (Do Not Use Legacy Patterns)
- \`params\`, \`searchParams\`, and \`cookies()\` are asynchronous — always \`await\` them.
- Always parse request JSON safely inside \`try/catch\` or \`.catch(() => null)\`.
- Validate payloads with Zod \`safeParse\` and return HTTP 400 with structured error details.`)}
      </section>
    `;
  }
};
