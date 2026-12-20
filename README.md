# Đồng hồ Liquid Glass

Ứng dụng đồng hồ tiếng Việt, giao diện Liquid Glass, đóng gói Android bằng Capacitor 6.

## Chức năng
- Báo thức: tạo/sửa/xóa, lặp theo ngày, chọn âm báo, báo lại.
- Đồng hồ thế giới: thêm và theo dõi nhiều múi giờ.
- Bấm giờ: tạm dừng, tiếp tục, ghi vòng và sao chép kết quả.
- Hẹn giờ: bánh xe giờ/phút/giây, lối tắt, tạm dừng và cộng thêm thời gian.
- Cài đặt: âm thanh, rung, giữ màn hình, định dạng 24 giờ, hiệu ứng và màu nhấn.

## Build APK trên máy có Android SDK
Yêu cầu Node.js 20+, JDK 17, Android SDK.

```bash
npm install
npx cap add android
node patch-android.mjs
npx cap sync android
cd android
./gradlew assembleDebug
```

APK debug nằm tại `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build APK bằng GitHub Actions
Đẩy toàn bộ thư mục này lên GitHub. Workflow tại `.github/workflows/build-apk.yml` sẽ tự chạy khi push hoặc có thể chạy thủ công trong tab Actions. Tải artifact `DongHo-LiquidGlass`; bên trong có APK và bản HTML chạy độc lập.

## Chạy thử web
Mở `www/index.html` bằng trình duyệt hiện đại. Một số tính năng hệ thống (báo thức nền, thông báo chính xác, rung) có thể bị giới hạn khi chạy trong trình duyệt; bản Android dùng Capacitor để tích hợp native.

## Ghi chú
Đây là bản debug để cài thử, chưa phải APK release đã ký để phát hành Play Store.
