#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="316"
SKILL_SLUG="fnb-travel-agency-tour-license"
REPO_URL="https://github.com/vbc-official/fnb-travel-agency-tour-license.git"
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
  printf '  - %s: %s\n' "Phạm vi kinh doanh lữ hành" "Lữ hành nội địa, Lữ hành quốc tế Inbound (đón khách vào), Outbound (đưa khách ra nước ngoài) hoặc cả hai."
  printf '  - %s: %s\n' "Hồ sơ pháp nhân doanh nghiệp" "Giấy chứng nhận đăng ký doanh nghiệp có mã ngành 7912 (Điều hành tua du lịch) - lưu ý Hộ kinh doanh không được cấp phép lữ hành."
  printf '  - %s: %s\n' "Bằng cấp người phụ trách lữ hành" "Bằng tốt nghiệp Trung cấp/Cao đẳng/Đại học trở lên chuyên ngành về lữ hành hoặc bằng ngành khác kèm Chứng chỉ nghiệp vụ điều hành du lịch nội địa/quốc tế."
  printf '  - %s: %s\n' "Khả năng tài chính ký quỹ" "Ngân hàng thương mại dự kiến mở tài khoản phong tỏa ký quỹ kinh doanh dịch vụ lữ hành."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Danh mục kiểm tra điều kiện cấp phép (Pháp nhân, Nhân sự phụ trách, Ký quỹ ngân hàng) cho từng loại hình lữ hành."
  printf '%s\n' "2. [ ] Bộ hồ sơ mẫu đầy đủ theo Thông tư 06/2017/TT-BVHTTDL (Đơn đề nghị, Quyết định bổ nhiệm người phụ trách)."
  printf '%s\n' "3. [ ] Hướng dẫn thủ tục làm việc với Ngân hàng thương mại để lấy Giấy chứng nhận ký quỹ đúng chuẩn."
  printf '%s\n' "4. [ ] Checklist nghĩa vụ tuân thủ sau cấp phép (Bảo hiểm du lịch, Thẻ HDV, Hợp đồng lữ hành, Báo cáo định kỳ)."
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
