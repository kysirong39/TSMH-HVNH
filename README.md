# Blockchain & Tài sản mã hóa — Tiềm năng ứng dụng cho Ngân hàng Việt Nam

Bản trình bày tương tác chuyên đề lớp MIS – Học Viện Ngân hàng (Hà Nội, tháng 12/2025) do diễn giả **Nguyễn Thành Long** (Phó trưởng phòng CNTT – Trung tâm AI & Đổi mới sáng tạo, BIDV) trình bày.

## Chạy dự án trên máy cá nhân

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build bản phát hành

```bash
npm run lint
npm run build
```

## Xuất bản lên GitHub Pages

Dự án đã được cấu hình sẵn `base: './'`, tệp `public/.nojekyll` và workflow `.github/workflows/deploy.yml`:

1. Đẩy mã nguồn lên repository GitHub (nhánh `main` hoặc `master`).
2. Vào **Settings → Pages → Build and deployment**.
3. Tại mục **Source**, chọn **GitHub Actions**.
4. GitHub Actions sẽ tự động build và xuất bản website tại `https://<username>.github.io/<repo-name>/`.
