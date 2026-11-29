# Blue Moon

Ứng dụng quản lý chung cư Blue Moon. Ban quản lý và bảo vệ sử dụng ứng dụng desktop. Chủ nhà và kỹ thuật viên sử dụng ứng dụng mobile.

| Thư mục | Nội dung |
| --- | --- |
| `database/` | Schema, migration, seed và cấu hình PostgreSQL local |
| `apps/backend/` | Backend dùng chung cho hai ứng dụng |
| `apps/client/` | Project Flutter dùng chung cho desktop và mobile |
| `contracts/` | Đặc tả API giữa backend và frontend |
| `docs/` | Hướng dẫn và quyết định kỹ thuật của nhóm |

Để khởi động PostgreSQL local, mở terminal tại thư mục gốc của project và chạy:

```bash
cd database/local-db
docker compose up -d --wait
```

Xem [hướng dẫn database local](database/local-db/README.md) để lấy thông tin kết nối và kiểm tra dữ liệu mẫu.
