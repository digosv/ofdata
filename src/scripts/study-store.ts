// Fonte única de verdade para "aulas estudadas".
// Usada pelo botão dentro da aula E pela página de flashcards.
// Persistido em localStorage (some em modo privado / se limpar dados do site).

const STORAGE_KEY = 'ofdata:studied';

export function getStudied(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === 'string')
      : null;
  } catch {
    return null;
  }
}

export function setStudied(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(ids)]));
  } catch {
    /* storage bloqueado: ignora */
  }
}

export function isStudied(id: string): boolean {
  const studied = getStudied();
  return studied ? studied.includes(id) : false;
}

export function toggleStudied(id: string): boolean {
  const studied = new Set(getStudied() ?? []);
  if (studied.has(id)) {
    studied.delete(id);
  } else {
    studied.add(id);
  }
  setStudied([...studied]);
  return studied.has(id);
}
