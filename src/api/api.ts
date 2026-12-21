// базовий URL для всіх запитів до бекенд-API (за замовчуванням локальний ASP.NET Core на порту 5284)
const API_BASE = 'http://localhost:5284/api';

// тип даних анонсу або події, який повертає бекенд
export type AnnouncementDto = {
  id: number;
  title: string;
  description: string;
  eventDate: string;
  posterUrl?: string | null;
  isRegistrationOpen: boolean;
  publicationStatus: 'Active' | 'Archived';
};

// тип даних члена студентської ради
export type CouncilMemberDto = {
  id: number;
  fullName: string;
  position: string;
  avatarUrl?: string | null;
  telegramTag?: string | null;
  displayOrder: number;
};

// тип даних опитування разом із підсумками голосування
export type PollDto = {
  id: number;
  title: string;
  questionText: string;
  optionsJson: string;
  isActive: boolean;
  totalVotes: number;
  results: Record<string, number>;
};

// клієнтська валідація полів форми реєстрації (прізвище-ім'я-по батькові, група та контакт)
export function validateRegistration(name: string, group: string, phone: string) {
  const errors: { name?: string; group?: string; phone?: string } = {};

  // перевірка, що введено щонайменше три слова (прізвище, ім'я, по батькові)
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) {
    errors.name = 'Введіть ПІБ повністю (мінімум 3 слова: прізвище, ім’я, по батькові)';
  }

  // перевіряємо формат групи: 3 літери (кирилиця або латиниця), дефіс і 3 цифри
  if (!/^[А-ЯІЇЄҐA-Z]{3}-\d{3}$/i.test(group.trim())) {
    errors.group = 'Введіть групу у форматі ХХХ-ХХХ (наприклад, РПЗ-413)';
  }

  // приймаємо або 10-значний номер телефону з 0, або telegram-нікнейм через @
  const trimmedPhone = phone.trim();
  const digits = trimmedPhone.replace(/\D/g, '');
  const isPhone = /^0\d{9}$/.test(trimmedPhone) || (digits.length === 10 && digits.startsWith('0'));
  const isTg = /^@[a-zA-Z0-9_]{4,}$/.test(trimmedPhone);
  if (!isPhone && !isTg) {
    errors.phone = 'Введіть коректний номер телефону (10 цифр, починається з 0) або @telegram';
  }

  return errors;
}

// отримує список анонсів і подій із сервера
export async function fetchAnnouncements(): Promise<AnnouncementDto[]> {
  const res = await fetch(`${API_BASE}/Announcements`);
  if (!res.ok) throw new Error('Не вдалося завантажити анонси');
  return res.json();
}

// отримує склад студентської ради з сервера
export async function fetchCouncilMembers(): Promise<CouncilMemberDto[]> {
  const res = await fetch(`${API_BASE}/CouncilMembers`);
  if (!res.ok) throw new Error('Не вдалося завантажити склад студради');
  return res.json();
}

// отримує список опитувань та результатів голосувань
export async function fetchPolls(): Promise<PollDto[]> {
  const res = await fetch(`${API_BASE}/Polls`);
  if (!res.ok) throw new Error('Не вдалося завантажити опитування');
  return res.json();
}

// надсилає заявку студента на участь у події або волонтерській ініціативі
export async function sendApplication(payload: {
  announcementId: number;
  studentFullName: string;
  group: string;
  contact: string;
}) {
  const res = await fetch(`${API_BASE}/Applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || 'Помилка під час надсилання заявки');
  }

  return res.json().catch(() => null);
}

// надсилає студентську пропозицію, заявку на вступ або запитання у faq
export async function sendProposal(payload: {
  ideaText: string;
  contactInfo?: string | null;
}) {
  const res = await fetch(`${API_BASE}/Proposals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || 'Помилка під час надсилання пропозиції');
  }

  return res.json().catch(() => null);
}

// зберігає окремий голос за обраний варіант в опитуванні
export async function sendVote(pollId: number, optionIndex: number) {
  const res = await fetch(`${API_BASE}/Polls/${pollId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(optionIndex),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || 'Помилка під час збереження голосу');
  }

  return res.json().catch(() => null);
}

// зберігає повний набір відповідей на всі запитання анкети опитування
export async function sendPollResponse(pollId: number, answers: Record<string, string>) {
  const res = await fetch(`${API_BASE}/Polls/${pollId}/responses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || 'Помилка під час збереження відповідей анкети');
  }

  return res.json().catch(() => null);
}
