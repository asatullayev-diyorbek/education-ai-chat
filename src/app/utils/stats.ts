export interface StudyStats {
  totalMessages: number;
  totalSessions: number;
  subjectTimes: Record<string, number>;
  dailyActivity: Record<string, number>;
  streak: number;
  lastStudied: string;
}

const STATS_KEY = "eduai_stats";

export const getStats = (): StudyStats => {
  try {
    const data = localStorage.getItem(STATS_KEY);
    return data
      ? JSON.parse(data)
      : {
          totalMessages: 0,
          totalSessions: 0,
          subjectTimes: {},
          dailyActivity: {},
          streak: 0,
          lastStudied: "",
        };
  } catch {
    return {
      totalMessages: 0,
      totalSessions: 0,
      subjectTimes: {},
      dailyActivity: {},
      streak: 0,
      lastStudied: "",
    };
  }
};

export const recordMessage = (subjectId: string) => {
  const stats = getStats();
  stats.totalMessages += 1;
  stats.subjectTimes[subjectId] = (stats.subjectTimes[subjectId] || 0) + 1;

  const today = new Date().toISOString().split("T")[0];
  stats.dailyActivity[today] = (stats.dailyActivity[today] || 0) + 1;

  const lastDate = stats.lastStudied ? stats.lastStudied.split("T")[0] : "";
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (lastDate === yesterday) {
    stats.streak += 1;
  } else if (lastDate !== today) {
    stats.streak = 1;
  }

  stats.lastStudied = new Date().toISOString();
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const recordSession = () => {
  const stats = getStats();
  stats.totalSessions += 1;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};
