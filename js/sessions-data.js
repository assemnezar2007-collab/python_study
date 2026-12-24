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
  // SESSION 2 (مخفية حالياً — غيّر visible إلى true لإظهارها لاحقاً)
  // =========================================================================
  {
    id: 2,
    visible: false,
    title: "العمليات الحسابية والنصوص",
    subtitle: "العمليات الحسابية، القسمة الصحيحة، باقي القسمة، والتعامل مع النصوص",
    icon: "🧮",
    duration: "50 دقيقة",
    level: "مبتدئ",
    lessons: [
      {
        title: "1. العمليات الحسابية في بايثون",
        content: `
          <p>تدعم بايثون العمليات: الجمع <code>+</code>، الطرح <code>-</code>، الضرب <code>*</code>، القسمة <code>/</code>، القسمة الصحيحة <code>//</code>، باقي القسمة <code>%</code>، والأس <code>**</code>.</p>
        `,
        exampleCode: `price = 50
qty = 3
total = price * qty
print(f"الإجمالي = {total}")
print("باقي قسمة 17 على 5 =", 17 % 5)
print("2 أس 4 =", 2 ** 4)`
      }
    ],
    mcqs: [
      {
        id: "s2_q1",
        question: "ما هو ناتج العملية الحسابية 10 // 3 في بايثون؟",
        options: ["3.333", "3", "1", "30"],
        correctIndex: 1,
        explanation: "الرمز // يقوم بالقسمة الصحيحة (Floor Division) فيحذف الكسر ويعطي 3."
      },
      {
        id: "s2_q2",
        question: "ما ناتج 14 % 4 في بايثون؟",
        options: ["3", "2", "3.5", "0"],
        correctIndex: 1,
        explanation: "العامل % يعطي باقي القسمة: 14 ÷ 4 = 3 والباقي 2."
      },
      {
        id: "s2_q3",
        question: "ما هو ناتج الكود التالي؟",
        code: `a = "4"\nb = "5"\nprint(a + b)`,
        options: ["9", "45", "4 5", "خطأ برمجي"],
        correctIndex: 1,
        explanation: "لأن a و b نصوص (str)، فإن + تقوم بدمج النصين معاً ليصبح الناتج 45."
      },
      {
        id: "s2_q4",
        question: "ما ناتج 2 ** 3 في بايثون؟",
        options: ["6", "8", "9", "5"],
        correctIndex: 1,
        explanation: "العامل ** يمثل الأس (Power)، و 2 أس 3 يساوي 8."
      }
    ],
    codingTasks: [
      {
        id: "s2_t1",
        title: "Task 1: Rectangle Area",
        difficulty: "Easy",
        description: "Read two integers (length and width, one per line) and print the rectangle area (length * width).",
        sampleInput: "5\n4",
        sampleOutput: "20",
        hint: "Read with int(input()) and print length * width.",
        starterCode: `# Read length and width, then print area\n`,
        tests: [
          { name: "Test 1: 5 x 4", stdin: "5\n4", checkType: "stdout_exact", expected: "20" },
          { name: "Test 2: 12 x 3", stdin: "12\n3", checkType: "stdout_exact", expected: "36" }
        ]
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
