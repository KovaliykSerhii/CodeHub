export const currentUser = {
  id: 'u1',
  name: 'Serhii K.',
  username: 'SK',
  role: 'Full-stack розробник',
  skills: ['JavaScript', 'Python', 'React Native'],
  location: 'Kyiv, Ukraine',
  memberSince: 'Лютий 2023',
  reputation: 2547,
  answersCount: 152,
  questionsCount: 45,
  reach: '12.5k',
  badges: {
    gold: 5,
    silver: 50,
    bronze: 120
  },
  recentActivity: [
    { type: 'answer', title: 'Як усунути витік пам\'яті в Python?', votes: '+28', time: '2г тому' },
    { type: 'answer', title: 'Як виправити помилку білду React Native?', votes: '+8', time: '1д тому' },
    { type: 'question', title: 'Як налаштувати TypeScript path aliases у Vite?', votes: '+3', time: '5д тому' },
    { type: 'answer', title: 'Різниця між useEffect та useLayoutEffect у React?', votes: '+15', time: '1тж тому' },
    { type: 'question', title: 'Оптимізація SQL-запитів з кількома JOIN-ами', votes: '+12', time: '2тж тому' }
  ]
};

export const questions = [
  {
    id: 'q1',
    title: 'Як виправити помилку білду React Native?',
    description: 'Проблема виникає при спробі зібрати iOS білд після оновлення залежностей. Gradle показує помилку компіляції, але тільки на CI/CD середовищі.',
    votes: 15,
    answersCount: 1,
    views: 150,
    tags: ['react-native', 'javascript', 'ios'],
    author: { name: 'serhii_k', time: 'запитав 2г тому' }
  },
  {
    id: 'q2',
    title: 'Як усунути витік пам\'яті в Python?',
    description: 'Хочу зрозуміти, чому мій Python-скрипт поступово збільшує споживання RAM під час тривалої роботи. Профайлер показує зростання обсягу пам\'яті після кожного циклу обробки. Пробував виклик gc.collect() — не допомагає.',
    codeSnippet: 'import tracemalloc\ntracemalloc.start() # Вставте це на початок\nsnapshot = tracemalloc.take_snapshot()',
    votes: 42,
    answersCount: 3,
    views: 890,
    tags: ['python', 'memory', 'performance'],
    author: { name: 'olena_dev', time: 'запитала 5г тому' },
    answers: [
      {
        id: 'a1',
        isAccepted: true,
        votes: 28,
        content: 'Для виявлення витоків пам\'яті в Python рекомендую використати вбудовану бібліотеку tracemalloc (Python 3.4+). Запускайте її на початку скрипту та знімайте snapshot у ключових точках виконання для порівняння.',
        codeSnippet: 'top_stats = snapshot.statistics(\'lineno\')\nfor stat in top_stats[:3]: print(stat)',
        author: { name: 'serhii_k', time: 'відповів 2г тому' }
      },
      {
        id: 'a2',
        isAccepted: false,
        votes: 5,
        content: 'Ще один підхід — використовуйте контекстний менеджер (with) для роботи з файлами та з\'єднаннями БД. Це запобігає витокам, пов\'язаним із незакритими ресурсами.',
        author: { name: 'mykola_js', time: 'відповів 4г тому' }
      }
    ]
  },
  {
    id: 'q3',
    title: 'Різниця між useEffect та useLayoutEffect?',
    description: 'Коли саме слід використовувати useLayoutEffect замість useEffect? Потребую реальних прикладів де ця різниця критично важлива для роботи компоненту.',
    votes: 8,
    answersCount: 2,
    views: 320,
    tags: ['react', 'hooks'],
    author: { name: 'mykola_js', time: 'запитав 1д тому' }
  },
  {
    id: 'q4',
    title: 'Налаштування CI/CD pipeline для Node.js на GitHub Actions',
    description: 'Намагаюсь автоматизувати деплой свого Node.js додатку через GitHub Actions. Потрібна допомога з кешуванням залежностей та безпечним зберіганням секретів.',
    votes: 23,
    answersCount: 5,
    views: 560,
    tags: ['node.js', 'github-actions', 'ci-cd'],
    author: { name: 'ivan_devop', time: 'запитав 2д тому' }
  }
];

export const tipsForAsking = [
  'Обмежте питання одним конкретним завданням',
  'Поясніть що вже спробували та що очікувалось',
  'Вставте мінімальний відтворюваний приклад',
  'Додайте точні повідомлення про помилки',
  'Вкажіть версії мови та фреймворку'
];
