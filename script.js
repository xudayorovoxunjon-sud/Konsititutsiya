const elementaryQuestions = [
  {
    topic: "Konstitutsiya bayrami",
    q: "O‘zbekiston Respublikasi Konstitutsiyasi har yili qaysi sanada nishonlanadi?",
    options: ["1-sentyabr", "8-dekabr", "21-oktyabr", "9-may"],
    answer: 1
  },
  {
    topic: "Davlat bayrog‘i",
    q: "Davlat bayrog‘imizdagi moviy rang nimani anglatadi?",
    options: ["Yashil tabiatni", "Musaffo osmon va tiniq suvni", "Tog‘ cho‘qqilarini", "Paxta dalalarini"],
    answer: 1
  },
  {
    topic: "Davlat gerbi",
    q: "Davlat gerbimiz markazida qaysi qush tasvirlangan?",
    options: ["Burgut", "Qaldirg‘och", "Xumo qushi", "Lochin"],
    answer: 2
  },
  {
    topic: "Ta’lim olish huquqi",
    q: "O‘quvchining maktabda bilim olishi va darslarga qatnashishi qanday huquqqa kiradi?",
    options: ["Ta’lim olish huquqi", "Soliq to‘lash burchi", "Saylov huquqi", "Harbiy burch"],
    answer: 0
  },
  {
    topic: "O‘quvchi burchi",
    q: "Maktab mulki va darsliklarni asrash o‘quvchi uchun nima hisoblanadi?",
    options: ["Tasodifiy ish", "Burch va mas’uliyat", "Faqat navbatchilik", "Majburiy emas"],
    answer: 1
  },
  {
    topic: "Tabiatni asrash",
    q: "Daraxtlarni sindirmaslik va chiqindini belgilangan joyga tashlash nimani bildiradi?",
    options: ["Atrof-muhitga ehtiyotkor munosabatni", "Qoidabuzarlikni", "Faqat sayrni", "Sport mashqini"],
    answer: 0
  },
  {
    topic: "Oila va g‘amxo‘rlik",
    q: "Ota-onalar farzandlari oldida qanday vazifaga ega?",
    options: [
      "Farzandlarini voyaga yetguniga qadar boqish va tarbiyalashga majbur",
      "Faqat bayramlarda sovg‘a beradi",
      "Faqat maktabga kuzatadi",
      "Hech qanday majburiyati yo‘q"
    ],
    answer: 0
  },
  {
    topic: "Davlat madhiyasi",
    q: "Davlat madhiyasi yangraganda o‘quvchi qanday munosabatda bo‘lishi kerak?",
    options: ["O‘rnidan turib, hurmat bilan tinglashi", "Yugurib yurishi", "Gaplashib o‘tirishi", "Telefon ko‘rishi"],
    answer: 0
  }
];

const middleAndHighBank = [
  {
    minGrade: 5,
    topic: "Qonunlar iyerarxiyasi",
    q: "Qaysi hujjat O‘zbekiston Respublikasi hududida oliy yuridik kuchga ega va to‘g‘ridan-to‘g‘ri amal qiladi?",
    options: [
      "O‘zbekiston Respublikasi Konstitutsiyasi",
      "Vazirlar Mahkamasi qarori",
      "Viloyat hokimi farmoyishi",
      "Vazirlik yo‘riqnomasi"
    ],
    answer: 0
  },
  {
    minGrade: 5,
    topic: "Oila instituti va burch",
    q: "Konstitutsiyaga ko‘ra, voyaga yetgan mehnatga layoqatli farzandlar o‘z ota-onalari oldida qanday majburiyatga ega?",
    options: [
      "O‘z ota-onalari haqida g‘amxo‘rlik qilishga majbur",
      "Faqat moddiy yordam berish shart emas, faqat tashrif buyuradi",
      "Faqat pensiya yoshiga yetganda yordam beradi",
      "Qonun bilan bu majburiyat belgilanmagan"
    ],
    answer: 0
  },
  {
    minGrade: 5,
    topic: "Huquq va o‘zga shaxs manfaati",
    q: "Shaxs o‘z huquq va erkinliklarini amalga oshirishda qanday chegaraga rioya qilishi shart?",
    options: [
      "Boshqa shaxslarning huquqlari, erkinliklari va qonuniy manfaatlarini buzmasligi kerak",
      "Faqat davlat organlari ruxsat bergan qismidan foydalanadi",
      "Faqat moliyaviy imkoniyatiga qarab ish tutadi",
      "Boshqa shaxslar manfaatidan ustun qo‘yishi mumkin"
    ],
    answer: 0
  },
  {
    minGrade: 5,
    topic: "Majburiy mehnat taqiqi",
    q: "Majburiy mehnatga nisbatan konstitutsiyaviy qoida qanday ifodalanadi?",
    options: [
      "Majburiy mehnat taqiqlanadi (qonunda nazarda tutilgan istisno hollardan tashqari)",
      "Faqat jamoat ishlarida majburiy mehnatga jalb etish mumkin",
      "Faqat o‘quvchilar va talabalarga tatbiq etilmaydi",
      "Faqat favqulodda holatlarda taqiqlanadi"
    ],
    answer: 0
  },
  {
    minGrade: 6,
    topic: "Murojaat qilish kafolati",
    q: "Fuqarolarning davlat organlariga va mansabdor shaxslarga murojaat qilish huquqi bo‘yicha qaysi fikr to‘g‘ri?",
    options: [
      "Har kim yakka o‘zi yoki boshqalar bilan birgalikda murojaat qilish huquqiga ega",
      "Murojaat faqat yozma shaklda va faqat tuman hokimligiga yuboriladi",
      "Murojaat qilish huquqi faqat voyaga yetgan fuqarolarga tegishli",
      "Shikoyat qilish faqat sud orqali amalga oshiriladi"
    ],
    answer: 0
  },
  {
    minGrade: 6,
    topic: "Qonun oldida tenglik",
    q: "Qonun oldida tenglik prinsipi nimani anglatadi?",
    options: [
      "Barcha shaxslar qonun oldida tengdir, kamsitishga yo‘l qo‘yilmaydi",
      "Barcha shaxslar bir xil lavozim va maoshga ega bo‘ladi",
      "Faqat jinoyat ishida shaxslar teng huquqli sanaladi",
      "Ijtimoiy kelib chiqishiga ko‘ra imtiyozlar ustuvor"
    ],
    answer: 0
  },
  {
    minGrade: 6,
    topic: "Ekologik xavfsizlik",
    q: "Atrof-muhitni muhofaza qilish va tabiiy resurslardan oqilona foydalanish majburiyati kimga yuklatiladi?",
    options: [
      "Davlatga hamda har bir shaxsga",
      "Faqat ekologiya va atrof-muhitni muhofaza qilish organlariga",
      "Faqat sanoat korxonalariga",
      "Faqat mahalliy kengashlarga"
    ],
    answer: 0
  },
  {
    minGrade: 7,
    topic: "Xalq hokimiyati shakllari",
    q: "O‘zbekiston xalqi o‘z hokimiyatini qanday shakllarda amalga oshiradi?",
    options: [
      "Referendumda, saylovlarda va xalq deputatlari Kengashlari orqali",
      "Faqat umumxalq yig‘ilishlarida ovoz berish orqali",
      "Faqat Vazirlar Mahkamasi qarorlari orqali",
      "Faqat sud organlari ishtirokida"
    ],
    answer: 0
  },
  {
    minGrade: 7,
    topic: "Huquqiy kazus — iste’molchi",
    q: "Fuqaro xarid qilgan maishiy texnika kafolat muddati ichida nosoz bo‘lib chiqdi. Qonuniy yechim qanday?",
    options: [
      "Sotuvchidan yoki ishlab chiqaruvchidan qonunda belgilangan talablarni (ta’mirlash, almashtirish yoki pulini qaytarish) qo‘yish",
      "Faqat OAVga murojaat qilish",
      "Tovarni o‘zboshimchalik bilan qismlarga ajratib ko‘rish",
      "Kafolat muddati tugashini kutish"
    ],
    answer: 0
  },
  {
    minGrade: 7,
    topic: "Davlat organlari javobgarligi",
    q: "Davlat organlari va mansabdor shaxslarning noqonuniy harakatlari oqibatida yetkazilgan zarar qanday qoplanadi?",
    options: [
      "Qonunda belgilangan tartibda davlat tomonidan qoplanadi",
      "Faqat jabrlanuvchining o‘z hisobidan qoplanadi",
      "Agar summa kichik bo‘lsa, qoplanmaydi",
      "Faqat ma’muriy uzr so‘rash bilan kifoyalaniladi"
    ],
    answer: 0
  },
  {
    minGrade: 8,
    topic: "Shaxsiy hayot daxlsizligi",
    q: "Yozishmalar, telefon so‘zlashuvlari, pochta, elektron va boshqa xabarlar sirini saqlash huquqi qachon cheklanishi mumkin?",
    options: [
      "Faqat qonunda nazarda tutilgan hollarda va sudning qaroriga asosan",
      "Har qanday tergovchi yoki rahbarning og‘zaki topshirig‘i bilan",
      "Jamoat tartibini saqlash maqsadida istalgan vaqtda",
      "Hech qanday sharoitda cheklanmaydi"
    ],
    answer: 0
  },
  {
    minGrade: 8,
    topic: "Ta’lim va davlat kafolati",
    q: "Konstitutsiyada bepul umumiy o‘rta ta’lim bilan bir qatorda ta’lim sohasida qanday kafolat mustahkamlangan?",
    options: [
      "Davlat uzluksiz ta’lim tizimi rivojlanishini va maktabgacha ta’lim-tarbiya uchun shart-sharoit yaratilishini ta’minlaydi",
      "Barcha oliy o‘quv yurtlarida o‘qish faqat kontrakt asosida bo‘ladi",
      "Xususiy ta’lim tashkilotlari faoliyati taqiqlanadi",
      "Ta’lim tili faqat bitta tildan iborat bo‘lishi shart"
    ],
    answer: 0
  },
  {
    minGrade: 9,
    topic: "Huquqlarni cheklash mutanosibligi",
    q: "Inson huquq va erkinliklarini cheklashga oid konstitutsiyaviy talab nimadan iborat?",
    options: [
      "Faqat qonunga muvofiq, konstitutsiyaviy tuzum, jamoat xavfsizligi va boshqa qonuniy maqsadlarda mutanosib ravishda cheklanadi",
      "Har qanday qonunosti hujjati bilan va keng maqsadlarda cheklanishi mumkin",
      "Huquqlar cheklanganda mutanosiblik talab etilmaydi",
      "Faqat favqulodda holat joriy etilgandagina cheklash mumkin"
    ],
    answer: 0
  },
  {
    minGrade: 9,
    topic: "Aybsizlik prezumpsiyasi",
    q: "Jinoyat sodir etganlikda ayblanayotgan shaxs qachon aybdor deb hisoblanadi?",
    options: [
      "Uning aybdorligi qonunda nazarda tutilgan tartibda, oshkora sud muhokamasi yo‘li bilan isbotlanib, sudning qonuniy kuchga kirgan hukmi bilan aniqlangach",
      "Surishtiruvchi yoki tergovchi ayblov xulosasini tuzgach",
      "Gumonlanuvchi aybini tan olganini bildirgan zahoti",
      "Prokuror sanksiya bergach"
    ],
    answer: 0
  },
  {
    minGrade: 9,
    topic: "O‘zini o‘zi ayblashga qarshi kafolat",
    q: "Shaxs o‘ziga va yaqin qarindoshlariga qarshi guvohlik berishga majburmi?",
    options: [
      "Yo‘q, hech kim o‘ziga va yaqin qarindoshlariga qarshi guvohlik berishga majbur emas",
      "Agar jinoyat og‘ir toifaga kirsa, guvohlik berish majburiy",
      "Faqat sud majlisida guvoh sifatida so‘roq qilinganda majburiy",
      "Faqat yaqin qarindoshlariga nisbatan majburiy"
    ],
    answer: 0
  },
  {
    minGrade: 10,
    topic: "Hokimiyatlar bo‘linishi",
    q: "O‘zbekiston Respublikasida davlat hokimiyati tizimi qanday hokimiyatlarning bo‘linishi prinsipiga asoslanadi?",
    options: [
      "Qonun chiqaruvchi, ijro etuvchi va sud hokimiyatiga",
      "Markaziy, viloyat va tuman hokimiyatiga",
      "Vakillik, nazorat va prokuratura organlariga",
      "Prezident Administratsiyasi, Senat va sudga"
    ],
    answer: 0
  },
  {
    minGrade: 10,
    topic: "Oliy Majlis palatalari",
    q: "O‘zbekiston Respublikasi Oliy Majlisi qanday palatalardan iborat?",
    options: [
      "Qonunchilik palatasi (quyi palata) va Senat (yuqori palata)dan",
      "Qonunchilik palatasi va Konstitutsiyaviy suddan",
      "Senat va Xalq deputatlari Kengashidan",
      "Qonunchilik palatasi va Vazirlar Mahkamasidan"
    ],
    answer: 0
  },
  {
    minGrade: 10,
    topic: "Sudyalar mustaqilligi",
    q: "Sudyalar odil sudlovni amalga oshirishda nimaga bo‘ysunadilar?",
    options: [
      "Mustaqildirlar va faqat Konstitutsiya hamda qonunga bo‘ysunadilar",
      "Oliy sud plenumi ko‘rsatmalariga va mahalliy hokimiyatga",
      "Prokuratura va adliya organlari tavsiyalariga",
      "Faqat taraflarning kelishuviga"
    ],
    answer: 0
  },
  {
    minGrade: 11,
    topic: "Kazus — uy-joy va tintuv",
    q: "Tergov organi sud qarorisiz va qonunda nazarda tutilgan istisno holatlarsiz fuqaroning uy-joyiga kirib, tintuv o‘tkazdi. Bu qanday buzilish hisoblanadi?",
    options: [
      "Uy-joy daxlsizligi va odil sudlov nazoratiga oid konstitutsiyaviy kafolatning buzilishi",
      "Oddiy ichki tartib qoidasining buzilishi",
      "Agar mulk topilmasa, qonunbuzarlik hisoblanmaydi",
      "Faqat mulkdor uyda bo‘lmaganda qonunbuzarlik sanaladi"
    ],
    answer: 0
  },
  {
    minGrade: 11,
    topic: "Kazus — noqonuniy dalillar",
    q: "Jinoyat ishi yuritish jarayonida qonunni buzgan holda olingan dalildan sudda foydalanish mumkinmi?",
    options: [
      "Yo‘q, qonunga xilof ravishda olingan dalillardan odil sudlovda foydalanishga yo‘l qo‘yilmaydi",
      "Ha, agar dalil ishning haqiqatini aniqlashga yordam bersa",
      "Faqat prokuror uni maqbullashtirsa mumkin",
      "Faqat himoyachi e’tiroz bildirmasa mumkin"
    ],
    answer: 0
  },
  {
    minGrade: 11,
    topic: "Konstitutsiyaga o‘zgartirish tartibi",
    q: "O‘zbekiston Respublikasi Konstitutsiyasiga o‘zgartirish va qo‘shimchalar kiritish qanday yo‘l bilan amalga oshiriladi?",
    options: [
      "Qonun bilan yoki O‘zbekiston Respublikasi referendumi yo‘li bilan",
      "Faqat O‘zbekiston Respublikasi Prezidentining farmoni bilan",
      "Faqat Oliy Majlis Senatining qarori bilan",
      "Faqat Vazirlar Mahkamasining farmoyishi bilan"
    ],
    answer: 0
  }
];

function getQuestionCountByGrade(gradeNum) {
  if (gradeNum >= 1 && gradeNum <= 4) return 8;
  if (gradeNum >= 5 && gradeNum <= 8) return 12;
  return 15;
}

function getLevelTag(gradeNum) {
  if (gradeNum <= 4) return "Boshlang‘ich";
  if (gradeNum <= 8) return "Murakkablashtirilgan";
  return "Yuqori (Kazus va tahlil)";
}

// Variantlarni (A, B, C, D) aralashtirib, to'g'ri javob indeksini yangilaydi
function shuffleQuestionOptions(item, seedIndex = 0) {
  const indexed = item.options.map((text, idx) => ({
    text,
    isCorrect: idx === item.answer
  }));

  // Fisher-Yates aralashtirish
  for (let i = indexed.length - 1; i > 0; i--) {
    const randVal = Math.abs(Math.sin((seedIndex + 1) * 9301 + (i + 1) * 49297 + Math.random() * 100));
    const j = Math.floor(randVal * (i + 1)) % (i + 1);
    const temp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = temp;
  }

  // Ketma-ket bir xil harfda (masalan, faqat A da) ko'p tushmasligi uchun tartibni muvozanatlash
  const preferredPos = seedIndex % indexed.length;
  const currentCorrectIdx = indexed.findIndex((o) => o.isCorrect);
  if (currentCorrectIdx !== -1 && currentCorrectIdx !== preferredPos && seedIndex % 2 === 0) {
    const temp = indexed[currentCorrectIdx];
    indexed[currentCorrectIdx] = indexed[preferredPos];
    indexed[preferredPos] = temp;
  }

  return {
    topic: item.topic,
    q: item.q,
    options: indexed.map((o) => o.text),
    answer: indexed.findIndex((o) => o.isCorrect)
  };
}

function buildQuestionsForGrade(gradeNum) {
  const count = getQuestionCountByGrade(gradeNum);
  const rawList = [];

  if (gradeNum <= 4) {
    const start = (gradeNum - 1) * 2;
    for (let i = 0; i < count; i++) {
      const item = elementaryQuestions[(i + start) % elementaryQuestions.length];
      rawList.push({
        topic: `${gradeNum}-sinf (${getLevelTag(gradeNum)}) • ${item.topic}`,
        q: item.q,
        options: [...item.options],
        answer: item.answer
      });
    }
  } else {
    const eligible = middleAndHighBank.filter((item) => item.minGrade <= gradeNum);
    const higherOrExact = eligible.filter(
      (item) => item.minGrade >= Math.max(5, gradeNum - 1)
    );
    const lowerEligible = eligible.filter(
      (item) => item.minGrade < Math.max(5, gradeNum - 1)
    );

    const orderedPool = [...higherOrExact.reverse(), ...lowerEligible.reverse()];
    const offset = (gradeNum * 3) % Math.max(1, orderedPool.length);

    for (let i = 0; i < count; i++) {
      const item = orderedPool[(i + offset) % orderedPool.length];
      rawList.push({
        topic: `${gradeNum}-sinf (${getLevelTag(gradeNum)}) • ${item.topic}`,
        q: item.q,
        options: [...item.options],
        answer: item.answer
      });
    }
  }

  return rawList.map((qItem, idx) => shuffleQuestionOptions(qItem, idx + gradeNum));
}

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const regForm = document.getElementById("regForm");
const gradeSelect = document.getElementById("grade");
const levelBoxes = document.querySelectorAll(".level-box");

const qBadge = document.getElementById("qBadge");
const qArticle = document.getElementById("qArticle");
const qStudent = document.getElementById("qStudent");
const progressBar = document.getElementById("progressBar");
const questionContainer = document.getElementById("questionContainer");
const qText = document.getElementById("qText");
const optionsBox = document.getElementById("optionsBox");
const nextBtn = document.getElementById("nextBtn");

const scoreRing = document.getElementById("scoreRing");
const scoreSummary = document.getElementById("scoreSummary");
const rankLabel = document.getElementById("rankLabel");

const certDegree = document.getElementById("certDegree");
const certInfo = document.getElementById("certInfo");
const certName = document.getElementById("certName");
const certText = document.getElementById("certText");
const certDate = document.getElementById("certDate");

const printBtn = document.getElementById("printBtn");
const restartBtn = document.getElementById("restartBtn");

// Sertifikat ostiga savollar tahlili (xato/to'g'ri ro'yxati) blokini yaratamiz
const reviewSection = document.createElement("div");
reviewSection.id = "reviewSection";
reviewSection.style.marginTop = "26px";
reviewSection.style.marginBottom = "24px";
reviewSection.style.padding = "22px";
reviewSection.style.borderRadius = "16px";
reviewSection.style.background = "snow";
reviewSection.style.border = "1.5px solid gainsboro";

const resultActionsEl = document.querySelector(".result-actions");
if (resultScreen && resultActionsEl) {
  resultScreen.insertBefore(reviewSection, resultActionsEl);
}

let userData = null;
let activeQuestions = [];
let currentIndex = 0;
let userAnswers = [];

levelBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    levelBoxes.forEach((b) => b.classList.remove("level-box--active"));
    box.classList.add("level-box--active");
    gradeSelect.value = box.dataset.grade;
  });
});

gradeSelect.addEventListener("change", () => {
  const val = Number(gradeSelect.value);
  levelBoxes.forEach((box) => {
    const start = Number(box.dataset.grade);
    const active =
      (start === 1 && val >= 1 && val <= 4) ||
      (start === 5 && val >= 5 && val <= 8) ||
      (start === 9 && val >= 9 && val <= 11);
    box.classList.toggle("level-box--active", active);
  });
});

function switchScreen(hideEl, showEl) {
  hideEl.classList.add("hidden");
  showEl.classList.remove("hidden");
  showEl.classList.remove("animate-screen");
  void showEl.offsetWidth;
  showEl.classList.add("animate-screen");
}

regForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const gradeNum = Number(gradeSelect.value);
  activeQuestions = buildQuestionsForGrade(gradeNum);

  userData = {
    fullName: document.getElementById("fullName").value.trim(),
    grade: `${gradeNum}-sinf`,
    gradeNum,
    district: document.getElementById("district").value.trim(),
    school: document.getElementById("school").value.trim()
  };

  currentIndex = 0;
  userAnswers = new Array(activeQuestions.length).fill(null);

  switchScreen(startScreen, quizScreen);
  qStudent.textContent = `${userData.fullName} • ${userData.grade}`;
  renderQuestion();
});

function renderQuestion() {
  const item = activeQuestions[currentIndex];

  questionContainer.classList.remove("question-fade");
  void questionContainer.offsetWidth;
  questionContainer.classList.add("question-fade");

  qBadge.textContent = `Savol ${currentIndex + 1} / ${activeQuestions.length}`;
  qArticle.textContent = item.topic;
  qText.textContent = item.q;
  progressBar.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;

  optionsBox.innerHTML = "";
  nextBtn.disabled = userAnswers[currentIndex] === null;
  nextBtn.textContent =
    currentIndex === activeQuestions.length - 1 ? "Testni yakunlash ✓" : "Keyingi savol →";

  const letters = ["A", "B", "C", "D"];

  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.style.animationDelay = `${idx * 0.06}s`;

    if (userAnswers[currentIndex] === idx) {
      btn.classList.add("selected");
    }
    btn.textContent = `${letters[idx]}) ${optText}`;

    btn.addEventListener("click", () => {
      userAnswers[currentIndex] = idx;
      document
        .querySelectorAll(".option-btn")
        .forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
      nextBtn.disabled = false;
    });

    optionsBox.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  if (userAnswers[currentIndex] === null) return;

  if (currentIndex < activeQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

function getCertificateLevel(percent) {
  if (percent >= 87) {
    return {
      rank: "I darajali sertifikat",
      degree: "I DARAJALI"
    };
  }
  if (percent >= 67) {
    return {
      rank: "II darajali sertifikat",
      degree: "II DARAJALI"
    };
  }
  return {
    rank: "Ishtirokchi sertifikati",
    degree: "ISHTIROKCHI"
  };
}

function formatToday() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

function animateScore(targetPercent) {
  let current = 0;
  const step = Math.max(1, Math.ceil(targetPercent / 30));
  const timer = setInterval(() => {
    current += step;
    if (current >= targetPercent) {
      current = targetPercent;
      clearInterval(timer);
    }
    scoreRing.textContent = `${current}%`;
  }, 24);
}

function renderAnswerReview() {
  const letters = ["A", "B", "C", "D"];
  const wrongCount = activeQuestions.reduce((acc, item, idx) => {
    return acc + (userAnswers[idx] !== item.answer ? 1 : 0);
  }, 0);

  reviewSection.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = `Natijalar tahlili — Xato javoblar: ${wrongCount} ta`;
  heading.style.fontSize = "19px";
  heading.style.fontWeight = "800";
  heading.style.color = "midnightblue";
  heading.style.marginBottom = "14px";
  reviewSection.appendChild(heading);

  activeQuestions.forEach((item, idx) => {
    const pickedIdx = userAnswers[idx];
    const isCorrect = pickedIdx === item.answer;

    const card = document.createElement("div");
    card.style.padding = "14px 16px";
    card.style.borderRadius = "12px";
    card.style.marginBottom = "10px";
    card.style.background = "white";
    card.style.borderLeft = isCorrect ? "5px solid forestgreen" : "5px solid crimson";
    card.style.borderTop = "1px solid whitesmoke";
    card.style.borderRight = "1px solid whitesmoke";
    card.style.borderBottom = "1px solid whitesmoke";

    const statusBadge = document.createElement("div");
    statusBadge.textContent = isCorrect
      ? `${idx + 1}-savol • To‘g‘ri javob`
      : `${idx + 1}-savol • Xato javob`;
    statusBadge.style.fontSize = "12.5px";
    statusBadge.style.fontWeight = "700";
    statusBadge.style.color = isCorrect ? "forestgreen" : "crimson";
    statusBadge.style.marginBottom = "5px";

    const qTitle = document.createElement("div");
    qTitle.textContent = item.q;
    qTitle.style.fontSize = "15px";
    qTitle.style.fontWeight = "700";
    qTitle.style.color = "midnightblue";
    qTitle.style.marginBottom = "8px";

    const userPickedText =
      pickedIdx !== null
        ? `${letters[pickedIdx]}) ${item.options[pickedIdx]}`
        : "Belgilanmagan";

    const pickedLine = document.createElement("div");
    pickedLine.textContent = `Sizning javobingiz: ${userPickedText}`;
    pickedLine.style.fontSize = "14px";
    pickedLine.style.color = isCorrect ? "forestgreen" : "crimson";
    pickedLine.style.marginBottom = "4px";

    card.appendChild(statusBadge);
    card.appendChild(qTitle);
    card.appendChild(pickedLine);

    if (!isCorrect) {
      const correctLine = document.createElement("div");
      correctLine.textContent = `To‘g‘ri javob: ${letters[item.answer]}) ${item.options[item.answer]}`;
      correctLine.style.fontSize = "14px";
      correctLine.style.fontWeight = "600";
      correctLine.style.color = "forestgreen";
      card.appendChild(correctLine);
    }

    reviewSection.appendChild(card);
  });
}

function showResult() {
  let correctCount = 0;
  activeQuestions.forEach((item, idx) => {
    if (userAnswers[idx] === item.answer) {
      correctCount++;
    }
  });

  const total = activeQuestions.length;
  const percent = Math.round((correctCount / total) * 100);
  const level = getCertificateLevel(percent);

  switchScreen(quizScreen, resultScreen);

  animateScore(percent);
  scoreSummary.textContent = `${correctCount} / ${total} to‘g‘ri javob`;
  rankLabel.textContent = `Natija: ${level.rank}`;

  certDegree.textContent = level.degree;
  certInfo.textContent = `${userData.district}, ${userData.school}, ${userData.grade} o‘quvchisi`;
  certName.textContent = userData.fullName;
  certText.textContent = `“Siz qonunni bilasizmi?” tanlovi testida ishtirok etib, ${total} ta savoldan ${correctCount} tasiga to‘g‘ri javob berdi (${percent}%).`;
  certDate.textContent = formatToday();

  renderAnswerReview();
}

printBtn.addEventListener("click", () => {
  window.print();
});

restartBtn.addEventListener("click", () => {
  switchScreen(resultScreen, startScreen);
});
