import './styles.css';
import { services, branches } from './data/site';

type OrderStatus = 'new' | 'in_progress' | 'ready' | 'done';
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
  status: OrderStatus;
};

const ORDER_STORAGE_KEY = 'nurbaspaOrders';
const adminRoot = document.querySelector<HTMLDivElement>('#admin');
if (!adminRoot) throw new Error('Admin root not found');
const adminContainer = adminRoot;

const statusLabels: Record<OrderStatus, string> = {
  new: 'Новый',
  in_progress: 'В работе',
  ready: 'Готов',
  done: 'Выдан'
};

const getOrders = (): Order[] => JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) ?? '[]') as Order[];
const setOrders = (orders: Order[]) => localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
const dateFormat = new Intl.DateTimeFormat('ru-KZ', { dateStyle: 'medium', timeStyle: 'short' });

function render() {
  const orders = getOrders();
  adminContainer.innerHTML = `
    <main class="admin-shell" id="admin">
      <section class="admin-hero">
        <a class="brand" href="/"><span class="brand-mark">N</span><span>NurBaspa Admin</span></a>
        <h1>Заявки с сайта</h1>
        <p>Это лёгкая локальная админ-панель для MVP. Для реального бизнеса подключите серверную БД, авторизацию и уведомления.</p>
        <div class="admin-actions">
          <button class="button button-primary" type="button" data-export>Экспорт JSON</button>
          <button class="button button-soft" type="button" data-demo>Добавить демо-заявку</button>
          <button class="button button-ghost" type="button" data-clear>Очистить</button>
        </div>
      </section>

      <section class="admin-stats" aria-label="Статистика">
        <div><strong>${orders.length}</strong><span>всего заявок</span></div>
        <div><strong>${orders.filter((order) => order.status === 'new').length}</strong><span>новые</span></div>
        <div><strong>${orders.filter((order) => order.status === 'in_progress').length}</strong><span>в работе</span></div>
        <div><strong>${orders.filter((order) => order.status === 'ready').length}</strong><span>готовые</span></div>
      </section>

      <section class="admin-panel">
        ${orders.length === 0 ? '<p class="empty-state">Пока заявок нет. Отправьте тестовую заявку с главной страницы или нажмите “Добавить демо-заявку”.</p>' : ''}
        ${orders.map(renderOrder).join('')}
      </section>

      <section class="admin-panel admin-note">
        <h2>Редактируемые данные</h2>
        <p>Услуги, цены и филиалы сейчас лежат в <code>src/data/site.ts</code>. Это быстрее для старта и проще для SEO. В следующей версии можно вынести их в CMS или базу данных.</p>
        <div class="mini-grid">
          <div><strong>${services.length}</strong><span>услуг</span></div>
          <div><strong>${branches.length}</strong><span>филиала</span></div>
        </div>
      </section>
    </main>
  `;

  bindActions();
}

function renderOrder(order: Order) {
  const created = dateFormat.format(new Date(order.createdAt));
  return `
    <article class="order-card" data-order-id="${order.id}">
      <div class="order-topline">
        <div>
          <h2>${order.service}</h2>
          <span>${created}</span>
        </div>
        <label>Статус
          <select data-status>
            ${Object.entries(statusLabels).map(([value, label]) => `<option value="${value}" ${order.status === value ? 'selected' : ''}>${label}</option>`).join('')}
          </select>
        </label>
      </div>
      <dl class="order-details">
        <div><dt>Клиент</dt><dd>${order.name}</dd></div>
        <div><dt>Телефон</dt><dd>${order.phone}</dd></div>
        <div><dt>Файл</dt><dd>${order.fileName}</dd></div>
        <div><dt>Параметры</dt><dd>${order.format}, ${order.color}, ${order.sides}, ${order.copies} экз.</dd></div>
        <div><dt>Филиал</dt><dd>${order.branch}</dd></div>
        <div><dt>Связь</dt><dd>${order.contact}</dd></div>
      </dl>
      ${order.comment ? `<p class="order-comment">${order.comment}</p>` : ''}
    </article>
  `;
}

function bindActions() {
  document.querySelectorAll<HTMLSelectElement>('[data-status]').forEach((select) => {
    select.addEventListener('change', () => {
      const card = select.closest<HTMLElement>('[data-order-id]');
      if (!card) return;
      const orders = getOrders().map((order) => order.id === card.dataset.orderId ? { ...order, status: select.value as OrderStatus } : order);
      setOrders(orders);
      render();
    });
  });

  document.querySelector<HTMLButtonElement>('[data-clear]')?.addEventListener('click', () => {
    if (confirm('Очистить все заявки?')) {
      setOrders([]);
      render();
    }
  });

  document.querySelector<HTMLButtonElement>('[data-export]')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getOrders(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nurbaspa-orders-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  });

  document.querySelector<HTMLButtonElement>('[data-demo]')?.addEventListener('click', () => {
    const demo: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name: 'Тестовый клиент',
      phone: '+7 700 000 00 00',
      service: 'Распечатка документов',
      fileName: 'diplom.pdf',
      copies: 2,
      color: 'Чёрно-белая',
      sides: 'Двусторонняя',
      format: 'A4',
      comment: 'Сделать переплёт, нужно сегодня.',
      branch: 'NurBaspa — центр',
      contact: 'WhatsApp',
      status: 'new'
    };
    setOrders([demo, ...getOrders()]);
    render();
  });
}

render();
