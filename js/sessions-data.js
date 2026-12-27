/**
 * منهج مادة البرمجة بلغة بايثون — بنظام السيشنز
 * ملاحظة: السيشن الأولى فقط مفعّلة حالياً (visible: true) وباقي السيشنز مخفية (visible: false).
 * لإظهار أي سيشن لاحقاً، غيّر visible: false إلى visible: true.
 */
window.PYTHON_SESSIONS = [
  // =========================================================================
  // SESSION 1 (مفعّلة — print, input, data types, variables, comments)
  // =========================================================================
  {
    id: 1,
    visible: true,
    title: "السيشن الأولى: print • input • data types • var • comments",
    subtitle: "",
    icon: "🐍",
    duration: "60 دقيقة",
    level: "مبتدئ",
    lessons: [
      {
        title: "1. جملة الطباعة print() و f-string",
        content: `
          <ul>
            <li><code>print()</code> تطبع النصوص والأرقام والمتغيرات على الشاشة.</li>
            <li><code>sep</code> يحدد الفاصل بين العناصر (الافتراضي مسافة).</li>
            <li><code>end</code> يحدد نهاية السطر (الافتراضي سطر جديد).</li>
            <li><code>f"..."</code> لدمج المتغيرات داخل النص باستخدام <code>{ }</code>.</li>
          </ul>
        `,
        exampleCode: `print("Hello, Python!")
print("A", "B", "C", sep="-")
print("Hi", end=" ")
print("Ali")

name = "Sara"
age = 22
print(f"Name: {name}, Next year: {age + 1}")`
      },
      {
        title: "2. المدخلات input() وتحويل الأنواع",
        content: `
          <ul>
            <li><code>input()</code> تقرأ بيانات المستخدم وترجع دائماً نصاً (<code>str</code>).</li>
            <li>نستخدم <code>int(input())</code> أو <code>float(input())</code> لتحويل المدخل إلى رقم.</li>
          </ul>
        `,
        exampleCode: `# Example stdin: Ali\\n10\\n5
name = input("Name: ")
num1 = int(input("Num 1: "))
num2 = int(input("Num 2: "))

print(f"Hello {name}!")
print(f"Sum = {num1 + num2}")`
      },
      {
        title: "3. أنواع البيانات (Data Types) ودالة type()",
        content: `
          <ul>
            <li><code>int</code> (أعداد صحيحة) • <code>float</code> (عشرية) • <code>str</code> (نصوص) • <code>bool</code> (<code>True/False</code>) • <code>NoneType</code> (<code>None</code>).</li>
            <li>دالة <code>type()</code> تطبع النوع الحقيقي لأي قيمة أو متغير.</li>
          </ul>
        `,
        exampleCode: `print(type(10))        # <class 'int'>
print(type(3.5))       # <class 'float'>
print(type("Hello"))   # <class 'str'>
print(type(True))      # <class 'bool'>
print(type(None))      # <class 'NoneType'>`
      },
      {
        title: "4. المتغيرات (Variables) وقواعد التسمية",
        content: `
          <ul>
            <li>بايثون <strong>Dynamically Typed</strong>: لا تحتاج لكتابة نوع المتغير قبل اسمه.</li>
            <li>يبدأ بحرف أو <code>_</code> فقط، ولا يبدأ برقم، وبدون مسافات.</li>
            <li>حساس لحالة الأحرف (<code>age</code> ≠ <code>Age</code>) وممنوع الكلمات المحجوزة (<code>class</code>, <code>if</code>, <code>for</code>).</li>
          </ul>
        `,
        exampleCode: `student_name = "Ahmed"
_score = 100
age2 = 20
gpa = 3.85
is_active = True

print(student_name, _score, age2, gpa, is_active)`
      },
      {
        title: "5. التعليقات (Comments & Docstrings)",
        content: `
          <ul>
            <li><code>#</code> لتعليق سطر واحد أو بجانب الكود (يتجاهله المفسّر).</li>
            <li><code>""" ... """</code> لتعليق متعدد الأسطر أو Docstring.</li>
          </ul>
        `,
        exampleCode: `# Single-line comment
x = 10  # Inline comment
# print("Ignored")

"""
Multi-line comment / Docstring
"""
print("Clean code! x =", x)`
      }
    ],
    mcqs: [
      // ===== الـ 5 أسئلة الأصلية =====
      {
        id: "s1_q1",
        question: "ما هي الدالة المستخدمة لطباعة المخرجات على الشاشة في بايثون؟",
        options: ["echo()", "print()", "console.log()", "output()"],
        correctIndex: 1,
        explanation: "في بايثون نستخدم الدالة print() لطباعة النصوص والقيم على الشاشة."
      },
      {
        id: "s1_q2",
        question: "ما هو نوع البيانات الخاص بالقيمة 3.14 في بايثون؟",
        options: ["int", "str", "float", "bool"],
        correctIndex: 2,
        explanation: "الأرقام التي تحتوي على علامة عشرية تُخزن من النوع float."
      },
      {
        id: "s1_q3",
        question: "أي من أسماء المتغيرات التالية غير صحيح في بايثون؟",
        options: ["student_name", "_age", "2score", "totalMarks"],
        correctIndex: 2,
        explanation: "لا يمكن أن يبدأ اسم المتغير برقم في بايثون، لذا 2score اسم غير صالح."
      },
      {
        id: "s1_q4",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `x = 5\ny = 3\nprint(x + y)`,
        options: ["53", "8", "x + y", "خطأ برمجي"],
        correctIndex: 1,
        explanation: "كلا المتغيرين أرقام صحيحة (int)، لذا علامة + تقوم بجمعهما والناتج 8."
      },
      {
        id: "s1_q5",
        question: "كيف نكتب تعليقاً (Comment) في سطر واحد بلغة بايثون؟",
        options: ["// تعليق", "<!-- تعليق -->", "# تعليق", "/* تعليق */"],
        correctIndex: 2,
        explanation: "التعليقات في بايثون تبدأ برمز الشباك # ويتجاهلها المفسّر عند التشغيل."
      },

      // ===== 20 سؤال جديد مستخرج مباشرة من السلايدات =====
      {
        id: "s1_q6",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `print("A", "B", "C", sep="-")`,
        options: ["A B C", "A-B-C", "ABC-", "A,B,C"],
        correctIndex: 1,
        explanation: "المعامل sep يحدد الفاصل بين العناصر المطبوعة، وبما أنه '-' فالناتج يكون A-B-C."
      },
      {
        id: "s1_q7",
        question: "ما هي القيمة الافتراضية للمعامل end في دالة print()؟",
        options: ["مسافة واحدة", "فاصلة", "سطر جديد (Newline)", "نقطة"],
        correctIndex: 2,
        explanation: "القيمة الافتراضية لـ end هي سطر جديد، لذلك كل جملة print() تبدأ في سطر جديد ما لم نغير end."
      },
      {
        id: "s1_q8",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `print("Hi", end=" ")\nprint("Ali")`,
        options: ["Hi في سطر و Ali في سطر جديد", "Hi Ali", "HiAli", "Hi-Ali"],
        correctIndex: 1,
        explanation: "لأننا جعلنا end=\" \" في الجملة الأولى، تُطبع مسافة بدلاً من سطر جديد ثم تُطبع Ali بجانبها: Hi Ali."
      },
      {
        id: "s1_q9",
        question: "ما هو ناتج تشغيل الكود التالي باستخدام f-string؟",
        code: `age = 22\nprint(f"Next year: {age + 1}")`,
        options: ["Next year: {age + 1}", "Next year: 221", "Next year: 23", "خطأ برمجي"],
        correctIndex: 2,
        explanation: "النصوص المنسقة f-string تنفّذ التعبير الموجود داخل { } فتجمع 22 + 1 ليكون الناتج Next year: 23."
      },
      {
        id: "s1_q10",
        question: "لكتابة نص منسق (f-string) ودمج متغير بداخله في بايثون، ماذا نستخدم؟",
        options: [
          "حرف f قبل التنصيص وأقواس { } حول المتغير",
          "حرف s قبل التنصيص وأقواس [ ] حول المتغير",
          "علامة $ قبل التنصيص وأقواس ( ) حول المتغير",
          "حرف p بعد التنصيص"
        ],
        correctIndex: 0,
        explanation: "في f-string نضع حرف f قبل علامات التنصيص ونكتب اسم المتغير أو العملية الحسابية داخل { }."
      },
      {
        id: "s1_q11",
        question: "ما هو نوع البيانات الذي تُرجعه دالة input() دائماً في بايثون؟",
        options: ["int", "float", "str", "حسب نوع القيمة المكتوبة"],
        correctIndex: 2,
        explanation: "دالة input() تُرجع دائماً نصاً من النوع str، حتى لو كتب المستخدم أرقاماً."
      },
      {
        id: "s1_q12",
        question: "لتحويل القيمة التي يدخلها المستخدم عبر input() إلى عدد صحيح قبل إجراء عملية جمع، ماذا نكتب؟",
        code: `num = ___(input("Enter number: "))`,
        options: ["str", "int", "bool", "print"],
        correctIndex: 1,
        explanation: "نستخدم int(input()) لتحويل النص القادم من input() إلى عدد صحيح (Type Casting)."
      },
      {
        id: "s1_q13",
        question: "كيف نكتب تعليقاً متعدد الأسطر أو وصفاً طويلاً (Docstring) في بايثون؟",
        options: ["/* ... */", "<!-- ... -->", '""" ... """', "### ... ###"],
        correctIndex: 2,
        explanation: 'نستخدم ثلاث علامات تنصيص """ ... """ لكتابة تعليق متعدد الأسطر أو Docstring لوصف الملف أو الدالة.'
      },
      {
        id: "s1_q14",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `x = 10  # Inline comment\n# print("Ignored line")\nprint(x)`,
        options: ["Ignored line ثم 10", "10 فقط", "خطأ برمجي", "لا يطبع شيئاً"],
        correctIndex: 1,
        explanation: "السطر # print(\"Ignored line\") معطّل كتعليق ويتجاهله المفسّر تماماً، فيطبع 10 فقط."
      },
      {
        id: "s1_q15",
        question: "ما هو نوع البيانات (Data Type) الخاص بالقيمة الفارغة None في بايثون؟",
        options: ["bool", "str", "NoneType", "null"],
        correctIndex: 2,
        explanation: "القيمة None تمثل قيمة فارغة في بايثون ونوعها هو NoneType."
      },
      {
        id: "s1_q16",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `print(type(True))`,
        options: ["<class 'str'>", "<class 'bool'>", "<class 'int'>", "True"],
        correctIndex: 1,
        explanation: "القيمة True هي قيمة منطقية، لذلك تُرجع type(True) النتيجة <class 'bool'>."
      },
      {
        id: "s1_q17",
        question: "أي دالة تُستخدم لمعرفة النوع الحقيقي لأي متغير أو قيمة في بايثون؟",
        options: ["typeof()", "datatype()", "type()", "kind()"],
        correctIndex: 2,
        explanation: "نستخدم الدالة المدمجة type(value) لمعرفة نوع البيانات الحقيقي لأي قيمة أو متغير."
      },
      {
        id: "s1_q18",
        question: "ماذا يعني أن لغة بايثون تُوصف بأنها Dynamically Typed؟",
        options: [
          "لا تحتاج لكتابة نوع المتغير قبل تعريفه بل يتحدد تلقائياً من القيمة",
          "تُجبرك على كتابة int أو str قبل كل متغير",
          "لا تدعم المتغيرات أصلاً",
          "تعمل على نظام ويندوز فقط"
        ],
        correctIndex: 0,
        explanation: "كون بايثون Dynamically Typed يعني أننا نكتب x = 10 مباشرة دون تحديد النوع مسبقاً."
      },
      {
        id: "s1_q19",
        question: "هل المتغير age يُعتبر نفس المتغير Age في لغة بايثون؟",
        options: [
          "نعم، لا يوجد فرق بينهما",
          "لا، لأن بايثون حساسة لحالة الأحرف (Case-sensitive)",
          "نعم، داخل دالة print() فقط",
          "بايثون تمنع الحروف الكبيرة في أسماء المتغيرات"
        ],
        correctIndex: 1,
        explanation: "بايثون لغة Case-sensitive، أي أن age و Age يُعتبران متغيرين مختلفين تماماً."
      },
      {
        id: "s1_q20",
        question: "لماذا يُعتبر الكود التالي: class = 5 خطأً في بايثون؟",
        options: [
          "لأن الرقم 5 صغير جداً",
          "لأن class كلمة محجوزة (Reserved Keyword) في بايثون",
          "لأن اسم المتغير يجب أن يحتوي على رقم",
          "لأنه يجب وضع فاصلة منقوطة في النهاية"
        ],
        correctIndex: 1,
        explanation: "الكلمات المحجوزة مثل class و if و for و def لها معنى خاص في اللغة ويُمنع استخدامها كأسماء متغيرات."
      },
      {
        id: "s1_q21",
        question: "أي من أسماء المتغيرات التالية صحيح (Valid) وفق قواعد التسمية في بايثون؟",
        options: ["2age", "my name", "user_name", "for"],
        correctIndex: 2,
        explanation: "user_name صحيح (بأسلوب snake_case)، أما 2age فيبدأ برقم، و my name به مسافة، و for كلمة محجوزة."
      },
      {
        id: "s1_q22",
        question: "ما الفرق الأساسي بين المفسّر (Interpreter مثل Python) والمترجم (Compiler مثل C++)؟",
        options: [
          "المفسّر ينفذ الكود سطراً بسطر ويتوقف عند أول خطأ، أما المترجم فيترجم الكود كاملاً مرة واحدة",
          "المترجم ينفذ سطراً بسطر والمفسّر يترجم الملف بالكامل مرة واحدة",
          "لا يوجد أي فرق بينهما",
          "المفسّر لا يكتشف أي أخطاء برمجية"
        ],
        correctIndex: 0,
        explanation: "المفسّر (Interpreter) مثل CPython ينفذ الكود سطراً بسطر ويتوقف فور ظهور أول خطأ، بينما الـ Compiler يترجم الكود كاملاً مرة واحدة."
      },
      {
        id: "s1_q23",
        question: "أي مستوى من لغات البرمجة يتكون من الأصفار والآحاد فقط (0 و 1) ويفهمه المعالج (CPU) مباشرة؟",
        options: [
          "High-Level Language (مثل Python)",
          "Assembly Language",
          "Machine Language (لغة الآلة)",
          "Pseudocode"
        ],
        correctIndex: 2,
        explanation: "لغة الآلة (Machine Language) هي لغة ثنائية من الأصفار والآحاد (Binary) وهي الوحيدة التي يفهمها المعالج مباشرة."
      },
      {
        id: "s1_q24",
        question: "إذا عمل البرنامج دون توقف أو رسائل خطأ ولكنه أعطى ناتجاً حسابياً خاطئاً (مثل avg = a + b / 2 بدلاً من (a + b) / 2)، فما نوع هذا الخطأ؟",
        options: [
          "Syntax Error (خطأ نحوي)",
          "Logical Error (خطأ منطقي)",
          "Runtime Error (خطأ وقت التشغيل)",
          "Indentation Error"
        ],
        correctIndex: 1,
        explanation: "الخطأ المنطقي (Logical Error) لا يوقف البرنامج ولا يُظهر رسالة خطأ، لكنه يُنتج مخرجات غير صحيحة بسبب خطأ في المعادلة أو المنطق."
      },
      {
        id: "s1_q25",
        question: "ما نوع خطأ وقت التشغيل (Runtime Error / Exception) الذي يحدث عند تنفيذ الكود التالي؟",
        code: `print("Age: " + 20)`,
        options: ["ZeroDivisionError", "NameError", "TypeError", "ValueError"],
        correctIndex: 2,
        explanation: "يحدث TypeError عند محاولة إجراء عملية مثل الجمع (+) بين نوعين غير متوافقين (نص str مع رقم int)."
      }
    ],
    codingTasks: [
      {
        id: "s1_t1",
        title: "Task 1: Print Welcome Message",
        difficulty: "Easy",
        description: "Write a Python program that prints the exact message below:\nHello, Python!",
        sampleInput: "None",
        sampleOutput: "Hello, Python!",
        hint: "Use print(\"Hello, Python!\").",
        starterCode: `# Print Hello, Python!\n`,
        tests: [
          {
            name: "Test 1: Exact stdout match",
            stdin: "",
            checkType: "stdout_exact",
            expected: "Hello, Python!"
          }
        ]
      },
      {
        id: "s1_t2",
        title: "Task 2: Variables & Sum",
        difficulty: "Easy",
        description: "Create two variables: a = 15 and b = 25, add a comment (#), and print their sum (a + b).",
        sampleInput: "None",
        sampleOutput: "40",
        hint: "Define a = 15 and b = 25, then call print(a + b).",
        starterCode: `# Define variables a and b, then print their sum\na = 15\nb = 25\n`,
        tests: [
          {
            name: "Test 1: Output equals 40",
            stdin: "",
            checkType: "stdout_exact",
            expected: "40"
          },
          {
            name: "Test 2: Variables a and b are defined",
            stdin: "",
            checkType: "python_assert",
            assertCode: "assert a == 15 and b == 25, 'Make sure a = 15 and b = 25'"
          }
        ]
      },
      {
        id: "s1_t3",
        title: "Task 3: input() & f-string",
        difficulty: "Easy",
        description: "Read a user's name using input() (without a prompt string inside input), then print a greeting using an f-string in this exact format:\nHello, <name>!",
        sampleInput: "Ali",
        sampleOutput: "Hello, Ali!",
        hint: "Use:\nname = input()\nprint(f\"Hello, {name}!\")",
        starterCode: `# Read name from input() and print Hello, <name>!\n`,
        tests: [
          { name: "Test 1: Input = Ali", stdin: "Ali", checkType: "stdout_exact", expected: "Hello, Ali!" },
          { name: "Test 2: Input = Omar", stdin: "Omar", checkType: "stdout_exact", expected: "Hello, Omar!" }
        ]
      },
      {
        id: "s1_t4",
        title: "Task 4: Type Casting int(input())",
        difficulty: "Medium",
        description: "Read two integers from standard input (one per line using int(input())), then print their sum in this exact format:\nSum = <total>",
        sampleInput: "10\n25",
        sampleOutput: "Sum = 35",
        hint: "Use:\nnum1 = int(input())\nnum2 = int(input())\nprint(f\"Sum = {num1 + num2}\")",
        starterCode: `# Read two integers and print Sum = <total>\n`,
        tests: [
          { name: "Test 1: 10 and 25", stdin: "10\n25", checkType: "stdout_exact", expected: "Sum = 35" },
          { name: "Test 2: 7 and 8", stdin: "7\n8", checkType: "stdout_exact", expected: "Sum = 15" },
          { name: "Test 3: -4 and 10", stdin: "-4\n10", checkType: "stdout_exact", expected: "Sum = 6" }
        ]
      }
    ]
  },

  // =========================================================================
  // SESSION 2 (مفعّلة — f-string, Operators, datetime | تراكمية مع السيشن 1)
  // =========================================================================
  {
    id: 2,
    visible: true,
    title: "السيشن الثانية: f-string • Operators • datetime",
    subtitle: "",
    icon: "🧮",
    duration: "75 دقيقة",
    level: "مبتدئ - متوسط",
    lessons: [
      {
        title: "1. النصوص المنسقة (f-strings) وتنسيق الأرقام",
        content: `
          <ul>
            <li>نضع حرف <code>f</code> قبل التنصيص لدمج المتغيرات والعمليات الحسابية داخل <code>{ }</code>.</li>
            <li>لتقريب الأرقام العشرية لرقمين عشريين نستخدم <code>{value:.2f}</code>.</li>
            <li>يمكن كتابة نص منسق متعدد الأسطر باستخدام <code>f""" ... """</code>.</li>
          </ul>
        `,
        exampleCode: `A, B = 10, 5
print(f"Sum of {A} and {B} is {A + B}.")

value = 1234.56789
print(f"Formatted value: {value:.2f}")  # 1234.57

name = "Ahmed"
age, mark = 20, 85
info = f"""Name = {name}
Age  = {age}
Mark = {mark}"""
print(info)`
      },
      {
        title: "2. المعاملات الحسابية (Arithmetic Operators) وأولويات التنفيذ",
        content: `
          <ul>
            <li><code>+</code> جمع • <code>-</code> طرح • <code>*</code> ضرب • <code>/</code> قسمة عشريّة • <code>//</code> قسمة صحيحة (للأسفل) • <code>%</code> باقي القسمة • <code>**</code> الأس.</li>
            <li>الأولوية: الأقواس <code>()</code> والدوال مثل <code>abs()</code> ← الأس <code>**</code> ← <code>* / // %</code> ← <code>+ -</code>.</li>
            <li>انتبه: القسمة الصحيحة للسالب تقرّب للأسفل (<code>-17 // 5 == -4</code>)، ومع الـ float تعطي float (<code>11. // 5. == 2.0</code>).</li>
          </ul>
        `,
        exampleCode: `print(5 * (3 + abs(-12) / 3))  # 35.0
print("10 // 6 =", 10 // 6)    # 1
print("10 % 6  =", 10 % 6)     # 4
print("-17 // 5 =", -17 // 5)  # -4
print("145 min ->", 145 // 60, "hours &", 145 % 60, "min")
print(f"2**3 = {2**3}, sqrt(5) = {5**0.5:.2f}")`
      },
      {
        title: "3. معاملات الإسناد (Assignment Operators) والتعيين المتعدد",
        content: `
          <ul>
            <li><code>=</code> تخزين • <code>+=</code> • <code>-=</code> • <code>*=</code> • <code>/=</code> • <code>%=</code> • <code>**=</code> • <code>//=</code> (تُنفّذ العملية وتخزّن الناتج في نفس المتغير).</li>
            <li>التعيين المتعدد: <code>a = b = c = 1</code> أو <code>a, b, c = 5, 10, 15</code>.</li>
            <li>تبديل قيمتين في سطر واحد (Swapping): <code>(a, b) = (b, a)</code>.</li>
          </ul>
        `,
        exampleCode: `x = 10
x += 4   # 14
x -= 3   # 11
x *= 2   # 22
x /= 2   # 11.0
x %= 3   # 2.0
x **= 2  # 4.0
x //= 3  # 1.0
print("Final x =", x)

a, b = 5, 9
a, b = b, a
print(f"Swapped: a={a}, b={b}")`
      },
      {
        title: "4. معاملات المقارنة (Comparison) والهوية (is) والعضوية (in)",
        content: `
          <ul>
            <li>معاملات المقارنة ترجع دائماً قيمة منطقية (<code>True</code> أو <code>False</code>): <code>&gt;</code> • <code>&lt;</code> • <code>&gt;=</code> • <code>&lt;=</code> • <code>==</code> • <code>!=</code>.</li>
            <li>معاملات الهوية: <code>is</code> و <code>is not</code> (مثل <code>type(2) is int</code>).</li>
            <li>معاملات العضوية: <code>in</code> و <code>not in</code> (مثل <code>'H' in "Heba"</code>).</li>
          </ul>
        `,
        exampleCode: `x, y = 8, 3
print("x == y:", x == y)   # False
print("x != y:", x != y)   # True
print("x > y :", x > y)    # True
print("x <= y:", x <= y)   # False

print(type(2) is int)       # True
print(type(3.0) is not int) # True
print('H' in "Heba")        # True`
      },
      {
        title: "5. المعاملات المنطقية (Logical Operators)",
        content: `
          <ul>
            <li><code>and</code>: ترجع <code>True</code> فقط إذا كان الشرطان صحيحين.</li>
            <li><code>or</code>: ترجع <code>True</code> إذا تحقق شرط واحد على الأقل.</li>
            <li><code>not</code>: تعكس القيمة المنطقية.</li>
            <li>ترتيب الأولوية: <code>not</code> ← <code>and</code> ← <code>or</code>.</li>
          </ul>
        `,
        exampleCode: `x, y = 8, 3
print((x > 5) and (y < 10))   # True
print((x < 5) or (y < 10))    # True
print(not (x == y))           # True`
      },
      {
        title: "6. الموديولز وموديول التاريخ والوقت (Module datetime)",
        content: `
          <ul>
            <li>الموديول (Module) هو ملف بايثون <code>.py</code> يحتوي على دوال جاهزة تُستدعى بـ <code>import</code> أو <code>from ... import ...</code>.</li>
            <li>نستدعي <code>from datetime import *</code> ونحصل على تاريخ اليوم بـ <code>datetime.today()</code> والسنة الحالية عبر <code>.year</code> (أو <code>from datetime import date</code> ثم <code>date.today()</code>).</li>
          </ul>
        `,
        exampleCode: `from datetime import *

dob = int(input("Enter your birth year: "))
today = datetime.today()
year = today.year
age = year - dob
print(f"Current Year: {year} | Your age = {age}")`
      }
    ],
    mcqs: [
      {
        id: "s2_q1",
        question: "ما هو ناتج تشغيل الكود التالي باستخدام تنسيق الأرقام في f-string؟",
        code: `value = 1234.56789\nprint(f"Value: {value:.2f}")`,
        options: ["Value: 1234.56", "Value: 1234.57", "Value: 1234.5", "Value: 1235"],
        correctIndex: 1,
        explanation: "التنسيق :.2f يقرّب الرقم العشري إلى أقرب رقمين بعد العلامة العشرية، فيتحول 1234.56789 إلى 1234.57."
      },
      {
        id: "s2_q2",
        question: "ما هو ناتج الكود التالي (انتبه لوجود أو غياب حرف f)؟",
        code: `age = 25\nprint("Your age = {age}")`,
        options: ["Your age = 25", "Your age = {age}", "خطأ SyntaxError", "25"],
        correctIndex: 1,
        explanation: "عند نسيان حرف f قبل علامات التنصيص، تتعامل بايثون مع {age} كنص عادي وتطبعها حرفياً كما هي."
      },
      {
        id: "s2_q3",
        question: "ما هو ناتج التعبير الحسابي التالي مع مراعاة أولويات التنفيذ؟",
        code: `print(5 * (3 + abs(-12) / 3))`,
        options: ["25.0", "35.0", "15.0", "-5.0"],
        correctIndex: 1,
        explanation: "نحسب abs(-12) = 12 أولاً، ثم 12 / 3 = 4.0، ثم 3 + 4.0 = 7.0، وأخيراً 5 * 7.0 = 35.0."
      },
      {
        id: "s2_q4",
        question: "ما هو ناتج تشغيل الكود التالي؟",
        code: `print(10 // 6, 10 % 6)`,
        options: ["1.66 4", "1 4", "2 4", "4 1"],
        correctIndex: 1,
        explanation: "القسمة الصحيحة 10 // 6 تعطي 1، وباقي القسمة 10 % 6 يعطي 4."
      },
      {
        id: "s2_q5",
        question: "ما هو ناتج القسمة الصحيحة للعدد السالب التالي في بايثون؟",
        code: `print(-17 // 5)`,
        options: ["-3", "-4", "-3.4", "3"],
        correctIndex: 1,
        explanation: "المعامل // يقرّب الناتج دائماً للأسفل (Floor) نحو سالب ما لا نهاية: -17 / 5 = -3.4 والرقم الأصغر الأقرب هو -4."
      },
      {
        id: "s2_q6",
        question: "ما هو ناتج الكود التالي في بايثون؟",
        code: `print(11. // 5.)`,
        options: ["2", "2.2", "2.0", "1.0"],
        correctIndex: 2,
        explanation: "عندما يكون أحد طرفي // من النوع float، يكون الناتج float أيضاً، لذلك 11. // 5. يعطي 2.0."
      },
      {
        id: "s2_q7",
        question: "ما هي القيمة النهائية للمتغير x بعد تنفيذ معاملات الإسناد التالية؟",
        code: `x = 10\nx += 4\nx -= 3\nx *= 2\nprint(x)`,
        options: ["11", "22", "28", "14"],
        correctIndex: 1,
        explanation: "تتغير قيمة x كالتالي: 10 ← +4 تصبح 14 ← -3 تصبح 11 ← *2 تصبح 22."
      },
      {
        id: "s2_q8",
        question: "ما هو ناتج تنفيذ معاملات الإسناد التالية؟",
        code: `x = 22\nx /= 2\nx %= 3\nprint(x)`,
        options: ["2", "2.0", "11.0", "3.0"],
        correctIndex: 1,
        explanation: "القسمة /= تحول 22 إلى 11.0 (float)، ثم باقي قسمة 11.0 على 3 يساوي 2.0."
      },
      {
        id: "s2_q9",
        question: "ما هو ناتج معاملات المقارنة التالية؟",
        code: `x = 8\ny = 3\nprint(x != y, x <= y)`,
        options: ["False True", "True False", "True True", "False False"],
        correctIndex: 1,
        explanation: "8 لا يساوي 3 (True)، بينما 8 ليس أصغر من أو يساوي 3 (False)."
      },
      {
        id: "s2_q10",
        question: "ما هو ناتج التعبير المنطقي التالي؟",
        code: `x = 8\ny = 3\nprint((x < 5) or (y < 10))`,
        options: ["True", "False", "8", "3"],
        correctIndex: 0,
        explanation: "(x < 5) هي False و (y < 10) هي True، ومعامل or يرجع True طالما تحقق شرط واحد على الأقل."
      },
      {
        id: "s2_q11",
        question: "ما هو الترتيب الصحيح لأولوية تنفيذ المعاملات المنطقية (Logical Operators) من الأعلى إلى الأقل؟",
        options: [
          "and ثم or ثم not",
          "or ثم and ثم not",
          "not ثم and ثم or",
          "لها نفس الأولوية تماماً"
        ],
        correctIndex: 2,
        explanation: "حسب جدول أولويات المعاملات في بايثون: not الأعلى أولوية، يليها and، وأخيراً or."
      },
      {
        id: "s2_q12",
        question: "ما هو ناتج استخدام معاملات الهوية (is not) والعضوية (in) في الكود التالي؟",
        code: `print(type(3.0) is not int, 'H' in "Heba")`,
        options: ["False True", "True False", "True True", "False False"],
        correctIndex: 2,
        explanation: "نوع 3.0 هو float وليس int (True)، والحرف 'H' موجود داخل النص \"Heba\" (True)."
      },
      {
        id: "s2_q13",
        question: "بعد كتابة from datetime import *، كيف نحصل على السنة الحالية في بايثون؟",
        options: [
          "datetime.year()",
          "today = datetime.today() ثم today.year",
          "date.now().getYear()",
          "time.today().year"
        ],
        correctIndex: 1,
        explanation: "نستدعي الدالة datetime.today() للحصول على التاريخ والوقت الحالي ثم نقرأ الخاصية .year."
      },
      {
        id: "s2_q14",
        question: "ما هو الموديول (Module) في بايثون، وكيف نستورد منه دالة محددة فقط مثل date من datetime؟",
        options: [
          "أي ملف بامتداد .py — ونستورد بـ from datetime import date",
          "أي ملف بامتداد .txt — ونستورد بـ include datetime.date",
          "متغير نصي — ونستورد بـ using datetime",
          "نوع بيانات رقمي — ونستورد بـ get date"
        ],
        correctIndex: 0,
        explanation: "أي ملف بايثون بامتداد .py هو Module، ولاستيراد جزء محدد منه نستخدم الصيغة from module import part."
      },
      {
        id: "s2_q15",
        question: "تراكمي: ماذا يحدث عند تنفيذ الكود التالي؟",
        code: `x = "hi"\ndel(x)\nprint(x)`,
        options: [
          "يطبع hi",
          "يطبع None",
          "يحدث NameError لأن المتغير x تم حذفه",
          "يطبع 0"
        ],
        correctIndex: 2,
        explanation: "الأمر del(x) يحذف المتغير x من الذاكرة، ومحاولة طباعته بعدها تسبب خطأ وقت تشغيل NameError."
      }
    ],
    codingTasks: [
      {
        id: "s2_t1",
        title: "Task 1: Age Calculator (datetime + f-string)",
        difficulty: "Easy",
        description: "Write a Python program (with a # comment) that:\n1. Imports datetime (from datetime import *).\n2. Reads the user's name and birth year (int) using input().\n3. Calculates age = datetime.today().year - birth_year.\n4. Prints the result using an f-string.",
        sampleInput: "Ali\n2005",
        sampleOutput: "Hello Ali, your age is 21",
        hint: "Use:\nfrom datetime import *\nyear = datetime.today().year\nage = year - birth_year\nprint(f\"Hello {name}, your age is {age}\")",
        starterCode: `# Age Calculator\n`,
        tests: []
      },
      {
        id: "s2_t2",
        title: "Task 2: Minutes to Hours (Arithmetic // and %)",
        difficulty: "Easy",
        description: "Write a Python program that:\n1. Reads total minutes as an integer using int(input()).\n2. Calculates hours = total // 60 and minutes = total % 60.\n3. Prints the result using an f-string.",
        sampleInput: "145",
        sampleOutput: "2 hours and 25 minutes",
        hint: "Use // for full hours and % for the remaining minutes.",
        starterCode: `# Minutes to Hours\n`,
        tests: []
      },
      {
        id: "s2_t3",
        title: "Task 3: Score Update (Assignment Operators)",
        difficulty: "Easy",
        description: "Write a Python program (with a # comment) that:\n1. Reads a starting score as an integer using int(input()).\n2. Updates score step-by-step using Assignment Operators:\n   - Add 10 (score += 10)\n   - Multiply by 2 (score *= 2)\n   - Subtract 5 (score -= 5)\n3. Prints the final score using an f-string.",
        sampleInput: "10",
        sampleOutput: "Final Score = 35",
        hint: "Apply score += 10, then score *= 2, then score -= 5, and print(f\"Final Score = {score}\").",
        starterCode: `# Score Update\n`,
        tests: []
      },
      {
        id: "s2_t4",
        title: "Task 4: Circle Area (Arithmetic ** + f-string :.2f)",
        difficulty: "Easy",
        description: "Write a Python program that:\n1. Imports math (or sets pi = 3.14159).\n2. Reads the radius r as a float using float(input()).\n3. Calculates area = math.pi * (r ** 2).\n4. Prints area rounded to 2 decimal places using an f-string (:.2f).",
        sampleInput: "5",
        sampleOutput: "Area = 78.54",
        hint: "Use float(input()) for r, math.pi * (r ** 2) for area, and print(f\"Area = {area:.2f}\").",
        starterCode: `# Circle Area\n`,
        tests: []
      },
      {
        id: "s2_t5",
        title: "Task 5: Pass Check (Comparison + Logical Operators)",
        difficulty: "Easy",
        description: "Write a Python program that:\n1. Reads a student's score (int) and attendance (int) using int(input()).\n2. Checks if the student passed using Comparison & Logical operators:\n   passed = (score >= 50) and (attendance >= 75)\n3. Prints the result using an f-string.",
        sampleInput: "70\n80",
        sampleOutput: "Passed: True",
        hint: "Store passed = (score >= 50) and (attendance >= 75), then print(f\"Passed: {passed}\").",
        starterCode: `# Pass Check\n`,
        tests: []
      }
    ]
  },

  // =========================================================================
  // SESSION 3 (مخفية حالياً)
  // =========================================================================
  {
    id: 3,
    visible: false,
    title: "الجمل الشرطية واتخاذ القرار",
    subtitle: "if / elif / else، عوامل المقارنة، والعمليات المنطقية",
    icon: "🔀",
    duration: "55 دقيقة",
    level: "مبتدئ",
    lessons: [
      {
        title: "1. جمل if / elif / else والمسافات البادئة (Indentation)",
        content: `
          <p>تسمح الجمل الشرطية للبرنامج باتخاذ قرارات مختلفة بناءً على شرط معين.</p>
          <p><strong>مهم جداً في بايثون:</strong> الكود داخل <code>if</code> يجب أن يكون مزاحاً لليمين بـ 4 مسافات (Indentation)، ونضع نقطتين <code>:</code> في نهاية سطر الشرط.</p>
        `,
        exampleCode: `score = 85
if score >= 90:
    print("امتياز")
elif score >= 75:
    print("جيد جداً")
elif score >= 50:
    print("ناجح")
else:
    print("راسب")`
      }
    ],
    mcqs: [
      {
        id: "s3_q1",
        question: "أي رمز نستخدمه لاختبار التساوي بين قيمتين في الشرط؟",
        options: ["=", "==", "===", "!="],
        correctIndex: 1,
        explanation: "علامة = لتخزين قيمة في متغير، أما == فتُستخدم للمقارنة."
      },
      {
        id: "s3_q2",
        question: "أي تعبير يتحقق من أن الرقم n زوجي (Even)؟",
        options: ["n / 2 == 0", "n % 2 == 0", "n % 2 == 1", "n // 2 == 0"],
        correctIndex: 1,
        explanation: "الرقم الزوجي يقبل القسمة على 2 بدون باقي، أي أن n % 2 == 0."
      }
    ],
    codingTasks: [
      {
        id: "s3_t1",
        title: "Task 1: Even or Odd",
        difficulty: "Easy",
        description: "Read an integer n. Print Even if it is even, otherwise print Odd.",
        sampleInput: "8",
        sampleOutput: "Even",
        hint: "Use n = int(input()) and check if n % 2 == 0.",
        starterCode: `# Read an integer and print Even or Odd\n`,
        tests: [
          { name: "Test 1: Even (8)", stdin: "8", checkType: "stdout_exact", expected: "Even" },
          { name: "Test 2: Odd (7)", stdin: "7", checkType: "stdout_exact", expected: "Odd" }
        ]
      }
    ]
  },

  // =========================================================================
  // SESSION 4 (مخفية حالياً)
  // =========================================================================
  {
    id: 4,
    visible: false,
    title: "الحلقات التكرارية (Loops)",
    subtitle: "حلقة for، دالة range()، حلقة while، و break / continue",
    icon: "🔁",
    duration: "60 دقيقة",
    level: "متوسط",
    lessons: [
      {
        title: "1. حلقة for مع range()",
        content: `<p>دالة <code>range(start, stop, step)</code> تولّد تسلسلاً من الأرقام تبدأ من <code>start</code> وتقف قبل <code>stop</code>.</p>`,
        exampleCode: `for i in range(1, 6):
    print("الرقم:", i)`
      }
    ],
    mcqs: [
      {
        id: "s4_q1",
        question: "كم مرة ستتكرر الحلقة: for i in range(5): ؟",
        options: ["4 مرات", "5 مرات", "6 مرات", "ما لا نهاية"],
        correctIndex: 1,
        explanation: "range(5) تولّد الأرقام 0, 1, 2, 3, 4 أي 5 مرات."
      }
    ],
    codingTasks: [
      {
        id: "s4_t1",
        title: "Task 1: Sum from 1 to N",
        difficulty: "Easy",
        description: "Read a positive integer N and print the sum of numbers from 1 to N (inclusive).",
        sampleInput: "5",
        sampleOutput: "15",
        hint: "Use a for loop: for i in range(1, n + 1): total += i",
        starterCode: `# Read N and print sum from 1 to N\n`,
        tests: [
          { name: "Test 1: N = 5", stdin: "5", checkType: "stdout_exact", expected: "15" },
          { name: "Test 2: N = 10", stdin: "10", checkType: "stdout_exact", expected: "55" }
        ]
      }
    ]
  },

  // =========================================================================
  // SESSION 5 (مخفية حالياً)
  // =========================================================================
  {
    id: 5,
    visible: false,
    title: "القوائم والصفوف والقواميس (Lists, Tuples & Dicts)",
    subtitle: "تخزين مجموعات البيانات، الفهرسة، والدوال الجاهزة",
    icon: "📦",
    duration: "60 دقيقة",
    level: "متوسط",
    lessons: [
      {
        title: "1. القوائم (Lists) والقواميس (Dictionaries)",
        content: `<p>القائمة <code>list</code> مرتبة وقابلة للتعديل، أما <code>tuple</code> فغير قابلة للتعديل، والقاموس <code>dict</code> يخزن أزواج <code>key: value</code>.</p>`,
        exampleCode: `fruits = ["apple", "banana", "mango"]
fruits.append("orange")
print(fruits)`
      }
    ],
    mcqs: [
      {
        id: "s5_q1",
        question: "ما هو ناتج nums[-1] إذا كانت nums = [10, 20, 30, 40]؟",
        options: ["10", "40", "-1", "خطأ"],
        correctIndex: 1,
        explanation: "الفهرس السالب -1 يشير دائماً إلى آخر عنصر في القائمة، وهو 40."
      }
    ],
    codingTasks: [
      {
        id: "s5_t1",
        title: "Task 1: Sum of Even Numbers",
        difficulty: "Medium",
        description: "Read space-separated integers on one line and print the sum of only the even numbers.",
        sampleInput: "1 2 3 4 5 6",
        sampleOutput: "12",
        hint: "Parse with nums = [int(x) for x in input().split()]",
        starterCode: `# Read integers and print sum of even ones\n`,
        tests: [
          { name: "Test 1: 1 2 3 4 5 6", stdin: "1 2 3 4 5 6", checkType: "stdout_exact", expected: "12" }
        ]
      }
    ]
  },

  // =========================================================================
  // SESSION 6 (مخفية حالياً)
  // =========================================================================
  {
    id: 6,
    visible: false,
    title: "الدوال وتنظيم الكود (Functions)",
    subtitle: "تعريف الدوال بـ def، المعاملات، وإرجاع القيم بـ return",
    icon: "⚙️",
    duration: "65 دقيقة",
    level: "متوسط",
    lessons: [
      {
        title: "1. إنشاء الدوال واستخدام return",
        content: `<p>نستخدم الكلمة المفتاحية <code>def</code> لتعريف الدالة، و <code>return</code> لإرجاع النتيجة.</p>`,
        exampleCode: `def calculate_area(width, height):
    return width * height

print(calculate_area(6, 4))`
      }
    ],
    mcqs: [
      {
        id: "s6_q1",
        question: "ما هي الكلمة المفتاحية لتعريف دالة جديدة في بايثون؟",
        options: ["function", "def", "func", "define"],
        correctIndex: 1,
        explanation: "نستخدم الكلمة المفتاحية def متبوعة باسم الدالة والأقواس ()."
      }
    ],
    codingTasks: [
      {
        id: "s6_t1",
        title: "Task 1: is_prime(n) Function",
        difficulty: "Medium",
        description: "Write a function is_prime(n) that returns True if integer n is prime, and False otherwise.",
        sampleInput: "is_prime(7) -> True",
        sampleOutput: "True / False",
        hint: "Return False if n < 2, then check divisors from 2 to int(n**0.5) + 1.",
        starterCode: `def is_prime(n):\n    pass\n`,
        tests: [
          {
            name: "Test 1: Prime and non-prime cases",
            stdin: "",
            checkType: "python_assert",
            assertCode: "assert is_prime(2) is True and is_prime(7) is True and is_prime(1) is False and is_prime(9) is False"
          }
        ]
      }
    ]
  }
];
