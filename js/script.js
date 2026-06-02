function toggleAccessibility() {
  const link = document.getElementById('themeStylesheet');
  if (!link) return;
  const current = link.getAttribute('href');
  if (current.includes('style-highcontrast.css')) {
    link.setAttribute('href', 'css/style.css');
    localStorage.setItem('theme', 'standard');
  } else {
    link.setAttribute('href', 'css/style-highcontrast.css');
    localStorage.setItem('theme', 'highcontrast');
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'highcontrast') {
    const link = document.getElementById('themeStylesheet');
    if (link) link.setAttribute('href', 'css/style-highcontrast.css');
  }
});
const users = {
  customer: { password: 'customer123', role: 'customer' },
  manager: { password: 'manager123', role: 'manager' }
};

function getAllUsers() {
  const customUsers = JSON.parse(localStorage.getItem('customUsers') || '{}');
  return { ...users, ...customUsers };
}

function login(event) {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const messageEl = document.getElementById('loginMessage');
  const allUsers = getAllUsers();
  if (allUsers[username] && allUsers[username].password === password) {
    localStorage.setItem('currentUser', JSON.stringify({ username, role: allUsers[username].role }));
    messageEl.textContent = 'Успешный вход. Добро пожаловать, ' + username + '!';
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 1000);
  } else {
    messageEl.textContent = 'Неверный логин или пароль';
  }
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.reload();
}

function displayUser() {
  const userStr = localStorage.getItem('currentUser');
  const userDisplay = document.getElementById('userDisplay');
  const logoutBtn = document.getElementById('logoutBtn');
  const userPanel = document.getElementById('userPanel');
  if (userStr && userDisplay) {
    const user = JSON.parse(userStr);
    const roleName = user.role === 'manager' ? 'Менеджер' : 'Клиент';
    userDisplay.textContent = user.username + ' — ' + roleName;
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (userPanel) userPanel.style.display = 'flex';
  } else {
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (userPanel) userPanel.style.display = 'none';
  }
}
const pageIndex = [
  { title: 'Главная', url: 'index.html', text: 'строительство частных домов преимущества новости энергоэффективность участок' },
  { title: 'О компании', url: 'about.html', text: 'компания миссия ценности история строительство индивидуальные дома' },
  { title: 'Услуги', url: 'services.html', text: 'проектирование строительство под ключ ремонт реконструкция ландшафтный дизайн материалы каркасный дом' },
  { title: 'Проектирование домов', url: 'services.html#service-design', text: 'архитектурный проект планировка смета участок требования заказчика' },
  { title: 'Строительство под ключ', url: 'services.html#service-build', text: 'фундамент коробка кровля инженерные сети отделка строительство' },
  { title: 'Реконструкция и ремонт', url: 'services.html#service-renovation', text: 'реконструкция ремонт утепление коммуникации перепланировка' },
  { title: 'Ландшафтный дизайн', url: 'services.html#service-landscape', text: 'ландшафт участок дорожки освещение озеленение терраса' },
  { title: 'Проекты', url: 'gallery.html', text: 'галерея проекты скандинавский дом семейный коттедж компактный дом' },
  { title: 'Скандинавский дом', url: 'gallery.html#project-scandinavian', text: 'скандинавский дом 120 газобетон терраса панорамные окна' },
  { title: 'Семейный коттедж', url: 'gallery.html#project-family', text: 'семейный коттедж 165 кирпич гараж кабинет кухня гостиная' },
  { title: 'Компактный дом', url: 'gallery.html#project-compact', text: 'компактный дом 85 каркасная технология быстрый срок строительства' },
  { title: 'Контакты', url: 'contact.html', text: 'контакты телефон email форма обратной связи сообщение' },
  { title: 'Вход', url: 'login.html', text: 'вход пользователь клиент менеджер роль пароль' },
  { title: 'Регистрация', url: 'register.html', text: 'регистрация создание учетной записи пользователь роль' },
  { title: 'Личный кабинет', url: 'profile.html', text: 'профиль фио дата рождения телефон email адрес участок' },
  { title: 'Панель менеджера', url: 'manager.html', text: 'заявки клиентов менеджер работа редактировать удалить статус' }
];

function performSearch() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const resultsContainer = document.getElementById('searchResults');
  resultsContainer.innerHTML = '';
  if (!query) return;
  const sections = document.querySelectorAll('article, .card');
  let results = [];
  sections.forEach((section) => {
    const text = section.textContent.toLowerCase();
    if (text.includes(query)) {
      const titleEl = section.querySelector('h2, h3');
      const title = titleEl ? titleEl.textContent : 'Найденный результат';
      results.push({ title, snippet: section.textContent.substring(0, 160) + '...' });
    }
  });
  pageIndex.forEach((page) => {
    if (page.text.toLowerCase().includes(query) || page.title.toLowerCase().includes(query)) {
      results.push({ title: page.title, snippet: 'Перейти на страницу сайта', url: page.url });
    }
  });

  if (results.length === 0) {
    resultsContainer.innerHTML = '<p>Ничего не найдено.</p>';
    return;
  }
  const ul = document.createElement('ul');
  results.forEach((res) => {
    const li = document.createElement('li');
    li.innerHTML = res.url
      ? `<strong><a href="${res.url}">${res.title}</a></strong>: ${res.snippet}`
      : `<strong>${res.title}</strong>: ${res.snippet}`;
    ul.appendChild(li);
  });
  resultsContainer.appendChild(ul);
}

function registerUser(event) {
  event.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  const role = document.getElementById('regRole').value;
  const messageEl = document.getElementById('registerMessage');

  if (username.length < 3 || password.length < 6) {
    messageEl.textContent = 'Логин должен быть не короче 3 символов, пароль — не короче 6 символов.';
    return;
  }

  const customUsers = JSON.parse(localStorage.getItem('customUsers') || '{}');
  const allUsers = getAllUsers();

  if (allUsers[username]) {
    messageEl.textContent = 'Пользователь с таким логином уже существует.';
    return;
  }

  customUsers[username] = { password, role };
  localStorage.setItem('customUsers', JSON.stringify(customUsers));
  messageEl.textContent = 'Учетная запись создана. Теперь можно войти на сайт.';
}



function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function getProfiles() {
  return JSON.parse(localStorage.getItem('profiles') || '{}');
}

function saveProfiles(profiles) {
  localStorage.setItem('profiles', JSON.stringify(profiles));
}

function loadProfile() {
  const user = getCurrentUser();
  if (!user) {
    const msg = document.getElementById('profileMessage');
    if (msg) msg.textContent = 'Для редактирования профиля необходимо войти на сайт.';
    return;
  }

  const profiles = getProfiles();
  const profile = profiles[user.username] || {};

  const fields = {
    profileFullName: 'fullName',
    profileBirthDate: 'birthDate',
    profilePhone: 'phone',
    profileEmail: 'email',
    profileCity: 'city',
    profileAddress: 'address',
    profileComment: 'comment'
  };

  Object.keys(fields).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = profile[fields[id]] || '';
  });
}

function saveProfile(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const message = document.getElementById('profileMessage');

  if (!user) {
    message.textContent = 'Профиль нельзя сохранить без входа на сайт.';
    return;
  }

  const profiles = getProfiles();
  profiles[user.username] = {
    fullName: document.getElementById('profileFullName').value.trim(),
    birthDate: document.getElementById('profileBirthDate').value,
    phone: document.getElementById('profilePhone').value.trim(),
    email: document.getElementById('profileEmail').value.trim(),
    city: document.getElementById('profileCity').value.trim(),
    address: document.getElementById('profileAddress').value.trim(),
    comment: document.getElementById('profileComment').value.trim()
  };

  saveProfiles(profiles);
  message.textContent = 'Профиль сохранен.';
}

function showManagerCabinetLink() {
  const user = getCurrentUser();
  const block = document.getElementById('managerCabinetLink');
  if (block && user && user.role === 'manager') {
    block.style.display = 'block';
  }
}

function getRequests() {
  return JSON.parse(localStorage.getItem('clientRequests') || '[]');
}

function saveRequests(requests) {
  localStorage.setItem('clientRequests', JSON.stringify(requests));
}

function submitRequest(event, serviceName) {
  event.preventDefault();

  const form = event.target;
  const message = form.parentElement.querySelector('.requestMessage') || document.getElementById('requestMessage');
  const name = form.querySelector('.requestName, #requestName').value.trim();
  const phone = form.querySelector('.requestPhone, #requestPhone').value.trim();
  const comment = form.querySelector('.requestComment, #requestComment').value.trim();

  const requests = getRequests();
  requests.push({
    id: Date.now(),
    service: serviceName,
    name,
    phone,
    comment,
    status: 'Новая',
    createdAt: new Date().toLocaleString('ru-RU')
  });

  saveRequests(requests);
  if (message) message.textContent = 'Заявка отправлена. Менеджер увидит её в панели заявок.';
  form.reset();
}

function renderManagerRequests() {
  const user = getCurrentUser();
  const accessMessage = document.getElementById('managerAccessMessage');
  const list = document.getElementById('requestsList');

  if (!list) return;

  if (!user || user.role !== 'manager') {
    accessMessage.textContent = 'Доступ разрешен только менеджеру. Войдите под учетной записью manager / manager123.';
    list.innerHTML = '';
    return;
  }

  const requests = getRequests();

  if (requests.length === 0) {
    list.innerHTML = '<p>Заявок пока нет.</p>';
    return;
  }

  list.innerHTML = requests.map((request) => `
    <div class="request-item" data-id="${request.id}">
      <p><strong>Услуга:</strong> ${request.service}</p>
      <p><strong>Клиент:</strong> ${request.name}</p>
      <p><strong>Телефон:</strong> ${request.phone}</p>
      <p><strong>Комментарий:</strong> ${request.comment}</p>
      <p><strong>Дата:</strong> ${request.createdAt}</p>
      <p><strong>Статус:</strong> <span class="status-badge">${request.status}</span></p>
      <div class="request-actions">
        <button class="btn small-btn" onclick="setRequestInProgress(${request.id})">Отправить в работу</button>
        <button class="btn small-btn" onclick="toggleEditRequest(${request.id})">Редактировать</button>
        <button class="btn small-btn" onclick="deleteRequest(${request.id})">Удалить</button>
      </div>
      <form class="manager-edit-form" id="edit-${request.id}" onsubmit="saveRequestEdit(event, ${request.id})">
        <label>ФИО клиента</label>
        <input type="text" id="editName-${request.id}" value="${request.name}">
        <label>Телефон</label>
        <input type="text" id="editPhone-${request.id}" value="${request.phone}">
        <label>Комментарий</label>
        <textarea id="editComment-${request.id}" rows="4">${request.comment}</textarea>
        <label>Статус</label>
        <select id="editStatus-${request.id}">
          <option value="Новая" ${request.status === 'Новая' ? 'selected' : ''}>Новая</option>
          <option value="В работе" ${request.status === 'В работе' ? 'selected' : ''}>В работе</option>
          <option value="Закрыта" ${request.status === 'Закрыта' ? 'selected' : ''}>Закрыта</option>
        </select>
        <button type="submit">Сохранить изменения</button>
      </form>
    </div>
  `).join('');
}

function setRequestInProgress(id) {
  const requests = getRequests().map((request) => {
    if (request.id === id) request.status = 'В работе';
    return request;
  });
  saveRequests(requests);
  renderManagerRequests();
}

function toggleEditRequest(id) {
  const form = document.getElementById(`edit-${id}`);
  if (form) {
    form.style.display = form.style.display === 'block' ? 'none' : 'block';
  }
}

function saveRequestEdit(event, id) {
  event.preventDefault();

  const requests = getRequests().map((request) => {
    if (request.id === id) {
      request.name = document.getElementById(`editName-${id}`).value.trim();
      request.phone = document.getElementById(`editPhone-${id}`).value.trim();
      request.comment = document.getElementById(`editComment-${id}`).value.trim();
      request.status = document.getElementById(`editStatus-${id}`).value;
    }
    return request;
  });

  saveRequests(requests);
  renderManagerRequests();
}

function deleteRequest(id) {
  const confirmed = confirm('Удалить заявку?');
  if (!confirmed) return;

  const requests = getRequests().filter((request) => request.id !== id);
  saveRequests(requests);
  renderManagerRequests();
}
