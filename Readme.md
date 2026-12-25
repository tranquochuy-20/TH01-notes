# TH01 - Giao diện ứng dụng ghi chú đa màn hình

## 1. Giới thiệu
Ứng dụng ghi chú được xây dựng bằng React Native, Expo và JavaScript.

## 2. Chức năng
- Hiển thị danh sách ghi chú.
- Tạo ghi chú mới.
- Xem chi tiết ghi chú.
- Chỉnh sửa ghi chú.
- Xóa ghi chú.
- Kiểm tra dữ liệu nhập.
- Component tái sử dụng NoteCard.

## 3. Các màn hình
1. NotesListScreen: Danh sách ghi chú.
2. NoteDetailScreen: Chi tiết ghi chú.
3. NoteFormScreen: Thêm và chỉnh sửa ghi chú.

## 4. Cấu trúc thư mục
```text
TH01-GhiChu/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
├── images/
└── src/
    ├── components/
    │   └── NoteCard.js
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

## 5. Công nghệ
- React Native
- Expo
- JavaScript

## 6. Cài đặt và chạy
```bash
npm install
npx expo start
```

Để chạy trên trình duyệt:
```bash
npx expo start --web
```

## 7. Kiểm thử
- Tạo ghi chú: PASS     
- Hiển thị danh sách: PASS
- Xem chi tiết: PASS 
- Chỉnh sửa: PASS 
- Xóa ghi chú: PASS 
- Kiểm tra dữ liệu rỗng: PASS 
- Kiểm tra giao diện điện thoại: PASS 

## 8. Ảnh minh chứng
Các ảnh minh chứng được lưu trong thư mục images.

## 9. Tác giả
Trần Quốc Huy

## 10. GitHub
https://github.com/tranquochuy-20/TH01-Ghichu

## 11. Ghi chú quá trình thực hành với PLAI
Đã sử dụng AI hỗ trợ tìm hiểu React Native, xử lý state, điều hướng giữa các màn hình và sửa lỗi chức năng xóa ghi chú. Sau khi nhận hướng dẫn, tự chỉnh sửa mã nguồn và chạy kiểm thử ứng dụng.