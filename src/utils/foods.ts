export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  portion: string;
}

export const foods: Food[] = [
  { id: 'beshbarmak', name: 'Бешбармак', calories: 310, protein: 18, fat: 22, carbs: 12, portion: '100г' },
  { id: 'manty', name: 'Манты', calories: 220, protein: 12, fat: 10, carbs: 22, portion: '1 шт' },
  { id: 'samsa', name: 'Самса', calories: 280, protein: 10, fat: 16, carbs: 24, portion: '1 шт' },
  { id: 'plov', name: 'Плов', calories: 180, protein: 8, fat: 8, carbs: 20, portion: '100г' },
  { id: 'lagman', name: 'Лагман', calories: 140, protein: 8, fat: 5, carbs: 18, portion: '100г' },
  { id: 'shubat', name: 'Шубат', calories: 50, protein: 2, fat: 2, carbs: 5, portion: '100мл' },
  { id: 'kurt', name: 'Курт', calories: 360, protein: 25, fat: 20, carbs: 18, portion: '100г' },
  { id: 'baursak', name: 'Баурсак', calories: 320, protein: 6, fat: 14, carbs: 42, portion: '1 шт' },
  { id: 'kuurdak', name: 'Куырдак', calories: 250, protein: 15, fat: 18, carbs: 6, portion: '100г' },
  { id: 'kazy', name: 'Казы', calories: 400, protein: 20, fat: 35, carbs: 0, portion: '100г' },
  { id: 'nauryz', name: 'Наурыз коже', calories: 80, protein: 4, fat: 3, carbs: 10, portion: '100мл' },
  { id: 'shelpek', name: 'Шелпек', calories: 290, protein: 7, fat: 10, carbs: 44, portion: '1 шт' },
  { id: 'talkan', name: 'Талкан', calories: 350, protein: 12, fat: 5, carbs: 65, portion: '100г' },
  { id: 'irimshik', name: 'Иримшик', calories: 300, protein: 18, fat: 15, carbs: 25, portion: '100г' },
  { id: 'kumys', name: 'Кумыс', calories: 44, protein: 2, fat: 1, carbs: 5, portion: '100мл' },
];
