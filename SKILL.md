---
name: ctr-nd30-proposal-report
description: >-
  Kích hoạt khi: Phòng ban trình Ban Giám đốc hoặc HĐQT phê duyệt kế hoạch kinh doanh, ngân sách, mua sắm tài sản hoặc phương án nhân sự. Soạn thảo Tờ trình xin phê duyệt chủ trương/ngân sách và Báo cáo tổng kết/định kỳ của doanh nghiệp theo chuẩn thể thức Nghị định 30/2020/NĐ-CP, đảm bảo lập luận thuyết phục và số liệu đối chiếu minh bạch. Đầu ra: Bản thảo Tờ trình hoặc Báo cáo đúng thể thức NĐ 30/2020/NĐ-CP.
---

# Soạn thảo Tờ trình và Báo cáo tổng kết chuẩn thể thức hành chính

> **Nhóm chuyên môn:** Hợp đồng B2B & Hành chính Nghị định 30/2020 | **Repository:** `vbc-official/ctr-nd30-proposal-report`

## 1. Khi nào kích hoạt
- Phòng ban trình Ban Giám đốc hoặc HĐQT phê duyệt kế hoạch kinh doanh, ngân sách, mua sắm tài sản hoặc phương án nhân sự.
- Lập Báo cáo tổng kết hoạt động quý/năm, báo cáo tiến độ dự án hoặc báo cáo giải trình sự cố gửi cấp trên.
- Chuẩn hóa hồ sơ trình duyệt nội bộ phục vụ kiểm toán hoặc lưu trữ quản trị doanh nghiệp.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Nghị định 30/2020/NĐ-CP (quy định thể thức Tờ trình và Báo cáo).
- Quy chế tài chính, quy chế mua sắm và phân cấp phê duyệt nội bộ của doanh nghiệp.
- Nguyên tắc trình bày văn bản quản trị: Dữ liệu thực tế (Evidence-based) và phương án lựa chọn (Options analysis).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Đơn vị lập & Cấp phê duyệt** | Tên phòng ban/bộ phận đề xuất và cá nhân/hội đồng có thẩm quyền duyệt. |
| **Loại văn bản & Chủ đề** | Tờ trình (xin duyệt gì) hoặc Báo cáo (tổng kết giai đoạn/vấn đề gì). |
| **Số liệu & Căn cứ thực tế** | Báo giá, số liệu doanh thu/chi phí, KPI đạt được, tồn tại và nguyên nhân. |
| **Các phương án đề xuất (với Tờ trình)** | Ít nhất 1-2 phương án kèm ưu/nhược điểm, dự toán kinh phí và tiến độ. |
| **Kiến nghị cụ thể** | Nội dung mong muốn cấp trên phê duyệt hoặc chỉ đạo giải quyết. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác định mục tiêu và đối tượng đọc văn bản
  - Làm rõ cấp phê duyệt cần thông tin gì để ra quyết định nhanh (ngân sách, ROI, rủi ro, thời gian).
  - Thu thập đầy đủ tài liệu đính kèm làm căn cứ (bảng so sánh 3 báo giá, bảng KPI, biên bản hiện trường).

### Bước 2: Thiết lập thể thức đầu trang Tờ trình / Báo cáo
  - Trình bày Quốc hiệu, Tiêu ngữ, Tên đơn vị lập và Số ký hiệu (ví dụ: 05/TTr-KD hoặc 05/BC-HCNS).
  - Ghi tên loại văn bản 'TỜ TRÌNH' hoặc 'BÁO CÁO' (in hoa, đậm, căn giữa) và trích yếu nội dung ngay bên dưới.

### Bước 3: Xây dựng nội dung Tờ trình (hoặc Báo cáo) có cấu trúc logic
  - Đối với Tờ trình: (1) Sự cần thiết và Căn cứ thực hiện; (2) Nội dung phương án và Dự toán chi phí; (3) Đánh giá tác động/rủi ro; (4) Đề xuất và Kiến nghị.
  - Đối với Báo cáo: (1) Kết quả thực hiện bằng số liệu định lượng; (2) Tồn tại, hạn chế và nguyên nhân; (3) Phương hướng, giải pháp kỳ tới; (4) Kiến nghị hỗ trợ.

### Bước 4: Thiết kế bảng biểu và khu vực Phê duyệt của lãnh đạo
  - Tóm tắt số liệu tài chính hoặc tiến độ bằng bảng biểu rõ ràng ngay trong phần nội dung chính.
  - Với Tờ trình nội bộ, bổ sung khung 'Ý KIẾN PHÊ DUYỆT CỦA BAN GIÁM ĐỐC' ở cuối văn bản (hoặc trang riêng) gồm: Đồng ý / Không đồng ý / Ý kiến khác và chữ ký.

### Bước 5: Rà soát số liệu, tài liệu đính kèm và thể thức
  - Đối chiếu khớp số liệu giữa phần lời văn, bảng biểu và phụ lục đính kèm.
  - Kiểm tra danh mục tài liệu gửi kèm (ví dụ: 'Kèm theo: 03 báo giá nhà cung cấp') và phần Nơi nhận.

## 5. Công thức & Quy tắc kiểm soát
- Ký hiệu chuẩn: [Số]/TTr-[Mã bộ phận] đối với Tờ trình; [Số]/BC-[Mã bộ phận] đối với Báo cáo.
- Nguyên tắc 1 trang tóm tắt: Mọi Tờ trình dài trên 3 trang phải có bảng tóm tắt chi phí, lợi ích và kiến nghị ngay trang đầu.
- Báo cáo tổng kết phải tách bạch giữa số liệu 'Kế hoạch' vs 'Thực hiện' và tỷ lệ % hoàn thành.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Tờ trình viết chung chung, thiếu dự toán chi phí cụ thể hoặc không có phương án so sánh để lãnh đạo lựa chọn.
- [!] Báo cáo chỉ liệt kê công việc đã làm mang tính cảm tính, thiếu số liệu đo lường KPI và phân tích nguyên nhân tồn tại.
- [!] Quên ghi rõ danh mục hồ sơ đính kèm khiến bộ phận thẩm định/lưu trữ bị thiếu chứng từ.

### Checklist đầu ra bắt buộc
- [ ] Bản thảo Tờ trình hoặc Báo cáo đúng thể thức NĐ 30/2020/NĐ-CP.
- [ ] Bảng tổng hợp số liệu tài chính, KPI hoặc so sánh phương án rõ ràng.
- [ ] Khung phê duyệt (đối với Tờ trình) và danh mục tài liệu đính kèm đầy đủ.
- [ ] Chữ ký người lập/trình và Nơi nhận đúng quy trình lưu văn thư.
