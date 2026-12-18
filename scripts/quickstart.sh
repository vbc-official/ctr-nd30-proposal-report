#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="103"
SKILL_SLUG="ctr-nd30-proposal-report"
REPO_URL="https://github.com/vbc-official/ctr-nd30-proposal-report.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Đơn vị lập & Cấp phê duyệt" "Tên phòng ban/bộ phận đề xuất và cá nhân/hội đồng có thẩm quyền duyệt."
  printf '  - %s: %s\n' "Loại văn bản & Chủ đề" "Tờ trình (xin duyệt gì) hoặc Báo cáo (tổng kết giai đoạn/vấn đề gì)."
  printf '  - %s: %s\n' "Số liệu & Căn cứ thực tế" "Báo giá, số liệu doanh thu/chi phí, KPI đạt được, tồn tại và nguyên nhân."
  printf '  - %s: %s\n' "Các phương án đề xuất (với Tờ trình)" "Ít nhất 1-2 phương án kèm ưu/nhược điểm, dự toán kinh phí và tiến độ."
  printf '  - %s: %s\n' "Kiến nghị cụ thể" "Nội dung mong muốn cấp trên phê duyệt hoặc chỉ đạo giải quyết."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản thảo Tờ trình hoặc Báo cáo đúng thể thức NĐ 30/2020/NĐ-CP."
  printf '%s\n' "2. [ ] Bảng tổng hợp số liệu tài chính, KPI hoặc so sánh phương án rõ ràng."
  printf '%s\n' "3. [ ] Khung phê duyệt (đối với Tờ trình) và danh mục tài liệu đính kèm đầy đủ."
  printf '%s\n' "4. [ ] Chữ ký người lập/trình và Nơi nhận đúng quy trình lưu văn thư."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
