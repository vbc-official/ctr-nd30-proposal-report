#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
