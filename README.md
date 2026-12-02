# 🌐 NETWORK MASTER - Nền Tảng Học Tập & Ôn Thi Mạng Máy Tính Doanh Nghiệp Toàn Diện

Ứng dụng web học tập cục bộ (Local Web Study Hub) dành riêng cho học phần **Mạng Máy Tính Doanh Nghiệp**, được trích xuất và biên soạn tỉ mỉ, toàn diện, không bỏ sót từ toàn bộ 15 tài liệu giáo trình gốc (9 Slide Doanh nghiệp tiếng Việt & 6 Slide Quốc tế của James F. Kurose & Keith W. Ross).

---

## 🚀 Cài Đặt & Khởi Động Ứng Dụng

### Tải mã nguồn về máy (Clone từ GitHub)
```bash
git clone https://github.com/trungnam116/network-study-hub.git
cd network-study-hub
```

Bạn có thể chạy ứng dụng hoàn toàn offline trên máy tính cá nhân theo một trong hai cách siêu đơn giản:

### Cách 1: Chạy file Launcher tự động (Khuyến nghị trên Windows)
1. Mở thư mục `network-study-hub` vừa tải về.
2. Click đúp chuột vào file **`start_hub.bat`**
3. Trình duyệt web sẽ tự động mở trang web tại địa chỉ: `http://localhost:8080`

### Cách 2: Mở trực tiếp không cần server (Windows / macOS / Linux)
1. Click đúp chuột trực tiếp vào file **`index.html`** trên bất kỳ trình duyệt nào (Chrome, Edge, Safari, Cốc Cốc, Firefox), hoặc chạy `python3 -m http.server 8080`.

---

## 🌟 Các Tính Năng Nổi Bật & Đẳng Cấp

### 1. 📚 Lý Thuyết Chi Tiết & 270 Slide Gốc (Không Bỏ Sót Bất Kỳ Chương Nào)
- **Đầy đủ 9 Chương (30 slide/chương = 270 slide toàn diện)**:
  - **Chương 1**: Tổng quan Mạng máy tính & Mô hình Doanh nghiệp (Chuyển mạch gói vs Kênh, 4 thành phần trễ, 5 tầng Internet, Cisco 3-Tier, GNS3, Wireshark).
  - **Chương 2**: Tầng Ứng dụng & Dịch vụ Mạng (DNS phân cấp, DHCP DORA 4 bước & Relay Agent, HTTP/1.1/2/3, Cookie, Web Cache, CDN).
  - **Chương 3**: Tầng Giao vận (UDP, RDT 1.0-3.0, Go-Back-N vs SR, TCP 3-Way Handshake & SYN Flood, AIMD, Tahoe vs Reno, CUBIC, BBR).
  - **Chương 4**: Tầng Mạng & Quy hoạch IP Doanh nghiệp (IPv4 Header, MTU phân mảnh, Private IP RFC 1918, VLSM Subnetting, NAT/PAT, LPM).
  - **Chương 5**: Tầng Liên kết dữ liệu & Campus LAN (Ethernet Frame, CRC, MAC, ARP & DAI, Bảng CAM, Port Security, VLAN, Trunk 802.1Q, SVI L3).
  - **Chương 6**: Tính Sẵn Sàng Cao (L2 Loops, STP 802.1D 3 bước, RSTP 802.1w, PortFast & BPDU Guard, PVST+, FHRP L3: HSRP & VRRP, Preemption, Tracking).
  - **Chương 7**: Mạng Diện rộng WAN & Định tuyến OSPF (Leased-line, MPLS, SD-WAN, Distance-Vector vs Link-State, OSPF Dijkstra, Cost, DR/BDR, Multi-Area).
  - **Chương 8**: An toàn Mạng Doanh nghiệp & Tường lửa (CIA Triad, Sniffing, Spoofing, DoS/DDoS, Buffer Overflow, 4 thế hệ Tường lửa, Cisco ACL Standard vs Extended, Wildcard Mask, Phân vùng DMZ chống Lateral Movement, IDS vs IPS).
  - **Chương 9**: Bảo mật Kênh truyền VPN & Tổng kết Đồ án Capstone (Leased-line vs Internet VPN, Tunneling, IPsec vs SSL/TLS OpenVPN, Mật mã học AES/RSA/Diffie-Hellman/SHA/HMAC/PKI, OpenVPN TUN/UDP, Phân tích server.conf & client.ovpn, Đồ án Capstone Ngân hàng đa chi nhánh).
- **Mỗi slide gồm 7 cấu phần chuyên sâu**:
  1. *Ảnh chụp chất lượng cao của slide gốc* (Click để phóng to toàn màn hình).
  2. *Tóm tắt cốt lõi (Core Takeaway)* giúp nắm bắt bài học trong 10 giây.
  3. *Bài giảng chi tiết (Full Lecture)* giảng giải cặn kẽ bản chất công nghệ, cờ giao thức, gói tin, dòng lệnh Cisco IOS.
  4. *Phân tích chuyên sâu & Công thức toán học (Deep-Dive)* định dạng KaTeX chuẩn mực.
  5. *Ứng dụng thực tế ngân hàng & doanh nghiệp (Enterprise Insight)*.
  6. *Mẹo thi cử & Điểm mấu chốt (Exam Tip)*.
  7. *Hộp đánh dấu đã học (Marked as Learned)* giúp theo dõi tiến độ từng slide.

### 2. 🖍️ Hệ Thống Highlighting 3 Màu & Sổ Tay Ghi Chú Độc Quyền
- Bôi đen bất kỳ đoạn văn bản nào trong bài học để hiển thị thanh công cụ nổi (**Floating Toolbar**).
- 3 màu sắc highlight cao cấp: **Vàng (Yellow)**, **Xanh lá (Green)**, và **Cam (Orange)**.
- Gắn ghi chú cá nhân (Note) vào đoạn bôi đậm; xuất hiện biểu tượng huy hiệu **📝** trực quan.
- **Sổ tay trượt bên hông (Slide-over Drawer)**:
  - Khung soạn thảo ghi chú tự do của chương với tính năng **tự động lưu (Auto-save)** vào `localStorage`.
  - Quản lý danh sách các đoạn bôi đậm trong chương, hỗ trợ sao chép nhanh hoặc xóa.
  - **Xuất / Nhập ghi chú dạng JSON**: Dễ dàng sao lưu hoặc đồng bộ ghi chú sang máy tính khác!

### 3. 🛠️ 6 Mô Hình & Công Cụ Tương Tác (Interactive Simulators)
1. **Bộ tính toán chia mạng con VLSM (VLSM Subnet Calculator)**: Nhập IP mạng và số host từng phòng ban -> Tự động tính Subnet Mask, Usable IP Range, Broadcast và vẽ biểu đồ thanh phần trăm trực quan.
2. **Mô phỏng Bắt tay 3 bước TCP (TCP Handshake Simulator)**: Xem từng bước chuyển đổi trạng thái của Client và Server, cờ SYN, ACK, FIN, số tuần tự seq, ack và kích thước cửa sổ rwnd.
3. **Trực quan hóa Đóng gói 5 tầng mạng (5-Layer Encapsulation)**: Nhập tin nhắn HTTP -> xem quá trình bọc TCP Segment, IPv4 Packet, Ethernet Frame và Bitstream nhị phân.
4. **Ma trận tính toán Metric OSPF (Dijkstra SPF Explorer)**: Thử nghiệm thay đổi băng thông liên kết hoặc ngắt đứt cáp để quan sát OSPF tự động tìm đường ngắn nhất.
5. **Trình kiểm tra luật Tường lửa Cisco ACL (Cisco ACL Rule Matcher)**: Nhập IP nguồn/đích và cổng để xem router duyệt Top-Down, First-Match và Implicit Deny All.
6. **Mô phỏng Đóng gói Đường hầm OpenVPN**: So sánh góc nhìn gói tin nội bộ qua card ảo `tun0` và gói tin mã hóa AES-256 ngoài đường truyền Internet vật lý.

### 4. ✍️ Ngân Hàng 225 Câu Hỏi Trắc Nghiệm Chuyên Sâu
- 25 câu hỏi trắc nghiệm tuyển chọn cho mỗi chương (Tổng cộng 225 câu).
- Phản hồi kết quả tức thì (Xanh lá nếu đúng, Đỏ nếu sai).
- **Hộp giải thích chi tiết**: Phân tích vì sao đáp án đúng và vì sao 3 đáp án còn lại sai.
- Lọc câu hỏi theo Chương và theo Độ khó (Dễ, Trung bình, Khó).
- Nút "Gắn cờ" câu hỏi hay hoặc khó để ôn lại.

### 5. ⏱️ Chế Độ Thi Thử Tính Giờ (Exam Simulator)
- Tùy chọn 20, 40 hoặc 60 câu hỏi ngẫu nhiên từ 9 chương.
- Đồng hồ đếm ngược thời gian thực, tự động thu bài và chấm điểm khi hết giờ.
- Bảng tổng kết điểm số, tỷ lệ % và xếp loại học tập kèm đáp án chi tiết.

### 6. 🎯 Sổ Tay Câu Sai & Gắn Cờ (Mistakes Repository)
- Tự động ghi nhớ tất cả các câu hỏi bạn từng làm sai trong trắc nghiệm hoặc thi thử.
- Hỗ trợ làm lại câu sai cho đến khi thuộc lòng.

### 7. 🃏 Thẻ Ôn Tập Nhanh (Flashcards)
- Bộ thẻ ghi nhớ các cổng Well-known, mã RFC, câu lệnh Cisco, công thức tính toán và thuật toán cốt lõi.
- Hiệu ứng lật thẻ 3D trực quan, mượt mà.

---

## 📁 Cấu Trúc Mã Nguồn

```text
network-study-hub/
│
├── index.html                 # Giao diện chính của Hub (Tailwind CSS + KaTeX)
├── style.css                  # Tùy chỉnh giao diện, Highlighting, Scrollbars, 3D Flip
├── app.js                     # Trình điều khiển logic toàn diện phía Client
├── start_hub.bat              # Script khởi động tự động local web server
├── README.md                  # Tài liệu hướng dẫn sử dụng
│
├── data/                      # Thư mục dữ liệu đã được biên tập hoàn chỉnh
│   ├── chapters_meta.js       # Metadata định danh 9 chương
│   ├── theory_data.js         # 270 slide bài giảng chi tiết (772 KB)
│   ├── simulators.js          # Dữ liệu 6 mô hình giả lập tương tác
│   ├── quiz_data.js           # 225 câu hỏi trắc nghiệm giải thích chi tiết (207 KB)
│   └── flashcards_data.js     # Thẻ ghi nhớ nhanh các thuật ngữ & công thức
│
└── assets/                    # Tài nguyên hình ảnh
    └── slides_img/            # 270 ảnh chụp slide bài giảng gốc Full HD (ch1 -> ch9)
        ├── ch1/ (slide_1.jpg -> slide_30.jpg)
        ├── ch2/ (slide_1.jpg -> slide_30.jpg)
        └── ... ch9/
```

---
*Chúc bạn học tập hiệu quả, làm chủ toàn diện hạ tầng Mạng Doanh Nghiệp và đạt điểm tuyệt đối trong học phần!* 🚀
