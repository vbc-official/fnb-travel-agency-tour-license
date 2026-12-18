# Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế

> **Nhóm chuyên môn:** F&B, Nhà hàng, Khách sạn & Du lịch | **Kho độc lập:** `vbc-official/fnb-travel-agency-tour-license` | **Giấy phép:** MIT

Hướng dẫn chi tiết điều kiện pháp lý, mức ký quỹ ngân hàng, bằng cấp người phụ trách kinh doanh lữ hành và bộ hồ sơ xin cấp Giấy phép kinh doanh dịch vụ lữ hành nội địa (tại Sở Du lịch) hoặc quốc tế (tại Cục Du lịch Quốc gia Việt Nam).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp mới thành lập muốn kinh doanh tổ chức tour du lịch nội địa hoặc đón khách quốc tế (Inbound) / đưa khách Việt đi nước ngoài (Outbound).
- Công ty lữ hành nội địa muốn nâng cấp xin thêm Giấy phép kinh doanh dịch vụ lữ hành quốc tế.
- Doanh nghiệp cần thay đổi thông tin trên giấy phép lữ hành (đổi tên công ty, đổi người phụ trách, bổ sung phạm vi kinh doanh) hoặc làm thủ tục rút tiền ký quỹ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `fnb-travel-agency-tour-license` để thực hiện: Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thủ tục xin Giấy phép kinh doanh dịch vụ lữ hành nội địa và quốc tế."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Du lịch số 09/2017/QH14 (Mục 1 Chương V: Kinh doanh dịch vụ lữ hành, Điều 30 đến Điều 36).
- Nghị định 168/2017/NĐ-CP quy định chi tiết một số điều của Luật Du lịch (về mức ký quỹ và thủ tục ký quỹ).
- Nghị định 94/2021/NĐ-CP và Nghị định 168/2017/NĐ-CP (lưu ý cập nhật mức ký quỹ hiện hành theo quy định mới nhất của Chính phủ) và Thông tư 06/2017/TT-BVHTTDL (sửa đổi bởi Thông tư 13/2019/TT-BVHTTDL) về điều kiện chuyên ngành.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Phạm vi kinh doanh lữ hành** | Lữ hành nội địa, Lữ hành quốc tế Inbound (đón khách vào), Outbound (đưa khách ra nước ngoài) hoặc cả hai. |
| **Hồ sơ pháp nhân doanh nghiệp** | Giấy chứng nhận đăng ký doanh nghiệp có mã ngành 7912 (Điều hành tua du lịch) - lưu ý Hộ kinh doanh không được cấp phép lữ hành. |
| **Bằng cấp người phụ trách lữ hành** | Bằng tốt nghiệp Trung cấp/Cao đẳng/Đại học trở lên chuyên ngành về lữ hành hoặc bằng ngành khác kèm Chứng chỉ nghiệp vụ điều hành du lịch nội địa/quốc tế. |
| **Khả năng tài chính ký quỹ** | Ngân hàng thương mại dự kiến mở tài khoản phong tỏa ký quỹ kinh doanh dịch vụ lữ hành. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Phạm vi kinh doanh lữ hành": "<Lữ hành nội địa, Lữ hành quốc tế Inbound (đón kh>",
  "Hồ sơ pháp nhân doanh nghiệp": "<Giấy chứng nhận đăng ký doanh nghiệp có mã ngành>",
  "Bằng cấp người phụ trách lữ hành": "<Bằng tốt nghiệp Trung cấp/Cao đẳng/Đại học trở l>",
  "Khả năng tài chính ký quỹ": "<Ngân hàng thương mại dự kiến mở tài khoản phong >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện loại hình doanh nghiệp và ngành nghề đăng ký
  - Đảm bảo tổ chức kinh doanh là Doanh nghiệp (TNHH, Cổ phần, DNTN) được thành lập hợp pháp và đã đăng ký mã ngành 7912 (Điều hành tua du lịch).
  - Xác định rõ cơ quan cấp phép: Sở Du lịch / Sở VHTTDL cấp tỉnh đối với Lữ hành nội địa; Cục Du lịch Quốc gia Việt Nam (VNAT) đối với Lữ hành quốc tế.

### Bước 2: Thẩm định hồ sơ bằng cấp của Người phụ trách kinh doanh dịch vụ lữ hành
  - Đối với Lữ hành nội địa: Người phụ trách phải tốt nghiệp Trung cấp trở lên chuyên ngành về lữ hành (hoặc tốt nghiệp Trung cấp trở lên chuyên ngành khác + có Chứng chỉ nghiệp vụ điều hành du lịch nội địa).
  - Đối với Lữ hành quốc tế: Người phụ trách phải tốt nghiệp Cao đẳng trở lên chuyên ngành về lữ hành (hoặc tốt nghiệp Cao đẳng trở lên chuyên ngành khác + có Chứng chỉ nghiệp vụ điều hành du lịch quốc tế); kiểm tra danh mục chuyên ngành được công nhận theo Thông tư 06/2017/TT-BVHTTDL và 13/2019/TT-BVHTTDL.

### Bước 3: Thực hiện ký quỹ tại Ngân hàng thương mại và nhận Giấy chứng nhận ký quỹ
  - Mở tài khoản ký quỹ bị phong tỏa tại ngân hàng thương mại hoạt động tại Việt Nam (được hưởng lãi suất tiền gửi theo thỏa thuận với ngân hàng).
  - Nộp đúng số tiền ký quỹ theo quy định hiện hành của Luật Du lịch & Nghị định 168/2017/NĐ-CP: 100 triệu đồng (Nội địa), 250 triệu đồng (Quốc tế Inbound), 500 triệu đồng (Quốc tế Outbound hoặc cả Inbound & Outbound) - kiểm tra lại xem có chính sách hỗ trợ giảm tạm thời còn hiệu lực hay không.

### Bước 4: Soạn thảo và nộp bộ hồ sơ đề nghị cấp Giấy phép kinh doanh dịch vụ lữ hành
  - Chuẩn bị đủ 5 thành phần hồ sơ: Đơn đề nghị cấp phép (theo mẫu), Bản sao có chứng thực Giấy ĐKDN, Giấy chứng nhận ký quỹ bản chính, Bản sao có chứng thực quyết định bổ nhiệm/hợp đồng lao động của người phụ trách, Bản sao có chứng thực văn bằng/chứng chỉ của người phụ trách.
  - Nộp hồ sơ trực tuyến qua Cổng dịch vụ công hoặc nộp trực tiếp; theo dõi xử lý trong thời hạn 10 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ.

### Bước 5: Nhận giấy phép, nộp lệ phí thẩm định và tuân thủ nghĩa vụ sau cấp phép
  - Nộp lệ phí thẩm định cấp giấy phép kinh doanh dịch vụ lữ hành theo Thông tư 33/2018/TT-BTC (và các thông tư điều chỉnh hiện hành).
  - Thực hiện chế độ báo cáo thống kê định kỳ với cơ quan quản lý du lịch, mua bảo hiểm du lịch cho khách khi tổ chức tour và sử dụng hướng dẫn viên có thẻ hợp lệ.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Mức ký quỹ chuẩn theo Nghị định 168/2017/NĐ-CP: Nội địa = 100.000.000đ; Quốc tế Inbound = 250.000.000đ; Quốc tế Outbound hoặc cả hai = 500.000.000đ.
- Thời hạn giải quyết cấp phép theo Luật Du lịch: 10 ngày làm việc kể từ ngày cơ quan có thẩm quyền nhận được hồ sơ hợp lệ.
- Quy tắc văn bằng người phụ trách: Nếu bằng tốt nghiệp không ghi đúng tên chuyên ngành lữ hành nằm trong danh mục công nhận tại Thông tư 06/2017/TT-BVHTTDL & 13/2019/TT-BVHTTDL thì BẮT BUỘC phải có Chứng chỉ nghiệp vụ điều hành du lịch tương ứng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Người phụ trách có bằng Đại học Quản trị Kinh doanh hoặc Ngoại ngữ nhưng quên học/thi lấy Chứng chỉ nghiệp vụ điều hành du lịch, dẫn đến bị trả hồ sơ.
- [!] Giấy chứng nhận ký quỹ nộp bản photocopy thay vì bản chính, hoặc nội dung cam kết phong tỏa trên giấy xác nhận ngân hàng không đúng mẫu quy định.
- [!] Tổ chức bán tour du lịch khi chưa có Giấy phép kinh doanh dịch vụ lữ hành (dù đã đăng ký mã ngành 7912 trên GPKD) dẫn đến bị xử phạt hành chính rất nặng theo Nghị định 45/2019/NĐ-CP.

### Checklist đầu ra bắt buộc
- [ ] Danh mục kiểm tra điều kiện cấp phép (Pháp nhân, Nhân sự phụ trách, Ký quỹ ngân hàng) cho từng loại hình lữ hành.
- [ ] Bộ hồ sơ mẫu đầy đủ theo Thông tư 06/2017/TT-BVHTTDL (Đơn đề nghị, Quyết định bổ nhiệm người phụ trách).
- [ ] Hướng dẫn thủ tục làm việc với Ngân hàng thương mại để lấy Giấy chứng nhận ký quỹ đúng chuẩn.
- [ ] Checklist nghĩa vụ tuân thủ sau cấp phép (Bảo hiểm du lịch, Thẻ HDV, Hợp đồng lữ hành, Báo cáo định kỳ).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/fnb-travel-agency-tour-license.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\fnb-travel-agency-tour-license` (Windows) hoặc `~/.gemini/config/plugins/fnb-travel-agency-tour-license` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/fnb-travel-agency-tour-license/` vào `.agents/skills/fnb-travel-agency-tour-license` hoặc `.claude/skills/fnb-travel-agency-tour-license`.

### Cấu trúc tệp trong Repository
```text
fnb-travel-agency-tour-license/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/fnb-travel-agency-tour-license/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
