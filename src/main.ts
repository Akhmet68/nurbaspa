import './styles.css';
import { brand, branches, faq, portfolio, reviews, services, type Service } from './data/site';

type Order = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  service: string;
  fileName: string;
  copies: number;
  color: string;
  sides: string;
  format: string;
  comment: string;
  branch: string;
  contact: string;
  status: 'new' | 'in_progress' | 'ready' | 'done';
};

const ORDER_STORAGE_KEY = 'nurbaspaOrders';
const ADMIN_STORAGE_KEY = 'nurbaspaAdminContent';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root not found');

const formatPrice = (value: number) => new Intl.NumberFormat('ru-KZ').format(value) + ' ₸';
const getServiceById = (id: string): Service => services.find((service) => service.id === id) ?? services[0];
const getOrders = (): Order[] => JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) ?? '[]') as Order[];
const saveOrders = (orders: Order[]) => localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
const encode = (value: string) => encodeURIComponent(value.trim());

const serviceOptions = services
  .map((service) => `<option value="${service.id}">${service.name} — от ${formatPrice(service.price)}</option>`)
  .join('');

const branchOptions = branches.map((branch) => `<option value="${branch.id}">${branch.title}</option>`).join('');

app.innerHTML = `
  <header class="site-header" data-header>
    <div class="container header-grid">
      <a class="brand" href="#top" aria-label="NurBaspa home">
        <span class="brand-mark" aria-hidden="true">N</span>
        <span>${brand.name}</span>
      </a>

      <nav class="main-nav" data-nav aria-label="Основная навигация">
        <a href="#services">Услуги</a>
        <a href="#prices">Цены</a>
        <a href="#branches">Филиалы</a>
        <a href="#how">Как заказать</a>
        <a href="#reviews">Отзывы</a>
        <a href="#faq">FAQ</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <div class="header-actions">
        <button class="lang-toggle" type="button" data-lang-toggle aria-label="Сменить язык">KZ</button>
        <a class="button button-ghost hide-mobile" href="${brand.whatsappUrl}" target="_blank" rel="noopener">☏ WhatsApp</a>
        <a class="button button-primary" href="#order">Заказать печать →</a>
        <button class="menu-button" type="button" data-menu-button aria-expanded="false" aria-controls="mobile-menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero section" id="top">
      <div class="container hero-grid">
        <div class="hero-copy reveal">
          <span class="eyebrow">Полиграфия нового поколения в Астане</span>
          <h1>Печать, фото и полиграфия в Астане — быстро и качественно</h1>
          <p>Отправьте файл онлайн, выберите ближайший филиал и заберите готовый заказ без лишнего ожидания.</p>
          <div class="hero-actions">
            <a class="button button-primary button-large" href="#order">Отправить файл</a>
            <a class="button button-soft button-large" href="#services">Посмотреть услуги</a>
          </div>
          <ul class="trust-list" aria-label="Преимущества">
            <li>⚡ Быстро</li>
            <li>✅ Качественно</li>
            <li>📍 Удобные филиалы</li>
            <li>💬 Через WhatsApp</li>
          </ul>
        </div>

        <div class="hero-visual reveal" aria-label="Визуал NurBaspa">
          <div class="printer-card">
            <div class="paper-stack"><span></span><span></span><span></span></div>
            <div class="printer-body">
              <div class="printer-line"></div>
              <div class="printer-screen">Ready</div>
            </div>
            <div class="floating-card card-one">A4 / A3</div>
            <div class="floating-card card-two">Фото 3×4</div>
            <div class="floating-card card-three">Визитки</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section stats-strip" aria-label="Ключевые показатели">
      <div class="container stats-grid">
        <div><strong>3 сек</strong><span>понять услугу</span></div>
        <div><strong>14+</strong><span>основных услуг</span></div>
        <div><strong>Онлайн</strong><span>файл заранее</span></div>
        <div><strong>60 FPS</strong><span>лёгкий интерфейс</span></div>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container section-head reveal">
        <span class="eyebrow">Услуги</span>
        <h2>Всё для печати, документов и полиграфии</h2>
        <p>Карточки сразу показывают суть услуги, примерную цену и быстрый путь к заказу.</p>
      </div>
      <div class="container services-grid">
        ${services
          .map(
            (service) => `
              <article class="service-card reveal">
                <div class="service-icon" aria-hidden="true">${service.icon}</div>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <div class="service-bottom">
                  <span>от ${formatPrice(service.price)} / ${service.unit}</span>
                  <a href="#order" data-service-link="${service.id}">Заказать</a>
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    </section>

    <section class="section calculator-section" id="prices">
      <div class="container two-column">
        <div class="section-head reveal">
          <span class="eyebrow">Калькулятор</span>
          <h2>Посчитайте примерную стоимость за минуту</h2>
          <p>Расчёт работает локально в браузере, без тяжёлых библиотек и лишних запросов.</p>
          <ul class="check-list">
            <li>учитывает формат и цветность;</li>
            <li>добавляет переплёт и ламинирование;</li>
            <li>не блокирует основной поток.</li>
          </ul>
        </div>

        <form class="panel calculator" data-calculator aria-label="Калькулятор стоимости">
          <label>Услуга
            <select name="service">${serviceOptions}</select>
          </label>
          <div class="field-grid">
            <label>Формат
              <select name="format">
                <option value="1">A4</option>
                <option value="1.8">A3</option>
                <option value="3.6">A2</option>
                <option value="7.2">A1</option>
              </select>
            </label>
            <label>Цветность
              <select name="color">
                <option value="1">Ч/Б</option>
                <option value="3">Цветная</option>
              </select>
            </label>
          </div>
          <div class="field-grid">
            <label>Страницы
              <input name="pages" type="number" min="1" max="1000" value="10" inputmode="numeric" />
            </label>
            <label>Экземпляры
              <input name="copies" type="number" min="1" max="500" value="1" inputmode="numeric" />
            </label>
          </div>
          <div class="toggle-row" role="group" aria-label="Дополнительные услуги">
            <label class="checkbox"><input name="lamination" type="checkbox" /> Ламинирование</label>
            <label class="checkbox"><input name="binding" type="checkbox" /> Переплёт</label>
          </div>
          <output class="total" data-total>от 0 ₸</output>
          <a class="button button-primary button-full" href="#order">Оформить заказ</a>
          <p class="note">Сумма примерная. Точную цену менеджер подтвердит после просмотра файла.</p>
        </form>
      </div>
    </section>

    <section class="section" id="order">
      <div class="container two-column reverse-mobile">
        <form class="panel order-form reveal" data-order-form aria-label="Форма онлайн-заказа">
          <div class="form-title">
            <span class="eyebrow">Онлайн-заказ</span>
            <h2>Отправьте файл заранее</h2>
          </div>
          <label>Имя
            <input name="name" type="text" placeholder="Ваше имя" autocomplete="name" required />
          </label>
          <label>Телефон
            <input name="phone" type="tel" placeholder="+7 700 000 00 00" autocomplete="tel" required />
          </label>
          <label>Услуга
            <select name="service">${serviceOptions}</select>
          </label>
          <label class="file-field" data-file-field>
            <input name="file" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.ppt,.pptx,.xls,.xlsx" />
            <span data-file-label>Загрузить файл PDF, DOCX, JPG, PNG</span>
          </label>
          <div class="field-grid">
            <label>Количество
              <input name="copies" type="number" min="1" value="1" inputmode="numeric" />
            </label>
            <label>Формат
              <select name="format">
                <option>A4</option><option>A3</option><option>A2</option><option>A1</option>
              </select>
            </label>
          </div>
          <div class="field-grid">
            <label>Цветность
              <select name="color"><option>Чёрно-белая</option><option>Цветная</option></select>
            </label>
            <label>Стороны
              <select name="sides"><option>Односторонняя</option><option>Двусторонняя</option></select>
            </label>
          </div>
          <label>Филиал
            <select name="branch">${branchOptions}</select>
          </label>
          <label>Способ связи
            <select name="contact"><option>WhatsApp</option><option>Звонок</option></select>
          </label>
          <label>Комментарий
            <textarea name="comment" rows="4" placeholder="Например: распечатать 2 экземпляра, сделать переплёт, срочно до 15:00"></textarea>
          </label>
          <button class="button button-primary button-full" type="submit">Отправить заказ</button>
          <p class="form-message" data-form-message role="status" aria-live="polite"></p>
        </form>

        <div class="section-head reveal">
          <span class="eyebrow">Без очередей</span>
          <h2>Клиент отправляет файл — вы готовите заказ заранее</h2>
          <p>Форма сохраняет заявку в локальную админ-панель для прототипа. Для реального запуска подключите backend, CRM или Telegram/WhatsApp-уведомления.</p>
          <div class="success-preview">
            <strong>Ваш заказ принят</strong>
            <span>Мы скоро свяжемся с вами и уточним стоимость.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="branches">
      <div class="container section-head reveal">
        <span class="eyebrow">Филиалы</span>
        <h2>Выберите удобный филиал в Астане</h2>
        <p>Карту не грузим сразу: сначала показываем лёгкий placeholder и ссылку на 2ГИС.</p>
      </div>
      <div class="container branches-layout">
        <div class="branches-list">
          ${branches
            .map(
              (branch) => `
                <article class="branch-card reveal">
                  <h3>${branch.title}</h3>
                  <p>${branch.address}</p>
                  <span>${branch.workTime}</span>
                  <div class="card-actions">
                    <a class="button button-soft" href="${branch.routeUrl}" target="_blank" rel="noopener">Построить маршрут</a>
                    <a class="button button-ghost" href="${branch.whatsappUrl}" target="_blank" rel="noopener">WhatsApp</a>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
        <div class="map-placeholder reveal" data-map>
          <span>2ГИС карта</span>
          <p>Карта загружается только при появлении блока в зоне просмотра.</p>
          <a class="button button-primary" href="${brand.twoGisUrl}" target="_blank" rel="noopener">Открыть в 2ГИС</a>
        </div>
      </div>
    </section>

    <section class="section process-section" id="how">
      <div class="container section-head process-head reveal">
        <span class="eyebrow">Как это работает</span>
        <h2>4 простых шага от файла до готового заказа</h2>
      </div>
      <div class="container steps-grid process-steps">
        ${[
          ['01', '📄', 'Выберите услугу', 'Выберите нужный вид печати и дополнительные опции.'],
          ['02', '☁️', 'Загрузите файл или напишите в WhatsApp', 'Отправьте файл или опишите задачу — мы всё проверим.'],
          ['03', '🧮', 'Получите расчёт стоимости', 'Мы быстро рассчитаем стоимость и сроки выполнения.'],
          ['04', '📍', 'Заберите заказ в удобном филиале', 'Готовый заказ будет ждать вас в выбранном филиале.']
        ]
          .map(([number, icon, title, text]) => `
            <article class="step-card process-card reveal">
              <div class="step-topline">
                <span>${number}</span>
                <i aria-hidden="true">${icon}</i>
              </div>
              <h3>${title}</h3>
              <p>${text}</p>
            </article>
          `)
          .join('')}
      </div>
    </section>

    <section class="section why-section">
      <div class="container why-layout">
        <div class="section-head why-copy reveal">
          <span class="eyebrow">Почему выбирают нас</span>
          <h2>Сервис для студентов, офиса и бизнеса</h2>
          <p>Мы делаем печать простой и удобной, чтобы вы могли сосредоточиться на главном.</p>
          <div class="proof-row" aria-label="Ключевые преимущества NurBaspa">
            <div><b>✓</b><strong>Надёжность</strong><span>Работаем с 2017 года</span></div>
            <div><b>👥</b><strong>Тысячи клиентов</strong><span>Доверяют нам</span></div>
            <div><b>📍</b><strong>Филиалы в Астане</strong><span>Рядом с вами</span></div>
          </div>
        </div>
        <div class="benefits-grid premium-benefits">
          ${[
            ['⚡', 'Быстрая печать', 'Выполним в срок'],
            ['✦', 'Качественные материалы', 'Чёткая печать, яркие цвета'],
            ['🗂️', 'Помощь с файлом', 'Проверим и подготовим'],
            ['🏢', 'Удобные филиалы', 'Несколько точек в городе'],
            ['🎨', 'Цветная и ч/б печать', 'Любые форматы и тиражи'],
            ['⏱️', 'Срочные заказы', 'Выполним срочно']
          ]
            .map(([icon, title, text]) => `
              <article class="benefit reveal">
                <i aria-hidden="true">${icon}</i>
                <div><strong>${title}</strong><span>${text}</span></div>
              </article>
            `)
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" id="reviews">
      <div class="container section-head reveal">
        <span class="eyebrow">Отзывы</span>
        <h2>Коротко, честно и по делу</h2>
      </div>
      <div class="container review-grid">
        ${reviews
          .map(
            (review) => `
              <article class="review-card reveal">
                <div class="stars" aria-label="${review.rating} из 5">★★★★★</div>
                <p>“${review.text}”</p>
                <strong>${review.name}</strong>
              </article>
            `
          )
          .join('')}
      </div>
      <div class="container center-action">
        <a class="button button-soft" href="${brand.twoGisUrl}" target="_blank" rel="noopener">Посмотреть отзывы в 2ГИС</a>
      </div>
    </section>

    <section class="section" id="portfolio">
      <div class="container section-head reveal">
        <span class="eyebrow">Портфолио</span>
        <h2>Примеры работ без тяжёлой галереи</h2>
        <p>SVG-плейсхолдеры замените на реальные WebP/AVIF изображения с lazy loading.</p>
      </div>
      <div class="container gallery-grid">
        ${portfolio
          .map(
            (item, index) => `
              <figure class="gallery-item reveal">
                <div class="gallery-thumb" role="img" aria-label="${item}" data-index="${index + 1}"></div>
                <figcaption>${item}</figcaption>
              </figure>
            `
          )
          .join('')}
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container section-head reveal">
        <span class="eyebrow">FAQ</span>
        <h2>Ответы на частые вопросы</h2>
      </div>
      <div class="container faq-list">
        ${faq
          .map(
            ([question, answer]) => `
              <details class="faq-item reveal">
                <summary>${question}</summary>
                <p>${answer}</p>
              </details>
            `
          )
          .join('')}
      </div>
    </section>
  </main>

  <footer class="footer" id="contacts">
    <div class="container footer-grid">
      <div>
        <a class="brand footer-brand" href="#top"><span class="brand-mark">N</span><span>${brand.name}</span></a>
        <p>Печать, фото и полиграфия без очередей — отправьте файл онлайн и заберите готовый заказ.</p>
      </div>
      <div>
        <h3>Услуги</h3>
        <a href="#services">Документы</a>
        <a href="#services">Фото</a>
        <a href="#services">Полиграфия</a>
      </div>
      <div>
        <h3>Контакты</h3>
        <a href="${brand.whatsappUrl}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="${brand.twoGisUrl}" target="_blank" rel="noopener">2ГИС</a>
        <a href="${brand.instagramUrl}">Instagram</a>
      </div>
      <div>
        <h3>Документы</h3>
        <a href="#">Политика конфиденциальности</a>
        <a href="/admin.html">Админ-панель</a>
      </div>
    </div>
    <div class="container footer-bottom">© 2026 NurBaspa. Все права защищены.</div>
  </footer>

  <a class="mobile-order" href="#order">Заказать</a>
  <a class="whatsapp-float" href="${brand.whatsappUrl}" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">💬</a>
`;

function setupMobileMenu() {
  const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!button || !nav) return;

  const toggle = () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  };

  button.addEventListener('click', toggle);
  nav.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).tagName === 'A') {
      button.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
}

function setupServiceLinks() {
  const orderForm = document.querySelector<HTMLFormElement>('[data-order-form]');
  const serviceSelect = orderForm?.elements.namedItem('service') as HTMLSelectElement | null;
  document.querySelectorAll<HTMLAnchorElement>('[data-service-link]').forEach((link) => {
    link.addEventListener('click', () => {
      if (serviceSelect) serviceSelect.value = link.dataset.serviceLink ?? services[0].id;
    });
  });
}

function setupCalculator() {
  const form = document.querySelector<HTMLFormElement>('[data-calculator]');
  const output = document.querySelector<HTMLOutputElement>('[data-total]');
  if (!form || !output) return;

  let frame = 0;
  const readNumber = (name: string, fallback = 1) => {
    const field = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
    const value = Number(field?.value ?? fallback);
    return Number.isFinite(value) && value > 0 ? value : fallback;
  };

  const calculate = () => {
    const serviceField = form.elements.namedItem('service') as HTMLSelectElement;
    const service = getServiceById(serviceField.value);
    const pages = readNumber('pages');
    const copies = readNumber('copies');
    const format = readNumber('format');
    const color = readNumber('color');
    const lamination = (form.elements.namedItem('lamination') as HTMLInputElement).checked ? 300 : 0;
    const binding = (form.elements.namedItem('binding') as HTMLInputElement).checked ? 600 : 0;
    const base = service.category === 'print' ? service.price * pages * copies * format * color : service.price * copies;
    const total = Math.max(0, Math.round(base + lamination * copies + binding));
    output.value = `от ${formatPrice(total)}`;
  };

  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(calculate);
  };

  form.addEventListener('input', schedule, { passive: true });
  form.addEventListener('change', schedule);
  calculate();
}

function setupOrderForm() {
  const form = document.querySelector<HTMLFormElement>('[data-order-form]');
  const message = document.querySelector<HTMLParagraphElement>('[data-form-message]');
  const fileInput = form?.elements.namedItem('file') as HTMLInputElement | null;
  const fileLabel = document.querySelector<HTMLElement>('[data-file-label]');
  if (!form || !message) return;

  fileInput?.addEventListener('change', () => {
    const fileName = fileInput.files?.[0]?.name;
    if (fileLabel) fileLabel.textContent = fileName ? `Файл выбран: ${fileName}` : 'Загрузить файл PDF, DOCX, JPG, PNG';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();

    if (name.length < 2 || phone.length < 8) {
      message.textContent = 'Проверьте имя и телефон — менеджеру нужно связаться с вами.';
      message.dataset.type = 'error';
      return;
    }

    const service = getServiceById(String(data.get('service') ?? services[0].id));
    const branch = branches.find((item) => item.id === String(data.get('branch'))) ?? branches[0];
    const file = fileInput?.files?.[0];

    const order: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name,
      phone,
      service: service.name,
      fileName: file?.name ?? 'Файл не прикреплён',
      copies: Number(data.get('copies') ?? 1),
      color: String(data.get('color') ?? 'Чёрно-белая'),
      sides: String(data.get('sides') ?? 'Односторонняя'),
      format: String(data.get('format') ?? 'A4'),
      comment: String(data.get('comment') ?? '').trim(),
      branch: branch.title,
      contact: String(data.get('contact') ?? 'WhatsApp'),
      status: 'new'
    };

    saveOrders([order, ...getOrders()]);
    message.textContent = 'Ваш заказ принят, мы скоро свяжемся с вами.';
    message.dataset.type = 'success';

    const whatsappText = `Здравствуйте! Хочу оформить заказ в NurBaspa.%0AИмя: ${encode(order.name)}%0AТелефон: ${encode(order.phone)}%0AУслуга: ${encode(order.service)}%0AФормат: ${encode(order.format)}%0AКол-во: ${order.copies}%0AФилиал: ${encode(order.branch)}%0AКомментарий: ${encode(order.comment || '-')}`;
    const shouldOpenWhatsApp = order.contact === 'WhatsApp';
    if (shouldOpenWhatsApp) {
      window.open(`https://wa.me/77000000000?text=${whatsappText}`, '_blank', 'noopener');
    }

    form.reset();
    if (fileLabel) fileLabel.textContent = 'Загрузить файл PDF, DOCX, JPG, PNG';
  });
}

function setupLazyMap() {
  const map = document.querySelector<HTMLElement>('[data-map]');
  if (!map || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        map.classList.add('is-ready');
        currentObserver.disconnect();
      }
    },
    { rootMargin: '160px 0px' }
  );

  observer.observe(map);
}

function setupRevealAnimation() {
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupHeaderState() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  let frame = 0;

  const update = () => {
    frame = 0;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}

function setupThemeAndLanguage() {
  const button = document.querySelector<HTMLButtonElement>('[data-lang-toggle]');
  if (!button) return;
  const stored = localStorage.getItem('nurbaspaLang') ?? 'ru';
  button.textContent = stored.toUpperCase();

  button.addEventListener('click', () => {
    const next = button.textContent === 'RU' ? 'KZ' : 'RU';
    button.textContent = next;
    localStorage.setItem('nurbaspaLang', next.toLowerCase());
    button.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 140, easing: 'ease-out' });
  });

  const savedAdminContent = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (savedAdminContent) {
    document.documentElement.dataset.hasAdminContent = 'true';
  }
}

setupMobileMenu();
setupServiceLinks();
setupCalculator();
setupOrderForm();
setupLazyMap();
setupRevealAnimation();
setupHeaderState();
setupThemeAndLanguage();
