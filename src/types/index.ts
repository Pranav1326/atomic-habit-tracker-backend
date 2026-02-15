export interface Habit {
  id: string;
  name: string;
  description: string | null;
  color: string;
  created_at: Date;
  updated_at: Date;
}

export interface HabitEntry {
  id: string;
  habit_id: string;
  date: Date;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface DailySummary {
  date: Date;
  total_habits: number;
  completed_habits: number;
  is_clean_day: boolean;
  habits: Array<{
    id: string;
    name: string;
    color: string;
    completed: boolean;
  }>;
}