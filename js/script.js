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

