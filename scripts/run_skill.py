#!/usr/bin/env python3
"""Python runner and input validator for ctr-nd30-proposal-report."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
