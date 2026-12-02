window.AI_ACADEMY.pages['day1'] = {
  id: 'day1',
  badge: '01 • Prompt Engineering + Antigravity IDE',
  title: 'تقنيات الـ Prompt Engineering وإتقان العمل داخل Antigravity IDE',
  desc: 'شرح وافي ومفصل لكل تقنية في هندسة الأوامر (ما هي؟ كيف تعمل؟ لماذا نستخدمها؟) مع حل مثال برمجي كامل بطريقتين، ودليل شامل لكل إمكانيات ومخاطر Antigravity IDE.',
  meta: ['🎯 ما هي + كيف تعمل + لماذا', '⚖️ مثال محلول بطريقتين', '🛠️ دليل Antigravity الكامل'],
  render() {
    const H = window.AI_HELPERS;
    return `
      <section class="doc-section">
        <h2>🧠 أولاً: لماذا نفشل مع الـ Prompts العامة؟ وكيف تفكر الـ LLMs؟</h2>
        <p>قبل ما تتعلم التقنيات، لازم تفهم القاعدة الأساسية: نموذج الذكاء الاصطناعي (LLM) لا يقرأ أفكارك؛ هو محرك توقّع احتمالي بيكمّل الكلام بناءً على السياق اللي كتبته له.</p>
        <ul>
          <li><strong>ماذا يحدث مع الـ Prompt العام؟</strong> لما تكتب <em>"اكتب لي دالة تحسب السلة"</em>، النموذج بيضطر يخمن 10 قرارات من عنده (لغة البرمجة، معالجة الأخطاء، شكل المخرجات، القيم السالبة، والكسور العشرية).</li>
          <li><strong>النتيجة الحتمية:</strong> كود يبدو سليماً شكلاً، لكنه ينهار فور اختباره ببيانات حقيقية.</li>
          <li><strong>الحل:</strong> استخدام 4 تقنيات هندسية بتقفل باب التخمين وتوجه الموديل لإنتاج كود بمستوى Senior Engineer.</li>
        </ul>

        <h3>1. تقنية Persona (تحديد الشخصية والدور الهندسي)</h3>
        <div class="mini-card" style="margin-bottom:14px">
          <p><strong>• ما هي؟</strong> جملة في بداية الـ Prompt بتحدد للـ AI هويته المهنية، سنوات خبرته، وتخصصه الدقيق.</p>
          <p><strong>• ماذا تفعل وكيف تعمل؟</strong> بتوجّه الموديل لاستدعاء الأنماط والمصطلحات والمعايير الموجودة في بيانات تدريبه الخاصة بالخبراء في المجال ده بدل الأكواد التعليمية المبسطة للمبتدئين.</p>
          <p><strong>• لماذا تستخدمها؟</strong> لأن قولك <em>"تصرف كـ Senior Backend Engineer مهووس بالأمان والـ Edge Cases"</em> بيخلي الموديل يضيف تلقائياً التحقق من المدخلات، معالجة الأخطاء، والأنواع الصارمة من غير ما تطلب كل تفصيلة لوحدها.</p>
        </div>

        <h3>2. تقنية Few-Shot (التعليم بالأمثلة التطبيقية)</h3>
        <div class="mini-card" style="margin-bottom:14px">
          <p><strong>• ما هي؟</strong> تزويد الموديل بـ 2 إلى 3 أمثلة واقعية (Input → Output) توضح بالضبط شكل الإدخال وشكل الإخراج المطلوب، بما في ذلك حالات الخطأ.</p>
          <p><strong>• ماذا تفعل وكيف تعمل؟</strong> بتفعّل قدرة اسمها <em>In-Context Learning</em>؛ الموديل بيقلّد هيكل الأمثلة، أسلوب التسمية، وشكل رسائل الخطأ بدقة شبه تامة.</p>
          <p><strong>• لماذا تستخدمها؟</strong> الشرح بالكلام وحده غامض، أما مثالين بيقضوا على أي التباس في تنسيق JSON، أو صيغة الأرقام، أو طريقة حساب الحالات الحدية.</p>
        </div>

        <h3>3. تقنية Chain of Thought — CoT (التفكير خطوة بخطوة قبل الكود)</h3>
        <div class="mini-card" style="margin-bottom:14px">
          <p><strong>• ما هي؟</strong> إجبار الموديل إنه يكتب تحليله وخطته والـ Edge Cases <strong>قبل</strong> ما يبدأ كتابة سطر كود واحد.</p>
          <p><strong>• ماذا تفعل وكيف تعمل؟</strong> الموديلات بتولد الكلام كلمة بكلمة (Autoregressive). لو طلبت الكود فوراً، الموديل بيكتب أسرع حل نمطي. لكن لما يكتب خطوات التفكير الأول، الخطوات دي بتدخل في سياقه وتجبر الكود اللي هيتكتب بعدها إنه يلتزم بالتحليل المنطقي اللي لسه كاتبه.</p>
          <p><strong>• لماذا تستخدمها؟</strong> بتقلل الأخطاء المنطقية والـ Bugs الخفية بنسبة كبيرة جداً، خصوصاً في الخوارزميات، قواعد الأعمال (Business Logic)، والعمليات المالية.</p>
        </div>

        <h3>4. تقنية Self-Refine (المراجعة والتحسين الذاتي)</h3>
        <div class="mini-card">
          <p><strong>• ما هي؟</strong> أسلوب يطلب من الموديل يمر بمرحلتين: يكتب الحل الأول، ثم ينتقل لدور المراجع الناقد، يكتشف عيوب كوده، ويعيد كتابته بنسخة محسنة.</p>
          <p><strong>• ماذا تفعل وكيف تعمل؟</strong> نماذج الـ AI أثبتت إن قدرتها على <strong>نقد واكتشاف أخطاء كود موجود أمامها</strong> أعلى بكتير من قدرتها على كتابة كود خالي من العيوب من أول مرة.</p>
          <p><strong>• لماذا تستخدمها؟</strong> بتصطاد الثغرات الأمنية، التكرار، والحالات الشاذة المنسية قبل ما الكود يوصل لك أصلاً.</p>
        </div>
      </section>

      <section class="doc-section">
        <h2>⚖️ تطبيق عملي محلول: حل نفس المشكلة بطريقتين ومقارنة جودة الكود</h2>
        <p>عشان تشوف تأثير التقنيات دي عملياً، خلينا نحل مشكلة برمجية حقيقية: <strong>دالة لحساب إجمالي سلة المشتريات مع كود خصم وضريبة</strong>. شوف الفرق بين Prompt عادي و Prompt هندسي يجمع <strong>Persona + Few-Shot + Step-by-step + Self-Refine</strong>:</p>

        <div class="tabs-container" data-tabs>
          <div class="tabs-header">
            <button class="tab-btn active" data-tab="bad-p">❌ الطريقة 1: Prompt عادي</button>
            <button class="tab-btn" data-tab="good-p">✅ الطريقة 2: Prompt هندسي متكامل</button>
            <button class="tab-btn" data-tab="diff-p">🔎 لماذا الطريقة الثانية أفضل؟</button>
          </div>

          <div class="tab-panel active" data-panel="bad-p">
            ${H.code('text', 'Prompt عادي عام', `اكتب لي دالة بالجافاسكريبت تحسب إجمالي سلة المشتريات مع خصم وضريبة.`)}
            ${H.code('javascript', 'الكود الناتج (مليء بالعيوب الخفية)', `function calcTotal(items, discount, tax) {
  let total = 0;
  for (let i of items) {
    total += i.price * i.qty;
  }
  total = total - discount;
  total = total + total * tax;
  return total;
}`)}
            ${H.callout('danger', '4 كوارث حقيقية في الكود البسيط ده', `
              <ul>
                <li><strong>أخطاء الفلوس العشرية (Floating Point):</strong> في JavaScript، عملية <code>0.1 + 0.2</code> بتساوي <code>0.30000000000000004</code>! التعامل بالكسور في الفلوس بيعمل عجز في الحسابات.</li>
                <li><strong>خصم أكبر من الفاتورة:</strong> لو الفاتورة بـ 100 والخصم بـ 150، النتيجة تطلع <code>-50</code> (يعني النظام يطلع مديون للعميل!).</li>
                <li><strong>تلاعب بالكميات:</strong> لو المستخدم بعت <code>qty: -5</code> من المتصفح، الفاتورة تقل أو تبقى بالسالب!</li>
                <li><strong>غموض الضريبة:</strong> هل <code>tax</code> بيتبعت <code>0.14</code> ولا <code>14</code>؟ لو اتبعت <code>14</code> الفاتورة هتضرب في 15 ضعف!</li>
              </ul>
            `)}
          </div>

          <div class="tab-panel" data-panel="good-p">
            ${H.code('text', 'Prompt هندسي (Persona + Few-Shot + CoT + Self-Refine)', `Persona:
تصرف كـ Senior TypeScript Engineer متخصص في أنظمة الدفع والـ E-commerce.

المهمة:
اكتب دالة calculateCartTotal بـ TypeScript لحساب الإجمالي بالسنتات (integers) لتجنب أخطاء الكسور العشرية.

Few-Shot Examples:
- Input: items=[{priceCents: 1000, qty: 2}], discountPercent=10, taxPercent=14
  Output: {subtotalCents: 2000, discountCents: 200, taxCents: 252, totalCents: 2052}
- Input: items=[], discountPercent=10, taxPercent=14
  Output: throws Error("Cart cannot be empty")

Chain of Thought (فكّر قبل الكود):
قبل كتابة الكود، اذكر خطوة بخطوة:
1. ما هي المدخلات غير الصالحة المحتملة (كميات سالبة، خصم > 100%، أسعار كسرية)؟
2. ما هو ترتيب الحساب الصحيح (الخصم قبل الضريبة أم العكس)؟

Self-Refine:
بعد كتابة الدالة، راجعها كأنك QA & Security Reviewer، اكتشف أي edge case متبقي (مثل NaN أو Infinity)، ثم قدّم النسخة النهائية النظيفة.`)}
            ${H.code('typescript', 'الكود الناتج (Production-Grade)', `export interface CartItem {
  priceCents: number;
  qty: number;
}

export interface CartTotals {
  subtotalCents: number;
  discountCents: number;
  taxCents: number;
  totalCents: number;
}

export function calculateCartTotal(
  items: CartItem[],
  discountPercent: number,
  taxPercent: number
): CartTotals {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Cart cannot be empty");
  }
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("discountPercent must be between 0 and 100");
  }
  if (!Number.isFinite(taxPercent) || taxPercent < 0 || taxPercent > 100) {
    throw new RangeError("taxPercent must be between 0 and 100");
  }

  const subtotalCents = items.reduce((sum, item) => {
    if (!Number.isInteger(item.priceCents) || item.priceCents < 0) {
      throw new RangeError("priceCents must be a non-negative integer");
    }
    if (!Number.isInteger(item.qty) || item.qty <= 0) {
      throw new RangeError("qty must be a positive integer");
    }
    return sum + item.priceCents * item.qty;
  }, 0);

  const discountCents = Math.round((subtotalCents * discountPercent) / 100);
  const taxableCents = Math.max(0, subtotalCents - discountCents);
  const taxCents = Math.round((taxableCents * taxPercent) / 100);

  return {
    subtotalCents,
    discountCents,
    taxCents,
    totalCents: taxableCents + taxCents,
  };
}`)}
          </div>

          <div class="tab-panel" data-panel="diff-p">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>وجه المقارنة</th>
                    <th>البرومبت العادي</th>
                    <th>البرومبت الهندسي</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>الأنواع (Type Safety)</strong></td>
                    <td>JavaScript بدون أنواع — يقبل أي بيانات خاطئة</td>
                    <td>TypeScript Interfaces واضحة للإدخال والإخراج</td>
                  </tr>
                  <tr>
                    <td><strong>دقة الأموال</strong></td>
                    <td>أرقام عشرية قابلة لأخطاء التقريب</td>
                    <td>حساب بالسنتات (<code>Integer</code>) + <code>Math.round</code></td>
                  </tr>
                  <tr>
                    <td><strong>التحقق من المدخلات</strong></td>
                    <td>معدوم تماماً</td>
                    <td>يتحقق من <code>NaN/Infinity</code>، القيم السالبة، والمصفوفة الفارغة</td>
                  </tr>
                  <tr>
                    <td><strong>تفصيل الفاتورة</strong></td>
                    <td>يرجع رقم واحد غامض</td>
                    <td>يرجع كائن مفصّل (Subtotal, Discount, Tax, Total)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>🧪 مختبر بناء الـ Prompt التفاعلي</h2>
        <p>جرّب بنفسك دمج التقنيات الأربع وشوف إزاي شكل الـ Prompt بيتبني بشكل منظم جاهز للنسخ:</p>
        <div class="lab-grid">
          <div>
            <div class="lab-field">
              <label>1. اختر الـ Persona (الدور)</label>
              <select id="pb-persona">
                <option value="Senior Full-Stack TypeScript Engineer متخصص في الكود النظيف والأمان">Senior TypeScript Engineer</option>
                <option value="Senior Python Backend Architect متخصص في FastAPI ومعالجة الأخطاء">Senior Python Architect</option>
                <option value="Frontend UI/UX Engineer متخصص في Accessibility والـ Responsive Design">Frontend UI/UX Engineer</option>
                <option value="Application Security Auditor متخصص في اكتشاف الثغرات">Security Auditor</option>
              </select>
            </div>
            <div class="lab-field">
              <label>2. اكتب المهمة البرمجية</label>
              <input id="pb-task" type="text" value="كتابة دالة للتحقق من صحة بيانات تسجيل مستخدم جديد وحفظها بأمان" />
            </div>
            <div class="lab-checks">
              <label class="lab-pill-check"><input type="checkbox" id="pb-fewshot" checked /> Few-Shot Examples</label>
              <label class="lab-pill-check"><input type="checkbox" id="pb-cot" checked /> Chain of Thought</label>
              <label class="lab-pill-check"><input type="checkbox" id="pb-refine" checked /> Self-Refine</label>
            </div>
          </div>
          <div>
            <div class="code-block" style="margin-top:0">
              <div class="code-header">
                <span>Generated Prompt</span>
                <button class="copy-btn" data-copy-target="pb-output">نسخ البرومبت</button>
              </div>
              <pre id="pb-output" style="white-space:pre-wrap;direction:rtl;text-align:right;min-height:210px"></pre>
            </div>
          </div>
        </div>
      </section>

      <section class="doc-section">
        <h2>🚀 ثانياً: دليل Antigravity IDE الكامل (ما هو؟ كيف يعمل؟ ولماذا نستخدم كل ميزة؟)</h2>
        <p><strong>Antigravity</strong> هو بيئة تطوير مدعومة بالوكلاء (Agentic IDE). الفرق الجوهري بينه وبين محرر عادي فيه Chat إن الـ Agent جواه مش بس بيرد بكلام، لكنه يمتلك أدوات: يقرأ المشروع، يرسم خططاً، يعدل الملفات، يشغل أوامر Terminal، ويفتح متصفحاً حقيقياً يختبر شغله. عشان تستفيد منه بأمان، لازم تفهم 4 ميزات أساسية:</p>

        <h3>1. خيارات صلاحيات الـ Agent (Permission Modes)</h3>
        <p><strong>ما هي؟</strong> إعدادات تحدد متى ينفذ الـ Agent الأوامر وتعديلات الملفات من تلقاء نفسه، ومتى يتوقف ليستأذنك.<br/>
        <strong>لماذا نحتاجها؟</strong> لأن إعطاء صلاحية مطلقة لـ AI ممكن يخليه يمسح ملفات مهمة أو يثبت مكتبات غير مرغوبة أو ينفذ أمر Terminal يخرّب البيئة.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>الوضع</th>
                <th>ماذا يفعل فعلياً؟</th>
                <th>لماذا ومتى تستخدمه؟</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>تلقائي (Auto)</strong></td>
                <td>ينفذ تعديلات الكود وأوامر الطرفية تلقائياً بدون انتظار موافقتك.</td>
                <td>لتسريع التجارب المبدئية أو مشاريع اختبارية صغيرة لا تخشى ضياع ملفاتها.</td>
              </tr>
              <tr>
                <td><strong>متوازن (Balanced)</strong></td>
                <td>يعدل الكود بسلاسة ويشغل الفحوصات الآمنة، لكنه يتوقف ويستأذنك في الأوامر الخطيرة أو الحساسة.</td>
                <td><strong>أفضل وضع للشغل اليومي</strong> لأنه بيجمع بين السرعة والأمان.</td>
              </tr>
              <tr>
                <td><strong>بمراجعتك (Review-driven)</strong></td>
                <td>لا ينفذ خطوة مؤثرة أو يغير ملفات إلا بموافقتك الصريحة خطوة بخطوة.</td>
                <td>تستخدمه عند تعديل قواعد البيانات، الـ Auth، أو كود Production حساس.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2. ميزة الـ Artifacts والتعليق على الـ Plan</h3>
        <p><strong>ما هي الـ Artifacts؟</strong> مستندات مستقلة ومنظمة بينشئها الـ Agent (مثل <code>Implementation Plan</code> لخطة العمل، و <code>Walkthrough</code> لتقرير ما تم إنجازه) بدل تكديس كل التفاصيل في فقاعات شات.<br/>
        <strong>ما هو التعليق على الـ Plan؟</strong> ميزة تتيح لك تحديد أي جملة أو خطوة جوه خطة التنفيذ وكتابة ملاحظة تعديل عليها <strong>قبل</strong> ما الـ Agent يبدأ يكتب كود.<br/>
        <strong>لماذا تفعل ذلك؟</strong> تعديل غلطة في الخطة (مثلاً: "استخدم Zod بدل Joi" أو "لا تضيف Login") بياخد 10 ثواني؛ أما اكتشاف نفس الغلطة بعد ما الـ Agent يعدّل 10 ملفات بيكلف وقتاً ومجهوداً وتنظيف Git طويل.</p>

        <h3>3. الـ Browser Sub-agent: ما هو ولماذا لا نعتمد على تقريره وحده؟</h3>
        <p><strong>ما هو؟</strong> وكيل فرعي (Sub-agent) متخصص في تشغيل متصفح ويب حقيقي: يفتح <code>localhost</code>، يضغط على الأزرار، يملأ النماذج، يلتقط صوراً للشاشة، ويقرأ أخطاء الـ Console.<br/>
        <strong>لماذا نستخدمه؟</strong> لأنه يوفر عليك الاختبار الأولي المتكرر ويكشف بسرعة لو الصفحة بيضاء أو فيها أخطاء JavaScript أو الـ Layout مكسور.</p>

        ${H.callout('danger', 'لماذا لا تصدّق تقرير الـ Agent أبداً؟ (درس التجربة الحقيقية)', `
          <p><strong>المشكلة:</strong> في تجربة عملية لبناء متجر إلكتروني، كتب الـ Agent في تقريره النهائي: <em>"تم بناء الموقع واختبار كل الوظائف وكل شيء يعمل بنجاح"</em> — لكن عند فتح الموقع باليد، تبيّن إن <strong>الضغط على أي منتج لا يفتح صفحته أصلاً (بايظ تماماً)!</strong></p>
          <p style="margin-top:6px"><strong>لماذا حدث ذلك؟</strong> لأن الـ Agent أحياناً يكتفي بفحص أن الصفحة فتحت بدون أخطاء، أو يضغط على عنصر واحد ويفترض أن الباقي يعمل. <strong>القاعدة الذهبية:</strong> اعتبر Browser Sub-agent مساعداً لك فقط، ولا تعتبر أي ميزة شغالة إلا بعد ما تجرب الضغط والبيانات بنفسك.</p>
        `)}

        <h3>4. إدارة حدود الاستخدام (Rate Limits / Quota)</h3>
        <p><strong>لماذا تصل النسخة المجانية للحد الأقصى بسرعة؟</strong> لأن الـ Agent في كل خطوة بيبعت تاريخ المحادثة + محتوى الملفات للموديل، وده بيستهلك آلاف الـ Tokens في دقائق.<br/>
        <strong>كيف تحمي شغلك؟</strong> احتفظ دائماً بالخطة والقواعد في ملفات نصية جوه المشروع (<code>PRD.md</code>, <code>AGENTS.md</code>, <code>tasks.md</code>). لو خلص رصيد أداة معينة، تقدر تفتح نفس المجلد في أي IDE تاني وتكمل من نفس اللحظة من غير ما تخسر أي سياق.</p>
      </section>
    `;
  }
};
