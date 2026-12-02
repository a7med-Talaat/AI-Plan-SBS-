// ============================================================
// Deep-Dive Tutorials (للتوسع - شرح متكامل: ما هو + كيف يعمل + لماذا نستخدمه + تطبيق)
// ============================================================

window.AI_ACADEMY.pages['deep-mcp'] = {
  id: 'deep-mcp',
  badge: 'توسع 1 • MCP & DevTools MCP',
  title: 'Model Context Protocol (MCP) و Chrome DevTools MCP للاختبار البصري',
  desc: 'شرح وافي للبروتوكول القياسي الذي يربط الـ AI بالأدوات الخارجية: ما هو MCP؟ كيف يعمل؟ ولماذا يغيّر قواعد اللعبة عند دمجه مع Chrome DevTools MCP لاختبار الواجهة والـ Console والـ Network تلقائياً؟',
  meta: ['🔌 ما هو MCP ولماذا نستخدمه؟', '🌐 Chrome DevTools MCP', '🧪 الاختبار البصري الكامل'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هو MCP؟ كيف يعمل؟ ولماذا تم ابتكاره؟</h2>
        <p><strong>ما هو MCP (Model Context Protocol)؟</strong> بروتوكول مفتوح (أطلقته Anthropic وأصبح معياراً عاماً) يشبه <strong>كابل USB-C للذكاء الاصطناعي</strong>: بدل ما كل أداة AI تكتب كود ربط مخصص عشان تتصل بـ GitHub أو Postgres أو المتصفح، كل أداة توفر <strong>MCP Server</strong> واحد يشتغل مع أي <strong>MCP Host</strong> (مثل Antigravity، Claude Code، Cursor، OpenCode).</p>
        <p><strong>لماذا نستخدمه؟</strong> لأن الموديل لوحده معزول جوه صندوق نصي؛ الـ MCP بيدّيه "إيدين وعينين" يتفاعل بيهم مع بياناتك الحقيقية وأدوات التطوير، فتقدر تسأله عن Schema قاعدة البيانات أو تخليه يفتح المتصفح ويجرب الموقع بنفسه بدل ما تنسخ له الأخطاء يدوياً.</p>

        <div class="diagram-box">
          <svg viewBox="0 0 760 150" width="100%" height="150" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="amcp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-size="13" font-weight="700" text-anchor="middle">
              <rect x="20" y="38" width="190" height="72" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>
              <text x="115" y="68" fill="#f1f5f9">AI IDE / Host</text>
              <text x="115" y="89" fill="#a5b4fc" font-size="11">Antigravity / Claude Code</text>

              <line x1="210" y1="74" x2="275" y2="74" stroke="#06b6d4" stroke-width="2" marker-end="url(#amcp)"/>
              <text x="242" y="62" fill="#67e8f9" font-size="11">JSON-RPC</text>

              <rect x="280" y="38" width="200" height="72" rx="10" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="380" y="68" fill="#f1f5f9">MCP Server</text>
              <text x="380" y="89" fill="#94a3b8" font-size="11">Tools + Resources + Prompts</text>

              <line x1="480" y1="74" x2="545" y2="74" stroke="#06b6d4" stroke-width="2" marker-end="url(#amcp)"/>

              <rect x="550" y="20" width="185" height="32" rx="7" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
              <text x="642" y="41" fill="#e2e8f0" font-size="12">Chrome DevTools / Browser</text>

              <rect x="550" y="60" width="185" height="32" rx="7" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
              <text x="642" y="81" fill="#e2e8f0" font-size="12">PostgreSQL / Supabase</text>

              <rect x="550" y="100" width="185" height="32" rx="7" fill="#1e293b" stroke="#8b5cf6" stroke-width="1.5"/>
              <text x="642" y="121" fill="#e2e8f0" font-size="12">GitHub / Linear / Docs</text>
            </g>
          </svg>
        </div>

        <h3>مكونات أي MCP Server (ماذا يقدم للـ AI؟)</h3>
        <div class="grid-3">
          <div class="mini-card">
            <div class="mini-card-title">🛠️ Tools (الأفعال)</div>
            <p>دوال ينفذها الـ AI عند الحاجة (مثل: اضغط زرار، التقط Screenshot، أو نفذ استعلام قراءة).</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">📄 Resources (البيانات)</div>
            <p>بيانات سياقية يقرأها الـ AI (مثل: محتوى Console Logs، تفاصيل Network Requests، أو هيكل الجداول).</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">💬 Prompts (القوالب)</div>
            <p>تعليمات جاهزة ومختبرة يوفرها السيرفر لتسريع مهام التشخيص والاختبار.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. Chrome DevTools MCP: ما هو ولماذا نستخدمه في الاختبار البصري؟</h2>
        <p><strong>ما هو؟</strong> سيرفر MCP رسمي يربط الـ AI Agent مباشرةً بمتصفح Google Chrome وأدوات المطورين (DevTools).<br/>
        <strong>ماذا يفعل ولماذا نستخدمه؟</strong> عندما يكتب الـ AI كود Frontend، لا يرى شكل الصفحة الفعلي! ممكن يكسر التصميم على الموبايل أو يسبب Hydration Error في الـ Console. باستخدام Chrome DevTools MCP، الـ Agent يقدر:</p>
        <ul>
          <li>يفتح الصفحة في Chrome حقيقي على مقاسات Desktop و Mobile ويلتقط <strong>Screenshots</strong> ويتأكد بصرياً إن مفيش تداخل أو أزرار مختفية.</li>
          <li>يقرأ الـ <strong>DOM Snapshot</strong> ويضغط على الأزرار ويملأ الفورمز.</li>
          <li>يفحص <strong>Console Errors</strong> و <strong>Network Tab</strong> عشان يكتشف أي API رجّع <code>404</code> أو <code>500</code> ويصلّح الكود فوراً!</li>
        </ul>

        <h3>Tutorial الإعداد والتشغيل</h3>
        ${H.code('json', 'إضافة السيرفر في .mcp.json أو إعدادات الـ IDE', `{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}`)}
        ${H.code('text', 'Prompt الاختبار البصري الكامل', `استخدم أدوات chrome-devtools MCP لاختبار http://localhost:3000:
1. افتح الصفحة على مقاس Desktop (1440x900) ومقاس Mobile (375x812) والتقط Screenshot لكل منهما.
2. تحقق بصرياً من عدم وجود تداخل نصوص أو Overflow أفقي.
3. املأ نموذج الإدخال واضغط زر الإرسال.
4. افحص Console Logs و Network Requests وأخبرني بأي أخطاء فعلية ظهرت.`)}
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['deep-worktrees'] = {
  id: 'deep-worktrees',
  badge: 'توسع 2 • Git Worktrees & claude -w',
  title: 'التطوير المتوازي بدون تضارب: Git Worktrees و claude -w',
  desc: 'شرح وافي لما هي Git Worktrees، كيف تعمل داخلياً، لماذا نستخدمها عند تشغيل أكثر من AI Agent بالتوازي، وكيف يختصر أمر claude -w كل هذه الخطوات في أمر واحد.',
  meta: ['🌳 ما هي Worktrees؟', '⚡ كيف يعمل claude -w؟', '🔀 تشغيل Agents بالتوازي'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هي Git Worktrees؟ ولماذا تحل أكبر مشكلة مع تعدد الـ Agents؟</h2>
        <p><strong>المشكلة:</strong> في Git العادي، المشروع له مجلد عمل واحد (Working Tree) مفتوح على Branch واحد في نفس اللحظة. لو شغّلت Agent يبني ميزة في المجلد ده، وقررت تفتح Agent تاني يصلح Bug على Branch تاني في نفس المجلد — الـ Agent التاني هيغيّر الـ Branch ويبدّل الملفات تحت إيد الـ Agent الأول!</p>
        <p><strong>ما هي Git Worktrees؟</strong> ميزة مدمجة في Git بتسمح لك تنشئ أكثر من مجلد عمل للمشروع في نفس الوقت، كل مجلد مفتوح على Branch مختلف تماماً، لكن كلهم مرتبطين بقاعدة بيانات <code>.git</code> واحدة.<br/>
        <strong>لماذا نستخدمها بدل نسخ المشروع بـ <code>git clone</code>؟</strong> لأنها فورية، ما بتنسخش تاريخ المشروع كله على الهارد، وأي Commit بيتعمل في أي Worktree بيتشاف فوراً في المستودع الرئيسي.</p>

        <div class="diagram-box">
          <svg viewBox="0 0 760 190" width="100%" height="190" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="awt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-weight="700" text-anchor="middle">
              <rect x="260" y="15" width="240" height="52" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
              <text x="380" y="38" fill="#f1f5f9" font-size="13">Shared .git Repository</text>
              <text x="380" y="56" fill="#94a3b8" font-size="11">تاريخ واحد مشترك</text>

              <line x1="310" y1="67" x2="120" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#awt)"/>
              <line x1="380" y1="67" x2="380" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#awt)"/>
              <line x1="450" y1="67" x2="640" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#awt)"/>

              <rect x="20" y="116" width="200" height="58" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="120" y="140" fill="#f1f5f9" font-size="12">~/project (main)</text>
              <text x="120" y="160" fill="#94a3b8" font-size="11">النسخة الرئيسية المستقرة</text>

              <rect x="280" y="116" width="200" height="58" rx="8" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="380" y="140" fill="#f1f5f9" font-size="12">worktree-1 (feat/ui)</text>
              <text x="380" y="160" fill="#94a3b8" font-size="11">Agent 1 شغال هنا معزول</text>

              <rect x="540" y="116" width="200" height="58" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="640" y="140" fill="#f1f5f9" font-size="12">worktree-2 (fix/auth)</text>
              <text x="640" y="160" fill="#94a3b8" font-size="11">Agent 2 شغال هنا بالتوازي</text>
            </g>
          </svg>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. Tutorial التطبيق: بالطريقة اليدوية وبأمر <code>claude -w</code></h2>

        <h3>الطريقة 1: أوامر Git Worktree القياسية (تشتغل مع أي IDE)</h3>
        ${H.code('bash', 'إنشاء وتشغيل وتنظيف Worktree', `# 1. إنشاء worktree جديد بمجلد و branch مستقلين
git worktree add .worktrees/feat-billing -b feat/billing

# 2. الدخول للمجلد وتجهيز ملف البيئة والاعتماديات (لأن .env و node_modules مش في Git)
cd .worktrees/feat-billing
cp ../../.env .env
npm install

# 3. بعد ما الـ Agent يخلص ويرفع PR:
git push -u origin feat/billing

# 4. العودة للجذر وحذف الـ worktree بعد الـ Merge
cd ../..
git worktree remove .worktrees/feat-billing`)}

        <h3>الطريقة 2: ما هو <code>claude -w</code> ولماذا نستخدمه؟</h3>
        <p><strong>ما هو؟</strong> خيار مدمج في Claude Code CLI (<code>-w</code> اختصار <code>--worktree</code>) يقوم تلقائياً بإنشاء Worktree و Branch جديدين وتشغيل الجلسة داخلهما وعند الخروج يسألك هل تحذفهم أم تبقيهم.<br/>
        <strong>لماذا نستخدمه؟</strong> بيوفر عليك كتابة أوامر <code>git worktree add/remove</code> يدوياً، وبيضمن إن كل جلسة معزولة تماماً عن فرع <code>main</code> وعن باقي الجلسات المفتوحة.</p>
        ${H.code('bash', 'تشغيل عدة مهام بالتوازي بأمر واحد', `# تيرمينال 1: Agent يبني ميزة التصدير
claude -w feat-export-pdf

# تيرمينال 2 (في نفس الوقت!): Agent آخر يضيف Rate Limiting
claude -w add-rate-limit`)}
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['deep-sdk'] = {
  id: 'deep-sdk',
  badge: 'توسع 3 • Claude Agent SDK & Orchestrator',
  title: 'Claude Agent SDK ونمط الـ Orchestrator / Sub-agent برمجياً',
  desc: 'ما هو Agent SDK؟ ما الفرق بينه وبين الشات العادي؟ ولماذا نستخدمه مع نمط Orchestrator لبناء Pipelines أوتوماتيكية آمنة (Plan → Execute → Review → PR)؟',
  meta: ['🤖 ما هو Agent SDK؟', '🧩 نمط Orchestrator', '🛡️ Least Privilege'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هو Claude Agent SDK ولماذا نستخدمه بدل الشات؟</h2>
        <p><strong>ما هو؟</strong> مكتبة برمجية (TypeScript / Python) بتديك نفس المحرك اللي بيشغّل الـ AI Coding Agent (قراءة الملفات، البحث، التعديل، تشغيل أوامر Bash، وإنشاء Sub-agents) لكن كدالة تستدعيها داخل كودك الخاص.<br/>
        <strong>لماذا نستخدمه؟</strong></p>
        <ul>
          <li><strong>الأتمتة الكاملة (CI/CD &amp; Workflows):</strong> بدل ما تقعد قدام الشات تنسخ وتلصق، تقدر تخلي السكريبت يشتغل أول ما يتفتح Issue على GitHub أو كل ليلة لتحديث الاختبارات.</li>
          <li><strong>التحكم الصارم في الصلاحيات (Allowed Tools):</strong> تقدر برمجياً تمنع Agent التخطيط أو المراجعة من امتلاك أداة <code>Write/Edit</code> نهائياً، فيكون مستحيلاً يعدل ملف بالغلط!</li>
          <li><strong>إدارة الميزانية والخطوات:</strong> تحدد <code>maxTurns</code> أو حد أقصى للتكلفة لكل مرحلة.</li>
        </ul>
      </section>

      <section class="doc-section">
        <h2>2. كيف نطبق نمط Orchestrator / Sub-agent باستخدام Agent SDK؟</h2>
        <p>الفكرة الجوهرية: الـ Orchestrator (البرنامج الرئيسي) بيشغّل 3 Agents متسلسلين، كل واحد بياخد <strong>مخرج نظيف</strong> من اللي قبله في سياق جديد تماماً، ومع أدوات مقيدة بدوره فقط:</p>

        ${H.code('typescript', 'pipeline-orchestrator.ts', `import { query } from "@anthropic-ai/claude-agent-sdk";

async function runFeaturePipeline(issueDescription: string) {
  // 1. Sub-agent التخطيط: أدوات قراءة فقط (Least Privilege)
  let planOutput = "";
  for await (const msg of query({
    prompt: \`اقرأ AGENTS.md واكتب خطة تنفيذ دقيقة للمهمة التالية بدون تعديل أي ملف:\n\${issueDescription}\`,
    options: { allowedTools: ["Read", "Glob", "Grep"], maxTurns: 10 },
  })) {
    if (msg.type === "result") planOutput = msg.result;
  }

  // 2. Sub-agent التنفيذ: مسموح له بالتعديل وتشغيل الاختبارات
  for await (const msg of query({
    prompt: \`نفّذ الخطة التالية والتزم بقواعد AGENTS.md وشغّل npm test في النهاية:\n\${planOutput}\`,
    options: { allowedTools: ["Read", "Edit", "Write", "Bash"], maxTurns: 25 },
  })) {
    // متابعة التنفيذ...
  }

  // 3. Sub-agent المراجعة الأمنية: سياق محايد جديد لفحص git diff فقط
  let reviewReport = "";
  for await (const msg of query({
    prompt: "شغّل git diff وراجع التعديلات بحثاً عن ثغرات أمنية أو أخطاء منطقية. اكتب تقريراً مختصراً.",
    options: { allowedTools: ["Read", "Bash"], maxTurns: 10 },
  })) {
    if (msg.type === "result") reviewReport = msg.result;
  }

  return { planOutput, reviewReport };
}`)}
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['deep-convex'] = {
  id: 'deep-convex',
  badge: 'توسع 4 • Convex Real-time Backend',
  title: 'Convex: إدارة الـ State والـ Real-time داخل قاعدة البيانات',
  desc: 'ما هي Convex؟ كيف تدمج قاعدة البيانات والـ API والـ Real-time في طبقة واحدة؟ ولماذا يعتبرها المطورون مثالية للبرمجة مع الـ AI؟',
  meta: ['⚡ ما هي Convex؟', '🔄 Real-time التلقائي', '📦 Queries & Mutations'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هي Convex ولماذا نستخدمها؟</h2>
        <p><strong>ما هي؟</strong> منصة Backend متكاملة بتدمج قاعدة البيانات (Document-Relational DB) + دوال السيرفر (Server Functions) + التحديث اللحظي (Real-time Subscriptions) + المهام المجدولة (Cron Jobs) داخل كود TypeScript واحد.<br/>
        <strong>ماذا تحل ولماذا يفضّلها الكثيرون عند البناء بالـ AI؟</strong></p>
        <ul>
          <li><strong>إلغاء التعقيد التقليدي:</strong> بدل ما توصل Postgres + Prisma + REST API + WebSockets + Redis Cache، كل ده بيبقى دوال TypeScript بسيطة بتتحدث تلقائياً في المتصفح أول ما البيانات تتغير!</li>
          <li><strong>End-to-End Type Safety:</strong> بمجرد ما تعرف الجداول في <code>schema.ts</code>، Convex بتولّد Types أوتوماتيك للواجهة، فلو الـ AI غيّر اسم حقل في السيرفر ومغيروش في React، TypeScript بيصيده فوراً.</li>
          <li><strong>دقة أعلى للـ AI:</strong> لأن الـ AI بيكتب TypeScript خالص بدل خلط SQL و ORM و REST routes.</li>
        </ul>

        <h3>أنواع الدوال الثلاثة في Convex (ماذا تفعل كل واحدة ولماذا الفارق؟)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>النوع</th>
                <th>ماذا تفعل؟</th>
                <th>لماذا فصلوها؟</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>query</code></td>
                <td>تقرأ البيانات وتعمل Real-time subscription تلقائي.</td>
                <td>ممنوع فيها الكتابة أو نداء APIs خارجية عشان تفضل سريعة، حتمية، وقابلة للكاش والتحديث الفوري.</td>
              </tr>
              <tr>
                <td><code>mutation</code></td>
                <td>تكتب وتعدل وتحذف في قاعدة البيانات داخل Transaction آمنة (ACID).</td>
                <td>عشان تضمن إن تعديل الرصيد أو السجلات ما يحصلش فيه تضارب (Race Condition) أبداً.</td>
              </tr>
              <tr>
                <td><code>action</code></td>
                <td>تتصل بخدمات خارجية مثل OpenAI أو Stripe أو إرسال الإيميلات.</td>
                <td>لأن نداء الشبكة الخارجي بطيء وممكن يفشل، فماينفعش يحجز Transaction جوه قاعدة البيانات.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. Tutorial عملي: بناء جدول مهام Real-time بـ Convex</h2>
        ${H.code('typescript', 'convex/schema.ts — تعريف الجدول بالأنواع', `import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
    createdAt: v.number(),
  }),
});`)}

        ${H.code('typescript', 'convex/tasks.ts — دوال القراءة والكتابة', `import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => ctx.db.query("tasks").order("desc").collect(),
});

export const create = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    if (args.text.trim().length < 2) throw new Error("Task too short");
    return ctx.db.insert("tasks", {
      text: args.text.trim(),
      isCompleted: false,
      createdAt: Date.now(),
    });
  },
});`)}

        ${H.code('tsx', 'React Component — يتحدث لحظياً بدون Refresh أو WebSockets يدوية', `"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export function TaskList() {
  const tasks = useQuery(api.tasks.list);
  const createTask = useMutation(api.tasks.create);

  if (tasks === undefined) return <p>Loading...</p>;
  return (
    <div>
      <button onClick={() => createTask({ text: "مهمة جديدة" })}>إضافة</button>
      {tasks.map((t) => <div key={t._id}>{t.text}</div>)}
    </div>
  );
}`)}
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['deep-byok'] = {
  id: 'deep-byok',
  badge: 'توسع 5 • BYOK & Supabase Vault',
  title: 'BYOK (Bring Your Own Key) وحفظ مفاتيح المستخدمين في Supabase Vault',
  desc: 'ما هو نمط BYOK؟ ما هي مخاطر حفظ مفاتيح API الخاصة بالمستخدمين؟ وكيف يعمل Supabase Vault لتشفير المفاتيح في قاعدة البيانات وحمايتها تماماً من التسريب؟',
  meta: ['🔑 ما هو BYOK؟', '🔐 كيف يعمل Supabase Vault؟', '🛡️ حماية قصوى للمفاتيح'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هو BYOK ولماذا يشكل خطراً أمنياً لو نُفّذ خطأ؟</h2>
        <p><strong>ما هو BYOK (Bring Your Own Key)؟</strong> نموذج في تطبيقات الـ AI SaaS بيخلي المستخدم يدخل مفتاح الـ API الخاص به (مثل مفتاح OpenAI أو Gemini) عشان يستخدم تطبيقك على حسابه بدل ما تدفع أنت تكلفة التوكنز.<br/>
        <strong>ما الخطأ الكارثي الشائع؟</strong> بعض المطورين بيحفظوا مفتاح المستخدم في <code>localStorage</code> بالمتصفح أو كنص عادي (Plaintext) في جدول قاعدة البيانات ويرجعوه للـ Frontend. النتيجة: أي ثغرة XSS أو تسريب في الجدول بيسرق مفاتيح كل المستخدمين ويفلّسهم!</p>
        <p><strong>ما هو Supabase Vault ولماذا نستخدمه؟</strong> إضافة رسمية مبنية على مكتبة التشفير <code>pgsodium</code> داخل Postgres، بتخزن الأسرار مشفرة بتشفير AEAD على الديسك بحيث حتى لو حد سرق نسخة Backup من قاعدة البيانات ما يقدرش يقرأ المفاتيح، والـ Frontend عمره ما بيشوف المفتاح مرة تانية بعد إدخاله.</p>

        <div class="diagram-box">
          <svg viewBox="0 0 760 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="abyok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-size="12" font-weight="700" text-anchor="middle">
              <rect x="15" y="30" width="155" height="64" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
              <text x="92" y="57" fill="#f1f5f9">Browser (Input)</text>
              <text x="92" y="76" fill="#94a3b8" font-size="11">يرسل المفتاح مرة واحدة فقط</text>

              <line x1="170" y1="62" x2="205" y2="62" stroke="#f59e0b" stroke-width="2" marker-end="url(#abyok)"/>

              <rect x="210" y="30" width="165" height="64" rx="10" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="292" y="57" fill="#f1f5f9">Server / Edge Fn</text>
              <text x="292" y="76" fill="#94a3b8" font-size="11">يستعمل Service Role</text>

              <line x1="375" y1="62" x2="410" y2="62" stroke="#f59e0b" stroke-width="2" marker-end="url(#abyok)"/>

              <rect x="415" y="30" width="165" height="64" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="497" y="57" fill="#f1f5f9">Supabase Vault</text>
              <text x="497" y="76" fill="#94a3b8" font-size="11">تشفير AEAD على الديسك</text>

              <line x1="580" y1="62" x2="615" y2="62" stroke="#f59e0b" stroke-width="2" marker-end="url(#abyok)"/>

              <rect x="620" y="30" width="125" height="64" rx="10" fill="#1e293b" stroke="#f43f5e" stroke-width="2"/>
              <text x="682" y="57" fill="#f1f5f9">user_keys</text>
              <text x="682" y="76" fill="#94a3b8" font-size="11">يحفظ secret_id + hint</text>
            </g>
          </svg>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. Tutorial التطبيق: حفظ واسترجاع المفتاح بأمان</h2>
        ${H.code('sql', '1. SQL Migration: جدول الربط + دالة التشفير في Vault', `-- تأكد من تفعيل إضافة supabase_vault أولاً
create table public.user_api_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  vault_secret_id uuid not null,
  key_hint text not null, -- مثال: "sk-...4f9a" للعرض الشكلي في الواجهة فقط
  updated_at timestamptz default now()
);

alter table public.user_api_keys enable row level security;

create or replace function private_save_user_key(
  p_user_id uuid,
  p_raw_key text,
  p_hint text
) returns void
language plpgsql
security definer
as $$
declare
  v_secret_id uuid;
begin
  select vault.create_secret(p_raw_key, 'byok_' || p_user_id::text) into v_secret_id;

  insert into public.user_api_keys (user_id, vault_secret_id, key_hint)
  values (p_user_id, v_secret_id, p_hint)
  on conflict (user_id) do update
    set vault_secret_id = excluded.vault_secret_id,
        key_hint = excluded.key_hint,
        updated_at = now();
end;
$$;`)}

        ${H.code('typescript', '2. فك التشفير على السيرفر فقط وقت إرسال الطلب للـ LLM', `import { createClient } from "@supabase/supabase-js";

// هذا الكود يعمل في Route Handler / Server Action فقط
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function getUserDecryptedKey(userId: string): Promise<string> {
  const { data: record } = await supabaseAdmin
    .from("user_api_keys")
    .select("vault_secret_id")
    .eq("user_id", userId)
    .single();

  if (!record) throw new Error("No API key configured");

  const { data: secret } = await supabaseAdmin
    .schema("vault")
    .from("decrypted_secrets")
    .select("decrypted_secret")
    .eq("id", record.vault_secret_id)
    .single();

  return secret.decrypted_secret;
}`)}
      </section>
    `;
  }
};

window.AI_ACADEMY.pages['deep-sdd'] = {
  id: 'deep-sdd',
  badge: 'توسع 6 • Spec-Driven Development & Spec Kit',
  title: 'Spec-Driven Development (SDD) و Spec Kit: الشرح والتقييم العملي',
  desc: 'ما هي منهجية Spec-Driven Development؟ كيف تعمل أداة Spec Kit؟ ولماذا تناسب الأنظمة الضخمة بينما يكفيك التخطيط الخفيف (Plan + Implement) في أغلب المشاريع؟',
  meta: ['📐 ما هي SDD؟', '🧰 مراحل Spec Kit', '⚖️ متى تستخدمها ومتى تتجنبها؟'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. ما هي منهجية Spec-Driven Development (SDD) وما هي Spec Kit؟</h2>
        <p><strong>ما هي SDD؟</strong> منهجية تطوير برمجيات تجعل <strong>ملفات المواصفات المكتوبة (Specifications)</strong> هي المصدر الأساسي للحقيقة (Source of Truth) بدل الكود نفسه؛ بحيث يُكتب التوصيف الدقيق للنظام وسلوكه وعقود البيانات أولاً، ثم يقوم الـ AI بتوليد المعمارية والمهام والكود والاختبارات انطلاقاً من هذه المواصفات.<br/>
        <strong>ما هي Spec Kit؟</strong> أداة وقوالب مفتوحة المصدر (من GitHub) بتطبق SDD عبر 4 خطوات رسمية متسلسلة:</p>

        <div class="steps-list">
          <div class="step-card">
            <div class="step-num">1</div>
            <div class="step-body">
              <h4>Constitution (دستور المشروع)</h4>
              <p>تحديد المبادئ الحاكمة للمشروع كله (قواعد الأمان، الأداء، تغطية الاختبارات، والتقنيات المعتمدة).</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-num">2</div>
            <div class="step-body">
              <h4>Specify (المواصفة الوظيفية - What &amp; Why)</h4>
              <p>توصيف دقيق لتجربة المستخدم، الحالات الحدية، ومعايير القبول (Acceptance Criteria) دون ذكر تفاصيل تقنية.</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-num">3</div>
            <div class="step-body">
              <h4>Plan (الخطة التقنية - How)</h4>
              <p>ترجمة المواصفة إلى جداول قواعد بيانات، عقود APIs، ومكونات معمارية.</p>
            </div>
          </div>
          <div class="step-card">
            <div class="step-num">4</div>
            <div class="step-body">
              <h4>Tasks → Implement</h4>
              <p>تقسيم الخطة إلى مهام برمجية وتنفيذها مع التحقق من مطابقتها للـ Spec.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. لماذا قد تختارها أو تتجنبها؟ (مقارنة عملية)</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>وجه المقارنة</th>
                <th>Spec-Driven Dev (Spec Kit)</th>
                <th>الخطة الخفيفة (PRD + AGENTS.md + Plan Mode)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>لماذا تستخدمها؟</strong></td>
                <td>عشان توحّد الفهم في نظام ضخم معقد أو بين فريق مطورين كبير، وتضمن توثيقاً صارماً لكل عقد برمجي.</td>
                <td>عشان تبني وتطلق MVP أو Micro-SaaS بسرعة ومرونة وبأقل استهلاك للـ Context والـ Tokens.</td>
              </tr>
              <tr>
                <td><strong>السلبيات والتكلفة</strong></td>
                <td>ملفات كتير قبل أول سطر كود، استهلاك ضخم للـ Tokens، وصعوبة تعديل الفكرة في المنتصف.</td>
                <td>تحتاج انضباطك في مراجعة الـ Plan والـ <code>git diff</code> يدوياً في كل مرحلة.</td>
              </tr>
              <tr>
                <td><strong>الحكم العملي</strong></td>
                <td>ممتازة للـ Enterprise والأنظمة الحرجة طويلة الأمد.</td>
                <td><strong>الأنسب في 80% من المشاريع</strong> والتطوير الفردي والفرق الصغيرة.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }
};
