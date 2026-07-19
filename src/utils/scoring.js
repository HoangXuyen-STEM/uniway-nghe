import dimensions from '../data/dimensions.json';

// SPEC 5.4: mức bài toán mở theo tổng điểm Phần B (0–12) — biên inclusive 0–4 / 5–8 / 9–12.
export const getOpenProblemLevel = (fdeScore) => {
  const levels = dimensions.fde?.levels || [];
  return levels.find(l => fdeScore >= l.min && fdeScore <= l.max) || null;
};

export const calculateScores = (answers, questions) => {
  const scores = {
    O: [], C: [], E: [], A: [], S: []
  };
  
  let fdeScore = 0;
  const context = {
    c_hp: null,
    c_kv: null,
    c_dm: []
  };

  Object.entries(answers).forEach(([qId, value]) => {
    const q = questions.find(q => q.id === qId);
    if (!q) return;

    if (q.section === 'A') {
      const finalValue = q.reverse ? 6 - value : value;
      if (scores[q.dimension]) {
        scores[q.dimension].push(finalValue);
      }
    } else if (q.section === 'B') {
      fdeScore += value;
    } else if (q.section === 'C') {
      if (qId === 'c_dm') {
        // Spec 5.3: lưu MẢNG mã tổ hợp của option được chọn ("A00-A01" → ["A00","A01"]).
        const opt = q.options.find(o => o.key === value);
        context.c_dm = opt ? opt.to_hop : [];
      } else {
        context[qId] = value;
      }
    }
  });

  const profile = {};
  ['O', 'C', 'E', 'A', 'S'].forEach(dim => {
    const values = scores[dim];
    if (values.length > 0) {
      const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
      profile[dim] = Math.round(((mean - 1) / 4) * 100);
    } else {
      profile[dim] = 0;
    }
  });

  return {
    profile,
    fdeScore,
    context
  };
};

// localStorage có thể bị chặn (chế độ riêng tư) — bọc try/catch để quiz vẫn chạy, chỉ mất resume.
const safeGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Bỏ qua: không có storage thì mất khả năng lưu, không làm hỏng phiên.
  }
};

const safeRemove = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // Bỏ qua.
  }
};

export const saveResult = (result) => {
  safeSet('uniway_result_v4', JSON.stringify({
    ...result,
    timestamp: new Date().toISOString()
  }));
};

export const loadResult = () => {
  const stored = safeGet('uniway_result_v4');
  try {
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const clearResult = () => {
  safeRemove('uniway_result_v4');
};

export const saveProgress = (answers) => {
  safeSet('uniway_progress_v4', JSON.stringify(answers));
};

export const loadProgress = () => {
  const stored = safeGet('uniway_progress_v4');
  try {
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export const clearProgress = () => {
  safeRemove('uniway_progress_v4');
};
