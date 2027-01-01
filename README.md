<p align="center"><img src="icon.svg" alt="Biểu tượng Công cụ nén PDF" width="128"></p>

# Công cụ nén PDF

Ứng dụng web một trang, chạy hoàn toàn trên trình duyệt. Tệp **không được tải lên máy chủ**; mọi việc chuyển đổi, nhận diện trang và nén đều diễn ra trên thiết bị của người dùng.

## Tính năng

- **Tải tệp lên và xử lý tự động:** PDF, Word (`.docx`), Excel (`.xlsx`, `.xls`). Word và Excel được chuyển thành PDF, sau đó nén theo mức đã chọn. Tệp `.doc` cũ cần lưu lại thành `.docx`.
- **Chụp bài kiểm tra bằng camera:** chụp nhiều trang, sắp xếp, xóa trang, rồi gộp thành một PDF.
- **Nhận diện khung giấy:** tự cắt đúng khổ giấy, bỏ bàn và nền xung quanh. Có thể chỉnh 4 góc bằng tay.
- **Bốn mức nén:** Nhẹ, Cân bằng, Mạnh, Tùy chỉnh (tự đặt dpi và chất lượng ảnh).
- **Giữ lớp chữ:** chữ vẫn chọn, copy và tìm kiếm được khi nén ở chế độ ảnh.
- Hiển thị dung lượng trước và sau khi nén. Nếu kết quả không nhỏ hơn, giữ nguyên bản gốc.
- Giao diện responsive, dùng được trên điện thoại.

## Cách hoạt động

| Chức năng | Thư viện | Ghi chú |
|---|---|---|
| Nén PDF, mức Nhẹ | pdf-lib (CDN) | Tối ưu cấu trúc, giữ nguyên chữ |
| Nén PDF, mức Cân bằng / Mạnh / Tùy chỉnh | pdf.js, pdf-lib (CDN) | Vẽ từng trang thành JPEG; bật "Giữ lớp chữ" để giữ chữ ẩn |
| Đọc Word (.docx) | mammoth.js (`lib/`) | Hình ảnh trong Word được thay bằng `[hình]` |
| Đọc Excel (.xlsx, .xls) | SheetJS (`lib/`) | Mỗi sheet thành một bảng |
| Dựng PDF từ Word / Excel | pdf-lib + font Tinos, tương thích Times New Roman (`fonts/`) | Chữ thật, chọn và tìm kiếm được |
| Nhận diện khung giấy | Thuật toán viết bằng JavaScript (Otsu, liên thông, nắn phối cảnh) | Không cần tải thêm thư viện |

## Thư viện và giấy phép

- [pdf.js](https://github.com/mozilla/pdf.js) 3.11.174, Apache 2.0 (CDN)
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1, MIT (CDN)
- [fontkit](https://github.com/foliojs/fontkit), MIT (`lib/fontkit.umd.min.js`)
- [mammoth.js](https://github.com/mwilliamson/mammoth.js), BSD (`lib/mammoth.browser.min.js`)
- [SheetJS xlsx](https://sheetjs.com/), Apache 2.0 (`lib/xlsx.full.min.js`)
- Font [Tinos] (mặc định, metric giống Times New Roman)(https://fonts.google.com/specimen/Tinos) (`fonts/`), SIL Open Font License, xem `fonts/LICENSE-Tinos.txt`
- Font [DejaVu Sans](https://dejavu-fonts.github.io/) (`fonts/DejaVuSans.ttf`), dùng cho lớp chữ ẩn khi nén, giấy phép xem `fonts/LICENSE-DejaVu.txt`

Chi tiết giấy phép các file trong `lib/` xem `lib/LICENSES.txt`.

Có thể chọn font Times New Roman (`times.ttf`, `timesbd.ttf`, `timesi.ttf`, `timesbi.ttf`) có sẵn trên máy của bạn để dùng khi chuyển Word/Excel. File này chỉ được đọc trong trình duyệt, không tải lên đâu cả.

## Chạy thử

Mở file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Safari, Firefox). Cần có mạng để tải pdf.js và pdf-lib từ CDN. Chức năng chụp camera cần quyền truy cập camera và hoạt động tốt nhất trên điện thoại.

## Triển khai miễn phí với GitHub Pages

1. Vào **Settings → Pages** của repo.
2. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Sau vài phút, ứng dụng chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Cấu hình ủng hộ

Khung "Ủng hộ dự án" được cấu hình trong `index.html` (hằng `SUPPORT`). Thay `support-qr.jpg` bằng ảnh QR khác và sửa dòng mô tả nếu cần. Để ẩn khung, đặt `qr: ''`.
