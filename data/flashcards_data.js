// Flashcards Data for Computer Networking Hub
const FLASHCARDS_DATA = [
  // Chapter 1: Overview
  { id: 1, chapter_id: 1, front: "Công thức Tổng Độ Trễ Nút (Nodal Delay)", back: "$d_{nodal} = d_{proc} + d_{queue} + d_{trans} + d_{prop}$\nTrong đó: $d_{trans} = L/R$, $d_{prop} = d/s$." },
  { id: 2, chapter_id: 1, front: "Phân biệt d_trans và d_prop", back: "- $d_{trans} = L/R$: Thời gian đẩy các bit lên dây cáp (phụ thuộc băng thông $R$).\n- $d_{prop} = d/s$: Thời gian bit lan truyền trong cáp (phụ thuộc khoảng cách và tốc độ ánh sáng $\\approx 2\\times 10^8$ m/s)." },
  { id: 3, chapter_id: 1, front: "5 Tầng Internet và PDU tương ứng", back: "1. Ứng dụng: Message\n2. Giao vận: Segment\n3. Mạng: Datagram / Packet\n4. Liên kết dữ liệu: Frame\n5. Vật lý: Bit" },
  { id: 4, chapter_id: 1, front: "Mô hình Phân Cấp Cisco 3 Lớp", back: "1. Core: Đường trục tốc độ cao, chuyển mạch nhanh, không lọc gói.\n2. Distribution: Định tuyến liên VLAN, lọc chính sách ACL, QoS.\n3. Access: Cổng cắm trực tiếp người dùng và thiết bị đầu cuối." },

  // Chapter 2: Application Layer
  { id: 5, chapter_id: 2, front: "Các cổng Well-Known chuẩn (Tầng Ứng dụng)", back: "- DNS: 53 (UDP/TCP)\n- DHCP Server: 67 (UDP), Client: 68 (UDP)\n- HTTP: 80 (TCP)\n- HTTPS: 443 (TCP)\n- SSH: 22 (TCP)\n- Telnet: 23 (TCP)\n- FTP: 20 (Data), 21 (Control)\n- SMTP: 25, 587 (TCP)" },
  { id: 6, chapter_id: 2, front: "4 Bước DHCP (DORA)", back: "1. Discover (Client Broadcast 255.255.255.255)\n2. Offer (Server đề xuất IP)\n3. Request (Client chính thức xin cấp)\n4. ACK (Server xác nhận và bắt đầu tính Lease Time)" },
  { id: 7, chapter_id: 2, front: "Các loại Bản ghi Tài nguyên DNS (RR)", back: "- A: Tên miền -> IPv4\n- AAAA: Tên miền -> IPv6\n- CNAME: Tên miền bí danh -> Tên miền chuẩn\n- MX: Tên miền -> Máy chủ Mail\n- NS: Tên miền -> Máy chủ Name Server\n- PTR: IPv4 -> Tên miền (phân giải ngược)" },
  { id: 8, chapter_id: 2, front: "Lệnh cấu hình DHCP Relay Agent trên Cisco", back: "`Router(config-if)# ip helper-address <IP_DHCP_Server>`\nCấu hình trên cổng Gateway của VLAN để chuyển đổi gói Broadcast DHCP sang Unicast." },
  { id: 9, chapter_id: 2, front: "Sự khác biệt giữa HTTP/1.1, HTTP/2 và HTTP/3", back: "- HTTP/1.1: Persistent connection, Pipelining (vẫn bị HoL blocking).\n- HTTP/2: Binary framing, Multiplexing streams trên 1 kết nối TCP.\n- HTTP/3: Chạy trên nền QUIC (UDP), loại bỏ HoL blocking, bắt tay 0-RTT." },

  // Chapter 3: Transport Layer
  { id: 10, chapter_id: 3, front: "Cấu trúc 4-tuple của Socket TCP", back: "`(Source IP, Source Port, Destination IP, Destination Port)`\n(UDP chỉ cần Dest IP, Dest Port)." },
  { id: 11, chapter_id: 3, front: "Bắt tay 3 bước của TCP (3-Way Handshake)", back: "1. Client -> Server: `SYN` (seq = x)\n2. Server -> Client: `SYN-ACK` (seq = y, ack = x + 1)\n3. Client -> Server: `ACK` (ack = y + 1, seq = x + 1)" },
  { id: 12, chapter_id: 3, front: "Nguyên lý Điều khiển Tắc nghẽn AIMD", back: "- Additive Increase: Mỗi RTT không mất gói $\\implies cwnd = cwnd + 1\\text{ MSS}$.\n- Multiplicative Decrease: Khi mất gói $\\implies cwnd = cwnd / 2$." },
  { id: 13, chapter_id: 3, front: "Fast Retransmit & 3 Duplicate ACKs", back: "Khi bên gửi nhận được 3 gói ACK trùng lặp liên tiếp, nó sẽ truyền lại ngay gói bị thiếu mà không cần chờ Timer hết hạn." },
  { id: 14, chapter_id: 3, front: "Giải phóng kết nối TCP (4-Way Teardown)", back: "1. Client -> Server: `FIN`\n2. Server -> Client: `ACK`\n3. Server -> Client: `FIN`\n4. Client -> Server: `ACK` (Client vào trạng thái TIME_WAIT)." },

  // Chapter 4: Network Layer
  { id: 15, chapter_id: 4, front: "Dải địa chỉ IP Private theo RFC 1918", back: "- Lớp A: `10.0.0.0/8` (10.0.0.0 - 10.255.255.255)\n- Lớp B: `172.16.0.0/12` (172.16.0.0 - 172.31.255.255)\n- Lớp C: `192.168.0.0/16` (192.168.0.0 - 192.168.255.255)" },
  { id: 16, chapter_id: 4, front: "Công thức tính số host khả dụng cho Prefix /n", back: "$$\\text{Số host} = 2^{32 - n} - 2$$\n(Trừ 2 địa chỉ: Network ID và Broadcast ID)." },
  { id: 17, chapter_id: 4, front: "Mẹo nhớ các mốc Subnet Mask /24 đến /30", back: "- /24: .0 (254 host)\n- /25: .128 (126 host)\n- /26: .192 (62 host)\n- /27: .224 (30 host)\n- /28: .240 (14 host)\n- /29: .248 (6 host)\n- /30: .252 (2 host - WAN link)" },
  { id: 18, chapter_id: 4, front: "Cấu hình NAT Overload (PAT) trên Cisco", back: "`ip nat inside source list 1 interface Gi0/0 overload`\nÁnh xạ toàn bộ mạng nội bộ ra 1 IP Public dựa vào số hiệu Port." },

  // Chapter 5: Data Link & VLAN
  { id: 19, chapter_id: 5, front: "Độ dài địa chỉ MAC và cấu trúc OUI", back: "Địa chỉ MAC dài 48 bit (6 byte). 24 bit đầu là mã nhà sản xuất OUI, 24 bit sau do hãng tự gán." },
  { id: 20, chapter_id: 5, front: "Chuẩn IEEE 802.1Q (VLAN Tagging)", back: "Chèn thêm thẻ Tag 4 byte vào sau Source MAC. Trường VLAN ID chiếm 12 bit (hỗ trợ tối đa 4096 VLAN)." },
  { id: 21, chapter_id: 5, front: "Phân biệt Access Port vs Trunk Port", back: "- Access Port: Chỉ thuộc 1 VLAN duy nhất, nối tới PC/Server, không gắn tag.\n- Trunk Port: Mang lưu lượng của nhiều VLAN giữa các Switch, có gắn tag 802.1Q (trừ Native VLAN)." },
  { id: 22, chapter_id: 5, front: "Ba chế độ vi phạm Port Security", back: "1. Shutdown (mặc định): Tắt cổng đưa về err-disabled.\n2. Restrict: Drop gói lạ, gửi cảnh báo Syslog/SNMP trap.\n3. Protect: Drop gói lạ âm thầm không báo log." },

  // Chapter 6: High Availability & STP/VRRP
  { id: 23, chapter_id: 6, front: "3 Bước Bầu Chọn STP 802.1D", back: "1. Bầu 1 Root Bridge duy nhất (Lowest Bridge ID = Priority + MAC).\n2. Bầu 1 Root Port trên mỗi Non-Root Bridge (Lowest Path Cost to Root).\n3. Bầu 1 Designated Port trên mỗi đoạn mạng." },
  { id: 24, chapter_id: 6, front: "Thời gian hội tụ: 802.1D vs 802.1w (RSTP)", back: "- 802.1D: 30 - 50 giây (Blocking -> Listening 15s -> Learning 15s -> Forwarding).\n- 802.1w (RSTP): Dưới 1 giây (Proposal/Agreement, 3 trạng thái: Discarding, Learning, Forwarding)." },
  { id: 25, chapter_id: 6, front: "So sánh HSRP và VRRP", back: "- HSRP: Cisco độc quyền, Active/Standby, Virtual MAC `00:00:0c:07:ac:xx`.\n- VRRP: Chuẩn mở RFC, Master/Backup, Virtual MAC `00:00:5e:00:01:xx`." },
  { id: 26, chapter_id: 6, front: "Lệnh bật Preemption và Tracking trong HSRP", back: "`standby 1 preempt` (chiếm lại quyền Master khi online lại).\n`standby 1 track GigabitEthernet0/0 20` (tự trừ 20 điểm khi đứt cổng WAN)." },

  // Chapter 7: WAN & OSPF
  { id: 27, chapter_id: 7, front: "Administrative Distance (AD) các giao thức", back: "- Connected: 0\n- Static: 1\n- EIGRP: 90\n- OSPF: 110\n- RIP: 120\n- External BGP: 20" },
  { id: 28, chapter_id: 7, front: "Địa chỉ Multicast của OSPFv2", back: "- `224.0.0.5`: All OSPF Routers (Tất cả router OSPF đều nghe).\n- `224.0.0.6`: All DR Routers (Chỉ DR và BDR nghe)." },
  { id: 29, chapter_id: 7, front: "Tiêu chí Bầu Chọn DR/BDR trong OSPF", back: "1. Router có OSPF Priority cao nhất trên cổng (Priority 0 không tham gia).\n2. Nếu bằng nhau: Router có Router ID (RID) cao nhất." },
  { id: 30, chapter_id: 7, front: "Quy tắc OSPF Đa Vùng (Multi-Area)", back: "Bắt buộc phải có Area 0 (Backbone Area). Mọi Non-backbone Area khác đều phải kết nối trực tiếp vào Area 0 qua router biên ABR." },

  // Chapter 8: Security, ACL & Firewall
  { id: 31, chapter_id: 8, front: "Dải số Cisco Standard vs Extended ACL", back: "- Standard ACL: 1 – 99 (và 1300 – 1999) $\\rightarrow$ Chỉ kiểm tra IP nguồn.\n- Extended ACL: 100 – 199 (và 2000 – 2699) $\\rightarrow$ Kiểm tra IP nguồn, IP đích, giao thức và cổng." },
  { id: 32, chapter_id: 8, front: "Quy tắc vàng Vị trí Đặt ACL", back: "- Extended ACL: Đặt CÀNG GẦN NGUỒN CÀNG TỐT (drop sớm, tiết kiệm băng thông).\n- Standard ACL: Đặt CÀNG GẦN ĐÍCH CÀNG TỐT (tránh chặn nhầm đường đi tới mạng khác)." },
  { id: 33, chapter_id: 8, front: "3 Nguyên tắc Hoạt động của ACL", back: "1. Top-Down: Kiểm tra tuần tự từ dòng trên xuống dòng dưới.\n2. First-Match: Khớp dòng nào là thực thi ngay và dừng lại.\n3. Implicit Deny All: Ở cuối luôn có lệnh cấm tất cả vô hình." },
  { id: 34, chapter_id: 8, front: "Nguyên tắc thiết kế luồng vùng DMZ", back: "- Outside -> DMZ: Chỉ mở cổng dịch vụ cần thiết (80, 443).\n- Outside -> Inside: Cấm tuyệt đối 100%.\n- DMZ -> Inside: Cấm ngặt nghèo (ngăn chặn tấn công di chuyển ngang Lateral Movement)." },

  // Chapter 9: VPN & OpenVPN
  { id: 35, chapter_id: 9, front: "Cổng và Giao thức Khuyến Nghị cho OpenVPN", back: "UDP trên cổng 1194 (nhanh, nhẹ, tránh TCP-over-TCP meltdown). Fallback sang TCP cổng 443 khi cần vượt tường lửa." },
  { id: 36, chapter_id: 9, front: "Phân biệt Chế độ TUN vs TAP trong OpenVPN", back: "- TUN: Layer 3 IP, tối ưu định tuyến, nhẹ, hỗ trợ Android/iOS.\n- TAP: Layer 2 Ethernet, tạo cầu nối bridge, hỗ trợ truyền broadcast." },
  { id: 37, chapter_id: 9, front: "Full Tunnel vs Split Tunnel trong VPN", back: "- Full Tunnel: 100% lưu lượng đi qua VPN về công ty (an toàn tối đa, tốn băng thông trung tâm).\n- Split Tunnel: Chỉ lưu lượng dải IP nội bộ đi qua VPN, lưu lượng web đi thẳng ra Internet gia đình." },
  { id: 38, chapter_id: 9, front: "Diffie-Hellman & Perfect Forward Secrecy (PFS)", back: "Diffie-Hellman cho phép 2 bên thỏa thuận khóa bí mật qua kênh công khai. PFS dùng khóa phiên tạm thời (Ephemeral keys), bảo vệ các phiên cũ kể cả khi khóa máy chủ bị lộ sau này." }
];

if (typeof window !== "undefined") { window.FLASHCARDS_DATA = FLASHCARDS_DATA; }
