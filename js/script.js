// Класс js включает анимации появления (в CSS блок 11)
document.documentElement.classList.add('js');

const burger = document.getElementById('burger');
const navList = document.getElementById('navList');

// Мобильное меню: открытие и закрытие
burger.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  burger.classList.toggle('active', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

// Закрываем меню после выбора пункта
navList.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  });
});

// Подсветка текущего раздела в меню
const navLinks = [...navList.querySelectorAll('a')];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

// Плавное появление блоков при прокрутке
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Текущий год в подвале
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   Рабочие планы: данные, вкладки и прогресс
   ============================================================ */

const PLAN_DATA = [
  {
    id: 'analyst',
    tab: 'Аналитик данных',
    title: 'Аналитик данных: первые 4 недели',
    subtitle: 'Без математики и сложного кода. Цель — научиться отвечать на вопросы бизнеса таблицами и графиками.',
    duration: '4 недели · 6–8 часов в неделю',
    result: 'дашборд по своим данным и короткий отчёт с тремя выводами.',
    weeks: [
      {
        title: 'Неделя 1. Таблицы',
        tasks: [
          'Освоить сводные таблицы и ВПР (или ИНДЕКС/ПОИСКПОЗ)',
          'Собрать таблицу личных расходов за месяц',
          'Построить 3 графика по этим данным'
        ]
      },
      {
        title: 'Неделя 2. SQL',
        tasks: [
          'Разобрать SELECT, WHERE, ORDER BY',
          'Понять JOIN и GROUP BY на примерах',
          'Решить 30 задач на учебной базе'
        ]
      },
      {
        title: 'Неделя 3. Визуализация',
        tasks: [
          'Установить Power BI или открыть Google Таблицы',
          'Собрать дашборд из 4–5 графиков',
          'Добавить срез (фильтр) по месяцу'
        ]
      },
      {
        title: 'Неделя 4. Мини-проект',
        tasks: [
          'Взять открытый датасет и загрузить его в pandas',
          'Посчитать 3 метрики и построить графики',
          'Оформить README: задача, данные, выводы'
        ]
      }
    ]
  },
  {
    id: 'ai-engineer',
    tab: 'AI Engineer',
    title: 'AI Engineer: первые 4 недели',
    subtitle: 'От первого запроса к модели до работающего сервиса, который отвечает по вашим документам.',
    duration: '4 недели · 8–10 часов в неделю',
    result: 'сервис «вопрос — ответ по документам» со ссылками на источник.',
    weeks: [
      {
        title: 'Неделя 1. API модели',
        tasks: [
          'Получить ключ API и сохранить его в файл .env',
          'Написать скрипт: вопрос → ответ модели',
          'Добавить историю диалога в запрос'
        ]
      },
      {
        title: 'Неделя 2. Сервис',
        tasks: [
          'Обернуть скрипт в FastAPI-эндпоинт',
          'Проверить запросы через curl или Postman',
          'Обработать ошибки и пустой ввод'
        ]
      },
      {
        title: 'Неделя 3. Поиск по документам',
        tasks: [
          'Разбить PDF на фрагменты по 500–800 символов',
          'Сделать поиск похожих фрагментов (эмбеддинги)',
          'Собрать ответ и показать источник'
        ]
      },
      {
        title: 'Неделя 4. Запуск',
        tasks: [
          'Вынести ключи в переменные окружения',
          'Задеплоить проект и получить ссылку',
          'Записать демо на 1–2 минуты'
        ]
      }
    ]
  },
  {
    id: 'automation',
    tab: 'Автоматизация',
    title: 'AI Automation: первые 4 недели',
    subtitle: 'Самый быстрый вход: сценарии без кода, которые сразу экономят время.',
    duration: '4 недели · 5–7 часов в неделю',
    result: 'четыре рабочих сценария и инструкция, как их поддерживать.',
    weeks: [
      {
        title: 'Неделя 1. Первый сценарий',
        tasks: [
          'Зарегистрироваться в n8n или Make',
          'Сделать сценарий: форма → таблица → уведомление',
          'Проверить его на реальной заявке'
        ]
      },
      {
        title: 'Неделя 2. API и данные',
        tasks: [
          'Разобрать JSON и структуру ответа API',
          'Подключить второй сервис по API',
          'Добавить ветку «если ошибка — написать мне»'
        ]
      },
      {
        title: 'Неделя 3. Модель в процессе',
        tasks: [
          'Добавить шаг с языковой моделью',
          'Классифицировать входящие заявки по темам',
          'Сравнить результат с ручной разметкой'
        ]
      },
      {
        title: 'Неделя 4. Реальная задача',
        tasks: [
          'Выбрать рутину, которая повторяется каждую неделю',
          'Автоматизировать её от начала до конца',
          'Описать сценарий: вход, шаги, результат'
        ]
      }
    ]
  },
  {
    id: 'marketing',
    tab: 'AI-маркетолог',
    title: 'AI-маркетолог: первые 4 недели',
    subtitle: 'Контент, аналитика и автоматизация публикаций — с проверкой результата, а не на глаз.',
    duration: '4 недели · 6–8 часов в неделю',
    result: 'контент-план на месяц и отчёт по одной кампании.',
    weeks: [
      {
        title: 'Неделя 1. Контент',
        tasks: [
          'Собрать 10 промптов под свои задачи',
          'Сделать контент-план на 2 недели',
          'Написать и отредактировать 5 постов'
        ]
      },
      {
        title: 'Неделя 2. Аналитика',
        tasks: [
          'Разметить ссылки UTM-метками',
          'Свести метрики в одну таблицу',
          'Найти худший и лучший пост по охвату'
        ]
      },
      {
        title: 'Неделя 3. Воронка',
        tasks: [
          'Описать путь от первого касания до заявки',
          'Настроить цепочку писем или сообщений',
          'Добавить напоминание о брошенной заявке'
        ]
      },
      {
        title: 'Неделя 4. Тест',
        tasks: [
          'Проверить одну гипотезу на двух вариантах',
          'Сравнить результат и посчитать разницу',
          'Записать вывод: что оставить в работе'
        ]
      }
    ]
  }
];

const planTabs = document.getElementById('planTabs');
const planContent = document.getElementById('planContent');
const STORAGE_PREFIX = 'ai-careers-plan:';

// Прогресс храним в localStorage; если он недоступен — план просто работает без сохранения
function loadDone(planId) {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PREFIX + planId)) || [];
  } catch (error) {
    return [];
  }
}

function saveDone(planId, done) {
  try {
    localStorage.setItem(STORAGE_PREFIX + planId, JSON.stringify(done));
  } catch (error) {
    // приватный режим браузера — молча пропускаем
  }
}

function countTasks(plan) {
  return plan.weeks.reduce((sum, week) => sum + week.tasks.length, 0);
}

function updateProgress(plan) {
  const boxes = planContent.querySelectorAll('input[type="checkbox"]');
  const checked = planContent.querySelectorAll('input[type="checkbox"]:checked');
  const percent = boxes.length ? Math.round((checked.length / boxes.length) * 100) : 0;

  planContent.querySelector('.plan-progress-bar span').style.width = percent + '%';
  planContent.querySelector('.plan-progress-text').textContent = checked.length + ' из ' + boxes.length;
}

function renderPlan(plan) {
  const done = loadDone(plan.id);

  const weeksHtml = plan.weeks.map((week, weekIndex) => {
    const tasksHtml = week.tasks.map((task, taskIndex) => {
      const taskId = plan.id + '-' + weekIndex + '-' + taskIndex;
      const isChecked = done.includes(taskId) ? ' checked' : '';

      return '<li><label class="task">' +
        '<input type="checkbox" data-task="' + taskId + '"' + isChecked + '>' +
        '<span>' + task + '</span>' +
        '</label></li>';
    }).join('');

    return '<section class="plan-week">' +
      '<h4>' + week.title + '</h4>' +
      '<ul class="plan-tasks">' + tasksHtml + '</ul>' +
      '</section>';
  }).join('');

  planContent.innerHTML =
    '<article class="plan-card">' +
      '<div class="plan-head">' +
        '<div>' +
          '<h3>' + plan.title + '</h3>' +
          '<p class="plan-sub">' + plan.subtitle + '</p>' +
        '</div>' +
        '<span class="plan-duration">' + plan.duration + '</span>' +
      '</div>' +
      '<div class="plan-progress">' +
        '<div class="plan-progress-bar"><span></span></div>' +
        '<span class="plan-progress-text">0 из ' + countTasks(plan) + '</span>' +
      '</div>' +
      '<div class="plan-weeks">' + weeksHtml + '</div>' +
      '<p class="plan-result"><strong>Результат:</strong> ' + plan.result + '</p>' +
      '<button class="btn btn-ghost plan-reset" type="button">Сбросить прогресс</button>' +
    '</article>';

  updateProgress(plan);

  // Отметка задачи
  planContent.querySelectorAll('input[type="checkbox"]').forEach((box) => {
    box.addEventListener('change', () => {
      const current = loadDone(plan.id);
      const taskId = box.dataset.task;
      const next = box.checked
        ? [...new Set([...current, taskId])]
        : current.filter((id) => id !== taskId);

      saveDone(plan.id, next);
      updateProgress(plan);
    });
  });

  // Сброс прогресса
  planContent.querySelector('.plan-reset').addEventListener('click', () => {
    saveDone(plan.id, []);
    planContent.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.checked = false;
    });
    updateProgress(plan);
  });
}

function selectPlan(planId) {
  const plan = PLAN_DATA.find((item) => item.id === planId) || PLAN_DATA[0];

  planTabs.querySelectorAll('.plan-tab').forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.plan === plan.id));
  });

  renderPlan(plan);
}

// Кнопки-вкладки строим из данных
PLAN_DATA.forEach((plan) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'plan-tab';
  tab.dataset.plan = plan.id;
  tab.textContent = plan.tab;
  tab.setAttribute('role', 'tab');
  tab.addEventListener('click', () => selectPlan(plan.id));
  planTabs.append(tab);
});

selectPlan(PLAN_DATA[0].id);

/* ============================================================
   Учебный трек: карта модулей, уроки, задания, XP и стрик
   Данные курса лежат в js/data.js (TRACK_DATA)
   ============================================================ */

const trackMap = document.getElementById('trackMap');
const lessonScreen = document.getElementById('lessonScreen');
const lessonScreenInner = document.getElementById('lessonScreenInner');

const PROGRESS_KEY = 'ai-careers-track';
const STREAK_KEY = 'ai-careers-streak';

// Все уроки плоским списком — так проще считать прогресс и порядок
const ALL_LESSONS = TRACK_DATA.modules.flatMap((module, moduleIndex) =>
  module.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    moduleId: module.id,
    moduleTitle: module.title,
    moduleIndex,
    lessonIndex
  }))
);

function loadTrackState() {
  try {
    const state = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    return {
      done: state.done || [],
      xp: state.xp || 0
    };
  } catch (error) {
    return { done: [], xp: 0 };
  }
}

function saveTrackState(state) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch (error) {
    // приватный режим браузера — прогресс просто не сохранится
  }
}

// Стрик: сколько дней подряд пользователь занимался
function loadStreak() {
  try {
    return JSON.parse(localStorage.getItem(STREAK_KEY)) || { days: 0, last: '' };
  } catch (error) {
    return { days: 0, last: '' };
  }
}

function touchStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const streak = loadStreak();
  if (streak.last === today) return streak;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const days = streak.last === yesterday ? streak.days + 1 : 1;
  const next = { days, last: today };

  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch (error) {
    // ничего не делаем
  }

  return next;
}

// Урок открыт, если это первый урок или предыдущий уже пройден
function isLessonUnlocked(index, done) {
  return index === 0 || done.includes(ALL_LESSONS[index - 1].id);
}

function lessonStatus(index, done) {
  if (done.includes(ALL_LESSONS[index].id)) return 'done';
  if (isLessonUnlocked(index, done)) return 'current';
  return 'locked';
}

function renderTrackStats() {
  const state = loadTrackState();
  const streak = loadStreak();
  const total = ALL_LESSONS.length;
  const percent = total ? Math.round((state.done.length / total) * 100) : 0;

  document.getElementById('trackPercent').textContent = percent + '%';
  document.getElementById('trackDone').textContent = state.done.length;
  document.getElementById('trackTotal').textContent = total;
  document.getElementById('trackXp').textContent = state.xp + ' XP';
  document.getElementById('trackStreak').textContent = '🔥 ' + streak.days;
  document.getElementById('trackProgressBar').style.width = percent + '%';
}

function renderTrackMap() {
  const state = loadTrackState();
  let lessonCounter = 0;

  trackMap.innerHTML = TRACK_DATA.modules.map((module, moduleIndex) => {
    const lessonsHtml = module.lessons.map((lesson) => {
      const index = lessonCounter++;
      const status = lessonStatus(index, state.done);
      const statusText = status === 'done' ? 'Пройден' : status === 'current' ? 'Начать' : 'Закрыт';
      const icon = status === 'done' ? '✓' : status === 'locked' ? '🔒' : lessonCounter;

      return '<button class="map-node ' + status + '" type="button" data-index="' + index + '">' +
        '<span class="map-node-dot">' + icon + '</span>' +
        '<span class="map-node-body">' +
          '<span class="map-node-title">' + lesson.title + '</span>' +
          '<span class="map-node-meta">' + statusText + ' · ' + lesson.xp + ' XP · ' + lesson.steps.length + ' задания</span>' +
        '</span>' +
      '</button>';
    }).join('');

    const moduleDone = module.lessons.every((lesson) => state.done.includes(lesson.id));

    return '<section class="map-module' + (moduleDone ? ' complete' : '') + '">' +
      '<header class="map-module-head">' +
        '<span class="map-module-icon">' + module.icon + '</span>' +
        '<div>' +
          '<h3>Модуль ' + (moduleIndex + 1) + '. ' + module.title + '</h3>' +
          '<p>' + module.subtitle + '</p>' +
        '</div>' +
      '</header>' +
      '<div class="map-nodes">' + lessonsHtml + '</div>' +
    '</section>';
  }).join('');

  trackMap.querySelectorAll('.map-node').forEach((node) => {
    node.addEventListener('click', () => openLesson(Number(node.dataset.index)));
  });
}

function refreshTrack() {
  renderTrackStats();
  renderTrackMap();
  renderTrackCompanion();
  renderHeroMascot();
}

function closeLessonScreen() {
  lessonScreen.hidden = true;
  document.body.classList.remove('no-scroll');
  refreshTrack();
}

function openLesson(index) {
  const state = loadTrackState();
  if (!isLessonUnlocked(index, state.done)) return;

  lessonScreen.hidden = false;
  document.body.classList.add('no-scroll');
  startLessonStep(index, 0);
  lessonScreen.scrollTop = 0;
}

// Универсальный экран урока: шапка + прогресс + текущий шаг
function renderLessonShell(index, stepIndex, bodyHtml, actionsHtml) {
  const lesson = ALL_LESSONS[index];
  const total = lesson.steps.length;

  const dots = lesson.steps.map((step, i) =>
    '<span class="' + (i < stepIndex ? 'passed' : i === stepIndex ? 'active' : '') + '"></span>'
  ).join('');

  lessonScreenInner.innerHTML =
    '<header class="lesson-top">' +
      '<button class="lesson-close" type="button" data-action="close" aria-label="Закрыть урок">×</button>' +
      '<div class="lesson-top-info">' +
        '<span class="lesson-top-module">' + lesson.moduleTitle + '</span>' +
        '<span class="lesson-top-title">' + lesson.title + '</span>' +
      '</div>' +
      '<span class="lesson-xp">+' + lesson.xp + ' XP</span>' +
    '</header>' +
    '<div class="lesson-dots">' + dots + '</div>' +
    '<div class="lesson-body">' + bodyHtml + '</div>' +
    '<footer class="lesson-footer" id="lessonFooter">' + actionsHtml + '</footer>';

  lessonScreenInner.querySelector('[data-action="close"]')
    .addEventListener('click', closeLessonScreen);
}

function startLessonStep(index, stepIndex) {
  const lesson = ALL_LESSONS[index];
  const step = lesson.steps[stepIndex];
  const isLast = stepIndex === lesson.steps.length - 1;
  const nextLabel = isLast ? 'Завершить урок' : 'Продолжить';

  if (step.type === 'theory') {
    renderLessonShell(index, stepIndex,
      '<div class="step-with-mascot">' +
        '<img class="step-mascot" src="img/mascot/thinking.png" alt="Зои объясняет" width="186" height="556">' +
        '<div>' +
          '<h3 class="step-title">' + step.title + '</h3>' +
          '<p class="step-text">' + step.text + '</p>' +
        '</div>' +
      '</div>',
      '<button class="btn btn-primary lesson-next" type="button">' + nextLabel + '</button>'
    );
    lessonScreenInner.querySelector('.lesson-next').addEventListener('click', () => goNext(index, stepIndex));
    return;
  }

  if (step.type === 'choice') {
    renderChoiceStep(index, stepIndex);
    return;
  }

  if (step.type === 'input') {
    renderInputStep(index, stepIndex);
    return;
  }

  if (step.type === 'order') {
    renderOrderStep(index, stepIndex);
    return;
  }
}

function maskFeedback(isRight, title, text) {
  const pose = isRight ? 'cheer' : 'confused';
  return '<div class="answer-feedback ' + (isRight ? 'ok' : 'bad') + '">' +
    '<img class="feedback-mascot" src="img/mascot/' + pose + '.png" alt="' +
      (isRight ? 'Зои радуется' : 'Зои озадачена') + '" width="186" height="206">' +
    '<div class="feedback-body">' +
      '<strong>' + title + '</strong>' +
      '<span>' + text + '</span>' +
    '</div>' +
  '</div>';
}

function goNext(index, stepIndex) {
  const lesson = ALL_LESSONS[index];

  if (stepIndex + 1 < lesson.steps.length) {
    startLessonStep(index, stepIndex + 1);
    lessonScreen.scrollTop = 0;
  } else {
    finishLesson(index);
  }
}

function finishLesson(index) {
  const lesson = ALL_LESSONS[index];
  const state = loadTrackState();
  const isFirstTime = !state.done.includes(lesson.id);

  if (isFirstTime) {
    state.done.push(lesson.id);
    state.xp += lesson.xp;
    saveTrackState(state);
  }

  const streak = touchStreak();
  const nextLesson = ALL_LESSONS[index + 1];

  renderLessonShell(index, lesson.steps.length,
    '<div class="lesson-finish">' +
      '<img class="finish-mascot" src="img/mascot/cheer.png" alt="Зои поздравляет с пройденным уроком" width="244" height="529">' +
      '<h3>Урок пройден!</h3>' +
      '<p>+' + (isFirstTime ? lesson.xp : 0) + ' XP · серия ' + streak.days + ' дн. подряд</p>' +
      '<div class="finish-stats">' +
        '<span>Всего: ' + state.xp + ' XP</span>' +
        '<span>Уроков: ' + state.done.length + ' из ' + ALL_LESSONS.length + '</span>' +
      '</div>' +
    '</div>',
    '<button class="btn btn-ghost lesson-next" type="button">' +
      (nextLesson ? 'Следующий урок' : 'Вернуться к карте') +
    '</button>'
  );

  lessonScreenInner.querySelector('.lesson-next').addEventListener('click', () => {
    if (nextLesson) {
      closeLessonScreen();
      openLesson(index + 1);
    } else {
      closeLessonScreen();
      document.getElementById('lessons').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// --- Задание: выбор варианта ---
function renderChoiceStep(index, stepIndex) {
  const step = ALL_LESSONS[index].steps[stepIndex];
  let selected = null;
  let answered = false;

  const optionsHtml = step.options.map((option, i) =>
    '<button class="answer-option" type="button" data-option="' + i + '">' +
      '<span class="answer-key">' + (i + 1) + '</span>' +
      '<span>' + option + '</span>' +
    '</button>'
  ).join('');

  renderLessonShell(index, stepIndex,
    '<h3 class="step-title">' + step.question + '</h3>' +
    '<div class="answer-list">' + optionsHtml + '</div>' +
    '<div class="answer-feedback" hidden></div>',
    '<button class="btn btn-primary lesson-next" type="button" disabled>Проверить</button>'
  );

  const nextButton = lessonScreenInner.querySelector('.lesson-next');
  const feedback = lessonScreenInner.querySelector('.answer-feedback');

  lessonScreenInner.querySelectorAll('.answer-option').forEach((button) => {
    button.addEventListener('click', () => {
      if (answered) return;
      selected = Number(button.dataset.option);
      lessonScreenInner.querySelectorAll('.answer-option').forEach((other) => other.classList.remove('selected'));
      button.classList.add('selected');
      nextButton.disabled = false;
    });
  });

  nextButton.addEventListener('click', () => {
    if (selected === null) return;

    if (!answered) {
      answered = true;
      const isRight = selected === step.correct;

      lessonScreenInner.querySelectorAll('.answer-option').forEach((button) => {
        const optionIndex = Number(button.dataset.option);
        button.disabled = true;
        button.classList.remove('selected');
        if (optionIndex === step.correct) button.classList.add('correct');
        if (optionIndex === selected && !isRight) button.classList.add('wrong');
      });

      feedback.hidden = false;
      feedback.className = '';
      feedback.outerHTML = maskFeedback(isRight, isRight ? 'Верно' : 'Не совсем', step.explanation);

      nextButton.textContent = 'Продолжить';
      return;
    }

    goNext(index, stepIndex);
  });
}

// --- Задание: ввод ответа ---
function renderInputStep(index, stepIndex) {
  const step = ALL_LESSONS[index].steps[stepIndex];
  let answered = false;

  renderLessonShell(index, stepIndex,
    '<h3 class="step-title">' + step.question + '</h3>' +
    '<input class="answer-input" id="answerInput" type="text" autocomplete="off" spellcheck="false" placeholder="' + (step.placeholder || 'Ответ') + '">' +
    '<div class="answer-feedback" hidden></div>',
    '<button class="btn btn-primary lesson-next" type="button" disabled>Проверить</button>'
  );

  const input = lessonScreenInner.querySelector('.answer-input');
  const nextButton = lessonScreenInner.querySelector('.lesson-next');
  const feedback = lessonScreenInner.querySelector('.answer-feedback');

  const normalize = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim().replace(/;$/, '');
  const accepted = step.answer.map(normalize);

  input.addEventListener('input', () => {
    nextButton.disabled = input.value.trim() === '';
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !nextButton.disabled) nextButton.click();
  });

  input.focus();

  nextButton.addEventListener('click', () => {
    if (!answered) {
      answered = true;
      const isRight = accepted.includes(normalize(input.value));

      input.disabled = true;
      input.classList.add(isRight ? 'correct' : 'wrong');

      feedback.hidden = false;
      feedback.className = '';
      feedback.outerHTML = maskFeedback(isRight, isRight ? 'Верно' : 'Не совсем', step.explanation);

      nextButton.textContent = 'Продолжить';
      return;
    }

    goNext(index, stepIndex);
  });
}

// --- Задание: расставить по порядку ---
function renderOrderStep(index, stepIndex) {
  const step = ALL_LESSONS[index].steps[stepIndex];
  let answered = false;

  // Перемешиваем элементы один раз при показе задания
  const shuffled = step.items
    .map((text, i) => ({ text, id: i }))
    .sort(() => Math.random() - 0.5);

  const itemsHtml = shuffled.map((item) =>
    '<button class="order-item" type="button" data-id="' + item.id + '">' + item.text + '</button>'
  ).join('');

  renderLessonShell(index, stepIndex,
    '<h3 class="step-title">' + step.question + '</h3>' +
    '<p class="step-hint">Нажимайте в нужном порядке — выбранные элементы встанут в очередь.</p>' +
    '<div class="order-pool">' + itemsHtml + '</div>' +
    '<div class="order-answer" id="orderAnswer"></div>' +
    '<div class="answer-feedback" hidden></div>',
    '<div class="lesson-footer-group">' +
      '<button class="btn btn-ghost order-reset" type="button">Сбросить</button>' +
      '<button class="btn btn-primary lesson-next" type="button" disabled>Проверить</button>' +
    '</div>'
  );

  const pool = lessonScreenInner.querySelector('.order-pool');
  const answerBox = lessonScreenInner.querySelector('#orderAnswer');
  const nextButton = lessonScreenInner.querySelector('.lesson-next');
  const resetButton = lessonScreenInner.querySelector('.order-reset');
  const feedback = lessonScreenInner.querySelector('.answer-feedback');
  let chosen = [];

  function sync() {
    answerBox.innerHTML = chosen.map((id, i) =>
      '<span class="order-chip"><b>' + (i + 1) + '</b>' + step.items[id] + '</span>'
    ).join('');
    nextButton.disabled = chosen.length !== step.items.length;
  }

  pool.querySelectorAll('.order-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (answered || item.disabled) return;
      chosen.push(Number(item.dataset.id));
      item.disabled = true;
      item.classList.add('picked');
      sync();
    });
  });

  resetButton.addEventListener('click', () => {
    if (answered) return;
    chosen = [];
    pool.querySelectorAll('.order-item').forEach((item) => {
      item.disabled = false;
      item.classList.remove('picked');
    });
    sync();
  });

  nextButton.addEventListener('click', () => {
    if (!answered) {
      answered = true;
      const isRight = chosen.every((id, i) => id === i);

      const feedbackText = isRight
        ? step.explanation
        : 'Правильный порядок: ' + step.items.map((t, i) => (i + 1) + '. ' + t).join(' → ') + '. ' + step.explanation;

      feedback.hidden = false;
      feedback.className = '';
      feedback.outerHTML = maskFeedback(isRight, isRight ? 'Верно' : 'Порядок другой', feedbackText);

      resetButton.hidden = true;
      nextButton.textContent = 'Продолжить';
      return;
    }

    goNext(index, stepIndex);
  });

  sync();
}

/* ============================================================
   Маскот Зои: позы, приветствие, реакции на действия в уроках
   Изображения лежат в img/mascot
   ============================================================ */

const MASCOT_IMG = (pose) => 'img/mascot/' + pose + '.png';

// Позы маскота и подписи к ним
const MASCOT_POSES = {
  idle: { alt: 'Зои приветствует', text: 'Привет! Я Зои — ваш проводник по миру аналитики.' },
  thinking: { alt: 'Зои задумалась', text: 'Хм, давай подумаем вместе.' },
  armsCrossed: { alt: 'Зои ждёт', text: 'Готова начать? Первый урок уже разблокирован.' },
  cheer: { alt: 'Зои радуется', text: 'Верно! Так держать.' },
  confused: { alt: 'Зои озадачена', text: 'Почти! Давай разберёмся, где оступились.' },
  shiver: { alt: 'Зои волнуется', text: 'Ой, не страшно — ошибки помогают учиться. Попробуем ещё раз?' },
  angry: { alt: 'Зои ворчит', text: 'Эй, роботы-зомби тоже хотят учиться!' },
  sleep: { alt: 'Зои уснула', text: 'Заскучала… а ты что не читаешь?' },
  sitting: { alt: 'Зои отдыхает', text: 'Присядь, передохни. Следующий урок — когда будешь готов.' },
  walking: { alt: 'Зои идёт вперёд', text: 'Идём вперёд — следующий шаг совсем рядом.' },
  lying: { alt: 'Зои лежит', text: 'Устала… но я горжусь твоим прогрессом!' },
  back: { alt: 'Зои смотрит на карту', text: 'Смотри на карту — после урока откроется следующий.' },
  neutral: { alt: 'Зои слушает', text: 'Я рядом, если понадобится подсказка.' }
};

const HERO_GREETINGS = {
  start: { pose: 'idle', text: 'Привет! Я Зои — ваш проводник. Выберите направление, а дальше пойдём по карте уроков вместе.' },
  returning: { pose: 'cheer', text: 'С возвращением! Твой прогресс на месте — продолжим с того места, где остановились?' },
  complete: { pose: 'lying', text: 'Весь трек пройден! Я и заслуженно устала — а ты молодец.' },
  idle: { pose: 'sleep', text: 'Скучаю… откроем урок и продвинемся дальше?' }
};

const heroImg = document.getElementById('mascotHeroImg');
const heroText = document.getElementById('mascotHeroText');
const heroBox = document.getElementById('mascotHero');
const trackCompanionImg = document.getElementById('trackCompanionImg');
const trackCompanionText = document.getElementById('trackCompanionText');

// Плавная смена позы с лёгким «подпрыгиванием»
function showPose(imgEl, pose) {
  if (!imgEl) return;
  const meta = MASCOT_POSES[pose] || MASCOT_POSES.idle;
  if (!imgEl.src.endsWith(MASCOT_IMG(pose))) {
    imgEl.src = MASCOT_IMG(pose);
    imgEl.alt = meta.alt;
  }
  imgEl.classList.remove('pop');
  void imgEl.offsetWidth;
  imgEl.classList.add('pop');
}

// Приветствие на первом экране, зависящее от прогресса
function renderHeroMascot() {
  if (!heroImg) return;
  const state = loadTrackState();
  const total = ALL_LESSONS.length;
  let key = 'start';

  if (state.done.length >= total && total > 0) key = 'complete';
  else if (state.done.length > 0) key = 'returning';

  const greeting = HERO_GREETINGS[key];
  showPose(heroImg, greeting.pose);
  heroText.textContent = greeting.text;
}

const heroClose = document.getElementById('mascotHeroClose');
if (heroClose && heroBox) {
  heroClose.addEventListener('click', () => {
    heroBox.hidden = true;
  });
}

// Спутник у карты: подсказка в зависимости от текущего урока
function renderTrackCompanion() {
  if (!trackCompanionImg) return;
  const state = loadTrackState();
  const total = ALL_LESSONS.length;
  const nextIndex = ALL_LESSONS.findIndex((lesson) => !state.done.includes(lesson.id));

  if (state.done.length >= total && total > 0) {
    showPose(trackCompanionImg, 'lying');
    trackCompanionText.textContent = 'Ты прошёл весь трек! Зои очень устала, но гордится тобой.';
    return;
  }

  if (state.done.length === 0) {
    showPose(trackCompanionImg, 'armsCrossed');
    trackCompanionText.textContent = 'Готова начать? Первый урок уже разблокирован — жми на него.';
    return;
  }

  showPose(trackCompanionImg, 'walking');
  trackCompanionText.textContent = 'Впереди урок ' + (nextIndex + 1) + ' из ' + total + '. Зои уже дождалась — продолжаем?';
}

refreshTrack();



