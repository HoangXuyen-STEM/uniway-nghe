import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

// Load all JSON files
const questions = JSON.parse(readFileSync('src/data/questions.json', 'utf8'));
const dimensions = JSON.parse(readFileSync('src/data/dimensions.json', 'utf8'));
const archetypesData = JSON.parse(readFileSync('src/data/archetypes.json', 'utf8'));
const majorsData = JSON.parse(readFileSync('src/data/majors.json', 'utf8'));
const catalog = JSON.parse(readFileSync('src/data/major_catalog.json', 'utf8'));

const catalogIds = new Set(catalog.majors.map(m => m.id));

const FORBIDDEN_STRINGS = [
  '% phù hợp',
  'trắc nghiệm Big Five',
  'bài đo Big Five',
  'trắc nghiệm tâm lý',
  'xác suất đỗ',
  'chắc đậu',
  'An toàn/Vừa tầm/Với cao'
];

describe('Data Integrity - Questions', () => {
  it('should have exactly 27 questions', () => {
    expect(questions.length).toBe(27);
  });

  it('should have unique IDs', () => {
    const ids = questions.map(q => q.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have correct sections (20 A, 4 B, 3 C)', () => {
    const secA = questions.filter(q => q.section === 'A');
    const secB = questions.filter(q => q.section === 'B');
    const secC = questions.filter(q => q.section === 'C');

    expect(secA.length).toBe(20);
    expect(secB.length).toBe(4);
    expect(secC.length).toBe(3);
  });

  it('should have exactly 4 questions per Big Five dimension in Section A', () => {
    const secA = questions.filter(q => q.section === 'A');
    ['O', 'C', 'E', 'A', 'S'].forEach(dim => {
      const dimQs = secA.filter(q => q.dimension === dim);
      expect(dimQs.length).toBe(4);
    });
  });

  it('should have exactly one reverse question per dimension with correct ID', () => {
    const secA = questions.filter(q => q.section === 'A');
    const reverseQs = secA.filter(q => q.reverse === true);
    expect(reverseQs.length).toBe(5);

    const reverseIds = reverseQs.map(q => q.id).sort();
    expect(reverseIds).toEqual(['a4', 'c4', 'e4', 'o4', 's4']);
  });

  it('should have Section A titles matching spec', () => {
    const expectedTitles = {
      o1: "Mình thích tìm hiểu những chủ đề lạ mà bạn bè ít ai quan tâm.",
      o2: "Mình hay tưởng tượng ra những thứ chưa tồn tại — sản phẩm, câu chuyện, cách làm mới.",
      o3: "Khi nghe một ý tưởng khác thường, phản ứng đầu tiên của mình là tò mò chứ không phải nghi ngờ.",
      o4: "Mình thấy thoải mái nhất khi mọi thứ quen thuộc, không thích thay đổi cách làm.",
      c1: "Khi đã đặt mục tiêu, mình theo đến cùng dù mất nhiều thời gian.",
      c2: "Mình thường lên kế hoạch trước khi bắt tay vào việc.",
      c3: "Góc học tập / tài liệu của mình được sắp xếp có trật tự riêng.",
      c4: "Mình hay để bài tập/công việc dồn đến sát hạn mới làm.",
      e1: "Ở chỗ đông người, mình thấy có năng lượng hơn là mệt.",
      e2: "Mình thường là người chủ động bắt chuyện, đề xuất ý kiến trong nhóm.",
      e3: "Mình thích thuyết trình hoặc kể chuyện trước lớp hơn là nộp bài viết.",
      e4: "Sau một ngày hoạt động nhóm, mình cần thời gian một mình để 'sạc pin'.",
      a1: "Mình dễ nhận ra khi ai đó buồn hay gặp khó khăn, và muốn giúp.",
      a2: "Trong tranh luận, mình cố hiểu góc nhìn của đối phương trước khi phản bác.",
      a3: "Mình thấy vui khi cả nhóm cùng thắng hơn là một mình nổi bật.",
      a4: "Mình ưu tiên việc của mình xong trước, việc người khác tính sau.",
      s1: "Trước kỳ thi hoặc sự kiện lớn, mình vẫn giữ được bình tĩnh.",
      s2: "Khi thất bại, mình buồn một lúc rồi nhanh chóng nghĩ cách làm lại.",
      s3: "Bị chê hoặc góp ý thẳng, mình tiếp nhận được mà không mất tinh thần lâu.",
      s4: "Mình hay lo lắng về những việc chưa xảy ra."
    };

    Object.entries(expectedTitles).forEach(([id, title]) => {
      const q = questions.find(x => x.id === id);
      expect(q).toBeDefined();
      expect(q.title).toBe(title);
    });
  });

  it('should have Section B titles, options and scores matching spec', () => {
    // Check f3 scores order
    const f3 = questions.find(q => q.id === 'f3');
    expect(f3).toBeDefined();
    const f3Scores = f3.options.map(o => o.score);
    expect(f3Scores).toEqual([0, 1, 3, 2]);

    // Check f4 scores order
    const f4 = questions.find(q => q.id === 'f4');
    expect(f4).toBeDefined();
    const f4Scores = f4.options.map(o => o.score);
    expect(f4Scores).toEqual([0, 1, 3, 2]);

    // Validate options content for f1-f4
    const f1 = questions.find(q => q.id === 'f1');
    expect(f1.options[0].text).toBe("Hơi hoang mang, mong có ai chỉ cách làm");
    expect(f1.options[1].text).toBe("Lo lo, nhưng sẽ tìm tài liệu mò dần");
    expect(f1.options[2].text).toBe("Thấy tò mò, muốn thử xem sao");
    expect(f1.options[3].text).toBe("Thích! Đề bài mở mới đáng làm");

    const f2 = questions.find(q => q.id === 'f2');
    expect(f2.options[0].text).toBe("Phần có mẫu sẵn, làm theo là được");
    expect(f2.options[1].text).toBe("Phần kỹ thuật rõ ràng, có đúng có sai");
    expect(f2.options[2].text).toBe("Phần đi nói chuyện với khách để hiểu họ cần gì");
    expect(f2.options[3].text).toBe("Phần khó nhất chưa ai biết giải");
  });

  it('should map c_dm option keys and lists of to_hop correctly', () => {
    const c_dm = questions.find(q => q.id === 'c_dm');
    expect(c_dm).toBeDefined();
    expect(c_dm.title).toBe('Đâu là khối thi dự kiến mạnh nhất của bạn?');
    
    const mapping = {
      'A00-A01': ['A00', 'A01'],
      'B00': ['B00'],
      'C00': ['C00'],
      'D01': ['D01'],
      'Khác': []
    };

    Object.entries(mapping).forEach(([key, to_hop]) => {
      const opt = c_dm.options.find(o => o.key === key);
      expect(opt).toBeDefined();
      expect(opt.to_hop).toEqual(to_hop);
    });
  });
});

describe('Data Integrity - Dimensions', () => {
  it('should have exactly 5 dimensions with correct standard names', () => {
    expect(dimensions.dimensions.length).toBe(5);
    const dims = dimensions.dimensions;
    expect(dims.find(d => d.id === 'O').name).toBe('Khám phá');
    expect(dims.find(d => d.id === 'C').name).toBe('Kỷ luật');
    expect(dims.find(d => d.id === 'E').name).toBe('Kết nối');
    expect(dims.find(d => d.id === 'A').name).toBe('Đồng hành');
    expect(dims.find(d => d.id === 'S').name).toBe('Vững vàng');
  });

  it('should not contain negative traits in descriptions', () => {
    dimensions.dimensions.forEach(d => {
      const desc = d.description.toLowerCase();
      expect(desc).not.toContain('yếu');
      expect(desc).not.toContain('tệ');
      expect(desc).not.toContain('kém');
    });
  });

  it('should have continuous and non-overlapping levels for open readiness (0-12)', () => {
    const levels = dimensions.fde.levels;
    expect(levels.length).toBe(3);

    // Sort by min
    const sortedLevels = [...levels].sort((a, b) => a.min - b.min);

    expect(sortedLevels[0].min).toBe(0);
    expect(sortedLevels[0].max).toBe(4);
    expect(sortedLevels[0].name).toBe('Đang khởi động');

    expect(sortedLevels[1].min).toBe(5);
    expect(sortedLevels[1].max).toBe(8);
    expect(sortedLevels[1].name).toBe('Sẵn sàng thử');

    expect(sortedLevels[2].min).toBe(9);
    expect(sortedLevels[2].max).toBe(12);
    expect(sortedLevels[2].name).toBe('Máu thực chiến');
  });

  it('should contain training advice and standard message on all levels', () => {
    dimensions.fde.levels.forEach(level => {
      expect(level.message).toContain('Kỹ năng giải bài toán mở là thứ luyện được, không phải bẩm sinh.');
    });
  });

  it('should not contain FDE or forward-deployed in display values', () => {
    // Keys like "fde" are fine, but in display name/message it shouldn't contain FDE (uppercase) or forward-deployed
    expect(dimensions.fde.name).not.toContain('FDE');
    expect(dimensions.fde.name).not.toContain('forward-deployed');
    dimensions.fde.levels.forEach(l => {
      expect(l.message).not.toContain('FDE');
      expect(l.message.toLowerCase()).not.toContain('forward-deployed');
    });
  });
});

describe('Data Integrity - Archetypes', () => {
  const mdSource = readFileSync('docs/UNIWAY_ARCHETYPES_CONTENT_V1.md', 'utf8');

  it('should have exactly 8 archetypes', () => {
    expect(archetypesData.archetypes.length).toBe(8);
  });

  it('should have unique IDs', () => {
    const ids = archetypesData.archetypes.map(a => a.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have all required fields', () => {
    archetypesData.archetypes.forEach(a => {
      expect(a.id).toBeDefined();
      expect(a.ten).toBeDefined();
      expect(a.icon).toBeDefined();
      expect(a.cap_troi).toBeDefined();
      expect(a.mo_ta_ngan).toBeDefined();
      expect(a.mo_ta_dai).toBeDefined();
      expect(a.the_manh_thoi_ai).toBeDefined();
      expect(a.nhom_nganh_goi_y).toBeDefined();
    });
  });

  it('should have hybrid, constant and sources properties', () => {
    expect(archetypesData.lai).toBeDefined();
    expect(archetypesData.lai.mo_ta_chung).toBeDefined();
    expect(archetypesData.dong_co_dinh).toBeDefined();
    expect(archetypesData.sources).toBeDefined();
  });

  it('should match md source text verbatim for critical descriptions', () => {
    expect(mdSource).toContain(archetypesData.lai.mo_ta_chung);
    expect(mdSource).toContain(archetypesData.dong_co_dinh);

    archetypesData.archetypes.forEach(a => {
      expect(mdSource).toContain(a.mo_ta_ngan);
      expect(mdSource).toContain(a.mo_ta_dai);
      expect(mdSource).toContain(a.the_manh_thoi_ai);
    });
  });

  it('should have nhom_nganh_goi_y matching canonical catalog, and no nganh-khac', () => {
    archetypesData.archetypes.forEach(a => {
      a.nhom_nganh_goi_y.forEach(mId => {
        expect(catalogIds.has(mId)).toBe(true);
        expect(mId).not.toBe('nganh-khac');
      });
    });
  });
});

describe('Data Integrity - Majors', () => {
  it('should have exactly 30 majors', () => {
    expect(majorsData.majors.length).toBe(30);
  });

  it('should have 30 unique major IDs, all present in catalog', () => {
    const ids = majorsData.majors.map(m => m.id);
    expect(new Set(ids).size).toBe(30);
    ids.forEach(id => expect(catalogIds.has(id)).toBe(true));
  });

  it('should have all 30 majors approved', () => {
    majorsData.majors.forEach(m => {
      expect(m.review_status).toBe('approved');
    });
  });

  it('should have updated_at formatted as YYYY-MM-DD and equals 2026-07-19', () => {
    majorsData.majors.forEach(m => {
      expect(m.updated_at).toBe('2026-07-19');
    });
  });

  it('should have sources and metadata blocks', () => {
    majorsData.majors.forEach(m => {
      expect(m.sources).toBeDefined();
      expect(Array.isArray(m.sources)).toBe(true);
      expect(m.reviewed_by).toBeDefined();
    });
  });

  it('should have ID and duong_chuyen_huong ID within catalog and no nganh-khac', () => {
    majorsData.majors.forEach(m => {
      expect(catalogIds.has(m.id)).toBe(true);
      expect(m.id).not.toBe('nganh-khac');
      m.duong_chuyen_huong.forEach(dId => {
        expect(catalogIds.has(dId)).toBe(true);
        expect(dId).not.toBe('nganh-khac');
      });
    });
  });
});

describe('Data Integrity - Forbidden Strings Check', () => {
  it('should not contain any forbidden strings in all 4 JSON files (case-insensitive)', () => {
    const files = [questions, dimensions, archetypesData, majorsData];
    files.forEach(f => {
      const content = JSON.stringify(f).toLowerCase();
      FORBIDDEN_STRINGS.forEach(str => {
        expect(content).not.toContain(str.toLowerCase());
      });
    });
  });
});
