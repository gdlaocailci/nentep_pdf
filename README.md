# Nén tệp PDF

Ứng dụng web một trang giúp nén tệp PDF. Toàn bộ xử lý diễn ra trong trình duyệt, tệp **không được tải lên máy chủ**.

## Tính năng

- Kéo thả hoặc chọn tệp PDF
- Bốn mức nén: **Nhẹ**, **Cân bằng**, **Mạnh**, **Tùy chỉnh** (tự đặt dpi và chất lượng ảnh)
- Hiển thị dung lượng trước và sau khi nén, phần trăm giảm được
- Tự giữ nguyên tệp gốc nếu kết quả không nhỏ hơn
- Giao diện responsive, dùng tốt trên điện thoại

## Cách hoạt động

| Chế độ | Phương pháp | Giữ chữ có thể chọn |
|---|---|---|
| Nhẹ | Tối ưu cấu trúc PDF (pdf-lib) | Có |
| Cân bằng / Mạnh / Tùy chỉnh | Vẽ từng trang bằng pdf.js, nén JPEG, ghép lại bằng pdf-lib | Có, nếu bật "Giữ lớp chữ" (mặc định bật) |

Chế độ raster làm giảm dung lượng mạnh. Khi bật "Giữ lớp chữ", chữ được ghi lại dưới dạng lớp văn bản ẩn để chọn và tìm kiếm, nhưng vị trí có thể lệch nhẹ so với ảnh. Với tài liệu cần giữ đúng định dạng gốc, hãy dùng chế độ Nhẹ.

## Thư viện sử dụng (qua CDN)

- [pdf.js](https://github.com/mozilla/pdf.js) 3.11.174, Apache 2.0
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1, MIT
- [fontkit](https://github.com/foliojs/fontkit) (đi kèm trong `lib/`), MIT
- Font [DejaVu Sans](https://dejavu-fonts.github.io/) (trong `fonts/`), giấy phép xem `fonts/LICENSE-DejaVu.txt`

## Chạy thử

Chỉ cần mở file `index.html` bằng trình duyệt hiện đại. Cần có kết nối mạng để tải thư viện từ CDN.

## Triển khai miễn phí với GitHub Pages

1. Vào **Settings → Pages** của repo.
2. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Sau vài phút, ứng dụng chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.
