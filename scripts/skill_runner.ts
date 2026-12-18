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
  "id": "316",
  "slug": "fnb-travel-agency-tour-license",
  "title": "Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế",
  "description": "Hướng dẫn chi tiết điều kiện pháp lý, mức ký quỹ ngân hàng, bằng cấp người phụ trách kinh doanh lữ hành và bộ hồ sơ xin cấp Giấy phép kinh doanh dịch vụ lữ hành nội địa (tại Sở Du lịch) hoặc quốc tế (tại Cục Du lịch Quốc gia Việt Nam).",
  "category": "F&B, Nhà hàng, Khách sạn & Du lịch",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Phạm vi kinh doanh lữ hành",
      "detail": "Lữ hành nội địa, Lữ hành quốc tế Inbound (đón khách vào), Outbound (đưa khách ra nước ngoài) hoặc cả hai."
    },
    {
      "field": "Hồ sơ pháp nhân doanh nghiệp",
      "detail": "Giấy chứng nhận đăng ký doanh nghiệp có mã ngành 7912 (Điều hành tua du lịch) - lưu ý Hộ kinh doanh không được cấp phép lữ hành."
    },
    {
      "field": "Bằng cấp người phụ trách lữ hành",
      "detail": "Bằng tốt nghiệp Trung cấp/Cao đẳng/Đại học trở lên chuyên ngành về lữ hành hoặc bằng ngành khác kèm Chứng chỉ nghiệp vụ điều hành du lịch nội địa/quốc tế."
    },
    {
      "field": "Khả năng tài chính ký quỹ",
      "detail": "Ngân hàng thương mại dự kiến mở tài khoản phong tỏa ký quỹ kinh doanh dịch vụ lữ hành."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện loại hình doanh nghiệp và ngành nghề đăng ký",
      "actions": [
        "Đảm bảo tổ chức kinh doanh là Doanh nghiệp (TNHH, Cổ phần, DNTN) được thành lập hợp pháp và đã đăng ký mã ngành 7912 (Điều hành tua du lịch).",
        "Xác định rõ cơ quan cấp phép: Sở Du lịch / Sở VHTTDL cấp tỉnh đối với Lữ hành nội địa; Cục Du lịch Quốc gia Việt Nam (VNAT) đối với Lữ hành quốc tế."
      ]
    },
    {
      "stepTitle": "Thẩm định hồ sơ bằng cấp của Người phụ trách kinh doanh dịch vụ lữ hành",
      "actions": [
        "Đối với Lữ hành nội địa: Người phụ trách phải tốt nghiệp Trung cấp trở lên chuyên ngành về lữ hành (hoặc tốt nghiệp Trung cấp trở lên chuyên ngành khác + có Chứng chỉ nghiệp vụ điều hành du lịch nội địa).",
        "Đối với Lữ hành quốc tế: Người phụ trách phải tốt nghiệp Cao đẳng trở lên chuyên ngành về lữ hành (hoặc tốt nghiệp Cao đẳng trở lên chuyên ngành khác + có Chứng chỉ nghiệp vụ điều hành du lịch quốc tế); kiểm tra danh mục chuyên ngành được công nhận theo Thông tư 06/2017/TT-BVHTTDL và 13/2019/TT-BVHTTDL."
      ]
    },
    {
      "stepTitle": "Thực hiện ký quỹ tại Ngân hàng thương mại và nhận Giấy chứng nhận ký quỹ",
      "actions": [
        "Mở tài khoản ký quỹ bị phong tỏa tại ngân hàng thương mại hoạt động tại Việt Nam (được hưởng lãi suất tiền gửi theo thỏa thuận với ngân hàng).",
        "Nộp đúng số tiền ký quỹ theo quy định hiện hành của Luật Du lịch & Nghị định 168/2017/NĐ-CP: 100 triệu đồng (Nội địa), 250 triệu đồng (Quốc tế Inbound), 500 triệu đồng (Quốc tế Outbound hoặc cả Inbound & Outbound) - kiểm tra lại xem có chính sách hỗ trợ giảm tạm thời còn hiệu lực hay không."
      ]
    },
    {
      "stepTitle": "Soạn thảo và nộp bộ hồ sơ đề nghị cấp Giấy phép kinh doanh dịch vụ lữ hành",
      "actions": [
        "Chuẩn bị đủ 5 thành phần hồ sơ: Đơn đề nghị cấp phép (theo mẫu), Bản sao có chứng thực Giấy ĐKDN, Giấy chứng nhận ký quỹ bản chính, Bản sao có chứng thực quyết định bổ nhiệm/hợp đồng lao động của người phụ trách, Bản sao có chứng thực văn bằng/chứng chỉ của người phụ trách.",
        "Nộp hồ sơ trực tuyến qua Cổng dịch vụ công hoặc nộp trực tiếp; theo dõi xử lý trong thời hạn 10 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ."
      ]
    },
    {
      "stepTitle": "Nhận giấy phép, nộp lệ phí thẩm định và tuân thủ nghĩa vụ sau cấp phép",
      "actions": [
        "Nộp lệ phí thẩm định cấp giấy phép kinh doanh dịch vụ lữ hành theo Thông tư 33/2018/TT-BTC (và các thông tư điều chỉnh hiện hành).",
        "Thực hiện chế độ báo cáo thống kê định kỳ với cơ quan quản lý du lịch, mua bảo hiểm du lịch cho khách khi tổ chức tour và sử dụng hướng dẫn viên có thẻ hợp lệ."
      ]
    }
  ],
  "rules": [
    "Mức ký quỹ chuẩn theo Nghị định 168/2017/NĐ-CP: Nội địa = 100.000.000đ; Quốc tế Inbound = 250.000.000đ; Quốc tế Outbound hoặc cả hai = 500.000.000đ.",
    "Thời hạn giải quyết cấp phép theo Luật Du lịch: 10 ngày làm việc kể từ ngày cơ quan có thẩm quyền nhận được hồ sơ hợp lệ.",
    "Quy tắc văn bằng người phụ trách: Nếu bằng tốt nghiệp không ghi đúng tên chuyên ngành lữ hành nằm trong danh mục công nhận tại Thông tư 06/2017/TT-BVHTTDL & 13/2019/TT-BVHTTDL thì BẮT BUỘC phải có Chứng chỉ nghiệp vụ điều hành du lịch tương ứng."
  ],
  "pitfalls": [
    "Người phụ trách có bằng Đại học Quản trị Kinh doanh hoặc Ngoại ngữ nhưng quên học/thi lấy Chứng chỉ nghiệp vụ điều hành du lịch, dẫn đến bị trả hồ sơ.",
    "Giấy chứng nhận ký quỹ nộp bản photocopy thay vì bản chính, hoặc nội dung cam kết phong tỏa trên giấy xác nhận ngân hàng không đúng mẫu quy định.",
    "Tổ chức bán tour du lịch khi chưa có Giấy phép kinh doanh dịch vụ lữ hành (dù đã đăng ký mã ngành 7912 trên GPKD) dẫn đến bị xử phạt hành chính rất nặng theo Nghị định 45/2019/NĐ-CP."
  ],
  "checklist": [
    "Danh mục kiểm tra điều kiện cấp phép (Pháp nhân, Nhân sự phụ trách, Ký quỹ ngân hàng) cho từng loại hình lữ hành.",
    "Bộ hồ sơ mẫu đầy đủ theo Thông tư 06/2017/TT-BVHTTDL (Đơn đề nghị, Quyết định bổ nhiệm người phụ trách).",
    "Hướng dẫn thủ tục làm việc với Ngân hàng thương mại để lấy Giấy chứng nhận ký quỹ đúng chuẩn.",
    "Checklist nghĩa vụ tuân thủ sau cấp phép (Bảo hiểm du lịch, Thẻ HDV, Hợp đồng lữ hành, Báo cáo định kỳ)."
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
