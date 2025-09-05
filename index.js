require("dotenv").config();
const express = require("express");
const path = require("path");
const { OpenAI } = require("openai"); // Import OpenAI
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY; // Use OpenAI API Key

// إعدادات Express
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

if (!OPENAI_API_KEY) {
  // Check OpenAI API Key
  throw new Error(
    "⚠️ OpenAI API key is missing. ضع OPENAI_API_KEY في ملف .env"
  );
}

const openai = new OpenAI({ apiKey: OPENAI_API_KEY }); // Initialize OpenAI

app.get("/test-openai", async (req, res) => {
  try {
    // Question to send to OpenAI
    const prompt = "اكتب لي نكتة قصيرة عن البرمجة";

    const completion = await openai.completions.create({
      engine: "davinci", // Or another suitable engine
      prompt: prompt,
      max_tokens: 60, // Adjust as needed
    });

    const text = completion.choices[0].text;

    // Send OpenAI's response to the browser
    res.send(text);
  } catch (error) {
    console.error(error); // Print the error in the terminal
    res.status(500).send("حدث خطأ أثناء الاتصال بـ OpenAI API");
  }
});

// Dynamic menu data
const navigationItems = [
  {
    title: "صياغة العقود والاتفاقيات",
    url: "/drafting",
    id: "drafting",
    icon: "fas fa-file-signature",
  },
  {
    title: "التحليل والمراجعة",
    url: "/analysis",
    id: "analysis",
    icon: "fas fa-search",
  },
  {
    title: "التبسيط والتلخيص",
    url: "/simplification",
    id: "simplification",
    icon: "fas fa-align-left",
  },
  {
    title: "التكييف والمقارنة",
    url: "/comparison",
    id: "comparison",
    icon: "fas fa-balance-scale",
  },
  {
    title: "المساعدة في التفاوض",
    url: "/negotiation",
    id: "negotiation",
    icon: "fas fa-handshake",
  },
];

const servicesData = {
  drafting: {
    title: "صياغة العقود والاتفاقيات",
    icon: "fas fa-file-signature",
    forms: [
      {
        title: "اتفاقية عدم إفصاح (NDA)",
        description: "لإنشاء مسودة اتفاقية لحماية المعلومات السرية...",
        url: "/drafting/nda",
        fields: [
          {
            id: "party1_name",
            label: "اسم الطرف الأول",
            type: "text",
            placeholder: "شركة المشاريع المبتكرة",
          },
          {
            id: "party2_name",
            label: "اسم الطرف الثاني",
            type: "text",
            placeholder: "المستثمر عبدالله",
          },
          {
            id: "disclosure_purpose",
            label: "الغرض من الإفصاح",
            type: "textarea",
            placeholder: "تقييم فرصة استثمارية في مشروع X",
          },
          {
            id: "confidentiality_period",
            label: "مدة الالتزام بالسرية (بالسنوات)",
            type: "number",
            placeholder: "3",
          },
          {
            id: "governing_law",
            label: "القانون الحاكم",
            type: "text",
            placeholder: "أنظمة المملكة العربية السعودية",
          },
          {
            id: "dispute_resolution",
            label: "جهة حل النزاعات",
            type: "text",
            placeholder: "محاكم مدينة الرياض",
          },
        ],
        template: `بصفتك مستشارًا قانونيًا، أنشئ مسودة اتفاقية عدم إفصاح متبادلة بين الطرف الأول، [party1_name]، والطرف الثاني، [party2_name].\n\n**الغرض:** [disclosure_purpose].\n\n**يجب أن تتضمن الاتفاقية:**\n1. تعريفًا شاملاً للمعلومات السرية.\n2. التزام كل طرف بالحفاظ على سرية معلومات الطرف الآخر.\n3. مدة سريان الالتزام بالسرية لمدة [confidentiality_period] سنوات.\n4. استثناءات الإفصاح المسموح بها قانونًا.\n5. إعادة أو إتلاف المعلومات عند انتهاء الاتفاقية.\n6. القانون الواجب التطبيق هو [governing_law].\n7. الاختصاص القضائي في حال النزاع لـ [dispute_resolution].`,
      },
      {
        title: "عقد عمل سعودي",
        description: "لإنشاء مسودة عقد عمل محدد أو غير محدد...",
        url: "/drafting/ksa-work",
        fields: [
          {
            id: "company_name",
            label: "اسم الشركة (صاحب العمل)",
            type: "text",
            placeholder: "شركة التقنية المتقدمة المحدودة",
          },
          {
            id: "employee_name",
            label: "اسم الموظف",
            type: "text",
            placeholder: "عبدالله بن محمد",
          },
          {
            id: "job_title",
            label: "المسمى الوظيفي",
            type: "text",
            placeholder: "مهندس برمجيات",
          },
          {
            id: "contract_type",
            label: "نوع العقد",
            type: "select",
            options: ["محدد المدة", "غير محدد المدة"],
          },
          {
            id: "base_salary",
            label: "الراتب الأساسي (بالريال)",
            type: "number",
            placeholder: "10000",
          },
        ],
        template: `بصفتك محامٍ سعودي متخصص في قانون العمل، صغ مسودة عقد عمل [contract_type] لشغل وظيفة '[job_title]' بين الطرف الأول، شركة [company_name]، والطرف الثاني، السيد/السيدة [employee_name].\nيجب أن يتضمن العقد البنود الأساسية وفقًا لنظام العمل السعودي، بما في ذلك الراتب الأساسي وقدره [base_salary] ريال، وبنود الإجازات، والإنهاء، ومكافأة نهاية الخدمة، والسرية، والاختصاص القضائي للمحاكم السعودية.`,
      },
      {
        title: "صياغة عقد مخصص (قالب عام)",
        description: "استخدم هذا القالب لصياغة أي نوع من العقود...",
        url: "/drafting/custom",
        fields: [
          {
            id: "persona",
            label: "صفتك (الدور)",
            type: "text",
            placeholder: "محامٍ سعودي خبير في عقود المقاولات",
            tooltip: "حدد دورك وتخصصك ليعتمده الذكاء الاصطناعي.",
          },
          {
            id: "contract_type",
            label: "نوع العقد المراد صياغته",
            type: "text",
            placeholder: "مثال: عقد توريد وتركيب معدات",
            tooltip: "كن محدداً قدر الإمكان في وصف العقد.",
          },
          {
            id: "parties_details",
            label: "تفاصيل الأطراف",
            type: "textarea",
            placeholder:
              "مثال: الطرف الأول: شركة المقاولات الحديثة (س.ت...)، الطرف الثاني: شركة المشاريع الكبرى (س.ت...)",
            tooltip: "اذكر الأسماء الكاملة، الكيانات القانونية، والعناوين.",
          },
          {
            id: "governing_law",
            label: "النظام القانوني الحاكم",
            type: "text",
            placeholder: "أنظمة المملكة العربية السعودية",
            tooltip: "حدد القانون الذي سيحكم العقد.",
          },
          {
            id: "main_clauses",
            label: "أهم البنود والعناصر المطلوب تضمينها",
            type: "textarea",
            placeholder:
              "مثال:\n1. نطاق العمل: توريد وتركيب 10 مكيفات مركزية.\n2. مدة العقد: 60 يومًا من تاريخ التوقيع.\n3. الأتعاب: 250,000 ريال.\n4. شروط الدفع: 50% مقدم، 50% عند التسليم النهائي.\n5. شرط جزائي: 1% عن كل أسبوع تأخير.\n6. آلية حل النزاعات: التحكيم في الرياض.",
            tooltip:
              "هذا أهم جزء. اكتب كل التفاصيل والشروط التي تريدها في العقد على شكل قائمة.",
          },
        ],
        template: `بصفتي [persona]، أطلب منك صياغة مسودة عقد [contract_type].\n\n**الأطراف:**\n[parties_details]\n\n**تفاصيل العقد:**\nيجب أن يتضمن العقد البنود والعناصر التالية:\n[main_clauses]\n\n**متطلبات إضافية:**\n- يجب أن تكون الصياغة متوافقة بالكامل مع [governing_law].\n- تأكد من أن جميع البنود واضحة، دقيقة، وقابلة للتنفيذ قانونًا.\n- الرجاء تقديم المسودة باللغة العربية.`,
      },
      {
        title: "بند شرط جزائي (عقد مقاولات)",
        description: "صياغة بند شرط جزائي للتعويض عن التأخير...",
        url: "/drafting/penalty",
        fields: [
          { id: "employer_name", label: "اسم صاحب العمل", type: "text" },
          { id: "contractor_name", label: "اسم المقاول", type: "text" },
          {
            id: "penalty_amount",
            label: "مبلغ الغرامة (مثال: 0.1% من قيمة العقد)",
            type: "text",
          },
          {
            id: "max_penalty",
            label: "الحد الأقصى للغرامات (مثال: 10% من قيمة العقد)",
            type: "text",
          },
        ],
        template: `أنت محامٍ متخصص في عقود الإنشاءات. صغ بندًا للشرط الجزائي ليتم إدراجه في عقد مقاولة بين [employer_name] و [contractor_name].\n\n**يجب أن يتضمن البند:**\n1. غرامة تأخير يومية/أسبوعية قدرها [penalty_amount] عن كل يوم تأخير في تسليم المشروع.\n2. ألا يتجاوز مجموع الغرامات [max_penalty].\n3. توضيح أن دفع الغرامة لا يعفي المقاول من التزاماته الأخرى.\n4. توضيح أن الغرامة هي تقدير معقول للضرر وليست عقوبة.\n5. يجب أن يكون البند متوافقًا مع الأنظمة السعودية.`,
      },
    ],
  },

  analysis: {
    title: "تحليل العقود والاتفاقيات",
    icon: "fas fa-search",
    forms: [
      {
        title: " تحليل المخاطر في عقد",
        description:
          "لإنشاء مسودة اتفاقية لحماية المعلومات السريلتحليل عقد وتحديد البنود التي تشكل خطراً على موكلك.",
        url: "/analysis/risk",
        fields: [
          {
            id: "client_role",
            label: "صفة موكلك في العقد",
            type: "select",
            options: [
              "البائع",
              "المشتري",
              "المؤجر",
              "المستأجر",
              "مقدم الخدمة",
              "العميل",
            ],
            tooltip:
              "تحديد دور موكلك يساعد الذكاء الاصطناعي على تحليل المخاطر من وجهة نظره.",
          },
          {
            id: "focus_areas",
            label: "جوانب التركيز في التحليل",
            type: "text",
            placeholder: "المسؤولية، الإنهاء، الملكية الفكرية",
            tooltip: "اذكر أهم البنود التي تثير قلقك.",
          },
          {
            id: "contract_text",
            label: "نص العقد الكامل",
            type: "textarea",
            placeholder: "الصق نص العقد هنا...",
            tooltip: "كلما كان النص كاملاً، كان التحليل أكثر دقة.",
          },
        ],
        template: `أنت مستشار قانوني خبير. سأقوم بلصق مسودة عقد أدناه.\nمهمتك هي مراجعة هذا العقد بعناية من وجهة نظر موكلي الذي هو ([client_role]).\n\nالرجاء تحديد وتحليل أبرز البنود التي قد تشكل مخاطر قانونية أو تجارية على موكلي، مع التركيز بشكل خاص على [focus_areas].\n\nلكل مخاطرة تحددها، يرجى تقديم:\n1. شرح واضح للمخاطرة.\n2. اقتراح تعديل أو صياغة بديلة لتقليل المخاطرة.\n\nقدم تحليلك في جدول منظم.\n\n---\n**نص العقد للمراجعة:**\n[contract_text]\n---`,
      },
      {
        title: " استخراج معلومات محددة من عقد",
        description:
          "لتحديد وتجميع البنود أو المعلومات ذات الأهمية الخاصة بسرعة.",
        url: "/analysis/search",
        fields: [
          {
            id: "contract_type",
            label: "نوع العقد",
            type: "text",
            placeholder: "عقد إيجار وحدة تجارية",
          },
          {
            id: "info_required",
            label: "المعلومات المطلوبة (كل معلومة في سطر)",
            type: "textarea",
            placeholder: "مدة الإيجار\nقيمة الإيجار\nمسؤوليات الصيانة",
          },
          {
            id: "contract_text",
            label: "نص العقد الكامل",
            type: "textarea",
            placeholder: "الصق نص العقد هنا...",
          },
        ],
        template: `من عقد [contract_type] المرفق أدناه، يرجى استخراج وتلخيص المعلومات/البنود التالية في قائمة نقطية واضحة:\n\n**المعلومات المطلوبة:**\n[info_required]\n\n---\n**نص العقد:**\n[contract_text]\n---`,
      },
    ],
  },
  simplification: {
    title: " التبسيط والتلخيص",
    icon: "fas fa-align-left",
    forms: [
      {
        title: " شرح بند لغير المتخصصين",
        description: " لتبسيط وشرح بند قانوني معقد بلغة واضحة.",
        url: "/simplification/explanation",
        fields: [
          {
            id: "target_audience",
            label: "الجمهور المستهدف",
            type: "text",
            placeholder: "مدير تنفيذي لا يملك خلفية قانونية",
            tooltip: "تحديد الجمهور يساعد في اختيار درجة التبسيط المناسبة.",
          },
          {
            id: "clause_text",
            label: "نص البند المراد شرحه",
            type: "textarea",
            placeholder: "الصق نص البند هنا...",
            tooltip: "يمكنك لصق بند واحد أو فقرة كاملة.",
          },
        ],
        template: `مهمتك هي تبسيط النص القانوني التالي. اشرحه بلغة بسيطة وواضحة جدًا، كما لو كنت تشرحه لـ [target_audience]. تجنب المصطلحات المعقدة، وركز على المعنى العملي وما يترتب عليه من حقوق والتزامات. استخدم أمثلة واقعية لتوضيح المعنى.\n\n**البند المطلوب شرحه:**\n---\n[clause_text]\n---`,
      },
      {
        title: " تلخيص عقد طويل",
        description: " للحصول على ملخص تنفيذي لأهم النقاط في عقد طويل.",
        url: "/simplification/summarize",
        fields: [
          {
            id: "contract_type",
            label: "نوع العقد",
            type: "text",
            placeholder: "عقد تمويل المرابحة",
          },
          {
            id: "output_format",
            label: "شكل الملخص المطلوب",
            type: "select",
            options: [
              "قائمة نقطية موجزة",
              "ملخص تنفيذي (فقرات)",
              "جدول بالالتزامات الرئيسية",
            ],
          },
          {
            id: "contract_text",
            label: "نص العقد الكامل",
            type: "textarea",
            placeholder: "الصق نص العقد الطويل هنا...",
          },
        ],
        template: `لخّص عقد [contract_type] التالي في [output_format]. يجب أن يغطي الملخص النقاط الجوهرية مثل: الأطراف، الغرض من العقد، الالتزامات المالية الأساسية، مدة العقد، وشروط الإنهاء والمسؤولية.\n\n**نص العقد للتخليص:**\n---\n[contract_text]\n---`,
      },
    ],
  },
  comparison: {
    title: " التكييف والمقارنة",
    icon: "fas fa-balance-scale",
    forms: [
      {
        title: " تكييف عقد مع نظام قانوني آخر",
        description: " لتعديل عقد ليناسب نظامًا قانونيًا مختلفًا.",
        url: "/comparison/modifiy",
        fields: [
          {
            id: "original_law",
            label: "النظام القانوني الأصلي للعقد",
            type: "text",
            placeholder: "القانون الإنجليزي",
          },
          {
            id: "target_law",
            label: "النظام القانوني المستهدف",
            type: "text",
            placeholder: "الأنظمة السعودية (نظام المعاملات المدنية)",
          },
          {
            id: "contract_text",
            label: "نص العقد المراد تكييفه",
            type: "textarea",
            placeholder: "الصق نص العقد هنا...",
          },
        ],
        template: `أنت خبير في القانون المقارن. أمامك عقد تمت صياغته ليتوافق مع [original_law]. المطلوب هو مراجعته واقتراح التعديلات اللازمة لجعله متوافقًا مع [target_law]. ركز بشكل خاص على بنود (الاختصاص القضائي، والقانون الواجب التطبيق، وتحديد المسؤولية، والقوة القاهرة).\n\nقدم التعديلات المقترحة في جدول من عمودين: "البند الأصلي" و "البند المقترح المعدل مع سبب التعديل".\n\n**نص العقد:**\n---\n[contract_text]\n---`,
      },
      {
        title: " مقارنة بين بندين",
        description: " للمقارنة بين مسودتين لبند معين وتحديد الفروقات.",
        url: "/comparison/compare",
        fields: [
          {
            id: "clause_a",
            label: "نص البند الأول (مقترحنا)",
            type: "textarea",
            placeholder: "الصق نص البند الأول هنا",
          },
          {
            id: "clause_b",
            label: "نص البند الثاني (مقترح الطرف الآخر)",
            type: "textarea",
            placeholder: "الصق نص البند الثاني هنا",
          },
          {
            id: "client_role",
            label: "موقفنا (لصالح من؟)",
            type: "text",
            placeholder: "لصالح البائع",
          },
        ],
        template: `قارن بالتفصيل بين "البند أ" و "البند ب" أدناه. تحليلك يجب أن يوضح الفروقات الجوهرية وتأثيرها القانوني والعملي لصالح موكلي ([client_role]). أوصِ بالخيار الأفضل أو اقترح صياغة توفيقية.\n\n**البند أ:**\n[clause_a]\n\n**البند ب:**\n[clause_b]`,
      },
    ],
  },
  negotiation: {
    title: " المساعدة في التفاوض",
    icon: "fas fa-handshake",
    forms: [
      {
        title: "تحديد نقاط القوة التفاوضية",
        description: "لاستخراج حجج ونقاط قوة لدعم موقفك في المفاوضات.",
        url: "/negotiation/strengths",
        fields: [
          {
            id: "client_goal",
            label: "الهدف التفاوضي لموكلك",
            type: "text",
            placeholder: "زيادة الإيجار السنوي بنسبة 5%",
          },
          {
            id: "client_role",
            label: "صفة موكلك",
            type: "text",
            placeholder: "المؤجر",
          },
          {
            id: "context",
            label: "السياق والمعلومات الإضافية",
            type: "textarea",
            placeholder:
              "مثال: العقد سينتهي بعد 3 أشهر، معدلات الإيجار في المنطقة ارتفعت بنسبة 10%، المستأجر الحالي ملتزم بالسداد ولم يسبب مشاكل.",
          },
        ],
        template: `بصفتك مستشار تفاوض، موكلي هو ([client_role]) وهدفه هو [client_goal].\nبالنظر إلى السياق التالي: "[context]",\nما هي أبرز نقاط القوة والحجج المنطقية والقانونية التي يمكن لموكلي استخدامها في المفاوضات لتحقيق هدفه؟ قدم الإجابة في قائمة نقطية مشروحة.`,
      },
      {
        title: " صياغة رد تفاوضي",
        description: " لصياغة رد مهذب وحازم على بند مقترح من الطرف الآخر.",
        url: "/negotiation/reply",
        fields: [
          {
            id: "clause_topic",
            label: "موضوع البند محل التفاوض",
            type: "text",
            placeholder: "شروط الدفع",
          },
          {
            id: "proposed_clause",
            label: "نص البند المقترح من الطرف الآخر",
            type: "textarea",
          },
          {
            id: "client_role",
            label: "صفة موكلي",
            type: "text",
            placeholder: "البائع",
          },
          {
            id: "rejection_reason",
            label: "سبب رفض البند المقترح",
            type: "textarea",
            placeholder: "لأن مدة الـ 60 يوما تؤثر على تدفقاتنا النقدية",
          },
          {
            id: "counter_proposal",
            label: "اقتراحنا البديل",
            type: "textarea",
            placeholder: "نقترح تعديل المدة إلى 30 يوما كحد أقصى",
          },
        ],
        template: `نحن بصدد التفاوض على عقد. اقترح الطرف الآخر البند التالي المتعلق بـ [clause_topic]:\n"[proposed_clause]"\n\nموكلي هو ([client_role]) وهذا البند غير مقبول لنا بسبب: [rejection_reason].\n\nبصفتك مستشارنا القانوني، يرجى صياغة رد مهذب وحازم للطرف الآخر، يوضح أسباب عدم قبولنا للبند، ويقترح الصياغة البديلة التالية: "[counter_proposal]".`,
      },
    ],
  },
};
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 دقيقة
  max: 100, // أقصى عدد طلبات لكل IP
  message: "⚠️ تم تجاوز الحد المسموح من الطلبات، حاول لاحقاً.",
});

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // دقيقة
  max: 5, // 5 طلبات فقط لكل IP
  message: "⚠️ طلبات كثيرة على خدمة الذكاء الاصطناعي، جرب بعد دقيقة.",
});
app.use(express.urlencoded({ extended: true }));
app.use(globalLimiter);

// Middleware عام
app.use((req, res, next) => {
  res.locals.navigationItems = navigationItems;
  res.locals.currentPath = req.path;
  res.locals.currentYear = new Date().getFullYear();
  next();
});

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.render("index", {
    title: "الصفحة الرئيسية",
    description: "مكتب محاماة متخصص في جميع المجالات القانونية",
  });
});

// دالة مساعدة لعرض صفحات الخدمات
function renderServicePage(serviceKey) {
  return (req, res) => {
    const serviceData = servicesData[serviceKey];
    if (!serviceData) {
      return res.status(404).render("404");
    }

    res.render("service", {
      ...serviceData,
      serviceKey: serviceKey,
    });
  };
}

// مسارات صفحات الخدمات
app.get("/drafting", renderServicePage("drafting"));
app.get("/analysis", renderServicePage("analysis"));
app.get("/simplification", renderServicePage("simplification"));
app.get("/comparison", renderServicePage("comparison"));
app.get("/negotiation", renderServicePage("negotiation"));

app.post("/service/:serviceKey/:formIndex/submit", (req, res) => {
  const { serviceKey, formIndex } = req.params;
  const serviceData = servicesData[serviceKey];
  if (!serviceData || !serviceData.forms[formIndex]) {
    return res.status(404).render("404");
  }
  const form = serviceData.forms[formIndex];
  res.render("form-details", {
    title: form.title,
    description: form.description,
    fields: form.fields,
    serviceKey,
    formIndex,
    result: req.body, // إرسال البيانات للعرض
  });
});

function fillTemplate(template, formData) {
  let filled = template;
  Object.entries(formData).forEach(([key, value]) => {
    const safeKey = String(key).replace(/[$()*+.?[\\\]^{|}-]/g, "\\$&");
    filled = filled.replace(new RegExp(`\\[${safeKey}\\]`, "g"), value);
  });
  return filled;
}

async function getAIResult(prompt) {
  try {
    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
    });
    return response.output_text;
  } catch (error) {
    console.error("OpenAI error:", error);
    return "حدث خطأ أثناء معالجة الطلب.";
  }
}

Object.keys(servicesData).forEach((serviceKey) => {
  const service = servicesData[serviceKey];
  service.forms.forEach((form, formIndex) => {
    app.get(form.url, (req, res) => {
      res.render("form-details", {
        title: form.title,
        description: form.description,
        fields: form.fields,
        serviceKey,
        formIndex,
        form,
      });
    });

    app.post(`${form.url}/submit`, aiLimiter, async (req, res) => {
      const formData = req.body;
      let template = form.template;

      // استبدال المتغيرات في القالب
      if (template) {
        template = fillTemplate(template, formData);
        // استخدام OpenAI
        const aiResult = await getAIResult(template);
        res.render("result", {
          title: form.title,
          formData: formData,
          template: template,
          aiResult: aiResult,
          backUrl: form.url,
        });
      } else {
        res.render("result", {
          title: form.title,
          formData: formData,
          template: "",
          aiResult: "لا يوجد قالب لهذا النموذج، يرجى التواصل مع الدعم.",
        });
      }
    });
  });
});

// معالجة الصفحات غير الموجودة
app.use((req, res) => {
  res.status(404).send(`
        <div style="text-align:center; direction:rtl; font-family:Arial; padding:50px;">
            <h1>404 - الصفحة غير موجودة</h1>
            <p>عذراً، الصفحة المطلوبة غير موجودة</p>
            <a href="/" style="color:#007bff; text-decoration:none;">العودة للصفحة الرئيسية</a>
        </div>
    `);
});
// تشغيل الخادم
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌐 Website: http://localhost:${PORT}`);
});

// تصدير البيانات للاستخدام في ملفات أخرى (اختياري)
//module.exports = { servicesData, navigationItems };
