// Comprehensive Quiz Bank (225 Questions for Chapters 1 - 9 with Detailed Explanations)
const QUIZ_DATA = [
  {
    "id": 101,
    "chapter_id": 1,
    "question": "Điểm khác biệt cốt lõi nhất giữa mạng Chuyển mạch Kênh (Circuit Switching) và Chuyển mạch Gói (Packet Switching) là gì?",
    "options": [
      "Chuyển mạch kênh dành riêng tài nguyên đường truyền cố định cho mỗi phiên, còn chuyển mạch gói chia sẻ tài nguyên theo nhu cầu qua cơ chế ghép kênh thống kê.",
      "Chuyển mạch kênh sử dụng gói tin IP còn chuyển mạch gói sử dụng tần số vô tuyến.",
      "Chuyển mạch gói luôn có độ trễ bằng 0 còn chuyển mạch kênh luôn có độ trễ lớn.",
      "Chuyển mạch kênh không thể truyền giọng nói còn chuyển mạch gói chỉ truyền được văn bản."
    ],
    "answer": 0,
    "explanation": "Chuyển mạch kênh (như mạng điện thoại cố định PSTN) thiết lập kênh truyền vật lý và dành riêng (reserve) băng thông cố định cho suốt cuộc gọi, gây lãng phí lớn khi im lặng. Ngược lại, chuyển mạch gói (nền tảng của Internet) chia dữ liệu thành các gói tin nhỏ và truyền qua đường truyền dùng chung bằng cơ chế ghép kênh thống kê (statistical multiplexing), tối ưu hóa hiệu suất sử dụng mạng.",
    "tag": "Chuyển mạch gói vs Kênh",
    "difficulty": "Dễ"
  },
  {
    "id": 102,
    "chapter_id": 1,
    "question": "Tổng thời gian trễ một chặng (Nodal Delay) của gói tin trên router bao gồm 4 thành phần nào sau đây?",
    "options": [
      "Trễ xử lý nút ($d_{proc}$), Trễ xếp hàng ($d_{queue}$), Trễ truyền dẫn ($d_{trans}$), và Trễ lan truyền ($d_{prop}$).",
      "Trễ phần cứng, Trễ phần mềm, Trễ hệ điều hành, và Trễ ứng dụng.",
      "Trễ cáp đồng, Trễ cáp quang, Trễ vệ tinh, và Trễ Wi-Fi.",
      "Trễ phân mảnh, Trễ mã hóa, Trễ giải mã, và Trễ nén dữ liệu."
    ],
    "answer": 0,
    "explanation": "Công thức độ trễ chuẩn: $d_{nodal} = d_{proc} + d_{queue} + d_{trans} + d_{prop}$. Trong đó $d_{proc}$ là kiểm tra lỗi header, $d_{queue}$ là chờ trong hàng đợi xuất cổng, $d_{trans} = L/R$ là thời gian đẩy các bit lên đường truyền, và $d_{prop} = d/s$ là thời gian bit di chuyển vật lý trong môi trường truyền dẫn.",
    "tag": "Độ trễ mạng",
    "difficulty": "Dễ"
  },
  {
    "id": 103,
    "chapter_id": 1,
    "question": "Cho một gói tin có kích thước $L = 1.500$ byte và tốc độ truyền của cổng giao diện $R = 100$ Mbps ($10^8$ bps). Thời gian trễ truyền dẫn ($d_{trans}$) là bao nhiêu?",
    "options": [
      "0.12 ms ($120\\,\\mu\\text{s}$)",
      "1.5 ms",
      "0.015 ms",
      "12 ms"
    ],
    "answer": 0,
    "explanation": "$L = 1.500 \\times 8 = 12.000$ bit. $R = 100\\,\\text{Mbps} = 10^8\\,\\text{bps}$. $d_{trans} = \\frac{L}{R} = \\frac{12.000}{100.000.000} = 0.00012\\,\\text{giây} = 0.12\\,\\text{ms} = 120\\,\\mu\\text{s}$.",
    "tag": "Tính toán trễ",
    "difficulty": "Trung bình"
  },
  {
    "id": 104,
    "chapter_id": 1,
    "question": "Hiện tượng mất gói (Packet Loss) xảy ra chủ yếu ở đâu và do nguyên nhân gì?",
    "options": [
      "Tại hàng đợi bộ đệm (Queue Buffer) của Router khi tốc độ gói tin đến vượt quá tốc độ truyền cổng ra trong thời gian dài khiến bộ đệm bị tràn.",
      "Trên dây cáp quang do ánh sáng bị hấp thụ hoàn toàn.",
      "Tại card mạng máy tính người dùng do hết pin.",
      "Do giao thức TCP cố tình vứt bỏ gói tin để giảm tốc độ."
    ],
    "answer": 0,
    "explanation": "Khi lưu lượng đến cổng dồn dập (traffic intensity $La/R > 1$), hàng đợi trong bộ đệm router sẽ dài ra. Khi bộ đệm đầy (buffer overflow), các gói tin mới đến không còn chỗ chứa sẽ bị router tiêu hủy trực tiếp (dropped/lost).",
    "tag": "Độ trễ & Mất gói",
    "difficulty": "Trung bình"
  },
  {
    "id": 105,
    "chapter_id": 1,
    "question": "Thứ tự 5 tầng trong kiến trúc Internet (từ trên xuống dưới) và đơn vị dữ liệu (PDU) tương ứng ở mỗi tầng là:",
    "options": [
      "Ứng dụng (Message) $\\rightarrow$ Giao vận (Segment) $\\rightarrow$ Mạng (Datagram/Packet) $\\rightarrow$ Liên kết dữ liệu (Frame) $\\rightarrow$ Vật lý (Bit).",
      "Ứng dụng (Packet) $\\rightarrow$ Giao vận (Frame) $\\rightarrow$ Mạng (Segment) $\\rightarrow$ Liên kết dữ liệu (Message) $\\rightarrow$ Vật lý (Bit).",
      "Vật lý (Bit) $\\rightarrow$ Mạng (Packet) $\\rightarrow$ Giao vận (Segment) $\\rightarrow$ Liên kết dữ liệu (Frame) $\\rightarrow$ Ứng dụng (Message).",
      "Ứng dụng (Frame) $\\rightarrow$ Mạng (Datagram) $\\rightarrow$ Giao vận (Packet) $\\rightarrow$ Liên kết dữ liệu (Bit) $\\rightarrow$ Vật lý (Signal)."
    ],
    "answer": 0,
    "explanation": "Mô hình 5 tầng Internet chuẩn: 5-Application (Message) -> 4-Transport (Segment) -> 3-Network (Datagram/Packet) -> 2-Data Link (Frame) -> 1-Physical (Bit).",
    "tag": "Mô hình 5 tầng",
    "difficulty": "Dễ"
  },
  {
    "id": 106,
    "chapter_id": 1,
    "question": "Mô hình OSI 7 tầng bổ sung thêm hai tầng nào so với mô hình 5 tầng Internet, và chúng nằm ở vị trí nào?",
    "options": [
      "Tầng Trình bày (Presentation) và Tầng Phiên (Session), nằm giữa Tầng Ứng dụng và Tầng Giao vận.",
      "Tầng Bảo mật và Tầng Định tuyến, nằm giữa Tầng Mạng và Tầng Liên kết dữ liệu.",
      "Tầng Kiểm soát và Tầng Điều khiển, nằm dưới Tầng Vật lý.",
      "Tầng Người dùng và Tầng Dịch vụ, nằm trên Tầng Ứng dụng."
    ],
    "answer": 0,
    "explanation": "Mô hình tham chiếu OSI gồm 7 tầng: Application (7) -> Presentation (6) -> Session (5) -> Transport (4) -> Network (3) -> Data Link (2) -> Physical (1). Trong Internet, chức năng của Tầng 5 và Tầng 6 được tích hợp thẳng vào Tầng Ứng dụng.",
    "tag": "OSI 7 tầng",
    "difficulty": "Dễ"
  },
  {
    "id": 107,
    "chapter_id": 1,
    "question": "Thiết bị Bộ chuyển mạch (Switch Layer 2) và Bộ định tuyến (Router Layer 3) khác nhau cơ bản ở điểm nào?",
    "options": [
      "Switch L2 chuyển tiếp khung tin dựa trên địa chỉ MAC ở Tầng Liên kết dữ liệu; Router L3 định tuyến gói tin dựa trên địa chỉ IP ở Tầng Mạng.",
      "Switch chỉ kết nối được 2 máy tính, Router kết nối được 100 máy tính.",
      "Switch chạy giao thức OSPF, Router chạy giao thức Spanning Tree.",
      "Switch chỉ truyền được tín hiệu tương tự, Router truyền tín hiệu số."
    ],
    "answer": 0,
    "explanation": "Switch Layer 2 là thiết bị Tầng 2, tra cứu bảng CAM/MAC table để chuyển tiếp Ethernet Frame. Router Layer 3 là thiết bị Tầng 3, tra cứu bảng định tuyến Routing Table (FIB) dựa trên IP Header để chuyển tiếp IP Packet giữa các mạng khác nhau.",
    "tag": "Switch vs Router",
    "difficulty": "Dễ"
  },
  {
    "id": 108,
    "chapter_id": 1,
    "question": "Quá trình một tầng thêm phần tiêu đề (Header) của mình vào dữ liệu nhận từ tầng phía trên trước khi chuyển xuống tầng dưới được gọi là:",
    "options": [
      "Đóng gói (Encapsulation)",
      "Giải nén (Decompression)",
      "Mở gói (Decapsulation)",
      "Định tuyến (Routing)"
    ],
    "answer": 0,
    "explanation": "Encapsulation (Đóng gói) là nguyên lý cơ bản của mạng máy tính: Mỗi tầng bọc Payload từ tầng trên bằng Header chứa thông tin điều khiển của tầng mình (như TCP Header, IP Header, Ethernet Header). Quá trình ngược lại ở bên nhận gọi là Decapsulation (Mở gói).",
    "tag": "Đóng gói dữ liệu",
    "difficulty": "Dễ"
  },
  {
    "id": 109,
    "chapter_id": 1,
    "question": "Trong mô hình thiết kế mạng phân cấp 3 lớp của Cisco (Cisco 3-Tier Hierarchical Model), ba lớp đó là gì?",
    "options": [
      "Lớp Lõi (Core), Lớp Phân phối (Distribution), và Lớp Truy cập (Access).",
      "Lớp Máy chủ, Lớp Mạng, và Lớp Người dùng.",
      "Lớp Cáp quang, Lớp Cáp đồng, và Lớp Wi-Fi.",
      "Lớp Tường lửa, Lớp Proxy, và Lớp NAT."
    ],
    "answer": 0,
    "explanation": "Mô hình 3 lớp kinh điển của Cisco: Access Layer (kết nối trực tiếp thiết bị đầu cuối), Distribution Layer (định tuyến liên VLAN, áp dụng chính sách ACL, QoS), và Core Layer (đường trục tốc độ siêu cao chuyển mạch nhanh không lọc gói).",
    "tag": "Mô hình mạng Cisco",
    "difficulty": "Trung bình"
  },
  {
    "id": 110,
    "chapter_id": 1,
    "question": "Băng thông (Bandwidth / Throughput) và Tốc độ lan truyền (Propagation Speed) khác nhau như thế nào?",
    "options": [
      "Băng thông là số bit có thể bơm vào đường truyền trong một giây ($R$ bps); Tốc độ lan truyền là tốc độ di chuyển vật lý của tín hiệu trên dây dẫn (xấp xỉ $2 \\times 10^8$ m/s trong cáp quang).",
      "Băng thông di chuyển theo tốc độ ánh sáng, tốc độ lan truyền di chuyển theo tốc độ âm thanh.",
      "Băng thông đo bằng mét, tốc độ lan truyền đo bằng Hertz.",
      "Hai khái niệm này hoàn toàn đồng nghĩa và có thể thay thế cho nhau."
    ],
    "answer": 0,
    "explanation": "Băng thông (Bandwidth $R$) quyết định độ rộng của 'ống dẫn' (đẩy được bao nhiêu bit/s lên cáp), còn tốc độ lan truyền ($s$) phụ thuộc vào môi trường vật lý (ánh sáng trong sợi quang $\\approx 2 \\times 10^8$ m/s). Tăng băng thông từ 10 Mbps lên 1 Gbps chỉ làm giảm trễ truyền dẫn ($d_{trans}$), hoàn toàn không làm sóng ánh sáng chạy nhanh hơn ($d_{prop}$ không đổi).",
    "tag": "Băng thông vs Lan truyền",
    "difficulty": "Trung bình"
  },
  {
    "id": 111,
    "chapter_id": 1,
    "question": "Công cụ nào cho phép bắt và mổ xẻ cấu trúc từng trường nhị phân trong gói tin trên card mạng?",
    "options": [
      "Wireshark",
      "Notepad++",
      "Microsoft Excel",
      "Adobe Photoshop"
    ],
    "answer": 0,
    "explanation": "Wireshark là phần mềm phân tích giao thức mạng (Packet Analyzer / Sniffer) chuẩn công nghiệp, cho phép xem chi tiết từng byte trong Frame, IP Header, TCP Header và Payload ứng dụng.",
    "tag": "Công cụ phân tích mạng",
    "difficulty": "Dễ"
  },
  {
    "id": 112,
    "chapter_id": 1,
    "question": "Phần mềm mô phỏng hệ thống mạng GNS3 chạy hệ điều hành thực tế của các thiết bị mạng (Cisco IOS) thông qua trình giả lập nào?",
    "options": [
      "Dynamips",
      "DosBox",
      "VirtualBox Guest Additions",
      "Java Runtime Environment"
    ],
    "answer": 0,
    "explanation": "GNS3 sử dụng trình giả lập Dynamips để chạy các file image hệ điều hành Cisco IOS thực tế (như Cisco c7200), đem lại hành vi và giao diện dòng lệnh 100% giống thiết bị thật.",
    "tag": "GNS3 Lab",
    "difficulty": "Dễ"
  },
  {
    "id": 113,
    "chapter_id": 1,
    "question": "Một liên kết có chiều dài khoảng cách $d = 2.000$ km, tốc độ lan truyền sóng $s = 2 \\times 10^8$ m/s. Trễ lan truyền ($d_{prop}$) là bao nhiêu?",
    "options": [
      "10 ms",
      "1 ms",
      "100 ms",
      "0.1 ms"
    ],
    "answer": 0,
    "explanation": "$d = 2.000\\,\\text{km} = 2 \\times 10^6\\,\\text{m}$. $s = 2 \\times 10^8\\,\\text{m/s}$. $d_{prop} = \\frac{d}{s} = \\frac{2 \\times 10^6}{2 \\times 10^8} = 0.01\\,\\text{giây} = 10\\,\\text{ms}$.",
    "tag": "Tính toán trễ",
    "difficulty": "Trung bình"
  },
  {
    "id": 114,
    "chapter_id": 1,
    "question": "Cường độ lưu lượng (Traffic Intensity) tại một cổng ra router được tính bằng công thức $\\frac{La}{R}$. Nếu $\\frac{La}{R} > 1$, điều gì chắc chắn sẽ xảy ra?",
    "options": [
      "Hàng đợi liên tục tăng độ dài và gói tin sẽ bị mất mát (Packet Loss) do tràn bộ đệm.",
      "Tốc độ truyền của đường truyền tự động tăng lên để đáp ứng.",
      "Thời gian trễ xếp hàng giảm về 0.",
      "Router tự động ngắt nguồn điện để bảo vệ phần cứng."
    ],
    "answer": 0,
    "explanation": "Khi tốc độ bit đến ($La$) lớn hơn năng lực xử lý đẩy bit của đường truyền ($R$), hàng đợi sẽ tăng không giới hạn theo thời gian và gây mất gói do bộ đệm đầy.",
    "tag": "Độ trễ & Hàng đợi",
    "difficulty": "Trung bình"
  },
  {
    "id": 115,
    "chapter_id": 1,
    "question": "Trường TTL (Time to Live) trong IPv4 Header có mục đích chính là gì?",
    "options": [
      "Ngăn chặn gói tin di chuyển vô hạn trong mạng do vòng lặp định tuyến (Routing Loop).",
      "Đo thời gian truyền tải gói tin tính bằng mili-giây.",
      "Quy định thời gian sống của máy chủ gửi tin.",
      "Xác định độ ưu tiên chất lượng dịch vụ QoS."
    ],
    "answer": 0,
    "explanation": "Mỗi khi gói tin đi qua một router (1 hop), router giảm giá trị TTL đi 1. Khi TTL = 0, router tiêu hủy gói tin và gửi lại thông điệp ICMP Time Exceeded (Type 11) cho nguồn, giúp gói tin không bị lặp vô tận.",
    "tag": "IPv4 Header",
    "difficulty": "Dễ"
  },
  {
    "id": 116,
    "chapter_id": 1,
    "question": "Giao thức ICMP (Internet Control Message Protocol) được sử dụng bởi lệnh nào sau đây để kiểm tra kết nối mạng?",
    "options": [
      "ping và traceroute",
      "nslookup và dig",
      "ssh và telnet",
      "ftp và tftp"
    ],
    "answer": 0,
    "explanation": "Lệnh `ping` gửi gói ICMP Echo Request (Type 8) và chờ ICMP Echo Reply (Type 0). Lệnh `traceroute` sử dụng các gói tin với TTL tăng dần từ 1, 2, 3... để khai thác gói ICMP Time Exceeded từ các router trên đường đi.",
    "tag": "ICMP & Lệnh mạng",
    "difficulty": "Dễ"
  },
  {
    "id": 117,
    "chapter_id": 1,
    "question": "Trong mô hình chuyển mạch gói Store-and-Forward, router sẽ làm gì trước khi bắt đầu chuyển tiếp gói tin sang liên kết kế tiếp?",
    "options": [
      "Phải nhận đầy đủ toàn bộ các bit của gói tin và kiểm tra lỗi kiểm tra (checksum) trước khi chuyển tiếp.",
      "Chuyển tiếp bit đầu tiên ngay khi nhận được mà không cần đợi các bit còn lại.",
      "Lưu gói tin vào ổ cứng vĩnh viễn.",
      "Gửi gói tin sang 2 router khác nhau cùng lúc."
    ],
    "answer": 0,
    "explanation": "Nguyên lý Store-and-Forward (Lưu trữ và chuyển tiếp): Router phải lưu toàn bộ gói tin vào bộ đệm, xác nhận gói không bị hỏng bit qua checksum, tra bảng định tuyến rồi mới truyền các bit ra cổng kế tiếp.",
    "tag": "Store-and-Forward",
    "difficulty": "Trung bình"
  },
  {
    "id": 118,
    "chapter_id": 1,
    "question": "Hai kỹ thuật phân chia kênh truyền trong Chuyển mạch Kênh (Circuit Switching) là:",
    "options": [
      "FDM (Frequency-Division Multiplexing) và TDM (Time-Division Multiplexing)",
      "TCP và UDP",
      "HTTP và DNS",
      "LAN và WAN"
    ],
    "answer": 0,
    "explanation": "FDM (Ghép kênh phân chia theo tần số): Kênh truyền chia thành các dải tần số riêng biệt cho mỗi kết nối. TDM (Ghép kênh phân chia theo thời gian): Kênh truyền chia thành các khe thời gian (time slots) tuần hoàn.",
    "tag": "Chuyển mạch kênh",
    "difficulty": "Trung bình"
  },
  {
    "id": 119,
    "chapter_id": 1,
    "question": "Một tổ chức quản lý địa chỉ IP và tên miền toàn cầu là:",
    "options": [
      "ICANN (Internet Corporation for Assigned Names and Numbers)",
      "IEEE",
      "ISO",
      "W3C"
    ],
    "answer": 0,
    "explanation": "ICANN là tổ chức phi lợi nhuận quốc tế chịu trách nhiệm điều phối hệ thống định danh không gian địa chỉ IP và tên miền cấp cao toàn cầu.",
    "tag": "Tổ chức mạng",
    "difficulty": "Dễ"
  },
  {
    "id": 120,
    "chapter_id": 1,
    "question": "Tốc độ truyền dữ liệu của chuẩn Gigabit Ethernet là bao nhiêu?",
    "options": [
      "1.000 Mbps (1 Gbps)",
      "100 Mbps",
      "10 Mbps",
      "10.000 Mbps"
    ],
    "answer": 0,
    "explanation": "Fast Ethernet = 100 Mbps; Gigabit Ethernet = 1.000 Mbps = 1 Gbps; 10-Gigabit Ethernet = 10 Gbps.",
    "tag": "Chuẩn Ethernet",
    "difficulty": "Dễ"
  },
  {
    "id": 121,
    "chapter_id": 1,
    "question": "Trong kiến trúc mạng doanh nghiệp, chức năng chính của Lớp Phân phối (Distribution Layer) là gì?",
    "options": [
      "Gom lưu lượng từ các Access Switch, thực hiện định tuyến liên VLAN, áp dụng chính sách lọc gói ACL và QoS.",
      "Cắm trực tiếp dây mạng vào máy tính người dùng và máy in.",
      "Đóng vai trò đường trục siêu tốc kết nối xuyên quốc gia.",
      "Chỉ làm nhiệm vụ cấp phát nguồn điện dự phòng."
    ],
    "answer": 0,
    "explanation": "Distribution Layer là cầu nối trung gian: Gom kết nối từ Access Layer, làm Gateway mặc định (Default Gateway) cho các VLAN, chạy định tuyến L3 và áp dụng bảo mật bằng ACL.",
    "tag": "Mô hình mạng Cisco",
    "difficulty": "Trung bình"
  },
  {
    "id": 122,
    "chapter_id": 1,
    "question": "Hiện tượng thắt nút cổ chai (Bottleneck Link) trong mạng là gì?",
    "options": [
      "Liên kết trên đường truyền đầu-cuối có dung lượng thông lượng (Throughput) nhỏ nhất, giới hạn tốc độ của toàn bộ phiên truyền tải.",
      "Dây cáp bị gập khúc làm đứt sợi đồng.",
      "Router bị quá nhiệt làm giảm xung nhịp vi xử lý.",
      "Máy chủ bị virus tấn công."
    ],
    "answer": 0,
    "explanation": "Thông lượng đầu-cuối của một kết nối bằng: $\\text{Throughput} = \\min(R_1, R_2, \\dots, R_n)$. Liên kết có băng thông thấp nhất chính là nút thắt cổ chai quyết định tốc độ tối đa.",
    "tag": "Throughput",
    "difficulty": "Dễ"
  },
  {
    "id": 123,
    "chapter_id": 1,
    "question": "Tài liệu tiêu chuẩn kỹ thuật chính thức quy định các giao thức Internet (như IP, TCP, HTTP) được gọi là:",
    "options": [
      "RFC (Request for Comments) do IETF ban hành.",
      "ISO 9001",
      "White Paper của Microsoft",
      "Sách giáo khoa đại học"
    ],
    "answer": 0,
    "explanation": "RFC (Request for Comments) do IETF (Internet Engineering Task Force) công bố là tài liệu quy chuẩn kỹ thuật mở chính thức cho toàn bộ thế giới Internet.",
    "tag": "Chuẩn Internet",
    "difficulty": "Dễ"
  },
  {
    "id": 124,
    "chapter_id": 1,
    "question": "Một mạng máy tính nội bộ trong phạm vi một văn phòng hoặc tòa nhà do doanh nghiệp tự sở hữu và quản lý thuộc loại mạng nào?",
    "options": [
      "LAN (Local Area Network)",
      "WAN (Wide Area Network)",
      "MAN (Metropolitan Area Network)",
      "SAN (Storage Area Network)"
    ],
    "answer": 0,
    "explanation": "LAN là mạng cục bộ phạm vi nhỏ trong tòa nhà; WAN là mạng diện rộng kết nối các chi nhánh liên tỉnh hoặc xuyên quốc gia qua đường thuê bao viễn thông.",
    "tag": "Phân loại mạng",
    "difficulty": "Dễ"
  },
  {
    "id": 125,
    "chapter_id": 1,
    "question": "Khi gửi email từ máy khách tới máy chủ mail, giao thức ở tầng Ứng dụng thường được sử dụng là gì?",
    "options": [
      "SMTP (Simple Mail Transfer Protocol)",
      "POP3",
      "IMAP",
      "SNMP"
    ],
    "answer": 0,
    "explanation": "SMTP (cổng 25 hoặc 587) là giao thức đẩy thư (Push protocol) dùng để gửi email từ client lên server hoặc giữa các mail server. POP3 và IMAP là giao thức kéo thư (Pull protocol) để người dùng tải thư về đọc.",
    "tag": "Giao thức email",
    "difficulty": "Dễ"
  },
  {
    "id": 201,
    "chapter_id": 2,
    "question": "Mô hình kiến trúc ứng dụng mạng P2P (Peer-to-Peer) khác với Client-Server ở điểm cơ bản nào?",
    "options": [
      "P2P không có máy chủ trung tâm luôn bật; các nút mạng (Peers) vừa đóng vai trò máy khách vừa đóng vai trò máy chủ và có khả năng tự mở rộng quy mô (Self-scalability).",
      "P2P chỉ chạy được trên mạng không dây, Client-Server chỉ chạy trên cáp quang.",
      "P2P bắt buộc phải trả phí bản quyền cho Microsoft.",
      "Client-Server không cần địa chỉ IP, P2P cần 2 địa chỉ IP cho mỗi máy."
    ],
    "answer": 0,
    "explanation": "Mô hình Client-Server có máy chủ cố định với IP tĩnh luôn bật. Mô hình P2P (như BitTorrent) không có server tập trung, mỗi peer khi tải về một đoạn file thì đồng thời tải lên các đoạn file khác cho các peer còn lại, tạo nên tính tự mở rộng quy mô phi thường.",
    "tag": "Kiến trúc ứng dụng",
    "difficulty": "Dễ"
  },
  {
    "id": 202,
    "chapter_id": 2,
    "question": "Một Socket mạng được định danh duy nhất bởi cặp thông tin nào?",
    "options": [
      "Địa chỉ IP và Số hiệu Cổng (Port Number)",
      "Địa chỉ MAC và Tên máy tính",
      "Tên miền URL và Mã định danh ổ cứng",
      "Số tài khoản người dùng và Mật khẩu"
    ],
    "answer": 0,
    "explanation": "Socket là cánh cửa giao tiếp giữa tiến trình ứng dụng và ngăn xếp mạng hệ điều hành, được định danh bởi cặp (IP Address, Port Number).",
    "tag": "Socket & Port",
    "difficulty": "Dễ"
  },
  {
    "id": 203,
    "chapter_id": 2,
    "question": "Số hiệu cổng chuẩn mặc định của các dịch vụ DNS, HTTP, HTTPS và DHCP Server lần lượt là:",
    "options": [
      "53, 80, 443, 67",
      "22, 23, 25, 110",
      "80, 443, 8080, 3306",
      "53, 8080, 443, 68"
    ],
    "answer": 0,
    "explanation": "DNS = UDP/TCP 53; HTTP = TCP 80; HTTPS = TCP 443; DHCP Server = UDP 67 (DHCP Client = UDP 68).",
    "tag": "Số hiệu cổng Well-known",
    "difficulty": "Dễ"
  },
  {
    "id": 204,
    "chapter_id": 2,
    "question": "Hệ thống phân giải tên miền (DNS) hoạt động dựa trên cơ sở dữ liệu phân tán phân cấp gồm 3 cấp máy chủ chính là gì?",
    "options": [
      "Root DNS Server, TLD (Top-Level Domain) Server, và Authoritative DNS Server.",
      "Primary DNS, Secondary DNS, và Backup DNS.",
      "Master DNS, Slave DNS, và Cache DNS.",
      "Google DNS, Cloudflare DNS, và OpenDNS."
    ],
    "answer": 0,
    "explanation": "Cây phân cấp DNS: 13 cụm Root DNS Servers -> TLD Servers (.com, .net, .vn do cơ quan quản lý tên miền vận hành) -> Authoritative Servers (chứa bản ghi chính thức của từng tổ chức/doanh nghiệp).",
    "tag": "Cấu trúc DNS",
    "difficulty": "Dễ"
  },
  {
    "id": 205,
    "chapter_id": 2,
    "question": "Trong DNS, bản ghi loại A, AAAA, CNAME và MX có chức năng tương ứng là:",
    "options": [
      "A: ánh xạ tên miền sang IPv4; AAAA: sang IPv6; CNAME: tên miền bí danh (Canonical name); MX: chỉ định máy chủ Mail.",
      "A: máy chủ Mail; AAAA: máy chủ Web; CNAME: địa chỉ IPv4; MX: địa chỉ IPv6.",
      "A: địa chỉ MAC; AAAA: địa chỉ IP; CNAME: tên máy tính; MX: mã băm mật khẩu.",
      "A: xác thực chữ ký; AAAA: chứng chỉ SSL; CNAME: cấp phát IP động; MX: phân giải ngược."
    ],
    "answer": 0,
    "explanation": "Bản ghi tài nguyên DNS (Resource Record - RR): A (IPv4 32-bit), AAAA (IPv6 128-bit), CNAME (tên miền đại diện trỏ về tên chính thức), MX (Mail Exchange phục vụ định tuyến email).",
    "tag": "Bản ghi DNS",
    "difficulty": "Trung bình"
  },
  {
    "id": 206,
    "chapter_id": 2,
    "question": "Quy trình cấp phát địa chỉ IP động của giao thức DHCP diễn ra qua 4 bước (DORA) theo thứ tự nào?",
    "options": [
      "DHCP Discover $\\rightarrow$ DHCP Offer $\\rightarrow$ DHCP Request $\\rightarrow$ DHCP Acknowledgment (ACK)",
      "DHCP Request $\\rightarrow$ DHCP Response $\\rightarrow$ DHCP Accept $\\rightarrow$ DHCP Complete",
      "DHCP Probe $\\rightarrow$ DHCP Assign $\\rightarrow$ DHCP Confirm $\\rightarrow$ DHCP Bind",
      "DHCP Hello $\\rightarrow$ DHCP Offer $\\rightarrow$ DHCP Join $\\rightarrow$ DHCP Finish"
    ],
    "answer": 0,
    "explanation": "Chu trình DORA: Discover (Client phát broadcast tìm server) -> Offer (Server đề xuất cấu hình IP) -> Request (Client chọn cấu hình và xin cấp chính thức) -> ACK (Server xác nhận và bắt đầu tính thời gian thuê Lease Time).",
    "tag": "DHCP DORA",
    "difficulty": "Dễ"
  },
  {
    "id": 207,
    "chapter_id": 2,
    "question": "Tại sao trong bước DHCP Discover, máy tính Client phải gửi gói tin dạng Broadcast ($255.255.255.255$)?",
    "options": [
      "Vì lúc này Client chưa có địa chỉ IP và không biết địa chỉ IP của DHCP Server trong mạng.",
      "Để kiểm tra xem dây cáp mạng có bị đứt hay không.",
      "Vì giao thức DHCP không cho phép gửi Unicast.",
      "Để gửi thông báo cho tất cả người dùng trong phòng chat."
    ],
    "answer": 0,
    "explanation": "Khi vừa khởi động, máy tính chưa có IP hợp lệ ($0.0.0.0$) và chưa biết IP của Server nào đang trực, nên buộc phải gửi gói tin UDP cổng 67 dạng Broadcast tới toàn bộ mạng LAN để tìm máy chủ.",
    "tag": "DHCP DORA",
    "difficulty": "Trung bình"
  },
  {
    "id": 208,
    "chapter_id": 2,
    "question": "Khi DHCP Server nằm ở một phân vùng mạng khác (khác VLAN), thiết bị nào đóng vai trò chuyển tiếp gói tin Broadcast thành Unicast và câu lệnh Cisco tương ứng là gì?",
    "options": [
      "Router / L3 Switch đóng vai trò DHCP Relay Agent, sử dụng lệnh `ip helper-address <IP_Server>` trên interface Gateway.",
      "Access Switch, sử dụng lệnh `switchport mode trunk`.",
      "Firewall, sử dụng lệnh `deny ip any any`.",
      "Máy chủ DNS, sử dụng lệnh `ip dns server`."
    ],
    "answer": 0,
    "explanation": "Gói tin Broadcast không thể vượt qua Router. Tính năng DHCP Relay Agent (lệnh `ip helper-address`) trên cổng Gateway của Router sẽ chặn bắt gói DHCP Discover broadcast, chuyển đổi thành gói Unicast gửi thẳng tới địa chỉ IP của DHCP Server ở xa.",
    "tag": "DHCP Relay",
    "difficulty": "Trung bình"
  },
  {
    "id": 209,
    "chapter_id": 2,
    "question": "Điểm cải tiến đột phá nhất của giao thức HTTP/1.1 so với HTTP/1.0 là gì?",
    "options": [
      "Hỗ trợ kết nối bền bỉ (Persistent Connection) và cơ chế Pipelining, cho phép gửi nhiều yêu cầu trên cùng 1 kết nối TCP duy nhất.",
      "Tự động mã hóa dữ liệu mà không cần chứng chỉ SSL.",
      "Chuyển sang sử dụng giao thức vận chuyển UDP.",
      "Loại bỏ hoàn toàn mã phản hồi trạng thái HTTP status code."
    ],
    "answer": 0,
    "explanation": "HTTP/1.0 mở một kết nối TCP riêng biệt cho mỗi đối tượng (ảnh, css, js) rồi đóng ngay, làm tăng gấp bội độ trễ bắt tay 3 bước ($2 \\times RTT$). HTTP/1.1 giới thiệu Persistent Connection (`Connection: keep-alive`), giữ nguyên kết nối TCP để truyền liên tiếp nhiều tài nguyên.",
    "tag": "HTTP/1.0 vs 1.1",
    "difficulty": "Trung bình"
  },
  {
    "id": 210,
    "chapter_id": 2,
    "question": "HTTP/2 giải quyết hiện tượng nghẽn đầu hàng (Head-of-Line Blocking) ở tầng ứng dụng của HTTP/1.1 bằng kỹ thuật nào?",
    "options": [
      "Ghép kênh đa luồng nhị phân (Binary Framing & Multiplexing Streams) trên một kết nối TCP duy nhất.",
      "Tăng số cổng TCP lên 1000 cổng cùng lúc.",
      "Bắt buộc người dùng cài thêm phần mềm nén file WinRAR.",
      "Chuyển toàn bộ dữ liệu trang web thành file âm thanh."
    ],
    "answer": 0,
    "explanation": "HTTP/2 chuyển từ định dạng văn bản sang khung nhị phân (Binary Frames) và chia nhỏ thông điệp thành các luồng (Streams) lồng ghép xen kẽ nhau (Multiplexing), giúp gói tin nhỏ không bị chặn đứng bởi gói tin lớn phía trước.",
    "tag": "HTTP/2",
    "difficulty": "Trung bình"
  },
  {
    "id": 211,
    "chapter_id": 2,
    "question": "Giao thức HTTP/3 có bước nhảy vọt mang tính cách mạng nào về giao thức tầng giao vận bên dưới?",
    "options": [
      "Thay thế hoàn toàn TCP bằng giao thức QUIC chạy trên nền UDP, loại bỏ triệt để hiện tượng HoL Blocking ở cả tầng giao vận.",
      "Chạy trực tiếp trên Tầng Liên kết dữ liệu không cần IP.",
      "Sử dụng cáp quang chuyên dụng riêng biệt.",
      "Quay trở lại dùng giao thức NetBIOS."
    ],
    "answer": 0,
    "explanation": "HTTP/3 thay thế TCP bằng QUIC (Quick UDP Internet Connections). Vì QUIC chạy trên UDP, việc mất gói trên một luồng dữ liệu không làm nghẽn các luồng khác, đồng thời tích hợp sẵn mã hóa TLS 1.3 và cho phép bắt tay 0-RTT.",
    "tag": "HTTP/3 & QUIC",
    "difficulty": "Trung bình"
  },
  {
    "id": 212,
    "chapter_id": 2,
    "question": "Vì bản thân giao thức HTTP là giao thức phi trạng thái (Stateless), các trang thương mại điện tử duy trì giỏ hàng và phiên đăng nhập của người dùng bằng cách nào?",
    "options": [
      "Sử dụng Cookie: Server gửi tiêu đề `Set-Cookie` và Client lưu trữ rồi tự động gửi lại trong tiêu đề `Cookie` ở các yêu cầu tiếp theo.",
      "Ghi nhớ địa chỉ MAC của card mạng máy khách.",
      "Bắt người dùng nhập lại mật khẩu sau mỗi cú click chuột.",
      "Lưu trạng thái vào bảng định tuyến của router viễn thông."
    ],
    "answer": 0,
    "explanation": "Cơ chế Cookie (RFC 6265) tạo ra trạng thái phía trên HTTP: Server sinh ra Session ID ngẫu nhiên gửi qua `Set-Cookie`, trình duyệt lưu vào bộ nhớ và tự động đính kèm `Cookie: session_id=...` trong mọi HTTP Request gửi tới cùng domain.",
    "tag": "HTTP Cookie",
    "difficulty": "Dễ"
  },
  {
    "id": 213,
    "chapter_id": 2,
    "question": "Máy chủ Proxy / Web Cache sử dụng tiêu đề HTTP nào để kiểm tra xem bản sao nội dung trong bộ nhớ đệm có bị thay đổi trên máy chủ gốc hay chưa mà không cần tải lại toàn bộ nội dung?",
    "options": [
      "`If-Modified-Since` hoặc `If-None-Match` (kèm theo ETag)",
      "`Content-Type: text/html`",
      "`User-Agent: Chrome`",
      "`Host: example.com`"
    ],
    "answer": 0,
    "explanation": "Kỹ thuật Conditional GET: Client/Proxy gửi yêu cầu kèm `If-Modified-Since: <Date>` hoặc `If-None-Match: <ETag>`. Nếu file chưa đổi, Server gốc chỉ trả về mã trạng thái nhẹ `304 Not Modified` mà không gửi lại Body, tiết kiệm tối đa băng thông.",
    "tag": "Web Cache",
    "difficulty": "Trung bình"
  },
  {
    "id": 214,
    "chapter_id": 2,
    "question": "Mạng phân phối nội dung (CDN - Content Delivery Network) tăng tốc độ tải trang web và giảm tải cho máy chủ gốc bằng cách nào?",
    "options": [
      "Đặt các cụm máy chủ đệm (Edge Servers) phân tán địa lý gần người dùng nhất và điều hướng người dùng tới máy chủ gần nhất bằng DNS.",
      "Nâng cấp chip vi xử lý của người dùng từ xa.",
      "Xóa bớt ảnh và video trên trang web.",
      "Ép người dùng sử dụng mạng 5G."
    ],
    "answer": 0,
    "explanation": "CDN (như Cloudflare, Akamai) đặt hàng nghìn máy chủ biên (Points of Presence - PoP) tại các thành phố lớn trên thế giới. Khi người dùng truy vấn, DNS của CDN trả về IP của máy chủ biên ở gần nhất để phục vụ dữ liệu đệm với độ trễ RTT cực thấp.",
    "tag": "Hạ tầng CDN",
    "difficulty": "Dễ"
  },
  {
    "id": 215,
    "chapter_id": 2,
    "question": "Mã trạng thái HTTP (Status Code) nào sau đây biểu thị yêu cầu thành công, chuyển hướng vĩnh viễn, không tìm thấy tài nguyên, và lỗi máy chủ nội bộ lần lượt là:",
    "options": [
      "200 OK, 301 Moved Permanently, 404 Not Found, 500 Internal Server Error",
      "100 Continue, 200 OK, 302 Found, 403 Forbidden",
      "404 Not Found, 200 OK, 500 Error, 301 Moved",
      "200 OK, 400 Bad Request, 401 Unauthorized, 503 Unavailable"
    ],
    "answer": 0,
    "explanation": "Quy ước mã HTTP: 2xx (Thành công: 200 OK), 3xx (Chuyển hướng: 301 Moved, 304 Not Modified), 4xx (Lỗi phía Client: 400 Bad Request, 403 Forbidden, 404 Not Found), 5xx (Lỗi phía Server: 500 Internal Server Error, 503 Service Unavailable).",
    "tag": "HTTP Status Codes",
    "difficulty": "Dễ"
  },
  {
    "id": 216,
    "chapter_id": 2,
    "question": "Phương thức HTTP nào sau đây được thiết kế để gửi dữ liệu nhạy cảm (như mật khẩu, thông tin thẻ ngân hàng) lên máy chủ trong phần thân (Body) của thông điệp?",
    "options": [
      "POST",
      "GET",
      "HEAD",
      "OPTIONS"
    ],
    "answer": 0,
    "explanation": "Phương thức GET đính kèm tham số trực tiếp trên thanh địa chỉ URL (`?user=admin&pass=123`), rất nguy hiểm và dễ bị lưu trong lịch sử trình duyệt. POST đặt tham số trong phần thân (Message Body) nên an toàn hơn khi kết hợp mã hóa HTTPS.",
    "tag": "Phương thức HTTP",
    "difficulty": "Dễ"
  },
  {
    "id": 217,
    "chapter_id": 2,
    "question": "Truy vấn DNS Đệ quy (Recursive Query) và Truy vấn DNS Lặp (Iterative Query) khác nhau ở điểm nào?",
    "options": [
      "Truy vấn đệ quy ủy thác hoàn toàn việc tìm kiếm cho máy chủ DNS được hỏi; truy vấn lặp trả về địa chỉ IP của máy chủ kế tiếp để bên hỏi tự đi hỏi tiếp.",
      "Truy vấn đệ quy dùng cho IPv4, truy vấn lặp dùng cho IPv6.",
      "Truy vấn đệ quy gửi qua email, truy vấn lặp gửi qua tin nhắn SMS.",
      "Truy vấn lặp chỉ hỏi được máy chủ Google."
    ],
    "answer": 0,
    "explanation": "Trong Recursive Query, máy trạm chỉ hỏi Local DNS Server một lần và Local DNS Server chịu trách nhiệm đi hỏi khắp thế giới rồi trả kết quả cuối cùng. Trong Iterative Query, mỗi server khi không biết câu trả lời sẽ đáp: 'Tôi không biết, bạn hãy đi hỏi TLD Server này tại địa chỉ IP X'.",
    "tag": "DNS Query Types",
    "difficulty": "Trung bình"
  },
  {
    "id": 218,
    "chapter_id": 2,
    "question": "Trường TTL (Time to Live) trong bản ghi DNS Resource Record có ý nghĩa gì?",
    "options": [
      "Thời gian (tính bằng giây) mà bản ghi DNS được phép lưu trong bộ nhớ đệm (Cache) của các máy chủ trung gian trước khi bị xóa.",
      "Thời gian tên miền còn hiệu lực trước khi phải gia hạn tiền.",
      "Số lần máy chủ web được phép khởi động lại.",
      "Số lượng ký tự tối đa của tên miền."
    ],
    "answer": 0,
    "explanation": "DNS TTL quy định thời gian sống của bản ghi trong Cache (ví dụ 86400 giây = 24 giờ). Hết thời gian này, máy chủ trung gian buộc phải truy vấn lại Server gốc để cập nhật IP mới.",
    "tag": "DNS Caching",
    "difficulty": "Dễ"
  },
  {
    "id": 219,
    "chapter_id": 2,
    "question": "Tấn công đầu độc bộ nhớ đệm DNS (DNS Cache Poisoning) gây ra hậu quả gì?",
    "options": [
      "Tin tặc đưa bản ghi IP giả mạo vào bộ nhớ đệm DNS, khiến người dùng gõ đúng địa chỉ trang web ngân hàng nhưng bị dẫn sang trang web lừa đảo của tin tặc.",
      "Làm hỏng card mạng của máy chủ DNS.",
      "Xóa toàn bộ mã nguồn của trang web trên máy chủ.",
      "Đổi tên miền của công ty thành tên miền khác."
    ],
    "answer": 0,
    "explanation": "DNS Cache Poisoning đánh lừa máy chủ DNS lưu địa chỉ IP độc hại vào cache. Giải pháp ngăn chặn tiêu chuẩn là triển khai công nghệ mở rộng an ninh DNSSEC (DNS Security Extensions) có chữ ký số mã hóa.",
    "tag": "An ninh DNS",
    "difficulty": "Trung bình"
  },
  {
    "id": 220,
    "chapter_id": 2,
    "question": "Khi máy khách DHCP sử dụng địa chỉ IP được 50% thời gian thuê (T1 = 0.5 * Lease Time), nó sẽ làm gì?",
    "options": [
      "Gửi một gói tin `DHCP Request` dạng Unicast tới trực tiếp máy chủ DHCP đã cấp IP để xin gia hạn thuê.",
      "Ngắt kết nối mạng ngay lập tức.",
      "Gửi lại gói tin `DHCP Discover` dạng Broadcast.",
      "Tự ý đổi sang một địa chỉ IP ngẫu nhiên khác."
    ],
    "answer": 0,
    "explanation": "Tại mốc thời gian T1 (50% lease time), client tự động gửi Unicast DHCP Request để gia hạn (Renewal). Nếu không nhận được ACK, tại mốc T2 (87.5% lease time) nó sẽ phát Broadcast tìm bất kỳ DHCP server nào khác để xin cấp mới.",
    "tag": "DHCP Lease Time",
    "difficulty": "Trung bình"
  },
  {
    "id": 221,
    "chapter_id": 2,
    "question": "Giao thức FTP (File Transfer Protocol) sử dụng hai kênh kết nối TCP song song riêng biệt nào?",
    "options": [
      "Kênh điều khiển (Control Connection) trên cổng 21 và Kênh dữ liệu (Data Connection) trên cổng 20.",
      "Kênh tải lên trên cổng 80 và Kênh tải xuống trên cổng 443.",
      "Kênh mã hóa trên cổng 22 và Kênh văn bản trên cổng 23.",
      "Kênh nội bộ trên cổng 53 và Kênh bên ngoài trên cổng 67."
    ],
    "answer": 0,
    "explanation": "FTP là giao thức Out-of-band: Cổng TCP 21 duy trì kết nối điều khiển truyền lệnh (USER, PASS, LIST, RETR), trong khi kết nối dữ liệu riêng biệt được mở trên cổng TCP 20 để truyền tải từng file thực tế.",
    "tag": "Giao thức FTP",
    "difficulty": "Trung bình"
  },
  {
    "id": 222,
    "chapter_id": 2,
    "question": "Trong kiến trúc Web CDN, hai chiến lược bố trí máy chủ phổ biến là 'Enter Deep' và 'Bring Home'. Chiến lược 'Enter Deep' có đặc điểm gì?",
    "options": [
      "Cài đặt các cụm máy chủ đệm cắm sâu vào mạng truy cập của hàng nghìn nhà mạng ISP trên toàn cầu để ở sát người dùng nhất có thể.",
      "Đặt toàn bộ máy chủ tập trung tại một trung tâm dữ liệu khổng lồ duy nhất ở thung lũng Silicon.",
      "Mang máy chủ về đặt tại nhà riêng của từng nhân viên.",
      "Chỉ sử dụng máy chủ ảo trên đám mây Amazon AWS."
    ],
    "answer": 0,
    "explanation": "Chiến lược 'Enter Deep' (tiên phong bởi Akamai): Cắm sâu hàng nghìn server vào bên trong mạng truy nhập của các ISP địa phương, tối thiểu hóa số chặng router và độ trễ tới người dùng.",
    "tag": "Hạ tầng CDN",
    "difficulty": "Trung bình"
  },
  {
    "id": 223,
    "chapter_id": 2,
    "question": "Một ứng dụng streaming video hiện đại (như YouTube, Netflix) thường sử dụng kỹ thuật truyền tải nào trên nền HTTP?",
    "options": [
      "DASH (Dynamic Adaptive Streaming over HTTP)",
      "FTP",
      "SMTP",
      "Telnet"
    ],
    "answer": 0,
    "explanation": "DASH mã hóa video thành nhiều phiên bản với các mức chất lượng (bitrate) khác nhau. Client tự động đo băng thông mạng theo thời gian thực để yêu cầu đoạn video với độ phân giải phù hợp nhất, tránh bị giật lag.",
    "tag": "Video Streaming",
    "difficulty": "Trung bình"
  },
  {
    "id": 224,
    "chapter_id": 2,
    "question": "Dịch vụ mạng nào sau đây chuyển đổi địa chỉ IP dạng số thành tên miền dạng chữ (Phân giải ngược - Reverse DNS)?",
    "options": [
      "Bản ghi PTR (Pointer Record) trong miền `in-addr.arpa`",
      "Bản ghi A",
      "Bản ghi NS",
      "Bản ghi TXT"
    ],
    "answer": 0,
    "explanation": "Bản ghi PTR trong không gian tên miền đặc biệt `in-addr.arpa` thực hiện chức năng phân giải ngược: Nhập địa chỉ IP xuất ra tên miền máy chủ tương ứng (thường dùng để chống spam email).",
    "tag": "Reverse DNS",
    "difficulty": "Trung bình"
  },
  {
    "id": 225,
    "chapter_id": 2,
    "question": "Cờ thuộc tính bảo mật `HttpOnly` trong Cookie nhằm mục đích phòng chống hình thức tấn công nào?",
    "options": [
      "Tấn công Cross-Site Scripting (XSS) đánh cắp Cookie phiên thông qua mã JavaScript độc hại.",
      "Tấn công DoS làm nghẽn mạng.",
      "Tấn công tràn bộ đệm Buffer Overflow.",
      "Tấn công nghe lén trên đường truyền Wi-Fi."
    ],
    "answer": 0,
    "explanation": "Khi Cookie được gắn cờ `HttpOnly`, mã lệnh JavaScript trong trình duyệt (`document.cookie`) bị cấm hoàn toàn không thể truy cập vào Cookie đó, bảo vệ Session Token khỏi bị tin tặc đánh cắp qua lỗ hổng XSS.",
    "tag": "Bảo mật Web & Cookie",
    "difficulty": "Khó"
  },
  {
    "id": 301,
    "chapter_id": 3,
    "question": "Tầng Giao vận (Transport Layer) cung cấp dịch vụ truyền thông logic giữa:",
    "options": [
      "Các tiến trình ứng dụng (Processes) chạy trên các máy chủ khác nhau.",
      "Các card mạng vật lý nối trực tiếp bằng cáp quang.",
      "Các router chuyển tiếp gói tin trên mạng diện rộng.",
      "Hai màn hình hiển thị của máy tính."
    ],
    "answer": 0,
    "explanation": "Tầng Mạng cung cấp truyền thông logic giữa các thiết bị máy chủ (Host-to-Host). Tầng Giao vận nâng cấp lên mức truyền thông logic trực tiếp giữa các tiến trình ứng dụng (Process-to-Process) thông qua số hiệu cổng Port.",
    "tag": "Vai trò Tầng Giao vận",
    "difficulty": "Dễ"
  },
  {
    "id": 302,
    "chapter_id": 3,
    "question": "Cơ chế Ghép kênh (Multiplexing) và Phân kênh (Demultiplexing) tại tầng giao vận hoạt động dựa vào thông tin gì trong Header?",
    "options": [
      "Số hiệu Cổng nguồn (Source Port) và Cổng đích (Destination Port)",
      "Địa chỉ MAC nguồn và MAC đích",
      "Địa chỉ IP nguồn và IP đích",
      "Số thứ tự gói tin và Mã băm MD5"
    ],
    "answer": 0,
    "explanation": "Tại máy gửi, Multiplexing gom dữ liệu từ nhiều socket ứng dụng và gắn thêm Port Header. Tại máy nhận, Demultiplexing đọc số Destination Port để chuyển giao Segment tới đúng socket của tiến trình tương ứng.",
    "tag": "Multiplexing/Demux",
    "difficulty": "Dễ"
  },
  {
    "id": 303,
    "chapter_id": 3,
    "question": "Một Socket TCP được định danh bởi bộ 4 thông số (4-tuple) nào sau đây?",
    "options": [
      "(Source IP, Source Port, Destination IP, Destination Port)",
      "(Source MAC, Dest MAC, Source IP, Dest IP)",
      "(Protocol ID, Sequence Number, ACK Number, Window Size)",
      "(Domain Name, URL, Username, Password)"
    ],
    "answer": 0,
    "explanation": "Khác với UDP chỉ định danh socket bằng 2 thông số (Dest IP, Dest Port), mỗi socket TCP kết nối duy nhất được định danh bởi bộ 4 thông số: (Source IP, Source Port, Dest IP, Dest Port).",
    "tag": "Socket TCP vs UDP",
    "difficulty": "Trung bình"
  },
  {
    "id": 304,
    "chapter_id": 3,
    "question": "Tại sao các ứng dụng thời gian thực như gọi thoại VoIP, phát video trực tiếp và DNS thường ưu tiên sử dụng giao thức UDP thay vì TCP?",
    "options": [
      "UDP không tốn thời gian bắt tay 3 bước, không kiểm soát tắc nghẽn làm giảm tốc độ truyền, và chấp nhận mất một số ít gói tin để đổi lấy độ trễ tối thiểu.",
      "UDP có khả năng tự sửa lỗi bit tốt hơn TCP.",
      "UDP sử dụng mã hóa bảo mật mạnh hơn TCP.",
      "UDP có thể gửi dữ liệu với kích thước không giới hạn."
    ],
    "answer": 0,
    "explanation": "UDP là giao thức phi kết nối (Connectionless), không có trễ bắt tay RTT, không có cơ chế truyền lại làm trễ luồng thoại (Voice/Video) và header siêu nhẹ (chỉ 8 byte so với 20 byte của TCP).",
    "tag": "Ưu điểm UDP",
    "difficulty": "Dễ"
  },
  {
    "id": 305,
    "chapter_id": 3,
    "question": "Kích thước tiêu đề tối thiểu của UDP Header và TCP Header lần lượt là bao nhiêu byte?",
    "options": [
      "8 byte và 20 byte",
      "20 byte và 40 byte",
      "4 byte và 16 byte",
      "14 byte và 24 byte"
    ],
    "answer": 0,
    "explanation": "UDP Header rất đơn giản gồm 4 trường, mỗi trường 2 byte = 8 byte tổng cộng (Source Port, Dest Port, Length, Checksum). TCP Header chuẩn tối thiểu không có tùy chọn là 20 byte.",
    "tag": "Header Size",
    "difficulty": "Dễ"
  },
  {
    "id": 306,
    "chapter_id": 3,
    "question": "Trong giải thuật truyền dữ liệu tin cậy (RDT 3.0), để xử lý trường hợp gói tin hoặc gói tin ACK bị mất tích trên đường truyền, bên gửi bắt buộc phải sử dụng cơ chế nào?",
    "options": [
      "Bộ đếm thời gian chờ (Countdown Timer) để tự động truyền lại gói tin sau khi hết giờ (Timeout).",
      "Gửi một gói tin dò đường trước.",
      "Tăng kích thước gói tin lên gấp đôi.",
      "Đổi sang một cổng dịch vụ mới."
    ],
    "answer": 0,
    "explanation": "Kênh truyền mất gói (Lossy channel) bắt buộc phải có Timer. Nếu bên gửi không nhận được ACK trước khi Timer hết hạn, nó giả định gói tin hoặc ACK đã bị mất và kích hoạt Retransmission (truyền lại).",
    "tag": "RDT 3.0 Principles",
    "difficulty": "Trung bình"
  },
  {
    "id": 307,
    "chapter_id": 3,
    "question": "So sánh hai giao thức truyền theo cơ chế cửa sổ trượt (Pipelined Protocols): Go-Back-N (GBN) và Selective Repeat (SR):",
    "options": [
      "GBN sử dụng xác nhận lũy tích (Cumulative ACK) và khi hết giờ sẽ truyền lại TOÀN BỘ các gói tin chưa được xác nhận; SR xác nhận TỪNG GÓI RIÊNG LẺ và chỉ truyền lại đúng gói tin bị mất.",
      "GBN truyền từng gói một dừng chờ, SR truyền không giới hạn số gói.",
      "GBN không có bộ đệm bên nhận, SR không có bộ đệm bên gửi.",
      "GBN chỉ chạy trên mạng LAN, SR chỉ chạy trên mạng WAN."
    ],
    "answer": 0,
    "explanation": "GBN: Bên nhận chỉ chấp nhận gói tin đúng thứ tự, bỏ qua các gói lệch thứ tự (out-of-order) và gửi ACK lũy tích; khi timeout bên gửi gửi lại cả cửa sổ $N$ gói. SR: Bên nhận có bộ đệm lưu các gói lệch thứ tự và gửi ACK riêng cho từng gói, bên gửi chỉ truyền lại gói nào bị mất.",
    "tag": "GBN vs Selective Repeat",
    "difficulty": "Khó"
  },
  {
    "id": 308,
    "chapter_id": 3,
    "question": "Quy trình Bắt tay 3 bước (Three-Way Handshake) để thiết lập kết nối TCP diễn ra qua 3 thông điệp nào?",
    "options": [
      "Client gửi `SYN` $\\rightarrow$ Server gửi `SYN-ACK` $\\rightarrow$ Client gửi `ACK`",
      "Client gửi `HELLO` $\\rightarrow$ Server gửi `WELCOME` $\\rightarrow$ Client gửi `OK`",
      "Client gửi `REQUEST` $\\rightarrow$ Server gửi `GRANT` $\\rightarrow$ Client gửi `CONFIRM`",
      "Client gửi `CONNECT` $\\rightarrow$ Server gửi `ACCEPT` $\\rightarrow$ Client gửi `READY`"
    ],
    "answer": 0,
    "explanation": "Bước 1: Client gửi cờ SYN với số tuần tự khởi tạo $ISN_c$. Bước 2: Server phản hồi cờ SYN và ACK ($ack = ISN_c + 1$) kèm $ISN_s$. Bước 3: Client gửi cờ ACK ($ack = ISN_s + 1$). Sau bước này kết nối chuyển sang trạng thái ESTABLISHED.",
    "tag": "TCP 3-Way Handshake",
    "difficulty": "Dễ"
  },
  {
    "id": 309,
    "chapter_id": 3,
    "question": "Tấn công SYN Flood lợi dụng sơ hở nào trong quá trình bắt tay 3 bước của TCP?",
    "options": [
      "Gửi liên tục hàng triệu gói tin SYN với IP nguồn giả mạo, khiến máy chủ cấp phát bộ nhớ chờ gói ACK thứ 3 nhưng không bao giờ nhận được, làm tràn bảng kết nối dở dang (Half-open connections).",
      "Gửi gói tin ACK với kích thước khổng lồ làm cháy card mạng.",
      "Sửa đổi số hiệu cổng dịch vụ của máy chủ.",
      "Đóng kết nối ngay khi vừa bắt tay xong."
    ],
    "answer": 0,
    "explanation": "Trong SYN Flood, máy chủ giữ các trạng thái SYN_RCVD trong backlog queue. Kẻ tấn công dùng IP giả nên gói ACK thứ 3 không bao giờ quay về. Hàng đợi bị đầy khiến khách hàng hợp lệ bị từ chối phục vụ.",
    "tag": "SYN Flood Attack",
    "difficulty": "Trung bình"
  },
  {
    "id": 310,
    "chapter_id": 3,
    "question": "Công nghệ nào trên máy chủ giúp phòng chống tấn công SYN Flood hiệu quả nhất mà không cần lưu trạng thái dở dang trong RAM?",
    "options": [
      "SYN Cookies",
      "Tăng kích thước ổ cứng",
      "Cài thêm phần mềm diệt virus",
      "Đổi tên miền máy chủ"
    ],
    "answer": 0,
    "explanation": "SYN Cookies: Máy chủ không lưu hàng đợi kết nối nửa mở mà mã hóa thông số kết nối vào chính số tuần tự ban đầu $ISN_{server} = Hash(IP_{src}, IP_{dst}, Port_{src}, Port_{dst}, Secret)$. Khi client gửi ACK hợp lệ, server giải mã xác thực rồi mới cấp phát bộ nhớ.",
    "tag": "SYN Cookies",
    "difficulty": "Trung bình"
  },
  {
    "id": 311,
    "chapter_id": 3,
    "question": "Cơ chế Kiểm soát Luồng (Flow Control) trong TCP nhằm mục đích gì và được thực hiện thông qua trường nào trong TCP Header?",
    "options": [
      "Ngăn không cho bên gửi truyền dữ liệu quá nhanh làm tràn bộ đệm nhận (Receive Buffer) của bên nhận; thực hiện qua trường `Receive Window (rwnd)`.",
      "Ngăn không cho mạng bị nghẽn; thực hiện qua trường Sequence Number.",
      "Tự động tăng tốc độ đường truyền; thực hiện qua trường Checksum.",
      "Kiểm tra lỗi bit; thực hiện qua trường Urgent Pointer."
    ],
    "answer": 0,
    "explanation": "Flow Control là dịch vụ tốc độ phù hợp giữa 2 đầu cuối: Bên nhận thông báo dung lượng bộ đệm còn trống của mình qua trường `rwnd`. Bên gửi đảm bảo lượng dữ liệu chưa xác nhận luôn thỏa mãn: $\\text{LastByteSent} - \\text{LastByteAcked} \\le rwnd$.",
    "tag": "TCP Flow Control",
    "difficulty": "Trung bình"
  },
  {
    "id": 312,
    "chapter_id": 3,
    "question": "Phân biệt giữa Kiểm soát Luồng (Flow Control) và Kiểm soát Tắc nghẽn (Congestion Control) trong TCP:",
    "options": [
      "Flow Control bảo vệ bộ đệm của máy nhận đầu cuối không bị tràn; Congestion Control bảo vệ hạ tầng mạng lõi (các router trung gian) không bị quá tải.",
      "Flow Control do Router thực hiện; Congestion Control do Switch thực hiện.",
      "Flow Control chỉ áp dụng cho UDP; Congestion Control chỉ áp dụng cho TCP.",
      "Hai cơ chế này là một và không có gì khác nhau."
    ],
    "answer": 0,
    "explanation": "Flow Control là bảo vệ lẫn nhau giữa 2 máy đầu cuối (End-to-End buffer matching). Congestion Control là hành động tự điều tiết tốc độ của bên gửi để tránh làm tắc nghẽn các hàng đợi router trên toàn mạng Internet.",
    "tag": "Flow vs Congestion",
    "difficulty": "Trung bình"
  },
  {
    "id": 313,
    "chapter_id": 3,
    "question": "Nguyên lý cơ bản của cơ chế Kiểm soát Tắc nghẽn AIMD (Additive Increase Multiplicative Decrease) trong TCP là:",
    "options": [
      "Tăng dần kích thước cửa sổ tắc nghẽn (cwnd) thêm 1 MSS sau mỗi vòng RTT không mất gói; và giảm đi MỘT NỬA cwnd ngay khi phát hiện mất gói.",
      "Nhân đôi tốc độ sau mỗi giây và trừ đi 1 khi mất gói.",
      "Giữ nguyên tốc độ cố định trong suốt phiên truyền.",
      "Tăng ngẫu nhiên và giảm ngẫu nhiên."
    ],
    "answer": 0,
    "explanation": "AIMD tạo nên đồ thị răng cưa (Sawtooth waveform) đặc trưng của TCP: Khi mạng thông thoáng thì thăm dò từ từ ($+1\\,\\text{MSS}$ mỗi RTT), khi phát hiện mất gói thì lập tức nhường đường bằng cách cắt giảm tốc độ đi 50% ($cwnd = cwnd / 2$).",
    "tag": "AIMD",
    "difficulty": "Trung bình"
  },
  {
    "id": 314,
    "chapter_id": 3,
    "question": "Trong giai đoạn Khởi động Chậm (Slow Start) của TCP, kích thước cửa sổ tắc nghẽn (cwnd) tăng trưởng như thế nào?",
    "options": [
      "Tăng theo cấp số nhân (mỗi RTT kích thước cwnd tăng gấp đôi: 1 $\\rightarrow$ 2 $\\rightarrow$ 4 $\\rightarrow$ 8 MSS).",
      "Tăng tuyến tính mỗi RTT thêm 1 MSS.",
      "Tăng chậm hơn bình thường 10 lần.",
      "Không thay đổi cho đến khi hết 1 phút."
    ],
    "answer": 0,
    "explanation": "Mặc dù có tên là 'Slow Start', nhưng tốc độ tăng trưởng thực tế lại nhanh nhất: Bắt đầu từ $1\\,\\text{MSS}$, cứ mỗi ACK nhận về thì tăng $cwnd$ thêm 1 MSS, khiến tổng $cwnd$ nhân đôi sau mỗi RTT cho đến khi chạm ngưỡng $ssthresh$.",
    "tag": "Slow Start",
    "difficulty": "Trung bình"
  },
  {
    "id": 315,
    "chapter_id": 3,
    "question": "Cơ chế Truyền lại Nhanh (Fast Retransmit) trong TCP được kích hoạt khi bên gửi nhận được sự kiện gì?",
    "options": [
      "Nhận được 3 gói tin ACK trùng lặp liên tiếp (3 Duplicate ACKs) cho cùng một số gói tin.",
      "Khi bộ đếm thời gian Timeout hết hạn.",
      "Khi nhận được thông điệp ICMP từ router.",
      "Khi người dùng bấm nút Refresh trên trình duyệt."
    ],
    "answer": 0,
    "explanation": "Khi một gói tin bị mất nhưng các gói sau vẫn đến nơi, bên nhận sẽ liên tục gửi lại ACK của gói bị thiếu. Nhận được 3 Duplicate ACKs là bằng chứng rõ ràng gói tin đó đã rơi, bên gửi truyền lại ngay lập tức mà không cần đợi bộ đếm Timeout hết hạn.",
    "tag": "Fast Retransmit",
    "difficulty": "Khó"
  },
  {
    "id": 316,
    "chapter_id": 3,
    "question": "Sự khác biệt cốt lõi giữa hai phiên bản thuật toán TCP Tahoe và TCP Reno khi phát hiện mất gói qua 3 Duplicate ACKs là:",
    "options": [
      "Tahoe luôn kéo cwnd về 1 MSS và quay lại Slow Start; Reno áp dụng Phục hồi Nhanh (Fast Recovery), chỉ giảm cwnd đi một nửa rồi tiếp tục Tránh Tắc nghẽn.",
      "Tahoe hỗ trợ IPv6, Reno chỉ hỗ trợ IPv4.",
      "Tahoe dùng cho mạng không dây, Reno dùng cho mạng cáp quang.",
      "Tahoe không có kiểm tra lỗi checksum."
    ],
    "answer": 0,
    "explanation": "TCP Tahoe (cổ điển) phản ứng thái quá: Dù mất gói do Timeout hay 3 Dup ACKs đều kéo $cwnd = 1$ MSS. TCP Reno cải tiến thông minh hơn: Nếu mất gói do 3 Dup ACKs (chứng tỏ mạng vẫn chuyển tiếp được các gói sau), nó chỉ giảm một nửa $cwnd$ ($ssthresh = cwnd/2, cwnd = ssthresh$) và tiếp tục giai đoạn Congestion Avoidance mà không về 1 MSS.",
    "tag": "Tahoe vs Reno",
    "difficulty": "Khó"
  },
  {
    "id": 317,
    "chapter_id": 3,
    "question": "Trường `Sequence Number` trong TCP Header đại diện cho thông tin gì?",
    "options": [
      "Số thứ tự của byte dữ liệu đầu tiên trong Segment đó so với toàn bộ luồng byte của phiên truyền.",
      "Số thứ tự của gói tin (1, 2, 3...).",
      "Số hiệu cổng của tiến trình gửi tin.",
      "Thời gian truyền gói tin tính bằng giây."
    ],
    "answer": 0,
    "explanation": "TCP coi dữ liệu là một dòng byte liên tục (Stream of bytes). Sequence Number không phải là số đếm gói tin (packet count) mà là số thứ tự byte (byte stream number) của byte đầu tiên nằm trong Payload của Segment.",
    "tag": "TCP Sequence Number",
    "difficulty": "Trung bình"
  },
  {
    "id": 318,
    "chapter_id": 3,
    "question": "Nếu bên nhận gửi gói tin TCP có trường `Acknowledgment Number = 5001`, điều đó có nghĩa là gì?",
    "options": [
      "Bên nhận đã nhận thành công toàn vẹn mọi byte từ 0 đến 5000, và đang chờ đón nhận byte số 5001 kế tiếp.",
      "Gói tin số 5001 đã bị mất trên đường truyền.",
      "Bên nhận yêu cầu bên gửi truyền lại từ byte số 0.",
      "Kích thước bộ đệm của bên nhận còn đúng 5001 byte."
    ],
    "answer": 0,
    "explanation": "TCP sử dụng Cumulative ACK (Xác nhận lũy tích): Giá trị trường ACK luôn là số thứ tự của byte tiếp theo mà bên nhận mong muốn đón nhận.",
    "tag": "TCP Cumulative ACK",
    "difficulty": "Trung bình"
  },
  {
    "id": 319,
    "chapter_id": 3,
    "question": "Quy trình giải phóng kết nối bình thường của TCP diễn ra qua bao nhiêu bước bắt tay và sử dụng cờ hiệu nào?",
    "options": [
      "4 bước (Four-Way Teardown), sử dụng cờ FIN và ACK từ cả hai phía.",
      "3 bước, sử dụng cờ RST.",
      "2 bước, sử dụng cờ SYN và FIN.",
      "1 bước, chỉ cần một bên ngắt kết nối là xong."
    ],
    "answer": 0,
    "explanation": "Do TCP là kênh truyền song công toàn phần (Full-duplex), mỗi chiều truyền phải được đóng độc lập: Phía A gửi FIN -> Phía B trả ACK (đóng chiều A -> B); sau đó Phía B gửi FIN -> Phía A trả ACK (đóng chiều B -> A). Tổng cộng 4 bước.",
    "tag": "TCP Teardown",
    "difficulty": "Trung bình"
  },
  {
    "id": 320,
    "chapter_id": 3,
    "question": "Trạng thái `TIME_WAIT` ở phía máy chủ động đóng kết nối TCP có mục đích gì?",
    "options": [
      "Chờ một khoảng thời gian $2 \\times MSL$ (Maximum Segment Lifetime) để đảm bảo gói ACK cuối cùng đến đích an toàn và các gói tin cũ của kết nối chết hoàn toàn trên mạng.",
      "Chờ để khởi động lại máy chủ.",
      "Chờ người dùng gõ phím tiếp tục.",
      "Chờ để truyền thêm dữ liệu video."
    ],
    "answer": 0,
    "explanation": "Nếu gói ACK cuối cùng bị mất, bên kia sẽ gửi lại FIN. Trạng thái TIME_WAIT (thường 1-2 phút) giúp bên đóng có thể gửi lại ACK cuối cùng và ngăn các gói tin đi lạc của phiên cũ gây xung đột với phiên kết nối mới sử dụng cùng cổng.",
    "tag": "TIME_WAIT State",
    "difficulty": "Khó"
  },
  {
    "id": 321,
    "chapter_id": 3,
    "question": "Cờ `RST` (Reset) trong tiêu đề TCP được bật lên khi nào?",
    "options": [
      "Khi nhận được gói tin gửi tới một cổng dịch vụ không có ứng dụng nào đang lắng nghe (Port closed), hoặc kết nối bị từ chối/cưỡng chế đóng tức thời.",
      "Khi bắt đầu khởi tạo kết nối mới.",
      "Khi đường truyền mạng đạt tốc độ tối đa.",
      "Khi hoàn thành tải file thành công."
    ],
    "answer": 0,
    "explanation": "Cờ RST dùng để thông báo lỗi nghiêm trọng hoặc từ chối kết nối tức khắc: Nếu bạn gửi SYN tới một cổng đang đóng trên server, hệ điều hành server sẽ đáp lại ngay một gói tin TCP RST-ACK để báo hủy.",
    "tag": "TCP RST Flag",
    "difficulty": "Trung bình"
  },
  {
    "id": 322,
    "chapter_id": 3,
    "question": "Thuật toán kiểm soát tắc nghẽn TCP CUBIC (mặc định trong Linux) cải tiến điểm gì so với TCP Reno?",
    "options": [
      "Sử dụng hàm bậc ba (Cubic function) theo thời gian trôi qua kể từ đợt mất gói gần nhất để tăng tốc độ nhanh hơn trên các mạng có băng thông lớn và độ trễ cao (BDP cao).",
      "Chuyển sang chạy trên nền UDP.",
      "Tự động nén dữ liệu giảm 50% dung lượng.",
      "Chỉ cho phép một máy tính tải dữ liệu một thời điểm."
    ],
    "answer": 0,
    "explanation": "Reno tăng cửa sổ quá chậm trên các mạng cáp quang tốc độ cao đường dài. CUBIC dùng hàm bậc 3 $W(t) = C(t - K)^3 + W_{max}$, cho phép tăng tốc rất nhanh khi còn xa điểm nghẽn và bình ổn khi tiệm cận dung lượng tối đa.",
    "tag": "TCP CUBIC",
    "difficulty": "Khó"
  },
  {
    "id": 323,
    "chapter_id": 3,
    "question": "Thuật toán TCP BBR (Bottleneck Bandwidth and RTT) do Google phát triển điều khiển tắc nghẽn dựa trên nguyên lý nào thay vì dựa vào việc mất gói?",
    "options": [
      "Đo đạc trực tiếp Băng thông nút thắt tối đa (Max Bandwidth) và Thời gian trễ RTT tối thiểu (Min RTT) để giữ hàng đợi router luôn ở mức 0.",
      "Đếm số lượng gói tin bị mất trên router.",
      "Đo nhiệt độ của CPU máy chủ.",
      "Sử dụng trí tuệ nhân tạo để đoán trước thời tiết."
    ],
    "answer": 0,
    "explanation": "BBR không coi mất gói là dấu hiệu tắc nghẽn (vì mất gói có thể do nhiễu sóng Wi-Fi). BBR liên tục đo đạc $BtlBw$ và $RTprop$ để bơm đúng lượng dữ liệu bằng dung lượng BDP của đường truyền, triệt tiêu hiện tượng phình to bộ đệm (Bufferbloat).",
    "tag": "TCP BBR",
    "difficulty": "Khó"
  },
  {
    "id": 324,
    "chapter_id": 3,
    "question": "Trường Checksum trong tiêu đề UDP và TCP sử dụng phép toán nào để phát hiện lỗi bit?",
    "options": [
      "Cộng bù 1 (1's complement sum) của tất cả các từ 16-bit trong Segment (kèm theo một Pseudo Header ảo).",
      "Mã kiểm tra dư thừa vòng CRC-32.",
      "Hàm băm bảo mật SHA-256.",
      "Phép nhân ma trận hai chiều."
    ],
    "answer": 0,
    "explanation": "Internet Checksum: Chia dữ liệu thành các khối 16-bit, cộng bù 1 toàn bộ lại rồi lấy phần bù đảo bit. Bên nhận thực hiện phép cộng tương tự, nếu kết quả toàn là các bit 1 (`0xFFFF`) thì xác nhận gói tin không bị lỗi bit.",
    "tag": "Internet Checksum",
    "difficulty": "Trung bình"
  },
  {
    "id": 325,
    "chapter_id": 3,
    "question": "Hiện tượng 'Phình to bộ đệm' (Bufferbloat) trên các thiết bị mạng gia đình gây ra hậu quả tiêu cực gì cho kết nối Internet?",
    "options": [
      "Bộ đệm router quá lớn giữ lại quá nhiều gói tin khiến độ trễ RTT tăng vọt từ vài chục ms lên hàng nghìn ms, gây giật lag nghiêm trọng cho các cuộc gọi thoại và game online.",
      "Làm hỏng thiết bị phần cứng của router.",
      "Làm mất nguồn điện cung cấp cho modem.",
      "Tự động xóa lịch sử duyệt web của người dùng."
    ],
    "answer": 0,
    "explanation": "Khi router có RAM quá lớn, nó cố gắng chứa toàn bộ gói tin thay vì drop sớm. Hàng đợi dài ngoằng làm gói tin phải chờ hàng giây trong bộ đệm router, triệt hạ trải nghiệm thời gian thực.",
    "tag": "Bufferbloat",
    "difficulty": "Khó"
  },
  {
    "id": 401,
    "chapter_id": 4,
    "question": "Dịch vụ chuyển tiếp của giao thức IPv4 được gọi là 'Best-effort' (Nỗ lực tối đa). Điều này có nghĩa là gì?",
    "options": [
      "Mạng không đảm bảo gói tin chắc chắn sẽ đến đích, không đảm bảo đúng thứ tự, và không đảm bảo tính toàn vẹn bit.",
      "Mạng luôn cam kết tốc độ 1 Gbps cho tất cả người dùng.",
      "Router sẽ nỗ lực tìm người gửi gói tin để trao quà.",
      "Gói tin sẽ được chuyển tiếp qua vệ tinh trong trường hợp khẩn cấp."
    ],
    "answer": 0,
    "explanation": "Mô hình Best-effort của IP: Tầng mạng chỉ cố gắng hết sức để chuyển tiếp gói tin nhưng không có bất kỳ cam kết nào về việc mất gói, lặp gói, trễ hay sai thứ tự. Việc kiểm soát độ tin cậy được giao phó cho tầng giao vận (TCP) phía trên.",
    "tag": "Nguyên lý IP Best-effort",
    "difficulty": "Dễ"
  },
  {
    "id": 402,
    "chapter_id": 4,
    "question": "Kích thước tiêu đề tối thiểu của một gói tin IPv4 Header (không có trường Options) là bao nhiêu byte?",
    "options": [
      "20 byte",
      "8 byte",
      "40 byte",
      "14 byte"
    ],
    "answer": 0,
    "explanation": "IPv4 Header có 5 dòng 32-bit cơ bản = $5 \\times 4 = 20$ byte. IPv6 Header cố định 40 byte. TCP Header 20 byte. UDP Header 8 byte.",
    "tag": "IPv4 Header",
    "difficulty": "Dễ"
  },
  {
    "id": 403,
    "chapter_id": 4,
    "question": "Trong quá trình phân mảnh gói tin IPv4 (IP Fragmentation), ba trường trong tiêu đề IP được sử dụng để bên nhận ghép nối lại các mảnh là gì?",
    "options": [
      "Identification (16-bit), Flags (3-bit: DF/MF), và Fragment Offset (13-bit)",
      "TTL, Checksum, và Protocol",
      "Source IP, Dest IP, và Version",
      "Type of Service, Header Length, và Total Length"
    ],
    "answer": 0,
    "explanation": "Identification: Định danh chung của gói tin gốc ban đầu; Flag MF (More Fragments): Bit 1 báo còn mảnh tiếp theo, bit 0 báo mảnh cuối; Fragment Offset: Vị trí của mảnh tính theo đơn vị khối 8 byte.",
    "tag": "Phân mảnh IPv4",
    "difficulty": "Trung bình"
  },
  {
    "id": 404,
    "chapter_id": 4,
    "question": "Đơn vị tính của trường `Fragment Offset` trong tiêu đề IPv4 là gì?",
    "options": [
      "Khối 8-byte (Chia độ lệch byte thực tế cho 8)",
      "Số byte đơn lẻ",
      "Khối 64-byte",
      "Số thứ tự gói tin"
    ],
    "answer": 0,
    "explanation": "Vì trường Fragment Offset chỉ có 13 bit nên không thể đếm từng byte cho gói tin dài 65.535 byte. Do đó, chuẩn IP quy định Offset tính theo đơn vị 8 byte ($2^3$), tức là giá trị offset phải chia hết cho 8.",
    "tag": "Phân mảnh IPv4",
    "difficulty": "Khó"
  },
  {
    "id": 405,
    "chapter_id": 4,
    "question": "Dải địa chỉ IP Private (Địa chỉ riêng theo RFC 1918) cho các Lớp A, B, C lần lượt là:",
    "options": [
      "Lớp A: 10.0.0.0/8; Lớp B: 172.16.0.0/12; Lớp C: 192.168.0.0/16",
      "Lớp A: 1.0.0.0/8; Lớp B: 128.0.0.0/16; Lớp C: 192.0.0.0/24",
      "Lớp A: 127.0.0.0/8; Lớp B: 169.254.0.0/16; Lớp C: 224.0.0.0/4",
      "Lớp A: 192.168.1.0/24; Lớp B: 10.1.1.0/24; Lớp C: 172.16.1.0/24"
    ],
    "answer": 0,
    "explanation": "Ba dải IP Private chuẩn RFC 1918: Lớp A: `10.0.0.0` đến `10.255.255.255` (1 dải /8); Lớp B: `172.16.0.0` đến `172.31.255.255` (16 dải /16 liên tiếp, tương đương /12); Lớp C: `192.168.0.0` đến `192.168.255.255` (256 dải /24, tương đương /16).",
    "tag": "IP Private RFC 1918",
    "difficulty": "Dễ"
  },
  {
    "id": 406,
    "chapter_id": 4,
    "question": "Địa chỉ IP `127.0.0.1` và địa chỉ `169.254.x.x` được sử dụng cho mục đích đặc biệt nào?",
    "options": [
      "`127.0.0.1`: Địa chỉ Loopback cục bộ của máy tính; `169.254.x.x`: Địa chỉ tự gán APIPA khi không tìm thấy DHCP Server.",
      "`127.0.0.1`: Địa chỉ máy chủ Google; `169.254.x.x`: Địa chỉ máy in văn phòng.",
      "`127.0.0.1`: Địa chỉ Router biên; `169.254.x.x`: Địa chỉ card mạng bị hỏng.",
      "`127.0.0.1`: Dải Multicast; `169.254.x.x`: Dải Broadcast toàn cầu."
    ],
    "answer": 0,
    "explanation": "Dải `127.0.0.0/8` là Loopback (kiểm tra ngăn xếp TCP/IP cục bộ). Dải `169.254.0.0/16` là APIPA (Automatic Private IP Addressing), được Windows tự gán khi máy không liên lạc được với DHCP Server.",
    "tag": "Địa chỉ IP đặc biệt",
    "difficulty": "Dễ"
  },
  {
    "id": 407,
    "chapter_id": 4,
    "question": "Công thức tính số lượng địa chỉ máy chủ (Host) khả dụng trong một mạng con có độ dài tiền tố tiền tố là $n$ bit (Prefix length $/n$) là:",
    "options": [
      "$2^{32 - n} - 2$",
      "$2^n - 2$",
      "$2^{32 - n}$",
      "$32 - n$"
    ],
    "answer": 0,
    "explanation": "Số bit phần Host là $h = 32 - n$. Tổng số địa chỉ là $2^h$. Trừ 2 địa chỉ đặc biệt không được gán cho host: Địa chỉ mạng (Network ID - bit host toàn 0) và Địa chỉ quảng bá (Broadcast - bit host toàn 1). Do đó số host sử dụng được là $2^{32 - n} - 2$.",
    "tag": "Công thức Subnetting",
    "difficulty": "Dễ"
  },
  {
    "id": 408,
    "chapter_id": 4,
    "question": "Một mạng con có Subnet Mask là `255.255.255.224`. Ký hiệu Prefix notation tương ứng và số lượng địa chỉ IP khả dụng cho host là bao nhiêu?",
    "options": [
      "/27 và 30 host",
      "/28 và 14 host",
      "/26 và 62 host",
      "/29 và 6 host"
    ],
    "answer": 0,
    "explanation": "Byte cuối là $224 = 128 + 64 + 32 = 11100000_2$ (3 bit 1). Tổng số bit mạng là $8 + 8 + 8 + 3 = 27$ bit (tức `/27`). Số bit host là $32 - 27 = 5$ bit. Số host khả dụng $= 2^5 - 2 = 32 - 2 = 30$ host.",
    "tag": "Tính toán Subnet",
    "difficulty": "Dễ"
  },
  {
    "id": 409,
    "chapter_id": 4,
    "question": "Cho mạng `192.168.10.0/24`. Nếu cần chia một mạng con phục vụ phòng kế toán có đúng 50 máy tính, ta phải chọn Subnet Mask nào để tối ưu và tiết kiệm IP nhất?",
    "options": [
      "/26 (255.255.255.192)",
      "/25 (255.255.255.128)",
      "/27 (255.255.255.224)",
      "/24 (255.255.255.0)"
    ],
    "answer": 0,
    "explanation": "Cần 50 host: Chọn số bit host $h$ sao cho $2^h - 2 \\ge 50$. Với $h = 5 \\implies 2^5 - 2 = 30 < 50$ (thiếu). Với $h = 6 \\implies 2^6 - 2 = 62 \\ge 50$ (đủ và tối ưu nhất). Prefix $= 32 - 6 = 26$ (tức `/26`), Subnet Mask là `255.255.255.192`.",
    "tag": "VLSM Design",
    "difficulty": "Trung bình"
  },
  {
    "id": 410,
    "chapter_id": 4,
    "question": "Một liên kết mạng WAN điểm-nối-điểm (Point-to-Point link) nối giữa 2 cổng Router chỉ cần duy nhất 2 địa chỉ IP. Subnet Mask tối ưu chuẩn nhất là gì?",
    "options": [
      "/30 (255.255.255.252) hoặc /31 theo RFC 3021",
      "/29 (255.255.255.248)",
      "/28 (255.255.255.240)",
      "/24 (255.255.255.0)"
    ],
    "answer": 0,
    "explanation": "Với mạng /30 ($2^{32-30} - 2 = 2^{2} - 2 = 2$ host), ta có đúng 2 địa chỉ gán cho 2 đầu router, tránh lãng phí IP public. (Chuẩn RFC 3021 cho phép dùng cả /31 cho link point-to-point không cần broadcast).",
    "tag": "VLSM WAN Link",
    "difficulty": "Dễ"
  },
  {
    "id": 411,
    "chapter_id": 4,
    "question": "Quy tắc vàng khi chia mạng con theo giải thuật VLSM (Variable Length Subnet Masking) là gì?",
    "options": [
      "Luôn sắp xếp các mạng con cần phân bổ theo thứ tự GIẢM DẦN của số lượng host yêu cầu (từ lớn nhất đến nhỏ nhất) trước khi cấp phát.",
      "Sắp xếp theo thứ tự bảng chữ cái tên phòng ban.",
      "Chia các mạng nhỏ trước rồi mới gom lại thành mạng lớn.",
      "Chia ngẫu nhiên theo thứ tự cắm dây mạng."
    ],
    "answer": 0,
    "explanation": "Quy tắc sắp xếp giảm dần (Decreasing order): Bắt buộc phân bổ các khối mạng con có kích thước lớn trước (cần nhiều host nhất), sau đó lấy không gian còn lại chia tiếp cho các mạng nhỏ hơn để tránh phân mảnh và không bị chồng lấn địa chỉ (Overlap).",
    "tag": "VLSM Algorithm",
    "difficulty": "Trung bình"
  },
  {
    "id": 412,
    "chapter_id": 4,
    "question": "Cho địa chỉ IP `172.16.45.14/20`. Địa chỉ Mạng (Network Address) và Địa chỉ Quảng bá (Broadcast Address) của mạng con này lần lượt là:",
    "options": [
      "Network: 172.16.32.0; Broadcast: 172.16.47.255",
      "Network: 172.16.45.0; Broadcast: 172.16.45.255",
      "Network: 172.16.0.0; Broadcast: 172.16.255.255",
      "Network: 172.16.40.0; Broadcast: 172.16.47.255"
    ],
    "answer": 0,
    "explanation": "Prefix /20: Mask là `255.255.240.0`. Bước nhảy khối ở octet 3 là $256 - 240 = 16$. Các mốc mạng con ở octet 3 là: 0, 16, 32, 48... Số 45 nằm giữa 32 và 48. Do đó Network Address là `172.16.32.0`. Mạng kế tiếp là `172.16.48.0` nên Broadcast Address của mạng này là `172.16.47.255`.",
    "tag": "Tính toán Subnet",
    "difficulty": "Khó"
  },
  {
    "id": 413,
    "chapter_id": 4,
    "question": "Kỹ thuật Dịch địa chỉ mạng NAT Overload (hay còn gọi là PAT - Port Address Translation) cho phép hàng nghìn máy tính nội bộ ra Internet cùng lúc chỉ bằng một địa chỉ IP Public duy nhất nhờ vào thông tin gì?",
    "options": [
      "Số hiệu Cổng nguồn tầng giao vận (Source Port Numbers)",
      "Địa chỉ MAC của card mạng",
      "Tên người dùng đăng nhập Windows",
      "Mã số thẻ căn cước công dân"
    ],
    "answer": 0,
    "explanation": "PAT ghi nhớ cặp ánh xạ (Private IP, Private Port) sang (Public IP, Translated Public Port). Router có thể phân biệt lưu lượng quay về của hàng nghìn máy tính khác nhau nhờ số hiệu cổng 16-bit độc nhất ($2^{16} = 65.536$ cổng).",
    "tag": "NAT/PAT",
    "difficulty": "Trung bình"
  },
  {
    "id": 414,
    "chapter_id": 4,
    "question": "Bảng định tuyến của Router áp dụng nguyên tắc nào để chọn tuyến đường chuyển tiếp khi một gói tin khớp với nhiều dòng tuyến đường khác nhau?",
    "options": [
      "Nguyên tắc Khớp tiền tố dài nhất (Longest Prefix Match - LPM)",
      "Chọn dòng đầu tiên trong bảng",
      "Chọn tuyến đường có số IP nhỏ hơn",
      "Chọn ngẫu nhiên theo tung đồng xu"
    ],
    "answer": 0,
    "explanation": "Longest Prefix Match (LPM): Router luôn ưu tiên chọn tuyến đường có độ dài Subnet Mask lớn nhất (cụ thể nhất). Ví dụ nếu gói tin gửi tới `192.168.1.5` khớp cả `192.168.1.0/24` và `0.0.0.0/0`, router chắc chắn sẽ chọn tuyến `/24`.",
    "tag": "Longest Prefix Match",
    "difficulty": "Trung bình"
  },
  {
    "id": 415,
    "chapter_id": 4,
    "question": "Tuyến đường mặc định (Default Route) trong bảng định tuyến IPv4 được biểu diễn dưới dạng địa chỉ và subnet mask nào?",
    "options": [
      "0.0.0.0 0.0.0.0 (hay 0.0.0.0/0)",
      "255.255.255.255/32",
      "127.0.0.1/8",
      "192.168.1.1/24"
    ],
    "answer": 0,
    "explanation": "Default Route là tuyến đường cứu cánh cuối cùng (Gateway of Last Resort), đại diện cho tất cả các địa chỉ đích không có trong bảng định tuyến, được ký hiệu là `0.0.0.0/0` (khớp với 0 bit tiền tố).",
    "tag": "Default Route",
    "difficulty": "Dễ"
  },
  {
    "id": 416,
    "chapter_id": 4,
    "question": "Trong cú pháp Cisco IOS để cấu hình Static Route: `Router(config)# ip route 192.168.20.0 255.255.255.0 10.0.0.2`, tham số `10.0.0.2` đại diện cho điều gì?",
    "options": [
      "Địa chỉ IP của chặng kế tiếp (Next-Hop IP Address) trên router láng giềng.",
      "Địa chỉ IP của cổng xuất phát.",
      "Địa chỉ của máy chủ DNS.",
      "Mật khẩu quản trị của router."
    ],
    "answer": 0,
    "explanation": "Cú pháp `ip route <Mạng_Đích> <Subnet_Mask> <Next_Hop_IP | Exit_Interface>`: Tham số cuối cùng chỉ định router kế tiếp nhận gói tin để chuyển đi tiếp.",
    "tag": "Cấu hình Static Route",
    "difficulty": "Dễ"
  },
  {
    "id": 417,
    "chapter_id": 4,
    "question": "Trường `Protocol` trong IPv4 Header có giá trị bằng 6 và 17 để chỉ định giao thức tầng giao vận tiếp theo lần lượt là:",
    "options": [
      "6 là TCP; 17 là UDP",
      "6 là UDP; 17 là TCP",
      "6 là ICMP; 17 là OSPF",
      "6 là HTTP; 17 là DNS"
    ],
    "answer": 0,
    "explanation": "Trường Protocol 8-bit trong IPv4: 1 là ICMP, 6 là TCP, 17 là UDP, 47 là GRE, 50 là ESP, 89 là OSPF.",
    "tag": "IPv4 Protocol Field",
    "difficulty": "Dễ"
  },
  {
    "id": 418,
    "chapter_id": 4,
    "question": "Để cấu hình NAT động ánh xạ nhiều dải IP Private ra một cổng WAN trên router Cisco, kỹ sư sử dụng lệnh nào sau đây?",
    "options": [
      "`ip nat inside source list 1 interface GigabitEthernet0/0 overload`",
      "`ip route 0.0.0.0 0.0.0.0 Gi0/0`",
      "`router ospf 1`",
      "`spanning-tree mode rapid-pvst`"
    ],
    "answer": 0,
    "explanation": "Lệnh chuẩn kích hoạt PAT trên Cisco IOS: `ip nat inside source list <ACL_Number> interface <WAN_Interface> overload`. Từ khóa `overload` chính là kích hoạt cơ chế Port Address Translation.",
    "tag": "Cấu hình NAT Cisco",
    "difficulty": "Trung bình"
  },
  {
    "id": 419,
    "chapter_id": 4,
    "question": "Địa chỉ IPv6 có độ dài bao nhiêu bit và được biểu diễn bằng hệ cơ số nào?",
    "options": [
      "128 bit, biểu diễn bằng 8 nhóm số thập lục phân (Hexadecimal) ngăn cách bởi dấu hai chấm.",
      "32 bit, biểu diễn bằng số thập phân có dấu chấm.",
      "64 bit, biểu diễn bằng số nhị phân.",
      "256 bit, biểu diễn bằng bảng mã ASCII."
    ],
    "answer": 0,
    "explanation": "IPv6 mở rộng không gian địa chỉ từ 32-bit của IPv4 lên 128-bit ($2^{128} \\approx 3.4 \\times 10^{38}$ địa chỉ), viết dưới dạng 8 nhóm 4 ký tự hex (ví dụ `2001:0db8:85a3::8a2e:0370:7334`).",
    "tag": "IPv6 Overview",
    "difficulty": "Dễ"
  },
  {
    "id": 420,
    "chapter_id": 4,
    "question": "Loại địa chỉ nào sau đây ĐÃ BỊ LOẠI BỎ HOÀN TOÀN trong kiến trúc địa chỉ IPv6?",
    "options": [
      "Địa chỉ Quảng bá (Broadcast)",
      "Địa chỉ Đơn vị (Unicast)",
      "Địa chỉ Đa hợp (Multicast)",
      "Địa chỉ Anycast"
    ],
    "answer": 0,
    "explanation": "IPv6 xóa bỏ hoàn toàn địa chỉ Broadcast để giảm thiểu lưu lượng rác làm phiền CPU của các máy trong mạng. Thay vào đó, IPv6 sử dụng Multicast và Anycast.",
    "tag": "IPv6 Architecture",
    "difficulty": "Dễ"
  },
  {
    "id": 421,
    "chapter_id": 4,
    "question": "Kỹ thuật Port Forwarding (NAT tĩnh cho một cổng) trong mạng gia đình và doanh nghiệp dùng để làm gì?",
    "options": [
      "Cho phép người dùng từ ngoài Internet công cộng có thể truy cập vào máy chủ dịch vụ (Web, Camera, Game Server) đặt trong mạng LAN nội bộ.",
      "Tăng tốc độ tải phim của máy tính.",
      "Tự động đổi mật khẩu Wi-Fi hàng tuần.",
      "Ngăn không cho người trong nhà lướt web."
    ],
    "answer": 0,
    "explanation": "Port Forwarding (Static NAT with Port Translation): Ánh xạ một cổng trên IP Public của Router vào một địa chỉ Private IP và cổng nội bộ cụ thể, giúp mở đường cho luồng yêu cầu từ bên ngoài xuyên qua NAT vào máy chủ LAN.",
    "tag": "Port Forwarding",
    "difficulty": "Trung bình"
  },
  {
    "id": 422,
    "chapter_id": 4,
    "question": "Cho bảng định tuyến có 3 tuyến đường: `10.1.0.0/16`, `10.1.2.0/24`, và `10.1.2.0/26`. Gói tin có IP đích `10.1.2.10` sẽ được router chuyển tiếp theo tuyến đường nào?",
    "options": [
      "`10.1.2.0/26`",
      "`10.1.2.0/24`",
      "`10.1.0.0/16`",
      "Bị tiêu hủy do trùng lặp tuyến đường"
    ],
    "answer": 0,
    "explanation": "Cả 3 tuyến đường đều bao trùm địa chỉ `10.1.2.10`. Tuy nhiên theo nguyên tắc Longest Prefix Match, tuyến `/26` có tiền tố dài nhất (26 bit khớp), do đó router chắc chắn sẽ chuyển gói tin theo cổng của tuyến `10.1.2.0/26`.",
    "tag": "Longest Prefix Match",
    "difficulty": "Trung bình"
  },
  {
    "id": 423,
    "chapter_id": 4,
    "question": "Tính năng MTU Path Discovery (PMTUD) hoạt động như thế nào để tránh việc phân mảnh gói tin trên đường truyền?",
    "options": [
      "Bên gửi bật cờ DF (Don't Fragment) = 1 trên tất cả gói tin; nếu gặp router có MTU nhỏ hơn, router sẽ drop gói và trả về ICMP 'Fragmentation Needed' kèm theo MTU của nó để bên gửi giảm kích thước gói.",
      "Gửi một kỹ sư mạng đi đo dây cáp trước.",
      "Hỏi trực tiếp máy chủ DNS kích thước MTU.",
      "Mặc định chọn kích thước gói 64 byte cho mọi kết nối."
    ],
    "answer": 0,
    "explanation": "PMTUD (RFC 1191): Máy gửi đặt $DF = 1$. Khi gặp liên kết có MTU hẹp hơn, router không phân mảnh được nên hủy gói và gửi thông điệp ICMP Type 3 Code 4 báo kích thước MTU tối đa được phép, giúp nguồn điều chỉnh kích thước gói tối ưu.",
    "tag": "Path MTU Discovery",
    "difficulty": "Khó"
  },
  {
    "id": 424,
    "chapter_id": 4,
    "question": "Hai mạng con `192.168.0.0/24` và `192.168.1.0/24` có thể được tóm tắt (Route Summarization / Supernetting) thành một tuyến đường đại diện duy nhất nào?",
    "options": [
      "`192.168.0.0/23`",
      "`192.168.0.0/22`",
      "`192.168.0.0/16`",
      "`192.168.1.0/23`"
    ],
    "answer": 0,
    "explanation": "Octet thứ ba: $0 = 00000000_2$ và $1 = 00000001_2$. Hai mạng này trùng nhau 7 bit đầu tiên ở octet 3. Do đó tiền tố chung là $8 + 8 + 7 = 23$ bit. Tuyến gom chung là `192.168.0.0/23`.",
    "tag": "Route Summarization",
    "difficulty": "Trung bình"
  },
  {
    "id": 425,
    "chapter_id": 4,
    "question": "Hiện tượng 'Cạn kiệt địa chỉ IPv4' (IPv4 Address Exhaustion) được giải quyết tạm thời và triệt để bằng hai công nghệ nào lần lượt?",
    "options": [
      "Giải pháp tạm thời: NAT/PAT và IP Private; Giải pháp triệt để: Chuyển dịch toàn diện sang IPv6.",
      "Giải pháp tạm thời: Cắt mạng của người dùng; Giải pháp triệt để: Đóng cửa Internet.",
      "Giải pháp tạm thời: Dùng mạng LAN; Giải pháp triệt để: Dùng mạng WAN.",
      "Giải pháp tạm thời: Mua thêm cáp quang; Giải pháp triệt để: Dùng Wi-Fi."
    ],
    "answer": 0,
    "explanation": "Tổ chức IANA đã cấp phát khối IPv4 cuối cùng từ năm 2011. Công nghệ NAT/PAT đã kéo dài tuổi thọ của IPv4 thêm vài thập kỷ, và lộ trình dài hạn bền vững duy nhất là nâng cấp toàn cầu lên IPv6.",
    "tag": "IPv4 Exhaustion & IPv6",
    "difficulty": "Dễ"
  },
  {
    "id": 501,
    "chapter_id": 5,
    "question": "Kích thước tiêu chuẩn của địa chỉ MAC (Media Access Control) là bao nhiêu bit và nó được ghi ở đâu?",
    "options": [
      "48 bit (6 byte), được ghi cố định trong chip ROM của card mạng (NIC) bởi nhà sản xuất phần cứng.",
      "32 bit (4 byte), được gán động bởi DHCP Server.",
      "128 bit, được lưu trong file cấu hình Windows.",
      "64 bit, được tự động sinh ra khi cắm nguồn điện."
    ],
    "answer": 0,
    "explanation": "Địa chỉ MAC là địa chỉ vật lý phẳng 48-bit (thường viết dưới dạng 6 cặp Hex, ví dụ `00:1A:2B:3C:4D:5E`). 24-bit đầu là mã định danh nhà sản xuất (OUI - Organizationally Unique Identifier), 24-bit sau do hãng tự cấp cho từng card.",
    "tag": "Địa chỉ MAC",
    "difficulty": "Dễ"
  },
  {
    "id": 502,
    "chapter_id": 5,
    "question": "Giao thức Phân giải Địa chỉ ARP (Address Resolution Protocol) thực hiện chức năng gì trong mạng cục bộ?",
    "options": [
      "Biên dịch từ một địa chỉ IP đã biết sang địa chỉ MAC tương ứng trong cùng mạng LAN.",
      "Biên dịch từ tên miền sang địa chỉ IP.",
      "Cấp phát địa chỉ IP cho máy tính.",
      "Mã hóa mật khẩu Wi-Fi."
    ],
    "answer": 0,
    "explanation": "ARP là cây cầu nối giữa Tầng 3 và Tầng 2: Khi máy tính cần gửi gói tin IP cho một máy cùng mạng, nó phải dùng ARP để tìm ra địa chỉ MAC đích để đóng gói vào Ethernet Frame.",
    "tag": "Giao thức ARP",
    "difficulty": "Dễ"
  },
  {
    "id": 503,
    "chapter_id": 5,
    "question": "Gói tin ARP Request và ARP Reply được truyền tải dưới dạng nào trong mạng LAN?",
    "options": [
      "ARP Request gửi dạng Broadcast (MAC đích: FF:FF:FF:FF:FF:FF); ARP Reply gửi dạng Unicast trực tiếp về máy hỏi.",
      "Cả hai đều gửi dạng Broadcast.",
      "Cả hai đều gửi dạng Unicast.",
      "ARP Request gửi Unicast, ARP Reply gửi Multicast."
    ],
    "answer": 0,
    "explanation": "ARP Request: Vì chưa biết máy đích ở đâu nên phải gào thét hỏi cả phòng (Broadcast tới `FF:FF:FF:FF:FF:FF`). Máy đích nhận được thấy đúng IP của mình sẽ gửi ARP Reply dạng Unicast trực tiếp về địa chỉ MAC của máy gửi.",
    "tag": "ARP Mechanism",
    "difficulty": "Dễ"
  },
  {
    "id": 504,
    "chapter_id": 5,
    "question": "Switch Layer 2 xây dựng và học bảng chuyển mạch CAM (MAC Address Table) dựa trên trường thông tin nào trong khung tin Ethernet?",
    "options": [
      "Địa chỉ MAC NGUỒN (Source MAC) và cổng vật lý nhận được khung tin.",
      "Địa chỉ MAC ĐÍCH (Destination MAC) của khung tin.",
      "Địa chỉ IP nguồn trong gói tin IP.",
      "Số hiệu cổng TCP trong phân đoạn."
    ],
    "answer": 0,
    "explanation": "Nguyên lý học MAC của Switch: Khi nhận được một frame trên cổng X, Switch nhìn vào Source MAC Address để ghi nhớ rằng thiết bị mang MAC đó đang cắm ở cổng X (kèm theo bộ đếm Aging Timer thường là 300 giây).",
    "tag": "Switch CAM Learning",
    "difficulty": "Trung bình"
  },
  {
    "id": 505,
    "chapter_id": 5,
    "question": "Hành vi Chuyển tiếp Tràn ngập không xác định (Unknown Unicast Flooding) của Switch xảy ra khi nào?",
    "options": [
      "Khi Switch nhận được một khung tin Unicast có địa chỉ MAC ĐÍCH chưa tồn tại trong bảng MAC của nó.",
      "Khi Switch bị mất nguồn điện.",
      "Khi đường truyền bị đứt cáp.",
      "Khi bảng MAC đã đầy 100% dung lượng."
    ],
    "answer": 0,
    "explanation": "Khi MAC đích chưa được học vào bảng CAM (Unknown Unicast), Switch không biết máy đích nằm ở cổng nào nên nó buộc phải nhân bản và đẩy khung tin ra TOÀN BỘ các cổng khác (trừ cổng nhận vào) để đảm bảo gói tin không bị mất.",
    "tag": "Switch Flooding",
    "difficulty": "Trung bình"
  },
  {
    "id": 506,
    "chapter_id": 5,
    "question": "Phân biệt Miền Đụng độ (Collision Domain) và Miền Quảng bá (Broadcast Domain) giữa Hub, Switch và Router:",
    "options": [
      "Hub chia sẻ 1 Collision Domain trên toàn bộ cổng; Switch chia nhỏ mỗi cổng thành 1 Collision Domain riêng biệt; Router chia nhỏ cả Collision Domain lẫn Broadcast Domain.",
      "Switch chia nhỏ Broadcast Domain, Router chỉ chia Collision Domain.",
      "Hub chia nhỏ Broadcast Domain tốt hơn Switch.",
      "Cả ba thiết bị đều không chia được miền nào."
    ],
    "answer": 0,
    "explanation": "Hub: Toàn bộ là 1 Collision Domain và 1 Broadcast Domain (rất dễ va chạm xung đột dữ liệu). Switch: Mỗi cổng là một Collision Domain độc lập (nhờ chế độ Full-duplex không va chạm), nhưng tất cả các cổng vẫn chung 1 Broadcast Domain. Router: Mỗi cổng là một Broadcast Domain riêng biệt.",
    "tag": "Collision vs Broadcast Domain",
    "difficulty": "Trung bình"
  },
  {
    "id": 507,
    "chapter_id": 5,
    "question": "Mục đích căn bản nhất của việc phân chia Mạng Cục bộ Ảo (VLAN - Virtual LAN) trong doanh nghiệp là gì?",
    "options": [
      "Chia nhỏ một Broadcast Domain vật lý thành nhiều Broadcast Domain logic độc lập, giúp cô lập lưu lượng, tăng cường bảo mật và tối ưu hiệu năng mạng.",
      "Tăng tốc độ xung nhịp CPU của máy tính.",
      "Tự động cài đặt hệ điều hành cho nhân viên.",
      "Bỏ bớt dây cáp mạng vật lý."
    ],
    "answer": 0,
    "explanation": "Không có VLAN: Toàn bộ công ty nằm chung 1 Broadcast Domain, một máy nhiễm virus phát broadcast sẽ làm tê liệt toàn mạng. Có VLAN: Lưu lượng broadcast bị giam giữ trong nội bộ từng VLAN (Kế toán, Kinh doanh, Khách), không thể lây lan sang nhau.",
    "tag": "Lợi ích VLAN",
    "difficulty": "Dễ"
  },
  {
    "id": 508,
    "chapter_id": 5,
    "question": "Chuẩn đóng gói đường trung kế IEEE 802.1Q (Trunking) chèn thêm một thẻ (Tag) có kích thước bao nhiêu byte vào khung Ethernet gốc, và trường VLAN ID chiếm bao nhiêu bit?",
    "options": [
      "Thẻ chèn thêm 4 byte; trường VLAN ID chiếm 12 bit (hỗ trợ tối đa 4.096 VLAN).",
      "Thẻ chèn thêm 2 byte; trường VLAN ID chiếm 8 bit.",
      "Thẻ chèn thêm 8 byte; trường VLAN ID chiếm 16 bit.",
      "Thẻ chèn thêm 14 byte; trường VLAN ID chiếm 32 bit."
    ],
    "answer": 0,
    "explanation": "Chuẩn IEEE 802.1Q chèn một thẻ 4 byte (gồm TPID 0x8100 và TCI chứa 12-bit VLAN ID). Với 12 bit, ta có thể đánh số từ VLAN 0 đến 4095 ($2^{12} = 4096$).",
    "tag": "802.1Q Tagging",
    "difficulty": "Trung bình"
  },
  {
    "id": 509,
    "chapter_id": 5,
    "question": "Khái niệm 'Native VLAN' trên đường truyền Trunk 802.1Q là gì?",
    "options": [
      "VLAN duy nhất mà các khung tin thuộc về nó khi truyền qua đường Trunk sẽ KHÔNG BỊ GẮN THẺ (Untagged frame), mặc định trên Cisco là VLAN 1.",
      "VLAN chỉ dành riêng cho giám đốc công ty.",
      "VLAN không có kết nối Internet.",
      "VLAN được mã hóa bằng mật khẩu."
    ],
    "answer": 0,
    "explanation": "Native VLAN phục vụ tương thích ngược với các thiết bị cũ không hiểu thẻ 802.1Q. Khi frame thuộc Native VLAN đi qua link Trunk, Switch sẽ không gắn tag 4-byte. Khuyến cáo bảo mật: Luôn đổi Native VLAN sang một ID khác VLAN 1 (ví dụ VLAN 99) để chống tấn công VLAN Hopping.",
    "tag": "Native VLAN",
    "difficulty": "Trung bình"
  },
  {
    "id": 510,
    "chapter_id": 5,
    "question": "Hai phương pháp phổ biến nhất để định tuyến liên VLAN (Inter-VLAN Routing) là gì?",
    "options": [
      "Router-on-a-Stick (dùng sub-interface trên 1 Router) và Chuyển mạch Layer 3 sử dụng SVI (Switch Virtual Interface).",
      "Dùng cáp chéo và cáp thẳng.",
      "Dùng bộ phát Wi-Fi và modem 4G.",
      "Dùng lệnh ping và traceroute."
    ],
    "answer": 0,
    "explanation": "Định tuyến liên VLAN: (1) Router-on-a-Stick: Cổng vật lý của Router chia thành các Sub-interface ảo (Gi0/0.10, Gi0/0.20) cắm vào đường Trunk của Switch; (2) L3 Switch: Kích hoạt `ip routing` và tạo các interface VLAN ảo nội bộ (SVI: `interface vlan 10`, `interface vlan 20`) chuyển tiếp với tốc độ phần cứng ASIC cực nhanh.",
    "tag": "Inter-VLAN Routing",
    "difficulty": "Trung bình"
  },
  {
    "id": 511,
    "chapter_id": 5,
    "question": "Lệnh Cisco IOS nào sau đây được cấu hình trên cổng Sub-interface của Router để thực hiện đóng gói thẻ VLAN 10 trong mô hình Router-on-a-Stick?",
    "options": [
      "`Router(config-subif)# encapsulation dot1Q 10`",
      "`Router(config-subif)# switchport mode access`",
      "`Router(config-subif)# vlan 10`",
      "`Router(config-subif)# ip routing`"
    ],
    "answer": 0,
    "explanation": "Cú pháp bắt buộc trên Sub-interface của Router trước khi gán IP: `encapsulation dot1Q <VLAN_ID>` để router hiểu và bóc tách thẻ 802.1Q của VLAN tương ứng.",
    "tag": "Router-on-a-Stick Config",
    "difficulty": "Dễ"
  },
  {
    "id": 512,
    "chapter_id": 5,
    "question": "Tính năng Port Security trên Switch Cisco có tác dụng chính là gì?",
    "options": [
      "Giới hạn số lượng địa chỉ MAC được phép cắm vào một cổng vật lý, ngăn chặn việc cắm trộm thiết bị lạ hoặc mở rộng Switch trái phép.",
      "Tự động tăng băng thông cổng lên gấp đôi.",
      "Mã hóa toàn bộ dữ liệu đi qua cổng.",
      "Kiểm tra nhiệt độ của dây cáp mạng."
    ],
    "answer": 0,
    "explanation": "Port Security: Khóa cổng với địa chỉ MAC hợp lệ (Static hoặc Sticky). Khi phát hiện MAC lạ cắm vào, switch kích hoạt hành động vi phạm (Shutdown cổng hoặc Restrict).",
    "tag": "Port Security",
    "difficulty": "Dễ"
  },
  {
    "id": 513,
    "chapter_id": 5,
    "question": "Trong cấu hình Port Security trên Switch Cisco, ba chế độ vi phạm (Violation Modes) là gì và chế độ nào là mặc định?",
    "options": [
      "Shutdown (mặc định - tắt cổng hoàn toàn đưa về trạng thái err-disabled), Restrict (hủy gói và gửi cảnh báo Syslog/SNMP), và Protect (chỉ hủy gói không báo log).",
      "Delete, Cancel, và Retry.",
      "Warning, Error, và Fatal.",
      "Block, Allow, và Bypass."
    ],
    "answer": 0,
    "explanation": "Ba chế độ vi phạm: Shutdown (mặc định: tắt phụt interface thành err-disabled, cần admin gõ `shutdown` rồi `no shutdown` mới mở lại được); Restrict: drop frame lạ nhưng vẫn cho frame cũ qua và ghi log; Protect: drop frame lạ âm thầm.",
    "tag": "Port Security Violation",
    "difficulty": "Trung bình"
  },
  {
    "id": 514,
    "chapter_id": 5,
    "question": "Hình thức tấn công ARP Spoofing / ARP Poisoning hoạt động bằng cơ chế nào?",
    "options": [
      "Kẻ tấn công liên tục gửi các gói tin ARP Reply giả mạo để đầu độc bảng ARP Cache của nạn nhân và router, tự nhận mình là Gateway mặc định để thực hiện tấn công Man-in-the-Middle (MitM).",
      "Kẻ tấn công cắm cáp quang vào ổ điện.",
      "Gửi mã độc phá hỏng chip vi xử lý của switch.",
      "Tắt nguồn máy chủ DNS."
    ],
    "answer": 0,
    "explanation": "Do ARP không có cơ chế xác thực nguồn, nạn nhân tin ngay các gói tin ARP giả mạo (Gratuitous ARP). Toàn bộ lưu lượng ra Internet của nạn nhân sẽ bị chuyển hướng qua máy tính tin tặc trước khi tới router.",
    "tag": "ARP Spoofing Attack",
    "difficulty": "Trung bình"
  },
  {
    "id": 515,
    "chapter_id": 5,
    "question": "Tính năng bảo mật nâng cao nào trên Switch Layer 2 giúp chống lại tấn công ARP Spoofing bằng cách đối chiếu gói tin ARP với bảng cơ sở dữ liệu DHCP Snooping?",
    "options": [
      "Dynamic ARP Inspection (DAI)",
      "Spanning Tree Protocol (STP)",
      "Virtual Router Redundancy (VRRP)",
      "Unicast Reverse Path Forwarding (uRPF)"
    ],
    "answer": 0,
    "explanation": "Dynamic ARP Inspection (DAI) kiểm tra tính hợp lệ của mọi gói ARP đi qua các cổng không tin cậy (Untrusted Ports) bằng cách đối chiếu cặp (IP, MAC) với DHCP Snooping Binding Database; nếu phát hiện sai lệch sẽ tiêu hủy gói ngay lập tức.",
    "tag": "Dynamic ARP Inspection",
    "difficulty": "Khó"
  },
  {
    "id": 516,
    "chapter_id": 5,
    "question": "Trường FCS (Frame Check Sequence) ở phần đuôi (Trailer) của Ethernet Frame sử dụng giải thuật nào để phát hiện lỗi đường truyền?",
    "options": [
      "CRC-32 (Cyclic Redundancy Check 32-bit)",
      "Hàm băm SHA-256",
      "Cộng bù 1 Internet Checksum",
      "Mã hóa bất đối xứng RSA"
    ],
    "answer": 0,
    "explanation": "Ethernet Frame sử dụng mã kiểm tra dư thừa vòng CRC-32 (4 byte ở trường FCS). Nếu phép chia đa thức modulo-2 tại bên nhận có số dư khác 0, khung tin lập tức bị card mạng vứt bỏ vì bị lỗi bit.",
    "tag": "Ethernet FCS/CRC",
    "difficulty": "Dễ"
  },
  {
    "id": 517,
    "chapter_id": 5,
    "question": "Kích thước MTU chuẩn của một khung Ethernet truyền thống là bao nhiêu byte?",
    "options": [
      "1.500 byte (không tính 14 byte Ethernet Header và 4 byte FCS)",
      "64 byte",
      "9.000 byte",
      "65.535 byte"
    ],
    "answer": 0,
    "explanation": "MTU (Maximum Transmission Unit) chuẩn của Ethernet là 1.500 byte dữ liệu Payload Tầng 3. Khung Jumbo Frame có thể lên tới 9.000 byte.",
    "tag": "Ethernet MTU",
    "difficulty": "Dễ"
  },
  {
    "id": 518,
    "chapter_id": 5,
    "question": "Khung tin có kích thước nhỏ hơn 64 byte trên mạng Ethernet được gọi là gì và nguyên nhân do đâu?",
    "options": [
      "Runt Frame, thường sinh ra do xảy ra va chạm đụng độ (Collision) trên đường truyền Half-duplex.",
      "Giant Frame, do quá tải dữ liệu.",
      "Normal Frame, hoạt động bình thường.",
      "Loop Frame, do lỗi định tuyến."
    ],
    "answer": 0,
    "explanation": "Kích thước khung Ethernet tối thiểu hợp lệ là 64 byte. Các khung nhỏ hơn 64 byte gọi là Runt frame (mảnh vỡ của các khung va chạm bị hủy sớm), switch sẽ tự động loại bỏ chúng.",
    "tag": "Runt Frames",
    "difficulty": "Trung bình"
  },
  {
    "id": 519,
    "chapter_id": 5,
    "question": "Lệnh Cisco IOS nào dùng để chuyển một cổng Switch sang chế độ chỉ thuộc về duy nhất một VLAN (cổng truy cập cho người dùng)?",
    "options": [
      "`switchport mode access` và `switchport access vlan <ID>`",
      "`switchport mode trunk`",
      "`ip address 192.168.1.1 255.255.255.0`",
      "`no switchport`"
    ],
    "answer": 0,
    "explanation": "Cổng kết nối máy tính người dùng luôn được cấu hình là Access Port: `switchport mode access` kết hợp với `switchport access vlan X` để gán cố định vào VLAN X.",
    "tag": "Cấu hình VLAN Cisco",
    "difficulty": "Dễ"
  },
  {
    "id": 520,
    "chapter_id": 5,
    "question": "Giao thức DTP (Dynamic Trunking Protocol) của Cisco có rủi ro bảo mật gì nếu không được tắt đi trên các cổng Access?",
    "options": [
      "Tin tặc có thể giả lập thiết bị Switch gửi bản tin DTP để tự động đàm phán biến cổng Access thành cổng Trunk, từ đó thực hiện tấn công VLAN Hopping bắt trộm lưu lượng của mọi VLAN.",
      "Làm Switch bị ngắt nguồn điện.",
      "Tự động xóa mật khẩu enable.",
      "Làm chậm tốc độ CPU của Switch."
    ],
    "answer": 0,
    "explanation": "Nếu cổng để chế độ `dynamic auto` hoặc `dynamic desirable`, tin tặc cắm máy tính vào chạy công cụ Yersinia phát bản tin DTP ép switch chuyển sang mode Trunk. Khuyến nghị chuẩn: Luôn gõ lệnh `switchport nonegotiate` để tắt DTP trên tất cả các cổng.",
    "tag": "DTP & VLAN Security",
    "difficulty": "Khó"
  },
  {
    "id": 521,
    "chapter_id": 5,
    "question": "Để cấu hình một Switch Layer 3 có thể định tuyến lưu lượng giữa các VLAN, câu lệnh toàn cục (Global configuration) bắt buộc phải bật đầu tiên là gì?",
    "options": [
      "`Switch(config)# ip routing`",
      "`Switch(config)# router ospf 1`",
      "`Switch(config)# spanning-tree enable`",
      "`Switch(config)# service password-encryption`"
    ],
    "answer": 0,
    "explanation": "Mặc định trên Switch L3 Cisco, chức năng định tuyến Tầng 3 bị tắt. Quản trị viên bắt buộc phải gõ lệnh `ip routing` thì Switch mới bắt đầu duy trì bảng định tuyến và chuyển tiếp gói tin giữa các SVI.",
    "tag": "L3 Switch SVI",
    "difficulty": "Dễ"
  },
  {
    "id": 522,
    "chapter_id": 5,
    "question": "Bảng ARP Cache trên máy tính lưu giữ thông tin trong thời gian bao lâu trước khi hết hạn (Aging)?",
    "options": [
      "Thường từ 2 đến 20 phút (trên Windows mặc định khoảng vài phút đối với các mục động).",
      "Vĩnh viễn cho đến khi hỏng máy tính.",
      "Chỉ đúng 1 giây.",
      "24 giờ liên tục."
    ],
    "answer": 0,
    "explanation": "ARP Cache là bảng ánh xạ tạm thời (Dynamic entries). Nếu không có gói tin trao đổi mới, các mục động sẽ tự động bị xóa sau vài phút (Aging Timeout) để tránh lưu giữ địa chỉ MAC cũ khi máy tính đổi IP.",
    "tag": "ARP Cache",
    "difficulty": "Trung bình"
  },
  {
    "id": 523,
    "chapter_id": 5,
    "question": "Lệnh nào trên hệ điều hành Windows dùng để hiển thị và xóa toàn bộ bảng lưu trữ ARP Cache?",
    "options": [
      "Xem bảng: `arp -a`; Xóa bảng: `arp -d *`",
      "Xem bảng: `ipconfig /all`; Xóa: `ipconfig /release`",
      "Xem bảng: `netstat -r`; Xóa: `route -f`",
      "Xem bảng: `ping localhost`; Xóa: `cls`"
    ],
    "answer": 0,
    "explanation": "Lệnh `arp -a` liệt kê tất cả các cặp IP-MAC đã học được. Lệnh `arp -d *` (yêu cầu quyền Administrator) dùng để dọn sạch bộ nhớ cache này khi nghi ngờ bị đầu độc ARP.",
    "tag": "Lệnh quản trị ARP",
    "difficulty": "Dễ"
  },
  {
    "id": 524,
    "chapter_id": 5,
    "question": "Cơ chế CSMA/CD (Carrier Sense Multiple Access with Collision Detection) được sử dụng trong môi trường mạng nào?",
    "options": [
      "Mạng Ethernet cổ điển chạy chế độ Bán song công (Half-duplex) chia sẻ chung môi trường truyền thông (Hub / Cáp đồng trục).",
      "Mạng cáp quang Full-duplex hiện đại.",
      "Mạng Wi-Fi không dây.",
      "Mạng 5G viễn thông."
    ],
    "answer": 0,
    "explanation": "CSMA/CD: Lắng nghe đường truyền trước khi nói (Carrier Sense), nhiều bên cùng chia sẻ kênh (Multiple Access), phát hiện va chạm (Collision Detection) và chờ ngẫu nhiên theo giải thuật Exponential Backoff. Mạng Full-duplex switch ngày nay không còn va chạm nên không cần CSMA/CD.",
    "tag": "CSMA/CD",
    "difficulty": "Trung bình"
  },
  {
    "id": 525,
    "chapter_id": 5,
    "question": "Một Switch nhận được khung tin có MAC đích là `01:00:5E:00:00:05`. Switch sẽ xử lý khung tin này như thế nào?",
    "options": [
      "Nhận diện đây là địa chỉ MAC Multicast dành cho IPv4 và sẽ chuyển tiếp (Flood/Forward) tới các cổng đã đăng ký nhóm Multicast hoặc toàn bộ cổng thuộc cùng VLAN.",
      "Tiêu hủy khung tin ngay lập tức vì MAC không hợp lệ.",
      "Gửi khung tin ra cổng WAN nối Internet.",
      "Lưu khung tin vào bảng MAC vĩnh viễn."
    ],
    "answer": 0,
    "explanation": "Dải MAC `01:00:5E:xx:xx:xx` là dải địa chỉ MAC Multicast chuẩn của IEEE dành cho IPv4 Multicast (như bản tin OSPF `224.0.0.5`). Switch không coi đây là unicast mà xử lý theo cơ chế Multicast (hoặc IGMP Snooping).",
    "tag": "Ethernet Multicast MAC",
    "difficulty": "Khó"
  },
  {
    "id": 601,
    "chapter_id": 6,
    "question": "Hậu quả thảm khốc nhất xảy ra khi mạng chuyển mạch Layer 2 có các đường truyền dự phòng vòng tròn (Redundant Links) mà KHÔNG chạy giao thức Spanning Tree là gì?",
    "options": [
      "Cơn bão quảng bá (Broadcast Storm), Đảo bảng MAC liên tục (MAC Address Flapping), và Trùng lặp khung tin (Multiple Frame Copies) làm tê liệt toàn mạng trong vài giây.",
      "Router tự động phát nổ do quá nhiệt.",
      "Mất toàn bộ mật khẩu máy tính của nhân viên.",
      "Dây cáp mạng bị đứt hàng loạt."
    ],
    "answer": 0,
    "explanation": "Do khung Ethernet không có trường TTL như gói IP, các khung tin Broadcast (như ARP Request) sẽ quay tròn vô tận giữa các switch. Mỗi vòng quay khung tin lại nhân bản thêm theo cấp số nhân tạo thành Broadcast Storm lấp đầy 100% băng thông và làm treo CPU switch.",
    "tag": "Vòng lặp Layer 2",
    "difficulty": "Dễ"
  },
  {
    "id": 602,
    "chapter_id": 6,
    "question": "Giao thức Spanning Tree (STP - chuẩn IEEE 802.1D) giải quyết vấn đề vòng lặp Layer 2 bằng cách nào?",
    "options": [
      "Tự động tính toán cây bao trùm logic và ĐẶT MỘT SỐ CỔNG DỰ PHÒNG VÀO TRẠNG THÁI KHÓA (Blocking/Discarding), chỉ kích hoạt lại khi đường truyền chính bị đứt.",
      "Cắt đứt dây cáp mạng vật lý thừa.",
      "Tắt nguồn một con Switch.",
      "Chuyển toàn bộ mạng sang chế độ Wi-Fi."
    ],
    "answer": 0,
    "explanation": "STP tạo ra một đồ thị hình cây không có vòng khép kín (Loop-free topology). Các đường kết nối vật lý dự phòng vẫn được cắm sẵn, nhưng STP logic khóa các cổng thừa. Khi đường chính hỏng, STP mở khóa các cổng dự phòng để khôi phục kết nối.",
    "tag": "Nguyên lý STP",
    "difficulty": "Dễ"
  },
  {
    "id": 603,
    "chapter_id": 6,
    "question": "Quy trình bầu chọn và xây dựng cây Spanning Tree diễn ra qua 3 bước căn bản theo thứ tự nào?",
    "options": [
      "1. Bầu chọn một Root Bridge duy nhất; 2. Chọn một Root Port trên mỗi Non-Root Bridge; 3. Chọn một Designated Port trên mỗi đoạn mạng (Segment).",
      "1. Chọn cổng khóa; 2. Bầu Root Bridge; 3. Bầu Backup Bridge.",
      "1. Đổi tên Switch; 2. Cấp phát IP; 3. Chọn đường đi ngắn nhất.",
      "1. Bầu Designated Port; 2. Bầu Root Port; 3. Bầu Root Bridge."
    ],
    "answer": 0,
    "explanation": "Ba bước STP kinh điển: Bước 1: Switch nào có Bridge ID nhỏ nhất làm Root Bridge; Bước 2: Mỗi Non-root switch tìm 1 cổng có Root Path Cost thấp nhất về Root Bridge làm Root Port; Bước 3: Mỗi segment chọn 1 cổng làm Designated Port; các cổng còn lại rơi vào trạng thái Alternate / Blocked Port.",
    "tag": "Quy trình STP 3 bước",
    "difficulty": "Trung bình"
  },
  {
    "id": 604,
    "chapter_id": 6,
    "question": "Định danh cầu (Bridge ID - BID) trong Spanning Tree bao gồm hai thành phần chính nào và tiêu chí thắng cuộc khi so sánh là gì?",
    "options": [
      "Bridge Priority (Độ ưu tiên) và Địa chỉ MAC; Switch nào có giá trị BID NHỎ NHẤT (Lowest BID) sẽ chiến thắng làm Root Bridge.",
      "Tên Switch và Số lượng cổng; Switch nào nhiều cổng nhất sẽ làm Root.",
      "Địa chỉ IP và Số hiệu VLAN; Switch nào IP lớn nhất làm Root.",
      "Xung nhịp CPU và Dung lượng RAM; Switch nào mạnh nhất làm Root."
    ],
    "answer": 0,
    "explanation": "Bridge ID gồm: Priority 16-bit (mặc định là 32768) + Base MAC Address 48-bit. Quy tắc vàng của STP: Số càng nhỏ càng ưu tiên (Lowest value wins). Để ép một Switch làm Root Bridge, ta hạ Priority của nó xuống thấp hơn các switch khác (ví dụ gõ lệnh `spanning-tree vlan 1 priority 4096`).",
    "tag": "Bridge ID & Root Bridge",
    "difficulty": "Trung bình"
  },
  {
    "id": 605,
    "chapter_id": 6,
    "question": "Thông điệp điều khiển mà các Switch trao đổi với nhau định kỳ (mặc định mỗi 2 giây) để duy trì cấu trúc Spanning Tree được gọi là gì?",
    "options": [
      "BPDU (Bridge Protocol Data Unit)",
      "OSPF Hello",
      "ICMP Echo",
      "ARP Request"
    ],
    "answer": 0,
    "explanation": "BPDU là các khung tin đặc biệt chứa thông tin Root BID, Path Cost, Sender BID, Port ID được các switch trao đổi để đàm phán cây Spanning Tree.",
    "tag": "BPDU",
    "difficulty": "Dễ"
  },
  {
    "id": 606,
    "chapter_id": 6,
    "question": "Năm trạng thái cổng (Port States) trong giao thức STP cổ điển (802.1D) lần lượt là gì, và thời gian hội tụ thông thường mất bao lâu?",
    "options": [
      "Disabled $\\rightarrow$ Blocking $\\rightarrow$ Listening $\\rightarrow$ Learning $\\rightarrow$ Forwarding; mất từ 30 đến 50 giây.",
      "Off $\\rightarrow$ On $\\rightarrow$ Ready; mất 1 giây.",
      "Down $\\rightarrow$ Init $\\rightarrow$ Up; mất 10 giây.",
      "Starting $\\rightarrow$ Running $\\rightarrow$ Finished; mất 5 phút."
    ],
    "answer": 0,
    "explanation": "STP 802.1D hội tụ rất chậm: Blocking (20s Max Age) -> Listening (15s Forward Delay) -> Learning (15s học MAC) -> Forwarding (chuyển tiếp). Tổng thời gian mất từ 30 đến 50 giây khi xảy ra sự cố đứt cáp.",
    "tag": "STP 802.1D States",
    "difficulty": "Trung bình"
  },
  {
    "id": 607,
    "chapter_id": 6,
    "question": "Giao thức Rapid Spanning Tree Protocol (RSTP - chuẩn IEEE 802.1w) rút ngắn thời gian hội tụ xuống dưới 1 giây nhờ rút gọn còn 3 trạng thái cổng nào?",
    "options": [
      "Discarding, Learning, và Forwarding",
      "Blocking, Listening, và Forwarding",
      "Down, Standby, và Active",
      "Disabled, Half, và Full"
    ],
    "answer": 0,
    "explanation": "RSTP 802.1w gộp 3 trạng thái Disabled, Blocking và Listening thành trạng thái duy nhất: **Discarding**. Quy trình bắt tay Proposal/Agreement đồng bộ giữa hai switch lân cận cho phép cổng chuyển thẳng lên Forwarding trong vài phần trăm giây.",
    "tag": "RSTP 802.1w States",
    "difficulty": "Trung bình"
  },
  {
    "id": 608,
    "chapter_id": 6,
    "question": "Tính năng PortFast của Cisco được cấu hình trên các cổng nào và đem lại lợi ích gì?",
    "options": [
      "Cấu hình trên các cổng Access nối tới thiết bị đầu cuối (PC, Server, Máy in); cho phép cổng bỏ qua giai đoạn Listening/Learning để nhảy thẳng lên trạng thái Forwarding ngay lập tức.",
      "Cấu hình trên các cổng Trunk nối giữa các Switch.",
      "Cấu hình trên cổng Internet của Router.",
      "Dùng để tắt tính năng phát hiện lỗi cáp."
    ],
    "answer": 0,
    "explanation": "Thiết bị đầu cuối (máy tính) không thể gây vòng lặp mạng. Bật PortFast giúp máy tính vừa cắm dây mạng là nhận được IP từ DHCP ngay lập tức mà không phải chờ 30 giây màn hình vàng của STP.",
    "tag": "STP PortFast",
    "difficulty": "Dễ"
  },
  {
    "id": 609,
    "chapter_id": 6,
    "question": "Tính năng BPDU Guard luôn được khuyến nghị bật đồng hành cùng PortFast nhằm mục đích an ninh gì?",
    "options": [
      "Nếu có ai đó cắm một chiếc Switch lạ vào cổng PortFast và gửi bản tin BPDU, cổng sẽ lập tức tự động khóa lại (đưa về trạng thái err-disabled) để ngăn chặn làm thay đổi cấu trúc Spanning Tree.",
      "Tăng tốc độ truyền dữ liệu của cổng.",
      "Mã hóa bản tin BPDU.",
      "Tự động format ổ cứng máy tính cắm vào."
    ],
    "answer": 0,
    "explanation": "Cổng bật PortFast chỉ được phép nối với máy tính người dùng. Nếu kẻ gian cắm Switch vào cổng này và phát BPDU nhằm chiếm quyền Root Bridge, tính năng BPDU Guard sẽ lập tức tắt phụt cổng đó để bảo vệ mạng.",
    "tag": "BPDU Guard",
    "difficulty": "Trung bình"
  },
  {
    "id": 610,
    "chapter_id": 6,
    "question": "Giao thức PVST+ (Per-VLAN Spanning Tree Plus) độc quyền của Cisco mang lại ưu thế vượt trội gì so với chuẩn 802.1D đơn cây (CST)?",
    "options": [
      "Duy trì một phiên bản cây Spanning Tree độc lập riêng biệt cho từng VLAN, cho phép thực hiện cân bằng tải đường truyền (Load Balancing) giữa các Switch.",
      "Chỉ chạy được trên 1 VLAN duy nhất.",
      "Tự động chuyển đổi cổng sang cáp quang.",
      "Không cần dùng đến địa chỉ MAC."
    ],
    "answer": 0,
    "explanation": "Trong CST (Common Spanning Tree), chỉ có 1 cây duy nhất nên các đường bị khóa sẽ bị lãng phí hoàn toàn. PVST+ cho phép: Switch A làm Root cho VLAN 10 (chạy trên link 1), Switch B làm Root cho VLAN 20 (chạy trên link 2), tận dụng tối đa 100% băng thông của cả 2 đường cáp.",
    "tag": "PVST+ Load Balancing",
    "difficulty": "Trung bình"
  },
  {
    "id": 611,
    "chapter_id": 6,
    "question": "Giải pháp Dự phòng Cổng ngõ Mặc định (FHRP - First Hop Redundancy Protocol) giải quyết vấn đề điểm lỗi đơn lẻ (SPOF) ở vị trí nào trong mạng?",
    "options": [
      "Giải quyết điểm lỗi tại Gateway mặc định (Default Gateway) của người dùng: Cho phép nhiều Router vật lý đóng vai trò một Gateway ảo duy nhất.",
      "Giải quyết điểm lỗi tại dây sạc pin laptop.",
      "Giải quyết điểm lỗi tại máy chủ DNS ngoài Internet.",
      "Giải quyết lỗi phần mềm trình duyệt web."
    ],
    "answer": 0,
    "explanation": "Máy tính nhân viên chỉ được cấu hình duy nhất một địa chỉ Default Gateway tĩnh. Nếu Router vật lý đó bị hỏng nguồn, toàn bộ máy tính mất mạng dù có router dự phòng bên cạnh. FHRP tạo ra một IP ảo đại diện, khi một router chết router kia tự động thay thế trong suốt.",
    "tag": "FHRP Concept",
    "difficulty": "Dễ"
  },
  {
    "id": 612,
    "chapter_id": 6,
    "question": "So sánh hai giao thức FHRP phổ biến: HSRP (Hot Standby Router Protocol) và VRRP (Virtual Router Redundancy Protocol):",
    "options": [
      "HSRP là giao thức độc quyền của Cisco (thuật ngữ: Active/Standby); VRRP là chuẩn mở quốc tế theo RFC (thuật ngữ: Master/Backup).",
      "HSRP là chuẩn mở quốc tế; VRRP là giao thức độc quyền của Microsoft.",
      "HSRP chỉ chạy trên IPv6; VRRP chỉ chạy trên IPv4.",
      "HSRP không hỗ trợ địa chỉ IP ảo."
    ],
    "answer": 0,
    "explanation": "HSRP (RFC 2281 do Cisco phát minh) dùng cặp vai trò Active Router và Standby Router. VRRP (chuẩn mở IETF RFC 5798) cho phép các thiết bị đa hãng (Cisco, Juniper, Huawei, Linux keepalived) phối hợp dùng vai trò Master Router và Backup Router.",
    "tag": "HSRP vs VRRP",
    "difficulty": "Trung bình"
  },
  {
    "id": 613,
    "chapter_id": 6,
    "question": "Địa chỉ MAC ảo (Virtual MAC Address) của giao thức HSRP v1 và VRRP IPv4 có dạng chuẩn lần lượt là:",
    "options": [
      "HSRP v1: `00:00:0C:07:AC:xx` (xx là Group ID); VRRP: `00:00:5E:00:01:xx` (xx là VRID)",
      "HSRP: `FF:FF:FF:FF:FF:FF`; VRRP: `00:00:00:00:00:00`",
      "HSRP: `01:00:5E:00:00:01`; VRRP: `01:00:5E:00:00:02`",
      "HSRP và VRRP dùng chung MAC thật của card mạng."
    ],
    "answer": 0,
    "explanation": "Địa chỉ MAC ảo định danh cho FHRP: HSRP v1: `00:00:0c:07:ac:xx` (OUI của Cisco `00:00:0c`, nhóm `07:ac`, xx là số nhóm hex); VRRP: `00:00:5e:00:01:xx` (OUI chuẩn IANA `00:00:5e`, nhóm `00:01`, xx là VRID hex).",
    "tag": "Virtual MAC Addresses",
    "difficulty": "Khó"
  },
  {
    "id": 614,
    "chapter_id": 6,
    "question": "Tính năng Chiếm quyền (Preemption) trong HSRP/VRRP có tác dụng gì?",
    "options": [
      "Cho phép một Router có độ ưu tiên (Priority) cao hơn ngay lập tức giành lại quyền làm Active/Master Router khi nó được sửa chữa và khởi động lại.",
      "Cho phép router tắt các router khác trong mạng.",
      "Tự động xóa cấu hình của router dự phòng.",
      "Chiếm toàn bộ băng thông của đường truyền Internet."
    ],
    "answer": 0,
    "explanation": "Nếu không bật Preemption (mặc định HSRP tắt preempt), khi Router chính bị khởi động lại, Router phụ đã lên làm Active sẽ giữ quyền mãi mãi kể cả khi Router chính mạnh hơn đã online trở lại. Bật `standby 1 preempt` giúp hệ thống tự phục hồi trạng thái tối ưu ban đầu.",
    "tag": "HSRP Preemption",
    "difficulty": "Trung bình"
  },
  {
    "id": 615,
    "chapter_id": 6,
    "question": "Tính năng Theo dõi Đường truyền (Interface Tracking) trong HSRP/VRRP giải quyết bài toán gì?",
    "options": [
      "Tự động giảm độ ưu tiên (Priority) của Router Active khi cổng kết nối ra ngoài WAN bị đứt, giúp Router Standby chủ động chiếm quyền chuyển tiếp lưu lượng.",
      "Theo dõi vị trí GPS của router.",
      "Đo nhiệt độ của dây cáp WAN.",
      "Gửi email báo cáo cho nhà mạng viễn thông."
    ],
    "answer": 0,
    "explanation": "Nếu cổng LAN của Router Active vẫn sống nhưng cổng WAN bị đứt, router vẫn giữ vai trò Active nhưng lưu lượng gửi qua nó sẽ rơi vào hố đen (Blackhole). Tính năng Tracking tự động hạ Priority (ví dụ trừ 20 điểm) để Router Backup có đường WAN lành lặn vượt lên làm Master.",
    "tag": "Interface Tracking",
    "difficulty": "Trung bình"
  },
  {
    "id": 616,
    "chapter_id": 6,
    "question": "Bản tin ARP Miễn phí (Gratuitous ARP - GARP) được Router Backup phát ra ngay khi nó nhảy lên làm Master nhằm mục đích gì?",
    "options": [
      "Cập nhật tức thì bảng CAM của các Switch trong mạng LAN chuyển hướng lưu lượng của địa chỉ MAC ảo sang cổng vật lý mới của nó.",
      "Xin cấp phát địa chỉ IP mới từ DHCP Server.",
      "Kiểm tra xem các máy trạm có đang bật nguồn không.",
      "Xóa toàn bộ bộ nhớ flash của switch."
    ],
    "answer": 0,
    "explanation": "Khi Router mới lên làm Master, nó phát ngay một khung Gratuitous ARP mang Source MAC ảo ra mạng LAN. Switch thấy khung này sẽ lập tức cập nhật bảng CAM trỏ MAC ảo sang cổng mới, hoàn tất quá trình chuyển tiếp mượt mà mà người dùng không hề hay biết.",
    "tag": "Gratuitous ARP",
    "difficulty": "Khó"
  },
  {
    "id": 617,
    "chapter_id": 6,
    "question": "Địa chỉ IP Multicast mà HSRP v1 và VRRP sử dụng để gửi các bản tin Hello định kỳ lần lượt là:",
    "options": [
      "HSRP v1: 224.0.0.2 (UDP port 1985); VRRP: 224.0.0.18 (IP protocol 112)",
      "HSRP: 224.0.0.5; VRRP: 224.0.0.6",
      "HSRP: 224.0.0.9; VRRP: 224.0.0.10",
      "HSRP và VRRP dùng địa chỉ Broadcast 255.255.255.255."
    ],
    "answer": 0,
    "explanation": "HSRP v1 gửi gói UDP tới địa chỉ Multicast `224.0.0.2` cổng 1985 (HSRP v2 dùng `224.0.0.102`). VRRP chạy trực tiếp trên Tầng Mạng dùng IP Protocol 112 gửi tới Multicast `224.0.0.18`.",
    "tag": "FHRP Multicast",
    "difficulty": "Khó"
  },
  {
    "id": 618,
    "chapter_id": 6,
    "question": "Giá trị Độ ưu tiên (Priority) mặc định của một Router trong nhóm HSRP là bao nhiêu?",
    "options": [
      "100",
      "1",
      "32768",
      "255"
    ],
    "answer": 0,
    "explanation": "Priority mặc định của HSRP trên Cisco IOS là 100 (dải giá trị từ 1 đến 255). Router nào có Priority cao hơn sẽ làm Active Router.",
    "tag": "HSRP Priority",
    "difficulty": "Dễ"
  },
  {
    "id": 619,
    "chapter_id": 6,
    "question": "Giao thức GLBP (Gateway Load Balancing Protocol) của Cisco có điểm vượt trội nào so với HSRP và VRRP?",
    "options": [
      "Tự động cân bằng tải lưu lượng ra ngoài trên nhiều Router vật lý cùng lúc bằng cách trả về các địa chỉ MAC ảo khác nhau cho mỗi yêu cầu ARP của máy trạm.",
      "Chỉ cho phép duy nhất một router hoạt động.",
      "Không cần cấu hình địa chỉ IP.",
      "Loại bỏ hoàn toàn giao thức STP."
    ],
    "answer": 0,
    "explanation": "HSRP và VRRP là mô hình Active-Standby (router phụ ngồi chơi xơi nước lãng phí băng thông). GLBP (Gateway Load Balancing Protocol) sử dụng 1 AVG (Active Virtual Gateway) để điều phối nhiều AVF (Active Virtual Forwarder), chia đều tải cho tất cả các router.",
    "tag": "GLBP Protocol",
    "difficulty": "Khó"
  },
  {
    "id": 620,
    "chapter_id": 6,
    "question": "Cổng mạng ở trạng thái nào trong RSTP 802.1w đóng vai trò là cổng dự phòng ngay lập tức cho Root Port khi Root Port gặp sự cố?",
    "options": [
      "Alternate Port",
      "Backup Port",
      "Designated Port",
      "Disabled Port"
    ],
    "answer": 0,
    "explanation": "RSTP định nghĩa 2 vai trò cổng dự phòng: **Alternate Port** (dự phòng trực tiếp cho Root Port, chuyển lên làm Root Port ngay lập tức khi link chính đứt) và **Backup Port** (dự phòng cho Designated Port trên cùng một phân đoạn mạng chia sẻ).",
    "tag": "RSTP Port Roles",
    "difficulty": "Trung bình"
  },
  {
    "id": 621,
    "chapter_id": 6,
    "question": "Lệnh Cisco IOS nào sau đây chuyển chế độ Spanning Tree của Switch sang chuẩn Rapid-PVST+?",
    "options": [
      "`Switch(config)# spanning-tree mode rapid-pvst`",
      "`Switch(config)# spanning-tree mode pvst`",
      "`Switch(config)# spanning-tree mode mst`",
      "`Switch(config)# no spanning-tree`"
    ],
    "answer": 0,
    "explanation": "Lệnh chuyển sang Rapid Spanning Tree trên Cisco: `spanning-tree mode rapid-pvst`. Lệnh này kích hoạt chuẩn 802.1w trên từng VLAN độc lập, giảm thời gian hội tụ xuống dưới 1 giây.",
    "tag": "Cấu hình Rapid-PVST",
    "difficulty": "Dễ"
  },
  {
    "id": 622,
    "chapter_id": 6,
    "question": "Khi gán địa chỉ IP Virtual Gateway trong cấu hình HSRP, quy tắc bắt buộc về địa chỉ IP này là gì?",
    "options": [
      "Địa chỉ IP ảo phải cùng mạng con (Subnet) với các địa chỉ IP thực trên cổng của các Router trong nhóm nhưng không được trùng với bất kỳ IP thực nào.",
      "Địa chỉ IP ảo phải khác mạng con hoàn toàn.",
      "Bắt buộc phải là địa chỉ Loopback 127.0.0.1.",
      "Bắt buộc phải là IP Public do nhà mạng cấp."
    ],
    "answer": 0,
    "explanation": "Địa chỉ IP ảo là Default Gateway của các máy tính trong VLAN. Do đó nó bắt buộc phải thuộc cùng subnet với dải mạng của VLAN đó, và là một IP chưa được gán tĩnh cho máy nào.",
    "tag": "Cấu hình HSRP",
    "difficulty": "Trung bình"
  },
  {
    "id": 623,
    "chapter_id": 6,
    "question": "Thời gian đếm giữ sống (Hello Timer và Hold Timer) mặc định của giao thức HSRP lần lượt là:",
    "options": [
      "Hello Timer: 3 giây; Hold Timer: 10 giây",
      "Hello Timer: 10 giây; Hold Timer: 40 giây",
      "Hello Timer: 1 giây; Hold Timer: 3 giây",
      "Hello Timer: 30 giây; Hold Timer: 90 giây"
    ],
    "answer": 0,
    "explanation": "Mặc định HSRP gửi bản tin Hello mỗi 3 giây. Nếu sau 10 giây (Hold time) mà Standby Router không nghe thấy Hello từ Active Router, nó sẽ kết luận Active Router đã chết và lập tức nhảy lên làm Active.",
    "tag": "HSRP Timers",
    "difficulty": "Trung bình"
  },
  {
    "id": 624,
    "chapter_id": 6,
    "question": "Công nghệ Ghép nhóm Cổng vật lý (EtherChannel / LACP theo chuẩn IEEE 802.3ad) nhằm mục đích gì trong thiết kế mạng sẵn sàng cao?",
    "options": [
      "Gộp từ 2 đến 8 cổng vật lý riêng lẻ thành một đường truyền logic duy nhất (Port-Channel) để tăng băng thông tổng hợp và tạo tính dự phòng tự động chống đứt cáp.",
      "Biến Switch thường thành Router.",
      "Tăng số lượng VLAN tối đa lên 1 triệu.",
      "Chống virus trên đường truyền."
    ],
    "answer": 0,
    "explanation": "EtherChannel (LACP): Gộp nhiều liên kết song song thành 1 link logic. Spanning Tree coi Port-Channel là một kết nối duy nhất nên không khóa các cổng thành viên, cho phép tận dụng toàn bộ băng thông và tự động chịu lỗi khi đứt 1 sợi cáp.",
    "tag": "EtherChannel / LACP",
    "difficulty": "Trung bình"
  },
  {
    "id": 625,
    "chapter_id": 6,
    "question": "Tính năng Root Guard trong Spanning Tree được cấu hình trên các cổng nào và có tác dụng gì?",
    "options": [
      "Cấu hình trên các cổng hướng ra phía ngoài nơi KHÔNG BAO GIỜ được phép xuất hiện Root Bridge; nếu nhận được BPDU ưu việt hơn, cổng sẽ chuyển sang trạng thái root-inconsistent để bảo vệ ngôi vị Root Bridge.",
      "Dùng để tắt hoàn toàn Spanning Tree trên Switch Root.",
      "Tự động tăng tốc độ truyền của Root Bridge.",
      "Khóa địa chỉ IP của các máy tính kết nối vào."
    ],
    "answer": 0,
    "explanation": "Root Guard ngăn chặn kẻ tấn công cắm Switch có Priority = 0 vào mạng Access để cướp ngôi Root Bridge. Khi cổng bật Root Guard nhận được BPDU tự nhận làm Root, switch lập tức khóa cổng đưa vào trạng thái `root-inconsistent`.",
    "tag": "STP Root Guard",
    "difficulty": "Khó"
  },
  {
    "id": 701,
    "chapter_id": 7,
    "question": "Điểm khác biệt cốt lõi giữa hai họ giải thuật định tuyến động: Distance-Vector (như RIP) và Link-State (như OSPF) là gì?",
    "options": [
      "Distance-Vector định tuyến dựa trên tin đồn từ router hàng xóm và chỉ biết hướng đi kèm số chặng; Link-State cho phép mỗi router sở hữu bản đồ toàn cảnh topology mạng và tự tính đường ngắn nhất bằng giải thuật Dijkstra.",
      "Distance-Vector dùng cho mạng toàn cầu, Link-State dùng cho mạng gia đình.",
      "Distance-Vector có tốc độ hội tụ nhanh hơn Link-State gấp 10 lần.",
      "Link-State không sử dụng địa chỉ IP để chuyển tiếp gói tin."
    ],
    "answer": 0,
    "explanation": "Distance-Vector ('Routing by rumor'): Router chỉ biết khoảng cách và vector hướng từ láng giềng. Link-State (OSPF/IS-IS): Mỗi router trao đổi LSA để xây dựng cơ sở dữ liệu LSDB giống hệt nhau thể hiện toàn bộ bản đồ mạng, sau đó chạy giải thuật Dijkstra SPF độc lập để tìm đường tối ưu.",
    "tag": "Distance-Vector vs Link-State",
    "difficulty": "Dễ"
  },
  {
    "id": 702,
    "chapter_id": 7,
    "question": "Giao thức OSPFv2 (Open Shortest Path First phiên bản 2 theo RFC 2328) hoạt động trực tiếp trên nền giao thức nào với mã số Protocol ID là bao nhiêu?",
    "options": [
      "Chạy trực tiếp trên nền IPv4 với số Protocol ID = 89 (không dùng TCP hay UDP)",
      "Chạy trên nền TCP cổng 179",
      "Chạy trên nền UDP cổng 520",
      "Chạy trên nền ICMP Type 8"
    ],
    "answer": 0,
    "explanation": "OSPFv2 không sử dụng tầng giao vận TCP hay UDP để tránh độ trễ bắt tay và overhead. Nó đóng gói trực tiếp vào IPv4 Datagram với trường `Protocol = 89`.",
    "tag": "Giao thức OSPFv2",
    "difficulty": "Trung bình"
  },
  {
    "id": 703,
    "chapter_id": 7,
    "question": "Công thức tính chỉ số Metric Cost mặc định của một cổng giao diện trong giao thức OSPF trên thiết bị Cisco là gì?",
    "options": [
      "$\\text{Cost} = \\frac{\\text{Reference Bandwidth}}{\\text{Interface Bandwidth}} = \\frac{10^8\\,\\text{bps}}{\\text{Băng thông cổng}}$",
      "$\\text{Cost} = \\text{Số chặng Hop Count}$",
      "$\\text{Cost} = \\text{Độ trễ Delay} + \\text{Độ tin cậy Reliability}$",
      "$\\text{Cost} = \\text{Băng thông} \\times 100$"
    ],
    "answer": 0,
    "explanation": "Metric OSPF dựa trên Băng thông (Bandwidth): $\\text{Cost} = \\frac{10^8\\,\\text{bps}}{\\text{BW}}$. Ví dụ: Cổng 10 Mbps có Cost = 10; FastEthernet 100 Mbps có Cost = 1. Với các cổng Gigabit (1 Gbps) trở lên, quản trị viên nên đổi Reference Bandwidth bằng lệnh `auto-cost reference-bandwidth 1000` để phân biệt chi phí chính xác.",
    "tag": "Metric Cost OSPF",
    "difficulty": "Trung bình"
  },
  {
    "id": 704,
    "chapter_id": 7,
    "question": "Chỉ số Khoảng cách Quản trị (Administrative Distance - AD) mặc định của một tuyến đường học qua OSPF trong bảng định tuyến Cisco là bao nhiêu?",
    "options": [
      "110",
      "90",
      "120",
      "1"
    ],
    "answer": 0,
    "explanation": "Bảng AD chuẩn của Cisco: Trực tiếp kết nối (Connected) = 0; Tĩnh (Static) = 1; EIGRP nội miền = 90; **OSPF = 110**; RIP = 120; External BGP = 20.",
    "tag": "Administrative Distance",
    "difficulty": "Dễ"
  },
  {
    "id": 705,
    "chapter_id": 7,
    "question": "Định danh Router ID (RID) 32-bit trong OSPF được router tự động lựa chọn theo thứ tự ưu tiên nào sau đây?",
    "options": [
      "1. Lệnh cấu hình thủ công `router-id`; 2. Địa chỉ IP cao nhất trên các interface Loopback; 3. Địa chỉ IP cao nhất trên các interface vật lý đang UP.",
      "1. Địa chỉ MAC nhỏ nhất; 2. Tên máy tính; 3. Cổng Gigabit0/0.",
      "1. Cổng WAN; 2. Cổng LAN; 3. DHCP.",
      "1. Số thứ tự trong file cấu hình; 2. Mật khẩu enable."
    ],
    "answer": 0,
    "explanation": "Thứ tự chọn OSPF Router ID: Ưu tiên 1 là lệnh tường minh `router-id <x.x.x.x>`; nếu không có thì lấy IP cao nhất trong các cổng Loopback ảo (ổn định không bao giờ rớt link); nếu không có Loopback mới lấy IP cao nhất trong các cổng vật lý đang UP.",
    "tag": "OSPF Router ID",
    "difficulty": "Trung bình"
  },
  {
    "id": 706,
    "chapter_id": 7,
    "question": "Năm loại gói tin (OSPF Packet Types) được sử dụng để duy trì hoạt động của OSPF lần lượt là:",
    "options": [
      "Type 1: Hello; Type 2: DBD (Database Description); Type 3: LSR (Link-State Request); Type 4: LSU (Link-State Update); Type 5: LSAck (Link-State Acknowledgment)",
      "Type 1: Ping; Type 2: Pong; Type 3: Connect; Type 4: Disconnect; Type 5: Reset",
      "Type 1: Discover; Type 2: Offer; Type 3: Request; Type 4: ACK; Type 5: Release",
      "Type 1: SYN; Type 2: SYN-ACK; Type 3: ACK; Type 4: FIN; Type 5: RST"
    ],
    "answer": 0,
    "explanation": "5 gói tin OSPF: Hello (tìm và giữ quan hệ láng giềng); DBD (tóm tắt nội dung LSDB); LSR (yêu cầu chi tiết LSA còn thiếu); LSU (chứa các LSA thực tế đẩy sang); LSAck (xác nhận đã nhận được LSU an toàn).",
    "tag": "Gói tin OSPF",
    "difficulty": "Trung bình"
  },
  {
    "id": 707,
    "chapter_id": 7,
    "question": "Bảy trạng thái thiết lập mối quan hệ láng giềng (Neighbor States) trong OSPF diễn ra theo trình tự nào?",
    "options": [
      "Down $\\rightarrow$ Init $\\rightarrow$ 2-Way $\\rightarrow$ ExStart $\\rightarrow$ Exchange $\\rightarrow$ Loading $\\rightarrow$ Full",
      "Down $\\rightarrow$ Up $\\rightarrow$ Ready $\\rightarrow$ Running",
      "Listening $\\rightarrow$ Learning $\\rightarrow$ Forwarding $\\rightarrow$ Blocking",
      "Init $\\rightarrow$ Handshake $\\rightarrow$ Established $\\rightarrow$ Closed"
    ],
    "answer": 0,
    "explanation": "7 trạng thái OSPF: Down -> Init (thấy Hello từ láng giềng) -> 2-Way (láng giềng thấy lại RID của mình trong Hello, bầu DR/BDR) -> ExStart (thỏa thuận Master/Slave) -> Exchange (trao đổi DBD) -> Loading (gửi LSR lấy LSA) -> Full (đồng bộ 100% LSDB).",
    "tag": "Trạng thái láng giềng OSPF",
    "difficulty": "Trung bình"
  },
  {
    "id": 708,
    "chapter_id": 7,
    "question": "Tại sao trong môi trường mạng quảng bá đa truy cập (Broadcast Multiaccess như Ethernet LAN), OSPF bắt buộc phải bầu chọn một DR (Designated Router) và một BDR (Backup Designated Router)?",
    "options": [
      "Để giảm số lượng quan hệ kề sát (Adjacency) từ $\\frac{N(N-1)}{2}$ xuống còn $2N-2$, ngăn chặn việc tràn ngập các gói LSA làm nghẽn mạng.",
      "Để tự động tăng băng thông cho switch.",
      "Vì giao thức OSPF chỉ cho phép tối đa 2 router nói chuyện với nhau.",
      "Để chia đều tiền cước viễn thông cho các chi nhánh."
    ],
    "answer": 0,
    "explanation": "Nếu có $N$ router cùng cắm vào 1 switch, số liên kết kề sát là $\\frac{N(N-1)}{2}$ (với 10 router là 45 quan hệ, hàng nghìn LSA nhân bản chéo). Có DR/BDR: Tất cả các router DROTHER chỉ thiết lập quan hệ Full với DR và BDR, giảm tối đa lưu lượng điều khiển.",
    "tag": "Bầu chọn DR/BDR",
    "difficulty": "Khó"
  },
  {
    "id": 709,
    "chapter_id": 7,
    "question": "Hai địa chỉ IP Multicast chuyên dụng dành riêng cho giao thức OSPFv2 là gì và đối tượng lắng nghe là ai?",
    "options": [
      "`224.0.0.5` (Dành cho TẤT CẢ các OSPF Router) và `224.0.0.6` (Chỉ dành riêng cho các DR và BDR).",
      "`224.0.0.1` và `224.0.0.2`",
      "`224.0.0.9` và `224.0.0.10`",
      "`255.255.255.255` và `127.0.0.1`"
    ],
    "answer": 0,
    "explanation": "Trong OSPF: Các router thông thường (DROTHER) gửi thông tin cập nhật LSU tới địa chỉ `224.0.0.6` (chỉ DR và BDR lắng nghe). DR sau đó sẽ phát tán lại thông tin này cho toàn bộ các router khác trong mạng thông qua địa chỉ `224.0.0.5` (All OSPF Routers).",
    "tag": "OSPF Multicast IPs",
    "difficulty": "Trung bình"
  },
  {
    "id": 710,
    "chapter_id": 7,
    "question": "Quy tắc vàng trong thiết kế OSPF Đa vùng (Multi-Area OSPF) là gì?",
    "options": [
      "Bắt buộc phải tồn tại một Vùng đường trục trung tâm là Area 0 (Backbone Area), và tất cả các vùng không phải vùng 0 (Non-backbone Areas) đều phải kết nối trực tiếp vật lý hoặc logic vào Area 0.",
      "Tất cả các vùng phải có cùng số lượng router bằng nhau.",
      "Không được phép sử dụng Area 0 trong doanh nghiệp.",
      "Mỗi router chỉ được phép thuộc về một vùng duy nhất."
    ],
    "answer": 0,
    "explanation": "Kiến trúc OSPF 2 cấp hình sao (Hub-and-Spoke hierarchy): Area 0 (Backbone) là trung tâm giao tiếp; lưu lượng giữa bất kỳ 2 vùng thông thường nào (ví dụ Area 1 sang Area 2) đều bắt buộc phải đi xuyên qua Area 0 để chống lặp vòng định tuyến liên vùng.",
    "tag": "OSPF Multi-Area Design",
    "difficulty": "Trung bình"
  },
  {
    "id": 711,
    "chapter_id": 7,
    "question": "Router nằm ở ranh giới kết nối giữa Vùng xương sống (Area 0) và một Vùng thông thường (Non-backbone Area) được gọi là gì?",
    "options": [
      "ABR (Area Border Router)",
      "ASBR (Autonomous System Boundary Router)",
      "Internal Router",
      "Backbone Router"
    ],
    "answer": 0,
    "explanation": "ABR (Area Border Router) là router có ít nhất một interface thuộc Area 0 và ít nhất một interface thuộc Area khác. ABR duy trì nhiều cơ sở dữ liệu LSDB riêng cho từng vùng và sinh ra LSA Type 3 (Summary LSA) để quảng bá giữa các vùng.",
    "tag": "ABR và ASBR",
    "difficulty": "Trung bình"
  },
  {
    "id": 712,
    "chapter_id": 7,
    "question": "Router nằm ở ranh giới kết nối giữa mạng OSPF của doanh nghiệp với một mạng định tuyến bên ngoài (như BGP của nhà mạng ISP hoặc Static Route ra Internet) được gọi là gì?",
    "options": [
      "ASBR (Autonomous System Boundary Router)",
      "ABR",
      "DR",
      "BDR"
    ],
    "answer": 0,
    "explanation": "ASBR (Autonomous System Boundary Router) là router thực hiện tái phân phối (Redistribution) các tuyến đường từ bên ngoài (External routes) vào bên trong miền OSPF thông qua các bản tin LSA Type 5 (External LSA).",
    "tag": "ABR và ASBR",
    "difficulty": "Trung bình"
  },
  {
    "id": 713,
    "chapter_id": 7,
    "question": "Thời gian gửi Hello Timer và Dead Timer mặc định của OSPF trên mạng Ethernet Broadcast lần lượt là:",
    "options": [
      "Hello: 10 giây; Dead: 40 giây (gấp 4 lần Hello)",
      "Hello: 30 giây; Dead: 120 giây",
      "Hello: 1 giây; Dead: 3 giây",
      "Hello: 5 giây; Dead: 15 giây"
    ],
    "answer": 0,
    "explanation": "Trên môi trường Broadcast và Point-to-Point, Hello = 10s và Dead = 40s (Dead interval = $4 \\times \\text{Hello}$). Để hai router trở thành láng giềng, thông số Hello và Dead Timer giữa hai bên BẮT BUỘC phải trùng khớp 100%.",
    "tag": "OSPF Timers",
    "difficulty": "Dễ"
  },
  {
    "id": 714,
    "chapter_id": 7,
    "question": "Để ngăn một router tham gia vào cuộc bầu cử làm DR hoặc BDR trên cổng mạng, quản trị viên cấu hình lệnh nào trên giao diện đó?",
    "options": [
      "`Router(config-if)# ip ospf priority 0`",
      "`Router(config-if)# ip ospf priority 255`",
      "`Router(config-if)# no ip ospf`",
      "`Router(config-if)# shutdown`"
    ],
    "answer": 0,
    "explanation": "Độ ưu tiên OSPF Priority có giá trị từ 0 đến 255 (mặc định là 1). Nếu đặt `ip ospf priority 0`, router sẽ vĩnh viễn không bao giờ tham gia bầu cử DR/BDR (luôn luôn là DROTHER). Router có priority 255 có cơ hội cao nhất làm DR.",
    "tag": "OSPF Priority Config",
    "difficulty": "Trung bình"
  },
  {
    "id": 715,
    "chapter_id": 7,
    "question": "Trong câu lệnh Cisco: `Router(config-router)# network 192.168.1.0 0.0.0.255 area 0`, tham số `0.0.0.255` là gì?",
    "options": [
      "Wildcard Mask (Mặt nạ đại diện đảo ngược của Subnet Mask 255.255.255.0)",
      "Subnet Mask thông thường",
      "Địa chỉ IP của láng giềng",
      "Số hiệu cổng dịch vụ"
    ],
    "answer": 0,
    "explanation": "OSPF sử dụng Wildcard Mask (ngược với Subnet Mask): Bit 0 kiểm tra khớp chính xác, bit 1 bỏ qua. `0.0.0.255` có nghĩa là kiểm tra 24 bit đầu phải khớp chính xác với `192.168.1`, các interface nào có IP nằm trong dải này sẽ được kích hoạt OSPF Area 0.",
    "tag": "Wildcard Mask OSPF",
    "difficulty": "Dễ"
  },
  {
    "id": 716,
    "chapter_id": 7,
    "question": "Lệnh Cisco IOS nào sau đây được sử dụng phổ biến nhất để kiểm tra danh sách các router láng giềng OSPF và trạng thái kết nối?",
    "options": [
      "`show ip ospf neighbor`",
      "`show ip route`",
      "`show ip interface brief`",
      "`show version`"
    ],
    "answer": 0,
    "explanation": "Lệnh `show ip ospf neighbor` là công cụ chẩn đoán số 1: Hiển thị Neighbor ID, Priority, Trạng thái (FULL/DR, FULL/BDR, 2WAY/DROTHER), Dead Time, và cổng giao tiếp tương ứng.",
    "tag": "Lệnh chẩn đoán OSPF",
    "difficulty": "Dễ"
  },
  {
    "id": 717,
    "chapter_id": 7,
    "question": "Ký tự tiền tố nào trong bảng định tuyến (`show ip route`) đại diện cho tuyến đường học qua OSPF nội vùng và liên vùng lần lượt là:",
    "options": [
      "`O` (Nội vùng - Intra-area) và `O IA` (Liên vùng - Inter-area)",
      "`D` và `D EX`",
      "`R` và `R EX`",
      "`S` và `C`"
    ],
    "answer": 0,
    "explanation": "Mã chỉ định tuyến đường trong bảng định tuyến Cisco: `O` = OSPF cùng Area; `O IA` = OSPF Inter-Area (học từ vùng khác qua ABR); `O E1 / O E2` = OSPF External (học từ ngoài vào qua ASBR).",
    "tag": "Bảng định tuyến OSPF",
    "difficulty": "Trung bình"
  },
  {
    "id": 718,
    "chapter_id": 7,
    "question": "Lệnh `passive-interface` trong cấu hình OSPF có tác dụng gì và thường được áp dụng cho cổng nào?",
    "options": [
      "Ngăn chặn việc gửi các bản tin OSPF Hello ra cổng đó nhưng vẫn đưa mạng con của cổng vào trong bản tin LSA quảng bá; thường áp dụng cho các cổng LAN nối xuống máy tính người dùng.",
      "Tắt hoàn toàn cổng giao diện mạng.",
      "Tăng độ trễ truyền dữ liệu trên cổng.",
      "Mã hóa lưu lượng người dùng trên cổng."
    ],
    "answer": 0,
    "explanation": "Cổng nối xuống PC nhân viên không có router nào khác. Nếu gửi OSPF Hello ra đây vừa lãng phí băng thông vừa tạo lỗ hổng bảo mật (tin tặc có thể giả mạo router gửi LSA độc). Lệnh `passive-interface GigabitEthernet0/1` ngăn phát Hello nhưng mạng LAN đó vẫn được các router khác biết đến.",
    "tag": "Passive Interface",
    "difficulty": "Trung bình"
  },
  {
    "id": 719,
    "chapter_id": 7,
    "question": "Công nghệ SD-WAN (Software-Defined WAN) mang lại bước đột phá nào cho kết nối mạng diện rộng doanh nghiệp?",
    "options": [
      "Tách biệt mặt phẳng điều khiển (Control Plane) lên đám mây, tự động đo đạc chất lượng đường truyền thời gian thực (Jitter, Packet Loss) và tự động định tuyến thông minh theo ứng dụng (Application-Aware Routing).",
      "Thay thế toàn bộ router bằng cáp quang biển.",
      "Bắt buộc người dùng dùng phần mềm gõ lệnh DOS.",
      "Chỉ cho phép kết nối mạng trong giờ hành chính."
    ],
    "answer": 0,
    "explanation": "SD-WAN cách mạng hóa mạng diện rộng: Quản lý tập trung qua phần mềm, cho phép kết hợp đa dạng hạ tầng (MPLS, Internet FTTH, 4G/5G) thành một mạng lai ảo (Hybrid WAN), tự động đẩy dữ liệu VoIP qua MPLS và dữ liệu YouTube qua Internet giá rẻ.",
    "tag": "Công nghệ SD-WAN",
    "difficulty": "Trung bình"
  },
  {
    "id": 720,
    "chapter_id": 7,
    "question": "Lệnh cấu hình nào trên Router biên Cisco dùng để tự động bơm tuyến đường mặc định (Default Route 0.0.0.0/0) vào trong toàn bộ mạng OSPF?",
    "options": [
      "`Router(config-router)# default-information originate`",
      "`Router(config-router)# ip default-gateway`",
      "`Router(config-router)# network 0.0.0.0 0.0.0.0 area 0`",
      "`Router(config-router)# redistribute static`"
    ],
    "answer": 0,
    "explanation": "Lệnh `default-information originate` (kèm theo từ khóa `always` nếu router chưa có static default route) sẽ biến Router biên thành ASBR tự động sinh ra LSA Type 5 quảng bá Default Route cho tất cả các router nội bộ hướng ra Internet.",
    "tag": "Default Information Originate",
    "difficulty": "Trung bình"
  },
  {
    "id": 721,
    "chapter_id": 7,
    "question": "Trong trường hợp nào hai router OSPF nối trực tiếp nhau nhưng KHÔNG THỂ thiết lập được mối quan hệ láng giềng (kẹt ở trạng thái INIT hoặc DOWN)?",
    "options": [
      "Sai lệch thông số Hello/Dead Timer, không trùng khớp Area ID, sai Subnet Mask trên cổng, hoặc lệch khóa xác thực mật khẩu (Authentication mismatch).",
      "Hai router có màu sơn vỏ máy khác nhau.",
      "Hai router có dung lượng ổ cứng khác nhau.",
      "Một router cắm nguồn điện 220V còn một router cắm nguồn 110V."
    ],
    "answer": 0,
    "explanation": "4 điều kiện bắt buộc để OSPF lên láng giềng: (1) Cùng Area ID; (2) Trùng khớp Hello và Dead Intervals; (3) Trùng Subnet Mask trên liên kết; (4) Khớp loại xác thực và mật khẩu; (5) Cờ vùng đặc biệt (Stub area flag) trùng nhau.",
    "tag": "Troubleshooting OSPF",
    "difficulty": "Trung bình"
  },
  {
    "id": 722,
    "chapter_id": 7,
    "question": "Đường hầm ảo OSPF Virtual-Link được sử dụng trong tình huống khẩn cấp nào?",
    "options": [
      "Kết nối một Vùng không phải vùng 0 (Non-backbone Area) bị cô lập không tiếp giáp trực tiếp vật lý với Area 0 thông qua một vùng trung gian (Transit Area).",
      "Kết nối router với máy in văn phòng.",
      "Tăng tốc độ tải game online.",
      "Thay thế hoàn toàn cho cáp mạng."
    ],
    "answer": 0,
    "explanation": "Nếu do sáp nhập chi nhánh mà một Area không có đường nối trực tiếp vào Area 0 (vi phạm quy tắc hình sao OSPF), ta cấu hình một Virtual-Link bắc ngang qua Transit Area để tạo kết nối logic tạm thời về Area 0.",
    "tag": "OSPF Virtual-Link",
    "difficulty": "Khó"
  },
  {
    "id": 723,
    "chapter_id": 7,
    "question": "LSA Type 1 (Router LSA) và LSA Type 2 (Network LSA) trong OSPF được tạo ra bởi ai và truyền bá trong phạm vi nào?",
    "options": [
      "LSA Type 1 do MỌI router sinh ra mô tả các liên kết của nó; LSA Type 2 do DR sinh ra mô tả các router nối vào subnet broadcast; cả hai CHỈ TRUYỀN BÁ TRONG NỘI BỘ VÙNG ĐÓ (Intra-area).",
      "LSA 1 và 2 truyền bá ra toàn cầu khắp Internet.",
      "LSA 1 do máy tính sinh ra, LSA 2 do switch sinh ra.",
      "LSA 1 dùng cho IPv4, LSA 2 dùng cho IPv6."
    ],
    "answer": 0,
    "explanation": "LSA 1 (Router LSA) sinh bởi mỗi router và LSA 2 (Network LSA) sinh bởi DR không bao giờ vượt qua biên giới ABR. Chúng bị chặn lại ở biên giới vùng để giữ cho cơ sở dữ liệu LSDB của mỗi vùng luôn gọn nhẹ.",
    "tag": "Các loại LSA OSPF",
    "difficulty": "Khó"
  },
  {
    "id": 724,
    "chapter_id": 7,
    "question": "Kỹ thuật Route Summarization trong OSPF đa vùng bắt buộc phải được cấu hình trên loại router nào?",
    "options": [
      "Trên ABR (cho các tuyến nội bộ qua lệnh `area <id> range`) hoặc trên ASBR (cho các tuyến bên ngoài qua lệnh `summary-address`).",
      "Trên các Switch Access.",
      "Trên máy trạm người dùng.",
      "Trên máy chủ cấp phát IP DHCP."
    ],
    "answer": 0,
    "explanation": "Do nguyên lý Link-State yêu cầu các router trong cùng một vùng phải có LSDB giống hệt nhau, OSPF không thể gom nhóm tuyến đường ở giữa vùng mà chỉ có thể thực hiện tóm tắt tại ranh giới ranh giới: Trên ABR hoặc ASBR.",
    "tag": "OSPF Route Summarization",
    "difficulty": "Khó"
  },
  {
    "id": 725,
    "chapter_id": 7,
    "question": "Tính năng OSPF Equal-Cost Multi-Path (ECMP) cho phép router làm gì khi tồn tại nhiều đường đi đến cùng một mạng đích có tổng chi phí Metric Cost bằng nhau?",
    "options": [
      "Tự động cài đặt đồng thời tất cả các tuyến đường này vào bảng định tuyến và thực hiện cân bằng tải lưu lượng (Load Balancing) qua các cổng khác nhau.",
      "Chọn ngẫu nhiên 1 đường và xóa bỏ các đường còn lại.",
      "Báo lỗi xung đột đường truyền và ngừng hoạt động.",
      "Tăng gấp đôi độ ưu tiên của router."
    ],
    "answer": 0,
    "explanation": "ECMP là thế mạnh lớn của OSPF: Nếu có từ 2 đến 4 (mặc định) đường đi có cùng Metric Cost tối thiểu, router sẽ đưa cả hai vào bảng định tuyến và chia sẻ lưu lượng trên cả hai ngõ ra (mặc định tối đa hỗ trợ lên tới 16 hoặc 32 đường).",
    "tag": "OSPF ECMP Load Balancing",
    "difficulty": "Trung bình"
  },
  {
    "id": 801,
    "chapter_id": 8,
    "question": "Ba đỉnh cốt lõi của Tam giác Bảo mật C-I-A trong an toàn thông tin là gì?",
    "options": [
      "Confidentiality (Tính Bảo mật), Integrity (Tính Toàn vẹn), và Availability (Tính Sẵn sàng)",
      "Control, Inspection, và Authentication",
      "Cisco, IBM, và Apple",
      "Cryptography, Internet, và Application"
    ],
    "answer": 0,
    "explanation": "CIA Triad là nền tảng an ninh: Confidentiality (chỉ người có thẩm quyền mới được đọc dữ liệu); Integrity (dữ liệu không bị sửa đổi trái phép); Availability (hệ thống luôn sẵn sàng phục vụ người dùng hợp lệ 24/7).",
    "tag": "Tam giác CIA",
    "difficulty": "Dễ"
  },
  {
    "id": 802,
    "chapter_id": 8,
    "question": "Để một phần mềm phân tích mạng (như Wireshark) có thể nghe lén và bắt trọn vẹn toàn bộ các gói tin đi qua card mạng, card mạng phải được đặt ở chế độ nào?",
    "options": [
      "Chế độ Nghe tạp (Promiscuous Mode)",
      "Chế độ Bán song công (Half-duplex)",
      "Chế độ Tiết kiệm pin (Power Saving)",
      "Chế độ Máy khách (Client Mode)"
    ],
    "answer": 0,
    "explanation": "Ở chế độ bình thường, card mạng tự động hủy các gói tin có MAC đích không phải của mình. Promiscuous Mode ép card mạng thu nạp 100% mọi khung tin xuất hiện trên đường truyền vật lý để đẩy lên cho phần mềm phân tích.",
    "tag": "Packet Sniffing",
    "difficulty": "Dễ"
  },
  {
    "id": 803,
    "chapter_id": 8,
    "question": "Biện pháp kỹ thuật triệt để nhất để phòng chống hiểm họa nghe lén gói tin (Sniffing) trên toàn bộ hệ thống mạng là gì?",
    "options": [
      "Triển khai Mã hóa Đầu-Cuối tuyệt đối (End-to-End Encryption) bằng các giao thức bảo mật như HTTPS, SSH, SFTP, IPsec VPN.",
      "Dùng băng dính quấn quanh dây cáp mạng.",
      "Tắt màn hình máy tính khi không sử dụng.",
      "Rút dây cáp mạng ra cắm lại."
    ],
    "answer": 0,
    "explanation": "Khi dữ liệu được mã hóa mạnh (AES, TLS), kẻ tấn công dù có đặt card mạng ở Promiscuous mode và bắt trọn vẹn 100% gói tin thì cũng chỉ thấy chuỗi byte ngẫu nhiên không thể giải mã, bảo vệ an toàn dữ liệu nhạy cảm.",
    "tag": "Phòng chống Sniffing",
    "difficulty": "Dễ"
  },
  {
    "id": 804,
    "chapter_id": 8,
    "question": "Tính năng uRPF (Unicast Reverse Path Forwarding) trên Router được dùng để ngăn chặn hình thức tấn công nào?",
    "options": [
      "IP Spoofing (Giả mạo địa chỉ IP nguồn)",
      "Tràn bộ nhớ RAM của Router",
      "Đứt cáp quang biển",
      "Quên mật khẩu Wi-Fi"
    ],
    "answer": 0,
    "explanation": "uRPF kiểm tra xem địa chỉ IP nguồn của gói tin đi vào cổng có khớp với tuyến đường quay về trong bảng định tuyến hay không; nếu gói tin mang IP nguồn giả mạo từ mạng ngoài chui vào sẽ bị router tiêu hủy ngay tại cổng.",
    "tag": "uRPF chống Spoofing",
    "difficulty": "Trung bình"
  },
  {
    "id": 805,
    "chapter_id": 8,
    "question": "Hình thức tấn công từ chối dịch vụ phân tán (DDoS) bằng mạng máy tính ma (Botnet) nhắm mục tiêu phá hủy yếu tố nào trong tam giác bảo mật CIA?",
    "options": [
      "Tính Sẵn sàng (Availability)",
      "Tính Bảo mật (Confidentiality)",
      "Tính Toàn vẹn (Integrity)",
      "Tính Xác thực (Authentication)"
    ],
    "answer": 0,
    "explanation": "DDoS làm cạn kiệt tài nguyên máy chủ hoặc nghẽn toàn bộ băng thông đường truyền, khiến người dùng hợp lệ không thể truy cập vào dịch vụ, phá hủy chữ 'A' (Availability - Tính Sẵn sàng).",
    "tag": "Tấn công DoS/DDoS",
    "difficulty": "Dễ"
  },
  {
    "id": 806,
    "chapter_id": 8,
    "question": "Điểm khác biệt cốt lõi giữa Virus máy tính (Computer Virus) và Sâu mạng (Computer Worm) là gì?",
    "options": [
      "Virus BẮT BUỘC CẦN SỰ TƯƠNG TÁC KÍCH HOẠT CỦA CON NGƯỜI (mở file nhiễm); còn Worm TỰ ĐỘNG QUÉT VÀ LÂY LAN ĐỘC LẬP QUA MẠNG không cần con người can thiệp.",
      "Virus làm chậm máy, Worm làm hỏng bàn phím.",
      "Virus viết bằng Java, Worm viết bằng Python.",
      "Hai khái niệm này hoàn toàn giống nhau."
    ],
    "answer": 0,
    "explanation": "Virus là ký sinh gắn vào file thực thi, chỉ lây nhiễm khi người dùng chạy file. Sâu mạng (Worm, như WannaCry) là một chương trình độc lập, tự động quét tìm máy chủ có lỗ hổng trên mạng để lây lan theo cấp số nhân trong vài giây.",
    "tag": "Virus vs Worm",
    "difficulty": "Dễ"
  },
  {
    "id": 807,
    "chapter_id": 8,
    "question": "Lỗ hổng Tràn bộ đệm (Buffer Overflow) trong các ứng dụng viết bằng ngôn ngữ C/C++ cho phép tin tặc thực hiện hành vi nguy hiểm nào?",
    "options": [
      "Ghi đè lên vùng nhớ Ngăn xếp (Stack Memory), thay đổi con trỏ địa chỉ trả về (Return Address) để ép hệ điều hành thực thi đoạn mã độc tùy ý của tin tặc.",
      "Làm nổ vi xử lý máy tính.",
      "Tăng kích thước ổ đĩa cứng.",
      "Làm đứt đường truyền cáp quang."
    ],
    "answer": 0,
    "explanation": "Các hàm C thiếu kiểm tra biên (như `strcpy`, `gets`) cho phép dữ liệu thừa tràn ra ngoài buffer, ghi đè lên Return Address trên stack. Tin tặc chuyển hướng con trỏ tới Shellcode nhúng sẵn để chiếm quyền kiểm soát máy chủ.",
    "tag": "Buffer Overflow",
    "difficulty": "Trung bình"
  },
  {
    "id": 808,
    "chapter_id": 8,
    "question": "Ba nguyên tắc vàng trong kiến trúc triển khai Tường lửa (Firewall) doanh nghiệp là gì?",
    "options": [
      "1. Tất cả lưu lượng phải đi qua tường lửa (Choke Point); 2. Chỉ lưu lượng được chính sách an toàn cho phép mới được qua; 3. Bản thân tường lửa phải có khả năng tự phòng thủ.",
      "1. Mua tường lửa đắt nhất; 2. Cài trên Windows XP; 3. Không cần đặt mật khẩu.",
      "1. Chặn toàn bộ Internet; 2. Tắt nguồn ban đêm; 3. Không dùng dây cáp.",
      "1. Cho phép tất cả; 2. Ghi nhật ký; 3. Quét virus hàng năm."
    ],
    "answer": 0,
    "explanation": "Ba nguyên tắc tường lửa chuẩn: (1) Mọi lưu lượng vào/ra bắt buộc phải đi qua tường lửa không có đường tắt; (2) Thực thi Whitelisting: Chỉ mở những gì được cho phép rõ ràng; (3) Hệ điều hành tường lửa phải được làm cứng (hardened) chống lại tấn công trực tiếp.",
    "tag": "Nguyên lý Tường lửa",
    "difficulty": "Trung bình"
  },
  {
    "id": 809,
    "chapter_id": 8,
    "question": "Sự khác biệt cốt tử giữa Tường lửa Lọc gói không trạng thái (Stateless Packet Filter) và Tường lửa Kiểm tra trạng thái (Stateful Inspection Firewall) là gì?",
    "options": [
      "Stateless chỉ kiểm tra từng gói đơn lẻ độc lập; Stateful duy trì Bảng trạng thái phiên (State Table) để tự động cho phép các gói phản hồi của phiên hợp lệ quay về và chặn đứng các gói tự ý đi vào.",
      "Stateless lọc theo tên miền, Stateful lọc theo địa chỉ MAC.",
      "Stateless có giá thành đắt hơn Stateful gấp 10 lần.",
      "Stateful không thể chặn được địa chỉ IP."
    ],
    "answer": 0,
    "explanation": "Tường lửa Stateless (như ACL thuần) không nhớ quá khứ nên dễ bị tin tặc lừa bằng cách giả mạo Source Port. Stateful Inspection ghi nhớ phiên kết nối trong State Table, tự động mở cửa cho gói ACK/phản hồi hợp lệ và đóng chặt cửa trước mọi gói tin lạ.",
    "tag": "Stateless vs Stateful",
    "difficulty": "Trung bình"
  },
  {
    "id": 810,
    "chapter_id": 8,
    "question": "Ba nguyên tắc vận hành cơ bản của Danh sách Kiểm soát Truy cập (Access Control List - ACL) trên thiết bị Cisco là gì?",
    "options": [
      "1. Kiểm tra tuần tự từ trên xuống dưới (Top-Down); 2. Khớp dòng đầu tiên là thực thi và dừng ngay (First-Match); 3. Ở cuối danh sách luôn có quy tắc ngầm định cấm tất cả (Implicit Deny All).",
      "1. Kiểm tra từ dưới lên trên; 2. Khớp tất cả các dòng; 3. Mặc định cho phép tất cả.",
      "1. Thực thi dòng ngẫu nhiên; 2. Không cho phép sửa đổi; 3. Tự động xóa sau 1 giờ.",
      "1. Chỉ lọc được IPv6; 2. Không lọc được cổng; 3. Bắt buộc phải có 100 dòng."
    ],
    "answer": 0,
    "explanation": "Quy tắc ACL kinh điển: Router kiểm tra từ dòng 1 xuống dòng cuối. Ngay khi khớp 1 dòng (First-Match) là thực thi (permit/deny) và dừng lại ngay. Cuối mọi danh sách luôn có dòng vô hình `deny ip any any` chặn toàn bộ những gì còn lại.",
    "tag": "Nguyên tắc hoạt động ACL",
    "difficulty": "Dễ"
  },
  {
    "id": 811,
    "chapter_id": 8,
    "question": "Dải số định danh tiêu chuẩn (Numbered ACL) của Standard ACL và Extended ACL trên thiết bị Cisco lần lượt là:",
    "options": [
      "Standard ACL: 1 – 99 (và 1300 – 1999); Extended ACL: 100 – 199 (và 2000 – 2699)",
      "Standard ACL: 100 – 199; Extended ACL: 1 – 99",
      "Standard ACL: 1 – 10; Extended ACL: 11 – 20",
      "Standard ACL: 1000 – 2000; Extended ACL: 3000 – 4000"
    ],
    "answer": 0,
    "explanation": "Dải số Cisco chuẩn: Standard ACL: 1-99 và dải mở rộng 1300-1999 (chỉ kiểm tra IP nguồn). Extended ACL: 100-199 và dải mở rộng 2000-2699 (kiểm tra toàn diện IP nguồn, IP đích, Giao thức và Số cổng).",
    "tag": "Dải số Cisco ACL",
    "difficulty": "Dễ"
  },
  {
    "id": 812,
    "chapter_id": 8,
    "question": "Tiêu chí kiểm tra của Standard ACL khác với Extended ACL như thế nào?",
    "options": [
      "Standard ACL CHỈ KIỂM TRA DUY NHẤT ĐỊA CHỈ IP NGUỒN; Extended ACL kiểm tra cả IP nguồn, IP đích, loại giao thức (TCP/UDP/ICMP) và cổng dịch vụ (Port numbers).",
      "Standard ACL kiểm tra nội dung email, Extended ACL kiểm tra trang web.",
      "Standard ACL lọc được địa chỉ MAC, Extended ACL không lọc được.",
      "Standard ACL chỉ dùng cho mạng không dây."
    ],
    "answer": 0,
    "explanation": "Standard ACL chỉ nhìn thấy địa chỉ IP nguồn (Source IP). Extended ACL soi toàn diện cả Tầng 3 và Tầng 4: IP nguồn, IP đích, giao thức (IP, TCP, UDP, ICMP), và cổng nguồn/đích (eq 80, eq 443, eq 22...).",
    "tag": "Standard vs Extended ACL",
    "difficulty": "Dễ"
  },
  {
    "id": 813,
    "chapter_id": 8,
    "question": "Trong cú pháp cấu hình ACL, Subnet Mask `255.255.255.192` (/26) tương ứng với Wildcard Mask nào?",
    "options": [
      "`0.0.0.63`",
      "`0.0.0.192`",
      "`0.0.0.255`",
      "`0.0.0.127`"
    ],
    "answer": 0,
    "explanation": "Công thức tính nhanh Wildcard Mask: Lấy `255.255.255.255` trừ Subnet Mask $\\implies (255-255).(255-255).(255-255).(255-192) = \\mathbf{0.0.0.63}$.",
    "tag": "Tính toán Wildcard Mask",
    "difficulty": "Dễ"
  },
  {
    "id": 814,
    "chapter_id": 8,
    "question": "Quy tắc vàng về Vị trí Đặt ACL (ACL Placement Rules) trên hệ thống mạng là gì?",
    "options": [
      "Extended ACL nên đặt CÀNG GẦN NGUỒN CÀNG TỐT (để hủy bỏ lưu lượng rác sớm); Standard ACL nên đặt CÀNG GẦN ĐÍCH CÀNG TỐT (để tránh chặn nhầm lưu lượng tới các mạng khác).",
      "Extended ACL đặt gần đích, Standard ACL đặt gần nguồn.",
      "Tất cả ACL đều phải đặt trên máy chủ DNS.",
      "Chỉ được phép đặt ACL trên Switch Access."
    ],
    "answer": 0,
    "explanation": "Nguyên tắc vị trí: Extended ACL biết rõ cả đích và cổng nên đặt sát nguồn để drop sớm, tiết kiệm băng thông WAN. Standard ACL chỉ biết IP nguồn nên nếu đặt gần nguồn sẽ chặn luôn đường đi tới các mạng hợp lệ khác, vì vậy phải đặt sát đích nhất có thể.",
    "tag": "Vị trí đặt ACL",
    "difficulty": "Trung bình"
  },
  {
    "id": 815,
    "chapter_id": 8,
    "question": "ACL Inbound và ACL Outbound khác nhau ở thời điểm kiểm tra gói tin như thế nào?",
    "options": [
      "Inbound kiểm tra gói tin NGAY KHI VỪA ĐẾN CỔNG, TRƯỚC KHI định tuyến; Outbound kiểm tra gói tin SAU KHI ĐÃ ĐỊNH TUYẾN XONG, ngay trước khi đẩy ra dây cáp.",
      "Inbound kiểm tra gói tin tải về, Outbound kiểm tra gói tin tải lên.",
      "Inbound dùng cho mạng LAN, Outbound dùng cho mạng WAN.",
      "Hai hướng này hoàn toàn giống nhau."
    ],
    "answer": 0,
    "explanation": "Inbound ACL (`in`): Kiểm tra gói tin trước khi tra bảng routing, tiết kiệm CPU nếu gói bị drop sớm. Outbound ACL (`out`): Kiểm tra gói tin ở cổng ra sau khi đã tốn chi phí định tuyến.",
    "tag": "ACL Inbound vs Outbound",
    "difficulty": "Trung bình"
  },
  {
    "id": 816,
    "chapter_id": 8,
    "question": "Quy tắc giới hạn số lượng danh sách ACL có thể áp dụng trên một cổng giao diện mạng (Interface) của router là gì?",
    "options": [
      "Tối đa 1 ACL Inbound và 1 ACL Outbound cho mỗi giao thức mạng (IPv4 / IPv6).",
      "Tối đa 100 ACL cùng chiều.",
      "Không giới hạn số lượng ACL.",
      "Mỗi cổng chỉ được gán duy nhất 1 ACL cho cả 2 chiều."
    ],
    "answer": 0,
    "explanation": "Quy tắc áp dụng: Trên 1 interface, với 1 giao thức (IPv4), bạn chỉ có thể gán tối đa 1 ACL chiều IN và 1 ACL chiều OUT (`ip access-group <name> in/out`).",
    "tag": "Áp dụng ACL trên Interface",
    "difficulty": "Dễ"
  },
  {
    "id": 817,
    "chapter_id": 8,
    "question": "Ba phân vùng an ninh tiêu chuẩn trong kiến trúc mạng doanh nghiệp theo thứ tự mức độ tin cậy giảm dần là:",
    "options": [
      "Inside (Tin cậy cao) $\\rightarrow$ DMZ (Tin cậy trung bình) $\\rightarrow$ Outside (Không tin cậy)",
      "Outside $\\rightarrow$ Inside $\\rightarrow$ DMZ",
      "DMZ $\\rightarrow$ Outside $\\rightarrow$ Inside",
      "Internet $\\rightarrow$ LAN $\\rightarrow$ WAN"
    ],
    "answer": 0,
    "explanation": "Mô hình 3 vùng bảo vệ: Vùng Inside (mạng nhân viên, máy chủ dữ liệu nội bộ - tin cậy cao nhất); Vùng DMZ (máy chủ công khai Web, Mail - tin cậy trung bình); Vùng Outside (Internet công cộng - môi trường thù địch không tin cậy).",
    "tag": "Phân vùng An ninh",
    "difficulty": "Dễ"
  },
  {
    "id": 818,
    "chapter_id": 8,
    "question": "Trong nguyên tắc thiết kế luồng lưu lượng của vùng DMZ, luồng giao tiếp nào sau đây BỊ CẤM NGHIÊM NGẶT NHẤT?",
    "options": [
      "Lưu lượng khởi tạo kết nối từ DMZ đi thẳng vào vùng Inside (DMZ $\\rightarrow$ Inside)",
      "Lưu lượng từ Outside vào Web DMZ (Outside $\\rightarrow$ DMZ)",
      "Lưu lượng từ Inside ra Internet (Inside $\\rightarrow$ Outside)",
      "Lưu lượng từ Inside quản trị DMZ (Inside $\\rightarrow$ DMZ)"
    ],
    "answer": 0,
    "explanation": "Quy tắc sống còn của DMZ: Tuyệt đối không cho phép máy chủ ngoài DMZ tự ý khởi tạo kết nối vào Inside. Nhờ đó, nếu máy chủ Web DMZ bị tin tặc chiếm quyền điều khiển, hacker cũng không thể dùng nó làm bàn đạp để tấn công di chuyển ngang vào cơ sở dữ liệu nội bộ.",
    "tag": "Nguyên tắc thiết kế DMZ",
    "difficulty": "Trung bình"
  },
  {
    "id": 819,
    "chapter_id": 8,
    "question": "Khái niệm 'Tấn công di chuyển ngang' (Lateral Movement) mà kiến trúc DMZ ngăn chặn có nghĩa là gì?",
    "options": [
      "Sau khi chiếm được một máy chủ có lỗ hổng ở vùng ngoài, tin tặc sử dụng máy chủ này làm bàn đạp để quét cổng, leo thang đặc quyền và xâm nhập sâu vào các hệ thống quan trọng khác trong mạng nội bộ.",
      "Kẻ tấn công chạy sang phòng bên cạnh để bấm chuột.",
      "Làm hỏng card mạng của máy chủ.",
      "Gửi email rác cho đồng nghiệp."
    ],
    "answer": 0,
    "explanation": "Lateral Movement là chiến thuật tin tặc di chuyển từ máy tính bị kiểm soát sang các máy chủ khác trong cùng mạng. Kiến trúc DMZ cô lập máy chủ Web thành một khoang kín, ngăn chặn hoàn toàn đường di chuyển này.",
    "tag": "Lateral Movement",
    "difficulty": "Trung bình"
  },
  {
    "id": 820,
    "chapter_id": 8,
    "question": "So sánh Hệ thống Phát hiện Xâm nhập (IDS) và Hệ thống Ngăn ngừa Xâm nhập (IPS):",
    "options": [
      "IDS hoạt động thụ động ngoài đường truyền (Out-of-band) chỉ để phát cảnh báo; IPS nằm trực tiếp trên đường truyền (In-line) có khả năng chủ động tiêu hủy gói tin độc hại theo thời gian thực.",
      "IDS ngăn chặn tấn công, IPS chỉ gửi email.",
      "IDS chỉ chạy trên máy chủ Linux, IPS chỉ chạy trên Windows.",
      "Hai hệ thống này hoàn toàn giống nhau về vị trí lắp đặt."
    ],
    "answer": 0,
    "explanation": "IDS (Passive / Promiscuous / SPAN port): Phân tích bản sao gói tin, khi thấy tấn công thì gửi Alert/Log về SIEM. IPS (In-line): Nằm trên đường truyền chính, phân tích luồng dữ liệu thời gian thực và tự động DROP gói tin độc hại ngay lập tức.",
    "tag": "IDS vs IPS",
    "difficulty": "Trung bình"
  },
  {
    "id": 821,
    "chapter_id": 8,
    "question": "Tường lửa Thế hệ Mới (NGFW - Next-Generation Firewall) có ưu thế vượt trội nào so với tường lửa truyền thống?",
    "options": [
      "Tích hợp Kiểm tra sâu gói tin (DPI), nhận diện ứng dụng độc lập với cổng dịch vụ (App-ID), tích hợp sẵn IPS, quét mã độc và liên kết danh tính người dùng (User-ID).",
      "Có giá thành rẻ hơn tường lửa phần mềm.",
      "Không cần cắm nguồn điện.",
      "Tự động cấp địa chỉ IP cho toàn bộ Internet."
    ],
    "answer": 0,
    "explanation": "NGFW (Palo Alto, Fortinet, Check Point): Soi sâu vào Payload Tầng 7, không bị lừa bởi số cổng (nhận diện chính xác app BitTorrent chạy trên cổng 443), đồng thời quét virus và phòng chống khai thác lỗ hổng in-line.",
    "tag": "Next-Gen Firewall",
    "difficulty": "Trung bình"
  },
  {
    "id": 822,
    "chapter_id": 8,
    "question": "Nguyên tắc Đặc quyền Tối thiểu (Principle of Least Privilege - PoLP) trong an toàn thông tin yêu cầu điều gì khi cấu hình chính sách tường lửa?",
    "options": [
      "Chỉ cấp cho người dùng và ứng dụng mức quyền hạn mạng vừa đủ tối thiểu để hoàn thành công việc, không mở dư thừa bất kỳ cổng nào.",
      "Cấp toàn quyền Root cho tất cả nhân viên công ty.",
      "Mở toàn bộ các cổng TCP và UDP.",
      "Không cần áp dụng bất kỳ danh sách ACL nào."
    ],
    "answer": 0,
    "explanation": "Least Privilege: Thay vì mở bừa `permit ip any any`, ta chỉ mở đích danh đúng cổng cần thiết (ví dụ chỉ mở cổng 443 tới đúng IP Web server DMZ), thu hẹp tối đa bề mặt tấn công của hệ thống.",
    "tag": "Least Privilege",
    "difficulty": "Dễ"
  },
  {
    "id": 823,
    "chapter_id": 8,
    "question": "Tiêu chuẩn bảo mật dữ liệu thẻ thanh toán quốc tế bắt buộc đối với tất cả các tổ chức tài chính xử lý thẻ là gì?",
    "options": [
      "PCI-DSS (Payment Card Industry Data Security Standard)",
      "ISO 9001",
      "IEEE 802.11",
      "RFC 791"
    ],
    "answer": 0,
    "explanation": "PCI-DSS do các tổ chức thẻ (Visa, MasterCard, JCB...) ban hành, yêu cầu nghiêm ngặt về phân vùng mạng, cấu hình tường lửa, mã hóa dữ liệu thẻ và cấm tuyệt đối lưu trữ mã bảo mật CVV2/PIN sau khi thanh toán.",
    "tag": "Chuẩn bảo mật PCI-DSS",
    "difficulty": "Dễ"
  },
  {
    "id": 824,
    "chapter_id": 8,
    "question": "Lệnh Cisco IOS nào sau đây cho phép giao thức TCP từ mạng ngoài truy cập vào máy chủ Web tại IP `192.168.100.10` trên cổng HTTPS 443?",
    "options": [
      "`permit tcp any host 192.168.100.10 eq 443`",
      "`permit ip any host 192.168.100.10 eq 443`",
      "`permit tcp host 192.168.100.10 any eq 443`",
      "`permit udp any host 192.168.100.10 eq 443`"
    ],
    "answer": 0,
    "explanation": "Cú pháp Extended ACL chuẩn: `permit <protocol> <source> <destination> [operator operand]`. Cụ thể: `permit tcp any host 192.168.100.10 eq 443` cho phép giao thức TCP từ nguồn bất kỳ (`any`) đến đích duy nhất (`host 192.168.100.10`) trên cổng đích bằng 443 (`eq 443`).",
    "tag": "Cú pháp ACL Cisco",
    "difficulty": "Trung bình"
  },
  {
    "id": 825,
    "chapter_id": 8,
    "question": "Khi kiểm tra hoạt động của ACL bằng lệnh `show ip access-lists`, chỉ số `(matches)` ở cuối mỗi dòng lệnh thể hiện điều gì?",
    "options": [
      "Số lượng gói tin thực tế đã được so khớp và xử lý bởi quy tắc của dòng lệnh đó.",
      "Số lỗi cú pháp của dòng lệnh.",
      "Thời gian tính bằng giây kể từ khi dòng lệnh được gõ.",
      "Địa chỉ MAC của thiết bị vừa gửi gói tin."
    ],
    "answer": 0,
    "explanation": "Bộ đếm `matches` hiển thị số lần gói tin chạm trúng quy tắc đó. Nếu chỉ số matches của dòng `deny` tăng vọt, quản trị viên biết ngay hệ thống đang bị quét cổng hoặc đang có hành vi cố gắng truy cập trái phép bị chặn đứng.",
    "tag": "Kiểm tra ACL matches",
    "difficulty": "Dễ"
  },
  {
    "id": 901,
    "chapter_id": 9,
    "question": "Bốn mục tiêu an ninh tối thượng của một giải pháp Mạng Riêng Ảo (VPN - Virtual Private Network) là gì?",
    "options": [
      "Tính Riêng tư (Confidentiality), Tính Toàn vẹn (Integrity), Xác thực nguồn gốc (Authentication), và Chống phát lại (Anti-replay)",
      "Tốc độ, Băng thông, Độ trễ, và Dung lượng đĩa",
      "Mã nguồn mở, Miễn phí, Dễ cài, và Đẹp mắt",
      "Định tuyến, Chuyển mạch, Lọc gói, và Cấp phát IP"
    ],
    "answer": 0,
    "explanation": "VPN chuẩn bảo vệ 4 mặt: Confidentiality (mã hóa dữ liệu); Integrity (hàm băm kiểm tra không bị sửa); Authentication (chứng chỉ/khóa xác thực danh tính); Anti-replay (đánh số tuần tự chống tin tặc bắt gói tin gửi lại trục lợi).",
    "tag": "Mục tiêu an ninh VPN",
    "difficulty": "Dễ"
  },
  {
    "id": 902,
    "chapter_id": 9,
    "question": "Cơ chế đóng gói đường hầm (Tunneling) trong VPN hoạt động theo nguyên lý nào?",
    "options": [
      "Toàn bộ gói IP nội bộ ban đầu được mã hóa và bọc bên trong một tiêu đề IP công cộng mới (New Public IP Header) để chuyển tiếp qua Internet.",
      "Kéo một sợi dây cáp quang vật lý riêng dưới lòng đất giữa hai máy tính.",
      "Chuyển đổi toàn bộ gói tin thành tín hiệu âm thanh radio.",
      "Xóa bỏ hoàn toàn địa chỉ IP nguồn và IP đích."
    ],
    "answer": 0,
    "explanation": "Tunneling: Gói tin Private IP ban đầu được mã hóa hoàn toàn thành Payload, sau đó gắn thêm VPN Header và bọc ngoài cùng bằng một Public IP Header mới ($IP_{Gateway1} \\rightarrow IP_{Gateway2}$) để dẫn đường qua xa lộ Internet.",
    "tag": "Cơ chế Tunneling",
    "difficulty": "Dễ"
  },
  {
    "id": 903,
    "chapter_id": 9,
    "question": "Phân biệt hai mô hình triển khai VPN doanh nghiệp: Site-to-Site VPN và Remote Access VPN:",
    "options": [
      "Site-to-Site kết nối cố định giữa các mạng LAN qua Gateway (người dùng không cần cài phần mềm); Remote Access kết nối từng thiết bị người dùng di động về Gateway công ty (cần cài đặt phần mềm VPN Client).",
      "Site-to-Site dùng cho cá nhân, Remote Access dùng cho tập đoàn.",
      "Site-to-Site không mã hóa, Remote Access có mã hóa.",
      "Site-to-Site chỉ chạy được trên mạng không dây."
    ],
    "answer": 0,
    "explanation": "Site-to-Site nối các văn phòng chi nhánh cố định (trong suốt với người dùng). Remote Access (Host-to-Network) phục vụ cán bộ đi công tác hoặc làm việc tại nhà WFH bằng phần mềm OpenVPN Client trên máy tính xách tay.",
    "tag": "Site-to-Site vs Remote Access",
    "difficulty": "Dễ"
  },
  {
    "id": 904,
    "chapter_id": 9,
    "question": "So sánh hai bộ giao thức VPN phổ biến: IPsec và SSL/TLS (OpenVPN):",
    "options": [
      "IPsec hoạt động ở Tầng Mạng (Layer 3), hiệu năng phần cứng cao, tối ưu cho Site-to-Site nhưng khó qua NAT; OpenVPN hoạt động ở Tầng Giao vận/Ứng dụng, cực kỳ linh hoạt và xuyên tường lửa/NAT dễ dàng.",
      "IPsec là phần mềm miễn phí, OpenVPN là thiết bị phần cứng đắt tiền.",
      "IPsec không hỗ trợ mã hóa, OpenVPN hỗ trợ mã hóa.",
      "OpenVPN chỉ chạy được trên điện thoại thoại iPhone."
    ],
    "answer": 0,
    "explanation": "IPsec (L3, ESP/AH) chạy ở kernel, được tăng tốc bằng chip ASIC trên router rất tốt cho Site-to-Site nhưng cấu hình phức tạp và hay bị NAT chặn. OpenVPN dùng SSL/TLS chạy trên UDP/TCP, cấu hình dễ dàng và xuyên thủng mọi thiết bị NAT gia đình.",
    "tag": "IPsec vs OpenVPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 905,
    "chapter_id": 9,
    "question": "Trong hệ thống VPN, sự phối hợp giữa Mã hóa đối xứng (Symmetric) và Mã hóa bất đối xứng (Asymmetric) diễn ra như thế nào?",
    "options": [
      "Mã hóa bất đối xứng (RSA/ECC) dùng để xác thực và trao đổi khóa bí mật ở đầu phiên; Mã hóa đối xứng (AES-256) tốc độ cao dùng để mã hóa toàn bộ dữ liệu thực tế trong suốt phiên.",
      "Mã hóa đối xứng dùng cho ban ngày, mã hóa bất đối xứng dùng cho ban đêm.",
      "Mã hóa bất đối xứng mã hóa toàn bộ dữ liệu, mã hóa đối xứng xác thực mật khẩu.",
      "Hai thuật toán này hoạt động độc lập và không bao giờ kết hợp với nhau."
    ],
    "answer": 0,
    "explanation": "Mô hình mã hóa lai (Hybrid Cryptography): Bất đối xứng tính toán rất chậm nên chỉ dùng để bắt tay xác thực và thỏa thuận khóa phiên an toàn. Sau đó, toàn bộ gigabyte dữ liệu thực tế được giao cho AES-256-GCM xử lý với tốc độ dây cực nhanh.",
    "tag": "Mật mã học lai trong VPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 906,
    "chapter_id": 9,
    "question": "Kỳ quan toán học của giải thuật Trao đổi Khóa Diffie-Hellman (DH) cho phép hai bên làm được điều kỳ diệu gì?",
    "options": [
      "Tự tính toán ra cùng một khóa bí mật chung qua một kênh truyền công khai bị nghe lén mà không cần gửi trực tiếp chiếc khóa đó đi.",
      "Đoán trước mật khẩu của đối tác.",
      "Tự động tăng tốc độ đường truyền Internet lên gấp 10 lần.",
      "Bẻ khóa mật mã của các hacker khác."
    ],
    "answer": 0,
    "explanation": "Diffie-Hellman dựa trên bài toán logarithm rời rạc: Hai bên chỉ trao đổi các giá trị công khai $g^a \\bmod p$ và $g^b \\bmod p$. Kẻ nghe lén bắt được các số này cũng không thể tìm ra khóa chung $K = g^{ab} \\bmod p$, trong khi 2 bên tự tính ra được $K$ dễ dàng.",
    "tag": "Diffie-Hellman Key Exchange",
    "difficulty": "Trung bình"
  },
  {
    "id": 907,
    "chapter_id": 9,
    "question": "Khái niệm Tính bí mật chuyển tiếp hoàn hảo (Perfect Forward Secrecy - PFS) mang lại sự bảo vệ an ninh dài hạn nào cho kết nối VPN?",
    "options": [
      "Mỗi phiên kết nối đều sử dụng một khóa Diffie-Hellman tạm thời mới (Ephemeral DH); nếu trong tương lai khóa riêng dài hạn của máy chủ bị lộ thì toàn bộ dữ liệu các phiên trong quá khứ vẫn an toàn tuyệt đối.",
      "Dữ liệu được lưu trữ vĩnh viễn trên đám mây.",
      "Tự động đổi mật khẩu người dùng sau mỗi 5 phút.",
      "Ngăn không cho người dùng chụp ảnh màn hình."
    ],
    "answer": 0,
    "explanation": "PFS dùng Ephemeral keys (DHE/ECDHE): Khóa đối xứng bị hủy ngay sau khi phiên kết thúc. Dù tin tặc có ghi lại toàn bộ lưu lượng mã hóa trên đường truyền và 10 năm sau cướp được Private Key của máy chủ cũng không thể giải mã hồi cứu các phiên cũ.",
    "tag": "Perfect Forward Secrecy",
    "difficulty": "Khó"
  },
  {
    "id": 908,
    "chapter_id": 9,
    "question": "Mã xác thực thông điệp có khóa (HMAC - Hash-based Message Authentication Code) kết hợp hàm băm với một khóa bí mật nhằm bảo vệ hai yếu tố nào cùng lúc?",
    "options": [
      "Tính Toàn vẹn dữ liệu (Integrity - không bị sửa đổi) và Xác thực nguồn gốc (Authentication - đúng là đối tác gửi)",
      "Tính Bảo mật và Tốc độ truyền",
      "Độ trễ và Băng thông",
      "Địa chỉ IP và Địa chỉ MAC"
    ],
    "answer": 0,
    "explanation": "Khác với hàm băm thông thường ai cũng tính lại được, HMAC băm dữ liệu kèm Khóa bí mật chia sẻ: Kẻ sửa đổi gói tin không biết khóa nên không thể sinh HMAC mới hợp lệ, đảm bảo dữ liệu vừa vẹn nguyên vừa chuẩn xác từ đối tác.",
    "tag": "HMAC Security",
    "difficulty": "Trung bình"
  },
  {
    "id": 909,
    "chapter_id": 9,
    "question": "Vai trò của Tổ chức cấp phát chứng chỉ (CA - Certificate Authority) trong Hạ tầng khóa công khai PKI là gì?",
    "options": [
      "Là bên thứ ba độc lập được tin cậy đứng ra ký số chứng thực mối liên kết giữa danh tính của một tổ chức/thiết bị với Khóa công khai của nó trên Chứng chỉ số X.509.",
      "Cung cấp đường truyền Internet cáp quang cho doanh nghiệp.",
      "Sửa chữa phần cứng máy tính bị hỏng.",
      "Lưu giữ mật khẩu cá nhân của nhân viên."
    ],
    "answer": 0,
    "explanation": "CA giải quyết bài toán chống giả mạo danh tính: CA dùng khóa riêng tối mật của mình để ký lên chứng chỉ của Server/Client. Mọi người tin tưởng CA thì sẽ tin tưởng chứng chỉ đó là thật sau khi xác minh chữ ký số bằng `ca.crt`.",
    "tag": "Hạ tầng PKI & CA",
    "difficulty": "Dễ"
  },
  {
    "id": 910,
    "chapter_id": 9,
    "question": "Phân biệt hai chế độ giao diện mạng ảo trong OpenVPN: TUN (Tunnel) và TAP (Tap):",
    "options": [
      "TUN hoạt động ở Tầng Mạng (Layer 3 - IP Tunneling), nhẹ nhàng, tiết kiệm băng thông; TAP hoạt động ở Tầng Liên kết dữ liệu (Layer 2 - Ethernet Bridging), chuyển tiếp được khung tin Broadcast.",
      "TUN chỉ chạy trên Windows, TAP chỉ chạy trên Linux.",
      "TUN dùng cho kết nối không dây, TAP dùng cho kết nối có dây.",
      "TUN không hỗ trợ mã hóa, TAP hỗ trợ mã hóa AES."
    ],
    "answer": 0,
    "explanation": "TUN (Layer 3): Xử lý gói IP thuần túy, bỏ qua Ethernet Header nên rất nhẹ và tương thích hoàn hảo thiết bị di động (95% doanh nghiệp dùng TUN). TAP (Layer 2): Tạo switch ảo chuyển tiếp cả MAC và Broadcast (nặng hơn, chỉ dùng khi cần bridge mạng).",
    "tag": "TUN vs TAP Mode",
    "difficulty": "Trung bình"
  },
  {
    "id": 911,
    "chapter_id": 9,
    "question": "Tại sao OpenVPN khuyến nghị mặc định sử dụng giao thức vận chuyển UDP trên cổng 1194 thay vì TCP?",
    "options": [
      "UDP có độ trễ thấp nhất và tránh được hiện tượng sụp đổ hiệu năng nghiêm trọng do truyền lại trùng lặp (TCP-over-TCP Meltdown).",
      "UDP có khả năng tự sửa lỗi bit tốt hơn TCP.",
      "UDP là giao thức duy nhất được cấp phép tại Việt Nam.",
      "TCP không thể chạy được trên cổng 1194."
    ],
    "answer": 0,
    "explanation": "Bản thân lưu lượng của người dùng trong đường hầm đã là TCP. Nếu bên ngoài cũng bọc TCP, khi có mất gói, cả 2 tầng TCP sẽ cùng giảm tốc độ và cùng truyền lại, gây ra hiện tượng sụp đổ băng thông cấp số nhân (TCP-over-TCP meltdown).",
    "tag": "UDP vs TCP trong OpenVPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 912,
    "chapter_id": 9,
    "question": "Tình huống ngoại lệ nào bắt buộc quản trị viên phải cấu hình OpenVPN chạy trên nền TCP cổng 443?",
    "options": [
      "Khi nhân viên đang ở mạng Wi-Fi công cộng hoặc khách sạn có tường lửa cực kỳ khắt khe chặn đứng toàn bộ các cổng UDP và chỉ mở cổng TCP 443 cho web HTTPS.",
      "Khi máy tính bị mất kết nối Internet.",
      "Khi muốn truyền dữ liệu với tốc độ cao nhất thế giới.",
      "Khi không có chứng chỉ số CA."
    ],
    "answer": 0,
    "explanation": "Chạy OpenVPN trên `proto tcp` và `port 443` giúp ngụy trang lưu lượng VPN giống hệt như một phiên duyệt web bảo mật HTTPS thông thường, dễ dàng xuyên thủng mọi hàng rào lọc cổng khắt khe.",
    "tag": "OpenVPN TCP 443 Fallback",
    "difficulty": "Trung bình"
  },
  {
    "id": 913,
    "chapter_id": 9,
    "question": "Kiến trúc định tuyến Full Tunnel và Split Tunnel trong OpenVPN khác nhau như thế nào?",
    "options": [
      "Full Tunnel ép buộc 100% lưu lượng máy tính (kể cả lướt web ngoài) phải chui qua VPN về trụ sở công ty; Split Tunnel chỉ dẫn các gói tin gửi tới dải IP mạng nội bộ qua VPN, lưu lượng Internet đi trực tiếp.",
      "Full Tunnel chỉ dùng cho máy tính để bàn, Split Tunnel dùng cho laptop.",
      "Full Tunnel không cần mật khẩu, Split Tunnel cần mật khẩu.",
      "Split Tunnel có tính bảo mật cao hơn Full Tunnel gấp đôi."
    ],
    "answer": 0,
    "explanation": "Full Tunnel kiểm soát an ninh tối đa nhưng ngốn băng thông trung tâm dữ liệu. Split Tunnel (dùng lệnh `push \"route 192.168.10.0 255.255.255.0\"`) giải phóng băng thông cho trụ sở nhưng máy tính nhân viên trở thành cầu nối 2 mang.",
    "tag": "Full vs Split Tunnel",
    "difficulty": "Trung bình"
  },
  {
    "id": 914,
    "chapter_id": 9,
    "question": "Trong file cấu hình máy chủ `server.conf` của OpenVPN, dòng lệnh nào dùng để chỉ dẫn máy khách tự động nạp tuyến đường dẫn tới mạng máy chủ nội bộ vào bảng định tuyến?",
    "options": [
      "`push \"route 192.168.10.0 255.255.255.0\"`",
      "`ip route 192.168.10.0 255.255.255.0`",
      "`network 192.168.10.0 0.0.0.255`",
      "`route-add 192.168.10.0`"
    ],
    "answer": 0,
    "explanation": "Lệnh `push \"route <Mạng> <SubnetMask>\"` từ phía server sẽ tự động đẩy thông số định tuyến xuống cho máy khách khi kết nối thành công, giúp client biết đường gửi gói tin nội bộ chui vào interface `tun0`.",
    "tag": "Cấu hình server.conf OpenVPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 915,
    "chapter_id": 9,
    "question": "Tệp cấu hình máy khách tự chứa (Unified Profile) `client.ovpn` nhúng trực tiếp toàn bộ các chứng chỉ và khóa riêng tư bên trong các thẻ XML nào?",
    "options": [
      "`<ca>`, `<cert>`, và `<key>`",
      "`<head>`, `<body>`, và `<footer>`",
      "`<ip>`, `<mask>`, và `<gateway>`",
      "`<user>`, `<pass>`, và `<pin>`"
    ],
    "answer": 0,
    "explanation": "Cấu trúc nhúng: File `.ovpn` bao bọc nội dung chứng chỉ CA gốc bên trong thẻ `<ca>...</ca>`, chứng chỉ máy khách trong thẻ `<cert>...</cert>`, và khóa riêng tư bí mật trong thẻ `<key>...</key>`, giúp người dùng chỉ cần nhập 1 file duy nhất.",
    "tag": "Cấu hình client.ovpn OpenVPN",
    "difficulty": "Dễ"
  },
  {
    "id": 916,
    "chapter_id": 9,
    "question": "Khi kiểm tra kết nối sau khi bật OpenVPN Client, bước kiểm tra thông hầm (Tunnel Connectivity) chuẩn nhất là gì?",
    "options": [
      "Thực hiện ping tới địa chỉ IP ảo của máy chủ OpenVPN Server (ví dụ: `ping 10.8.0.1`).",
      "Ping tới địa chỉ 8.8.8.8 của Google.",
      "Mở xem video trên YouTube.",
      "Tắt nguồn máy tính khởi động lại."
    ],
    "answer": 0,
    "explanation": "Nếu ping IP ảo của Server (`10.8.0.1`) thành công, điều đó chứng minh chắc chắn 100% đường hầm VPN đã được mã hóa và thông suốt hai đầu. Nếu không ping được, kiểm tra lại xem interface `tun0` đã nhận IP chưa hoặc tường lửa có chặn ICMP không.",
    "tag": "Troubleshooting OpenVPN",
    "difficulty": "Dễ"
  },
  {
    "id": 917,
    "chapter_id": 9,
    "question": "Quan sát trên Wireshark tại đường truyền Internet vật lý khi OpenVPN đang hoạt động, ta sẽ thấy hiện tượng gì?",
    "options": [
      "Chỉ thấy các gói tin UDP cổng 1194 giữa hai địa chỉ IP Public với phần dữ liệu Payload bị mã hóa ngẫu nhiên lộn xộn.",
      "Nhìn thấy rõ ràng văn bản mật khẩu và nội dung email dạng rõ.",
      "Nhìn thấy các gói tin ICMP ping mang địa chỉ IP Private 192.168.10.x.",
      "Không thấy bất kỳ gói tin nào vì card mạng bị tắt."
    ],
    "answer": 0,
    "explanation": "Trên đường truyền vật lý ngoài Internet, toàn bộ dữ liệu gốc đã được bọc kín trong UDP 1194 mã hóa AES-256. Chỉ khi dùng Wireshark bắt gói tin trên card mạng ảo nội bộ `tun0` thì mới nhìn thấy được các gói tin ICMP/IP ban đầu.",
    "tag": "Phân tích Wireshark VPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 918,
    "chapter_id": 9,
    "question": "Bốn phân khu hạ tầng mạng bắt buộc phải triển khai trong Đề bài Đồ án Capstone Ngân hàng là:",
    "options": [
      "1. Tòa nhà Hội sở chính (HQ); 2. Trung tâm Dữ liệu (DC) có phân vùng DMZ & Core Banking; 3. Hai Chi nhánh vùng (Branch 1 & 2); 4. Người dùng làm việc từ xa kết nối qua OpenVPN.",
      "1. Phòng game; 2. Quán cà phê; 3. Nhà riêng; 4. Sân bay.",
      "1. Trạm vệ tinh; 2. Cáp quang biển; 3. Tháp 5G; 4. Trung tâm radar.",
      "1. Máy in; 2. Máy fax; 3. Điện thoại bàn; 4. Máy chấm công."
    ],
    "answer": 0,
    "explanation": "Mô hình đồ án tổng thể bao quát toàn diện: Hội sở (HQ với các VLAN phòng ban), Data Center (chứa Core Banking an toàn và DMZ công khai), 2 Chi nhánh kết nối qua WAN OSPF, và Remote Workers truy cập an toàn qua OpenVPN trên GNS3 3.1 Web UI.",
    "tag": "Đồ án Capstone Design",
    "difficulty": "Dễ"
  },
  {
    "id": 919,
    "chapter_id": 9,
    "question": "Trong đồ án Capstone, để đảm bảo tính sẵn sàng cao (High Availability) cho Gateway của các phòng ban ở Hội sở, nhóm kỹ sư cấu hình công nghệ nào?",
    "options": [
      "Giao thức VRRP hoặc HSRP chạy giữa hai Distribution L3 Switch kết hợp với tính năng Tracking đường truyền WAN.",
      "Mua 10 sợi dây cáp mạng cắm vào cùng một máy tính.",
      "Cài đặt hai hệ điều hành Windows trên một máy tính.",
      "Tắt toàn bộ tường lửa trên router."
    ],
    "answer": 0,
    "explanation": "Chạy VRRP/HSRP tạo Gateway ảo dự phòng: Một Switch L3 đóng vai trò Master/Active, một Switch đóng vai trò Backup/Standby với cơ chế Preempt và Tracking cổng WAN. Khi một switch chết, máy tính người dùng chuyển hướng tức thời trong 1 giây.",
    "tag": "Capstone HA Gateway",
    "difficulty": "Trung bình"
  },
  {
    "id": 920,
    "chapter_id": 9,
    "question": "Trong buổi bảo vệ Đồ án Capstone, kịch bản thử nghiệm khả năng tự phục hồi (Failover Test) khi đứt cáp WAN được thực hiện như thế nào?",
    "options": [
      "Trong lúc đang liên tục ping từ Chi nhánh về Data Center (`ping -t`), dùng chuột ngắt đường cáp WAN chính; kết quả giao thức OSPF phải tự động chuyển hướng sang đường phụ trong vòng 1-2 giây mà kết nối không bị đứt.",
      "Tắt cầu dao điện của toàn bộ tòa nhà trường học.",
      "Xóa toàn bộ hệ điều hành của máy tính giảng viên.",
      "Rút dây nguồn của màn hình máy tính."
    ],
    "answer": 0,
    "explanation": "Kịch bản sống còn của buổi demo OSPF Failover: Ngắt kết nối vật lý trên GNS3, bảng định tuyến OSPF lập tức hội tụ và chuyển tiếp qua đường WAN vòng, chứng minh hệ thống không có điểm lỗi đơn lẻ SPOF.",
    "tag": "Capstone Demo Scenarios",
    "difficulty": "Trung bình"
  },
  {
    "id": 921,
    "chapter_id": 9,
    "question": "Cơ cấu thang điểm đánh giá nghiệm thu Đồ án Capstone Mạng Doanh Nghiệp được phân bổ chuẩn như thế nào?",
    "options": [
      "40% Cuốn Báo cáo thiết kế kỹ thuật; 30% Cấu hình thực tế & Kết quả Demo GNS3; 20% Vấn đáp bảo vệ cá nhân; 10% Tinh thần làm việc nhóm và tiến độ.",
      "100% Điểm danh trên lớp.",
      "50% May rủi bốc thăm; 50% Điểm bài thi trắc nghiệm.",
      "80% Slide PowerPoint; 20% Video clip."
    ],
    "answer": 0,
    "explanation": "Thang điểm chuẩn mực: 40% Báo cáo thiết kế (bảng VLSM, sơ đồ topology, thuyết minh kỹ thuật); 30% Cấu hình & Demo trơn tru trên GNS3; 20% Trả lời câu hỏi vấn đáp chuyên môn của giảng viên; 10% Phối hợp nhóm.",
    "tag": "Capstone Grading Criteria",
    "difficulty": "Dễ"
  },
  {
    "id": 922,
    "chapter_id": 9,
    "question": "Bốn vai trò kỹ thuật chính của các thành viên trong nhóm thực hiện Đồ án Capstone là gì?",
    "options": [
      "1. Network Architect (IP VLSM, OSPF); 2. Switching & HA (VLAN, STP, VRRP); 3. Services & Security (DHCP, NAT, ACL, OpenVPN); 4. Testing & Documentation (Wireshark, Viết báo cáo).",
      "1. Người mua đồ ăn; 2. Người lái xe; 3. Người in ấn; 4. Người vỗ tay.",
      "1. Lập trình viên C++; 2. Thiết kế đồ họa; 3. Kế toán; 4. Luật sư.",
      "Cả 4 người cùng làm một công việc giống hệt nhau."
    ],
    "answer": 0,
    "explanation": "Mô hình phân vai chuyên nghiệp: Trưởng nhóm làm Kiến trúc sư quy hoạch mạng; 1 kỹ sư phụ trách Chuyển mạch L2 & HA; 1 kỹ sư phụ trách Dịch vụ & An ninh tường lửa VPN; 1 kỹ sư phụ trách Kiểm thử chất lượng QA và biên soạn tài liệu.",
    "tag": "Capstone Team Roles",
    "difficulty": "Dễ"
  },
  {
    "id": 923,
    "chapter_id": 9,
    "question": "Để máy chủ Linux OpenVPN có thể chuyển tiếp gói tin giữa card mạng ảo `tun0` và card mạng vật lý `eth0` ra mạng nội bộ, quản trị viên bắt buộc phải kích hoạt thiết lập nào trong nhân Kernel?",
    "options": [
      "`sysctl -w net.ipv4.ip_forward=1`",
      "`reboot -f`",
      "`iptables -F`",
      "`ufw disable`"
    ],
    "answer": 0,
    "explanation": "Mặc định hệ điều hành Linux tắt chức năng định tuyến chuyển tiếp gói giữa các interface. Bật `net.ipv4.ip_forward=1` cho phép Linux đóng vai trò như một Router chuyển tiếp dữ liệu giải mã từ `tun0` sang mạng LAN.",
    "tag": "Linux IP Forwarding",
    "difficulty": "Trung bình"
  },
  {
    "id": 924,
    "chapter_id": 9,
    "question": "Tại sao trong mạng nội bộ phía sau VPN Gateway, các Router và Switch L3 bắt buộc phải có một tuyến đường định tuyến quay về cho dải mạng ảo (ví dụ `10.8.0.0/24`)?",
    "options": [
      "Nếu thiếu tuyến đường quay về, các máy chủ nội bộ nhận được gói tin từ máy khách VPN sẽ không biết đường gửi gói phản hồi quay trở lại, khiến kết nối bị mất tích (Blackhole).",
      "Để tăng dung lượng RAM cho máy tính.",
      "Để máy khách tự động đăng xuất.",
      "Để máy chủ nội bộ không bị nhiễm virus."
    ],
    "answer": 0,
    "explanation": "Định tuyến luôn là bài toán 2 chiều (Round-trip): Gói tin từ Client (10.8.0.2) đến được Database Server (192.168.10.100), nhưng khi Database Server trả lời cho 10.8.0.2, Core Switch phải có route biết rằng mạng 10.8.0.0/24 nằm ở phía sau VPN Gateway.",
    "tag": "Định tuyến hai chiều VPN",
    "difficulty": "Trung bình"
  },
  {
    "id": 925,
    "chapter_id": 9,
    "question": "Thông điệp đúc kết ý nghĩa nhất của toàn bộ học phần Mạng Máy Tính Doanh Nghiệp là gì?",
    "options": [
      "Mạng máy tính là hạ tầng huyết mạch kiến tạo giá trị kinh tế, vận hành doanh nghiệp liên tục 24/7 và bảo vệ an toàn tuyệt đối cho tài sản số của xã hội.",
      "Mạng máy tính chỉ là dây cáp đồng và thiết bị phần cứng vô tri.",
      "Học mạng máy tính chỉ để biết cách bấm đầu cáp RJ45.",
      "Mọi hệ thống mạng máy tính trong tương lai đều sẽ bị trí tuệ nhân tạo xóa bỏ hoàn toàn."
    ],
    "answer": 0,
    "explanation": "Mạng máy tính là nền tảng tối thượng của nền kinh tế số và toàn cầu hóa: Kết nối con người, vận hành giao dịch ngân hàng và bảo vệ chủ quyền không gian mạng quốc gia. Tri thức mạng là hành trang vững chắc cho sự nghiệp công nghệ tương lai.",
    "tag": "Tổng kết Khóa học",
    "difficulty": "Dễ"
  }
];

if (typeof window !== "undefined") { window.QUIZ_DATA = QUIZ_DATA; }
