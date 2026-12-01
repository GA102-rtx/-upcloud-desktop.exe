# UpCloud Desktop

App Windows (đóng gói bằng ElectronJS) cho web app UpCloud tại `https://up.cts6.com/apph5/#/`.

## Cách chạy thử (cần máy có internet + Node.js)

```bash
npm install
npm start
```

## Cách đóng gói thành file cài đặt .exe cho Windows 11

```bash
npm run build
```

File `.exe` cài đặt sẽ nằm trong thư mục `dist/` sau khi build xong.

## Những gì bản này đã làm

- Mở web app trực tiếp (luôn lấy nội dung mới nhất từ server, không cần cập nhật code khi web thay đổi nội dung).
- Cửa sổ mặc định **1280x720 (tỷ lệ 16:9)**, khoá tỷ lệ khi resize cho đúng chuẩn màn hình PC.
- **Phóng to nội dung (zoom 1.35x)** vì giao diện gốc làm cho điện thoại, icon/chữ sẽ nhỏ khi hiển thị trên màn PC.
- Canh nội dung vào giữa cửa sổ dạng "khung điện thoại", nền đen bao quanh thay vì kéo giãn full màn hình (kéo giãn sẽ làm méo giao diện gốc).
- Phím tắt:
  - `F5` / `Ctrl+R`: tải lại trang
  - `Ctrl + =`: zoom to hơn
  - `Ctrl + -`: zoom nhỏ lại
  - `Ctrl + 0`: về zoom mặc định (1.35x)

## Cần làm tiếp (mình chưa có để tinh chỉnh chính xác)

Vì trang là SPA (nội dung load bằng JavaScript), mình chưa xem được giao diện/icon thật để chỉnh chính xác. Sau khi bạn chạy thử:

1. Chụp ảnh màn hình app lúc đang chạy.
2. Báo icon/khu vực nào còn to/nhỏ chưa vừa mắt.
3. Mình sẽ chỉnh lại số `zoomFactor` và đoạn CSS trong `main.js` cho khớp đúng cấu trúc giao diện thật, thay vì dùng selector tổng quát như hiện tại.

## Các tính năng có thể thêm sau (nếu bạn muốn)

- Thanh tiêu đề (titlebar) tự chế thay cho thanh mặc định của Windows.
- Boss Key (phím tắt ẩn app ngay lập tức).
- Icon ở khay hệ thống (system tray), thu nhỏ xuống tray thay vì đóng hẳn.
- Icon riêng cho app (hiện đang dùng icon mặc định, cần file `build/icon.ico`).
