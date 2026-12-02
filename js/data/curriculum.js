window.AI_ACADEMY = {
  pages: {},
  navGroups: [
    {
      label: 'الأساسيات والقوالب',
      items: [
        { id: 'overview', badge: 'START', title: 'المنهج والقواعد الـ 4 الثابتة' },
        { id: 'templates', badge: 'HUB', title: 'مكتبة القوالب والـ Prompts' }
      ]
    },
    {
      label: 'المسار العملي الكامل (7 مراحل)',
      items: [
        { id: 'day1', badge: '01', title: 'Prompting + Antigravity IDE' },
        { id: 'day2', badge: '02', title: 'التخطيط قبل الكود (PRD & MVP)' },
        { id: 'day3', badge: '03', title: 'إدارة السياق و Orchestration' },
        { id: 'day4', badge: '04', title: 'المراجعة والأمان والنشر' },
        { id: 'day5', badge: '05', title: 'الأتمتة والـ Worktrees والمراقبة' },
        { id: 'final', badge: '06-07', title: 'بناء وإطلاق المشروع النهائي' }
      ]
    },
    {
      label: 'مواضيع متقدمة (Deep-Dive Tutorials)',
      items: [
        { id: 'deep-mcp', badge: 'MCP', title: 'MCP & Chrome DevTools MCP' },
        { id: 'deep-worktrees', badge: 'GIT', title: 'Git Worktrees & claude -w' },
        { id: 'deep-sdk', badge: 'SDK', title: 'Claude Agent SDK & Orchestrator' },
        { id: 'deep-convex', badge: 'DB', title: 'Convex Real-time Backend' },
        { id: 'deep-byok', badge: 'SEC', title: 'BYOK & Supabase Vault' },
        { id: 'deep-sdd', badge: 'SDD', title: 'Spec-Driven Dev & Spec Kit' }
      ]
    }
  ]
};

window.AI_HELPERS = {
  esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },
  code(lang, title, content) {
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-block">
        <div class="code-header">
          <span>${this.esc(title)} <em style="opacity:.6">(${this.esc(lang)})</em></span>
          <button class="copy-btn" data-copy-target="${id}">نسخ</button>
        </div>
        <pre id="${id}"><code>${this.esc(content.trim())}</code></pre>
      </div>
    `;
  },
  callout(type, title, htmlBody) {
    const icons = { info: '📘', tip: '✅', warn: '⚠️', danger: '🚨' };
    return `
      <div class="callout callout-${type}">
        <div class="callout-title">${icons[type] || '📌'} ${title}</div>
        <div>${htmlBody}</div>
      </div>
    `;
  }
};

const H = window.AI_HELPERS;

window.AI_ACADEMY.pages['overview'] = {
  id: 'overview',
  badge: 'START • الدليل الشامل',
  title: 'هندسة البرمجيات بالـ AI: المنهج الكامل من الـ Prompt للـ Production',
  desc: 'مرجع تعليمي متكامل يشرح كل مفهوم وأداة وخطوة هندسية بالتفصيل والتطبيق العملي: من صياغة الـ Prompts، والتخطيط في PRD، وإدارة الـ Agents والسياق، حتى الفحص الأمني، النشر الفعلي، والأتمتة والمراقبة.',
  meta: ['📚 شرح ذاتي متكامل', '🛡️ أمان ومراجعة الكود', '🚀 6 شروحات متقدمة'],
  render() {
    return `
      <section class="doc-section">
        <h2>🧭 الفلسفة الهندسية: الفرق بين "Vibe Coding" وهندسة البرمجيات بالـ AI</h2>
        <p>أكبر خطأ بيقع فيه المطورون عند استخدام أدوات الـ AI (مثل Antigravity، Cursor، Claude Code، أو OpenCode) هو فتح محادثة فارغة وكتابة طلب عام مثل: <em>"ابني لي موقع SaaS كامل"</em>. ده بيسمى <strong>Vibe Coding</strong>، ودايماً بينتهي بكود متشابك، ملفات مكسورة، ثغرات أمنية، وتدهور سريع في ذكاء الموديل مع طول المحادثة.</p>
        <p>المنهج المشروح في الموقع ده بيستبدل العشوائية بدورة حياة هندسية كاملة من 5 مراحل مترابطة:</p>

        <div class="diagram-box">
          <svg viewBox="0 0 820 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-size="13" font-weight="700" text-anchor="middle">
              <rect x="10" y="30" width="135" height="64" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
              <text x="77" y="58" fill="#f1f5f9">1. Prompting</text>
              <text x="77" y="78" fill="#94a3b8" font-size="11">Persona + CoT</text>

              <line x1="145" y1="62" x2="173" y2="62" stroke="#818cf8" stroke-width="2" marker-end="url(#arrow)"/>

              <rect x="175" y="30" width="135" height="64" rx="10" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="242" y="58" fill="#f1f5f9">2. PRD &amp; Scope</text>
              <text x="242" y="78" fill="#94a3b8" font-size="11">1 Core Feature</text>

              <line x1="310" y1="62" x2="338" y2="62" stroke="#818cf8" stroke-width="2" marker-end="url(#arrow)"/>

              <rect x="340" y="30" width="135" height="64" rx="10" fill="#1e293b" stroke="#8b5cf6" stroke-width="2"/>
              <text x="407" y="58" fill="#f1f5f9">3. Orchestrate</text>
              <text x="407" y="78" fill="#94a3b8" font-size="11">AGENTS.md + tasks</text>

              <line x1="475" y1="62" x2="503" y2="62" stroke="#818cf8" stroke-width="2" marker-end="url(#arrow)"/>

              <rect x="505" y="30" width="135" height="64" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="572" y="58" fill="#f1f5f9">4. Audit &amp; Ship</text>
              <text x="572" y="78" fill="#94a3b8" font-size="11">Diff + Security</text>

              <line x1="640" y1="62" x2="668" y2="62" stroke="#818cf8" stroke-width="2" marker-end="url(#arrow)"/>

              <rect x="670" y="30" width="140" height="64" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="740" y="58" fill="#f1f5f9">5. Monitor</text>
              <text x="740" y="78" fill="#94a3b8" font-size="11">Worktrees + Alerts</text>
            </g>
          </svg>
          <div class="diagram-caption">دورة الحياة الهندسية لبناء وإطلاق المشاريع بمساعدة الـ AI</div>
        </div>
      </section>

      <section class="doc-section">
        <h2>📌 القواعد الـ 4 الثابتة (الدستور الهندسي للموقع)</h2>
        <p>قبل ما تبدأ أي جزء من المنهج، هذه القواعد الأربعة هي خط الدفاع الأول ضد أخطاء الـ AI المتكررة:</p>
        <div class="grid-2">
          <div class="mini-card">
            <div class="mini-card-title">1️⃣ ممنوع "Accept All" بدون مراجعة</div>
            <p>الـ AI مساعد تنفيذ، وأنت المهندس المسؤول عن الكود. افتح <code>git diff</code> بعد كل مرحلة وراجع كل سطر اتغير، وتأكد إن مفيش ملف اتعدل خارج نطاق المهمة، وبعدين اعمل <code>git commit</code> نظيف بعد كل Milestone شغّال عشان تقدر ترجع في أي لحظة.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">2️⃣ نظافة الـ Context</div>
            <p>كل ما المحادثة تطول، قدرة الموديل على الانتباه للتفاصيل بتضعف (Context Rot). استخدم <code>/compact</code> بين المراحل أو افتح Session جديدة عند الانتقال لميزة جديدة أو للمراجعة، وخلي ملف <code>AGENTS.md</code> قصير ودقيق (تحت 100 سطر).</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">3️⃣ حماية الأسرار (Secrets)</div>
            <p>لا تكتب أي API Key أو Token أو Password داخل الكود أبداً، ولا ترفع ملف <code>.env</code> على GitHub. اعتمد على <code>.gitignore</code> من قبل أول Commit، وضع الأسرار فقط في Environment Variables على منصة الاستضافة.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">4️⃣ ما تصدّقش تقرير الـ Agent</div>
            <p>الـ Agent قد يكتب لك بثقة تامة: <em>"كل الاختبارات نجحت والميزة تعمل 100%"</em> بينما زر أساسي في الواجهة لا يعمل أو الـ API بيرجع خطأ صامت. اختبر الميزة بنفسك يدوياً في المتصفح وعلى رابط الـ Production الفعلي.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>📖 فهرس الشروحات الكاملة (اختر أي قسم للبدء)</h2>
        <div class="grid-2">
          <div class="mini-card clickable" data-go="day1">
            <div class="mini-card-title">01. Prompt Engineering + Antigravity IDE</div>
            <p>شرح عملي لتقنيات Persona و Few-Shot و Chain of Thought و Self-Refine بمثال محلول مرتين + شرح كامل لصلاحيات Antigravity والـ Artifacts والـ Browser Sub-agent.</p>
          </div>
          <div class="mini-card clickable" data-go="day2">
            <div class="mini-card-title">02. التخطيط قبل الكود (PRD &amp; MVP)</div>
            <p>إزاي تختار الـ Tech Stack، توزّع أدوار PM / Tech Lead / Executor، تجري حوار Q&amp;A مع الـ AI لتقليص الـ MVP لميزة واحدة، وتجهز <code>PRD.md</code> و <code>CLAUDE.md</code> و <code>.gitignore</code>.</p>
          </div>
          <div class="mini-card clickable" data-go="day3">
            <div class="mini-card-title">03. من الفكرة للتنفيذ (Orchestration)</div>
            <p>المراجعة اليدوية لـ <code>PRD.md</code>، هندسة ملف <code>AGENTS.md</code>، تقسيم <code>tasks.md</code>، متى تستخدم <code>/compact</code>، نمط Orchestrator، وبناء Custom Skills بـ <code>SKILL.md</code>.</p>
          </div>
          <div class="mini-card clickable" data-go="day4">
            <div class="mini-card-title">04. المراجعة والأمان والنشر</div>
            <p>طريقة قراءة <code>git diff</code>، تشغيل Security Audit بـ Sub-agent، شرح كامل لـ Validation و Rate Limiting و Auth و Prompt Injection بالأكواد، ثم النشر والاختبار على Production.</p>
          </div>
          <div class="mini-card clickable" data-go="day5">
            <div class="mini-card-title">05. أتمتة الشغل والمراقبة</div>
            <p>حماية <code>main</code> وبيئة الـ Sandbox، الـ Pipeline بـ Claude Agent SDK، التشغيل المتوازي بـ Git Worktrees، شرح <code>/health</code> و PostHog و UptimeRobot، ونقد Spec-Driven Development.</p>
          </div>
          <div class="mini-card clickable" data-go="final">
            <div class="mini-card-title">06-07. بناء وإطلاق المشروع النهائي</div>
            <p>الدليل المعماري الكامل لبناء ونشر Micro-SaaS أو Web App بميزة واحدة، رسم Diagrams بـ Mermaid.js، 3 نماذج مشاريع كاملة، ومعايير الجاهزية للـ Production.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>🚀 مسارات التوسع المتقدمة (Deep-Dive Tutorials)</h2>
        <div class="grid-3">
          <div class="mini-card clickable" data-go="deep-mcp">
            <div class="mini-card-title">🔌 MCP &amp; DevTools MCP</div>
            <p>بروتوكول ربط الـ AI بالأدوات والاختبار البصري في Chrome وفحص الـ Console والـ Network.</p>
          </div>
          <div class="mini-card clickable" data-go="deep-worktrees">
            <div class="mini-card-title">🌳 Git Worktrees &amp; claude -w</div>
            <p>تشغيل عدة Agents في نفس الوقت على Branches منفصلة داخل نفس الـ Repo بدون تضارب.</p>
          </div>
          <div class="mini-card clickable" data-go="deep-sdk">
            <div class="mini-card-title">🤖 Claude Agent SDK</div>
            <p>أتمتة دورة Plan → Execute → Review → PR برمجياً بنمط Orchestrator.</p>
          </div>
          <div class="mini-card clickable" data-go="deep-convex">
            <div class="mini-card-title">⚡ Convex Backend</div>
            <p>دمج قاعدة البيانات والـ Real-time والـ Server Functions بـ TypeScript كامل.</p>
          </div>
          <div class="mini-card clickable" data-go="deep-byok">
            <div class="mini-card-title">🔐 BYOK &amp; Supabase Vault</div>
            <p>تشفير مفاتيح الـ API الخاصة بالمستخدمين في قاعدة البيانات وحمايتها تماماً من التسريب.</p>
          </div>
          <div class="mini-card clickable" data-go="deep-sdd">
            <div class="mini-card-title">📐 SDD &amp; Spec Kit</div>
            <p>تفكيك منهجية Spec-Driven Development والمقارنة الموضوعية بينها وبين التخطيط الخفيف.</p>
          </div>
        </div>
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['templates'] = {
  id: 'templates',
  badge: 'HUB • مكتبة القوالب',
  title: 'مكتبة القوالب والـ Prompts الجاهزة للاستخدام الفوري',
  desc: 'كل الملفات التأسيسية والـ Prompts المشروحة في الدليل مجمّعة هنا في مكان واحد: PRD.md، AGENTS.md، tasks.md، .gitignore، وبرومبتات الـ Q&A والفحص الأمني.',
  meta: ['📋 نسخ بضغطة واحدة', '⚡ جاهزة لأي مشروع'],
  render() {
    return `
      <section class="doc-section">
        <h2>1. قالب PRD.md (وثيقة متطلبات المنتج المختصرة)</h2>
        <p>الهدف من هذا الملف هو تثبيت المشكلة، الميزة الواحدة الأساسية، الـ Stack، وما هو خارج النطاق قبل أي سطر كود:</p>
        ${H.code('markdown', 'PRD.md', `# PRD: [اسم المشروع]

## 1. المشكلة (The Problem)
[وصف المشكلة في 2-3 جمل: مين بيعاني منها، وبتضيع وقته أو فلوسه إزاي؟]

## 2. الميزة الأساسية الواحدة (Single Core Feature - MVP)
[ميزة واحدة واضحة: مثلاً "تحويل ملف PDF لفاتورة JSON منظمة خلال 5 ثواني"]
- User Flow:
  1. المستخدم يدخل على الصفحة الرئيسية
  2. يقوم بـ [الإجراء الأساسي]
  3. يحصل على [النتيجة النهائية]

## 3. الـ Tech Stack المختار
- Frontend: Next.js (App Router) + Tailwind CSS
- Backend/DB: Supabase (أو Convex)
- Hosting: Vercel
- Monitoring: PostHog + UptimeRobot

## 4. خارج النطاق حالياً (Non-Goals / اللي مش هعمله في الـ MVP)
- ❌ نظام صلاحيات معقد أو لوحة تحكم Admin
- ❌ تطبيق موبايل أو إشعارات Push
- ❌ تعدد اللغات (نبدأ بلغة واحدة فقط)
- ❌ بوابة دفع (إلا بعد التأكد من القيمة الأساسية)

## 5. معيار النجاح (Success Criteria)
- المستخدم يقدر يكمل الـ Flow الأساسي من البداية للنهاية بدون أخطاء على رابط Production حقيقي.`)}
      </section>

      <section class="doc-section">
        <h2>2. قالب AGENTS.md (أو CLAUDE.md) المثالي</h2>
        <p>ملف قصير (40 إلى 90 سطر) يُحمّل تلقائياً في سياق كل Agent ولا يتأثر بالـ Compaction:</p>
        ${H.code('markdown', 'AGENTS.md', `# Project Context & Rules

## Overview
[وصف المشروع في سطر واحد] — MVP focused on a single core feature.

## Tech Stack
- Runtime: Node.js 22 / TypeScript (strict mode)
- Framework: Next.js 15 App Router
- Styling: Tailwind CSS
- Validation: Zod (required on all API inputs)

## Key Commands
- Dev server: \`npm run dev\`
- Typecheck: \`npm run typecheck\`
- Lint: \`npm run lint\`
- Tests: \`npm test\`
- Build: \`npm run build\`

## Strict Rules
1. NEVER hardcode API keys or secrets. Use \`process.env\`.
2. NEVER skip Zod input validation on API routes or Server Actions.
3. Keep files small and modular (< 200 lines per file where possible).
4. Before modifying more than 3 files, present a short plan and wait for approval.
5. After finishing any milestone, run \`npm run typecheck && npm run build\` and report exact errors if any.
6. Do NOT invent fake success reports—state only what was actually executed and observed.`)}
      </section>

      <section class="doc-section">
        <h2>3. قالب tasks.md (تقسيم الـ Milestones)</h2>
        ${H.code('markdown', 'tasks.md', `# Implementation Roadmap

## Milestone 1: Project Setup & Skeleton
- Initialize Next.js + TypeScript + Tailwind
- Configure \`.gitignore\` and \`.env.example\`
- Add \`/api/health\` endpoint returning \`200 OK\`

## Milestone 2: Core Feature (Backend & Logic)
- Define database schema / data models
- Implement core API route with Zod validation
- Add rate limiting middleware on public endpoint

## Milestone 3: Core Feature (UI & Integration)
- Build clean single-page UI for the core flow
- Handle loading, empty, and error states clearly
- Connect UI to API and verify manually in browser

## Milestone 4: Audit, Deploy & Monitoring
- Run security audit sub-agent and fix all findings
- Deploy to production (Vercel/Render) & set env vars
- Test live production flow manually + connect PostHog/UptimeRobot`)}
      </section>

      <section class="doc-section">
        <h2>4. ملف .gitignore أساسي يحميك من تسريب الأسرار</h2>
        ${H.code('gitignore', '.gitignore', `# Environment variables & secrets (CRITICAL)
.env
.env.*
!.env.example
*.pem
*.key

# Dependencies & build outputs
node_modules/
.next/
dist/
build/
out/

# Logs & OS files
*.log
npm-debug.log*
.DS_Store
Thumbs.db

# Local AI / Worktree scratch
.worktrees/
*.local`)}
      </section>

      <section class="doc-section">
        <h2>5. برومبتات جاهزة (Q&amp;A Scoping + Security Audit)</h2>
        ${H.code('text', 'Prompt: جولة أسئلة لتحديد نطاق الـ MVP', `أنت Product Manager ومهندس معماري (Tech Lead) خبير في بناء مشاريع الـ MVP السريعة.
فكرة مشروعي هي: [اكتب فكرتك في سطرين هنا].

قبل ما نكتب أي كود أو PRD:
1. اسألني من 5 إلى 7 أسئلة مركّزة باللغة العربية توضح:
   - مين المستخدم المستهدف تحديداً؟
   - إيه هي الميزة الأساسية الواحدة (Core Feature) اللي لو اشتغلت يبقى المشروع نجح؟
   - إيه الحاجات اللي لازم نأجلها (Out of Scope) عشان نخلص في يومين؟
   - هل فعلاً محتاجين Login / Database في المرحلة دي ولا نبدأ بدونهم؟
2. بعد ما أجاوبك، اكتب لي مسودة PRD.md مختصرة وواضحة.`)}

        ${H.code('text', 'Prompt: الفحص الأمني قبل النشر (Security Auditor Sub-agent)', `تصرف كمهندس أمن معلومات (Application Security Auditor) متشدد.
راجع كل ملفات المشروع الحالية (خصوصاً الـ API routes، الـ Middleware، التعامل مع قاعدة البيانات، واستدعاءات الـ LLM إن وجدت).

ابحث بدقة عن:
1. Missing Input Validation أو Type confusion.
2. ثغرات في الـ Middleware أو Auth Bypass أو IDOR (وصول مستخدم لبيانات غيره).
3. غياب Rate Limiting على الـ endpoints العامة.
4. أي أسرار أو API Keys مكتوبة في الكود أو مبعوتة للـ Client bundle.
5. ثغرات Prompt Injection لو فيه مدخلات بتروح لـ LLM.
6. أخطاء تكشف Stack traces أو معلومات حساسة للمستخدم.

لكل ثغرة تلاقيها، اكتب:
- [Severity: Critical/High/Medium/Low]
- الملف ورقم السطر الدقيق
- إزاي المهاجم يقدر يستغلها
- التعديل المطلوب بالضبط.`)}
      </section>
    `;
  }
};
