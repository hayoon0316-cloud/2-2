/* ===== 2학년 2반 Static Data (from official school documents) ===== */

const CLASS_INFO = {
  grade: '2학년',
  className: '2반',
  fullName: '2학년 2반',
  year: 2026,
};

const PERIOD_TIMES = [
  { period: 1, time: '09:00' },
  { period: 2, time: '09:55' },
  { period: 3, time: '10:50' },
  { period: 4, time: '11:45' },
  { period: 5, time: '13:20' },
  { period: 6, time: '14:15' },
  { period: 7, time: '15:10' },
  { period: 8, time: '16:05' },
];

const DAY_LABELS = [
  { key: 'mon', label: '월', dateNum: 6 },
  { key: 'tue', label: '화', dateNum: 7 },
  { key: 'wed', label: '수', dateNum: 8 },
  { key: 'thu', label: '목', dateNum: 9 },
  { key: 'fri', label: '금', dateNum: 10 },
];

const SUBJECT_COLORS = {
  '기가A': { bg: '#2d3344', border: '#64748b', text: '#e2e8f0' },
  '기가B': { bg: '#2d3344', border: '#64748b', text: '#e2e8f0' },
  '도덕': { bg: '#0f3d3a', border: '#14b8a6', text: '#ccfbf1' },
  '영어B': { bg: '#7c2d12', border: '#fb923c', text: '#ffedd5' },
  '수학': { bg: '#78350f', border: '#fbbf24', text: '#fef3c7' },
  '과학A': { bg: '#14532d', border: '#4ade80', text: '#dcfce7' },
  '과학B': { bg: '#14532d', border: '#4ade80', text: '#dcfce7' },
  '스포': { bg: '#1e3a5f', border: '#60a5fa', text: '#dbeafe' },
  '체육': { bg: '#1e3a8a', border: '#93c5fd', text: '#dbeafe' },
  '역사': { bg: '#134e4a', border: '#2dd4bf', text: '#ccfbf1' },
  '한문': { bg: '#581c87', border: '#c084fc', text: '#f3e8ff' },
  '국어A': { bg: '#7f1d1d', border: '#f87171', text: '#fee2e2' },
  '국어B': { bg: '#7f1d1d', border: '#f87171', text: '#fee2e2' },
  '음악': { bg: '#4c1d95', border: '#a78bfa', text: '#ede9fe' },
  '진탐': { bg: '#713f12', border: '#fbbf24', text: '#fef3c7' },
};

const TIMETABLE = {
  mon: [
    { subject: '기가B', teacher: '조남' },
    { subject: '과학A', teacher: '이인' },
    { subject: '스포', teacher: '오현' },
    { subject: '영어B', teacher: '권지' },
    { subject: '수학', teacher: '박진' },
    { subject: '국어B', teacher: '이경' },
    null,
    null,
  ],
  tue: [
    { subject: '도덕', teacher: '김선' },
    { subject: '수학', teacher: '박진' },
    { subject: '진탐', teacher: '정길', changed: true },
    { subject: '진탐', teacher: '손미', changed: true },
    { subject: '기가A', teacher: '구자' },
    { subject: '국어B', teacher: '이경' },
    { subject: '음악', teacher: '김도' },
    null,
  ],
  wed: [
    { subject: '영어B', teacher: '정길' },
    { subject: '체육', teacher: '김준' },
    { subject: '역사', teacher: '이은' },
    { subject: '한문', teacher: '이현' },
    { subject: '도덕', teacher: '김선' },
    { subject: '과학A', teacher: '이인' },
    null,
    null,
  ],
  thu: [
    { subject: '수학', teacher: '박진' },
    { subject: '국어A', teacher: '김리' },
    { subject: '역사', teacher: '이은' },
    { subject: '체육', teacher: '이승' },
    { subject: '영어B', teacher: '권지' },
    { subject: '한문', teacher: '이현' },
    { subject: '음악', teacher: '김도', changed: true },
    null,
  ],
  fri: [
    { subject: '기가A', teacher: '구자' },
    { subject: '수학', teacher: '박진' },
    { subject: '과학B', teacher: '손미' },
    { subject: '체육', teacher: '이승' },
    { subject: '국어A', teacher: '김리' },
    { subject: '음악', teacher: '김도' },
    null,
    null,
  ],
};

const CALENDAR_EVENTS = {
  '2026-07-01': [{ text: '2차 지필평가', type: 'exam', highlight: true }],
  '2026-07-02': [{ text: '장애이해교육', type: 'event' }],
  '2026-07-04': [{ text: '토요휴업일', type: 'holiday' }],
  '2026-07-07': [{ text: '전문직업인특강', type: 'event' }],
  '2026-07-09': [{ text: '2학기 학급 자치회 정부회의', type: 'event' }],
  '2026-07-11': [{ text: '토요휴업일', type: 'holiday' }],
  '2026-07-13': [
    { text: '진로교육', type: 'event' },
    { text: '응급처치 및 심폐소생술 교육', type: 'event' },
  ],
  '2026-07-14': [{ text: '진로교육', type: 'event' }],
  '2026-07-15': [{ text: '진로교육', type: 'event' }],
  '2026-07-16': [{ text: '응급처치 및 심폐소생술 교육', type: 'event' }],
  '2026-07-17': [{ text: '제헌절', type: 'national', bar: true }],
  '2026-07-18': [{ text: '토요휴업일', type: 'holiday' }],
  '2026-07-21': [{ text: '방학식', type: 'event' }],
  '2026-07-22': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-23': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-24': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-25': [
    { text: '토요휴업일', type: 'holiday' },
    { text: '여름방학', type: 'vacation' },
  ],
  '2026-07-26': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-27': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-28': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-29': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-30': [{ text: '여름방학', type: 'vacation' }],
  '2026-07-31': [{ text: '여름방학', type: 'vacation' }],
};

const LUNCH_MENU = {
  '2026-07-01': {
    items: ['마스라카레', '탄두리돼지 구이', '과일샐러드 & 요거트드레싱', '배추김치', '미니 난'],
    kcal: 835.68,
    note: '수요일은 다먹는 날',
  },
  '2026-07-02': {
    items: ['병아리콩밥', '소고기 미역국', '묵은지 닭볶음', '계란말이&케첩', '배추김치', '축하케이크'],
    kcal: 759.7,
  },
  '2026-07-03': {
    items: ['전복솥밥', '김치콩나물국', 'LA갈비', '들기름나물', '섞박지', '자두'],
    kcal: 799.9,
  },
  '2026-07-06': {
    items: ['오곡발아 현미밥', '육개장', '노릇고등어구이', '짜장떡볶이', '깍두기', '참외'],
    kcal: 761.2,
  },
  '2026-07-07': {
    items: ['보리밥', '미소장국', '치킨내베(피자소스)', '큐브치즈샐러드', '배추김치', '통밀쿠키'],
    kcal: 828.9,
  },
  '2026-07-08': {
    items: ['들기름메밀/미니밥', '미니 단무지', '파채돈까스&오리엔탈 소스', '카다이프새우튀김', '망고', '이벤트츄러'],
    kcal: 753.3,
    note: '수요일은 다먹는 날',
  },
  '2026-07-09': {
    items: ['흑미밥', '소고기 장국', '갈비덮밥', '들깻잎전', '섞박지', '구운김'],
    kcal: 764.4,
  },
  '2026-07-10': {
    items: ['찹쌀밥', '두부 고추장찌개', '소불고기', '계란찜', '쪽파김치', '오렌지'],
    kcal: 791.3,
  },
  '2026-07-13': {
    items: ['강황밥', '팽이버섯된장국', '뼈없는 안동찜닭', '해파리&햄야채볶음', '쪽파김치/깍두기', '감자만두'],
    kcal: 734.9,
  },
  '2026-07-14': {
    items: ['귀리찹쌀', '참치 김치찌개', 'BBQ갈비', '고구마줄기 들깨 무침', '쪽파김치', '바나나'],
    kcal: 803.7,
  },
  '2026-07-15': {
    items: ['율무찹쌀', '닭다리 삼계탕', '흑깨감자전', '아삭이고추무침', '섞박지', '수박'],
    kcal: 799.9,
    note: '수요일은 다먹는 날',
  },
  '2026-07-16': {
    items: ['현미밥', '도토리묵국', '제육볶음', '고구마순볶음', '깍두기', '아이스슈'],
    kcal: 644.7,
  },
  '2026-07-17': {
    special: '대체공휴일',
    items: [],
    kcal: null,
  },
  '2026-07-20': {
    items: ['훈제오리볶음밥/미니밥', '어묵꼬치국', '불고기네모피자', '감자채볶음', '섞어채소절임/배추김치', '요플레시리얼'],
    kcal: 753.6,
  },
  '2026-07-21': {
    special: '방학식',
    message: '건강하고 즐거운 방학 보내세요~',
    items: [],
    kcal: null,
  },
  '2026-08-12': {
    special: '개학식',
    items: ['보리밥', '소고기 미역국', '매콤닭갈비', '어묵&야채볶음', '배추김치', '축하케이크'],
    kcal: 847.7,
    note: '수요일은 다먹는 날',
  },
  '2026-08-13': {
    items: ['칼슘찹쌀', '소고기 된장찌개', '콩나물무침', '스테이크', '섞박지', '체리'],
    kcal: 790.3,
  },
  '2026-08-14': {
    items: ['녹두닭죽/미니밥', '수제돈까스', '도토리묵', '무생채', '구운김'],
    kcal: 817.6,
  },
  '2026-08-17': {
    special: '대체공휴일',
    items: [],
    kcal: null,
  },
  '2026-08-18': {
    items: ['보리밥', '감자양파국', '데리야끼구이', '멸치견', '깍두기', '천도복숭아'],
    kcal: 799.8,
  },
  '2026-08-19': {
    items: ['김치볶음밥/미니밥', '맑은국', '떡볶이', '그린샐러드', '단무지', '김말이튀김'],
    kcal: 787.1,
    note: '수요일은 다먹는 날',
  },
  '2026-08-20': {
    items: ['클로렐라밥', '어묵국', '제육볶음', '들기름나물', '쪽파김치', '키위'],
    kcal: 784.7,
  },
  '2026-08-21': {
    items: ['밥', '고추무채국', '고사리나물', '떡갈비', '배추김치', '몬테크리스토샌드위치'],
    kcal: 972.1,
  },
  '2026-08-24': {
    items: ['검은콩밥', '버섯두부찌개', '돼지&콩나물볶음', '두부조림', '배추김치', '감자찜'],
    kcal: 774.4,
  },
  '2026-08-25': {
    items: ['찹쌀밥', '미소장국', '장어구이', '가지볶음', '쪽파김치', '과일푸딩'],
    kcal: 761.5,
  },
  '2026-08-26': {
    items: ['짜장밥', '탕수육', '게살샐러드', '깍두기', '만두'],
    kcal: 900.7,
    note: '수요일은 다먹는 날',
  },
  '2026-08-27': {
    items: ['잡곡밥', '계란국', '함박스테이크', '리코타치즈샐러드', '쪽파김치', '사과'],
    kcal: 767.4,
  },
  '2026-08-28': {
    items: ['홍미밥', '미니 초계국수', '육전', '오이부추무침', '백김치', '메이플피칸파이'],
    kcal: 855.7,
  },
  '2026-08-31': {
    items: ['보리밥', '에그타르트', '순두부찌개', '치즈돈까스', '쪽파김치', '과일샐러드'],
    kcal: 813.1,
  },
};

const DEFAULT_ASSESSMENTS = [
  {
    id: 'default-1',
    subject: '국어',
    title: '독서 감상문',
    deadline: '2026-07-10',
    description: '지정 도서 1권 읽고 800자 이상 감상문 작성',
    completed: false,
  },
  {
    id: 'default-2',
    subject: '영어',
    title: 'English Speech',
    deadline: '2026-07-15',
    description: '3분 이내 영어 스피치 발표 (주제: My Future Dream)',
    completed: false,
  },
  {
    id: 'default-3',
    subject: '과학',
    title: '식물 성장 관찰 보고서',
    deadline: '2026-07-22',
    description: '4주간 성장 과정 관찰 및 사진 첨부 보고서',
    completed: false,
  },
];
