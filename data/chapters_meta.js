const CHAPTERS_META = [
  {
    "id": 1,
    "code": "CH1",
    "title": "Tổng quan Hệ thống Mạng & Mô hình Doanh nghiệp",
    "shortTitle": "Chương 1: Tổng quan Mạng",
    "badge": "Nền tảng",
    "icon": "🌐",
    "totalSlides": 30,
    "desc": "Internet trong kinh tế số, Chuyển mạch gói vs Chuyển mạch kênh, 4 thành phần trễ, Mô hình 5 tầng Internet & 7 tầng OSI, Tô-pô 3 lớp Cisco, GNS3 Web & Wireshark."
  },
  {
    "id": 2,
    "code": "CH2",
    "title": "Tầng Ứng dụng & Dịch vụ Mạng Doanh nghiệp",
    "shortTitle": "Chương 2: Tầng Ứng dụng",
    "badge": "Dịch vụ Mạng",
    "icon": "💻",
    "totalSlides": 30,
    "desc": "Kiến trúc Client-Server & P2P, Socket & Port, DNS phân cấp & Phân giải đệ quy, DHCP 4 bước DORA, HTTP/1.1 vs HTTP/2/3, Cookies, Web Caching & CDN, Phân tích gói tin."
  },
  {
    "id": 3,
    "code": "CH3",
    "title": "Tầng Giao vận & Đảm bảo Luồng Dữ liệu (TCP & UDP)",
    "shortTitle": "Chương 3: Tầng Giao vận",
    "badge": "Truyền tin cậy",
    "icon": "⚡",
    "totalSlides": 30,
    "desc": "Ghép kênh/Phân kênh, UDP tối giản & Checksum, Nguyên lý RDT, Cấu trúc TCP Header, Bắt tay 3 bước & Ngắt kết nối, Tấn công SYN Flood, Điều khiển luồng & Điều khiển tắc nghẽn (AIMD)."
  },
  {
    "id": 4,
    "code": "CH4",
    "title": "Tầng Mạng & Quy hoạch IP Doanh nghiệp (IPv4, VLSM, NAT)",
    "shortTitle": "Chương 4: Tầng Mạng & IP",
    "badge": "Định địa chỉ",
    "icon": "🗺️",
    "totalSlides": 30,
    "desc": "Best-effort, IPv4 Header & TTL, Phân mảnh MTU, Classful vs CIDR, IP Private RFC 1918, Kỹ thuật chia mạng con VLSM chi tiết, Static NAT, Dynamic NAT, PAT, Bảng chuyển tiếp & Longest Prefix Match."
  },
  {
    "id": 5,
    "code": "CH5",
    "title": "Tầng Liên kết Dữ liệu & Thiết kế Campus LAN",
    "shortTitle": "Chương 5: Campus LAN & VLAN",
    "badge": "Switching",
    "icon": "🔌",
    "totalSlides": 30,
    "desc": "Framing & CRC, Khung Ethernet II, Địa chỉ MAC & ARP, Cơ chế học MAC của Switch, Collision Domain vs Broadcast Domain, VLAN 802.1Q tagging, Trunking, Native VLAN, Router-on-a-Stick, L3 Switch SVI."
  },
  {
    "id": 6,
    "code": "CH6",
    "title": "Tính Sẵn sàng Cao & Dự phòng Gateway (STP, HSRP, VRRP)",
    "shortTitle": "Chương 6: Dự phòng & STP",
    "badge": "High Availability",
    "icon": "🛡️",
    "totalSlides": 30,
    "desc": "Vòng lặp L2 & Bão quảng bá, Spanning Tree Protocol (STP 802.1D): Root Bridge, Root Port, Designated Port, Blocking; RSTP 802.1w & PortFast; Dự phòng L3 FHRP: HSRP Active/Standby & VRRP Master/Backup."
  },
  {
    "id": 7,
    "code": "CH7",
    "title": "Mạng Diện rộng (WAN) & Giao thức Định tuyến OSPF",
    "shortTitle": "Chương 7: WAN & OSPF",
    "badge": "Định tuyến",
    "icon": "🛰️",
    "totalSlides": 30,
    "desc": "Hạ tầng kết nối WAN, Định tuyến tĩnh vs Định tuyến động, Distance-Vector vs Link-State, OSPFv2: Giải thuật Dijkstra, Metric Cost = 10^8/BW, 5 gói tin OSPF, 7 trạng thái láng giềng, Bầu chọn DR/BDR, OSPF Multi-Area."
  },
  {
    "id": 8,
    "code": "CH8",
    "title": "An toàn Thông tin Doanh nghiệp & Tường lửa (ACL, DMZ)",
    "shortTitle": "Chương 8: An toàn & Tường lửa",
    "badge": "Bảo mật Mạng",
    "icon": "🔒",
    "totalSlides": 30,
    "desc": "Tam giác CIA, Các cuộc tấn công Sniffing, Spoofing, DoS/DDoS, Botnet; Cisco ACL: Standard ACL vs Extended ACL, Wildcard Mask; Phân vùng mạng Inside, Outside, DMZ; Tường lửa Stateless vs Stateful Inspection; IDS/IPS."
  },
  {
    "id": 9,
    "code": "CH9",
    "title": "Bảo mật Kênh truyền VPN & Tổng kết Đồ án Mạng",
    "shortTitle": "Chương 9: VPN & Đồ án",
    "badge": "Chuyên sâu & Đồ án",
    "icon": "🏆",
    "totalSlides": 30,
    "desc": "VPN Site-to-Site vs Remote Access, Bộ giao thức IPsec (AH/ESP, Tunnel/Transport Mode, IKE Phase 1/2), Nền tảng mật mã học (AES, RSA, Diffie-Hellman, SHA), SSL/TLS VPN & OpenVPN (TUN vs TAP, PKI), Tổng kết Đồ án Mạng Ngân hàng."
  }
];

const CHAPTERS_METADATA = CHAPTERS_META;

if (typeof window !== "undefined") { window.CHAPTERS_META = CHAPTERS_META; window.CHAPTERS_METADATA = CHAPTERS_META; }
