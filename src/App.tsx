import { useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  Search,
  Sparkles,
  X,
  CalendarDays,
  Star,
  Plus,
  Clock3,
  CircleUserRound,
  ClipboardCheck,
} from "lucide-react";
import { getFeature, getModule, modules, subjects, type Feature } from "./data";

const to = (m: string, f: string) => `/${m}/${f}`;
const readSubjects = () => {
  try {
    return JSON.parse(localStorage.getItem("kn-subjects") || "[]") as string[];
  } catch {
    return [];
  }
};
function App() {
  const [mobile, setMobile] = useState(false);
  const [prepOpen, setPrepOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();
  const active = loc.pathname.split("/")[1] || "home";
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brandmark">
            <GraduationCap size={19} />
          </span>
          <span>
            Навигатор знаний<small>KNOWLEDGE NAVIGATOR</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          aria-label="Открыть меню"
          onClick={() => setMobile((v) => !v)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          className={mobile ? "main-nav open" : "main-nav"}
          aria-label="Главная навигация"
        >
          {modules
            .filter((m) => m.id !== "personal")
            .map((m) =>
              m.id === "preparation" ? (
                <div className="nav-drop" key={m.id}>
                  <button
                    className={
                      active === "preparation" ? "nav-item current" : "nav-item"
                    }
                    onClick={() => setPrepOpen((v) => !v)}
                  >
                    {m.nav}
                    <ChevronDown size={14} />
                  </button>
                  {prepOpen && (
                    <div className="mega">
                      <div className="mega-title">
                        <BookOpen size={18} />
                        <span>
                          <b>Подготовка</b>
                          <small>Выберите следующий шаг</small>
                        </span>
                      </div>
                      <div className="mega-groups">
                        {[
                          ["Учебные ресурсы", "tutors,schools,courses,reviews"],
                          ["Персональная подготовка", "recommendations,plan"],
                          ["Мои занятия", "calendar,progress"],
                          ["Поступление и поддержка", "universities,wellbeing"],
                        ].map(([group, ids]) => (
                          <section key={group}>
                            <small>{group}</small>
                            {ids.split(",").map((id) => {
                              const f = getFeature("preparation", id)!;
                              return (
                                <Link
                                  key={id}
                                  to={to("preparation", id)}
                                  onClick={() => {
                                    setPrepOpen(false);
                                    setMobile(false);
                                  }}
                                >
                                  {f.title}
                                  <ChevronRight size={13} />
                                </Link>
                              );
                            })}
                          </section>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={m.id}
                  to={m.id === "home" ? "/" : `/${m.id}`}
                  onClick={() => setMobile(false)}
                  className={({ isActive }) =>
                    isActive ? "nav-item current" : "nav-item"
                  }
                >
                  {m.nav}
                </NavLink>
              ),
            )}
        </nav>
        <div className="top-actions">
          <button
            className="icon-btn notify"
            aria-label="Уведомления"
            onClick={() => navigate(to("personal", "notifications"))}
          >
            <Bell size={18} />
            <i />
          </button>
          <button
            className="user-trigger"
            onClick={() => setProfileOpen((v) => !v)}
            aria-expanded={profileOpen}
          >
            <span className="user-avatar">И</span>
            <span className="user-label">Мой кабинет</span>
            <ChevronDown size={14} />
          </button>
          {profileOpen && (
            <div className="profile-menu">
              <b>Личный кабинет</b>
              {getModule("personal")?.features.map((f) => (
                <Link
                  key={f.id}
                  to={to("personal", f.id)}
                  onClick={() => setProfileOpen(false)}
                >
                  {f.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:module" element={<ModuleLanding />} />
          <Route path="/:module/:feature" element={<FeatureRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Home() {
  const [selected, setSelected] = useState<string[]>(readSubjects());
  const toggle = (s: string) =>
    setSelected((v) => {
      const next = v.includes(s) ? v.filter((x) => x !== s) : [...v, s];
      localStorage.setItem("kn-subjects", JSON.stringify(next));
      return next;
    });
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> Найдите направление для каждого шага
          </span>
          <h1>
            Превратите учебную цель
            <br />
            <em>в последовательный прогресс</em>
          </h1>
          <p>
            Определите цель подготовки, найдите подходящих преподавателей и
            курсы и выберите комфортный темп.
          </p>
          <div className="hero-cta">
            <Link className="btn primary" to={to("assessment", "profile")}>
              Начать бесплатную диагностику <ArrowRight size={17} />
            </Link>
            <Link className="btn secondary" to={to("preparation", "tutors")}>
              Преподаватели
            </Link>
          </div>
          <div className="hero-trust">
            <div className="avatar-row">
              <span>И</span>
              <span>М</span>
              <span>А</span>
              <i>+</i>
            </div>
            <span>
              <b>Начните с метода, который подходит именно вам</b>
              <small>Ясная цель · ваш темп · уверенный прогресс</small>
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-a" />
          <div className="visual-orbit orbit-b" />
          <div className="floating-label label-top">
            <span className="label-tick">
              <Check size={15} />
            </span>
            <span>
              <b>План на неделю</b>
              <small>Поддерживайте свой учебный ритм</small>
            </span>
            <strong>4/5</strong>
          </div>
          <div className="visual-card">
            <div className="visual-card-head">
              <span className="book-badge">
                <BookOpen size={17} />
              </span>
              <span>Моё пространство подготовки</span>
              <span className="tiny-dots">•••</span>
            </div>
            <h3>Сегодня вы ближе к цели</h3>
            <div className="visual-progress">
              <span />
            </div>
            <div className="visual-progress-meta">
              <span>Занятия на этой неделе</span>
              <b>80%</b>
            </div>
            {[
              ["✓", "Математика · основы функций", "45 мин"],
              ["✓", "Английский · чтение", "30 мин"],
              ["○", "Русский · письменная практика", "Ожидает начала"],
            ].map(([symbol, title, time]) => (
              <div className="visual-task" key={title}>
                <span className={symbol === "✓" ? "task-done" : "task-pending"}>
                  {symbol}
                </span>
                <b>{title}</b>
                <small>{time}</small>
              </div>
            ))}
          </div>
          <div className="floating-label label-bottom">
            <span className="spark-round">✦</span>
            <span>
              <b>Вы сами задаёте свой план</b>
              <small>Меняйте приоритеты в любое время</small>
            </span>
          </div>
          <div className="visual-spark">✳</div>
        </div>
      </section>
      <section className="subject-section content-width">
        <div className="section-title">
          <div>
            <span className="eyebrow">
              Первый шаг к персональной подготовке
            </span>
            <h2>Какие предметы вы сдаёте?</h2>
            <p>
              Выбранные предметы сохранятся в профиле и помогут фильтровать
              ресурсы. Их можно изменить позже.
            </p>
          </div>
          <Link className="subtle-link" to={to("assessment", "profile")}>
            Заполнить профиль <ArrowRight size={15} />
          </Link>
        </div>
        <div className="subject-pills">
          {subjects.map((s, i) => (
            <button
              className={
                selected.includes(s) ? "subject-pill chosen" : "subject-pill"
              }
              onClick={() => toggle(s)}
              key={s}
            >
              <span>{["∑", "Я", "⚛", "⌘", "◈", "✿", "⌛", "◉", "A"][i]}</span>
              {s}
              {selected.includes(s) && <Check size={14} />}
            </button>
          ))}
        </div>
        <div className="selection-note" role="status">
          {selected.length
            ? `Выбрано ${selected.length} предметов: ${selected.join("、")}`
            : "Можно выбрать несколько предметов. Выбор сохранится на этом устройстве."}
        </div>
      </section>
      <section className="home-how">
        <div className="content-width">
          <div className="center-title">
            <span className="eyebrow">Понятный путь подготовки</span>
            <h2>От понимания своих целей к уверенному прогрессу</h2>
            <p>
              Составьте план с учётом вашей ситуации и разделите большую цель на
              выполнимые ежедневные шаги.
            </p>
          </div>
          <div className="steps-grid">
            {[
              [
                "01",
                "Определить цель",
                "Укажите предметы, целевые баллы и предпочтения в обучении.",
                "◎",
              ],
              [
                "02",
                "Выбрать ресурсы",
                "Найдите преподавателей, курсы и информацию о вузах по предметам и бюджету.",
                "✳",
              ],
              [
                "03",
                "Организовать занятия",
                "Составьте план, используйте календарь и отслеживайте прогресс.",
                "↗",
              ],
            ].map(([num, title, desc, symbol]) => (
              <article className="step-card" key={num}>
                <span className="step-symbol">{symbol}</span>
                <span className="step-index">{num} / 03</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link
                  to={
                    num === "01"
                      ? to("assessment", "profile")
                      : num === "02"
                        ? to("preparation", "tutors")
                        : to("preparation", "plan")
                  }
                >
                  Перейти к шагу <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="home-resources content-width">
        <div className="section-title">
          <div>
            <span className="eyebrow">Подготовка</span>
            <h2>Найдите подходящие учебные ресурсы</h2>
            <p>
              Ищите преподавателей, курсы и информацию о поступлении с учётом
              своих потребностей.
            </p>
          </div>
          <Link to="/preparation" className="subtle-link">
            Открыть раздел подготовки <ArrowRight size={15} />
          </Link>
        </div>
        <div className="resource-grid">
          {getModule("preparation")!
            .features.slice(0, 4)
            .map((f, i) => (
              <FeatureCard
                key={f.id}
                moduleId="preparation"
                feature={f}
                tone={i}
              />
            ))}
        </div>
      </section>
      <section className="home-bottom">
        <div className="bottom-inner">
          <div>
            <span className="eyebrow">Начните с простого разговора</span>
            <h2>Ваша цель заслуживает понятного плана.</h2>
            <p>Расскажите, что вас интересует, и определите следующий шаг.</p>
            <Link to={to("assessment", "test")} className="btn primary">
              Записаться на диагностику <ArrowRight size={16} />
            </Link>
          </div>
          <div className="bottom-art">
            <div>
              Учёба
              <br />с направлением
            </div>
            <span>✦</span>
          </div>
        </div>
      </section>
    </>
  );
}

function ModuleLanding() {
  const { module } = useParamsCompat();
  const data = getModule(module);
  if (!data) return <NotFound />;
  const Icon = data.icon;
  return (
    <PageShell module={data}>
      <div className="module-intro">
        <span className="module-icon">
          <Icon size={22} />
        </span>
        <div>
          <span className="eyebrow">{data.en}</span>
          <h2>{data.title}，Начните в своём темпе</h2>
          <p>{data.desc}</p>
        </div>
      </div>
      <div className="feature-grid">
        {data.features.map((f, i) => (
          <FeatureCard key={f.id} moduleId={data.id} feature={f} tone={i} />
        ))}
      </div>
    </PageShell>
  );
}

function FeatureRoute() {
  const { module, feature } = useParamsCompat();
  const m = getModule(module);
  const f = feature ? getFeature(module, feature) : undefined;
  if (!m || !f) return <NotFound />;
  return (
    <PageShell module={m} feature={f}>
      <FeatureContent moduleId={module} feature={f} />
    </PageShell>
  );
}
function useParamsCompat() {
  const location = useLocation();
  const bits = location.pathname.split("/").filter(Boolean);
  return { module: bits[0] || "home", feature: bits[1] };
}
function PageShell({
  module,
  feature,
  children,
}: {
  module: NonNullable<ReturnType<typeof getModule>>;
  feature?: Feature;
  children: React.ReactNode;
}) {
  return (
    <div className="page-wrap">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <ChevronRight size={13} />
        <Link to={module.id === "home" ? "/" : `/${module.id}`}>
          {module.title}
        </Link>
        {feature && (
          <>
            <ChevronRight size={13} />
            <span>{feature.title}</span>
          </>
        )}
      </div>
      <header className="page-head">
        <span className="eyebrow">{feature?.en || module.en}</span>
        <h1>{feature?.title || module.title}</h1>
        <p>{feature?.desc || module.desc}</p>
      </header>
      {children}
    </div>
  );
}
function FeatureCard({
  moduleId,
  feature,
  tone = 0,
}: {
  moduleId: string;
  feature: Feature;
  tone?: number;
}) {
  const Icon = feature.icon;
  return (
    <Link className="feature-card" to={to(moduleId, feature.id)}>
      <span className={`feature-icon tone-${tone % 5}`}>
        <Icon size={19} />
      </span>
      <span className="feature-card-text">
        <b>{feature.title}</b>
        <small>{feature.desc}</small>
      </span>
      <ArrowRight className="feature-arrow" size={17} />
    </Link>
  );
}

const tutors = [
  {
    name: "Анна Петрова",
    subject: "Математика",
    score: 4.9,
    price: 1800,
    exp: "6 лет преподавания",
    initial: "АП",
    color: "violet",
    desc: "Помогает разбирать сложные темы на понятные шаги решения.",
  },
  {
    name: "Михаил Соколов",
    subject: "Английский язык",
    score: 5,
    price: 2200,
    exp: "8 лет преподавания",
    initial: "МС",
    color: "orange",
    desc: "Сочетает чтение и экзаменационные стратегии для уверенного владения английским.",
  },
  {
    name: "Ирина Волкова",
    subject: "Русский язык",
    score: 4.8,
    price: 1600,
    exp: "5 лет преподавания",
    initial: "ИВ",
    color: "green",
    desc: "Помогает укрепить базу и постепенно развивать письменную речь.",
  },
  {
    name: "Дмитрий Орлов",
    subject: "Физика",
    score: 4.9,
    price: 2000,
    exp: "7 лет преподавания",
    initial: "ДО",
    color: "blue",
    desc: "Объясняет формулы на практических задачах и помогает выстроить целостное понимание физики.",
  },
];
function FeatureContent({
  moduleId,
  feature,
}: {
  moduleId: string;
  feature: Feature;
}) {
  if (moduleId === "preparation" && feature.id === "tutors")
    return <TutorsContent />;
  if (moduleId === "preparation" && feature.id === "universities")
    return <UniversitiesContent />;
  if (moduleId === "preparation" && feature.id === "calendar")
    return <CalendarContent />;
  if (moduleId === "assessment" && feature.id === "profile")
    return <ProfileContent />;
  if (moduleId === "assessment" && feature.id === "goals")
    return <GoalsContent />;
  if (moduleId === "assessment" && feature.id === "preferences")
    return <PreferencesContent />;
  if (moduleId === "assessment" && feature.id === "test")
    return <AssessmentContent />;
  if (moduleId === "preparation" && feature.id === "plan")
    return <PlanContent />;
  if (moduleId === "assessment" && feature.id === "report")
    return (
      <EmptyRecord
        kind="Отчёт об оценке"
        detail="Здесь появятся результаты после прохождения диагностики."
      />
    );
  if (moduleId === "assessment" && feature.id === "history")
    return (
      <EmptyRecord
        kind="История оценок"
        detail="Завершённых тестов пока нет. Запись на диагностику сама по себе не создаёт результат."
      />
    );
  if (moduleId === "membership") return <MembershipContent feature={feature} />;
  if (
    moduleId === "community" &&
    (feature.id === "consultation" || feature.id === "webinars")
  )
    return <BookingContent feature={feature} />;
  if (moduleId === "personal" && feature.id === "notifications")
    return <NotificationsContent />;
  if (moduleId === "personal" && feature.id === "favorites")
    return (
      <EmptyRecord
        kind="Избранное"
        detail="Сохраняйте преподавателей, курсы и вузы в избранное на страницах с подробностями."
      />
    );
  if (moduleId === "personal" && feature.id === "bookings")
    return (
      <EmptyRecord
        kind="Записи"
        detail="Здесь будут отображаться статусы заявок. Подключённых данных о записях пока нет."
      />
    );
  if (moduleId === "preparation" && feature.id === "wellbeing")
    return <WellbeingContent />;
  if (moduleId === "preparation" && feature.id === "progress")
    return <ProgressContent />;
  if (moduleId === "preparation" && feature.id === "reviews")
    return <ReviewsContent />;
  return <GenericContent moduleId={moduleId} feature={feature} />;
}

function TutorsContent() {
  const [sub, setSub] = useState("Все предметы");
  const [max, setMax] = useState(3000);
  const [minScore, setMinScore] = useState("Любой рейтинг");
  const result = tutors.filter(
    (t) =>
      (sub === "Все предметы" || t.subject === sub) &&
      t.price <= max &&
      (minScore === "Любой рейтинг" || t.score >= Number(minScore)),
  );
  return (
    <>
      <div className="filter-panel">
        <label>
          Предмет
          <select value={sub} onChange={(e) => setSub(e.target.value)}>
            <option>Все предметы</option>
            {subjects.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Рейтинг от
          <select
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
          >
            <option>Любой рейтинг</option>
            <option value="4.8">4.8 и выше</option>
            <option value="4.9">4.9 и выше</option>
          </select>
        </label>
        <label className="budget">
          Максимальная ставка <b>₽{max.toLocaleString()} / / час</b>
          <input
            type="range"
            min="1000"
            max="3000"
            step="100"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="result-line">
        Подходящие преподаватели <b>{result.length}</b>
        <button
          onClick={() => {
            setSub("Все предметы");
            setMinScore("Любой рейтинг");
            setMax(3000);
          }}
        >
          Сбросить фильтры
        </button>
      </div>
      {result.length ? (
        <div className="tutor-grid">
          {result.map((t) => (
            <article className="tutor-card" key={t.name}>
              <div className="tutor-top">
                <div className={`tutor-avatar ${t.color}`}>
                  {t.initial}
                  <i />
                </div>
                <span className="tag">{t.subject}</span>
              </div>
              <div className="rating">
                <Star size={15} fill="currentColor" />
                {t.score.toFixed(1)} <small>Демонстрационный рейтинг</small>
              </div>
              <h3>{t.name}</h3>
              <span className="muted">{t.exp}</span>
              <p>{t.desc}</p>
              <div className="tutor-foot">
                <b>
                  ₽{t.price.toLocaleString()} <small>/ / час</small>
                </b>
                <Link to="/personal/bookings">
                  Подробнее <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search />
          <b>Подходящие преподаватели не найдены</b>
          <span>Измените предмет, рейтинг или бюджет.</span>
          <button
            className="btn secondary"
            onClick={() => {
              setSub("Все предметы");
              setMinScore("Любой рейтинг");
              setMax(3000);
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </>
  );
}
function UniversitiesContent() {
  const [chosen, setChosen] = useState<string[]>(readSubjects());
  const [q, setQ] = useState("");
  const [note, setNote] = useState("");
  const schools = [
    {
      name: "Московский государственный университет",
      short: "МГУ",
      required: ["Математика", "Русский язык"],
      field: "Многопрофильный университет",
    },
    {
      name: "Национальный исследовательский университет «Высшая школа экономики»",
      short: "ВШЭ",
      required: ["Математика", "Английский язык"],
      field: "Экономика и общественные науки",
    },
    {
      name: "Санкт-Петербургский государственный университет",
      short: "СПбГУ",
      required: ["Русский язык", "История"],
      field: "Классический университет",
    },
    {
      name: "Московский физико-технический институт",
      short: "МФТИ",
      required: ["Математика", "Физика"],
      field: "Технический университет",
    },
    {
      name: "Московский государственный технический университет им. Н. Э. Баумана",
      short: "МГТУ",
      required: ["Математика", "Физика"],
      field: "Инженерное дело",
    },
    {
      name: "Российский университет дружбы народов",
      short: "РУДН",
      required: ["Русский язык", "Английский язык"],
      field: "Многопрофильный университет",
    },
  ];
  const filtered = schools.filter(
    (s) =>
      s.name.toLowerCase().includes(q.toLowerCase()) &&
      (!chosen.length || s.required.every((x) => chosen.includes(x))),
  );
  const toggle = (s: string) =>
    setChosen((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));
  return (
    <>
      <div className="search-line">
        <Search size={17} />
        <input
          aria-label="Поиск вузов"
          placeholder="Название вуза"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="subject-filter">
        <b>Выберите комбинацию экзаменационных предметов</b>
        <div>
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => toggle(s)}
              className={chosen.includes(s) ? "mini-pill active" : "mini-pill"}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          className="btn primary small"
          onClick={() =>
            setNote(
              chosen.length
                ? `По выбранным предметам ${chosen.join("、")} подобраны варианты. Список демонстрационный; проверяйте требования на официальном сайте вуза.`
                : "Выберите хотя бы один предмет.",
            )
          }
        >
          Найти подходящие направления
        </button>
        {note && <p role="status">{note}</p>}
      </div>
      <div className="university-grid">
        {filtered.map((s, i) => (
          <article className="university-card" key={s.name}>
            <div className="uni-monogram">{s.short}</div>
            <span className="eyebrow">{s.field}</span>
            <h3>{s.name}</h3>
            <p>Пример комбинации предметов</p>
            <div className="tags">
              {s.required.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <a
              href={
                [
                  "https://www.msu.ru/entrance/",
                  "https://www.hse.ru/ba/",
                  "https://abiturient.spbu.ru/",
                  "https://mipt.ru/education/",
                  "https://bmstu.ru/abitur",
                ][i % 5]
              }
              target="_blank"
              rel="noreferrer"
            >
              Официальная информация о поступлении ↗
            </a>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          <Search />
          <b>Подходящие демонстрационные вузы не найдены</b>
          <span>Измените запрос или комбинацию предметов.</span>
        </div>
      )}
    </>
  );
}

function ProfileContent() {
  const [picked, setPicked] = useState<string[]>(readSubjects());
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kn-profile") || "{}") as Record<
        string,
        string
      >;
    } catch {
      return {};
    }
  });
  const set = (key: string, value: string) => {
    setForm((v) => ({ ...v, [key]: value }));
    setSaved(false);
  };
  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        localStorage.setItem("kn-profile", JSON.stringify(form));
        localStorage.setItem("kn-subjects", JSON.stringify(picked));
        setSaved(true);
      }}
    >
      <div className="form-section-title">
        <span>01</span>
        <div>
          <h2>Основная информация</h2>
          <p>Эти данные помогут сформировать профиль подготовки.</p>
        </div>
      </div>
      <div className="form-grid">
        <label>
          Имя
          <input
            value={form.name || ""}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Введите имя"
          />
        </label>
        <label>
          Класс
          <select
            value={form.grade || ""}
            onChange={(e) => set("grade", e.target.value)}
          >
            <option value="">Выберите класс</option>
            {["8 класс", "9 класс", "10 класс", "11 класс", "Другое"].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        </label>
        <label>
          Тип экзамена
          <select
            value={form.exam || ""}
            onChange={(e) => set("exam", e.target.value)}
          >
            <option value="">Выберите</option>
            <option>ОГЭ</option>
            <option>ЕГЭ</option>
            <option>Пока не определился(лась)</option>
          </select>
        </label>
        <label>
          Предполагаемая дата экзамена
          <input
            type="date"
            value={form.date || ""}
            onChange={(e) => set("date", e.target.value)}
          />
        </label>
      </div>
      <fieldset className="form-fieldset">
        <legend>Предмет</legend>
        <div className="subject-pills compact">
          {subjects.map((s) => (
            <button
              type="button"
              className={
                picked.includes(s) ? "subject-pill chosen" : "subject-pill"
              }
              key={s}
              onClick={() =>
                setPicked((v) =>
                  v.includes(s) ? v.filter((x) => x !== s) : [...v, s],
                )
              }
            >
              {s}
              {picked.includes(s) && <Check size={14} />}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="form-actions">
        <button className="btn primary">
          Сохранить профиль <ArrowRight size={16} />
        </button>
        {saved && (
          <span className="inline-success" role="status">
            <Check size={15} />
            Сохранено на этом устройстве
          </span>
        )}
      </div>
      <p className="disclaimer">
        Это прототип. Данные хранятся только в браузере и не синхронизируются с
        аккаунтом или сервером.
      </p>
    </form>
  );
}
function AssessmentContent() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="two-col">
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="form-section-title">
          <span>Запись на диагностику</span>
          <div>
            <h2>Расскажите о своей подготовке</h2>
            <p>
              После отправки появится заявка на связь. Отчёт автоматически не
              создаётся.
            </p>
          </div>
        </div>
        <label className="field-label">
          Что вы хотите обсудить?
          <select required>
            <option value="">Выберите тему диагностики</option>
            <option>План подготовки и цели</option>
            <option>Проверка знаний по предмету</option>
            <option>Методы обучения и расписание</option>
          </select>
        </label>
        <label className="field-label">
          Дополнительная информация
          <textarea rows={4} placeholder="Опишите свою цель или трудности" />
        </label>
        <button className="btn primary">
          Отправить заявку на диагностику <ArrowRight size={16} />
        </button>
        {submitted && (
          <div className="notice warning" role="status">
            Заявка подтверждена только в интерфейсе. Для реальной записи нужно
            подключить сервер; сейчас команда её не получит.
          </div>
        )}
      </form>
      <aside className="info-panel">
        <span className="info-icon">
          <ClipboardCheck />
        </span>
        <h3>Диагностика поможет определить</h3>
        <ul>
          <li>цели и сроки подготовки</li>
          <li>предметы для особого внимания</li>
          <li>подходящий формат и темп обучения</li>
        </ul>
        <p>
          Отчёты и результаты появятся после получения реальных данных
          диагностики.
        </p>
      </aside>
    </div>
  );
}

function GoalsContent() {
  const [values, setValues] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem("kn-goals") || "{}") as Record<
        string,
        string
      >;
    } catch {
      return {};
    }
  });
  const [saved, setSaved] = useState(false);
  const update = (key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setSaved(false);
  };
  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        localStorage.setItem("kn-goals", JSON.stringify(values));
        setSaved(true);
      }}
    >
      <div className="form-section-title">
        <span>02</span>
        <div>
          <h2>Задайте цель подготовки</h2>
          <p>Цель можно изменить в любое время, она поможет составить план.</p>
        </div>
      </div>
      <div className="form-grid">
        <label>
          Целевой балл
          <input
            type="number"
            min="0"
            max="100"
            value={values.score || ""}
            onChange={(e) => update("score", e.target.value)}
            placeholder="Например, 85"
          />
        </label>
        <label>
          Целевой вуз
          <input
            value={values.university || ""}
            onChange={(e) => update("university", e.target.value)}
            placeholder="Можно заполнить позже"
          />
        </label>
        <label>
          Начало подготовки
          <input
            type="date"
            value={values.start || ""}
            onChange={(e) => update("start", e.target.value)}
          />
        </label>
        <label>
          Планируемое завершение
          <input
            type="date"
            value={values.end || ""}
            onChange={(e) => update("end", e.target.value)}
          />
        </label>
      </div>
      <label className="field-label">
        Другие цели или направления
        <textarea
          rows={3}
          value={values.note || ""}
          onChange={(e) => update("note", e.target.value)}
          placeholder="Например, предметы для улучшения или олимпиады"
        />
      </label>
      <button className="btn primary">
        Сохранить цель <ArrowRight size={15} />
      </button>
      {saved && (
        <span className="inline-success">
          <Check size={15} />
          Сохранено на этом устройстве
        </span>
      )}
    </form>
  );
}

function PreferencesContent() {
  const [values, setValues] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("kn-preferences") || "{}",
      ) as Record<string, string>;
    } catch {
      return {};
    }
  });
  const [saved, setSaved] = useState(false);
  const update = (key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setSaved(false);
  };
  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        localStorage.setItem("kn-preferences", JSON.stringify(values));
        setSaved(true);
      }}
    >
      <div className="form-section-title">
        <span>03</span>
        <div>
          <h2>Выберите удобный формат обучения</h2>
          <p>
            Предпочтения помогут фильтровать ресурсы. Их можно пропустить и
            искать вручную.
          </p>
        </div>
      </div>
      <div className="form-grid">
        <label>
          Формат занятий
          <select
            value={values.mode || ""}
            onChange={(e) => update("mode", e.target.value)}
          >
            <option value="">Пока не определился(лась)</option>
            <option>Индивидуально онлайн</option>
            <option>Очно</option>
            <option>Мини-группа</option>
            <option>Самостоятельно по записям</option>
          </select>
        </label>
        <label>
          Длительность занятия
          <select
            value={values.duration || ""}
            onChange={(e) => update("duration", e.target.value)}
          >
            <option value="">Пока не определился(лась)</option>
            <option>45 мин</option>
            <option>60 мин</option>
            <option>90 мин</option>
            <option>120 мин</option>
          </select>
        </label>
        <label>
          Частота занятий в неделю
          <select
            value={values.frequency || ""}
            onChange={(e) => update("frequency", e.target.value)}
          >
            <option value="">Пока не определился(лась)</option>
            <option>1 раз в неделю</option>
            <option>2 раза в неделю</option>
            <option>3 раза в неделю</option>
            <option>4 раза в неделю или чаще</option>
          </select>
        </label>
        <label>
          Удобное время
          <select
            value={values.time || ""}
            onChange={(e) => update("time", e.target.value)}
          >
            <option value="">Пока не определился(лась)</option>
            <option>Утро</option>
            <option>День</option>
            <option>Вечер</option>
            <option>Выходные</option>
          </select>
        </label>
        <label>
          Предпочтения к преподавателю
          <select
            value={values.teacher || ""}
            onChange={(e) => update("teacher", e.target.value)}
          >
            <option value="">Особых предпочтений нет</option>
            <option>Подробное объяснение основ</option>
            <option>Знание экзаменационных стратегий</option>
            <option>Терпеливый и гибкий подход</option>
          </select>
        </label>
        <label>
          Бюджет (₽ / час)
          <input
            type="number"
            min="0"
            value={values.budget || ""}
            onChange={(e) => update("budget", e.target.value)}
            placeholder="Укажите бюджет"
          />
        </label>
      </div>
      <button className="btn primary">
        Сохранить предпочтения <ArrowRight size={15} />
      </button>
      {saved && (
        <span className="inline-success">
          <Check size={15} />
          Сохранено на этом устройстве
        </span>
      )}
    </form>
  );
}

function PlanContent() {
  const defaults = [
    "Определить экзаменационные цели и свободное время",
    "Выбрать приоритеты на неделю",
    "Подобрать преподавателя или курс",
    "Еженедельно пересматривать план",
  ];
  const [done, setDone] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("kn-plan") || "[]") as string[];
    } catch {
      return [];
    }
  });
  const toggle = (item: string) =>
    setDone((current) => {
      const next = current.includes(item)
        ? current.filter((x) => x !== item)
        : [...current, item];
      localStorage.setItem("kn-plan", JSON.stringify(next));
      return next;
    });
  return (
    <div className="plan-workspace">
      <div className="notice warning">
        Это пример редактируемого плана. Для его автоматического составления
        нужны цели, результаты диагностики и серверные правила рекомендаций.
      </div>
      <div className="plan-progress">
        <span>Список задач на этот этап</span>
        <b>
          {done.length} / {defaults.length} задач выполнено
        </b>
        <div>
          <i style={{ width: `${(done.length / defaults.length) * 100}%` }} />
        </div>
      </div>
      <div className="plan-list">
        {defaults.map((item, index) => (
          <label
            className={
              done.includes(item) ? "plan-task completed" : "plan-task"
            }
            key={item}
          >
            <input
              type="checkbox"
              checked={done.includes(item)}
              onChange={() => toggle(item)}
            />
            <span className="plan-task-index">0{index + 1}</span>
            <span>{item}</span>
            <small>{index < 2 ? "Цели" : "Учебный план"}</small>
          </label>
        ))}
      </div>
      <Link className="btn secondary" to={to("preparation", "calendar")}>
        Открыть календарь <CalendarDays size={15} />
      </Link>
    </div>
  );
}
function MembershipContent({ feature }: { feature: Feature }) {
  const [interest, setInterest] = useState("");
  const isPlans = feature.id === "plans" || feature.id === "benefits";
  const plans = [
    {
      name: "Бесплатный доступ",
      price: "₽0",
      desc: "Знакомство с платформой и профилем подготовки",
      items: [
        "Профиль ученика и базовые предпочтения",
        "Просмотр преподавателей и вузов",
        "Базовое пространство для плана",
      ],
    },
    {
      name: "Старт",
      price: "₽490",
      desc: "Стабильный темп подготовки",
      items: [
        "Персональный план подготовки",
        "Поиск преподавателей по бюджету",
        "Отзывы и самооценка состояния",
      ],
    },
    {
      name: "Про",
      price: "₽1,290",
      desc: "Расширенная учебная поддержка",
      items: [
        "Приоритетный подбор",
        "Рекомендации вузов и расширенная аналитика",
        "Одна консультация психолога в месяц",
      ],
    },
  ];
  return (
    <>
      <div className="notice warning">
        <b>Демонстрация</b> Оплата и проверка прав аккаунта не подключены.
        Кнопки ниже только показывают интерфейс и не создают заказ или подписку.
      </div>
      {isPlans ? (
        <div className="plans-grid">
          {plans.map((p, i) => (
            <article
              className={i === 2 ? "plan-card featured" : "plan-card"}
              key={p.name}
            >
              <span className="eyebrow">
                {i === 0
                  ? "Доступно всегда"
                  : i === 1
                    ? "Для начала"
                    : "Расширенная поддержка"}
              </span>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <div className="plan-price">
                {p.price}
                <small>{i ? " / мес." : ""}</small>
              </div>
              <ul>
                {p.items.map((x) => (
                  <li key={x}>
                    <Check size={15} />
                    {x}
                  </li>
                ))}
              </ul>
              <button
                className={i === 2 ? "btn primary" : "btn secondary"}
                onClick={() => setInterest(p.name)}
              >
                {i === 0 ? "Посмотреть преимущества" : "Подробнее о тарифе"}{" "}
                <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="feature-panel">
          <div className="feature-panel-icon">
            <feature.icon size={22} />
          </div>
          <h2>{feature.title}</h2>
          <p>{feature.desc}</p>
          <div className="detail-list">
            {[
              "Проверить преимущества аккаунта",
              "Узнать, что входит в тариф",
              "Проверить статус и срок действия услуг",
            ].map((x) => (
              <div key={x}>
                <Check size={16} />
                {x}
              </div>
            ))}
          </div>
          <button
            className="btn secondary"
            onClick={() => setInterest("Интерес отмечен")}
          >
            Проверить преимущества <ArrowRight size={15} />
          </button>
        </div>
      )}
      {interest && (
        <p className="inline-success" role="status">
          <Check size={15} />
          {interest}：Отметка сохранена только на этой странице. Транзакция не
          совершалась.
        </p>
      )}
    </>
  );
}

function CalendarContent() {
  const [events, setEvents] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("kn-events") || "[]") as string[];
    } catch {
      return [];
    }
  });
  const [day, setDay] = useState("Среда");
  const add = () => {
    const next = [...events, `${day} · Повторение математики · 19:00`];
    setEvents(next);
    localStorage.setItem("kn-events", JSON.stringify(next));
  };
  const [reminder, setReminder] = useState(false);
  return (
    <>
      <div className="calendar-toolbar">
        <button className="btn secondary">‹ Предыдущая неделя</button>
        <b>Расписание на неделю</b>
        <button className="btn secondary">Следующая неделя ›</button>
        <button className="btn primary" onClick={add}>
          <Plus size={16} />
          Добавить занятие
        </button>
      </div>
      <div className="week-grid">
        {[
          "Понедельник",
          "Вторник",
          "Среда",
          "Четверг",
          "Пятница",
          "Суббота",
          "Воскресенье",
        ].map((d, i) => (
          <button
            onClick={() => setDay(d)}
            className={day === d ? "day-cell selected" : "day-cell"}
            key={d}
          >
            <small>{d}</small>
            <b>{15 + i}</b>
            {(i === 1 || i === 3 || i === 5) && (
              <span>
                • {i === 1 ? "Английский язык" : "Математика"}Повторение
              </span>
            )}
            {day === d && <i>Выбрано</i>}
          </button>
        ))}
      </div>
      <div className="day-detail">
        <h3>
          <CalendarDays size={18} />
          {day}Занятия на день
        </h3>
        {events
          .filter((x) => x.startsWith(day))
          .map((x, i) => (
            <div className="event-row" key={`${x}-${i}`}>
              <Clock3 size={16} />
              <span>{x.split(" · ").slice(1).join(" · ")}</span>
              <button
                onClick={() => {
                  const eventIndex = events.indexOf(x);
                  const n = events.filter((_, idx) => idx !== eventIndex);
                  setEvents(n);
                  localStorage.setItem("kn-events", JSON.stringify(n));
                }}
              >
                Удалить
              </button>
            </div>
          ))}
        {!events.some((x) => x.startsWith(day)) && (
          <p className="muted">На этот день вы ещё не добавили занятия.</p>
        )}
        <label className="switch-row">
          <input
            type="checkbox"
            checked={reminder}
            onChange={(e) => setReminder(e.target.checked)}
          />
          Включить напоминания браузера{" "}
          <small>
            Напоминания работают, только пока страница открыта и браузер
            разрешает уведомления.
          </small>
        </label>
      </div>
      <p className="disclaimer">
        Календарь хранится на этом устройстве. Синхронизация и системные
        уведомления требуют сервера.
      </p>
    </>
  );
}
function WellbeingContent() {
  const questions = [
    "Трудно ли вам справляться со стрессом из-за подготовки?",
    "Влияет ли стресс на сон или повседневную жизнь?",
    "Можете ли вы найти поддержку, когда возникают трудности?",
    "Мешает ли беспокойство о результате начать заниматься?",
    "Трудно ли вам в последнее время восстановить силы?",
  ];
  const [answers, setAnswers] = useState<number[]>(Array(5).fill(-1));
  const [show, setShow] = useState(false);
  return (
    <div className="form-card wellbeing">
      <div className="notice warning">
        Самооценка предназначена для самонаблюдения и не является медицинской
        диагностикой. Если дискомфорт сохраняется, обратитесь к взрослому,
        которому доверяете, или к специалисту.
      </div>
      <h2>Самооценка состояния во время подготовки</h2>
      <p>Выберите подходящий вариант. На любой вопрос можно не отвечать.</p>
      {questions.map((q, i) => (
        <fieldset className="rating-question" key={q}>
          <legend>
            {i + 1}. {q}
          </legend>
          <div>
            {["Почти никогда", "Иногда", "Часто", "Почти всегда"].map(
              (x, n) => (
                <label key={x}>
                  <input
                    type="radio"
                    name={`q${i}`}
                    checked={answers[i] === n}
                    onChange={() =>
                      setAnswers((v) => v.map((a, j) => (j === i ? n : a)))
                    }
                  />
                  {x}
                </label>
              ),
            )}
          </div>
        </fieldset>
      ))}
      <button className="btn primary" onClick={() => setShow(true)}>
        Получить совет по заботе о себе
      </button>
      {show && (
        <div className="notice success" role="status">
          Спасибо, что обратили внимание на своё состояние. Запланируйте отдых и
          поговорите с близким человеком. При необходимости узнайте о
          консультации специалиста.
        </div>
      )}
    </div>
  );
}
function ProgressContent() {
  return (
    <div className="stats-grid">
      {[
        ["Занятия по плану", "0 / 0", "Подтверждённых занятий пока нет"],
        [
          "Выполнение",
          "Нет данных",
          "Статистика появится после добавления занятий",
        ],
        [
          "Результаты этапа",
          "Нет результатов тестирования",
          "Нужны результаты диагностики",
        ],
      ].map(([t, v, d]) => (
        <article className="stat-card" key={t}>
          <span>{t}</span>
          <b>{v}</b>
          <small>{d}</small>
        </article>
      ))}
    </div>
  );
}
function ReviewsContent() {
  const [sent, setSent] = useState(false);
  return (
    <div className="two-col">
      <div className="empty-state">
        <Star />
        <b>Пока нет отзывов</b>
        <span>
          Отзывы появятся после подключения реальных преподавателей и курсов.
        </span>
      </div>
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <h2>Оставить отзыв</h2>
        <label className="field-label">
          О ком или о чём отзыв
          <input required placeholder="Преподаватель, школа или курс" />
        </label>
        <label className="field-label">
          Ваш отзыв
          <textarea required rows={3} />
        </label>
        <label className="field-label">
          Оценка
          <select>
            <option>Выберите</option>
            {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => (
              <option key={n}>{n} / 10</option>
            ))}
          </select>
        </label>
        <button className="btn primary">Оставить отзыв</button>
        {sent && (
          <p className="notice warning">
            Отзыв сохранён только на этой странице и не отправлен на сервер.
          </p>
        )}
      </form>
    </div>
  );
}

function GenericContent({
  moduleId,
  feature,
}: {
  moduleId: string;
  feature: Feature;
}) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [checked, setChecked] = useState<string[]>([]);
  const m = getModule(moduleId);
  const idx = m?.features.findIndex((x) => x.id === feature.id) || 0;
  const datasets: Record<string, string[]> = {
    tutors: [
      "Поиск преподавателей по предмету",
      "Фильтр по рейтингу и бюджету",
      "Карточки с описанием и стоимостью",
    ],
    schools: [
      "Каталог онлайн-школ",
      "Преподаватели и курсы школы",
      "Информация о партнёрских услугах",
    ],
    courses: [
      "Занятия онлайн",
      "Видеокурсы",
      "Мини-группа",
      "Тематическая практика",
    ],
    recommendations: [
      "Укажите цели и предпочтения",
      "Подберите ресурсы по доступным данным",
      "Обоснование рекомендаций использует реальные данные",
    ],
    plan: ["Цели этапа", "Еженедельные задачи", "Расписание занятий"],
    discussions: [
      "Вопросы и ответы по предметам",
      "Советы по подготовке",
      "Обмен учебными материалами",
    ],
    groups: [
      "Группы по экзаменационным предметам",
      "Условия вступления и преимущества подписки",
      "Ссылки на официальные группы ещё не подключены",
    ],
    library: [
      "Записи открытых лекций",
      "Темы прошедших лекций",
      "Открытых видеозаписей пока нет",
    ],
    parents: [
      "Как поддержать ребёнка во время подготовки",
      "Разговор о стрессе и поддержка",
      "Выбор предметов и вуза",
    ],
    information: [
      "Имя и фото профиля",
      "Контактные данные",
      "Настройки аккаунта",
    ],
    security: [
      "Способ входа",
      "Пароль и безопасность",
      "Рекомендации по защите аккаунта",
    ],
    settings: [
      "Язык интерфейса",
      "Настройки уведомлений",
      "Параметры конфиденциальности",
    ],
    addons: [
      "Индивидуальная консультация",
      "Тематическая проверка знаний",
      "Консультация по поступлению",
    ],
    orders: [
      "Номер и состав заказа",
      "Сумма и статус платежа",
      "Статус возврата",
    ],
  };
  const entries = datasets[feature.id] || [
    "Просмотр информации",
    "Управление настройками",
    "Информация об услуге",
  ];
  const showCards =
    (moduleId === "preparation" &&
      ["schools", "courses", "recommendations"].includes(feature.id)) ||
    (moduleId === "community" &&
      ["groups", "library", "parents", "discussions"].includes(feature.id));
  const save = () =>
    setState(
      "Изменения сохранены только на этой странице. Для постоянного хранения нужны аккаунт и сервер.",
    );
  return (
    <>
      {showCards && (
        <div className="filter-panel generic-filter">
          <label>
            Поиск
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Поиск${feature.title}`}
            />
          </label>
          <label>
            Категория
            <select>
              <option>Все категории</option>
              <option>Ресурсы для подготовки</option>
              <option>Учебная поддержка</option>
            </select>
          </label>
          <button className="btn secondary" onClick={() => setQuery("")}>
            Сбросить фильтры
          </button>
        </div>
      )}
      <div className={showCards ? "resource-list" : "detail-layout"}>
        {entries
          .filter((x) => x.includes(query) || !query)
          .map((text, i) => (
            <article
              className={showCards ? "resource-item" : "detail-card"}
              key={text}
            >
              <span className={`feature-icon tone-${(i + idx) % 5}`}>
                {i === 0 ? (
                  <feature.icon size={18} />
                ) : i === 1 ? (
                  <Check size={18} />
                ) : (
                  <BookOpen size={18} />
                )}
              </span>
              <div>
                <h3>{text}</h3>
                <p>
                  {feature.desc}
                  {moduleId === "membership" ? "，Правила уточняются." : ""}
                </p>
                {moduleId === "community" &&
                  feature.id === "groups" &&
                  i === 0 && (
                    <div className="tags">
                      {readSubjects().map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                      {!readSubjects().length && (
                        <span>Сначала выберите предметы</span>
                      )}
                    </div>
                  )}
              </div>
              {showCards && (
                <button
                  className="text-button"
                  onClick={() =>
                    setState(
                      `${text}：Показан прототип. Сервис пока не подключён.`,
                    )
                  }
                >
                  Подробнее <ArrowRight size={14} />
                </button>
              )}
            </article>
          ))}
      </div>
      {!showCards && moduleId !== "membership" && (
        <div className="form-card inline-settings">
          <h2>{feature.title}Настройки</h2>
          <p>{feature.desc}</p>
          <div className="form-grid">
            <label>
              Отображаемое имя
              <input placeholder="Введите значение" />
            </label>
            <label>
              Статус
              <select>
                <option>Выберите</option>
                <option>Включено</option>
                <option>Выключено</option>
              </select>
            </label>
          </div>
          <label className="check-line">
            <input
              type="checkbox"
              checked={checked.includes("confirm")}
              onChange={(e) => setChecked(e.target.checked ? ["confirm"] : [])}
            />
            Я ознакомился(-ась) с информацией
          </label>
          <button className="btn primary" onClick={save}>
            Сохранить настройки <ArrowRight size={15} />
          </button>
        </div>
      )}
      {state && (
        <div className="notice warning" role="status">
          {state}
        </div>
      )}
      <p className="disclaimer">
        Это интерфейсный прототип. Аккаунты, данные сервера и платежи не
        подключены.
      </p>
    </>
  );
}

function BookingContent({ feature }: { feature: Feature }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="two-col">
      <div className="info-panel">
        <span className="info-icon">
          <feature.icon />
        </span>
        <h2>{feature.title}</h2>
        <p>
          {feature.desc}Подготовьте вопросы. Команда согласует время и формат
          услуги.
        </p>
        <div className="detail-list">
          {[
            "Индивидуальная встреча онлайн",
            "Подготовьте вопросы заранее",
            "Время согласуется отдельно",
          ].map((x) => (
            <div key={x}>
              <Check size={16} />
              {x}
            </div>
          ))}
        </div>
        <b className="service-price">
          ₽1,000 <small>/ за встречу (демонстрационная цена)</small>
        </b>
      </div>
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <h2>Отправить заявку</h2>
        <div className="form-grid">
          <label>
            Имя
            <input required placeholder="Как к вам обращаться?" />
          </label>
          <label>
            Контактные данные
            <input
              required
              type="tel"
              placeholder="Телефон или электронная почта"
            />
          </label>
        </div>
        <label className="field-label">
          Что вы хотите обсудить?
          <textarea
            required
            rows={4}
            placeholder="Подготовка к экзаменам, выбор вуза, стресс…"
          />
        </label>
        <div className="form-grid">
          <label>
            Желаемая дата
            <input type="date" />
          </label>
          <label>
            Удобное время
            <select>
              <option>Пока не определился(лась)</option>
              <option>Утро</option>
              <option>День</option>
              <option>Вечер</option>
            </select>
          </label>
        </div>
        <button className="btn primary">
          Отправить заявку <ArrowRight size={16} />
        </button>
        {submitted && (
          <div className="notice warning" role="status">
            Заявка отмечена только в интерфейсе и не отправлена команде. Для
            реальной записи необходимо подключить сервер.
          </div>
        )}
      </form>
    </div>
  );
}
function NotificationsContent() {
  const [read, setRead] = useState(false);
  return (
    <div className="notifications-empty">
      <span>
        <Bell size={24} />
      </span>
      <h2>
        {read
          ? "Все уведомления отмечены как прочитанные"
          : "Новых сообщений пока нет"}
      </h2>
      <p>
        Здесь будут отображаться ответы по записям, напоминания о занятиях и
        новости сервиса.
      </p>
      <button className="btn secondary" onClick={() => setRead(true)}>
        Отметить всё как прочитанное
      </button>
    </div>
  );
}
function EmptyRecord({ kind, detail }: { kind: string; detail: string }) {
  return (
    <div className="empty-state large">
      <span>
        <CircleUserRound size={23} />
      </span>
      <b>Нет данных: {kind}</b>
      <p>{detail}</p>
    </div>
  );
}
function NotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>Страница не найдена</h1>
      <p>Вернитесь на главную и выберите нужный раздел.</p>
      <Link className="btn primary" to="/">
        На главную <ArrowRight size={15} />
      </Link>
    </div>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="brand">
        <span className="brandmark">
          <GraduationCap size={17} />
        </span>
        <span>
          Навигатор знаний<small>KNOWLEDGE NAVIGATOR</small>
        </span>
      </Link>
      <span>Пусть каждый шаг в учёбе ведёт к цели.</span>
      <nav>
        <Link to="/community/parents">Родителям</Link>
        <Link to="/home/faq">Частые вопросы</Link>
        <Link to="/home/contact">Связаться с нами</Link>
      </nav>
      <small>© 2026 Навигатор знаний · прототип для учеников</small>
    </footer>
  );
}

export default App;
