// Interactive Simulators for Computer Networking Hub
// 6 Interactive Models:
// 1. VLSM Subnet Calculator & Visualizer
// 2. TCP 3-Way Handshake & Teardown Simulator
// 3. 5-Layer Packet Encapsulation & Decapsulation Visualizer
// 4. OSPF Dijkstra Cost & Dynamic Routing Simulator
// 5. Cisco ACL Rule Matcher (Stateless vs Stateful)
// 6. OpenVPN Tunneling & AES Encapsulation Simulator

const SIMULATORS_DATA = [
  {
    id: "vlsm",
    title: "1. Bộ Tính Toán & Trực Quan Hóa Chia Mạng Con VLSM",
    badge: "Chương 4",
    desc: "Nhập mạng IP gốc và danh sách phòng ban với số host yêu cầu; hệ thống tự động sắp xếp giảm dần, tính toán chính xác Subnet Address, Subnet Mask, Usable Range, Broadcast và vẽ sơ đồ phân bổ trực quan.",
    renderFunc: "renderVlsmSimulator"
  },
  {
    id: "tcp_handshake",
    title: "2. Mô Phỏng Tương Tác Bắt Tay 3 Bước TCP (3-Way Handshake)",
    badge: "Chương 3",
    desc: "Từng bước khám phá cờ SYN, SYN-ACK, ACK, số tuần tự ISN và số xác nhận, kiểm soát luồng rwnd và kịch bản bắt tay 4 bước ngắt kết nối FIN-ACK.",
    renderFunc: "renderTcpSimulator"
  },
  {
    id: "encapsulation",
    title: "3. Trực Quan Hóa Quá Trình Đóng Gói 5 Tầng Mạng (Encapsulation)",
    badge: "Chương 1 & 2",
    desc: "Theo dõi hành trình của một thông điệp HTTP từ tầng Ứng dụng qua Giao vận (TCP Segment), Mạng (IP Packet), Liên kết dữ liệu (Ethernet Frame) tới Bitstream trên dây cáp.",
    renderFunc: "renderEncapsulationSimulator"
  },
  {
    id: "ospf_cost",
    title: "4. Ma Trận Tính Toán Metric OSPF & Tìm Đường Đi Tối Ưu (Dijkstra SPF)",
    badge: "Chương 7",
    desc: "Khám phá giải thuật Dijkstra SPF trên đồ thị 4 Router. Điều chỉnh băng thông các liên kết (FastEthernet, Gigabit, Serial) hoặc cắt đứt cáp để quan sát OSPF tự động tìm đường thay thế.",
    renderFunc: "renderOspfSimulator"
  },
  {
    id: "acl_matcher",
    title: "5. Trình Giả Lập & Kiểm Tra Luật Tường Lửa Cisco ACL (Top-Down Matcher)",
    badge: "Chương 8",
    desc: "Nhập gói tin thử nghiệm (IP nguồn, IP đích, Port, Giao thức) để kiểm tra quy trình so khớp Top-Down, First-Match và Implicit Deny Any trên Extended ACL.",
    renderFunc: "renderAclSimulator"
  },
  {
    id: "vpn_tunnel",
    title: "6. Trực Quan Hóa Đóng Gói Đường Hầm OpenVPN (TUN / UDP / AES)",
    badge: "Chương 9",
    desc: "Mổ xẻ quá trình gói tin nội bộ Private IP được mã hóa bằng AES-256-GCM, gắn HMAC-SHA256 và đóng gói vào trong một IP Header Public mới để chuyển tiếp qua Internet.",
    renderFunc: "renderVpnSimulator"
  }
];

if (typeof window !== "undefined") { window.SIMULATORS_DATA = SIMULATORS_DATA; }
