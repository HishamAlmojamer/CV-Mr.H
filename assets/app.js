(function(){
  const root = document.documentElement;
  const html = document.querySelector('html');
  const toggleLangBtn = document.getElementById('toggle-lang');
  const toggleThemeBtn = document.getElementById('toggle-theme');
  const printBtn = document.getElementById('print-btn');
  const savePdfBtn = document.getElementById('save-pdf');

  const i18n = {
    ar: {
      title: 'السيرة الذاتية - هشام عبداللطيف المجمر',
      print: 'طباعة',
      save_pdf: 'حفظ PDF',
      name: 'هشام عبداللطيف المجمر',
      title2: 'مهندس تقنية معلومات - مطور برمجيات',
      summary: 'مهندس تقنية معلومات أمتلك إمكانيات في تصميم وتطوير وصيانة أنظمة تكنولوجيا المعلومات. لدي خلفية في تحليل الأنظمة، إدارة الشبكات، وأمن المعلومات.',
      badge_it: 'مهندس IT', badge_dev: 'مطور برمجيات', badge_db: 'قواعد بيانات', badge_ai: 'ذكاء اصطناعي',
      contact: 'معلومات التواصل', address: 'Sanaa, Bait Boes',
      tech_skills: 'المهارات التقنية', skill_csharp: 'تطوير تطبيقات C#', skill_flutter: 'تطوير تطبيقات Flutter', skill_db: 'قواعد البيانات (SQL, Oracle, MySQL)', skill_web: 'تصميم مواقع الويب', skill_ai: 'الذكاء الاصطناعي والتعلم الآلي',
      soft_skills: 'المهارات الشخصية', soft_creative: 'الابتكار والإبداع', soft_decision: 'التحليل وإتخاذ القرارات', soft_team: 'العمل ضمن الفريق', soft_pm: 'التخطيط وإدارة المشاريع', soft_writing: 'كتابة المحتوى التسويقي',
      languages: 'اللغات', lang_ar: 'العربية (اللغة الأم)', lang_en: 'الإنجليزية',
      profile: 'الملف الشخصي', profile_text: 'مهندس تقنية معلومات ومطور برمجيات أعمل في تصميم وتطوير حلول تقنية مبتكرة... أسعى دائمًا لمواكبة أحدث التقنيات لتطبيقها في حل المشكلات المعقدة لتحقيق أقصى قيمة للمستخدمين والشركات.',
      experience: 'الخبرات المهنية',
      exp1_title: 'مهندس دعم فني - شركة SparkTouch للبرمجيات', exp1_a1: 'تقديم الدعم الفني للأنظمة البرمجية وحل المشكلات التقنية', exp1_a2: 'تحليل وتطوير أداء الأنظمة لتحسين كفاءتها وموثوقيتها', exp1_a3: 'تطوير وإعداد تقارير أداء مفصلة لأنظمة الشركة',
      exp2_title: 'متدرب في قسم IT - كاك بنك', exp2_a1: 'اكتساب خبرة عملية في إدارة البنية التحتية لتكنولوجيا المعلومات', exp2_a2: 'التدرب في أمن المعلومات وتطوير الانظمة والتطبيقات', exp2_a3: 'التدرب على إدارة الشبكات والخوادم', exp2_a4: 'التدرب في إدارة المخاطر والانتشال من الكوارث',
      exp3_title: 'كاتب محتوى تسويقي حر', exp3_a1: 'كتابة محتوى فعال', exp3_a2: 'التدرب على نظام YE المحاسبي', exp3_a3: 'متدرب على نظام يمن سوفت Onex Pro',
      projects: 'أبرز المشاريع الجامعية', proj1: 'نموذج ذكاء اصطناعي AI للمحادثة ومساعد ذكي', proj2: 'موقع إدارة ومشاركة المشاريع', proj2_desc: 'منصة ويب لإدارة المشاريع البرمجية والتعاون بين فرق التطوير مزودة بأدوات تتبع وتقارير.', proj3: 'نظام Web إدارة المخازن مدعوم بالذكاء الاصطناعي', proj3_desc: 'نظام لإدارة المخازن مع تنبؤات بالطلب بخوارزميات الذكاء الاصطناعي.',
      web_dev: 'تطوير الويب', mobile_dev: 'تطبيقات الجوال',
      education: 'التعليم', edu1: 'طالب سنة رابعة في تقنية المعلومات', edu_school: 'كلية الحاسوب - جامعة الرازي', edu_grade: 'معدل سنة ثالثة أمتياز',
      courses: 'الدورات', course1: 'كتابة المحتوى والتسويق الرقمي', course2: 'تطوير الذكاء الاصطناعي وتعلم الآلة', course3: 'إدارة قواعد البيانات Oracle و SQL Server'
    },
    en: {
      title: 'CV - Hisham Abdulatif Al-Mojamer',
      print: 'Print',
      save_pdf: 'Save PDF',
      name: 'Hisham Abdulatif Al-Mojamer',
      title2: 'IT Engineer - Software Developer',
      summary: 'IT engineer skilled in designing, developing, and maintaining IT systems, with background in systems analysis, networking, and information security.',
      badge_it: 'IT Engineer', badge_dev: 'Software Developer', badge_db: 'Databases', badge_ai: 'Artificial Intelligence',
      contact: 'Contact', address: 'Sanaa, Bait Boes',
      tech_skills: 'Technical Skills', skill_csharp: 'C# Application Development', skill_flutter: 'Flutter App Development', skill_db: 'Databases (SQL, Oracle, MySQL)', skill_web: 'Web Design', skill_ai: 'AI & Machine Learning',
      soft_skills: 'Soft Skills', soft_creative: 'Creativity & Innovation', soft_decision: 'Analysis & Decision Making', soft_team: 'Teamwork', soft_pm: 'Planning & Project Management', soft_writing: 'Marketing Content Writing',
      languages: 'Languages', lang_ar: 'Arabic (Native)', lang_en: 'English',
      profile: 'Profile', profile_text: 'IT engineer and software developer building innovative solutions... Always up-to-date with latest technologies to solve complex problems and deliver value.',
      experience: 'Experience',
      exp1_title: 'Technical Support Engineer - SparkTouch', exp1_a1: 'Provided technical support and solved software issues', exp1_a2: 'Analyzed and improved systems performance', exp1_a3: 'Developed detailed performance reports',
      exp2_title: 'IT Intern - KIB Bank', exp2_a1: 'Hands-on experience with IT infrastructure', exp2_a2: 'Practiced information security and systems development', exp2_a3: 'Trained on networks and servers management', exp2_a4: 'Learned risk management and disaster recovery',
      exp3_title: 'Freelance Marketing Content Writer', exp3_a1: 'Wrote effective content', exp3_a2: 'Trained on corporate systems', exp3_a3: 'Trained on YEMENSOFT Onex Pro',
      projects: 'Highlighted University Projects', proj1: 'AI Chatbot & Smart Assistant', proj2: 'Project Management & Sharing Website', proj2_desc: 'Web platform for managing dev projects and team collaboration with tracking and reporting tools.', proj3: 'AI-powered Inventory Web System', proj3_desc: 'Inventory system with demand forecasting using AI algorithms.',
      web_dev: 'Web Development', mobile_dev: 'Mobile Apps',
      education: 'Education', edu1: 'Senior (4th Year) in IT', edu_school: 'Computer College - Al-Razi University', edu_grade: '3rd Year GPA: Excellent',
      courses: 'Courses', course1: 'Content Writing & Digital Marketing', course2: 'AI & Machine Learning Development', course3: 'DB Administration (Oracle, SQL Server)'
    }
  };

  function setTheme(theme){
    if(theme==='dark'){
      root.style.setProperty('--page-bg','#0f172a');
      root.style.setProperty('--container-bg','#111827');
      root.style.setProperty('--secondary-color','#1f2937');
      root.style.setProperty('--text-color','#e5e7eb');
      root.style.setProperty('--light-text','#cbd5e1');
      root.style.setProperty('--border-color','#334155');
      toggleThemeBtn.textContent='☀️';
    } else {
      root.style.setProperty('--page-bg','#f5f5f5');
      root.style.setProperty('--container-bg','#ffffff');
      root.style.setProperty('--secondary-color','#f8f9fa');
      root.style.setProperty('--text-color','#333');
      root.style.setProperty('--light-text','#666');
      root.style.setProperty('--border-color','#ddd');
      toggleThemeBtn.textContent='🌙';
    }
    localStorage.setItem('theme', theme);
  }

  function setLanguage(lang){
    const dict = i18n[lang];
    document.title = dict.title;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(dict[key]) el.textContent = dict[key];
    });
    html.lang = lang;
    html.dir = (lang==='ar') ? 'rtl' : 'ltr';
    toggleLangBtn.textContent = (lang==='ar') ? 'EN' : 'AR';
    localStorage.setItem('lang', lang);
  }

  // Events
  toggleThemeBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('theme')||'light';
    setTheme(current==='light'?'dark':'light');
  });

  toggleLangBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang')||'ar';
    setLanguage(current==='ar'?'en':'ar');
  });

  printBtn.addEventListener('click',()=>window.print());
  savePdfBtn.addEventListener('click',()=>{
    // Use print to save as PDF
    window.print();
  });

  // Init
  setTheme(localStorage.getItem('theme')||'light');
  setLanguage(localStorage.getItem('lang')||'ar');
})();