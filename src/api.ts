const API_BASE = '/api';

/* типи даних */
export type AnnouncementDto = {
  id: number;
  title: string;
  description: string;
  eventDate: string;
  posterUrl?: string | null;
  isRegistrationOpen: boolean;
  publicationStatus: 'Active' | 'Archived';
};

export type CouncilMemberDto = {
  id: number;
  fullName: string;
  position: string;
  avatarUrl?: string | null;
  telegramTag?: string | null;
  displayOrder: number;
};

export type PollDto = {
  id: number;
  title: string;
  questionText: string;
  optionsJson: string;
  isActive: boolean;
  totalVotes: number;
  results: Record<string, number>;
};

/* валідація полів */
export function validateRegistration(name: string, group: string, phone: string) {
  const errors: { name?: string; group?: string; phone?: string } = {};

  if (name.trim().length < 5 || !name.trim().includes(' ')) {
    errors.name = 'Введіть прізвище та ім’я (мінімум 2 слова)';
  }

  if (!/^[А-ЯІЇЄҐA-Z]{2,4}-\d{2,3}$/i.test(group.trim())) {
    errors.group = 'Введіть групу у форматі ХХХ-ХХХ (наприклад, РПЗ-413)';
  }

  const digits = phone.replace(/\D/g, '');
  const isPhone = digits.length >= 10 && digits.length <= 12;
  const isTg = /^@[a-zA-Z0-9_]{4,}$/.test(phone.trim());
  if (!isPhone && !isTg) {
    errors.phone = 'Введіть коректний номер телефону (0...) або @telegram';
  }

  return errors;
}

/* запити до БД */
export async function fetchAnnouncements(): Promise<AnnouncementDto[]> {
  const res = await fetch(`${API_BASE}/Announcements`);
  if (!res.ok) throw new Error('Не вдалося завантажити анонси');
  return res.json();
}

export async function fetchCouncilMembers(): Promise<CouncilMemberDto[]> {
  const res = await fetch(`${API_BASE}/CouncilMembers`);
  if (!res.ok) throw new Error('Не вдалося завантажити склад студради');
  return res.json();
}

export async function fetchPolls(): Promise<PollDto[]> {
  const res = await fetch(`${API_BASE}/Polls`);
  if (!res.ok) throw new Error('Не вдалося завантажити опитування');
  return res.json();
}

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
  if (!res.ok) throw new Error('Помилка під час надсилання заявки');
}

export async function sendProposal(payload: {
  ideaText: string;
  contactInfo?: string | null;
}) {
  const res = await fetch(`${API_BASE}/Proposals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Помилка під час надсилання пропозиції');
}

export async function sendVote(pollId: number, optionIndex: number) {
  const res = await fetch(`${API_BASE}/Polls/${pollId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(optionIndex),
  });
  if (!res.ok) throw new Error('Помилка під час збереження голосу');
}

export async function sendPollResponse(pollId: number, answers: Record<string, string>) {
  const res = await fetch(`${API_BASE}/Polls/${pollId}/responses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  });
  if (!res.ok) throw new Error('Помилка під час збереження відповідей анкети');
}