# Lặng | Phòng tập riêng tư chuẩn sạch tại Mỹ An, Đà Nẵng

Website giới thiệu phòng gym riêng tư **Lặng** (Mỹ An, Ngũ Hành Sơn, Đà Nẵng), xây dựng bằng HTML5 ngữ nghĩa, CSS hiện đại và JavaScript ES Modules thuần (không cần bước build).

## Cấu trúc dự án

```text
├── index.html          # Trang chính, 5 khu vực nội dung và hộp thoại đặt lịch <dialog>
├── styles/
│   ├── tokens.css      # Bảng màu kiến trúc ven biển, thang chữ và biến thiết kế
│   ├── layout.css      # Header chuyển nền theo cuộn, hero toàn khung, bố cục responsive
│   └── components.css  # Tab khu vực, khung giờ tĩnh, gói hội viên, form và hiệu ứng dialog
├── scripts/
│   ├── data.js         # Dữ liệu 4 khu vực, khung giờ và 3 hạng hội viên
│   ├── dialog.js       # Điều khiển native <dialog> kèm fallback tương thích trình duyệt
│   ├── form-validation.js # Kiểm tra form sau tương tác và trạng thái gửi lịch hẹn
│   ├── interactions.js # Tương tác tab, lọc khung giờ và chuyển giá theo quý
│   └── main.js         # Điểm khởi chạy ứng dụng
└── assets/images/      # 5 ảnh kiến trúc phòng tập
```

## Chạy xem trước cục bộ

```bash
python -m http.server 4199
```

Sau đó mở trình duyệt tại `http://127.0.0.1:4199` (hoặc dùng tiện ích Live Server trong VS Code).

## Chia sẻ trực tiếp qua GitHub Pages

Toàn bộ đường dẫn tài nguyên sử dụng đường dẫn tương đối (`./...`), nên có thể bật xem trực tiếp ngay trên GitHub:

1. Mở **Settings** -> **Pages** của repository này.
2. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)` và nhấn **Save**.
