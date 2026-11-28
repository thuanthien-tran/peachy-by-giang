# Hướng dẫn đưa Peachy Tiny Studio lên chung VPS với CapyGo (Cách biệt thư mục hoàn toàn)

Toàn bộ Peachy Tiny Studio chạy bằng server Node.js độc lập (`server.js`), lưu dữ liệu & file upload ngay trong `./storage/` của chính thư mục Peachy — **không dùng chung database, thư mục hay cổng với CapyGo**.

## 1. Tạo thư mục riêng cho Peachy trên VPS
```bash
sudo mkdir -p /var/www/peachy-tiny-studio
sudo chown -R $USER:$USER /var/www/peachy-tiny-studio
cd /var/www/peachy-tiny-studio
git clone https://github.com/thuanthien-tran/peachy-by-giang.git .
```
*(Thư mục của CapyGo ví dụ ở `/var/www/capygo` không hề bị chạm tới.)*

## 2. Cấu hình mật khẩu & cổng riêng (`.env`)
```bash
cp .env.example .env
nano .env
```
Đặt:
- `PORT=3100` (hoặc cổng bất kỳ chưa dùng trên VPS)
- `ADMIN_PASSWORD=mat-khau-quan-tri-cua-ban`

## 3. Chạy nền bằng PM2 (tên process riêng `peachy-tiny-studio`)
```bash
pm2 start ecosystem.config.cjs
pm2 save
```
Kiểm tra nhanh trên VPS xem server đã lên chưa:
```bash
curl http://127.0.0.1:3100/health
```
Trả về `{"ok":true,"service":"peachy-tiny-studio","runtime":"vps"}` là thành công.

## 4. Trỏ tên miền / subdomain bằng Nginx + SSL Certbot
1. Copy cấu hình mẫu:
   ```bash
   sudo cp deploy/nginx-peachy.conf.example /etc/nginx/sites-available/peachy.conf
   sudo nano /etc/nginx/sites-available/peachy.conf
   ```
   Sửa `server_name` nếu cần (đã điền sẵn `peachybygiang.art www.peachybygiang.art`).
2. Bật site & kiểm tra Nginx:
   ```bash
   sudo ln -s /etc/nginx/sites-available/peachy.conf /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
3. Cài chứng chỉ HTTPS miễn phí:
   ```bash
   sudo certbot --nginx -d peachybygiang.art -d www.peachybygiang.art
   ```

## 5. Lưu ý cập nhật sau này
- Mỗi lần cập nhật code mới trên VPS chỉ cần chạy:
  ```bash
  cd /var/www/peachy-tiny-studio && git pull && pm2 restart peachy-tiny-studio
  ```
- Thư mục `storage/` và `.env` đã được khai báo trong `.gitignore` nên không bị mất dữ liệu khi `git pull`.
- Đừng quên cập nhật lại thẻ `<meta property="og:url">` và `<meta property="og:image">` trong `index.html` theo domain thật của bạn sau khi gắn SSL xong.
