window.AI_ACADEMY.pages['day5'] = {
  id: 'day5',
  badge: '05 • الأتمتة والـ Worktrees والمراقبة',
  title: 'حماية الـ Production، الـ Agent Pipelines، Git Worktrees، والمراقبة',
  desc: 'شرح متكامل وعملي لكل آليات تسريع وتأمين الشغل: حماية الـ main ببيئة Sandbox، الـ Pipeline بـ Claude Agent SDK، التشغيل المتوازي عبر Git Worktrees، المراقبة والتنبيهات عبر /health و PostHog و UptimeRobot، ونقد Spec-Driven Development.',
  meta: ['🔒 Sandbox & Branch Protection', '🌳 Git Worktrees', '📡 /health + PostHog + Alerts'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>1. القواعد الصارمة في <code>AGENTS.md</code> + حماية <code>main</code> + بيئة الـ Sandbox</h2>
        <p>كل ما تعتمد على الـ AI Agents بشكل أسرع ومستقل، لازم تحط أسوار حماية تمنع أي خطأ غير مقصود من الوصول للمستخدمين:</p>

        <div class="grid-3">
          <div class="mini-card">
            <div class="mini-card-title">🔒 حماية الـ Branch الرئيسي (<code>main</code>)</div>
            <p><strong>ما هي؟</strong> إعداد في GitHub يمنع أي تعديل مباشر (Direct Push) على فرع <code>main</code>.<br/>
            <strong>لماذا نفعلها؟</strong> عشان الـ Agent عمره ما يرفع كود مكسور على الإنتاج مباشرة؛ كل تعديل لازم يتعمل في Branch فرعي ويفتح Pull Request يتراجع الأول.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">🧪 بيئة الـ Sandbox / Preview</div>
            <p><strong>ما هي؟</strong> نسخة تجريبية معزولة بتتبني تلقائياً لكل Pull Request (مثل Vercel Preview) مع قاعدة بيانات Staging منفصلة.<br/>
            <strong>لماذا نستخدمها؟</strong> بتخليك تجرب الميزة الجديدة في بيئة شبه مطابقة للـ Production من غير أي خطر على بيانات العملاء الحقيقيين.</p>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">📜 قواعد صارمة في <code>AGENTS.md</code></div>
            <p><strong>ماذا تفعل؟</strong> بتوجّه الـ Agent دايماً يشتغل داخل فرع جديد، يشغل الفحوصات قبل الرفع، وما يعدّلش ملفات الـ Production الحساسة بدون إذن.</p>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>2. الـ Pipeline بـ Claude Agent SDK: <code>Plan → Execute → Review → Open PR</code></h2>
        <p><strong>ما هو؟</strong> سلسلة أتمتة برمجية (Pipeline) بتستخدم Claude Agent SDK عشان تحول وصف المهمة (Issue) إلى Pull Request جاهز للمراجعة عبر 4 مراحل متتالية.<br/>
        <strong>ماذا تفعل كل مرحلة ولماذا نفصلها؟</strong></p>
        <ul>
          <li><strong>1. Plan:</strong> Agent بصلاحيات قراءة فقط يستكشف الكود ويكتب خطة التنفيذ (فصل التخطيط يمنعه من تعديل ملفات قبل فهم الصورة الكاملة).</li>
          <li><strong>2. Execute:</strong> Agent تاني بصلاحيات التعديل ينفذ الخطة في Branch معزول ويشغل الـ Tests والـ Build.</li>
          <li><strong>3. Review:</strong> Agent مراجع مستقل يفحص الـ <code>git diff</code> أمنياً ومنطقياً للتأكد من عدم وجود ثغرات أو أكواد مكررة.</li>
          <li><strong>4. Open Pull Request:</strong> فتح PR على GitHub مرفق به ملخص التغييرات ونتائج الفحص — ليظل القرار النهائي بالـ Merge في يدك أنت.</li>
        </ul>

        <div class="diagram-box">
          <svg viewBox="0 0 760 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg" dir="ltr">
            <defs>
              <marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
              </marker>
            </defs>
            <g font-family="Cairo, Segoe UI, sans-serif" font-size="13" font-weight="700" text-anchor="middle">
              <rect x="15" y="22" width="155" height="62" rx="10" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
              <text x="92" y="49" fill="#f1f5f9">1. Plan</text>
              <text x="92" y="69" fill="#94a3b8" font-size="11">قراءة فقط + تصميم خطة</text>

              <line x1="170" y1="53" x2="203" y2="53" stroke="#10b981" stroke-width="2" marker-end="url(#arr5)"/>

              <rect x="205" y="22" width="155" height="62" rx="10" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
              <text x="282" y="49" fill="#f1f5f9">2. Execute</text>
              <text x="282" y="69" fill="#94a3b8" font-size="11">كتابة الكود + Tests</text>

              <line x1="360" y1="53" x2="393" y2="53" stroke="#10b981" stroke-width="2" marker-end="url(#arr5)"/>

              <rect x="395" y="22" width="155" height="62" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="472" y="49" fill="#f1f5f9">3. Review</text>
              <text x="472" y="69" fill="#94a3b8" font-size="11">فحص Diff + أمان</text>

              <line x1="550" y1="53" x2="583" y2="53" stroke="#10b981" stroke-width="2" marker-end="url(#arr5)"/>

              <rect x="585" y="22" width="160" height="62" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="665" y="49" fill="#f1f5f9">4. Open PR</text>
              <text x="665" y="69" fill="#94a3b8" font-size="11">مراجعة واعتماد بشري</text>
            </g>
          </svg>
        </div>
      </section>

      <section class="doc-section">
        <h2>3. Git Worktrees لتشغيل أكتر من Agent بالتوازي بدون تضارب ملفات</h2>
        <p><strong>ما هي Git Worktrees؟</strong> ميزة رسمية في Git بتسمح لك تفرد أكثر من مجلد عمل (Working Directory) لنفس الـ Repository في نفس الوقت، بحيث كل مجلد يكون مفتوحاً على Branch مختلف مع مشاركة نفس قاعدة بيانات <code>.git</code>.<br/>
        <strong>لماذا نستخدمها؟</strong> لو شغلت Agentين في نفس المجلد، واحد هيكتب فوق ملفات التاني أو يغيّر الـ Branch ويضيع شغل الأول. Worktrees بتديك بيئة معزولة لكل Agent على نفس الجهاز ومن غير ما تضطر تعمل <code>git clone</code> من أول وجديد.</p>

        ${H.code('bash', 'أوامر إنشاء وإدارة Worktrees عملياً', `# 1. إنشاء مجلد معزول لميزة البحث على branch جديد
git worktree add ../app-search -b feat/search

# 2. إنشاء مجلد معزول لإصلاح bug في وقت موازي
git worktree add ../app-fix -b fix/ui-bug

# 3. الآن يمكنك فتح Agent في ../app-search وآخر في ../app-fix في نفس اللحظة!
git worktree list

# 4. بعد دمج الـ Pull Request، احذف مجلد الـ worktree
git worktree remove ../app-search`)}
      </section>

      <section class="doc-section">
        <h2>4. المراقبة وتتبع الأخطاء: <code>/health</code> + PostHog + UptimeRobot</h2>
        <p><strong>لماذا المراقبة ضرورية جداً بعد النشر؟</strong> المستخدمين لما يلاقوا زرار بايظ أو صفحة واقعة نادراً ما يبعتولك رسالة يبلغوك — هما بيقفلوا الموقع ويمشوا! نظام المراقبة بيخليك تعرف أي عطل لحظياً وتعرف سببه الدقيق:</p>

        <div class="steps-list">
          <div class="step-card">
            <div class="step-num">1</div>
            <div class="step-body">
              <h4>نقطة الفحص <code>/api/health</code> (ما هي ولماذا ننشئها؟)</h4>
              <p><strong>ما هي؟</strong> مسار API بسيط وظيفته فقط الرد بـ <code>200 OK</code> لما التطبيق (والاتصال بقاعدة البيانات) يكون شغّال سليم، أو <code>503</code> لو في مشكلة.<br/>
              <strong>لماذا نستخدمها بدل فحص الصفحة الرئيسية <code>/</code>؟</strong> لأن الصفحة الرئيسية أحياناً بتكون مخزنة في الكاش (CDN Cache) فتبان شغالة رغم إن السيرفر أو قاعدة البيانات واقعين! أما <code>/api/health</code> خفيف ومباشر وبيفحص صحة السيرفر الحقيقية.</p>
              ${H.code('typescript', 'src/app/api/health/route.ts', `import { NextResponse } from "next/server";

export async function GET() {
  try {
    // في حال وجود DB: نفّذ استعلام فحص سريع مثل SELECT 1
    return NextResponse.json({ status: "ok", timestamp: new Date().toISOString() }, { status: 200 });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
}`)}
            </div>
          </div>

          <div class="step-card">
            <div class="step-num">2</div>
            <div class="step-body">
              <h4>PostHog: تسجيل الجلسات وتتبع الأخطاء (ما هو ولماذا نستخدمه؟)</h4>
              <p><strong>ما هو؟</strong> منصة تحليلات ومراقبة مفتوحة المصدر (مجانية حتى حد سخي جداً للمشاريع الناشئة).<br/>
              <strong>ماذا يفعل ولماذا نستخدمه؟</strong> بيوفر ميزتين حاسمتين: (1) <strong>Error Tracking</strong> يلتقط أخطاء JavaScript اللي بتحصل في متصفحات المستخدمين ويبعتلك التفاصيل، و(2) <strong>Session Replay</strong> بيسجل تفاعل المستخدم مع الواجهة كفيديو، فتشوف بعينك المستخدم ضغط على إيه بالضبط قبل ما يحصل الخطأ.</p>
              ${H.code('typescript', 'تفعيل PostHog في الواجهة', `"use client";
import posthog from "posthog-js";
import { useEffect } from "react";

export function PostHogProvider() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key) return;
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      capture_pageview: true,
      capture_exceptions: true,
    });
  }, []);
  return null;
}`)}
            </div>
          </div>

          <div class="step-card">
            <div class="step-num">3</div>
            <div class="step-body">
              <h4>UptimeRobot / Better Stack + التنبيهات الفورية</h4>
              <p><strong>ما هي؟</strong> خدمات مراقبة خارجية بتبعت طلب HTTP إلى <code>/api/health</code> كل 5 دقائق من خوادمها.<br/>
              <strong>لماذا نربطها بـ Telegram / Discord / Email؟</strong> عشان لو تطبيقك وقع في نص الليل أو حصل عطل بعد تحديث جديد، يوصلك تنبيه فوري في نفس الدقيقة على جروب فريقك أو تليفونك فتتدخل فوراً.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>5. نقد Spec-Driven Development (SDD): متى تكون مفيدة ومتى تكون عبئاً؟</h2>
        <p><strong>ما هي SDD؟</strong> منهجية بتشترط كتابة ملفات مواصفات ضخمة ومفصلة لكل ميزة وعقد بيانات قبل كتابة الكود (مثل أداة Spec Kit).<br/>
        <strong>لماذا يُنصح بالحذر منها في المشاريع العادية؟</strong> لأنها مصممة أساساً لـ <strong>الأنظمة الضخمة (Enterprise)</strong> اللي بيشتغل عليها فرق كبيرة لسنوات. أما في 80% من المشاريع والـ MVPs، كتابة مئات الأسطر من الـ Specs بتستهلك Tokens ووقتاً كبيراً وتجعل أي تغيير في الفكرة بطيئاً جداً — بينما أسلوب <strong>Plan ثم Implement</strong> (<code>PRD.md</code> مختصر + <code>AGENTS.md</code> + <code>Plan Mode</code>) بيحقق نفس الجودة بسرعة مضاعفة.</p>
      </section>
    `;
  }
};
