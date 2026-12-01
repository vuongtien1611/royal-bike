# ROYAL BIKE – Website Bán Xe Đạp

Toàn bộ mã nguồn giao diện HTML, CSS, JavaScript của trang web `https://thick-royal-ride-hub.base44.app/` đã được thu thập đầy đủ cho tất cả các trang.

## 📁 Cấu trúc thư mục

- `index.html`: Trang chủ (Home)
- `assets/`: Chứa toàn bộ 70 tệp CSS (Tailwind) và các module JS (React, Lucide icons, TanStack Router hydration, v.v.)
- `static/`: Chứa các script tĩnh bổ trợ (`badge.js`)
- `san-pham/`: Trang danh sách sản phẩm và toàn bộ 35 trang chi tiết sản phẩm:
  - `califa-a950/`, `califa-cr550/`, `califa-cr7/`, `califa-cx4/`, `califa-cx6/`, `califa-x3-24/`
  - `calli-3600/`, `calli-mr500/`, `cavanio-cv-r/`, `fornix-mx20/`
  - `hector-apollo-2b/`, `hector-ares-3b-22/`, `hector-fuji-3b/`
  - `life-mx2500/`, `life-rx150/`, `life-rx20/`
  - `miamor-mars-18/`, `qt-160-21s/`, `royalbaby-jenny/`, `royalbaby-little-swan/`
  - `sava-ex8-pro/`, `thong-nhat-gn-20-700c/`, `thong-nhat-love/`, `thong-nhat-new-24/`
  - `thong-nhat-rpd-v5/`, `thong-nhat-tom-jerry/`, `topright-space-warrior/`
  - `xe-dap-fascino-kitty-26-inch/`, `xe-dap-mini-life-beauty-love-26-inch/`, `xe-dap-mini-thong-nhat-new-26/`
  - `xe-dap-nu-califa-violet/`, `xe-dap-nu-miamor-honey-city/`, `xe-dap-thong-nhat-ld-26-tom-jerry/`
  - `xe-dap-thong-nhat-ld-26-we-bare-bears/`, `xe-dap-thong-nhat-ld-city-26/`
- `xe-dap-dia-hinh/`: Xe đạp địa hình (MTB)
- `xe-dap-dua/`: Xe đạp đua (Road bike)
- `xe-dap-hoc-sinh/`: Xe đạp học sinh
- `xe-dap-nu/`: Xe đạp nữ
- `xe-dap-the-thao/`: Xe đạp thể thao
- `xe-dap-tre-em/`: Xe đạp trẻ em
- `tin-tuc/`: Danh sách bài viết tin tức và 3 bài viết chi tiết
- `gio-hang/`: Giỏ hàng
- `thanh-toan/`: Thanh toán đặt hàng
- `so-sanh/`: So sánh sản phẩm
- `yeu-thich/`: Sản phẩm yêu thích
- `tim-kiem/`: Tìm kiếm
- `tim-xe/`: Bộ lọc tìm xe
- `thuong-hieu/`: Trang thương hiệu
- `lien-he/`: Liên hệ
- `login/`, `register/`, `forgot-password/`, `reset-password/`, `mfa/`: Các trang đăng nhập, tài khoản
- `quan-tri/`: Trang quản trị (dashboard, cài đặt, đơn hàng, sản phẩm, yêu cầu)

Mỗi đường dẫn đều được lưu cả dưới dạng thư mục (`[duong-dan]/index.html`) và tệp đơn lẻ (`[duong-dan].html`) để tương thích với mọi môi trường hosting hoặc máy chủ tĩnh.

## 🚀 Hướng dẫn chạy thử nghiệm cục bộ

Bạn chỉ cần chạy lệnh sau bằng Node.js (đã có sẵn trong file `server.js` không cần cài thêm thư viện):

```bash
node server.js
```
Hoặc:
```bash
npm start
```

Sau đó mở trình duyệt truy cập: `http://localhost:3000`
