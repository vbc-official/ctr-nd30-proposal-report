import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "103",
  "slug": "ctr-nd30-proposal-report",
  "title": "Soạn thảo Tờ trình và Báo cáo tổng kết chuẩn thể thức hành chính",
  "description": "Soạn thảo Tờ trình xin phê duyệt chủ trương/ngân sách và Báo cáo tổng kết/định kỳ của doanh nghiệp theo chuẩn thể thức Nghị định 30/2020/NĐ-CP, đảm bảo lập luận thuyết phục và số liệu đối chiếu minh bạch.",
  "category": "Hợp đồng B2B & Hành chính Nghị định 30/2020",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Đơn vị lập & Cấp phê duyệt",
      "detail": "Tên phòng ban/bộ phận đề xuất và cá nhân/hội đồng có thẩm quyền duyệt."
    },
    {
      "field": "Loại văn bản & Chủ đề",
      "detail": "Tờ trình (xin duyệt gì) hoặc Báo cáo (tổng kết giai đoạn/vấn đề gì)."
    },
    {
      "field": "Số liệu & Căn cứ thực tế",
      "detail": "Báo giá, số liệu doanh thu/chi phí, KPI đạt được, tồn tại và nguyên nhân."
    },
    {
      "field": "Các phương án đề xuất (với Tờ trình)",
      "detail": "Ít nhất 1-2 phương án kèm ưu/nhược điểm, dự toán kinh phí và tiến độ."
    },
    {
      "field": "Kiến nghị cụ thể",
      "detail": "Nội dung mong muốn cấp trên phê duyệt hoặc chỉ đạo giải quyết."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định mục tiêu và đối tượng đọc văn bản",
      "actions": [
        "Làm rõ cấp phê duyệt cần thông tin gì để ra quyết định nhanh (ngân sách, ROI, rủi ro, thời gian).",
        "Thu thập đầy đủ tài liệu đính kèm làm căn cứ (bảng so sánh 3 báo giá, bảng KPI, biên bản hiện trường)."
      ]
    },
    {
      "stepTitle": "Thiết lập thể thức đầu trang Tờ trình / Báo cáo",
      "actions": [
        "Trình bày Quốc hiệu, Tiêu ngữ, Tên đơn vị lập và Số ký hiệu (ví dụ: 05/TTr-KD hoặc 05/BC-HCNS).",
        "Ghi tên loại văn bản 'TỜ TRÌNH' hoặc 'BÁO CÁO' (in hoa, đậm, căn giữa) và trích yếu nội dung ngay bên dưới."
      ]
    },
    {
      "stepTitle": "Xây dựng nội dung Tờ trình (hoặc Báo cáo) có cấu trúc logic",
      "actions": [
        "Đối với Tờ trình: (1) Sự cần thiết và Căn cứ thực hiện; (2) Nội dung phương án và Dự toán chi phí; (3) Đánh giá tác động/rủi ro; (4) Đề xuất và Kiến nghị.",
        "Đối với Báo cáo: (1) Kết quả thực hiện bằng số liệu định lượng; (2) Tồn tại, hạn chế và nguyên nhân; (3) Phương hướng, giải pháp kỳ tới; (4) Kiến nghị hỗ trợ."
      ]
    },
    {
      "stepTitle": "Thiết kế bảng biểu và khu vực Phê duyệt của lãnh đạo",
      "actions": [
        "Tóm tắt số liệu tài chính hoặc tiến độ bằng bảng biểu rõ ràng ngay trong phần nội dung chính.",
        "Với Tờ trình nội bộ, bổ sung khung 'Ý KIẾN PHÊ DUYỆT CỦA BAN GIÁM ĐỐC' ở cuối văn bản (hoặc trang riêng) gồm: Đồng ý / Không đồng ý / Ý kiến khác và chữ ký."
      ]
    },
    {
      "stepTitle": "Rà soát số liệu, tài liệu đính kèm và thể thức",
      "actions": [
        "Đối chiếu khớp số liệu giữa phần lời văn, bảng biểu và phụ lục đính kèm.",
        "Kiểm tra danh mục tài liệu gửi kèm (ví dụ: 'Kèm theo: 03 báo giá nhà cung cấp') và phần Nơi nhận."
      ]
    }
  ],
  "rules": [
    "Ký hiệu chuẩn: [Số]/TTr-[Mã bộ phận] đối với Tờ trình; [Số]/BC-[Mã bộ phận] đối với Báo cáo.",
    "Nguyên tắc 1 trang tóm tắt: Mọi Tờ trình dài trên 3 trang phải có bảng tóm tắt chi phí, lợi ích và kiến nghị ngay trang đầu.",
    "Báo cáo tổng kết phải tách bạch giữa số liệu 'Kế hoạch' vs 'Thực hiện' và tỷ lệ % hoàn thành."
  ],
  "pitfalls": [
    "Tờ trình viết chung chung, thiếu dự toán chi phí cụ thể hoặc không có phương án so sánh để lãnh đạo lựa chọn.",
    "Báo cáo chỉ liệt kê công việc đã làm mang tính cảm tính, thiếu số liệu đo lường KPI và phân tích nguyên nhân tồn tại.",
    "Quên ghi rõ danh mục hồ sơ đính kèm khiến bộ phận thẩm định/lưu trữ bị thiếu chứng từ."
  ],
  "checklist": [
    "Bản thảo Tờ trình hoặc Báo cáo đúng thể thức NĐ 30/2020/NĐ-CP.",
    "Bảng tổng hợp số liệu tài chính, KPI hoặc so sánh phương án rõ ràng.",
    "Khung phê duyệt (đối với Tờ trình) và danh mục tài liệu đính kèm đầy đủ.",
    "Chữ ký người lập/trình và Nơi nhận đúng quy trình lưu văn thư."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
