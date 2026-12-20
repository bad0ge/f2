window.QUIZ_BANK = {
  "meta": {
    "title": "Ngân hàng trắc nghiệm An toàn Game",
    "sourceFile": "Li_Thuyet_An_Toan_Game.md",
    "totalQuestions": 300
  },
  "chapters": [
    {
      "id": 1,
      "code": "CH.01",
      "title": "Tổng quan về an toàn game",
      "summary": "Khái niệm nền tảng, ba trụ cột bảo mật - an toàn - công bằng, tài sản, STRIDE, ITU-T X.805 và vòng đời phát triển an toàn."
    },
    {
      "id": 2,
      "code": "CH.02",
      "title": "Sở hữu trí tuệ trong ngành công nghiệp trò chơi điện tử",
      "summary": "Quyền tác giả, bí mật kinh doanh, nhãn hiệu, sáng chế, quản trị SHTT và đối chiếu pháp luật Việt Nam - quốc tế."
    },
    {
      "id": 3,
      "code": "CH.03",
      "title": "Chống sao chép game",
      "summary": "Sao chép trái phép, bẻ khóa, dịch ngược, toàn vẹn, mã hóa, bảo vệ mã và tài sản, DRM, client-server và phần cứng."
    },
    {
      "id": 4,
      "code": "CH.04",
      "title": "Gian lận trong game",
      "summary": "Phân loại gian lận, tấn công ứng dụng và mạng, bot tự động, thiết kế phòng ngừa, học máy và khung pháp lý."
    },
    {
      "id": 5,
      "code": "CH.05",
      "title": "Đăng ký cung cấp dịch vụ game",
      "summary": "Nền tảng phân phối, phân loại G1-G4 và độ tuổi, Nghị định 147/2024/NĐ-CP, Nghị định 174/2026/NĐ-CP và thủ tục cấp phép."
    }
  ],
  "questions": [
    {
      "id": "c1-01",
      "chapter": 1,
      "section": "1.1.1 Hai mặt của vấn đề an toàn game",
      "difficulty": "co-ban",
      "question": "Theo quan điểm của Steven B. Davis được trình bày trong Chương 1, hai mặt của vấn đề an toàn game bao gồm những khía cạnh nào?",
      "options": [
        "Mặt kỹ thuật chỉ tập trung vào phần mềm chống gian lận phía máy khách và mặt pháp lý chỉ tập trung vào bảo vệ bản quyền phát hành trò chơi",
        "Mặt tối là các rủi ro tiềm ẩn có thể hủy hoại trò chơi và doanh nghiệp, còn mặt sáng là các giải pháp an toàn giúp mở ra mô hình kinh doanh mới",
        "Mặt nội bộ là bảo vệ hạ tầng máy chủ của nhà phát hành và mặt ngoại vi là ngăn chặn tấn công từ chối dịch vụ trên đường truyền mạng",
        "Mặt chủ quan là các hành vi gian lận có chủ ý của người chơi và mặt khách quan là các sự cố thiên tai làm gián đoạn trung tâm dữ liệu"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.1.1 và Tóm tắt Chương 1 dẫn quan điểm của Steven B. Davis (tác giả cuốn Protecting Games), an toàn game có mặt tối là các rủi ro như sao chép lậu, gian lận, đánh cắp tài khoản, xâm phạm quyền riêng tư và mặt sáng là các giải pháp an toàn mở ra mô hình kinh doanh mới.",
      "term": "Protecting Games"
    },
    {
      "id": "c1-02",
      "chapter": 1,
      "section": "1.1.3 Sự cần thiết của an toàn game",
      "difficulty": "co-ban",
      "question": "Sự bùng nổ của mô hình Trò chơi như một dịch vụ (Games as a Service - GaaS) đã làm gia tăng nhu cầu an toàn game chủ yếu vì lý do nào?",
      "options": [
        "Chuyển trò chơi thành sản phẩm ngoại tuyến bán đứt một lần nên doanh nghiệp chỉ cần tập trung vào cơ chế chống sao chép đĩa cài đặt",
        "Loại bỏ nhu cầu lưu trữ dữ liệu tài khoản và giao dịch thanh toán vì doanh thu của dịch vụ chủ yếu đến từ quảng cáo hiển thị",
        "Biến trò chơi thành hệ thống phân tán vận hành liên tục nhiều năm, xử lý khối lượng giao dịch tài chính lớn và lưu trữ nhiều dữ liệu cá nhân",
        "Thu hẹp phạm vi bảo vệ xuống chỉ còn ứng dụng phía người chơi thay vì phải duy trì hạ tầng máy chủ và cập nhật nội dung thường xuyên"
      ],
      "answer": 2,
      "explanation": "Theo mục 1.1.3, GaaS chuyển game từ sản phẩm bán xong là hết thành dịch vụ kết nối trực tuyến liên tục nhiều năm, xử lý khối lượng giao dịch tài chính lớn và lưu trữ nhiều dữ liệu cá nhân, khiến game trở thành mục tiêu hấp dẫn của tội phạm mạng.",
      "term": "Games as a Service (GaaS)"
    },
    {
      "id": "c1-03",
      "chapter": 1,
      "section": "1.2.1 Khái niệm an toàn game",
      "difficulty": "co-ban",
      "question": "Theo định nghĩa tại mục 1.2.1, an toàn game được hiểu đầy đủ nhất là gì?",
      "options": [
        "Tập hợp các biện pháp kỹ thuật, quản lý và vận hành trong toàn bộ vòng đời sản phẩm nhằm bảo vệ hệ thống kỹ thuật, người chơi, dữ liệu và nền kinh tế ảo khỏi hành vi gây hại, gian lận hoặc lạm dụng",
        "Tập hợp các phần mềm chống gian lận và tường lửa mạng được triển khai sau khi phát hành game nhằm ngăn chặn mã độc can thiệp vào bộ nhớ thiết bị của người chơi và máy chủ",
        "Quy trình kiểm thử xâm nhập định kỳ do đội ngũ chuyên gia bảo mật thực hiện nhằm bảo vệ máy chủ trung tâm khỏi tấn công từ chối dịch vụ và ngăn chặn rò rỉ mã nguồn trò chơi",
        "Hệ thống chính sách điều khoản sử dụng và kiểm duyệt hội thoại do bộ phận quản trị cộng đồng ban hành nhằm phát hiện và xử phạt các tài khoản vi phạm quy tắc ứng xử"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.1 định nghĩa an toàn game bao gồm cả biện pháp kỹ thuật, quản lý và vận hành xuyên suốt vòng đời sản phẩm (từ ý tưởng đến khi đóng cửa máy chủ) để bảo vệ hệ thống, người chơi, dữ liệu và nền kinh tế ảo.",
      "term": "An toàn game"
    },
    {
      "id": "c1-04",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "van-dung",
      "question": "Theo khối Lưu ý ở mục 1.2.2, cách phân biệt chính xác nhất giữa mối đe dọa (threat) và lỗ hổng (vulnerability) là gì?",
      "options": [
        "Mối đe dọa luôn xuất phát từ tin tặc bên ngoài tổ chức, còn lỗ hổng luôn xuất phát từ hành vi lạm dụng quyền của nhân viên nội bộ",
        "Mối đe dọa là điểm yếu kỹ thuật tồn tại trong mã nguồn trò chơi, còn lỗ hổng là thiệt hại tài chính phát sinh sau khi sự cố xảy ra",
        "Nhà phát triển có thể loại bỏ hoàn toàn mối đe dọa bằng giải pháp kỹ thuật, nhưng không thể giảm thiểu lỗ hổng hay tác động sự cố",
        "Mối đe dọa là hoàn cảnh hoặc sự kiện có khả năng gây hại gắn với tác nhân đe dọa, còn lỗ hổng là điểm yếu sẵn có để mối đe dọa khai thác"
      ],
      "answer": 3,
      "explanation": "Khối Lưu ý mục 1.2.2 nhấn mạnh không phân biệt mối đe dọa và lỗ hổng theo kiểu ngoài - trong, mà phân biệt theo cái có thể gây hại (mối đe dọa, tác nhân có thể ở ngoài, trong hoặc tự nhiên) và điểm yếu để nó gây hại được (lỗ hổng).",
      "term": "Mối đe dọa và Lỗ hổng"
    },
    {
      "id": "c1-05",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "co-ban",
      "question": "Trong kiến trúc trò chơi trực tuyến, ranh giới tin cậy (trust boundary) quan trọng nhất mà mọi dữ liệu đi qua đều phải được kiểm tra nằm ở đâu?",
      "options": [
        "Giữa bộ nhớ RAM và ổ cứng lưu trữ tệp cấu hình trên thiết bị cá nhân của người chơi",
        "Giữa client (vùng không tin cậy do người chơi kiểm soát) và máy chủ (vùng tin cậy do nhà vận hành kiểm soát)",
        "Giữa các cụm cơ sở dữ liệu sao lưu nội bộ đặt trong cùng trung tâm dữ liệu của nhà phát hành",
        "Giữa giao diện hiển thị bảng xếp hạng công khai và diễn đàn thảo luận của cộng đồng game thủ"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.2.2i, ranh giới tin cậy quan trọng nhất trong game nằm giữa client (vùng không tin cậy do người chơi kiểm soát) và máy chủ (vùng tin cậy do nhà vận hành kiểm soát), đây cũng là nơi cần phân tích kỹ nhất khi mô hình hóa mối đe dọa.",
      "term": "Ranh giới tin cậy"
    },
    {
      "id": "c1-06",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "van-dung",
      "question": "Xét theo bộ ba thuộc tính CIA kinh điển được phân tích ở mục 1.2.3, công cụ wallhack hoặc maphack đọc vị trí đối thủ sau bức tường về bản chất vi phạm trực tiếp thuộc tính nào?",
      "options": [
        "Tính bí mật (Confidentiality), vì thông tin trạng thái trò chơi bị che giấu đã bị tiết lộ trái phép cho người không có quyền biết",
        "Tính toàn vẹn (Integrity), vì công cụ này luôn sửa đổi trực tiếp dữ liệu vị trí nhân vật đối thủ lưu trên cơ sở dữ liệu máy chủ",
        "Tính sẵn sàng (Availability), vì việc hiển thị vị trí đối thủ xuyên vật cản làm gián đoạn kết nối mạng của những người chơi khác",
        "Tính chống chối bỏ (Non-repudiation), vì người dùng công cụ này có thể phủ nhận các thao tác di chuyển đã gửi lên máy chủ"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.3 chỉ rõ tính bí mật trong game không chỉ bảo vệ mật khẩu hay dữ liệu thanh toán mà còn bảo vệ thông tin trạng thái bị che giấu như vị trí đối thủ sau tường hay bài trên tay đối thủ; do đó wallhack và maphack về bản chất là vi phạm tính bí mật.",
      "term": "Tính bí mật (Confidentiality)"
    },
    {
      "id": "c1-07",
      "chapter": 1,
      "section": "1.2.4 Khái niệm gian lận trong game trực tuyến",
      "difficulty": "van-dung",
      "question": "Một người chơi không cài đặt phần mềm can thiệp nào nhưng cố tình rút dây mạng khi sắp thua để trận đấu không bị tính kết quả. Theo định nghĩa gian lận của Jeff Yan và Brian Randell (2005), nhận định nào đúng?",
      "options": [
        "Không phải là gian lận vì người chơi không dùng công cụ kỹ thuật để sửa đổi mã nguồn, bộ nhớ hay gói tin trò chơi",
        "Chỉ được xem là lỗi kết nối mạng khách quan nằm ngoài phạm vi kiểm soát của hệ thống an toàn trò chơi",
        "Vẫn là gian lận vì gian lận được đo bằng luật chơi hoặc quyết định của nhà vận hành, không phụ thuộc vào việc có dùng kỹ thuật hack hay không",
        "Chỉ bị xếp vào hành vi gian lận nếu người chơi thông đồng với nhiều tài khoản khác để lặp lại thao tác này trong giải đấu"
      ],
      "answer": 2,
      "explanation": "Mục 1.2.4 trình bày định nghĩa của Yan và Randell (2005) với điểm nhấn quan trọng: gian lận được đo bằng luật chơi và quyết định của nhà vận hành chứ không phải bằng kỹ thuật, nên cố tình rút dây mạng khi sắp thua vẫn là gian lận.",
      "term": "Gian lận (Cheating)"
    },
    {
      "id": "c1-08",
      "chapter": 1,
      "section": "1.2.5 Sự khác biệt giữa an toàn game và bảo mật CNTT truyền thống",
      "difficulty": "van-dung",
      "question": "So với bảo mật CNTT nội bộ doanh nghiệp truyền thống, tổ hợp đặc thù nào sau đây làm cho bài toán an toàn game trở nên khác biệt rõ rệt?",
      "options": [
        "Thiết bị đầu cuối luôn do bộ phận CNTT quản lý tập trung và nhân viên sử dụng hệ thống bị ràng buộc bởi kỷ luật lao động",
        "Hệ thống game chỉ tập trung bảo vệ dữ liệu tài chính mà không cần quan tâm đến trải nghiệm, luật chơi hay tương tác xã hội",
        "Hệ thống game chấp nhận độ trễ nhiều giây cho mỗi bước kiểm tra an ninh và chỉ cần bảo đảm ba thuộc tính CIA truyền thống",
        "Chính khách hàng trả tiền có thể là kẻ gian lận, thiết bị đầu cuối hoàn toàn do người chơi kiểm soát và yêu cầu xử lý thời gian thực tính bằng mili giây"
      ],
      "answer": 3,
      "explanation": "Bảng so sánh ở mục 1.2.5 chỉ ra đặc thù của an toàn game: người chơi hợp pháp có động cơ phá luật chơi, thiết bị đầu cuối thuộc vùng không tin cậy do người chơi kiểm soát, độ trễ xử lý tính bằng mili giây và cần thêm thuộc tính công bằng cùng bảo vệ vấn đề xã hội.",
      "term": "Đặc thù an toàn game"
    },
    {
      "id": "c1-09",
      "chapter": 1,
      "section": "1.3.1 Bảo mật (Security)",
      "difficulty": "van-dung",
      "question": "Một trò chơi trực tuyến có hệ thống máy chủ rất kiên cố không thể bị tin tặc xâm nhập, nhưng kênh chat tràn ngập hành vi quấy rối và trẻ em bị kẻ xấu tiếp cận dụ dỗ. Nhận định nào đúng theo mô hình ba trụ cột?",
      "options": [
        "Trò chơi đáp ứng đầy đủ cả trụ cột Bảo mật và trụ cột An toàn vì hạ tầng kỹ thuật chưa từng bị rò rỉ dữ liệu",
        "Trò chơi làm tốt trụ cột Bảo mật (Security) nhưng thất bại ở trụ cột An toàn (Safety) dành cho con người",
        "Trò chơi thất bại ở trụ cột Bảo mật (Security) vì không mã hóa được các gói tin hội thoại trên đường truyền",
        "Trò chơi chỉ vi phạm trụ cột Công bằng (Fairness) do quấy rối ngôn từ làm ảnh hưởng đến kết quả trận đấu"
      ],
      "answer": 1,
      "explanation": "Mục 1.3.1b phân biệt rõ: Bảo mật (Security) bảo vệ hệ thống kỹ thuật khỏi tấn công mạng, còn An toàn (Safety) bảo vệ con người khỏi tác hại tinh thần và xã hội; do đó một trò chơi có thể rất bảo mật nhưng vẫn không an toàn.",
      "term": "Security và Safety"
    },
    {
      "id": "c1-10",
      "chapter": 1,
      "section": "1.3.2 An toàn (Safety)",
      "difficulty": "co-ban",
      "question": "Trong trụ cột An toàn (Safety) ở mục 1.3.2, hành vi cố tình phá hoại trải nghiệm người khác bằng chính cơ chế trò chơi như phục kích tại điểm hồi sinh (spawn camping) hoặc phá công trình người khác xây được gọi là gì?",
      "options": [
        "Quấy rối lối chơi (Griefing)",
        "Dụ dỗ trẻ em trực tuyến (Grooming)",
        "Khai thác lỗi logic (Game exploit)",
        "Hạ hạng có chủ ý (Smurfing)"
      ],
      "answer": 0,
      "explanation": "Theo mục 1.3.2, quấy rối lối chơi (griefing) là hành vi cố tình phá hoại trải nghiệm của người chơi khác bằng chính cơ chế của trò chơi như spawn camping, phá công trình người khác xây hoặc cố tình thua để hại đồng đội.",
      "term": "Griefing"
    },
    {
      "id": "c1-11",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "tinh-huong",
      "question": "Hai người chơi đăng nhập đúng tài khoản của mình và thông đồng thắng - thua luân phiên để cùng leo hạng (win-trading) mà không sửa đổi phần mềm hay dữ liệu máy chủ. Tình huống này minh họa cho luận điểm nào của Yan và Randell (2005)?",
      "options": [
        "Mọi hành vi gian lận trong trò chơi trực tuyến đều bắt nguồn từ việc vi phạm tính bí mật và tính toàn vẹn của gói tin",
        "Xác thực đa yếu tố là biện pháp kỹ thuật duy nhất có thể ngăn chặn hoàn toàn các hành vi thông đồng trong thi đấu xếp hạng",
        "Bốn thuộc tính truyền thống (bí mật, toàn vẹn, sẵn sàng, xác thực) không đủ để giải thích toàn bộ hiện tượng gian lận, cần bổ sung tính công bằng",
        "Trò chơi chỉ mất tính công bằng khi người chơi cài đặt công cụ tự động hóa hành vi hoặc khai thác lỗi tràn bộ đệm máy chủ"
      ],
      "answer": 2,
      "explanation": "Mục 1.3.3a dẫn chính ví dụ win-trading và dùng máy tính gợi ý nước đi cờ vua để chứng minh bốn thuộc tính truyền thống (bí mật, toàn vẹn, sẵn sàng, xác thực) đều nguyên vẹn nhưng trận đấu vẫn bất công, nên cần bổ sung tính công bằng.",
      "term": "Tính công bằng (Fairness)"
    },
    {
      "id": "c1-12",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "van-dung",
      "question": "Theo mục 1.3.3d và khối Lưu ý đi kèm, điểm khác biệt cốt lõi giữa khai thác lỗi lối chơi (game exploit theo nghĩa hẹp) và gian lận kỹ thuật (technical cheating) là gì?",
      "options": [
        "Khai thác lỗi lối chơi luôn cần phần mềm can thiệp bộ nhớ RAM, còn gian lận kỹ thuật chỉ dùng thao tác điều khiển thông thường",
        "Khai thác lỗi lối chơi chỉ xảy ra ở game chơi đơn ngoại tuyến, còn gian lận kỹ thuật chỉ xuất hiện trong game bắn súng trực tuyến",
        "Khai thác lỗi lối chơi không bao giờ tác động tới nền kinh tế ảo, còn gian lận kỹ thuật luôn buộc nhà phát hành phải rollback dữ liệu",
        "Khai thác lỗi lối chơi lợi dụng sai sót logic trò chơi chủ yếu bằng thao tác hợp lệ theo trình tự hoặc thời điểm đặc biệt, thường không cần phần mềm sửa mã hay can thiệp bộ nhớ"
      ],
      "answer": 3,
      "explanation": "Mục 1.3.3d giải thích rằng game exploit theo nghĩa hẹp tận dụng lỗi thiết kế hay logic xử lý của trò chơi, thường không cần phần mềm sửa mã hay can thiệp bộ nhớ như gian lận kỹ thuật mà dùng chính thao tác hợp lệ theo trình tự hoặc thời điểm đặc biệt.",
      "term": "Game exploit"
    },
    {
      "id": "c1-13",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "co-ban",
      "question": "Trong mục 1.3.3e, hành vi người chơi có trình độ cao lập tài khoản mới hoặc cố tình hạ hạng để đấu với người chơi trình độ thấp được gọi là gì và gây tác hại trực tiếp nào?",
      "options": [
        "Gold farming, bơm lượng lớn tiền ảo vào thị trường gây lạm phát nghiêm trọng",
        "Smurfing, phá hỏng thuật toán ghép đội (matchmaking) dựa trên kỹ năng vì xếp hạng không phản ánh đúng trình độ thật",
        "Boosting, làm tăng nguy cơ mất tài khoản do phải giao quyền đăng nhập cho người khác",
        "Botting, làm cạn kiệt tài nguyên máy chủ và chiếm dụng các khu vực săn quái"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.3.3e, smurfing là việc người chơi trình độ cao lập tài khoản mới hoặc cố tình hạ hạng để đấu với người trình độ thấp, khiến hệ thống ghép đội theo kỹ năng bị phá hỏng vì xếp hạng không còn phản ánh trình độ thật.",
      "term": "Smurfing"
    },
    {
      "id": "c1-14",
      "chapter": 1,
      "section": "1.4.2 Tài khoản",
      "difficulty": "van-dung",
      "question": "Theo khối Lưu ý tại mục 1.4.2, tấn công nhồi thông tin xác thực (Credential Stuffing) khác với tấn công vét cạn (Brute Force) ở điểm bản chất nào?",
      "options": [
        "Credential Stuffing dùng các cặp tài khoản và mật khẩu có thật đã bị lộ từ dịch vụ khác, còn Brute Force đoán mật khẩu bằng cách thử tổ hợp ký tự hoặc danh sách phổ biến",
        "Credential Stuffing đánh cắp mã định danh phiên đang hoạt động để bỏ qua xác thực, còn Brute Force dùng trang đăng nhập giả mạo để lừa người chơi nhập mật khẩu",
        "Credential Stuffing chỉ khai thác địa chỉ email liên kết tài khoản, còn Brute Force chỉ khai thác mã xác thực dùng một lần OTP gửi qua điện thoại",
        "Credential Stuffing chỉ thành công khi tên đăng nhập trùng tên hiển thị, còn Brute Force chỉ thành công khi mật khẩu lưu dạng văn bản rõ trên máy chủ"
      ],
      "answer": 0,
      "explanation": "Khối Lưu ý mục 1.4.2 phân biệt rõ: credential stuffing (OWASP OAT-008) dùng các cặp tên đăng nhập - mật khẩu có thật đã lộ ở nơi khác (không đoán), còn brute force / credential cracking (OAT-007) đoán mật khẩu.",
      "term": "Credential Stuffing"
    },
    {
      "id": "c1-15",
      "chapter": 1,
      "section": "1.4.2 Tài khoản",
      "difficulty": "tinh-huong",
      "question": "Một người chơi đăng nhập game tại máy tính công cộng bị nhiễm mã độc đánh cắp cookie chứa mã định danh phiên (session token) đang hoạt động, khiến kẻ tấn công truy cập thẳng vào tài khoản mà không cần nhập mật khẩu. Đây là kỹ thuật tấn công nào?",
      "options": [
        "Tấn công từ điển (Dictionary Attack)",
        "Nhồi thông tin xác thực (Credential Stuffing)",
        "Chiếm đoạt phiên làm việc (Session Hijacking)",
        "Giả mạo trang đăng nhập (Phishing)"
      ],
      "answer": 2,
      "explanation": "Theo mục 1.4.2b, chiếm đoạt phiên làm việc (session hijacking) xảy ra khi kẻ tấn công thu thập session ID hoặc token đang hoạt động (qua mạng không mã hóa hoặc mã độc đánh cắp cookie/token) để vào hệ thống mà không cần xác thực mật khẩu.",
      "term": "Session Hijacking"
    },
    {
      "id": "c1-16",
      "chapter": 1,
      "section": "1.4.3 Dữ liệu người chơi",
      "difficulty": "co-ban",
      "question": "Trong bốn nhóm dữ liệu người chơi được phân loại ở mục 1.4.3a, nhóm dữ liệu nào có mức rủi ro an ninh cao nhất và là mục tiêu hàng đầu của tội phạm mạng?",
      "options": [
        "Dữ liệu tiến trình và thành tích bao gồm cấp độ, chỉ số kỹ năng, danh hiệu và vị trí xếp hạng",
        "Dữ liệu giao dịch và tài chính bao gồm phương thức thanh toán, liên kết ví điện tử, số dư và nhật ký biến động tài sản",
        "Nhật ký hoạt động hệ thống ghi lại thời điểm truy cập và các lệnh di chuyển của nhân vật",
        "Các thuộc tính cá nhân hóa trong hồ sơ định danh như hình đại diện và tên hiển thị công khai"
      ],
      "answer": 1,
      "explanation": "Mục 1.4.3a nêu rõ dữ liệu giao dịch và tài chính là nhóm có mức rủi ro an ninh cao nhất và là mục tiêu hàng đầu của tội phạm mạng vì có thể quy đổi trực tiếp thành tiền hoặc bị lợi dụng để rửa tiền.",
      "term": "Dữ liệu giao dịch và tài chính"
    },
    {
      "id": "c1-17",
      "chapter": 1,
      "section": "1.4.4 Hệ thống game",
      "difficulty": "van-dung",
      "question": "Theo phân tích tại mục 1.4.4a, so với kiến trúc máy khách - máy chủ (client-server), kiến trúc ngang hàng (peer-to-peer, P2P) trong game trực tuyến có rủi ro an toàn đặc thù nào?",
      "options": [
        "Tập trung toàn bộ kết nối vào một máy chủ trung tâm nên tạo ra mục tiêu duy nhất cho các cuộc tấn công DDoS quy mô lớn",
        "Không thể áp dụng bất kỳ cơ chế mã hóa nào trên đường truyền nên mật khẩu tài khoản luôn bị gửi dưới dạng văn bản rõ",
        "Bắt buộc phải lưu toàn bộ cơ sở dữ liệu tài chính và nhật ký thanh toán trên thiết bị cá nhân của người chơi làm host",
        "Không có bên trung lập kiểm tra tính hợp lệ hành động nên dễ gian lận (đặc biệt người làm host có lợi thế) và địa chỉ IP người chơi dễ bị lộ cho nhau gây nguy cơ làm nghẽn mạng đối thủ"
      ],
      "answer": 3,
      "explanation": "Mục 1.4.4a chỉ ra hai rủi ro đặc thù của kiến trúc P2P: thiếu trọng tài trung lập nên dễ gian lận (nhất là người làm host), và địa chỉ IP của người chơi có thể bị lộ cho nhau tạo điều kiện tấn công làm nghẽn mạng đối thủ.",
      "term": "Kiến trúc Peer-to-Peer (P2P)"
    },
    {
      "id": "c1-18",
      "chapter": 1,
      "section": "1.4.5 Tài sản số",
      "difficulty": "tinh-huong",
      "question": "Trong một game nhập vai trực tuyến, kẻ gian gửi đồng thời hai lệnh chuyển cùng một vũ khí hiếm sang hai nhân vật khác nhau khiến cả hai đều nhận được vật phẩm đó (duping). Lỗ hổng kỹ thuật trực tiếp và biện pháp kiểm soát phù hợp nhất theo mục 1.2.2h và 1.4.5b là gì?",
      "options": [
        "Lỗ hổng lưu mật khẩu dạng văn bản rõ; khắc phục bằng hàm băm có muối và xác thực hai yếu tố",
        "Lỗi xử lý đồng thời (race condition) do thiếu khóa dữ liệu; khắc phục bằng giao dịch nguyên tử (atomic transaction), ghi nhật ký và cảnh báo tăng số lượng bất thường",
        "Lỗ hổng truyền gói tin không mã hóa trên mạng công cộng; khắc phục bằng kỹ thuật làm rối mã phía client",
        "Lỗ hổng kiểm duyệt nội dung kênh giao dịch; khắc phục bằng bộ lọc từ khóa và giới hạn tính năng trò chuyện"
      ],
      "answer": 1,
      "explanation": "Bảng ví dụ mục 1.2.2h và mục 1.4.5b, 1.5.1b cho thấy nhân bản vật phẩm (duping) khi gửi hai lệnh giao dịch đồng thời xuất phát từ lỗi race condition do thiếu khóa dữ liệu, cần khắc phục bằng giao dịch nguyên tử (atomic transaction), ghi nhật ký và cảnh báo bất thường.",
      "term": "Duping (Race Condition)"
    },
    {
      "id": "c1-19",
      "chapter": 1,
      "section": "1.5.3 Nhóm nguy cơ tài chính và kinh doanh",
      "difficulty": "tinh-huong",
      "question": "Một nhóm đối tượng mua số lượng lớn vật phẩm ảo, nhanh chóng chuyển nhượng hoặc tiêu thụ hết rồi yêu cầu ngân hàng hoàn tiền với lý do giao dịch không được phép. Hành vi này thuộc nguy cơ nào và gây hậu quả gì cho nhà phát hành?",
      "options": [
        "Thao túng quy trình xác nhận giao dịch; chủ yếu gây gián đoạn tạm thời dịch vụ đăng nhập của máy chủ trò chơi",
        "Xâm phạm quyền sở hữu trí tuệ; dẫn đến tình trạng vận hành máy chủ lậu làm chia cắt cộng đồng người chơi",
        "Lạm dụng cơ chế hoàn tiền (chargeback abuse); gây thất thoát doanh thu, phát sinh phí xử lý tranh chấp và nguy cơ bị đình chỉ dịch vụ thanh toán",
        "Giao dịch tiền ảo lấy tiền thật trái phép (RMT); chủ yếu làm tăng tải CPU của máy chủ do lượng tài khoản bot hoạt động liên tục"
      ],
      "answer": 2,
      "explanation": "Mục 1.5.3b mô tả đây là hành vi lạm dụng cơ chế hoàn tiền (chargeback/refund abuse), không chỉ gây thất thoát doanh thu mà còn khiến nhà phát hành chịu phí xử lý tranh chấp và có nguy cơ bị áp điều kiện bất lợi hoặc đình chỉ dịch vụ thanh toán.",
      "term": "Chargeback Abuse"
    },
    {
      "id": "c1-20",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Theo Nghị định 147/2024/NĐ-CP được trình bày tại mục 1.5.4c, hệ thống kỹ thuật của doanh nghiệp cung cấp trò chơi điện tử trên mạng tại Việt Nam phải giới hạn thời gian chơi trong ngày của người chơi dưới 18 tuổi ở mức nào?",
      "options": [
        "Không quá 30 phút đối với từng trò chơi và không quá 120 phút một ngày cho tất cả trò chơi do doanh nghiệp đó cung cấp",
        "Không quá 90 phút đối với từng trò chơi và không quá 180 phút một ngày cho tất cả trò chơi do doanh nghiệp đó cung cấp",
        "Không quá 60 phút một ngày tính gộp chung cho tất cả trò chơi dành cho người dưới 18 tuổi do doanh nghiệp đó cung cấp",
        "Không quá 60 phút đối với từng trò chơi và không quá 180 phút một ngày cho tất cả trò chơi dành cho người dưới 18 tuổi do doanh nghiệp đó cung cấp"
      ],
      "answer": 3,
      "explanation": "Mục 1.5.4c trích dẫn điểm e khoản 1 Điều 39 và điểm e khoản 1 Điều 48 Nghị định 147/2024/NĐ-CP: thời gian chơi trong ngày của người dưới 18 tuổi không quá 60 phút đối với từng trò chơi và không quá 180 phút một ngày cho tất cả trò chơi do doanh nghiệp đó cung cấp.",
      "term": "Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c1-21",
      "chapter": 1,
      "section": "1.5.5 Phân loại tác nhân đe dọa",
      "difficulty": "co-ban",
      "question": "Theo phân loại bốn kiểu người chơi trong thế giới ảo của Richard Bartle (1996) ở mục 1.5.5, nhóm người chơi nào tìm niềm vui ở việc áp đảo người khác và dễ chuyển thành quấy rối, griefing nếu thiết kế game không đặt ra giới hạn?",
      "options": [
        "Killers",
        "Achievers",
        "Explorers",
        "Socialisers"
      ],
      "answer": 0,
      "explanation": "Mục 1.5.5 dẫn phân loại của Richard Bartle (1996) gồm Achievers, Explorers, Socialisers và Killers; trong đó nhóm Killers thích áp đảo, tác động lên người chơi khác nên nếu thiết kế không có giới hạn sẽ dễ dẫn tới quấy rối và griefing.",
      "term": "Phân loại Richard Bartle"
    },
    {
      "id": "c1-22",
      "chapter": 1,
      "section": "1.5.6 Mô hình STRIDE và ứng dụng trong game",
      "difficulty": "tinh-huong",
      "question": "Một người chơi dùng tài khoản thông thường khai thác lỗi API để gọi trực tiếp lệnh quản trị của GM nhằm tạo vật phẩm hiếm. Trong mô hình STRIDE (mục 1.5.6), mối đe dọa này thuộc loại nào và vi phạm thuộc tính an ninh nào?",
      "options": [
        "Spoofing (Giả mạo), vi phạm trực tiếp thuộc tính Tính bí mật",
        "Repudiation (Chối bỏ), vi phạm trực tiếp thuộc tính Tính chống chối bỏ",
        "Information Disclosure (Lộ lọt thông tin), vi phạm trực tiếp thuộc tính Tính sẵn sàng",
        "Elevation of Privilege (Leo thang đặc quyền), vi phạm trực tiếp thuộc tính Phân quyền"
      ],
      "answer": 3,
      "explanation": "Bảng STRIDE ở mục 1.5.6 nêu rõ ví dụ người chơi thường gọi được lệnh GM thuộc loại Elevation of Privilege (Leo thang đặc quyền), vi phạm thuộc tính Phân quyền (Authorization).",
      "term": "STRIDE - Elevation of Privilege"
    },
    {
      "id": "c1-23",
      "chapter": 1,
      "section": "1.6.1 Mục đích, ba lớp và ba mặt phẳng",
      "difficulty": "co-ban",
      "question": "Kiến trúc bảo mật đầu cuối ITU-T X.805 (mục 1.6.1) được tổ chức gồm những thành phần cơ bản nào?",
      "options": [
        "Hai lớp kiến trúc (client, server), ba mặt phẳng (bảo mật, an toàn, công bằng) và sáu loại mối đe dọa STRIDE",
        "Ba lớp bảo mật (hạ tầng, dịch vụ, ứng dụng), ba mặt phẳng (quản lý, điều khiển, người dùng cuối) và tám chiều bảo mật",
        "Bốn nhóm thực hành (PO, PS, PW, RV), ba lớp bảo mật và năm bước trong chu trình ứng cứu sự cố",
        "Ba lớp bảo mật (vật lý, mạng, cơ sở dữ liệu), hai mặt phẳng (nội bộ, công khai) và năm thuộc tính an ninh mở rộng"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.6.1 và Ghi nhớ mục 1.6, kiến trúc ITU-T X.805 gồm ba lớp bảo mật (hạ tầng, dịch vụ, ứng dụng), ba mặt phẳng (quản lý, điều khiển, người dùng cuối) và tám chiều bảo mật.",
      "term": "ITU-T X.805"
    },
    {
      "id": "c1-24",
      "chapter": 1,
      "section": "1.6.2 Tám chiều bảo mật",
      "difficulty": "co-ban",
      "question": "Trong tám chiều bảo mật của kiến trúc ITU-T X.805 (mục 1.6.2), chiều nào bảo vệ các thông tin có thể bị suy ra từ hoạt động mạng của người dùng như danh tính, vị trí hoặc mẫu sử dụng?",
      "options": [
        "Bảo mật liên lạc",
        "Kiểm soát truy cập",
        "Quyền riêng tư",
        "Toàn vẹn dữ liệu"
      ],
      "answer": 2,
      "explanation": "Mục 1.6.2 định nghĩa chiều Quyền riêng tư trong ITU-T X.805 bảo vệ thông tin có thể suy ra từ hoạt động mạng, chẳng hạn danh tính, vị trí hay mẫu sử dụng của một người dùng.",
      "term": "Quyền riêng tư (X.805)"
    },
    {
      "id": "c1-25",
      "chapter": 1,
      "section": "1.6.3 Áp dụng cho một phiên game trực tuyến",
      "difficulty": "van-dung",
      "question": "Khi sử dụng đồng thời mô hình STRIDE và kiến trúc ITU-T X.805 để phân tích một phiên đăng nhập game trực tuyến (mục 1.6.3), hai mô hình này phối hợp với nhau như thế nào?",
      "options": [
        "STRIDE dùng để gọi tên mối đe dọa (như Spoofing), còn X.805 dùng để xác định chiều bảo mật (như xác thực) và vị trí áp dụng kiểm soát theo lớp và mặt phẳng",
        "X.805 dùng để liệt kê 15 dạng gian lận trong trò chơi, còn STRIDE dùng để phân loại rủi ro theo từng mô hình kinh doanh game",
        "STRIDE chỉ áp dụng cho lớp ứng dụng phía client, còn X.805 chỉ áp dụng cho thiết bị phần cứng mạng ở lớp hạ tầng",
        "X.805 chỉ dùng trong giai đoạn kiểm thử xâm nhập trước phát hành, còn STRIDE chỉ dùng trong giai đoạn ứng cứu sự cố sau phát hành"
      ],
      "answer": 0,
      "explanation": "Theo mục 1.6.3, khi dùng hai mô hình cùng nhau, STRIDE gọi tên mối đe dọa (ví dụ giả mạo danh tính là Spoofing), còn X.805 xác định chiều bảo mật tương ứng (chiều xác thực) và vị trí cần áp dụng kiểm soát (mặt phẳng người dùng cuối ở lớp dịch vụ).",
      "term": "Kết hợp STRIDE và X.805"
    },
    {
      "id": "c1-26",
      "chapter": 1,
      "section": "1.7.2 Giai đoạn phát triển mã nguồn",
      "difficulty": "van-dung",
      "question": "Một nhóm phát triển giao cho client tự tính toán sát thương nhân vật rồi áp dụng làm rối mã (obfuscation) để chống gian lận. Đánh giá nào phù hợp nhất với khối Lưu ý tại mục 1.7.2?",
      "options": [
        "Giải pháp bảo đảm an toàn triệt để vì làm rối mã ngăn chặn hoàn toàn khả năng dịch ngược và đọc bộ nhớ của kẻ tấn công",
        "Làm rối mã chỉ làm chậm kẻ tấn công theo kiểu an ninh nhờ che giấu và sẽ thất bại trước sự tin tưởng đặt sai chỗ; cách khắc phục gốc rễ là không tin tưởng client",
        "Giải pháp sẽ khắc phục hoàn toàn gian lận nếu bổ sung thêm một đợt kiểm thử xâm nhập ngắn hạn ngay trước ngày phát hành trò chơi",
        "Làm rối mã phía client là biện pháp trọng tâm của giai đoạn thiết kế kiến trúc giúp thực thi đầy đủ nguyên tắc máy chủ có thẩm quyền"
      ],
      "answer": 1,
      "explanation": "Khối Lưu ý mục 1.7.2 dẫn nhận xét của Yan và Randell: làm rối mã chỉ làm chậm kẻ tấn công; các biện pháp dựa trên an ninh nhờ che giấu (security by obscurity) cuối cùng sẽ thất bại vì bảo vệ sai đối tượng, còn giải pháp gốc rễ là không đặt sự tin tưởng vào client.",
      "term": "An ninh nhờ che giấu (Security by obscurity)"
    },
    {
      "id": "c1-27",
      "chapter": 1,
      "section": "1.7.4 Giai đoạn vận hành và duy trì trực tuyến",
      "difficulty": "tinh-huong",
      "question": "Sau khi phát hiện một lỗi nhân bản vật phẩm và đánh giá phạm vi ảnh hưởng trên thị trường trong game, đội vận hành lập tức tạm khóa chức năng giao dịch và đưa máy chủ vào trạng thái bảo trì. Hành động này thuộc bước nào trong mô hình ứng cứu sự cố 5 bước ở mục 1.7.4?",
      "options": [
        "Phát hiện",
        "Đánh giá",
        "Cô lập (ngăn chặn)",
        "Rút kinh nghiệm"
      ],
      "answer": 2,
      "explanation": "Mục 1.7.4 nêu rõ trong mô hình ứng cứu sự cố 5 bước (phát hiện, đánh giá, cô lập, khắc phục, rút kinh nghiệm), việc tạm khóa chức năng giao dịch và đưa máy chủ vào bảo trì thuộc bước Cô lập (ngăn chặn) nhằm hạn chế thiệt hại lan rộng.",
      "term": "Ứng cứu sự cố"
    },
    {
      "id": "c1-28",
      "chapter": 1,
      "section": "1.7.5 Các nguyên tắc thiết kế an toàn cho hệ thống game",
      "difficulty": "tinh-huong",
      "question": "Để hạn chế hiệu quả của phần mềm wallhack trong game bắn súng, máy chủ chỉ gửi dữ liệu tọa độ của đối thủ cho client khi đối thủ đó thực sự có thể được nhìn thấy theo luật chơi. Cách thiết kế này áp dụng trực tiếp nguyên tắc nào trong bảng mục 1.7.5?",
      "options": [
        "Tối thiểu thông tin",
        "Đặc quyền tối thiểu",
        "Ghi nhật ký và khả năng truy vết",
        "Phòng thủ nhiều lớp"
      ],
      "answer": 0,
      "explanation": "Bảng nguyên tắc thiết kế ở mục 1.7.5 định nghĩa nguyên tắc Tối thiểu thông tin là chỉ gửi cho client những thông tin người chơi được phép biết, với ví dụ điển hình là không gửi vị trí đối thủ phía sau tường để hạn chế wallhack.",
      "term": "Nguyên tắc tối thiểu thông tin"
    },
    {
      "id": "c1-29",
      "chapter": 1,
      "section": "1.8 An toàn game và mô hình kinh doanh",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp tại mục 1.8, nhóm mối đe dọa an toàn chủ yếu đặc trưng cho mô hình kinh doanh miễn phí chơi kèm giao dịch vi mô (free-to-play) là gì?",
      "options": [
        "Sao chép lậu bản cài đặt, bẻ khóa phần mềm và chia sẻ khóa kích hoạt bản quyền ngoại tuyến",
        "Chia sẻ tài khoản trả phí định kỳ theo tháng giữa nhiều người dùng và chiếm đoạt phiên thuê bao",
        "Tấn công hợp đồng thông minh, tấn công cầu nối chuỗi khối và đánh cắp khóa bí mật ví điện tử",
        "Tài khoản phụ (smurf) dễ tạo, gian lận không mất chi phí mua game khi bị khóa tài khoản, kèm gian lận thanh toán, lạm dụng hoàn tiền và RMT trái phép"
      ],
      "answer": 3,
      "explanation": "Bảng mục 1.8 chỉ rõ mô hình free-to-play đối mặt chủ yếu với tài khoản phụ dễ tạo, kẻ gian không mất chi phí khi bị khóa tài khoản, gian lận thanh toán, lạm dụng hoàn tiền và RMT trái phép, đòi hỏi bảo vệ nền kinh tế ảo và xác minh giao dịch phía máy chủ.",
      "term": "Mô hình Free-to-Play"
    },
    {
      "id": "c1-30",
      "chapter": 1,
      "section": "1.9.1 Ba tình huống điển hình",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống tấn công giả mạo chiếm đoạt tài khoản và tài sản được phân tích tại mục 1.9.1b, vì sao tài khoản đã bật mã xác thực OTP vẫn bị chiếm quyền kiểm soát?",
      "options": [
        "Do kẻ tấn công dùng mạng botnet làm tràn băng thông buộc máy chủ tạm thời tắt bước kiểm tra mã OTP",
        "Do kẻ tấn công đọc trực tiếp bộ nhớ RAM của tiến trình trò chơi để lấy khóa bí mật tạo mã OTP trên máy người chơi",
        "Do người chơi mắc bẫy sự kiện giả và tự nhập cả tên đăng nhập, mật khẩu lẫn mã OTP lên trang giả mạo để kẻ tấn công đăng nhập tự động vào hệ thống thật",
        "Do lỗ hổng xử lý đồng thời ở cổng thanh toán cho phép gửi hai yêu cầu đăng nhập cùng lúc để vượt qua xác thực OTP"
      ],
      "answer": 2,
      "explanation": "Mục 1.9.1b phân tích tình huống phishing (bẫy nhận skin miễn phí, nạp thẻ nhân đôi): kẻ tấn công thao túng tâm lý để thu thập tên đăng nhập, mật khẩu và cả mã OTP ngay trên máy chủ giả mạo, sau đó đăng nhập tự động vào game thật để đổi email và mật khẩu.",
      "term": "Tấn công giả mạo (Phishing)"
    },
    {
      "id": "c1-31",
      "chapter": 1,
      "section": "1.1.4 Ai nên quan tâm đến an toàn game và khi nào?",
      "difficulty": "co-ban",
      "question": "Theo mục 1.1.4, nhà thiết kế game (game designer) có vai trò trực tiếp nào đối với an toàn game?",
      "options": [
        "Triển khai tường lửa mạng và vận hành hệ thống chống tấn công từ chối dịch vụ tại trung tâm dữ liệu",
        "Thực hiện kiểm thử xâm nhập mã nguồn máy chủ và ký số các gói bản vá trước khi phát hành",
        "Quyết định luật chơi, cơ chế kinh tế và cơ chế giao dịch, từ đó có thể tạo ra hoặc loại bỏ cơ hội gian lận ngay từ đầu",
        "Xử lý các tranh chấp hoàn tiền với tổ chức thẻ ngân hàng và kiểm duyệt báo cáo quấy rối của cộng đồng"
      ],
      "answer": 2,
      "explanation": "Mục 1.1.4 khẳng định mọi người tham gia xây dựng và vận hành game đều có trách nhiệm với an toàn; trong đó nhà thiết kế game quyết định luật chơi, cơ chế kinh tế và cơ chế giao dịch, có thể tạo ra hoặc loại bỏ cơ hội gian lận ngay từ đầu.",
      "term": "Vai trò nhà thiết kế game"
    },
    {
      "id": "c1-32",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "co-ban",
      "question": "Trong mục 1.2.2i, bề mặt tấn công (attack surface) của một hệ thống game được hiểu là gì và nguyên tắc thiết kế cơ bản tương ứng là gì?",
      "options": [
        "Tập hợp mọi điểm mà tác nhân đe dọa có thể tương tác với hệ thống; cần thu hẹp bằng cách tắt dịch vụ không cần thiết, không mở API không dùng và không gửi thông tin thừa cho client",
        "Tập hợp toàn bộ máy chủ cơ sở dữ liệu lưu thông tin thanh toán của người chơi; cần mở rộng thêm nhiều lớp mã hóa đường truyền công cộng",
        "Tập hợp các công cụ gian lận thương mại nhắm vào trò chơi; cần loại bỏ hoàn toàn bằng cách làm rối mã nguồn phía máy khách",
        "Tập hợp các lỗi lập trình bộ nhớ tồn tại trong ứng dụng client; cần xử lý triệt để bằng một đợt kiểm thử xâm nhập trước phát hành"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.2i định nghĩa bề mặt tấn công là tập hợp tất cả các điểm mà tác nhân đe dọa có thể tương tác để đưa dữ liệu vào, lấy ra hoặc tác động lên hệ thống, với nguyên tắc cơ bản là thu hẹp bề mặt tấn công.",
      "term": "Bề mặt tấn công (Attack Surface)"
    },
    {
      "id": "c1-33",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "co-ban",
      "question": "Theo mục 1.2.2g, các biện pháp kiểm soát (control/countermeasure) nhằm giảm rủi ro thường được chia thành ba nhóm nào?",
      "options": [
        "Kiểm soát phía client, kiểm soát trên đường truyền mạng và kiểm soát tại cơ sở dữ liệu trung tâm",
        "Kiểm soát kỹ thuật chống gian lận, kiểm soát nội dung cộng đồng và kiểm soát tuân thủ pháp lý",
        "Kiểm soát xác thực danh tính, kiểm soát phân quyền truy nhập và kiểm soát lưu vết nhật ký hệ thống",
        "Phòng ngừa (ngăn sự cố xảy ra), phát hiện (nhận biết sự cố) và khắc phục (giảm thiệt hại sau sự cố)"
      ],
      "answer": 3,
      "explanation": "Mục 1.2.2g phân chia biện pháp kiểm soát thành ba nhóm: phòng ngừa (ví dụ xác thực hai yếu tố), phát hiện (ví dụ hệ thống phát hiện bot) và khắc phục (ví dụ sao lưu và khôi phục dữ liệu).",
      "term": "Biện pháp kiểm soát"
    },
    {
      "id": "c1-34",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "van-dung",
      "question": "Theo mục 1.2.3, cách phân biệt đúng giữa tính xác thực (Authenticity) và phân quyền (Authorization) trong hệ thống game là gì?",
      "options": [
        "Xác thực kiểm soát chủ thể được thao tác trên tài nguyên nào, còn phân quyền kiểm tra mật khẩu khi đăng nhập vào máy chủ",
        "Xác thực trả lời câu hỏi 'bạn là ai?', còn phân quyền trả lời câu hỏi 'bạn được làm gì?'; lỗi phân quyền dẫn đến leo thang đặc quyền",
        "Xác thực chỉ áp dụng cho tài khoản người chơi thông thường, còn phân quyền chỉ áp dụng cho kết nối giữa máy chủ và cổng thanh toán",
        "Xác thực bảo đảm dữ liệu không bị sửa đổi trên đường truyền, còn phân quyền bảo đảm người chơi không thể phủ nhận giao dịch đã thực hiện"
      ],
      "answer": 1,
      "explanation": "Mục 1.2.3 nêu rõ: xác thực trả lời câu hỏi 'bạn là ai?' (đúng chủ tài khoản, đúng máy chủ chính thức), còn phân quyền trả lời câu hỏi 'bạn được làm gì?' và lỗi phân quyền dẫn tới leo thang đặc quyền.",
      "term": "Xác thực và Phân quyền"
    },
    {
      "id": "c1-35",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "van-dung",
      "question": "Theo mục 1.2.3 và khối Lưu ý về các thuộc tính an ninh, nhận định nào sau đây là chính xác?",
      "options": [
        "Mọi tiêu chuẩn an toàn thông tin đều tách biệt cố định đúng năm thuộc tính và không bao giờ gộp chung chúng lại",
        "Hành vi sửa đổi bộ nhớ hoặc nhân bản vật phẩm vi phạm tính sẵn sàng, còn FIPS 199 gộp tính bí mật vào tính toàn vẹn",
        "Sửa đổi bộ nhớ hay nhân bản vật phẩm vi phạm tính toàn vẹn; cách gộp thuộc tính khác nhau giữa các tài liệu (như FIPS 199 gộp xác thực và chống chối bỏ vào tính toàn vẹn) nên cần hiểu bản chất từng thuộc tính",
        "Yan và Randell chỉ sử dụng đúng hai thuộc tính là bí mật và công bằng để giải thích mọi hiện tượng gian lận trong game trực tuyến"
      ],
      "answer": 2,
      "explanation": "Khối Lưu ý mục 1.2.3 và Ghi nhớ mục 1.2 chỉ rõ sửa bộ nhớ, nhân bản vật phẩm vi phạm tính toàn vẹn; FIPS 199 định nghĩa tính toàn vẹn bao gồm cả xác thực và chống chối bỏ, nên sinh viên cần hiểu nội dung từng thuộc tính thay vì học thuộc một cách đếm duy nhất.",
      "term": "Tính toàn vẹn (Integrity)"
    },
    {
      "id": "c1-36",
      "chapter": 1,
      "section": "1.3.2 An toàn (Safety)",
      "difficulty": "co-ban",
      "question": "Trong trụ cột An toàn (Safety) ở mục 1.3.2, hành vi dụ dỗ trẻ em trực tuyến (grooming) có đặc điểm nào sau đây?",
      "options": [
        "Kẻ xấu tiếp cận, xây dựng lòng tin với trẻ vị thành niên (thường qua tặng quà trong game, trò chuyện riêng) để trục lợi hoặc gây hại, kể cả xâm hại tình dục",
        "Người chơi phát ngôn chửi bới, miệt thị hoặc xúc phạm lặp đi lặp lại trên kênh chat công cộng gây căng thẳng tâm lý cho đồng đội",
        "Kẻ gian dựng trang sự kiện khuyến mãi giả để thu thập tên đăng nhập, mật khẩu và bán tài khoản trò chơi trên thị trường ngầm",
        "Người chơi trình độ cao cố tình phá công trình hoặc phục kích tại điểm hồi sinh nhằm hủy hoại trải nghiệm của người mới chơi"
      ],
      "answer": 0,
      "explanation": "Mục 1.3.2 mô tả dụ dỗ trẻ em (grooming) là hành vi kẻ xấu tiếp cận, xây dựng lòng tin với trẻ vị thành niên (thường qua tặng quà trong game, trò chuyện riêng) để trục lợi hoặc gây hại, kể cả xâm hại tình dục.",
      "term": "Dụ dỗ trẻ em (Grooming)"
    },
    {
      "id": "c1-37",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "van-dung",
      "question": "Theo mục 1.3.3c, khi số lượng lớn tài khoản bot cày vàng (gold farming) hoạt động 24/7 làm tăng tải máy chủ và gây giật lag cho người chơi thật, cần phân biệt hiện tượng này với tấn công DDoS như thế nào?",
      "options": [
        "Bot chỉ gây ảnh hưởng đến trải nghiệm săn quái chứ không tác động đến nền kinh tế ảo hay giá trị tiền tích lũy của người chơi",
        "Hoạt động của bot thực chất là một dạng tấn công DDoS tầng ứng dụng được thiết kế riêng để đánh sập máy chủ trò chơi",
        "Tấn công DDoS chỉ làm tăng độ trễ nhẹ của trò chơi, còn bot luôn làm mất hoàn toàn kết nối mạng của trung tâm dữ liệu",
        "Việc làm tăng tải và gây giật lag là tác dụng phụ của bot khi thu gom tài nguyên, khác với DDoS là tấn công có mục đích làm suy giảm hoặc gián đoạn dịch vụ"
      ],
      "answer": 3,
      "explanation": "Mục 1.3.3c nhấn mạnh bot bơm lượng lớn tiền ảo gây lạm phát kinh tế ảo và có thể làm tăng tải gây giật lag như một tác dụng phụ, cần phân biệt với DDoS có mục đích chủ ý làm suy giảm hoặc làm gián đoạn dịch vụ.",
      "term": "Bot và Gold Farming"
    },
    {
      "id": "c1-38",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "co-ban",
      "question": "Trong nghiên cứu năm 2005 được tóm tắt tại mục 1.3.3f, Jeff Yan và Brian Randell phân loại 15 dạng gian lận phổ biến theo ba chiều nào?",
      "options": [
        "Mức độ thiệt hại tài chính, công cụ phần mềm sử dụng và thể loại trò chơi trực tuyến",
        "Lỗ hổng bị khai thác (cái gì bị lợi dụng), hậu quả (loại thất bại nào xảy ra) và chủ thể gian lận (ai gian lận)",
        "Ba lớp hạ tầng mạng (hạ tầng, dịch vụ, ứng dụng) và ba mặt phẳng hoạt động (quản lý, điều khiển, người dùng cuối)",
        "Giai đoạn trong vòng đời phát triển phần mềm, mức độ tinh vi kỹ thuật và khả năng phục hồi dữ liệu"
      ],
      "answer": 1,
      "explanation": "Mục 1.3.3f và Ghi nhớ mục 1.3 nêu rõ Yan và Randell (2005) phân loại 15 dạng gian lận theo ba chiều: lỗ hổng bị khai thác, hậu quả và chủ thể gian lận (đơn lẻ, thông đồng, nội bộ hoặc kết hợp).",
      "term": "Phân loại gian lận Yan và Randell"
    },
    {
      "id": "c1-39",
      "chapter": 1,
      "section": "1.3.4 Tổng hợp ba trụ cột",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp ba trụ cột tại mục 1.3.4, bộ phận chủ trì thường gặp tương ứng với ba trụ cột Bảo mật (Security), An toàn (Safety) và Công bằng (Fairness) lần lượt là gì?",
      "options": [
        "Bảo mật: đội an ninh, hạ tầng; An toàn: đội quản lý cộng đồng, chính sách, pháp chế; Công bằng: đội chống gian lận, thiết kế game, vận hành",
        "Bảo mật: đội thiết kế game, vận hành; An toàn: đội an ninh, hạ tầng; Công bằng: đội quản lý cộng đồng, chính sách, pháp chế",
        "Bảo mật: đội pháp chế, thanh toán; An toàn: đội chống gian lận, kiểm thử; Công bằng: đội hạ tầng mạng, cơ sở dữ liệu",
        "Bảo mật: đội quản lý cộng đồng, hỗ trợ; An toàn: đội thiết kế game, lập trình; Công bằng: đội pháp chế, tuân thủ"
      ],
      "answer": 0,
      "explanation": "Bảng 1.3.4 phân công rõ bộ phận chủ trì thường gặp: Bảo mật (đội an ninh, hạ tầng), An toàn (đội quản lý cộng đồng, chính sách, pháp chế), Công bằng (đội chống gian lận, thiết kế game, vận hành).",
      "term": "Ba trụ cột an toàn game"
    },
    {
      "id": "c1-40",
      "chapter": 1,
      "section": "1.4.1 Người chơi",
      "difficulty": "co-ban",
      "question": "Theo tình huống sự cố PlayStation Network (Sony, 2011) được nêu ở mục 1.4.1 và Ghi nhớ mục 1.4, quy mô tác động của vụ việc này là gì?",
      "options": [
        "Ảnh hưởng khoảng 10 triệu tài khoản PSN, dịch vụ gián đoạn 3 ngày và thiệt hại chủ yếu là mất dữ liệu vật phẩm ảo",
        "Chỉ ảnh hưởng hệ thống Sony Online Entertainment với khoảng 24,6 triệu tài khoản và không làm gián đoạn dịch vụ PSN",
        "Ảnh hưởng khoảng 77 triệu tài khoản PSN nhưng không lộ thông tin định danh cá nhân (PII) do dữ liệu được lưu ngoại tuyến",
        "Ảnh hưởng khoảng 77 triệu tài khoản PSN (cùng khoảng 24,6 triệu tài khoản Sony Online Entertainment), dịch vụ gián đoạn 23-24 ngày với chi phí ước tính khoảng 171 triệu USD"
      ],
      "answer": 3,
      "explanation": "Mục 1.4.1 và Ghi nhớ mục 1.4 ghi nhận sự cố PSN 2011 ảnh hưởng khoảng 77 triệu tài khoản PSN và 24,6 triệu tài khoản Sony Online Entertainment (tổng hơn 100 triệu), dịch vụ ngừng khoảng 23-24 ngày, Sony ước tính chi phí khoảng 171 triệu USD.",
      "term": "Sự cố PlayStation Network (2011)"
    },
    {
      "id": "c1-41",
      "chapter": 1,
      "section": "1.4.2 Tài khoản",
      "difficulty": "van-dung",
      "question": "Theo mục 1.4.2a về thiết kế an toàn các thành phần dữ liệu cấu thành tài khoản, giải pháp nào sau đây là phù hợp nhất?",
      "options": [
        "Dùng tên nhân vật hiển thị công khai làm tên đăng nhập để người chơi dễ nhớ và mã hóa mật khẩu bằng thuật toán đảo ngược được",
        "Tách biệt tên đăng nhập khỏi tên hiển thị công khai, lưu mật khẩu dạng băm có muối bằng hàm băm chậm chuyên dụng và bảo vệ chặt email liên kết",
        "Lưu mật khẩu dạng văn bản rõ trong cơ sở dữ liệu tách biệt và cho phép khôi phục tài khoản chỉ bằng cách nhập ngày sinh",
        "Bỏ hoàn toàn địa chỉ email liên kết để tránh nguy cơ bị chiếm tài khoản qua chức năng quên mật khẩu và không lưu lịch sử giao dịch"
      ],
      "answer": 1,
      "explanation": "Mục 1.4.2a và Ghi nhớ mục 1.4 nêu rõ: cần tách tên đăng nhập khỏi tên hiển thị để giảm thu thập thông tin dò mật khẩu, lưu mật khẩu dạng băm có muối bằng hàm băm chậm chuyên dụng, và bảo vệ email vì đây là 'chìa khóa dự phòng' của tài khoản.",
      "term": "Bảo vệ thành phần tài khoản"
    },
    {
      "id": "c1-42",
      "chapter": 1,
      "section": "1.4.3 Dữ liệu người chơi",
      "difficulty": "van-dung",
      "question": "Theo mục 1.4.3b, dữ liệu hành vi người chơi mang lại giá trị trực tiếp nào cho công tác phát hiện gian lận và quản trị vận hành?",
      "options": [
        "Giúp phát hiện bot (hoạt động 24/7, thao tác lặp hoàn hảo), aimbot (độ chính xác phi thực tế), rửa tiền ảo và dùng học máy dự báo tỷ lệ rời bỏ (churn)",
        "Thay thế hoàn toàn nhu cầu xin sự đồng ý của chủ thể dữ liệu và cho phép thu thập không giới hạn thông tin cá nhân của trẻ em",
        "Cho phép loại bỏ hoàn toàn cơ chế xác thực đa yếu tố và tường lửa mạng vì mọi cuộc xâm nhập đều bị chặn từ tầng phân tích hành vi",
        "Chỉ dùng để thiết kế hình đại diện và bảng xếp hạng công khai chứ không có giá trị trong phân tích kinh doanh hay điều tra gian lận"
      ],
      "answer": 0,
      "explanation": "Mục 1.4.3b chỉ rõ dữ liệu hành vi dùng cho khai phá sở thích, tối ưu thương mại, dự báo tỷ lệ rời bỏ (churn) bằng học máy, và phát hiện gian lận (bot 24/7, aimbot chính xác phi thực tế, rửa tiền ảo).",
      "term": "Dữ liệu hành vi người chơi"
    },
    {
      "id": "c1-43",
      "chapter": 1,
      "section": "1.4.4 Hệ thống game",
      "difficulty": "tinh-huong",
      "question": "Một nhà phát hành mở rộng hạ tầng game với máy chủ phân phối bản cập nhật (patch/CDN) và công cụ quản trị nội bộ (GM tool). Theo mục 1.4.4a, rủi ro nghiêm trọng nhất và yêu cầu bảo vệ tương ứng là gì?",
      "options": [
        "Hai thành phần này không nằm trong bề mặt tấn công vì không trực tiếp xử lý luồng di chuyển của nhân vật trong trận đấu",
        "Kênh cập nhật chỉ cần tối ưu tốc độ tải xuống cho người chơi, còn công cụ GM chỉ cần ẩn đường dẫn truy cập để bảo mật",
        "Kênh cập nhật cần được ký số để ngăn kẻ tấn công phát tán bản cập nhật giả chứa mã độc; công cụ quản trị nội bộ cần được bảo vệ nghiêm ngặt vì có quyền tạo vật phẩm và sửa tài khoản",
        "Kênh cập nhật nên chuyển sang kiến trúc ngang hàng P2P không kiểm tra chữ ký, còn công cụ GM nên cấp quyền tạo vật phẩm cho toàn bộ nhân viên hỗ trợ"
      ],
      "answer": 2,
      "explanation": "Mục 1.4.4a nhấn mạnh mọi thành phần mở rộng đều thuộc bề mặt tấn công; đặc biệt kênh cập nhật phải được ký số để chống phát tán bản cập nhật giả chứa mã độc và công cụ GM cần bảo vệ nghiêm ngặt vì có quyền tạo vật phẩm, sửa tài khoản.",
      "term": "Bảo vệ kênh cập nhật và GM tool"
    },
    {
      "id": "c1-44",
      "chapter": 1,
      "section": "1.4.5 Tài sản số",
      "difficulty": "van-dung",
      "question": "Theo phân tích về tài sản dựa trên chuỗi khối (NFT) tại mục 1.4.5a, nhận định nào phản ánh đúng thực tế an ninh của mô hình này?",
      "options": [
        "Việc ghi nhận quyền sở hữu trên chuỗi khối đảm bảo tuyệt đối tài sản ảo không bao giờ bị đánh cắp hoặc bị lừa chuyển nhượng",
        "Tài sản NFT loại bỏ hoàn toàn mọi rủi ro tấn công vào hạ tầng kỹ thuật vì không còn phụ thuộc vào máy chủ trung tâm",
        "Các hệ thống game chuỗi khối chỉ gặp rủi ro duy nhất là hành vi quấy rối ngôn từ chứ không gặp sự cố thất thoát tài sản quy mô lớn",
        "Hệ thống vẫn tiềm ẩn rủi ro an ninh rất lớn (như vụ tấn công cầu nối Ronin của Axie Infinity năm 2022) và việc ghi quyền sở hữu trên chuỗi khối không ngăn được tài sản bị đánh cắp hay lừa chuyển nhượng"
      ],
      "answer": 3,
      "explanation": "Mục 1.4.5a nêu rõ dù NFT giúp ghi nhận quyền sở hữu duy nhất, thực tế các hệ thống này vẫn có rủi ro an ninh rất lớn (ví dụ vụ tấn công cầu nối Ronin của Axie Infinity năm 2022) và không ngăn được việc bị đánh cắp hay lừa chuyển nhượng.",
      "term": "Tài sản NFT và rủi ro chuỗi khối"
    },
    {
      "id": "c1-45",
      "chapter": 1,
      "section": "1.4.6 Cộng đồng người chơi",
      "difficulty": "tinh-huong",
      "question": "Trong một trận đấu trực tuyến, đối thủ mở xem buổi phát sóng trực tiếp (livestream) của một game thủ để biết chính xác vị trí và chiến thuật của người đó nhằm phục kích. Theo mục 1.4.6a, hành vi này gọi là gì và liên quan đến thuộc tính nào?",
      "options": [
        "Phishing, vi phạm trực tiếp tính sẵn sàng của kênh giao tiếp cộng đồng",
        "Stream sniping, về bản chất là một dạng vi phạm tính bí mật đối với thông tin vị trí trong trận đấu",
        "Spamming, gây tắc nghẽn băng thông máy chủ do phát tán nhiều đường dẫn rác",
        "Boosting, làm sai lệch thuật toán ghép trận thông qua việc chia sẻ quyền đăng nhập tài khoản"
      ],
      "answer": 1,
      "explanation": "Mục 1.4.6a chỉ ra trên nền tảng livestream phát sinh vấn đề 'stream sniping' (đối thủ xem livestream để biết vị trí người phát sóng), đây là một dạng vi phạm tính bí mật.",
      "term": "Stream Sniping"
    },
    {
      "id": "c1-46",
      "chapter": 1,
      "section": "1.5.1 Nhóm nguy cơ kỹ thuật",
      "difficulty": "tinh-huong",
      "question": "Một người chơi phát hiện chỉ cần thay đổi tham số mã số người chơi trong yêu cầu gửi đến API của trò chơi là có thể xem toàn bộ kho đồ và thông tin cá nhân của tài khoản khác. Theo mục 1.5.1a, đây là biểu hiện trực tiếp của lỗ hổng nào?",
      "options": [
        "Thiếu cơ chế xác thực và phân quyền tại tầng API khiến máy chủ không kiểm tra người gửi yêu cầu có quyền truy cập dữ liệu đó hay không",
        "Lỗi xử lý đồng thời (race condition) khi hai yêu cầu chuyển vật phẩm cùng thực thi mà không khóa dữ liệu",
        "Lỗi giao quyền tính toán va chạm và sát thương cho ứng dụng client xử lý cục bộ trong bộ nhớ RAM",
        "Lỗi lưu trữ mật khẩu dạng văn bản rõ và sử dụng mã định danh phiên dễ đoán trên đường truyền công cộng"
      ],
      "answer": 0,
      "explanation": "Mục 1.5.1a lấy chính ví dụ chỉ cần đổi mã số người chơi trong yêu cầu API để xem kho đồ, thông tin người khác để minh họa cho lỗ hổng thiếu cơ chế xác thực và phân quyền ở tầng API.",
      "term": "Lỗ hổng phân quyền API"
    },
    {
      "id": "c1-47",
      "chapter": 1,
      "section": "1.5.3 Nhóm nguy cơ tài chính và kinh doanh",
      "difficulty": "tinh-huong",
      "question": "Một máy chủ trò chơi tin tưởng trực tiếp vào thông báo 'đã thanh toán thành công' do ứng dụng client gửi lên mà không kiểm tra chữ ký biên nhận giao dịch, khiến kẻ gian nhận được tiền ảo mà không trả tiền thật. Biện pháp khắc phục đúng theo mục 1.5.3a là gì?",
      "options": [
        "Áp dụng làm rối mã cho giao diện cửa hàng trên client để kẻ gian khó tìm thấy hàm gửi thông báo thanh toán",
        "Chặn toàn bộ giao dịch mua vật phẩm bằng thẻ ngân hàng và chỉ cho phép người chơi giao dịch tiền ảo tự do ngoài hệ thống",
        "Máy chủ trò chơi phải tự xác minh giao dịch trực tiếp với nhà cung cấp dịch vụ thanh toán thay vì tin thông báo từ client",
        "Giảm giới hạn số lượng vật phẩm bán trong mỗi gói để giảm động cơ khai thác lỗi quy trình xác nhận giao dịch"
      ],
      "answer": 2,
      "explanation": "Mục 1.5.3a phân tích dạng thao túng quy trình xác nhận giao dịch (tin thông báo từ client hoặc không kiểm tra chữ ký biên nhận) và chỉ rõ biện pháp là máy chủ trò chơi phải tự xác minh giao dịch trực tiếp với nhà cung cấp thanh toán.",
      "term": "Gian lận xác nhận thanh toán"
    },
    {
      "id": "c1-48",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Theo Điều 83 của Quy định bảo vệ dữ liệu chung Liên minh châu Âu (GDPR) được trình bày tại mục 1.5.4a, hai khung phạt hành chính tối đa (áp dụng mức nào cao hơn) được quy định như thế nào?",
      "options": [
        "Mọi vụ lộ lọt dữ liệu cá nhân đều mặc định bị phạt ở khung duy nhất là 20 triệu euro hoặc 4% tổng doanh thu toàn cầu hằng năm",
        "Khoản 4 phạt tới 5 triệu euro hoặc 1% doanh thu toàn cầu; khoản 5 phạt tới 10 triệu euro hoặc 2% doanh thu toàn cầu",
        "Khoản 4 áp dụng cho vi phạm quyền của chủ thể dữ liệu (tới 10 triệu euro hoặc 2%); khoản 5 áp dụng cho vi phạm nghĩa vụ an ninh xử lý (tới 20 triệu euro hoặc 4%)",
        "Khoản 4 phạt tới 10 triệu euro hoặc 2% doanh thu toàn cầu hằng năm (gồm nghĩa vụ an ninh xử lý Điều 32 và thông báo vi phạm Điều 33, 34); khoản 5 phạt tới 20 triệu euro hoặc 4% doanh thu (gồm nguyên tắc xử lý, điều kiện đồng ý, quyền chủ thể dữ liệu, chuyển dữ liệu ra nước ngoài)"
      ],
      "answer": 3,
      "explanation": "Mục 1.5.4a nêu chi tiết hai khung phạt tại Điều 83 GDPR: khoản 4 tới 10 triệu euro hoặc 2% doanh thu (an ninh xử lý, thông báo vi phạm) và khoản 5 tới 20 triệu euro hoặc 4% doanh thu (nguyên tắc xử lý, đồng ý, quyền chủ thể dữ liệu, chuyển dữ liệu ra nước ngoài), đồng thời lưu ý không phải mọi vụ lộ dữ liệu đều thuộc khung 4%.",
      "term": "GDPR (Điều 83)"
    },
    {
      "id": "c1-49",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Trong thỏa thuận tổng cộng 520 triệu USD với Ủy ban Thương mại Liên bang Hoa Kỳ (FTC) vào tháng 12/2022 (mục 1.5.4a), Epic Games bị xử lý vì hai nhóm hành vi nào?",
      "options": [
        "Để rò rỉ dữ liệu thẻ tín dụng của hơn 100 triệu người chơi và vận hành cơ chế hộp vật phẩm ngẫu nhiên vi phạm luật cờ bạc",
        "Vi phạm COPPA (275 triệu USD tiền phạt dân sự do thu thập dữ liệu trẻ dưới 13 tuổi chưa có đồng ý của cha mẹ, bật mặc định chat) và sử dụng 'mẫu thiết kế lừa dối' dark patterns khiến người chơi mua hàng ngoài ý muốn (245 triệu USD hoàn trả)",
        "Không triển khai giới hạn thời gian chơi 180 phút/ngày cho trẻ dưới 18 tuổi và không xác thực tài khoản bằng số điện thoại di động",
        "Sử dụng mã nguồn không bản quyền của đối thủ cạnh tranh và thu thập thông tin vị trí GPS của người chơi mà không thông báo"
      ],
      "answer": 1,
      "explanation": "Mục 1.5.4a và Ghi nhớ mục 1.5 ghi nhận Epic Games đồng ý trả 520 triệu USD gồm 275 triệu USD phạt dân sự vì vi phạm COPPA (trẻ dưới 13 tuổi, bật mặc định chat) và 245 triệu USD hoàn trả người tiêu dùng do dark patterns.",
      "term": "COPPA và Dark Patterns"
    },
    {
      "id": "c1-50",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Liên quan đến cơ chế may rủi (loot box, gacha) tại mục 1.5.4c, quy định thực tế nào sau đây là chính xác?",
      "options": [
        "Năm 2018, Ủy ban Cờ bạc Bỉ kết luận loot box trả phí trong FIFA 18, Overwatch và CS:GO vi phạm luật cờ bạc; từ tháng 12/2017, App Store của Apple yêu cầu ứng dụng có loot box phải công bố tỷ lệ nhận từng loại vật phẩm trước khi mua",
        "Cả Bỉ và Hà Lan đều cho phép mọi hình thức loot box trả phí miễn là vật phẩm mở ra có thể bán lại lấy tiền thật trên thị trường tự do",
        "Các nền tảng phân phối như App Store của Apple không đặt ra quy định riêng với loot box mà chỉ để doanh nghiệp tự quyết định việc công bố tỷ lệ",
        "Cơ chế loot box chỉ chịu sự điều chỉnh của luật bảo vệ quyền sở hữu trí tuệ chứ không liên quan đến khung pháp lý cờ bạc hay bảo vệ người tiêu dùng"
      ],
      "answer": 0,
      "explanation": "Mục 1.5.4c nêu rõ năm 2018 Ủy ban Cờ bạc Bỉ kết luận loot box trả phí trong FIFA 18, Overwatch, CS:GO vi phạm luật cờ bạc; Hà Lan cảnh báo khi vật phẩm có thể trao đổi bán lấy tiền; và từ 12/2017 Apple App Store (mục 3.1.1) yêu cầu công bố tỷ lệ nhận từng loại vật phẩm trước khi mua.",
      "term": "Loot Box và quản lý thị trường"
    },
    {
      "id": "c1-51",
      "chapter": 1,
      "section": "1.5.5 Phân loại tác nhân đe dọa",
      "difficulty": "van-dung",
      "question": "Theo nhận xét quan trọng thứ nhất tại mục 1.5.5, vì sao việc xử lý các tác nhân đe dọa trong game trực tuyến phức tạp hơn so với hầu hết hệ thống CNTT truyền thống?",
      "options": [
        "Vì mọi cuộc tấn công vào trò chơi điện tử đều xuất phát từ các nhóm tội phạm có tổ chức bên ngoài chứ không có tác nhân nội bộ",
        "Vì hệ thống trò chơi không thể lưu nhật ký hoạt động nên không có cơ sở để điều tra các tài khoản vi phạm",
        "Vì một bộ phận đáng kể 'kẻ tấn công' chính là khách hàng trả tiền của doanh nghiệp, nên biện pháp quá mạnh tay (khóa nhầm, chống cheat xâm phạm quyền riêng tư) có thể làm mất lòng người chơi trung thực",
        "Vì người chơi hợp pháp không bao giờ có động cơ phá luật chơi nên đội ngũ vận hành không cần áp dụng các biện pháp phát hiện gian lận"
      ],
      "answer": 2,
      "explanation": "Mục 1.5.5 nhấn mạnh khác với hệ thống CNTT thông thường, trong game một bộ phận đáng kể kẻ tấn công chính là khách hàng trả tiền, khiến việc xử lý phức tạp vì biện pháp quá mạnh tay như khóa nhầm hay xâm phạm quyền riêng tư có thể làm mất người chơi trung thực.",
      "term": "Đặc thù tác nhân đe dọa trong game"
    },
    {
      "id": "c1-52",
      "chapter": 1,
      "section": "1.5.6 Mô hình STRIDE và ứng dụng trong game",
      "difficulty": "tinh-huong",
      "question": "Một người chơi tự bán vật phẩm quý cho tài khoản khác rồi sau đó gửi đơn khiếu nại lên nhà phát hành khẳng định mình 'bị hack mất đồ' nhằm đòi hoàn trả. Theo bảng STRIDE ở mục 1.5.6, mối đe dọa này thuộc loại nào và vi phạm thuộc tính nào?",
      "options": [
        "Repudiation (Chối bỏ), vi phạm thuộc tính Tính chống chối bỏ",
        "Tampering (Giả sửa dữ liệu), vi phạm thuộc tính Tính toàn vẹn",
        "Information Disclosure (Lộ lọt thông tin), vi phạm thuộc tính Tính bí mật",
        "Denial of Service (Từ chối dịch vụ), vi phạm thuộc tính Tính sẵn sàng"
      ],
      "answer": 0,
      "explanation": "Bảng STRIDE ở mục 1.5.6 nêu chính ví dụ người chơi khiếu nại 'bị hack mất đồ' trong khi tự bán đồ, hoặc đòi hoàn tiền dù đã nhận vật phẩm, thuộc loại Repudiation (Chối bỏ), vi phạm thuộc tính Chống chối bỏ.",
      "term": "STRIDE - Repudiation"
    },
    {
      "id": "c1-53",
      "chapter": 1,
      "section": "1.6.1 Mục đích, ba lớp và ba mặt phẳng",
      "difficulty": "tinh-huong",
      "question": "Áp dụng ba mặt phẳng của kiến trúc ITU-T X.805 (mục 1.6.1) vào một trò chơi trực tuyến, ba hoạt động: (1) quản trị viên thay đổi cấu hình dịch vụ ghép trận, (2) tín hiệu thiết lập phiên liên lạc, và (3) lệnh di chuyển của người chơi trong trận lần lượt thuộc mặt phẳng nào?",
      "options": [
        "(1) Điều khiển, (2) Quản lý, (3) Người dùng cuối",
        "(1) Người dùng cuối, (2) Điều khiển, (3) Quản lý",
        "(1) Quản lý, (2) Người dùng cuối, (3) Điều khiển",
        "(1) Quản lý, (2) Điều khiển, (3) Người dùng cuối"
      ],
      "answer": 3,
      "explanation": "Mục 1.6.1 giải thích rõ: quản trị viên thay đổi cấu hình dịch vụ ghép trận thuộc mặt phẳng quản lý; tín hiệu thiết lập phiên liên lạc thuộc mặt phẳng điều khiển; lệnh di chuyển do người chơi gửi trong trận thuộc mặt phẳng người dùng cuối.",
      "term": "Ba mặt phẳng ITU-T X.805"
    },
    {
      "id": "c1-54",
      "chapter": 1,
      "section": "1.6.2 Tám chiều bảo mật",
      "difficulty": "van-dung",
      "question": "Theo hướng dẫn phân biệt tám chiều bảo mật ITU-T X.805 tại mục 1.6.2, các câu hỏi: 'Tài khoản ấy có được nhận phần thưởng này không?' và 'Bản ghi phần thưởng có bị sửa sau khi lưu không?' lần lượt tương ứng với hai chiều bảo mật nào?",
      "options": [
        "Xác thực và Bảo mật liên lạc",
        "Quyền riêng tư và Tính sẵn sàng",
        "Kiểm soát truy cập và Toàn vẹn dữ liệu",
        "Bí mật dữ liệu và Chống chối bỏ"
      ],
      "answer": 2,
      "explanation": "Mục 1.6.2 dùng chính các câu hỏi minh họa: 'Người chơi đã chứng minh danh tính chưa?' là xác thực; 'Tài khoản ấy có được nhận phần thưởng này không?' là kiểm soát truy cập; 'Bản ghi phần thưởng có bị sửa sau khi lưu không?' là toàn vẹn dữ liệu.",
      "term": "Tám chiều bảo mật ITU-T X.805"
    },
    {
      "id": "c1-55",
      "chapter": 1,
      "section": "1.7 Vòng đời phát triển an toàn trong game",
      "difficulty": "co-ban",
      "question": "Khung phát triển phần mềm an toàn NIST SSDF (NIST SP 800-218 phiên bản 1.1) được giới thiệu ở mục 1.7 tổ chức các thực hành thành bốn nhóm nào?",
      "options": [
        "Thiết kế (Design), Lập trình (Code), Kiểm thử xâm nhập (Pentest) và Truyền thông khủng hoảng (PR)",
        "PO (chuẩn bị tổ chức), PS (bảo vệ phần mềm), PW (tạo ra phần mềm được bảo mật tốt) và RV (ứng phó với lỗ hổng)",
        "Bảo mật (Security), An toàn (Safety), Công bằng (Fairness) và Tuân thủ pháp lý (Compliance)",
        "Phát hiện (Detect), Đánh giá (Assess), Cô lập (Contain) và Khôi phục trạng thái (Rollback)"
      ],
      "answer": 1,
      "explanation": "Mục 1.7 nêu rõ NIST SSDF (SP 800-218 v1.1, tháng 2/2022) gồm bốn nhóm thực hành: PO (chuẩn bị tổ chức), PS (bảo vệ phần mềm), PW (tạo ra phần mềm được bảo mật tốt) và RV (ứng phó với lỗ hổng).",
      "term": "NIST SSDF (SP 800-218)"
    },
    {
      "id": "c1-56",
      "chapter": 1,
      "section": "1.7.3 Giai đoạn kiểm thử an ninh",
      "difficulty": "van-dung",
      "question": "Theo mục 1.7.3 về giai đoạn kiểm thử an ninh, nhận định nào sau đây đúng về kiểm thử xâm nhập (penetration testing) và kiểm thử điều kiện mạng biến động?",
      "options": [
        "Kiểm thử xâm nhập chỉ là lớp kiểm tra bổ trợ, không thay thế an toàn từ thiết kế vì bị giới hạn thời gian và phạm vi; còn kiểm thử mất gói, trễ và ngắt kết nối rất cần thiết vì nhiều lỗi nhân bản vật phẩm và bất tử phát sinh từ đây",
        "Kiểm thử xâm nhập có thể thay thế hoàn toàn mô hình hóa mối đe dọa và lập trình an toàn nếu được thuê ngoài thực hiện sát ngày phát hành",
        "Kiểm thử điều kiện mạng biến động chỉ phục vụ đo tốc độ khung hình đồ họa chứ không liên quan đến lỗi logic hay nhân bản vật phẩm",
        "Dò quét lỗ hổng tự động và kiểm thử xâm nhập chỉ cần áp dụng cho ứng dụng phía client, không cần kiểm thử máy chủ hay cơ chế kinh tế"
      ],
      "answer": 0,
      "explanation": "Mục 1.7.3 khẳng định kiểm thử xâm nhập chỉ là lớp bổ trợ (giới hạn thời gian, phạm vi bao phủ), không thay thế cơ chế an toàn chủ động từ đầu; đồng thời cần kiểm thử phản ứng dưới điều kiện mạng biến động (mất gói, trễ, ngắt kết nối) vì nhiều lỗi duping và bất tử phát sinh từ các tình huống này.",
      "term": "Kiểm thử an ninh game"
    },
    {
      "id": "c1-57",
      "chapter": 1,
      "section": "1.7.4 Giai đoạn vận hành và duy trì trực tuyến",
      "difficulty": "van-dung",
      "question": "Theo phân tích về phần mềm chống gian lận mức nhân hệ điều hành (như Riot Vanguard) tại mục 1.7.4, cuộc tranh luận xoay quanh giải pháp này phản ánh sự đánh đổi cốt lõi nào?",
      "options": [
        "Sự đánh đổi giữa chi phí bản quyền phát hành trò chơi ngoại tuyến và doanh thu từ quảng cáo trong game",
        "Sự đánh đổi giữa việc tách tên đăng nhập khỏi tên hiển thị và tốc độ xác thực mật khẩu trên cơ sở dữ liệu",
        "Sự đánh đổi giữa tính công bằng (cần quyền mức nhân để phát hiện cheat mức nhân) với quyền riêng tư và rủi ro cho hệ điều hành nếu chính trình điều khiển chống gian lận có lỗi",
        "Sự đánh đổi giữa việc dùng kiến trúc ngang hàng P2P không máy chủ và chi phí thuê kênh phân phối nội dung CDN"
      ],
      "answer": 2,
      "explanation": "Mục 1.7.4 nêu rõ chống gian lận mức nhân (như Riot Vanguard) là ví dụ điển hình về sự đánh đổi giữa công bằng (nhà phát triển lập luận cheat hiện đại cũng chạy ở mức nhân) với lo ngại về quyền riêng tư và rủi ro tăng thêm cho hệ điều hành nếu chính trình điều khiển nhân có lỗi.",
      "term": "Chống gian lận mức nhân (Kernel Anti-cheat)"
    },
    {
      "id": "c1-58",
      "chapter": 1,
      "section": "1.7.5 Các nguyên tắc thiết kế an toàn cho hệ thống game",
      "difficulty": "tinh-huong",
      "question": "Khi thiết kế một trò chơi trực tuyến có nhiều người chơi nhỏ tuổi, nhóm phát triển cấu hình sẵn để mọi tài khoản trẻ em mặc định tắt tính năng trò chuyện với người lạ. Cách làm này áp dụng trực tiếp nguyên tắc thiết kế nào trong bảng mục 1.7.5?",
      "options": [
        "Máy chủ có thẩm quyền (server-authoritative)",
        "Ghi nhật ký và khả năng truy vết",
        "Nguyên tắc đơn giản hóa thiết kế",
        "An toàn từ thiết kế và mặc định an toàn"
      ],
      "answer": 3,
      "explanation": "Bảng mục 1.7.5 định nghĩa nguyên tắc 'An toàn từ thiết kế và mặc định an toàn' là tính đến an toàn ngay từ đầu và đặt cấu hình mặc định là cấu hình an toàn, với ví dụ điển hình là tài khoản trẻ em mặc định tắt chat với người lạ.",
      "term": "Mặc định an toàn (Secure by default)"
    },
    {
      "id": "c1-59",
      "chapter": 1,
      "section": "1.8 An toàn game và mô hình kinh doanh",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp tại mục 1.8, mối đe dọa an toàn chủ yếu và vai trò trọng tâm của an toàn đối với mô hình kinh doanh thuê bao (subscription) thu phí định kỳ là gì?",
      "options": [
        "Mối đe dọa: tấn công cầu nối chuỗi khối và hợp đồng thông minh; vai trò an toàn: kiểm toán hợp đồng thông minh và bảo vệ khóa bí mật ví",
        "Mối đe dọa: chia sẻ tài khoản, chiếm tài khoản và gian lận thanh toán; vai trò an toàn: xác thực mạnh, quản lý phiên và phát hiện chia sẻ tài khoản",
        "Mối đe dọa: sao chép lậu đĩa cài đặt và chia sẻ khóa kích hoạt ngoại tuyến; vai trò an toàn: áp dụng DRM để chuyển người dùng lậu thành khách hàng",
        "Mối đe dọa: nội dung độc hại do người dùng tạo và vi phạm bản quyền sáng tạo; vai trò an toàn: kiểm duyệt nội dung UGC và bảo vệ trẻ em"
      ],
      "answer": 1,
      "explanation": "Bảng mục 1.8 chỉ rõ mô hình thuê bao (subscription) có mối đe dọa chủ yếu là chia sẻ tài khoản, chiếm tài khoản, gian lận thanh toán, và vai trò của an toàn là xác thực mạnh, quản lý phiên và phát hiện chia sẻ tài khoản.",
      "term": "Mô hình Thuê bao (Subscription)"
    },
    {
      "id": "c1-60",
      "chapter": 1,
      "section": "1.9.1 Ba tình huống điển hình",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống tấn công từ chối dịch vụ phân tán (DDoS) vào hạ tầng máy chủ trò chơi được mô tả ở mục 1.9.1c, cơ chế kỹ thuật trực tiếp khiến người chơi hợp lệ không thể tham gia trận đấu là gì?",
      "options": [
        "Công cụ gian lận đọc trực tiếp tọa độ không gian ba chiều của đối thủ trong bộ nhớ tiến trình game để căn chỉnh tâm ngắm tự động",
        "Kẻ tấn công dựng trang sự kiện giả để thu thập tên đăng nhập, mật khẩu và mã OTP rồi đổi email chủ sở hữu tài khoản",
        "Mạng botnet gửi đồng loạt lượng rất lớn yêu cầu giả mạo làm tràn băng thông và cạn kiệt năng lực xử lý CPU, bộ nhớ RAM của máy chủ",
        "Người chơi gửi đồng thời hai lệnh giao dịch cùng một vật phẩm hiếm khiến cơ sở dữ liệu máy chủ bị lỗi xung đột và tự động rollback"
      ],
      "answer": 2,
      "explanation": "Mục 1.9.1c mô tả tình huống DDoS: kẻ tấn công điều khiển botnet gửi đồng loạt lượng lớn yêu cầu giả mạo làm tràn băng thông và cạn kiệt CPU, bộ nhớ RAM của máy chủ, khiến hệ thống không thể xử lý yêu cầu hợp lệ của người chơi thật.",
      "term": "Tấn công DDoS vào máy chủ game"
    },
    {
      "id": "c2-01",
      "chapter": 2,
      "section": "2.1.3 Bản chất pháp lý của việc mua game",
      "difficulty": "co-ban",
      "question": "Theo mục 2.1.3, khi người chơi trả tiền để mua một tựa game thương mại, họ thực sự nhận được quyền pháp lý nào?",
      "options": [
        "Quyền đồng sở hữu mã nguồn phần mềm cùng quyền tự do sao chép và phân phối lại cho người dùng khác",
        "Quyền sở hữu vĩnh viễn đối với vật phẩm ảo, tiền ảo và tài khoản ngay cả khi nhà phát hành đóng máy chủ",
        "Giấy phép sử dụng có giới hạn theo thỏa thuận người dùng cuối (EULA) hoặc điều khoản dịch vụ (ToS)",
        "Quyền tác giả đối với bản sao đã mua kèm quyền dịch ngược mã nguồn để tạo bản sửa đổi thương mại"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.1.3, người mua game không sở hữu phần mềm hay tài sản trí tuệ bên trong mà chỉ được cấp giấy phép sử dụng có giới hạn (limited license) theo EULA/ToS. Vật phẩm ảo, tiền ảo cũng là quyền sử dụng theo ToS và có thể chấm dứt khi game ngừng vận hành.",
      "term": "Limited License (EULA/ToS)"
    },
    {
      "id": "c2-02",
      "chapter": 2,
      "section": "2.1.5 Bốn trụ cột pháp lý bảo vệ IP trong game",
      "difficulty": "co-ban",
      "question": "Nhận định nào chính xác khi đối chiếu cách phân nhóm \"bốn trụ cột SHTT trong game\" với cách phân loại của Luật Sở hữu trí tuệ Việt Nam?",
      "options": [
        "Quyền tác giả thuộc nhóm quyền tác giả và quyền liên quan; nhãn hiệu, bí mật kinh doanh và sáng chế thuộc quyền sở hữu công nghiệp",
        "Quyền tác giả và bí mật kinh doanh thuộc nhóm quyền tác giả; nhãn hiệu và sáng chế thuộc nhóm quyền sở hữu công nghiệp",
        "Luật SHTT Việt Nam chia trực tiếp quyền SHTT thành đúng bốn nhóm độc lập tương ứng với bốn trụ cột quản trị trong ngành game",
        "Sáng chế và nhãn hiệu thuộc quyền sở hữu công nghiệp; bí mật kinh doanh được xếp vào nhóm quyền liên quan đến quyền tác giả"
      ],
      "answer": 0,
      "explanation": "Mục 2.1.1 và 2.1.5 lưu ý \"bốn trụ cột\" là cách phân nhóm theo thực tiễn quản trị ngành game. Theo Luật SHTT Việt Nam, quyền tác giả thuộc nhóm quyền tác giả và quyền liên quan, còn nhãn hiệu, bí mật kinh doanh và sáng chế đều thuộc nhóm quyền sở hữu công nghiệp.",
      "term": "Bốn trụ cột pháp lý IP"
    },
    {
      "id": "c2-03",
      "chapter": 2,
      "section": "2.1.4 Khung pháp lý điều chỉnh SHTT trong game",
      "difficulty": "co-ban",
      "question": "Theo Điều 10(1) Hiệp định TRIPS và Điều 22 khoản 1 Luật SHTT Việt Nam, chương trình máy tính được bảo hộ quyền tác giả theo nguyên tắc nào?",
      "options": [
        "Chỉ bảo hộ mã nguồn viết bằng ngôn ngữ bậc cao như tác phẩm khoa học, không áp dụng cho mã máy thực thi",
        "Được tách thành loại hình riêng là tác phẩm trò chơi điện tử với thời hạn bảo hộ độc lập 20 năm",
        "Chỉ bảo hộ phần giao diện đồ họa hiển thị, còn toàn bộ tập lệnh thực thi phải đăng ký sáng chế",
        "Được bảo hộ như tác phẩm văn học, áp dụng cho cả trường hợp thể hiện dưới dạng mã nguồn hay mã máy"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.1.4 (Hiệp định TRIPS Điều 10(1)) và mục 2.2.4a (Điều 22 khoản 1 Luật SHTT), chương trình máy tính được bảo hộ quyền tác giả như tác phẩm văn học, bất kể được thể hiện dưới dạng mã nguồn hay mã máy.",
      "term": "TRIPS Article 10(1)"
    },
    {
      "id": "c2-04",
      "chapter": 2,
      "section": "2.1.6 Mối liên hệ giữa an toàn game và bảo vệ IP",
      "difficulty": "van-dung",
      "question": "Trong mối liên hệ giữa an toàn game (Game Security) và bảo vệ sở hữu trí tuệ (IP Protection), chuỗi nhân quả nào phản ánh đúng tác động của một lỗ hổng bảo mật trong studio?",
      "options": [
        "Lỗ hổng bảo mật chỉ làm gián đoạn trải nghiệm người chơi, không ảnh hưởng tới tư cách pháp lý của tài sản IP",
        "Lỗ hổng như kho Git công khai nhầm hay xâm nhập máy chủ gây rò rỉ dữ liệu, làm mất tính bí mật hoặc vô hiệu hóa DRM",
        "Bảo vệ IP là công việc đăng ký văn bằng của phòng pháp chế, tách biệt hoàn toàn với bảo vệ tính toàn vẹn hệ thống",
        "Khi mã nguồn bị rò rỉ do tấn công lừa đảo (phishing), studio lập tức mất cả quyền tác giả lẫn nhãn hiệu của tựa game"
      ],
      "answer": 1,
      "explanation": "Mục 2.1.6 chỉ ra bảo vệ IP và an toàn game là hai mặt của cùng một vấn đề. Chuỗi nhân quả điển hình đi từ tài sản IP qua lỗ hổng (kho Git công khai nhầm, máy chủ bị xâm nhập, phishing) đến sự cố rò rỉ/đánh cắp IP và thiệt hại IP (mất tính bí mật của bí mật kinh doanh, lộ mã nguồn, vô hiệu hóa DRM).",
      "term": "Game Security & IP Protection"
    },
    {
      "id": "c2-05",
      "chapter": 2,
      "section": "2.2.1 & 2.2.7 Căn cứ phát sinh và đăng ký quyền tác giả",
      "difficulty": "co-ban",
      "question": "Theo Điều 6 khoản 1 và Điều 49 khoản 3 Luật SHTT Việt Nam, phát biểu nào chính xác về căn cứ phát sinh và ý nghĩa của việc đăng ký quyền tác giả đối với tài sản game?",
      "options": [
        "Phát sinh tự động khi sáng tạo và định hình; không bắt buộc đăng ký nhưng đăng ký giúp không phải chứng minh quyền khi tranh chấp",
        "Chỉ phát sinh sau khi studio nộp hồ sơ tại Cục Bản quyền và nhận được Giấy chứng nhận đăng ký quyền tác giả hợp lệ",
        "Phát sinh tự động khi game phát hành công khai; nếu chưa đăng ký thì không được pháp luật công nhận quyền tác giả khi khởi kiện",
        "Chỉ phát sinh sau khi tác phẩm vượt qua kỳ thẩm định nội dung về tính mới và được ghi nhận tên chủ sở hữu trên website"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.2.1b (Điều 6 khoản 1) và mục 2.2.7 (Điều 49 khoản 3), quyền tác giả phát sinh tự động ngay khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định. Đăng ký không bắt buộc, nhưng người đã được cấp Giấy chứng nhận không có nghĩa vụ chứng minh quyền tác giả khi có tranh chấp trừ khi có chứng cứ ngược lại.",
      "term": "Automatic Protection & Registration"
    },
    {
      "id": "c2-06",
      "chapter": 2,
      "section": "2.2.3 Quyền tác giả bảo hộ sự biểu đạt, không bảo hộ ý tưởng",
      "difficulty": "van-dung",
      "question": "Theo nguyên tắc lưỡng phân ý tưởng - biểu đạt (Điều 15 Luật SHTT, Điều 9(2) TRIPS), hành vi nào sau đây của một studio bị xem là xâm phạm quyền tác giả?",
      "options": [
        "Xây dựng tựa game MOBA 5 đấu 5 với ba đường trên, giữa, dưới và mục tiêu phá hủy nhà chính đối phương",
        "Thiết kế game battle royale 100 người nhảy dù xuống hòn đảo kèm thanh máu và bản đồ nhỏ ở góc màn hình",
        "Vẽ nhân vật giống hệt tướng của đối thủ tới từng chi tiết trang phục, hiệu ứng chiêu thức và lấy nguyên văn lời thoại",
        "Phát triển trò chơi thể loại nông trại kết hợp nhập vai hoặc endless runner né chướng ngại vật trên đường chạy"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.2.3, quyền tác giả không bảo hộ ý tưởng, thể loại, luật chơi hay bố cục chức năng chung (như MOBA 5 đấu 5, battle royale, thanh máu). Tuy nhiên, sao chép chi tiết biểu đạt cụ thể như ngoại hình trang phục, hiệu ứng chiêu thức và lời thoại nguyên văn của một tướng là hành vi xâm phạm quyền tác giả.",
      "term": "Idea-Expression Dichotomy"
    },
    {
      "id": "c2-07",
      "chapter": 2,
      "section": "2.2.2 & 2.2.4 Nhiều lớp tác phẩm và quyền liên quan trong âm nhạc",
      "difficulty": "tinh-huong",
      "question": "Một studio muốn thuê ca sĩ và nhạc công tự thu âm lại (cover) một ca khúc nổi tiếng của nhạc sĩ bên thứ ba để lồng vào đoạn cắt cảnh của game thương mại. Theo mục 2.2.2 và 2.2.4c, studio cần chuẩn bị quyền pháp lý nào?",
      "options": [
        "Không cần xin phép bất kỳ chủ thể nào vì bài hát đã có trên YouTube và studio tự thu âm mới hoàn toàn",
        "Chỉ cần mua giấy phép sử dụng bản ghi (master use license) từ hãng đĩa gốc và miễn ký hợp đồng với ca sĩ mới",
        "Chỉ cần thanh toán một lần theo cơ chế royalty-free cho ca sĩ cover mà không cần giấy phép cho tác phẩm gốc",
        "Cần giấy phép đối với tác phẩm âm nhạc từ chủ sở hữu bài hát gốc và ký hợp đồng xử lý quyền liên quan với người biểu diễn mới"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.2.4c, một bài hát có hai lớp quyền tách biệt là quyền tác giả đối với tác phẩm âm nhạc và quyền liên quan đối với bản ghi âm, cuộc biểu diễn. Khi tự thu âm lại (cover), studio không dùng bản ghi gốc nên chỉ cần giấy phép cho tác phẩm âm nhạc gốc nhưng vẫn phải ký hợp đồng với người biểu diễn mới.",
      "term": "Synchronization & Related Rights"
    },
    {
      "id": "c2-08",
      "chapter": 2,
      "section": "2.2.6 Thời hạn bảo hộ quyền tác giả",
      "difficulty": "co-ban",
      "question": "Theo mục 2.2.6, thời hạn bảo hộ quyền tài sản đối với chương trình máy tính và nhóm tác phẩm điện ảnh, mỹ thuật ứng dụng trong game theo Luật SHTT Việt Nam được quy định như thế nào?",
      "options": [
        "Chương trình máy tính bảo hộ 20 năm từ ngày nộp đơn; tác phẩm điện ảnh và mỹ thuật ứng dụng bảo hộ suốt đời tác giả cộng 70 năm",
        "Chương trình máy tính và phần lớn mỹ thuật, âm nhạc bảo hộ suốt đời tác giả cộng 50 năm; điện ảnh, mỹ thuật ứng dụng bảo hộ 75 năm từ khi công bố",
        "Toàn bộ các lớp tác phẩm trong game thương mại tại Việt Nam đều áp dụng chung thời hạn 95 năm từ khi công bố hoặc 120 năm từ khi sáng tạo",
        "Chương trình máy tính bảo hộ vô thời hạn nếu studio liên tục cập nhật; nhạc nền và phim cắt cảnh bảo hộ 50 năm kể từ ngày đăng ký"
      ],
      "answer": 1,
      "explanation": "Mục 2.2.6 nêu rõ theo luật Việt Nam, chương trình máy tính và phần lớn tài sản mỹ thuật, âm nhạc được bảo hộ suốt đời tác giả cộng 50 năm; còn tác phẩm điện ảnh, nhiếp ảnh, mỹ thuật ứng dụng và khuyết danh được bảo hộ 75 năm từ khi công bố (con số 70 năm hay 95/120 năm là theo luật Hoa Kỳ).",
      "term": "Copyright Term"
    },
    {
      "id": "c2-09",
      "chapter": 2,
      "section": "2.2.5 Chủ sở hữu quyền tác giả và tác giả",
      "difficulty": "tinh-huong",
      "question": "Một studio Việt Nam thuê một họa sĩ tự do (freelancer) tại Hoa Kỳ vẽ toàn bộ nhân vật cho game phát hành toàn cầu nhưng chỉ trao đổi qua email và chuyển khoản, không ký văn bản chuyển nhượng quyền (IP assignment). Rủi ro pháp lý nào có thể phát sinh?",
      "options": [
        "Theo luật Hoa Kỳ, tác phẩm của freelancer không mặc nhiên là tác phẩm làm thuê nếu thiếu văn bản thỏa thuận đúng loại hình, nên họa sĩ vẫn có thể giữ quyền sở hữu",
        "Studio đương nhiên sở hữu cả quyền tài sản lẫn toàn bộ quyền nhân thân của họa sĩ vì đã thanh toán đầy đủ thù lao qua chuyển khoản ngân hàng",
        "Không phát sinh rủi ro tranh chấp vì quy tắc mặc định tại Điều 39 khoản 2 Luật SHTT Việt Nam có hiệu lực bắt buộc tại mọi tòa án ở Hoa Kỳ",
        "Toàn bộ bộ thiết kế nhân vật sẽ tự động trở thành tài sản chung của xã hội vì hai bên không đăng ký hợp đồng chuyển nhượng tại Cục Bản quyền"
      ],
      "answer": 0,
      "explanation": "Mục 2.2.5 phân biệt rõ: dù Điều 39 khoản 2 Luật SHTT Việt Nam mặc định bên giao kết hợp đồng là chủ sở hữu quyền tài sản, theo luật Hoa Kỳ tác phẩm của freelancer chỉ là work made for hire khi thuộc loại hình luật định và có văn bản thỏa thuận; nếu không, studio cần văn bản chuyển nhượng quyền (IP assignment).",
      "term": "Work Made for Hire & IP Assignment"
    },
    {
      "id": "c2-10",
      "chapter": 2,
      "section": "2.2.8 Giao điểm giữa quyền tác giả và kỹ thuật an toàn game",
      "difficulty": "van-dung",
      "question": "Kỹ thuật thiết kế phòng sạch (clean-room design) mang lại giá trị phòng vệ và giới hạn pháp lý nào khi studio phát triển phần mềm có tính năng tương đương sản phẩm đối thủ?",
      "options": [
        "Miễn trừ hoàn toàn trách nhiệm pháp lý cho studio đối với cả quyền tác giả, bí mật kinh doanh, sáng chế và nhãn hiệu",
        "Giúp tránh vi phạm sáng chế vì mã nguồn được lập trình mới hoàn toàn, nhưng không giúp phòng vệ trước cáo buộc sao chép quyền tác giả",
        "Giúp phòng vệ trước cáo buộc sao chép quyền tác giả và bí mật kinh doanh nhờ tạo ra độc lập, nhưng không giúp tránh vi phạm sáng chế còn hiệu lực",
        "Cho phép nhóm lập trình thứ hai sao chép trực tiếp mã nguồn lõi của đối thủ miễn là viết lại bằng ngôn ngữ lập trình khác"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.2.8a, trong thiết kế phòng sạch nhóm thứ hai lập trình độc lập từ đặc tả chức năng không chứa mã gốc, giúp phòng vệ trước cáo buộc sao chép quyền tác giả và gắn với ngoại lệ tạo ra độc lập của bí mật kinh doanh. Tuy nhiên, kỹ thuật này không giúp tránh sáng chế nếu giải pháp nằm trong phạm vi yêu cầu bảo hộ của sáng chế đang có hiệu lực.",
      "term": "Clean-Room Design"
    },
    {
      "id": "c2-11",
      "chapter": 2,
      "section": "2.2.9 Chế tài đối với hành vi xâm phạm quyền tác giả tại Việt Nam",
      "difficulty": "tinh-huong",
      "question": "Một cá nhân sao chép trái phép mã nguồn, giao diện và cốt truyện của một game online đang được bảo hộ tại Việt Nam để phát hành bản lậu và thu lợi bất chính 450 triệu đồng. Theo Điều 225 Bộ luật Hình sự (mục 2.2.9), hành vi này thuộc khung xử lý nào?",
      "options": [
        "Chỉ bị xử lý hành chính và bồi thường dân sự theo Điều 205 vì chưa đạt ngưỡng thiệt hại tối thiểu 500 triệu đồng",
        "Thuộc khung cơ bản khoản 1 Điều 225 với hình phạt tiền từ 50 triệu đến 300 triệu đồng hoặc cải tạo không giam giữ đến 3 năm",
        "Bị truy cứu trách nhiệm hình sự theo Điều 226 Bộ luật Hình sự về tội xâm phạm quyền sở hữu công nghiệp với phần mềm",
        "Thuộc khung tăng nặng khoản 2 Điều 225 do thu lợi bất chính từ 300 triệu đồng trở lên, có thể phạt tiền đến 1 tỷ đồng hoặc phạt tù 6 tháng đến 3 năm"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.2.9c (Điều 225 Bộ luật Hình sự), các dấu hiệu định tội là căn cứ thay thế nhau; thu lợi bất chính từ 300 triệu đồng trở lên thuộc khung tăng nặng khoản 2 với mức phạt tiền từ 300 triệu đến 1 tỷ đồng hoặc phạt tù từ 6 tháng đến 3 năm.",
      "term": "Điều 225 Bộ luật Hình sự"
    },
    {
      "id": "c2-12",
      "chapter": 2,
      "section": "2.3.1 Khái niệm và điều kiện bảo hộ bí mật kinh doanh",
      "difficulty": "co-ban",
      "question": "Vì sao việc chỉ đóng dấu \"Tài liệu mật\" lên bản mô tả thuật toán ghép trận (MMR) là chưa đủ để thông tin đó được pháp luật bảo hộ là bí mật kinh doanh theo Điều 84 Luật SHTT?",
      "options": [
        "Vì bí mật kinh doanh tại Việt Nam chỉ có hiệu lực bảo hộ sau khi doanh nghiệp nộp đơn đăng ký và được cấp văn bằng",
        "Vì ngoài tính bí mật và tạo lợi thế kinh doanh, chủ sở hữu phải thực sự áp dụng các biện pháp bảo mật cần thiết về kỹ thuật, quy trình và pháp lý",
        "Vì mọi thuật toán phần mềm đều nằm trong danh mục loại trừ của Điều 85 Luật SHTT về các thông tin không liên quan đến kinh doanh",
        "Vì bí mật kinh doanh chỉ được bảo hộ tối đa 10 năm kể từ ngày tạo lập tài liệu và chấm dứt nếu không nộp phí gia hạn định kỳ"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.3.1b (Điều 84 Luật SHTT), bí mật kinh doanh phải đáp ứng đủ ba điều kiện, trong đó điều kiện thứ ba buộc chủ sở hữu áp dụng các biện pháp bảo mật cần thiết (phân quyền, MFA, nhật ký, NDA). Nếu thiếu biện pháp bảo vệ thực tế, studio có thể mất luôn tư cách được bảo hộ khi thông tin bị lộ.",
      "term": "Trade Secret Conditions (Điều 84)"
    },
    {
      "id": "c2-13",
      "chapter": 2,
      "section": "2.3.2 Sáu nhóm bí mật kinh doanh cốt lõi trong studio game",
      "difficulty": "co-ban",
      "question": "Theo mục 2.3.2, nhóm bí mật kinh doanh nào trong studio game vừa mang giá trị thương mại nội bộ vừa phải tuân thủ đồng thời pháp luật về bảo vệ dữ liệu cá nhân?",
      "options": [
        "Dữ liệu phân khúc người chơi, mô hình dự đoán bỏ game (churn) và phân tích thói quen chi tiêu theo nhóm",
        "Lộ trình nội dung chưa công bố (unannounced roadmap), thiết kế nhân vật mới và ngân sách bản mở rộng",
        "Quy tắc chống gian lận (anti-cheat), chữ ký phát hiện công cụ cheat và hàm kiểm tra tính toàn vẹn",
        "Công thức tính điểm ghép trận ẩn (MMR) dùng để xếp trận cân bằng và hạn chế hành vi thao túng hàng chờ"
      ],
      "answer": 0,
      "explanation": "Mục 2.3.2 lưu ý dữ liệu phân khúc người chơi và dự đoán bỏ game (churn), bao gồm phân tích thói quen chi tiêu của người chơi chi tiêu cao, đồng thời là dữ liệu cá nhân nên studio phải tuân thủ pháp luật bảo vệ dữ liệu cá nhân.",
      "term": "Player Segmentation & Churn Data"
    },
    {
      "id": "c2-14",
      "chapter": 2,
      "section": "2.3.3 Hành vi xâm phạm và giới hạn quyền đối với bí mật kinh doanh",
      "difficulty": "van-dung",
      "question": "Theo Điều 125 khoản 3 Luật SHTT Việt Nam (mục 2.3.3b), trường hợp nào sau đây chủ sở hữu bí mật kinh doanh KHÔNG có quyền ngăn cấm đối thủ khai thác thông tin tương tự?",
      "options": [
        "Đối thủ tuyển nhân viên cũ của studio và đưa vào khai thác mã nguồn thuật toán mà người đó sao chép trái phép trước khi nghỉ",
        "Đối thủ xâm nhập trái phép máy chủ nội bộ nhằm đánh cắp bảng thông số cân bằng kinh tế và mô hình định giá vật phẩm",
        "Đối thủ mua chuộc, xui khiến nhân viên đang bị ràng buộc hợp đồng bảo mật (NDA) tiết lộ lộ trình nội dung chưa công bố",
        "Đối thủ tự phát triển độc lập giải pháp tương tự hoặc phân tích, đánh giá sản phẩm phân phối hợp pháp khi không có thỏa thuận khác"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.3.3b (Điều 125 khoản 3 Luật SHTT, tương ứng 18 U.S.C. §1839(6)(B)), chủ sở hữu bí mật kinh doanh không có quyền cấm việc tạo ra bí mật một cách độc lập hoặc phân tích, đánh giá sản phẩm được phân phối hợp pháp nếu không có thỏa thuận khác.",
      "term": "Independent Discovery & Reverse Engineering"
    },
    {
      "id": "c2-15",
      "chapter": 2,
      "section": "2.3.4 - 2.3.5 Mối đe dọa và khung bảo vệ bí mật kinh doanh",
      "difficulty": "tinh-huong",
      "question": "Một lập trình viên vô tình commit khóa API thanh toán và mật khẩu cơ sở dữ liệu lên kho Git để công khai nhầm trong 20 phút. Theo mục 2.3.4 và 2.3.5c, quy trình xử lý kỹ thuật nào là chính xác và đầy đủ nhất?",
      "options": [
        "Xóa commit mới nhất trên nhánh chính rồi giữ nguyên kho để theo dõi xem có tài khoản nào tải dữ liệu hay không",
        "Chỉ cần chuyển kho về chế độ riêng tư và xóa toàn bộ nhật ký truy cập để hạn chế thông tin phát tán thêm",
        "Chuyển ngay kho về riêng tư, bảo toàn nhật ký truy cập và danh sách fork/clone, đồng thời thu hồi và cấp lại (rotate) toàn bộ khóa bị lộ",
        "Gửi thư cảnh báo pháp lý đến nền tảng lưu trữ mã nguồn trước khi thu hồi khóa API nhằm giữ nguyên hiện trường hệ thống"
      ],
      "answer": 2,
      "explanation": "Mục 2.3.4 và 2.3.5c nhấn mạnh xóa commit không làm dữ liệu biến mất khỏi lịch sử Git, các bản fork/clone hay bộ nhớ đệm công cụ quét. Studio phải cô lập khẩn cấp kho mã, xuất và bảo toàn bằng chứng truy cập, rồi thu hồi và cấp lại (rotate) ngay toàn bộ bí mật từng xuất hiện.",
      "term": "Secret Rotation"
    },
    {
      "id": "c2-16",
      "chapter": 2,
      "section": "2.3.6 Các vụ việc thực tiễn về bí mật kinh doanh",
      "difficulty": "van-dung",
      "question": "Từ vụ việc nhóm tin tặc Rhysida tấn công mã độc tống tiền vào Insomniac Games (12/2023), bài học kỹ thuật nào về bảo vệ bí mật kinh doanh được rút ra ở mục 2.3.6?",
      "options": [
        "Chỉ cần duy trì bản sao lưu (backup) ngoại tuyến định kỳ là studio có thể triệt tiêu hoàn toàn thiệt hại từ ransomware hiện đại",
        "Ransomware hiện đại kết hợp mã hóa với đánh cắp dữ liệu để tống tiền kép, nên sao lưu đơn thuần không ngăn được rủi ro công bố bí mật và dữ liệu cá nhân",
        "Tấn công mã độc tống tiền vào studio game chỉ gây lộ hồ sơ nhân sự cá nhân mà không ảnh hưởng đến lộ trình sản phẩm chưa công bố",
        "Đăng ký quyền tác giả từ sớm cho tài liệu thiết kế giúp ngăn chặn hiệu quả hậu quả khi tin tặc phát tán tệp nội bộ lên Internet"
      ],
      "answer": 1,
      "explanation": "Mục 2.3.6 phân tích vụ Rhysida công bố hơn 1,3 triệu tệp của Insomniac Games để rút ra ba bài học: ransomware hiện đại thực hiện tống tiền kép (mã hóa kết hợp đánh cắp dữ liệu), làm lộ đồng thời bí mật kinh doanh, nội dung chưa công bố và dữ liệu cá nhân, nên sao lưu không đủ để chống rủi ro bị công bố dữ liệu.",
      "term": "Double Extortion Ransomware"
    },
    {
      "id": "c2-17",
      "chapter": 2,
      "section": "2.4.1 Khái niệm, điều kiện bảo hộ và cơ chế xác lập nhãn hiệu",
      "difficulty": "co-ban",
      "question": "Theo Luật SHTT Việt Nam (Điều 6, Điều 72 và Điều 93 tại mục 2.4.1), cơ chế xác lập và thời hạn hiệu lực của nhãn hiệu được quy định như thế nào?",
      "options": [
        "Phát sinh tự động khi công bố tên game theo nguyên tắc sử dụng đầu tiên, hiệu lực cố định 20 năm và không thể gia hạn thêm",
        "Xác lập qua đăng ký theo nguyên tắc nộp đơn đầu tiên (trừ nhãn hiệu nổi tiếng), hiệu lực 10 năm từ ngày nộp đơn và gia hạn không giới hạn",
        "Xác lập qua cấp văn bằng với thời hạn 15 năm kể từ ngày cấp, gia hạn tối đa ba lần và không bị chấm dứt dù ngừng sử dụng",
        "Chỉ bảo hộ dấu hiệu chữ viết nhìn thấy được trong 7 năm đầu, không bảo hộ dấu hiệu âm thanh thể hiện được dưới dạng đồ họa"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.4.1, tại Việt Nam quyền nhãn hiệu chủ yếu xác lập qua đăng ký theo nguyên tắc nộp đơn đầu tiên (first-to-file), riêng nhãn hiệu nổi tiếng xác lập qua sử dụng. Văn bằng có hiệu lực 10 năm từ ngày nộp đơn, gia hạn vô hạn lần mỗi lần 10 năm nhưng có thể bị chấm dứt nếu không sử dụng 5 năm liên tục hoặc thoái hóa thành tên gọi thông thường (Điều 95).",
      "term": "First-to-File Trademark"
    },
    {
      "id": "c2-18",
      "chapter": 2,
      "section": "2.4.3 Năm cấp độ khả năng phân biệt (học thuyết Abercrombie)",
      "difficulty": "co-ban",
      "question": "Theo phổ khả năng phân biệt của học thuyết Abercrombie (mục 2.4.3), thứ tự năm cấp độ nhãn hiệu từ mạnh đến yếu và nguyên tắc đánh giá là gì?",
      "options": [
        "Chung chung, mô tả, gợi ý, tùy ý, tự tạo; một từ luôn giữ nguyên một cấp độ cố định bất kể loại hàng hóa, dịch vụ",
        "Tự tạo, gợi ý, tùy ý, chung chung, mô tả; cấp chung chung vẫn được cấp bảo hộ nếu chứng minh được ý nghĩa thứ cấp",
        "Tự tạo, tùy ý, gợi ý, mô tả, chung chung; cấp độ luôn được đánh giá trong mối quan hệ với hàng hóa, dịch vụ cụ thể",
        "Tùy ý, tự tạo, mô tả, gợi ý, chung chung; dấu hiệu cấp tự tạo được cấp văn bằng ngay mà không qua thẩm định nội dung"
      ],
      "answer": 2,
      "explanation": "Mục 2.4.3 trình bày phổ Abercrombie gồm năm cấp từ mạnh đến yếu: tự tạo, tùy ý, gợi ý, mô tả (cần ý nghĩa thứ cấp) và chung chung (không bảo hộ). Cấp độ phải đánh giá gắn với sản phẩm cụ thể, chẳng hạn \"Apple\" là tùy ý với máy tính nhưng là chung chung với quả táo.",
      "term": "Abercrombie Spectrum"
    },
    {
      "id": "c2-19",
      "chapter": 2,
      "section": "2.4.2 Phân biệt nhãn hiệu và quyền tác giả",
      "difficulty": "van-dung",
      "question": "Một logo của studio game có thể được bảo hộ đồng thời bằng quyền tác giả và nhãn hiệu. Theo mục 2.4.2, điểm khác biệt cơ bản giữa hai cơ chế này đối với cùng logo đó là gì?",
      "options": [
        "Quyền tác giả bảo vệ biểu đạt sáng tạo nguyên gốc với thời hạn nhất định; nhãn hiệu bảo vệ chức năng phân biệt nguồn gốc theo nhóm hàng hóa đăng ký và có thể gia hạn vô thời hạn",
        "Quyền tác giả chỉ có hiệu lực trong nhóm hàng hóa đăng ký tại Cục SHTT; nhãn hiệu tự động phát sinh khi xuất tệp logo và chỉ ngăn hành vi sao chép nguyên văn tệp ảnh",
        "Nhãn hiệu bảo vệ công sức sáng tạo mỹ thuật trong suốt đời tác giả cộng 50 năm; quyền tác giả ngăn hành vi đặt tên game gây nhầm lẫn với thời hạn 10 năm mỗi kỳ gia hạn",
        "Khi logo được cấp Giấy chứng nhận đăng ký nhãn hiệu thì quyền tác giả đối với tác phẩm mỹ thuật của logo đó tự động chấm dứt để tránh bảo hộ trùng lặp hai cơ chế"
      ],
      "answer": 0,
      "explanation": "Theo bảng so sánh ở mục 2.4.2, quyền tác giả phát sinh tự động để bảo vệ tính biểu đạt sáng tạo trên mọi hình thức sử dụng trong một thời hạn xác định, trong khi nhãn hiệu bảo vệ uy tín thương mại và chống nhầm lẫn nguồn gốc trong phạm vi danh mục hàng hóa, dịch vụ đã đăng ký và có thể tồn tại vô thời hạn nếu gia hạn.",
      "term": "Trademark vs. Copyright"
    },
    {
      "id": "c2-20",
      "chapter": 2,
      "section": "2.4.4 Xâm phạm nhãn hiệu và cạnh tranh không lành mạnh",
      "difficulty": "van-dung",
      "question": "Theo mục 2.4.4, pháp luật Việt Nam quy định thế nào về hành vi đăng ký tên miền gần giống nhãn hiệu game để trục lợi (typosquatting) và phạm vi áp dụng của Điều 226 Bộ luật Hình sự?",
      "options": [
        "Typosquatting chưa có căn cứ xử lý trong Luật SHTT; còn Điều 226 BLHS áp dụng chung cho sáng chế, bí mật kinh doanh và nhãn hiệu",
        "Typosquatting tự động bị truy cứu theo Điều 225 BLHS về quyền tác giả; còn Điều 226 BLHS có mức ngưỡng định tội thấp hơn Điều 225",
        "Cả typosquatting và hành vi đánh cắp bí mật kinh doanh đều thuộc phạm vi xử lý hình sự của Điều 226 BLHS khi thu lợi từ 50 triệu đồng",
        "Typosquatting bị xử lý là cạnh tranh không lành mạnh theo Điều 130 khoản 1 điểm d; còn Điều 226 BLHS chỉ áp dụng với nhãn hiệu và chỉ dẫn địa lý"
      ],
      "answer": 3,
      "explanation": "Mục 2.4.4 nêu Điều 130 khoản 1 điểm d Luật SHTT là căn cứ xử lý typosquatting như hành vi cạnh tranh không lành mạnh về tên miền. Về hình sự, Điều 226 BLHS chỉ áp dụng cho nhãn hiệu và chỉ dẫn địa lý (không áp dụng với sáng chế hay bí mật kinh doanh) với ngưỡng định tội cao hơn Điều 225.",
      "term": "Typosquatting & Điều 226 BLHS"
    },
    {
      "id": "c2-21",
      "chapter": 2,
      "section": "2.4.6 - 2.4.7 Quy trình bảo vệ thương hiệu và vụ việc thực tiễn",
      "difficulty": "tinh-huong",
      "question": "Một studio chuẩn bị công bố tựa game trực tuyến đa nền tảng kèm phụ kiện đồ chơi vật lý nhưng chưa tra cứu hay đăng ký tên game. Theo mục 2.4.6 và bài học từ vụ việc Xbox, The Day Before (mục 2.4.7), studio cần ưu tiên thực hiện bước nào trước khi công bố?",
      "options": [
        "Công bố rộng rãi tên game trên mạng xã hội trước khi nộp đơn để xác lập quyền ưu tiên tại Việt Nam theo nguyên tắc sử dụng đầu tiên",
        "Tra cứu khả năng trùng hoặc tương tự gây nhầm lẫn tại các thị trường mục tiêu và nộp đơn sớm cho các nhóm Nice phù hợp như nhóm 9, 41 và 28",
        "Chỉ cần mua tên miền .com và đăng ký quyền tác giả cho tên game vì quyền tác giả bảo hộ độc lập tên tác phẩm tại mọi kho ứng dụng",
        "Chờ game ra mắt thương mại ổn định một năm rồi mới nộp đơn đăng ký duy nhất tại nhóm 28 để tối ưu chi phí đại diện sở hữu công nghiệp"
      ],
      "answer": 1,
      "explanation": "Mục 2.4.6 và các vụ việc Xbox, The Day Before cho thấy thiếu tra cứu (Clear) và đăng ký sớm (Register) có thể dẫn đến tranh chấp tên gọi hoặc bị gỡ trang phân phối trên Steam. Studio cần tra cứu và đăng ký cho các nhóm Nice tương ứng gồm nhóm 9 (phần mềm game tải xuống), nhóm 41 (dịch vụ game trực tuyến) và nhóm 28 (đồ chơi, thiết bị trò chơi).",
      "term": "Trademark Clearance & Nice Classification"
    },
    {
      "id": "c2-22",
      "chapter": 2,
      "section": "2.5.1 Khái niệm và điều kiện bảo hộ sáng chế",
      "difficulty": "co-ban",
      "question": "Theo Luật SHTT Việt Nam (Điều 58 và Điều 93 tại mục 2.5.1), điểm khác biệt chính giữa Bằng độc quyền sáng chế và Bằng độc quyền giải pháp hữu ích là gì?",
      "options": [
        "Bằng sáng chế bảo hộ 20 năm mà không phải công bố bản mô tả; giải pháp hữu ích bảo hộ 15 năm và miễn nộp phí duy trì hằng năm",
        "Bằng sáng chế chỉ cấp cho giải pháp phần mềm trực tuyến; giải pháp hữu ích chỉ cấp cho thiết bị phần cứng tay cầm điều khiển",
        "Giải pháp hữu ích đòi hỏi trình độ sáng tạo cao hơn bằng sáng chế nhưng không yêu cầu tính mới trước ngày nộp đơn đăng ký",
        "Bằng sáng chế yêu cầu đủ tính mới, trình độ sáng tạo, áp dụng công nghiệp (20 năm); giải pháp hữu ích không yêu cầu trình độ sáng tạo (10 năm)"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.5.1b và 2.5.1c, Bằng độc quyền sáng chế đòi hỏi đủ ba điều kiện (tính mới, trình độ sáng tạo, khả năng áp dụng công nghiệp) với thời hạn 20 năm từ ngày nộp đơn, còn Bằng độc quyền giải pháp hữu ích không đòi hỏi trình độ sáng tạo và có thời hạn 10 năm từ ngày nộp đơn.",
      "term": "Patent vs. Utility Solution"
    },
    {
      "id": "c2-23",
      "chapter": 2,
      "section": "2.5.2 Đối tượng không được bảo hộ sáng chế",
      "difficulty": "van-dung",
      "question": "Theo Điều 59 Luật SHTT Việt Nam và thông lệ châu Âu (Điều 52 EPC tại mục 2.5.2), nhận định nào chính xác về khả năng bảo hộ sáng chế đối với phần mềm trong ngành game?",
      "options": [
        "Chương trình máy tính tự thân và luật chơi bị loại trừ, nhưng giải pháp dùng phần mềm giải quyết vấn đề kỹ thuật và tạo hiệu quả kỹ thuật vẫn có thể được xem xét",
        "Mọi giải pháp công nghệ có chứa đoạn mã phần mềm đều bị loại trừ tuyệt đối khỏi phạm vi bảo hộ sáng chế tại cả Việt Nam và châu Âu",
        "Chỉ cần triển khai một ý tưởng trừu tượng hoặc quy tắc trò chơi truyền thống trên máy tính thông thường là đủ điều kiện cấp bằng sáng chế",
        "Mọi phương pháp toán học thuần túy và thiết kế chỉ mang đặc tính thẩm mỹ đều được cấp bằng sáng chế nếu chưa từng bộc lộ công khai"
      ],
      "answer": 0,
      "explanation": "Mục 2.5.2 giải thích Điều 59 Luật SHTT (tương đồng Điều 52 EPC) chỉ loại trừ chương trình máy tính tự thân và quy tắc chơi trò chơi thuần túy. Giải pháp kỹ thuật thực hiện bằng phần mềm tạo ra hiệu quả kỹ thuật cụ thể (như giảm độ trễ mạng, giảm băng thông đồng bộ, tối ưu bộ nhớ) vẫn có thể được xem xét bảo hộ nếu đáp ứng Điều 58.",
      "term": "Computer-Implemented Invention"
    },
    {
      "id": "c2-24",
      "chapter": 2,
      "section": "2.5.3 & 2.5.6 So sánh ba trụ cột và chiến lược sáng chế vs BMKD",
      "difficulty": "tinh-huong",
      "question": "Một studio phát triển hai công nghệ mới: (X) cơ cấu tạo lực cản động trên tay cầm phần cứng và (Y) bộ trọng số AI cân bằng kinh tế chạy hoàn toàn trên máy chủ nội bộ. Theo tiêu chí chiến lược tại mục 2.5.6, phương án bảo vệ tối ưu cho X và Y là gì?",
      "options": [
        "Giữ bí mật kinh doanh cho X để tránh bị tháo rời phân tích, và đăng ký sáng chế cho Y để bắt buộc công khai toàn bộ trọng số AI",
        "Chỉ dựa vào quyền tác giả cho cả X và Y vì quyền tác giả có thể cấm đối thủ tự phát triển độc lập cùng nguyên lý kỹ thuật",
        "Ưu tiên đăng ký sáng chế cho X (vì sản phẩm vật lý dễ bị tháo rời phân tích) và giữ bí mật kinh doanh cho Y (vì chạy phía máy chủ, khó dịch ngược)",
        "Đăng ký nhãn hiệu cho cơ cấu phần cứng X và đăng ký kiểu dáng công nghiệp cho bộ trọng số AI chạy ngầm Y trên máy chủ"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.5.3, 2.5.4b và 2.5.6, câu hỏi trung tâm là đối thủ có thể dịch ngược hoặc phân tích giải pháp từ sản phẩm phát hành hay không. Công nghệ phần cứng X dễ bị tháo rời phân tích nên ưu tiên đăng ký sáng chế (ngăn cả tự phát triển độc lập), còn trọng số AI Y chạy phía máy chủ khó bị dịch ngược nên ưu tiên giữ bí mật kinh doanh để không phải công khai và cập nhật linh hoạt.",
      "term": "Patent vs. Trade Secret Strategy"
    },
    {
      "id": "c2-25",
      "chapter": 2,
      "section": "2.5.7 Tra cứu tự do hoạt động (Freedom to Operate - FTO)",
      "difficulty": "co-ban",
      "question": "Theo mục 2.5.7, mục đích cốt lõi của hoạt động tra cứu tự do hoạt động (Freedom to Operate - FTO) trước khi thương mại hóa sản phẩm game là gì?",
      "options": [
        "Đánh giá xem giải pháp kỹ thuật của studio có đủ tính mới và trình độ sáng tạo để nộp đơn xin cấp bằng độc quyền sáng chế hay không",
        "Đánh giá rủi ro bị kiện xâm phạm các bằng sáng chế đang có hiệu lực và đơn đang chờ cấp của bên khác tại từng thị trường mục tiêu",
        "Kiểm tra giấy phép các thư viện mã nguồn mở và tài nguyên đồ họa mua từ chợ tài sản nhằm bảo đảm không vi phạm mục đích thương mại",
        "Xác nhận một lần duy nhất trên phạm vi toàn cầu rằng không có doanh nghiệp nào đăng ký nhãn hiệu trùng tên với tựa game sắp phát hành"
      ],
      "answer": 1,
      "explanation": "Mục 2.5.7 phân biệt FTO với tra cứu khả năng bảo hộ: FTO tập trung vào rủi ro bị kiện, nhằm bảo đảm giải pháp sắp thương mại hóa không xâm phạm bằng sáng chế đang có hiệu lực hay đơn đang chờ cấp của bên khác tại từng thị trường mục tiêu (do sáng chế có tính lãnh thổ).",
      "term": "Freedom to Operate (FTO)"
    },
    {
      "id": "c2-26",
      "chapter": 2,
      "section": "2.6.2 Khung quản trị SHTT tám giai đoạn",
      "difficulty": "co-ban",
      "question": "Trong khung quản trị SHTT tám giai đoạn tại mục 2.6.2, bước nền tảng đầu tiên và nguyên tắc bắt buộc khi thực thi ứng phó pháp lý (giai đoạn 7) là gì?",
      "options": [
        "Bước đầu là nộp đơn sáng chế cho mã nguồn lõi; khi ứng phó vi phạm được phép tấn công vô hiệu hóa máy chủ lậu để tự vệ hợp pháp",
        "Bước đầu là giám sát kho ứng dụng tìm bản lậu; khi ứng phó vi phạm cần xóa ngay nhật ký nội bộ để tránh lộ hạ tầng kỹ thuật",
        "Bước đầu là kiểm toán SBOM định kỳ; khi ứng phó vi phạm ưu tiên thương lượng miệng trước khi lưu giữ bất kỳ chứng cứ số nào",
        "Bước đầu là kiểm kê, nhận diện tài sản trí tuệ (IP inventory); khi ứng phó vi phạm tuyệt đối không hack ngược hay tấn công đáp trả"
      ],
      "answer": 3,
      "explanation": "Mục 2.6.2 xác định giai đoạn 1 là kiểm kê và nhận diện (lập IP inventory) vì không thể bảo vệ thứ mình không biết là có. Ở giai đoạn 7, studio phải dùng kênh pháp lý chính thống và tuyệt đối không hack ngược hay tấn công đáp trả vì hành vi đó vi phạm pháp luật và làm mất giá trị chứng cứ.",
      "term": "IP Inventory"
    },
    {
      "id": "c2-27",
      "chapter": 2,
      "section": "2.6.3 Chuỗi cung ứng phần mềm và giấy phép nguồn mở",
      "difficulty": "tinh-huong",
      "question": "Một lập trình viên máy chủ tích hợp thư viện mã nguồn mở mang giấy phép AGPL vào lõi máy chủ game trực tuyến mã đóng và cho rằng \"không phân phối tệp máy chủ cho người chơi tải về thì không bị ràng buộc\". Nhận định này sai ở điểm nào theo mục 2.6.3b?",
      "options": [
        "AGPL là giấy phép copyleft mạng có rủi ro rất cao với mã máy chủ game, vì nghĩa vụ cung cấp mã nguồn phát sinh cả khi người dùng tương tác qua mạng",
        "AGPL thuộc nhóm giấy phép cho phép (permissive) nên studio chỉ cần giữ thông báo bản quyền mà không phải công khai mã nguồn máy chủ",
        "Việc biên dịch thư viện AGPL sẽ tự động chuyển toàn bộ nhãn hiệu, tên game và cốt truyện của studio thành tài sản chung của xã hội",
        "Ràng buộc của AGPL chỉ phát sinh khi phân phối tệp nhị phân chạy trên máy người chơi (client), không áp dụng cho dịch vụ chạy trên máy chủ"
      ],
      "answer": 0,
      "explanation": "Theo bảng phân loại giấy phép nguồn mở tại mục 2.6.3b, AGPL là giấy phép copyleft mạng có nghĩa vụ tương tự GPL nhưng phát sinh cả khi người dùng tương tác với phần mềm qua mạng, do đó mang rủi ro rất cao với mã máy chủ game thương mại mã đóng và cần quản lý bằng SBOM.",
      "term": "AGPL & SBOM"
    },
    {
      "id": "c2-28",
      "chapter": 2,
      "section": "2.6.5 Quy trình ứng phó sự cố SHTT (sáu bước)",
      "difficulty": "van-dung",
      "question": "Khi phát hiện một website bên ngoài đang phát tán tệp APK giả mạo game của studio, vì sao studio cần thực hiện bước bảo toàn chứng cứ số (bước 2) trước khi gửi yêu cầu gỡ bỏ theo mục 2.3.5c và 2.6.5?",
      "options": [
        "Vì nền tảng phân phối và thừa phát lại chỉ tiếp nhận hồ sơ khi website giả mạo đã bị gỡ bỏ hoàn toàn khỏi Internet",
        "Vì pháp luật yêu cầu studio phải tự tính toán chính xác con số thiệt hại vật chất mới được gửi thông báo gỡ bỏ theo Điều 198b",
        "Vì đối tượng vi phạm có thể xóa dấu vết khi bị phát hiện; cần lưu tệp kèm mã băm (hash), bảo đảm chain of custody và cân nhắc lập vi bằng",
        "Vì gửi yêu cầu gỡ bỏ trước sẽ miễn trừ toàn bộ nghĩa vụ phối hợp của doanh nghiệp cung cấp dịch vụ trung gian theo Luật SHTT"
      ],
      "answer": 2,
      "explanation": "Mục 2.3.5c và 2.6.5 lưu ý với vi phạm bên ngoài (website, ứng dụng lậu), cần bảo toàn chứng cứ số trước khi yêu cầu gỡ bỏ vì đối tượng có thể xóa dấu vết khi bị phát hiện. Chứng cứ gồm ảnh chụp có thời gian, tệp nhị phân kèm mã băm (hash), nhật ký bảo đảm chuỗi lưu giữ (chain of custody) và có thể lập vi bằng qua thừa phát lại tại Việt Nam.",
      "term": "Chain of Custody"
    },
    {
      "id": "c2-29",
      "chapter": 2,
      "section": "2.6.8 Bảng tổng kết so sánh bốn cơ chế bảo vệ",
      "difficulty": "van-dung",
      "question": "Đối chiếu bảng tổng kết bốn cơ chế bảo vệ SHTT thường dùng trong game tại mục 2.6.8, cặp cơ chế nào có thời hạn bảo hộ KHÔNG cố định (có thể tồn tại vô thời hạn nếu đáp ứng điều kiện duy trì)?",
      "options": [
        "Sáng chế và quyền tài sản thuộc quyền tác giả, đều có thể kéo dài không giới hạn nếu chủ sở hữu tiếp tục khai thác",
        "Nhãn hiệu (nếu tiếp tục sử dụng và gia hạn định kỳ) và bí mật kinh doanh (chừng nào còn duy trì được tính bí mật)",
        "Quyền tài sản thuộc quyền tác giả và nhãn hiệu, đều không bị giới hạn thời gian bảo hộ theo quy định của TRIPS",
        "Sáng chế và bí mật kinh doanh, đều tồn tại vô thời hạn miễn là doanh nghiệp nộp đủ lệ phí duy trì hằng năm"
      ],
      "answer": 1,
      "explanation": "Theo bảng tổng kết mục 2.6.8, sáng chế (20 năm, giải pháp hữu ích 10 năm) và quyền tài sản thuộc quyền tác giả (đời tác giả + 50 năm hoặc 75 năm tại VN) đều có thời hạn cố định. Chỉ nhãn hiệu (gia hạn không giới hạn mỗi 10 năm) và bí mật kinh doanh (chừng nào còn giữ được bí mật) có thể duy trì không giới hạn thời gian.",
      "term": "IP Protection Duration Comparison"
    },
    {
      "id": "c2-30",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "tinh-huong",
      "question": "Một studio tại Việt Nam phát hành bản làm lại (remaster) của một tựa game thể thao thương mại, tự ý tái hiện gần như nguyên mẫu hình ảnh cầu thủ nổi tiếng ngoài đời và xóa tên đội ngũ tác giả bản gốc khỏi danh sách credits. Theo mục 2.6.9, hai hành vi này lần lượt xâm phạm nhóm quyền nào?",
      "options": [
        "Xâm phạm quyền hình ảnh cá nhân (Điều 32 BLDS 2015, không đạt phép thử sử dụng mang tính biến đổi) và xâm phạm quyền nhân thân được nêu tên vốn bảo hộ vô thời hạn tại Việt Nam",
        "Xâm phạm quyền nhãn hiệu nổi tiếng đối với tên cầu thủ và xâm phạm quyền tài sản cho thuê bản sao chương trình máy tính của nhà phát hành bản gốc",
        "Chỉ xâm phạm bí mật kinh doanh của giải đấu thể thao và hoàn toàn hợp pháp về danh sách credits nếu studio đã thanh toán đủ lương cho nhân viên bản gốc",
        "Được miễn trừ theo Tu chính án thứ Nhất đối với hình ảnh cầu thủ thể thao và hợp lệ về credits nếu hợp đồng tại Việt Nam có điều khoản từ bỏ quyền nhân thân"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.6.9, việc tái hiện nguyên mẫu cầu thủ trong game thương mại mà không xin phép xâm phạm quyền hình ảnh cá nhân (Điều 32 BLDS 2015; tương tự án lệ Hart và Keller về phép thử transformative use). Đồng thời, khác với thông luật có cơ chế waiver of moral rights, quyền đứng tên tác giả tại Việt Nam là quyền nhân thân bảo hộ vô thời hạn và không thể chuyển nhượng (Điều 19, 27, 45 Luật SHTT).",
      "term": "Right of Publicity & Moral Rights"
    },
    {
      "id": "c2-31",
      "chapter": 2,
      "section": "2.1.2 Sở hữu trí tuệ trong bối cảnh ngành game",
      "difficulty": "co-ban",
      "question": "Trong khoa học pháp lý (mục 2.1.2), trò chơi điện tử thường được mô tả là gì và có thể gộp theo bản chất thành hai khối tài sản trí tuệ lớn nào?",
      "options": [
        "Tác phẩm phần mềm thuần túy; gồm khối mã máy thực thi và khối hạ tầng phần cứng máy chủ",
        "Tác phẩm đa phương tiện phức hợp; gồm khối kỹ thuật - phần mềm và khối biểu đạt nghe nhìn - nghệ thuật",
        "Tác phẩm điện ảnh tương tác; gồm khối kịch bản văn học và khối bản ghi âm thanh thương mại",
        "Tác phẩm công nghiệp tổng hợp; gồm khối nhãn hiệu thương mại và khối sáng chế quy trình vận hành"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.1.2, pháp lý mô tả trò chơi điện tử là tác phẩm đa phương tiện phức hợp (complex multimedia work) gồm năm nhóm tài sản, gộp theo bản chất thành hai khối lớn: khối kỹ thuật - phần mềm và khối biểu đạt nghe nhìn - nghệ thuật.",
      "term": "Complex Multimedia Work"
    },
    {
      "id": "c2-32",
      "chapter": 2,
      "section": "2.1.4 Khung pháp lý điều chỉnh SHTT trong game",
      "difficulty": "co-ban",
      "question": "Theo mục 2.1.4, Công ước Berne về bảo hộ tác phẩm văn học và nghệ thuật có hiệu lực đối với Việt Nam từ thời điểm nào và xác lập hai nguyên tắc quan trọng nào?",
      "options": [
        "Hiệu lực từ 26/10/2004; bảo hộ tự động không đòi hỏi thủ tục và thời hạn tối thiểu suốt đời tác giả cộng 50 năm",
        "Hiệu lực từ 01/7/2006; chỉ bảo hộ sau khi nộp đơn quốc tế và thời hạn tối thiểu 20 năm kể từ ngày công bố",
        "Hiệu lực từ 26/7/2004; bảo hộ theo nguyên tắc nộp đơn đầu tiên và thời hạn cố định 70 năm với mọi tác phẩm",
        "Hiệu lực từ 01/1/2007; bắt buộc ghi ký hiệu bản quyền trên sản phẩm và thời hạn tối thiểu 75 năm từ ngày sáng tạo"
      ],
      "answer": 0,
      "explanation": "Mục 2.1.4 nêu Việt Nam gia nhập Công ước Berne ngày 26/7/2004 và Công ước có hiệu lực đối với Việt Nam từ 26/10/2004, với nguyên tắc bảo hộ tự động không đòi hỏi thủ tục và thời hạn tối thiểu là suốt đời tác giả cộng 50 năm.",
      "term": "Công ước Berne"
    },
    {
      "id": "c2-33",
      "chapter": 2,
      "section": "2.1.7 Tình huống mở đầu",
      "difficulty": "tinh-huong",
      "question": "Một nhóm sinh viên tải miễn phí bộ phông chữ, hiệu ứng âm thanh và mô hình 3D từ các trang chia sẻ trên mạng rồi đưa vào game thương mại phát hành trên Steam mà không kiểm tra giấy phép. Theo mục 2.1.7, rủi ro nào có thể xảy ra và biện pháp phòng ngừa đúng là gì?",
      "options": [
        "Không gặp rủi ro vì tài nguyên đăng công khai trên mạng mặc nhiên miễn phí cho cả mục đích thương mại",
        "Chỉ cần đổi tên tệp và chỉnh nhẹ màu sắc mô hình là loại bỏ hoàn toàn nghĩa vụ theo giấy phép gốc",
        "Chỉ bị cảnh báo nếu doanh thu game vượt 1 tỷ đồng; phòng ngừa bằng cách mua lại tên miền của trang chia sẻ",
        "Có thể vi phạm giấy phép phi thương mại hoặc CC BY dẫn đến bị yêu cầu gỡ game, kiện đòi bồi thường; cần lưu hồ sơ giấy phép từng tài nguyên"
      ],
      "answer": 3,
      "explanation": "Mục 2.1.7 nhấn mạnh nguyên tắc có trên mạng không đồng nghĩa được dùng miễn phí (nhiều tài nguyên chỉ cho mục đích phi thương mại hoặc yêu cầu ghi nguồn như CC BY), dễ dẫn đến thư cease and desist, gỡ game hoặc kiện đòi bồi thường; cần lưu hồ sơ giấy phép trong danh mục tài sản dự án.",
      "term": "Available Online != Free to Use"
    },
    {
      "id": "c2-34",
      "chapter": 2,
      "section": "2.2.1 Nội dung quyền tác giả",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp Điều 19 và Điều 45 khoản 2 Luật SHTT Việt Nam tại mục 2.2.1c, quy định về việc chuyển nhượng nhóm quyền nhân thân của tác giả là gì?",
      "options": [
        "Toàn bộ bốn quyền nhân thân đều được tự do chuyển nhượng cùng với hợp đồng chuyển nhượng quyền tài sản",
        "Tất cả quyền nhân thân đều tuyệt đối không thể chuyển nhượng và không có bất kỳ ngoại lệ chuyển quyền nào",
        "Không được chuyển nhượng, trừ quyền công bố tác phẩm; riêng quyền đặt tên có thể chuyển quyền sử dụng cho bên nhận chuyển giao quyền tài sản",
        "Chỉ quyền đứng tên và quyền bảo vệ sự toàn vẹn được chuyển nhượng khi tác phẩm là chương trình máy tính"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.2.1c (Điều 19, Điều 45 khoản 2), quyền nhân thân không được chuyển nhượng, trừ quyền công bố tác phẩm; ngoài ra quyền đặt tên cho tác phẩm có thể chuyển quyền sử dụng cho tổ chức, cá nhân nhận chuyển giao quyền tài sản.",
      "term": "Quyền nhân thân (Điều 19)"
    },
    {
      "id": "c2-35",
      "chapter": 2,
      "section": "2.2.4d Tác phẩm phái sinh",
      "difficulty": "van-dung",
      "question": "Từ ví dụ Electronic Arts (EA) phát triển loạt game The Lord of the Rings tại mục 2.2.4d, nguyên tắc pháp lý nào được rút ra đối với quyền làm tác phẩm phái sinh?",
      "options": [
        "Phạm vi quyền phụ thuộc chặt chẽ vào hợp đồng gốc: quyền làm game từ phim và quyền từ sách là hai giấy phép tách biệt, không tự động cấp phép tiếp tác phẩm gốc",
        "Khi đã mua bản quyền làm game từ phim chuyển thể thì studio đương nhiên có quyền khai thác toàn bộ nhân vật chỉ xuất hiện trong tiểu thuyết gốc",
        "Người tạo ra tác phẩm phái sinh được độc quyền cấp phép lại toàn bộ tác phẩm gốc cho bên thứ ba mà không cần chủ sở hữu ban đầu đồng ý",
        "Phần nội dung sáng tạo mới do studio bổ sung vào tác phẩm phái sinh hợp pháp không được bảo hộ quyền tác giả độc lập"
      ],
      "answer": 0,
      "explanation": "Mục 2.2.4d nêu EA phải ký riêng thỏa thuận với New Line Cinema (phim) và The Saul Zaentz Co. (sách) để đưa chi tiết từ tiểu thuyết vào game. Phần bổ sung mới được bảo hộ độc lập, nhưng người làm tác phẩm phái sinh không tự động có quyền cấp phép tiếp tác phẩm gốc.",
      "term": "Derivative Work"
    },
    {
      "id": "c2-36",
      "chapter": 2,
      "section": "2.2.3a Các án lệ về game nhái và Trade Dress",
      "difficulty": "van-dung",
      "question": "Theo lưu ý tại mục 2.2.3a về vụ Tetris, khái niệm hình thức thể hiện thương mại (trade dress) là gì và đối tượng tương tự tại Việt Nam thường được xử lý qua cơ chế nào?",
      "options": [
        "Là bộ luật chơi toán học của game; tại Việt Nam chỉ được xử lý bằng đơn đăng ký sáng chế phương pháp chơi trò chơi",
        "Là toàn bộ mã nguồn đồ họa phía client; tại Việt Nam chỉ được xử lý theo quy định về bí mật kinh doanh",
        "Là thỏa thuận hòa giải ngoài tòa án trong tranh chấp game nhái; tại Việt Nam chỉ áp dụng cho án lệ nước ngoài",
        "Là tổng thể diện mạo bên ngoài có tính phân biệt và phi chức năng của sản phẩm; tại Việt Nam xử lý qua kiểu dáng công nghiệp, nhãn hiệu và Điều 130"
      ],
      "answer": 3,
      "explanation": "Mục 2.2.3a giải thích trade dress (Lanham Act) là tổng thể diện mạo bên ngoài mang tính phân biệt, không mang tính chức năng (như diện mạo bảng chơi và các khối Tetris). Ở Việt Nam, đối tượng tương tự xử lý chủ yếu qua kiểu dáng công nghiệp, nhãn hiệu (kể cả ba chiều) và chỉ dẫn thương mại theo Điều 130.",
      "term": "Trade Dress"
    },
    {
      "id": "c2-37",
      "chapter": 2,
      "section": "2.2.4a Mã nguồn và mã thực thi",
      "difficulty": "co-ban",
      "question": "Theo Điều 22 khoản 1 Luật SHTT (được bổ sung bởi Luật 131/2025/QH15 tại mục 2.2.4a), quyền tạo bản sao dự phòng của người sử dụng hợp pháp chương trình máy tính được quy định như thế nào?",
      "options": [
        "Được tạo không giới hạn số bản sao dự phòng và tự do chuyển giao cho người chơi khác cùng gia đình",
        "Được làm một bản sao dự phòng không chuyển giao để thay thế khi xóa, hỏng; với game trực tuyến qua nền tảng thì thực hiện theo điều khoản sử dụng hoặc thỏa thuận cấp phép",
        "Hoàn toàn cấm tạo mọi bản sao dự phòng cho cả phần mềm cài đặt ngoại tuyến lẫn dịch vụ game trực tuyến",
        "Chỉ được tạo bản sao dự phòng nếu tác giả và nhà phát hành đăng ký riêng bản sao đó tại Cục Bản quyền"
      ],
      "answer": 1,
      "explanation": "Mục 2.2.4a nêu Điều 22 khoản 1 cho phép người dùng hợp pháp làm một bản sao dự phòng (không chuyển giao) để thay thế khi bản sao bị xóa, hỏng; Luật 131/2025/QH15 bổ sung rằng với chương trình cung cấp dạng dịch vụ hoặc nền tảng trực tuyến, việc tạo bản sao dự phòng thực hiện theo điều khoản sử dụng hoặc thỏa thuận cấp phép.",
      "term": "Bản sao dự phòng (Điều 22)"
    },
    {
      "id": "c2-38",
      "chapter": 2,
      "section": "2.2.4b Thiết kế nhân vật và mỹ thuật",
      "difficulty": "tinh-huong",
      "question": "Một nhóm làm game tải mô hình nhân vật từ game ăn khách của đối thủ, đổi màu trang phục và chỉnh vài chi tiết phụ nhưng giữ nguyên bộ khung xương, hoạt họa chuyển động và tỷ lệ thiết kế gốc để phát hành thương mại. Hành vi này có rủi ro pháp lý nào theo mục 2.2.4b?",
      "options": [
        "Hợp pháp hoàn toàn vì đổi màu sắc và chi tiết trang phục đã tạo ra sự biểu đạt hoàn toàn mới",
        "Chỉ vi phạm nhãn hiệu nếu giữ nguyên tên nhân vật, không liên quan đến quyền tác giả mỹ thuật",
        "Vẫn có thể bị coi là tạo tác phẩm phái sinh trái phép hoặc sao chép một phần tác phẩm vì phần biểu đạt cốt lõi được giữ lại",
        "Chỉ bị xem là vi phạm nếu nhóm đó sao chép thêm toàn bộ tệp âm thanh lồng tiếng đi kèm nhân vật"
      ],
      "answer": 2,
      "explanation": "Mục 2.2.4b cảnh báo rủi ro thay vỏ (reskinning): dù đổi màu trang phục và chỉnh vài chi tiết, việc giữ nguyên bộ khung xương, hoạt họa và tỷ lệ thiết kế ban đầu vẫn giữ lại phần biểu đạt cốt lõi nên có thể cấu thành tác phẩm phái sinh trái phép hoặc sao chép một phần tác phẩm.",
      "term": "Reskinning"
    },
    {
      "id": "c2-39",
      "chapter": 2,
      "section": "2.2.4e Ngoại lệ, giới hạn quyền tác giả và sử dụng hợp lý",
      "difficulty": "van-dung",
      "question": "Một sinh viên sao chép mã nguồn của một trò chơi thương mại và lập luận rằng hành vi thuộc ngoại lệ sao chép một bản để nghiên cứu, học tập cá nhân theo Điều 25 Luật SHTT Việt Nam. Nhận định nào chính xác theo mục 2.2.4e?",
      "options": [
        "Lập luận này sai vì Điều 25 khoản 3 loại trừ chương trình máy tính khỏi ngoại lệ sao chép tại khoản 1, nên lý do học tập không hợp pháp hóa việc sao chép mã game",
        "Lập luận này đúng hoàn toàn vì Việt Nam áp dụng học thuyết mở sử dụng hợp lý (fair use) gồm bốn yếu tố như Hoa Kỳ cho mọi loại mã nguồn",
        "Lập luận này đúng miễn là sinh viên đó ghi rõ tên studio phát hành game vào đầu tệp mã nguồn sau khi sao chép",
        "Lập luận này chỉ sai khi sinh viên bán bản sao mã nguồn, còn việc sao chép phi thương mại luôn thuộc giới hạn trả tiền tại Điều 26"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.2.4e, Điều 25 khoản 3 Luật SHTT quy định ngoại lệ sao chép tại khoản 1 không áp dụng đối với chương trình máy tính, nên lý do học tập không hợp pháp hóa việc sao chép mã game. Việt Nam cũng không có học thuyết mở tương đương fair use (17 U.S.C. §107) của Hoa Kỳ.",
      "term": "Ngoại lệ Điều 25 & Fair Use"
    },
    {
      "id": "c2-40",
      "chapter": 2,
      "section": "2.2.8a - 2.2.8b Dịch ngược, DRM và chống vượt rào",
      "difficulty": "van-dung",
      "question": "So sánh quy định về biện pháp công nghệ bảo vệ quyền (DRM) và ngoại lệ dịch ngược giữa Luật SHTT Việt Nam (Điều 28) và DMCA Hoa Kỳ (17 U.S.C. §1201) tại mục 2.2.8, nhận định nào chính xác?",
      "options": [
        "Cả Việt Nam và Hoa Kỳ đều cho phép dịch ngược tự do mọi trò chơi đã mua hợp pháp để trích xuất tài nguyên làm bản mod thương mại",
        "Luật SHTT Việt Nam chỉ cấm hành vi trực tiếp bẻ khóa DRM, không điều chỉnh hành vi buôn bán công cụ vượt rào hay xóa thông tin quản lý quyền",
        "DMCA §1201(f) là giấy phép chung cho phép mọi lập trình viên vượt qua DRM để nghiên cứu mã nguồn của đối thủ cạnh tranh",
        "Cả hai hệ thống đều cấm vượt rào và buôn bán công cụ vô hiệu hóa DRM; Hoa Kỳ có ngoại lệ hẹp về tương thích, nghiên cứu mã hóa, kiểm thử bảo mật còn Việt Nam không có ngoại lệ dịch ngược riêng cho chương trình máy tính"
      ],
      "answer": 3,
      "explanation": "Mục 2.2.8a và 2.2.8b chỉ rõ Điều 28 Luật SHTT (khoản 4-7) và 17 U.S.C. §1201 đều cấm vô hiệu hóa biện pháp công nghệ hữu hiệu và buôn bán công cụ vượt rào. Hoa Kỳ có các ngoại lệ hẹp kèm điều kiện (§1201(f), (g), (j)), trong khi Luật SHTT Việt Nam không có ngoại lệ dịch ngược riêng cho chương trình máy tính.",
      "term": "Anti-Circumvention (DMCA §1201 & Điều 28)"
    },
    {
      "id": "c2-41",
      "chapter": 2,
      "section": "2.2.8c Phần mềm gian lận và các vụ việc tiêu biểu",
      "difficulty": "tinh-huong",
      "question": "Trong vụ Nintendo kiện Tropic Haze LLC về trình giả lập Nintendo Switch Yuzu (2024) tại mục 2.2.8c, lập luận pháp lý trọng tâm của Nintendo và ý nghĩa chính xác của kết quả vụ việc là gì?",
      "options": [
        "Nintendo chứng minh Yuzu sao chép nguyên văn mã nguồn hệ điều hành Switch; tòa án tuyên bản án án lệ cấm mọi trình giả lập trên toàn cầu",
        "Nintendo lập luận Yuzu buộc người dùng dùng khóa giải mã trái phép (prod.keys) để vượt rào mã hóa DMCA và tiếp tay vi phạm bản quyền; vụ việc kết thúc bằng hòa giải 2,4 triệu USD và không khẳng định mọi trình giả lập đều bất hợp pháp",
        "Nintendo kiện Tropic Haze về hành vi xâm phạm sáng chế phần cứng tay cầm; bồi thẩm đoàn phạt Tropic Haze 4,4 triệu USD sau phiên xét xử",
        "Nintendo chỉ khiếu nại xâm phạm nhãn hiệu đối với tên Yuzu; tòa án bác đơn vì trình giả lập thuộc ngoại lệ fair use hoàn toàn"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.2.8c, Nintendo không cho rằng Yuzu chứa mã của mình mà lập luận Yuzu cần khóa giải mã (prod.keys) trái phép để vượt qua biện pháp mã hóa theo DMCA. Vụ việc khép lại bằng thỏa thuận hòa giải ngày 04/3/2024 (2,4 triệu USD, lệnh cấm vĩnh viễn), không phải bản án sau xét xử và không kết luận mọi trình giả lập đều bất hợp pháp.",
      "term": "Nintendo v. Tropic Haze (Yuzu)"
    },
    {
      "id": "c2-42",
      "chapter": 2,
      "section": "2.2.9a Biện pháp dân sự",
      "difficulty": "co-ban",
      "question": "Theo Điều 205 Luật SHTT (được sửa đổi bởi Luật 131/2025/QH15, áp dụng từ 01/4/2026) tại mục 2.2.9a, khi không xác định được mức thiệt hại vật chất thực tế do xâm phạm quyền tác giả, tòa án ấn định mức bồi thường tối đa là bao nhiêu?",
      "options": [
        "Không quá 300 triệu đồng và không được yêu cầu bồi thường chi phí thuê luật sư",
        "Không quá 500 triệu đồng và chỉ áp dụng cho cá nhân, không áp dụng cho doanh nghiệp",
        "Không quá 1 tỷ đồng (nâng từ mức 500 triệu đồng), bên cạnh bồi thường tinh thần và chi phí hợp lý thuê luật sư",
        "Không quá 2 tỷ đồng, thay thế hoàn toàn quyền yêu cầu xin lỗi, cải chính công khai"
      ],
      "answer": 2,
      "explanation": "Mục 2.2.9a nêu rõ theo Điều 205, khi không xác định được thiệt hại vật chất, tòa án ấn định mức bồi thường không quá 1 tỷ đồng (mức trần được Luật 131/2025/QH15 nâng từ 500 triệu đồng, áp dụng từ 01/4/2026), cùng bồi thường tinh thần 10 đến 100 lần mức lương cơ sở và chi phí hợp lý thuê luật sư.",
      "term": "Bồi thường dân sự (Điều 205)"
    },
    {
      "id": "c2-43",
      "chapter": 2,
      "section": "2.2.9c Biện pháp hình sự - Điều 225 Bộ luật Hình sự",
      "difficulty": "van-dung",
      "question": "Theo phân tích khoản 1 và khoản 4 Điều 225 Bộ luật Hình sự tại mục 2.2.9c, vì sao một hành vi phân phối bản sao game lậu vẫn có thể bị truy cứu trách nhiệm hình sự ngay cả khi chưa chứng minh được khoản thu lợi bất chính từ 50 triệu đồng trở lên?",
      "options": [
        "Vì các dấu hiệu định tội là căn cứ thay thế nhau, trong đó \"quy mô thương mại\" là căn cứ định tính (kinh doanh, lặp lại, số lượng lớn); đồng thời pháp nhân thương mại cũng có thể bị truy cứu",
        "Vì mọi hành vi sao chép tác phẩm game dù chỉ một bản cho mục đích cá nhân đều mặc nhiên bị truy cứu hình sự theo khoản 1 Điều 225",
        "Vì khoản 1 Điều 225 chỉ yêu cầu chứng minh lỗi vô ý và không đặt ra bất kỳ ngưỡng giá trị hay quy mô nào",
        "Vì cơ quan điều tra chỉ cần chứng minh game bị sao chép đã đăng ký Giấy chứng nhận quyền tác giả là đủ cấu thành tội phạm"
      ],
      "answer": 0,
      "explanation": "Mục 2.2.9c giải thích các dấu hiệu định tội tại khoản 1 Điều 225 là căn cứ thay thế nhau. \"Quy mô thương mại\" là căn cứ định tính (có tính chất kinh doanh, lặp lại, số lượng lớn) nên chưa cần chứng minh số tiền thu lợi vẫn có thể cấu thành tội phạm; khoản 4 còn quy định truy cứu trách nhiệm hình sự pháp nhân thương mại.",
      "term": "Quy mô thương mại (Điều 225 BLHS)"
    },
    {
      "id": "c2-44",
      "chapter": 2,
      "section": "2.3.2 Sáu nhóm bí mật kinh doanh cốt lõi trong studio game",
      "difficulty": "co-ban",
      "question": "Theo mục 2.3.2, hậu quả kỹ thuật và vận hành trực tiếp nào xảy ra khi thuật toán ghép trận ẩn (MMR) hoặc quy tắc chống gian lận (anti-cheat) của một studio game bị rò rỉ?",
      "options": [
        "Studio lập tức mất quyền tác giả đối với mã nguồn client và phải công khai toàn bộ tài nguyên đồ họa",
        "Toàn bộ tài khoản người chơi trên máy chủ bị vô hiệu hóa vĩnh viễn theo điều khoản bảo mật",
        "Người chơi không thể kết nối tới máy chủ do chứng chỉ SSL của trò chơi tự động hết hạn",
        "Lộ MMR dễ bị lợi dụng để smurf hoặc thao túng hàng chờ; lộ logic anti-cheat làm hệ thống phát hiện giảm hiệu quả rõ rệt"
      ],
      "answer": 3,
      "explanation": "Mục 2.3.2 chỉ ra nếu thuật toán MMR bị lộ, người chơi có thể lợi dụng kẽ hở để smurf hoặc thao túng hàng chờ (queue manipulation); còn với logic chống gian lận, hệ thống phát hiện giảm hiệu quả rõ rệt khi kẻ tấn công biết chính xác thuật toán và ngưỡng phát hiện.",
      "term": "MMR & Anti-Cheat Logic"
    },
    {
      "id": "c2-45",
      "chapter": 2,
      "section": "2.3.3b Các trường hợp chủ sở hữu không có quyền cấm",
      "difficulty": "van-dung",
      "question": "Từ ngoại lệ phân tích sản phẩm phân phối hợp pháp tại Điều 125 khoản 3 Luật SHTT (mục 2.3.3b), hệ quả kỹ thuật quan trọng nào về kiến trúc triển khai thuật toán mà kỹ sư an toàn game phải rút ra?",
      "options": [
        "Logic nhạy cảm nên biên dịch trực tiếp vào tệp cài đặt client để giảm tải máy chủ mà vẫn bảo toàn tuyệt đối bí mật kinh doanh",
        "Logic chạy trên client dễ bị phân tích từ sản phẩm phát hành nên khó duy trì bí mật kinh doanh; logic cần giữ bí mật nên đặt trên máy chủ (server)",
        "Chỉ cần thêm điều khoản EULA cấm dịch ngược thì mọi logic chạy trên client sẽ mặc nhiên bất khả xâm phạm ở mọi quốc gia",
        "Logic chạy trên máy chủ luôn phải đăng ký sáng chế vì không thuộc đối tượng được bảo hộ bí mật kinh doanh"
      ],
      "answer": 1,
      "explanation": "Lưu ý ở mục 2.3.3b nêu rõ logic chạy trên client có thể bị phân tích từ sản phẩm phân phối hợp pháp nên khó duy trì tư cách bí mật kinh doanh, còn logic chạy trên server phù hợp hơn để giữ bí mật. Điều khoản EULA cấm dịch ngược là thỏa thuận khác nhưng hiệu lực tùy từng hệ thống pháp luật.",
      "term": "Client-Side vs. Server-Side Logic"
    },
    {
      "id": "c2-46",
      "chapter": 2,
      "section": "2.3.4 & 2.3.6 Rủi ro offboarding và hành vi xâm phạm BMKD",
      "difficulty": "tinh-huong",
      "question": "Trước khi nghỉ việc tại studio A, một giám đốc kỹ thuật (đã ký NDA) tải hàng loạt mô hình live-ops bí mật qua tài khoản VPN chưa bị kiểm soát rồi chuyển sang studio B là đối thủ trực tiếp; studio B biết rõ nguồn gốc tài liệu nhưng vẫn đưa vào sản phẩm mới. Nhận định nào đúng theo mục 2.3.3a và 2.3.4?",
      "options": [
        "Chỉ cá nhân nhân sự cũ vi phạm hợp đồng lao động, còn studio B hoàn toàn không xâm phạm vì không trực tiếp xâm nhập hệ thống của A",
        "Không bên nào xâm phạm bí mật kinh doanh nếu studio A đã kịp vô hiệu hóa địa chỉ email công ty vào ngày nhân sự nghỉ việc",
        "Cả cá nhân lẫn studio B đều xâm phạm bí mật kinh doanh theo Điều 127 Luật SHTT; đồng thời lộ ra lỗ hổng quy trình offboarding và giám sát tải dữ liệu của A",
        "Hành vi của studio B thuộc ngoại lệ tạo ra độc lập tại Điều 125 khoản 3 miễn là lập trình viên của B viết lại mã bằng ngôn ngữ khác"
      ],
      "answer": 2,
      "explanation": "Theo Điều 127 Luật SHTT (mục 2.3.3a), hành vi vi phạm NDA để bộc lộ/sử dụng bí mật của cá nhân và hành vi sử dụng bí mật của studio B khi biết hoặc có nghĩa vụ biết bí mật thu được bất hợp pháp đều là xâm phạm. Mục 2.3.4 nhấn mạnh offboarding chỉ khóa email mà quên thu hồi Git, SSH, VPN, đám mây và rà soát nhật ký tải dữ liệu là lỗ hổng nghiêm trọng.",
      "term": "Offboarding & Điều 127 Luật SHTT"
    },
    {
      "id": "c2-47",
      "chapter": 2,
      "section": "2.3.5 Khung bảo vệ bí mật kinh doanh",
      "difficulty": "co-ban",
      "question": "Trong khung bảo vệ bí mật kinh doanh ba lớp kết hợp nguyên tắc Zero Trust tại mục 2.3.5, cách phân nhóm biện pháp nào sau đây là chính xác?",
      "options": [
        "Pháp lý (NDA, chuyển giao SHTT); Quản trị (phân loại dữ liệu, onboarding/offboarding, đánh giá nhà cung cấp); Kỹ thuật (RBAC, MFA, secret scanning, DLP, watermark)",
        "Pháp lý (đăng ký văn bằng BMKD); Quản trị (mã hóa đĩa cứng); Kỹ thuật (ký thỏa thuận bảo mật sau khi nghỉ việc)",
        "Pháp lý (cấp quyền truy cập toàn bộ dự án cho mọi nhân sự); Quản trị (quét bí mật mã nguồn); Kỹ thuật (soạn điều khoản NDA)",
        "Pháp lý (đóng dấu chìm bản build); Quản trị (xác thực đa yếu tố); Kỹ thuật (công bố công khai thuật toán để phòng thủ)"
      ],
      "answer": 0,
      "explanation": "Bảng ba lớp tại mục 2.3.5 phân chia rõ: lớp Pháp lý gồm NDA, điều khoản chuyển giao SHTT, bảo mật sau nghỉ việc; lớp Quản trị gồm phân loại dữ liệu, onboarding/offboarding, đào tạo, đánh giá nhà cung cấp; lớp Kỹ thuật gồm RBAC, đặc quyền tối thiểu, MFA, secret scanning, DLP, mã hóa, nhật ký và watermark.",
      "term": "Three-Layer Trade Secret Protection & Zero Trust"
    },
    {
      "id": "c2-48",
      "chapter": 2,
      "section": "2.3.6 Các vụ việc thực tiễn về bí mật kinh doanh",
      "difficulty": "van-dung",
      "question": "Từ vụ rò rỉ 90 đoạn video phát triển và một phần mã nguồn Grand Theft Auto VI của Rockstar Games (9/2022) tại mục 2.3.6, bài học cốt lõi nào được rút ra về tác động của sự cố xâm nhập đối với bí mật kinh doanh?",
      "options": [
        "Thiệt hại của rò rỉ game chưa công bố chỉ giới hạn ở chi phí khắc phục máy chủ, không ảnh hưởng tới kế hoạch thị trường",
        "Video quay quá trình phát triển không thuộc bí mật kinh doanh nên không gây tổn hại pháp lý hay thương mại cho studio",
        "Sự cố rò rỉ nội dung chưa công bố luôn giúp quảng bá miễn phí cho game mà không gây tổn thất giờ công hay tài chính",
        "Mã nguồn và nội dung chưa công bố có thể mất chỉ trong một vụ xâm nhập, gây thiệt hại lớn cả về tài chính, giờ công lẫn mất kiểm soát chiến dịch truyền thông"
      ],
      "answer": 3,
      "explanation": "Mục 2.3.6 dẫn vụ rò rỉ GTA VI (thiệt hại ước tính 5 triệu USD và hàng nghìn giờ công) để nhấn mạnh bí mật kinh doanh như mã nguồn và nội dung chưa công bố có thể mất trong một lần xâm nhập, kéo theo thiệt hại tài chính lẫn mất kiểm soát chiến dịch truyền thông.",
      "term": "Rockstar Games GTA VI Leak"
    },
    {
      "id": "c2-49",
      "chapter": 2,
      "section": "2.4.1 Khái niệm, điều kiện bảo hộ và cơ chế xác lập nhãn hiệu",
      "difficulty": "co-ban",
      "question": "Theo Điều 72 Luật SHTT (bổ sung từ năm 2023) và lưu ý về ký hiệu thương mại tại mục 2.4.1, phát biểu nào sau đây là chính xác?",
      "options": [
        "Luật SHTT Việt Nam chỉ bảo hộ dấu hiệu chữ viết và hình vẽ hai chiều; mọi doanh nghiệp đều được tự do gắn ký hiệu ® ngay khi nộp đơn",
        "Nhãn hiệu có thể là dấu hiệu nhìn thấy được (kể cả hình ba chiều, màu sắc) hoặc dấu hiệu âm thanh thể hiện được dưới dạng đồ họa; ghi ® khi chưa được cấp đăng ký có thể bị coi là chỉ dẫn sai lệch",
        "Ký hiệu ™ bắt buộc phải đăng ký trước với Cục SHTT mới được sử dụng, còn ký hiệu ® chỉ dành riêng cho nhãn hiệu nổi tiếng",
        "Mọi đoạn âm thanh hay hiệu ứng mùi hương trong game đều được bảo hộ nhãn hiệu tại Việt Nam mà không cần thể hiện dưới dạng đồ họa"
      ],
      "answer": 1,
      "explanation": "Mục 2.4.1 nêu từ năm 2023, Điều 72 bảo hộ dấu hiệu nhìn thấy được (chữ, hình, ba chiều, màu sắc) hoặc dấu hiệu âm thanh thể hiện được dưới dạng đồ họa có khả năng phân biệt. Ký hiệu ™ dùng cho nhãn hiệu chưa đăng ký, còn ® chỉ dùng khi đã được cấp đăng ký để tránh bị coi là chỉ dẫn sai lệch.",
      "term": "Sound Mark & ™ / ® Symbols"
    },
    {
      "id": "c2-50",
      "chapter": 2,
      "section": "2.4.3a Hiện tượng thoái hóa nhãn hiệu (genericide)",
      "difficulty": "van-dung",
      "question": "Vì sao các hãng game lớn thường hướng dẫn truyền thông viết \"máy chơi game Xbox\" thay vì gọi tắt là \"một cái Xbox\" theo phân tích tại mục 2.4.3a?",
      "options": [
        "Để đáp ứng điều kiện bảo hộ quyền tác giả đối với tên gọi sản phẩm theo Công ước Berne",
        "Để rút ngắn thời gian thẩm định nội dung đơn đăng ký nhãn hiệu từ 18 tháng xuống 12 tháng",
        "Để phòng ngừa hiện tượng thoái hóa nhãn hiệu (genericide) khiến nhãn hiệu trở thành tên gọi thông thường và bị chấm dứt hiệu lực theo Điều 95",
        "Để chuyển đổi nhãn hiệu từ cấp độ gợi ý sang cấp độ mô tả nhằm được miễn lệ phí gia hạn 10 năm"
      ],
      "answer": 2,
      "explanation": "Mục 2.4.3a giải thích hiện tượng thoái hóa nhãn hiệu (genericide, như trường hợp Aspirin tại Hoa Kỳ): nếu nhãn hiệu trở thành tên gọi thông thường của hàng hóa, dịch vụ đã đăng ký thì bị chấm dứt hiệu lực (Điều 95 khoản 1 điểm i). Dùng nhãn hiệu như tính từ kèm danh từ chung giúp phòng tránh nguy cơ này.",
      "term": "Genericide"
    },
    {
      "id": "c2-51",
      "chapter": 2,
      "section": "2.4.4 Hành vi xâm phạm quyền đối với nhãn hiệu",
      "difficulty": "tinh-huong",
      "question": "Một doanh nghiệp sản xuất nước giải khát tự ý đặt tên và in biểu tượng gần giống một nhãn hiệu game nổi tiếng lên lon nước nhằm tạo ấn tượng sai lệch rằng sản phẩm có hợp tác chính thức với hãng game, dù hãng game chưa đăng ký nhãn hiệu cho nhóm đồ uống. Theo Điều 129 khoản 1 Luật SHTT (mục 2.4.4), hành vi này bị đánh giá thế nào?",
      "options": [
        "Là hành vi xâm phạm nhãn hiệu, vì sử dụng dấu hiệu trùng hoặc tương tự với nhãn hiệu nổi tiếng cho bất kỳ hàng hóa, dịch vụ nào gây nhầm lẫn hoặc ấn tượng sai lệch đều bị cấm",
        "Không xâm phạm nhãn hiệu vì quyền nhãn hiệu luôn bị giới hạn tuyệt đối trong đúng nhóm hàng hóa phần mềm trò chơi đã đăng ký",
        "Không xâm phạm nếu doanh nghiệp đồ uống nộp đơn đăng ký nhãn hiệu trước hãng game ở nhóm hàng hóa nước giải khát",
        "Chỉ bị xem là vi phạm quyền tác giả mà không có căn cứ xử lý theo quy định về nhãn hiệu trong Luật SHTT"
      ],
      "answer": 0,
      "explanation": "Theo Điều 129 khoản 1 Luật SHTT tại mục 2.4.4, việc sử dụng dấu hiệu trùng hoặc tương tự với nhãn hiệu nổi tiếng cho bất kỳ hàng hóa, dịch vụ nào nếu có khả năng gây nhầm lẫn về nguồn gốc hoặc gây ấn tượng sai lệch về mối quan hệ với chủ sở hữu đều bị coi là xâm phạm.",
      "term": "Well-Known Trademark (Điều 129)"
    },
    {
      "id": "c2-52",
      "chapter": 2,
      "section": "2.4.7 Các vụ việc thực tiễn về nhãn hiệu",
      "difficulty": "tinh-huong",
      "question": "Một hãng đồ uống sở hữu nhãn hiệu mạnh gửi đơn phản đối tên game sắp phát hành của một studio nhỏ chỉ vì tên game có chứa một từ chung trùng với thương hiệu của họ. Qua bài học từ các vụ việc của Monster Energy với Ubisoft và Glowstick Entertainment (mục 2.4.7), studio nhỏ nên nhìn nhận tình huống này như thế nào?",
      "options": [
        "Studio chắc chắn thua kiện ngay lập tức vì chủ nhãn hiệu nổi tiếng có độc quyền tuyệt đối với mọi từ đơn lẻ xuất hiện trong tên game",
        "Studio nên bỏ qua đơn phản đối mà không cần phản hồi vì cơ quan nhãn hiệu luôn tự động bác mọi đơn phản đối từ ngành khác",
        "Studio phải lập tức xóa bỏ toàn bộ mã nguồn và hủy bỏ dự án game vì tranh chấp nhãn hiệu làm mất toàn bộ quyền tác giả",
        "Chủ nhãn hiệu mạnh có thể dùng thủ tục phản đối để gây áp lực nhưng chưa chắc thắng nếu phần khác chiếm ưu thế (như phán quyết TTAB vụ Glowstick); studio cần cân nhắc chi phí - lợi ích giữa đổi tên và theo đuổi tranh chấp"
      ],
      "answer": 3,
      "explanation": "Mục 2.4.7 chỉ ra vụ Monster Energy phản đối Gods & Monsters (Ubisoft đổi tên nhưng phủ nhận do tranh chấp) và bị TTAB bác đơn trong vụ Dark Deception: Monsters & Mortals (2023) vì phần DARK DECEPTION chiếm ưu thế. Bài học là studio cần đánh giá chi phí - lợi ích giữa đổi tên và theo đuổi tranh chấp.",
      "term": "Trademark Opposition Strategy"
    },
    {
      "id": "c2-53",
      "chapter": 2,
      "section": "2.5.1 Điều kiện bảo hộ và bản chất đánh đổi công khai của sáng chế",
      "difficulty": "co-ban",
      "question": "Theo Điều 60 Luật SHTT (mục 2.5.1b), vì sao một studio dự định nộp đơn đăng ký sáng chế cho công nghệ đồ họa mới bắt buộc phải ký thỏa thuận bảo mật (NDA) trước khi trình bày với đối tác hoặc nhà đầu tư?",
      "options": [
        "Vì Luật SHTT yêu cầu nộp kèm hợp đồng NDA vào hồ sơ đăng ký mới được cấp ngày ưu tiên",
        "Vì sáng chế chỉ giữ được tính mới khi chưa bị bộc lộ công khai trước ngày nộp đơn; nếu chỉ một số người có hạn biết kèm nghĩa vụ giữ bí mật thì chưa bị coi là bộc lộ công khai",
        "Vì ký NDA giúp studio được cấp bằng độc quyền sáng chế mà không cần công khai bản mô tả kỹ thuật",
        "Vì ký NDA giúp nâng thời hạn bảo hộ của Bằng độc quyền sáng chế từ 20 năm lên không giới hạn"
      ],
      "answer": 1,
      "explanation": "Mục 2.5.1b (Điều 60) nêu tính mới đòi hỏi sáng chế chưa bị bộc lộ công khai ở trong hoặc ngoài nước trước ngày nộp đơn/ngày ưu tiên; trường hợp chỉ một số người có hạn biết và có nghĩa vụ giữ bí mật thì chưa bị coi là bộc lộ công khai, nên cần ký NDA trước khi trình bày.",
      "term": "Novelty & Pre-Filing Disclosure (Điều 60)"
    },
    {
      "id": "c2-54",
      "chapter": 2,
      "section": "2.5.2 Đối tượng không được bảo hộ sáng chế",
      "difficulty": "co-ban",
      "question": "Trong án lệ Alice Corp. v. CLS Bank International (2014) của Tòa án Tối cao Hoa Kỳ (mục 2.5.2), phép thử hai bước để đánh giá khả năng cấp bằng sáng chế cho giải pháp phần mềm gồm nội dung nào?",
      "options": [
        "Bước 1 kiểm tra khả năng sinh lời thương mại; Bước 2 kiểm tra xem mã nguồn đã được đăng ký quyền tác giả hay chưa",
        "Bước 1 kiểm tra tính mới trong phạm vi Hoa Kỳ; Bước 2 kiểm tra xem phần mềm có chạy trên thiết bị di động hay không",
        "Bước 1 xem yêu cầu bảo hộ có hướng tới đối tượng loại trừ như ý tưởng trừu tượng không; Bước 2 xem có chứa \"ý tưởng sáng tạo\" vượt xa đáng kể ý tưởng trừu tượng đó không",
        "Bước 1 đánh giá mức độ tương tự về giao diện đồ họa; Bước 2 đối chiếu với danh mục nhãn hiệu theo Bảng phân loại Nice"
      ],
      "answer": 2,
      "explanation": "Mục 2.5.2 trình bày phép thử hai bước Alice: (1) yêu cầu bảo hộ có hướng tới đối tượng không được cấp bằng (như ý tưởng trừu tượng) không; (2) nếu có, có chứa \"ý tưởng sáng tạo\" làm nó vượt xa đáng kể bản thân ý tưởng trừu tượng không. Chỉ triển khai ý tưởng trừu tượng trên máy tính thông thường là không đủ.",
      "term": "Alice Two-Step Test"
    },
    {
      "id": "c2-55",
      "chapter": 2,
      "section": "2.5.4a Sáng chế về cơ chế gameplay và logic AI",
      "difficulty": "van-dung",
      "question": "Nhận định nào chính xác khi phân tích phạm vi bảo hộ của các sáng chế game nổi tiếng như hệ thống điều chỉnh độ khó động của EA (US 9,919,217 B2) và trò chơi phụ màn hình chờ tải của Namco (US 5,718,632) tại mục 2.5.4a?",
      "options": [
        "Hiệu lực các bằng sáng chế này có tính lãnh thổ tại Hoa Kỳ và chỉ giới hạn trong cách thực hiện cụ thể nêu tại yêu cầu bảo hộ; bằng của Namco đã hết hạn năm 2015",
        "Bằng sáng chế của EA giúp hãng này độc quyền tuyệt đối mọi hình thức điều chỉnh độ khó trong trò chơi điện tử trên toàn thế giới",
        "Bằng sáng chế màn hình tải của Namco có hiệu lực toàn cầu và vẫn còn thời hạn bảo hộ kéo dài đến năm 2036",
        "Bằng sáng chế hệ thống Nemesis của Warner Bros. được xác lập tự động mà không cần nộp đơn hay công bố bản mô tả"
      ],
      "answer": 0,
      "explanation": "Mục 2.5.4a lưu ý sáng chế của EA chỉ giới hạn ở cách thực hiện cụ thể trong yêu cầu bảo hộ tại Hoa Kỳ (không độc quyền mọi dạng điều chỉnh độ khó toàn cầu), còn sáng chế màn hình tải của Namco chỉ có hiệu lực tại Hoa Kỳ và đã hết hạn năm 2015 (năm 2036 là ước tính hết hạn của hệ thống Nemesis).",
      "term": "Game Patents Scope & Territoriality"
    },
    {
      "id": "c2-56",
      "chapter": 2,
      "section": "2.5.4b Sáng chế phần cứng và kiểu dáng công nghiệp",
      "difficulty": "co-ban",
      "question": "Theo mục 2.5.4b, điểm mở rộng đáng chú ý của Luật 131/2025/QH15 (hiệu lực 01/4/2026) đối với kiểu dáng công nghiệp trong ngành game và thời hạn bảo hộ tối đa theo Điều 93 khoản 4 là gì?",
      "options": [
        "Mở rộng bảo hộ cả thuật toán máy chủ dưới dạng kiểu dáng công nghiệp với thời hạn cố định 20 năm không gia hạn",
        "Cho phép kiểu dáng công nghiệp phát sinh tự động không cần đăng ký với thời hạn suốt đời tác giả cộng 50 năm",
        "Chỉ bảo hộ hình dáng vật lý của tay cầm và vỏ máy chơi game với thời hạn tối đa 10 năm",
        "Mở rộng khái niệm sang sản phẩm phi vật lý (Điều 4 khoản 13) giúp bảo hộ giao diện GUI, biểu tượng ứng dụng game; thời hạn tối đa 15 năm (ba lần 5 năm)"
      ],
      "answer": 3,
      "explanation": "Mục 2.5.4b nêu từ 01/4/2026, Luật 131/2025/QH15 mở rộng khái niệm kiểu dáng công nghiệp (Điều 4 khoản 13) sang sản phẩm vật lý hoặc phi vật lý, tạo cơ sở bảo hộ GUI và biểu tượng game; xác lập qua đăng ký với thời hạn tối đa 15 năm (ba lần 5 năm, Điều 93 khoản 4).",
      "term": "Kiểu dáng công nghiệp phi vật lý (GUI)"
    },
    {
      "id": "c2-57",
      "chapter": 2,
      "section": "2.6.3b Quản trị chuỗi cung ứng phần mềm và giấy phép nguồn mở",
      "difficulty": "van-dung",
      "question": "Theo bảng phân loại giấy phép nguồn mở và lưu ý tại mục 2.6.3b, nhận định nào chính xác về sự khác biệt giữa nhóm giấy phép cho phép (MIT, Apache 2.0, BSD) và hệ quả khi một game thương mại mã đóng vi phạm giấy phép GPL?",
      "options": [
        "MIT và Apache 2.0 cấm sử dụng trong sản phẩm mã đóng; còn vi phạm GPL tự động biến toàn bộ mã nguồn game thành tài sản mở mà studio không còn lựa chọn nào khác",
        "MIT, Apache 2.0, BSD có rủi ro thấp cho game mã đóng nếu tuân thủ ghi nhận (Apache 2.0 có thêm điều khoản sáng chế, thông báo thay đổi); vi phạm GPL không tự động mở mã mà buộc studio chọn công khai theo GPL, gỡ bỏ/thay thế thành phần hoặc thương lượng cấp phép kép và có thể bị kiện",
        "LGPL và GPL có nghĩa vụ hoàn toàn giống nhau, đều cho phép liên kết tĩnh trực tiếp vào lõi game thương mại mà không phải công khai mã nguồn thư viện",
        "Chỉ cần không chỉnh sửa mã nguồn của thư viện GPL khi liên kết vào lõi game và phân phối bản cài đặt thì studio được miễn mọi nghĩa vụ của GPL"
      ],
      "answer": 1,
      "explanation": "Mục 2.6.3b chỉ rõ MIT, Apache 2.0, BSD là giấy phép cho phép (rủi ro thấp; Apache 2.0 có thêm điều khoản sáng chế và thông báo thay đổi). GPL không tự động biến game thành mã mở: khi vi phạm, studio phải công khai theo GPL, hoặc gỡ/thay thành phần và ngừng phân phối bản vi phạm, hoặc thương lượng cấp phép thương mại (nếu có dual license), đồng thời đối mặt rủi ro bị kiện.",
      "term": "Permissive vs. Copyleft (GPL)"
    },
    {
      "id": "c2-58",
      "chapter": 2,
      "section": "2.6.5 Quy trình ứng phó sự cố SHTT (sáu bước)",
      "difficulty": "co-ban",
      "question": "Trong quy trình ứng phó sự cố SHTT sáu bước tại mục 2.6.5, trình tự chuẩn các bước và quy định tại bước 5 theo Điều 198b Luật SHTT (sửa đổi bởi Luật 131/2025/QH15) là gì?",
      "options": [
        "Phát hiện và xác thực -> Bảo toàn chứng cứ số -> Đánh giá rủi ro -> Cô lập kỹ thuật -> Thực thi pháp lý -> Tổng kết và cải tiến; doanh nghiệp trung gian và chủ quản nền tảng số phải phối hợp gỡ bỏ nội dung xâm phạm để được miễn trừ trách nhiệm",
        "Thực thi pháp lý -> Cô lập kỹ thuật -> Phát hiện và xác thực -> Bảo toàn chứng cứ số -> Đánh giá rủi ro -> Tổng kết; doanh nghiệp trung gian luôn được miễn trừ mà không cần gỡ bỏ nội dung",
        "Phát hiện -> Tấn công đáp trả -> Bảo toàn chứng cứ -> Đánh giá rủi ro -> Công bố rộng rãi -> Tổng kết; Điều 198b chỉ áp dụng cho quyền tác giả và không áp dụng cho nền tảng số",
        "Cô lập kỹ thuật -> Xóa nhật ký hệ thống -> Đánh giá rủi ro -> Gửi yêu cầu gỡ bỏ -> Lưu mã băm -> Tổng kết; Điều 198b buộc nền tảng số bồi thường thay cho bên vi phạm trong mọi trường hợp"
      ],
      "answer": 0,
      "explanation": "Mục 2.6.5 trình bày sáu bước chuẩn: Phát hiện và xác thực, Bảo toàn chứng cứ số, Đánh giá rủi ro, Cô lập kỹ thuật, Thực thi pháp lý, Tổng kết và cải tiến. Ở bước 5, Điều 198b (được Luật 131/2025/QH15 mở rộng cho quyền SHTT nói chung và bổ sung trách nhiệm chủ quản nền tảng số) quy định trách nhiệm phối hợp gỡ bỏ để được miễn trừ trách nhiệm.",
      "term": "Six-Step IP Incident Response & Điều 198b"
    },
    {
      "id": "c2-59",
      "chapter": 2,
      "section": "2.6.7 Chiến lược theo quy mô studio",
      "difficulty": "tinh-huong",
      "question": "Một studio độc lập mới thành lập gồm 12 thành viên (dưới 20 người) có ngân sách pháp lý hạn chế và chuẩn bị phát hành tựa game đầu tay. Theo bảng chiến lược theo quy mô tại mục 2.6.7, gói ưu tiên trọng tâm phù hợp nhất cho studio này là gì?",
      "options": [
        "Xây dựng danh mục hàng chục bằng sáng chế phòng thủ quốc tế và hệ thống quét vi phạm tự động toàn cầu ngay trước bản thử nghiệm",
        "Tạm hoãn ký hợp đồng chuyển giao quyền với cộng tác viên để tiết kiệm chi phí, chỉ tập trung đăng ký nhãn hiệu quốc tế theo hệ thống Madrid",
        "Áp dụng chiến lược tinh gọn: ký đủ hợp đồng chuyển giao quyền với mọi thành viên và cộng tác viên, đăng ký nhãn hiệu tên game và logo chủ lực, bảo mật kho mã nguồn và kiểm tra giấy phép tài nguyên mạng",
        "Bỏ qua đăng ký nhãn hiệu và bảo mật kho mã nguồn, chỉ tập trung đàm phán hợp đồng nhượng quyền chuyển thể phim ảnh và đồ lưu niệm"
      ],
      "answer": 2,
      "explanation": "Bảng mục 2.6.7 xác định nhóm nhỏ (dưới khoảng 20 người) cần chiến lược tinh gọn gồm bốn trọng tâm: ký đủ hợp đồng chuyển giao quyền với mọi thành viên và cộng tác viên; đăng ký nhãn hiệu cho tên game và logo chủ lực; bảo mật kho mã nguồn; kiểm tra giấy phép mọi tài nguyên tải từ mạng.",
      "term": "Indie Studio IP Strategy"
    },
    {
      "id": "c2-60",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "tinh-huong",
      "question": "Một hãng game thể thao và bắn súng trực tuyến muốn tái hiện hình xăm thật của vận động viên và một điệu nhảy nổi tiếng làm biểu cảm (emote) trong game. Theo mục 2.6.9, cách phân loại vấn đề pháp lý chính xác nhất cho hai yếu tố này là gì?",
      "options": [
        "Cả hình xăm và điệu nhảy đều chỉ thuộc phạm vi quyền nhãn hiệu thương mại nên chỉ cần tra cứu danh mục Nice",
        "Hình xăm vận động viên liên quan đến quyền tác giả của nghệ sĩ xăm (không phải quyền hình ảnh); điệu nhảy liên quan đến quyền tác giả tác phẩm vũ đạo, cần xét tổng thể yếu tố sáng tạo như án lệ Hanagami v. Epic Games",
        "Hình xăm thuộc quyền hình ảnh cá nhân của vận động viên nên không liên quan nghệ sĩ xăm, còn mọi điệu nhảy đều bị loại trừ tuyệt đối khỏi quyền tác giả",
        "Cả hai yếu tố đều thuộc ngoại lệ bí mật kinh doanh nên hãng game được phép tự do tái hiện nguyên mẫu mà không cần thỏa thuận"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.6.9, cần phân biệt hai tranh chấp này với quyền hình ảnh: hình xăm của vận động viên là vấn đề quyền tác giả của nghệ sĩ xăm (vụ Solid Oak Sketches v. 2K Games và Alexander v. Take-Two có kết quả chưa thống nhất), còn điệu nhảy emote là vấn đề quyền tác giả tác phẩm vũ đạo (vụ Hanagami v. Epic Games 2023 cho rằng tác phẩm vũ đạo ngắn vẫn có thể được bảo hộ khi xét toàn bộ yếu tố sáng tạo).",
      "term": "Tattoo & Choreography Copyright"
    },
    {
      "id": "c3-01",
      "chapter": 3,
      "section": "3.1.2 Phân biệt sao chép, bẻ khóa và phân phối lậu",
      "difficulty": "co-ban",
      "question": "Trong chuỗi hành vi liên quan đến game lậu, việc dùng kỹ thuật dịch ngược và sửa tệp thực thi để bỏ bước kiểm tra đĩa gốc hoặc giả lập phản hồi của máy chủ kích hoạt thuộc khái niệm nào?",
      "options": [
        "Sao chép trái phép (unauthorized copying), tác động trực tiếp vào bản sao dữ liệu",
        "Bẻ khóa (cracking), tác động trực tiếp vào cơ chế bảo vệ kỹ thuật của game",
        "Phân phối lậu (illegal distribution), tác động trực tiếp vào thị trường và doanh thu",
        "Trích xuất tài sản (asset ripping), tác động trực tiếp vào kho tài nguyên nội dung"
      ],
      "answer": 1,
      "explanation": "Theo bảng phân biệt tại mục 3.1.2, bẻ khóa (cracking) có bản chất là dùng kỹ thuật dịch ngược và sửa mã để vô hiệu hóa cơ chế bảo vệ hoặc kiểm tra license, tác động trực tiếp đến cơ chế bảo vệ kỹ thuật.",
      "term": "Cracking"
    },
    {
      "id": "c3-02",
      "chapter": 3,
      "section": "3.1.6 Mục tiêu thực tế của chống sao chép",
      "difficulty": "co-ban",
      "question": "Theo Chương 3, vì sao mục tiêu thực tế của hệ thống chống sao chép game không phải là ngăn chặn sao chép tuyệt đối mãi mãi?",
      "options": [
        "Vì Luật Sở hữu trí tuệ không bảo hộ mã máy của chương trình máy tính sau khi biên dịch",
        "Vì người mua hợp pháp được phép chuyển giao bản sao dự phòng cho nhiều người khác sử dụng",
        "Vì nghiên cứu thực nghiệm cho thấy sao chép lậu không làm giảm doanh thu trong những tuần đầu",
        "Vì mọi chương trình chạy trên máy người dùng cuối cùng đều có thể bị phân tích, nên cần tăng chi phí bẻ khóa và bảo vệ cửa sổ bán hàng quan trọng"
      ],
      "answer": 3,
      "explanation": "Theo phần mở đầu Chương 3, mục 3.1.6 và tổng kết 3.7 (dẫn nghiên cứu Volckmann 2025 về thiệt hại tập trung trong khoảng 12 tuần đầu), không tồn tại chống sao chép tuyệt đối mà mục tiêu là tăng chi phí bẻ khóa và bảo vệ cửa sổ bán hàng quan trọng.",
      "term": "Critical Sales Window"
    },
    {
      "id": "c3-03",
      "chapter": 3,
      "section": "3.2.7 Chia sẻ tài khoản và lạm dụng license",
      "difficulty": "co-ban",
      "question": "Hành vi nhiều người dùng chung một tài khoản đã mua game hoặc lợi dụng chế độ ngoại tuyến để dùng một license trên nhiều máy có đặc điểm nào sau đây?",
      "options": [
        "Thường không đòi hỏi bẻ khóa kỹ thuật nhưng vẫn gây thất thoát doanh thu và kéo theo rủi ro mất an ninh tài khoản",
        "Luôn đòi hỏi phải dịch ngược tệp thực thi và ký lại gói cài đặt bằng chứng thư số mới trước khi chia sẻ",
        "Chỉ xảy ra với game phân phối trên đĩa vật lý CD/DVD và hoàn toàn không xuất hiện ở mô hình phân phối số",
        "Được khắc phục triệt để bằng kỹ thuật đóng gói tài sản (asset packaging) và thủy vân số trên tệp âm thanh"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.2.7, chia sẻ tài khoản và lạm dụng chế độ offline thường không cần bẻ khóa kỹ thuật nhưng vẫn làm thất thoát doanh thu, kèm rủi ro lộ mật khẩu hoặc chiếm đoạt tài khoản.",
      "term": "Account-based License"
    },
    {
      "id": "c3-04",
      "chapter": 3,
      "section": "3.2.9 Game nhái (clone)",
      "difficulty": "van-dung",
      "question": "Một studio phát triển trò chơi mới có luật chơi tương tự một game giải đố nổi tiếng nhưng tự thiết kế toàn bộ đồ họa, âm thanh và mã nguồn riêng. Theo Luật Sở hữu trí tuệ Việt Nam nêu ở mục 3.2.9, nhận định nào là chính xác nhất?",
      "options": [
        "Hành vi này chắc chắn xâm phạm quyền tác giả vì luật chơi và quy trình hoạt động được bảo hộ như tác phẩm văn học",
        "Hành vi này không bao giờ vi phạm pháp luật vì mọi thành phần trong game gồm cả đồ họa và nhân vật đều là ý tưởng chung",
        "Quyền tác giả thường không bảo hộ ý tưởng, quy trình, phương pháp hoạt động hay luật chơi tự thân mà bảo hộ cách thể hiện cụ thể",
        "Hành vi này chỉ bị xem là xâm phạm quyền tác giả nếu trò chơi mới sao chép nguyên văn máy chủ trực tuyến của bản gốc"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.2.9 (trích khoản 3, 4 Điều 15 Luật SHTT văn bản hợp nhất 2026 và ghi nhớ về vụ Tetris - Xio 2012), quy trình, phương pháp hoạt động và ý tưởng không thuộc phạm vi bảo hộ quyền tác giả; quyền tác giả bảo hộ cách thể hiện cụ thể.",
      "term": "Game Clone"
    },
    {
      "id": "c3-05",
      "chapter": 3,
      "section": "3.2.10 Sửa và đóng gói lại APK (APK mod)",
      "difficulty": "van-dung",
      "question": "Vì sao một bản APK mod của game Android sau khi bị sửa mã và đóng gói lại có thể bị phát hiện bởi cơ chế kiểm tra chữ ký hoặc Play Integrity API?",
      "options": [
        "Vì Android không cho phép giải nén tệp APK đã biên dịch nếu thiếu mã nguồn dự án gốc của nhà phát triển",
        "Vì người sửa không có khóa ký của nhà phát triển nên buộc phải ký lại bằng khóa khác, khiến chứng thư không khớp bản gốc",
        "Vì mọi bản APK bị chỉnh sửa đều tự động mất hết tệp cấu hình và tài nguyên đồ họa trong lúc đóng gói lại",
        "Vì Play Integrity API tự động chặn tuyệt đối tệp APK khởi chạy trên thiết bị mà không cần máy chủ game giải mã hay xử lý"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.2.10, Android yêu cầu mọi APK phải được ký; người sửa không có khóa ký gốc nên bản mod mang chữ ký khác, không thể cài đè cập nhật và có thể bị phát hiện qua kiểm tra chứng thư hoặc Play Integrity API (máy chủ game giải mã và quyết định xử lý).",
      "term": "APK Mod"
    },
    {
      "id": "c3-06",
      "chapter": 3,
      "section": "3.3.1 Khái niệm dịch ngược",
      "difficulty": "co-ban",
      "question": "Khi dịch ngược game Unity, vì sao bản build dùng Mono (.NET/IL) thường dễ phân tích hơn nhiều so với bản biên dịch sang mã máy native (như IL2CPP hoặc C/C++)?",
      "options": [
        "Vì mã .NET/IL luôn giữ nguyên toàn bộ chú thích của lập trình viên và tên biến cục bộ gốc trong tệp phát hành",
        "Vì mã máy native tự động áp dụng mã hóa đối xứng AES-256 cho từng lệnh CPU trước khi nạp vào bộ nhớ RAM",
        "Vì mã .NET/IL giữ lại nhiều thông tin như tên lớp, phương thức, kiểu dữ liệu giúp khôi phục gần với mã C#, còn mã native mất nhiều thông tin hơn",
        "Vì trình biên dịch native luôn nhúng khóa gốc phần cứng của TPM nên không công cụ nào đọc được tệp nhị phân"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.3.1, mức độ mất mát thông tin khi biên dịch phụ thuộc vào công nghệ: mã .NET/IL (Unity Mono) giữ lại nhiều siêu dữ liệu như tên lớp, phương thức, kiểu dữ liệu nên dễ khôi phục mã C# dễ đọc hơn so với mã máy native (C/C++, IL2CPP).",
      "term": "Reverse Engineering"
    },
    {
      "id": "c3-07",
      "chapter": 3,
      "section": "3.3.2 Phân tích tĩnh và phân tích động",
      "difficulty": "co-ban",
      "question": "Đặc điểm nào mô tả đúng ưu điểm và nhược điểm chính của phân tích tĩnh (static analysis) trong dịch ngược phần mềm?",
      "options": [
        "Bao quát được toàn bộ mã kể cả nhánh hiếm chạy và an toàn vì không thực thi mã, nhưng khó xử lý mã làm rối, packing và giá trị lúc chạy",
        "Quan sát trực tiếp hành vi và giá trị biến trong bộ nhớ khi game đang chạy, nhưng không thể kiểm tra cấu trúc tệp hay chuỗi ký tự",
        "Tự động giải nén toàn bộ mã bị mã hóa ngay cả khi chưa chạy chương trình, nhưng đòi hỏi phải gắn trình gỡ lỗi vào tiến trình",
        "Vượt qua hoàn toàn cơ chế chống gỡ lỗi ở thời gian chạy, nhưng chỉ áp dụng được cho mã .NET/IL chứ không dùng được cho mã máy"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.3.2, phân tích tĩnh nghiên cứu chương trình mà không chạy nó nên bao quát toàn bộ mã và an toàn, nhưng gặp khó khăn với mã bị làm rối, mã nén/mã hóa (packing) chỉ giải ra lúc chạy và các giá trị động.",
      "term": "Static Analysis"
    },
    {
      "id": "c3-08",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "van-dung",
      "question": "Theo Luật Sở hữu trí tuệ Việt Nam (văn bản hợp nhất năm 2026) được trình bày tại mục 3.3.7, phát biểu nào sau đây là chính xác?",
      "options": [
        "Luật có điều khoản riêng quy định ngoại lệ cho phép dịch ngược phần mềm để đạt tương thích giống Điều 6 Chỉ thị 2009/24/EC của EU",
        "Sản xuất hoặc chào bán modchip và công cụ crack chỉ vi phạm thỏa thuận người dùng (EULA) chứ không phải xâm phạm quyền tác giả",
        "Chương trình máy tính chỉ được bảo hộ quyền tác giả khi ở dạng mã nguồn, không được bảo hộ dưới dạng mã máy",
        "Cố ý vô hiệu hóa biện pháp công nghệ hữu hiệu hoặc sản xuất, phân phối thương mại sản phẩm nhằm vô hiệu hóa biện pháp đó là xâm phạm quyền tác giả"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.3.7 a) (khoản 4 và khoản 5 Điều 28 Luật SHTT), hành vi cố ý hủy bỏ, làm vô hiệu biện pháp công nghệ hữu hiệu hoặc kinh doanh thiết bị/dịch vụ nhằm vô hiệu hóa biện pháp đó là hành vi xâm phạm quyền tác giả; luật Việt Nam chưa có điều khoản ngoại lệ riêng về dịch ngược vì mục đích tương thích như EU.",
      "term": "Effective Technological Measure"
    },
    {
      "id": "c3-09",
      "chapter": 3,
      "section": "3.4.1 Tổng quan về bảo vệ chống sao chép",
      "difficulty": "co-ban",
      "question": "Trong mô hình đe dọa client không đáng tin cậy (Man-At-The-End - MATE) nêu ở mục 3.4.1, hệ quả nào sau đây là đúng?",
      "options": [
        "Bí mật đặt trong client có thể bị trích xuất, kiểm tra trong client có thể bị bỏ qua và dữ liệu mã hóa cuối cùng phải được giải mã để dùng",
        "Chỉ cần tự thiết kế một thuật toán mật mã bí mật đặt trong client là đủ để ngăn chặn kẻ tấn công dịch ngược và sửa đổi",
        "Sandbox của hệ điều hành trên máy người dùng loại bỏ hoàn toàn khả năng quan sát bộ nhớ và gỡ lỗi tiến trình game",
        "Nếu dùng thuật toán chuẩn theo nguyên lý Kerckhoffs ở phía client, dữ liệu game không cần giải mã vẫn hiển thị trực tiếp được"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.1 a), mô hình MATE dẫn tới ba hệ quả: mọi bí mật trong client đều có thể bị trích xuất, mọi kiểm tra trong client đều có thể bị sửa hoặc bỏ qua, và dữ liệu mã hóa cuối cùng phải được giải mã để game sử dụng.",
      "term": "Man-At-The-End (MATE)"
    },
    {
      "id": "c3-10",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "co-ban",
      "question": "So sánh nào sau đây phân biệt đúng ba cơ chế Hash, HMAC và Chữ ký số trong kiểm tra tính toàn vẹn?",
      "options": [
        "Hash dùng khóa bí mật dùng chung, HMAC dùng cặp khóa bất đối xứng, còn chữ ký số không sử dụng khóa mật mã",
        "Hash và HMAC đều cung cấp khả năng chống chối bỏ mà không cần chia sẻ khóa bí mật cho bên thực hiện xác minh",
        "Hash không dùng khóa và chỉ phát hiện thay đổi; HMAC dùng khóa bí mật dùng chung để xác thực; chữ ký số dùng cặp khóa bất đối xứng không cần đưa khóa bí mật cho bên xác minh",
        "Code Signing là một thuật toán mật mã độc lập giúp chứng minh phần mềm hoàn toàn an toàn và không có lỗ hổng"
      ],
      "answer": 2,
      "explanation": "Theo bảng tổng hợp tại mục 3.4.2.3 và mục 3.4.2.5, Hash không có khóa chỉ phát hiện thay đổi, HMAC dùng khóa bí mật dùng chung cung cấp toàn vẹn và xác thực, còn chữ ký số dùng cặp khóa bất đối xứng cho phép xác minh nguồn mà không lộ khóa bí mật.",
      "term": "Code Signing"
    },
    {
      "id": "c3-11",
      "chapter": 3,
      "section": "3.4.2.7 Giới hạn của kiểm tra tính toàn vẹn",
      "difficulty": "van-dung",
      "question": "Một game lưu giá trị băm SHA-256 của tệp cấu hình vào tệp manifest đặt ngay trong thư mục cài đặt ở máy người chơi để phát hiện gian lận. Vì sao cách làm này vẫn dễ bị vượt qua?",
      "options": [
        "Vì hàm băm SHA-256 chỉ phát hiện lỗi truyền tải ngẫu nhiên giống CRC/checksum chứ không phát hiện được sửa đổi cố ý",
        "Vì Hash không tự xác minh nguồn gốc; kẻ tấn công có thể sửa cả tệp cấu hình lẫn giá trị băm trong manifest hoặc vá bỏ đoạn mã kiểm tra trên client",
        "Vì giá trị đầu ra của SHA-256 thay đổi độ dài theo kích thước tệp cấu hình nên không thể so sánh trực tiếp",
        "Vì muốn tính lại giá trị băm SHA-256 ở máy người dùng thì hệ thống bắt buộc phải lưu khóa bí mật trong tệp thực thi"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.2.7 và bảng so sánh ở mục 3.4.5 e), hàm băm chỉ phát hiện thay đổi khi giá trị mong đợi được bảo vệ; nếu kẻ tấn công sửa được cả manifest hoặc sửa chính mã kiểm tra ở client thì cơ chế băm trở nên vô dụng.",
      "term": "Integrity Verification"
    },
    {
      "id": "c3-12",
      "chapter": 3,
      "section": "3.4.3 Mã hóa và bảo vệ dữ liệu",
      "difficulty": "van-dung",
      "question": "Khi mã hóa dữ liệu lưu trữ cục bộ như tệp save game bằng AES, vì sao nên dùng chế độ AEAD (như AES-GCM) thay vì mã hóa đơn thuần hoặc chế độ ECB?",
      "options": [
        "Vì AEAD sử dụng cặp khóa bất đối xứng giống RSA nên loại bỏ hoàn toàn bài toán bảo vệ khóa bí mật",
        "Vì chế độ ECB có tốc độ mã hóa rất chậm so với mã hóa bất đối xứng và không chạy được trên khối 128 bit",
        "Vì AEAD cho phép game đọc trực tiếp bản rõ của tệp save mà không cần thực hiện thao tác giải mã",
        "Vì mã hóa đơn thuần không bảo đảm toàn vẹn, chế độ ECB làm lộ mẫu lặp, còn AEAD bảo đảm đồng thời cả bí mật và toàn vẹn"
      ],
      "answer": 3,
      "explanation": "Theo ghi nhớ mục 3.4.3 và bảng thuật ngữ Chương 3, mã hóa đơn thuần không bảo đảm tính toàn vẹn và chế độ ECB làm lộ mẫu lặp nên cần tránh; AEAD (như AES-GCM, ChaCha20-Poly1305) cung cấp đồng thời tính bí mật và toàn vẹn.",
      "term": "AEAD"
    },
    {
      "id": "c3-13",
      "chapter": 3,
      "section": "3.4.3.3 Mã hóa dữ liệu khi truyền tải",
      "difficulty": "van-dung",
      "question": "Một game trực tuyến đã áp dụng TLS 1.3 cho toàn bộ kết nối API giữa client và máy chủ. Nhận định nào sau đây phản ánh đúng phạm vi và giới hạn của TLS?",
      "options": [
        "TLS bảo vệ dữ liệu đang truyền trước bên trung gian, nhưng không bảo vệ dữ liệu sau khi đến đích và không ngăn người chơi xem lưu lượng của chính mình",
        "TLS đảm bảo tuyệt đối người chơi không thể dùng công cụ bắt gói tin hay quan sát dữ liệu sau khi giải mã trên thiết bị của họ",
        "Theo RFC 8996, các game di động nên chuyển về TLS 1.0 hoặc TLS 1.1 để đạt độ tương thích tối đa và giảm tải CPU",
        "TLS chỉ sử dụng thuật toán mã hóa bất đối xứng cho toàn bộ luồng dữ liệu game để đạt hiệu năng cao nhất"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.3.3 và phần ghi nhớ mục 3.4.3, TLS 1.3 (RFC 8446, cập nhật bởi RFC 9846) bảo vệ dữ liệu khi truyền tải, nhưng không bảo vệ dữ liệu sau khi đến đích và không ngăn người chơi xem lưu lượng của chính mình.",
      "term": "Encryption in Transit"
    },
    {
      "id": "c3-14",
      "chapter": 3,
      "section": "3.4.3.4 Quản lý khóa",
      "difficulty": "co-ban",
      "question": "Theo nguyên tắc quản lý khóa dựa trên NIST SP 800-57 được nêu ở mục 3.4.3.4, thực hành nào sau đây là đúng?",
      "options": [
        "Nhúng cứng (hard-code) khóa AES vào tệp thực thi client và lưu chung cùng tệp dữ liệu đã mã hóa để giảm lỗi truy xuất",
        "Dùng trực tiếp mật khẩu của người dùng hoặc kết quả một lần băm đơn giản làm khóa mã hóa mà không cần thêm muối (salt)",
        "Sinh khóa bằng bộ sinh số ngẫu nhiên an toàn mật mã, dùng hàm dẫn xuất khóa (KDF) có muối khi dẫn xuất từ mật khẩu và quản lý trọn vòng đời khóa",
        "Chỉ cần chọn thuật toán AES-256 đạt chuẩn FIPS 197 là đủ an toàn mà không cần quan tâm đến phân phối hay thu hồi khóa"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.4.3.4 và 3.4.3.5, an toàn mã hóa phụ thuộc vào thuật toán mạnh kết hợp quản lý khóa xuyên suốt vòng đời: sinh khóa an toàn mật mã, dùng KDF có muối khi dẫn xuất từ mật khẩu, không hard-code khóa và tách khóa khỏi dữ liệu.",
      "term": "Key Management"
    },
    {
      "id": "c3-15",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "co-ban",
      "question": "Thứ tự áp dụng chung của các kỹ thuật bảo vệ mã chương trình và bản chất của kỹ thuật đóng gói mã thực thi (packing) là gì?",
      "options": [
        "Áp dụng anti-debugging trước khi biên dịch, sau đó dùng packing để ngăn vĩnh viễn mã thực thi xuất hiện trong RAM lúc chạy",
        "Mã game qua obfuscation rồi packing thành tệp phát hành, khi chạy có anti-debugging và anti-tampering; packing cản phân tích tĩnh nhưng vẫn phải khôi phục mã trong bộ nhớ khi chạy",
        "Packing là kỹ thuật gom ảnh và âm thanh vào tệp .pak để chống trích xuất tài nguyên mà không tác động đến mã thực thi",
        "Obfuscation và packing giúp biến việc dịch ngược trở nên bất khả thi tuyệt đối và không làm ảnh hưởng đến thời gian tải hay FPS"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.4.5 và phần ghi nhớ mục 3.4.4, trình tự áp dụng là mã game -> obfuscation -> packing -> tệp phát hành -> khi chạy được bảo vệ bởi anti-debugging và anti-tampering; packing cản phân tích tĩnh nhưng mã vẫn phải xuất hiện trong bộ nhớ lúc chạy.",
      "term": "Packing"
    },
    {
      "id": "c3-16",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "van-dung",
      "question": "Nhận định nào sau đây phân biệt chính xác nhất giữa chống gỡ lỗi (anti-debugging) và chống can thiệp (anti-tampering)?",
      "options": [
        "Anti-debugging chỉ hoạt động ở bước phân tích tĩnh, còn anti-tampering chỉ mã hóa gói tin giữa client và máy chủ",
        "Anti-debugging trả lời câu hỏi 'mã có bị sửa không?', còn anti-tampering trả lời câu hỏi 'chương trình có đang bị quan sát không?'",
        "Anti-tampering bảo đảm an toàn tuyệt đối vì bản thân đoạn mã kiểm tra toàn vẹn lúc chạy không thể bị kẻ tấn công chỉnh sửa",
        "Anti-debugging hỏi 'có đang bị quan sát không?' (gồm preventive và reactive), còn anti-tampering hỏi 'có bị sửa không?' và cần kiểm tra đan xen"
      ],
      "answer": 3,
      "explanation": "Theo phần ghi nhớ mục 3.4.4, anti-debugging hỏi 'có đang bị quan sát không?' với hai hướng preventive và reactive để cản phân tích động, còn anti-tampering hỏi 'có bị sửa không?' và cần kiểm tra đan xen vì chính mã kiểm tra cũng có thể bị sửa.",
      "term": "Anti-tampering"
    },
    {
      "id": "c3-17",
      "chapter": 3,
      "section": "3.4.5 Bảo vệ tài sản nội dung game",
      "difficulty": "tinh-huong",
      "question": "Một nhóm phát triển đưa bản đồ DLC chưa phát hành vào tệp gói .pak của bản cập nhật hiện tại mà không mã hóa, vì tin rằng đóng gói .pak đã bảo mật nội dung. Đánh giá nào đúng theo mục 3.4.5?",
      "options": [
        "Hợp lý vì đóng gói tài sản (packaging) trực tiếp cung cấp cả tính bí mật lẫn tính toàn vẹn cho nội dung bên trong",
        "Không an toàn vì đóng gói chỉ gom nhóm và nén chứ không tạo tính bí mật; tài sản chưa phát hành không nên gửi xuống client trước, hoặc phải mã hóa và chỉ cấp khóa khi phát hành",
        "Nên khắc phục bằng cách áp dụng cùng một mức mã hóa nặng nhất cho toàn bộ tài sản kể cả biểu tượng UI để tránh phân loại",
        "Chỉ cần tạo dấu vân tay nội dung (fingerprint) cho bản đồ DLC là sẽ ngăn được người chơi giải nén tệp .pak xem trước"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.5 b) và c), đóng gói (packaging) không trực tiếp cung cấp bí mật hay toàn vẹn; tài sản nhạy cảm hoặc chưa phát hành tốt nhất không gửi xuống client trước thời điểm cần, nếu buộc phải gửi thì mã hóa với khóa chỉ cấp khi phát hành.",
      "term": "Asset Classification"
    },
    {
      "id": "c3-18",
      "chapter": 3,
      "section": "3.4.5 Bảo vệ tài sản nội dung game",
      "difficulty": "co-ban",
      "question": "Điểm khác biệt cốt lõi giữa Thủy vân số (Digital Watermark) và Dấu vân tay nội dung (Content Fingerprint) là gì?",
      "options": [
        "Thủy vân nhúng thông tin nhận dạng vào tài sản trước khi phân phối và truy vết được người nhận; dấu vân tay trích xuất đặc trưng vốn có mà không sửa tài sản nhưng không chỉ ra cá nhân làm rò rỉ",
        "Thủy vân trích xuất đặc trưng sẵn có của nội dung ở bất kỳ thời điểm nào mà không sửa tệp; dấu vân tay phải nhúng mã chủ sở hữu trước khi phát hành",
        "Cả thủy vân số và dấu vân tay nội dung đều là thuật toán mã hóa khóa đối xứng nhằm ngăn người chơi mở tệp tài nguyên",
        "Dấu vân tay nội dung giúp xác định chính xác từng người nhận làm lộ bản build, còn thủy vân số không thể chứa mã phân phối"
      ],
      "answer": 0,
      "explanation": "Theo bảng phân biệt tại mục 3.4.5 h), thủy vân thay đổi tài sản ở mức nhất định để nhúng Owner ID/Distribution ID trước khi phân phối giúp truy vết nguồn rò rỉ, còn dấu vân tay trích xuất đặc trưng mà không sửa tài sản nên không chỉ ra người dùng cụ thể làm rò rỉ.",
      "term": "Digital Watermark"
    },
    {
      "id": "c3-19",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "co-ban",
      "question": "Trong hệ thống kiểm soát quyền sử dụng (mục 3.4.6), cách phân biệt đúng giữa xác minh license, kích hoạt sản phẩm và hai loại giới hạn là gì?",
      "options": [
        "Xác minh license xác định thiết bị được phép dùng, còn kích hoạt sản phẩm chỉ kiểm tra cấu trúc chuỗi ký tự của product key",
        "Giới hạn thiết bị quy định số máy được chơi cùng lúc, còn giới hạn đồng thời quy định tổng số máy từng đăng ký kích hoạt",
        "Hệ thống license nhằm ngăn tuyệt đối việc sao chép thư mục tệp cài đặt game sang máy khác thay vì tách biệt quyền sử dụng",
        "Xác minh license kiểm tra license có hợp lệ không, kích hoạt sản phẩm kiểm tra được dùng trên thiết bị nào; giới hạn thiết bị là số máy đăng ký, còn giới hạn đồng thời là số máy dùng cùng lúc"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.6 c) và d), License Verification trả lời 'license này có hợp lệ không?', Product Activation trả lời 'được phép dùng trên thiết bị nào?'; device limit là số thiết bị đăng ký, còn concurrent limit là số thiết bị dùng cùng một lúc.",
      "term": "Product Activation"
    },
    {
      "id": "c3-20",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "van-dung",
      "question": "Vì sao game hiện đại sử dụng dịch vụ quyền hưởng (Entitlement) tập trung với mô hình E = (Subject, Resource, Right, Conditions) thay vì cấp product key riêng cho từng DLC hay gói vật phẩm?",
      "options": [
        "Vì entitlement được lưu hoàn toàn ở dạng biến cục bộ trên máy client nên không cần kết nối tài khoản hay máy chủ",
        "Vì license key tham chiếu (opaque key) không thể liên kết với bản ghi cơ sở dữ liệu ở phía nhà phát hành",
        "Vì khi game bán nhiều nội dung rời (DLC, Season Pass, nhân vật, gói đăng ký), dùng key riêng sẽ mất khả năng quản lý; entitlement gom tất cả về quyền theo tài khoản để truy vấn tập trung",
        "Vì mô hình bộ bốn E chỉ mô tả thông số phần cứng thiết bị nhằm thay thế hoàn toàn bước xác thực đăng nhập tài khoản"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.4.6 f), game hiện đại có nhiều loại nội dung bổ sung nên nếu mỗi nội dung dùng một product key riêng sẽ khó quản lý; entitlement đưa tất cả về quyền trong tài khoản để game truy vấn tập trung theo cấu trúc (Subject, Resource, Right, Conditions).",
      "term": "Entitlement"
    },
    {
      "id": "c3-21",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "co-ban",
      "question": "Theo nguyên tắc Thẩm quyền của máy chủ (Server Authority) tại mục 3.4.7, luồng xử lý nào sau đây là an toàn khi người chơi mua kiếm trong game?",
      "options": [
        "Client tự kiểm tra số vàng, trừ vàng, thêm kiếm vào túi đồ rồi gửi trạng thái mới lên máy chủ lưu lại",
        "Client chỉ gửi yêu cầu mua kiếm; server tự đọc số vàng và giá kiếm từ dữ liệu của server, kiểm tra điều kiện, cập nhật rồi gửi trạng thái mới về client",
        "Client băm giá trị số vàng mới bằng SHA-256 và gửi kèm userId do client tự khai báo để máy chủ tin tưởng cập nhật",
        "Server giao toàn bộ tính toán luật chơi và số dư tiền tệ cho client để giảm độ trễ, còn server chỉ phụ trách dựng hình"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.7 b) (Ví dụ 1 - Tiền trong game), server là nguồn sự thật cuối cùng: client chỉ gửi yêu cầu hành động, còn server đọc dữ liệu của chính mình để kiểm tra điều kiện, áp dụng luật chơi, cập nhật trạng thái và gửi kết quả về client.",
      "term": "Server Authority"
    },
    {
      "id": "c3-22",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "tinh-huong",
      "question": "Trong một game trực tuyến, kẻ tấn công bắt được gói tin yêu cầu PurchaseItem() hợp lệ rồi gửi lặp lại yêu cầu đó 100 lần và nhận được 100 vật phẩm. Đây là dạng tấn công nào và cần xử lý theo hướng nào ở mục 3.4.7?",
      "options": [
        "Tấn công phát lại (Replay Attack); cần bổ sung cơ chế truyền thông an toàn, kiểm soát phiên/giao dịch và chuỗi kiểm tra 5 bước phía server",
        "Tấn công trích xuất tài sản (Asset Ripping); cần đóng gói toàn bộ mô hình vật phẩm vào tệp .pak và nhúng thủy vân số",
        "Tấn công hạ cấp phiên bản (Downgrade Attack); cần gắn bộ đếm phiên bản eFuse trên máy khách để chặn gói tin cũ",
        "Tấn công giả lập phần cứng; cần tắt mã hóa TLS 1.3 trên đường truyền để máy chủ kiểm tra trực tiếp văn bản rõ"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.7 e) và bảng thuật ngữ Chương 3, gửi lại yêu cầu hợp lệ đã bắt được để thu lợi lặp lại là tấn công phát lại (Replay Attack); máy chủ cần kiểm soát giao dịch/phiên kết hợp kiểm tra đầy đủ chuỗi 5 bước từ Input Validation đến Game Rule Check.",
      "term": "Replay Attack"
    },
    {
      "id": "c3-23",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "tinh-huong",
      "question": "Một studio game di động nhỏ đặt trực tiếp khóa dịch vụ đám mây có quyền ghi cơ sở dữ liệu vào ứng dụng client để tăng tốc độ phát triển. Rủi ro lớn nhất và kiến trúc đúng theo mục 3.4.7 f) là gì?",
      "options": [
        "Rủi ro duy nhất là tăng chi phí băng thông; chỉ cần nén tệp thực thi bằng UPX là khóa ghi cơ sở dữ liệu sẽ an toàn",
        "Client sẽ không kết nối được tới dịch vụ đám mây; nên chuyển toàn bộ dữ liệu tài khoản sang lưu cục bộ không mã hóa trên điện thoại",
        "Kẻ tấn công có thể trích xuất khóa để ghi dữ liệu tùy ý; nguyên tắc đúng là client không bao giờ truy cập trực tiếp CSDL mà phải gửi hành động qua API Gateway/Proxy tới game server",
        "Cơ sở dữ liệu đám mây tự động chặn mọi truy cập từ client không có TPM; chỉ cần bật thêm quyền đọc công khai cho ứng dụng"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.4.7 f), client không bao giờ được truy cập trực tiếp cơ sở dữ liệu vì kẻ tấn công có thể trích xuất thông tin kết nối hoặc khóa ghi nằm trong client; mọi yêu cầu phải đi qua API Gateway/Proxy phòng thủ tới game server.",
      "term": "API Gateway / Defensive Proxy"
    },
    {
      "id": "c3-24",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "van-dung",
      "question": "Về chip TPM 2.0 (ISO/IEC 11889:2015) trong bảo vệ game trên PC tại mục 3.4.8, nhận định nào sau đây là đúng?",
      "options": [
        "TPM trực tiếp chạy toàn bộ mã chương trình game bên trong chip nên người dùng PC không thể quan sát hay sửa RAM",
        "TPM xuất trực tiếp khóa bí mật dạng bản rõ ra cho tiến trình game để game tự thực hiện phép ký và giải mã",
        "Khi chứng thực từ xa (remote attestation), TPM dùng trực tiếp khóa chứng thực gốc (EK) để ký toàn bộ tệp tài sản game",
        "TPM giữ khóa không rời chip ở dạng rõ, đo khởi động vào PCR, hỗ trợ sealing và dùng AK (do EK chứng nhận) khi chứng thực từ xa, nhưng không chạy game hộ CPU/RAM"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.8 a) và b), TPM lưu khóa an toàn, ghi đo lường vào PCR, niêm phong dữ liệu (sealing) và dùng Attestation Key (AK) được Endorsement Key (EK) chứng nhận để ký đo lường; tuy nhiên trên PC game vẫn chạy trong CPU/RAM do người dùng kiểm soát.",
      "term": "TPM (Trusted Platform Module)"
    },
    {
      "id": "c3-25",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "van-dung",
      "question": "Vì sao một hệ máy console đã có Khởi động an toàn (Secure Boot) kiểm tra chữ ký từ khóa gốc phần cứng vẫn cần thêm cơ chế Chống hạ cấp (Anti-Rollback)?",
      "options": [
        "Vì Secure Boot chỉ kiểm tra phương tiện đĩa vật lý mà không xác minh chữ ký của bootloader và hệ điều hành",
        "Vì phiên bản firmware cũ có lỗ hổng vẫn mang chữ ký hợp lệ của nhà sản xuất, nên cần bộ đếm phiên bản chỉ tăng không giảm (như eFuse) để từ chối bản thấp hơn",
        "Vì cơ chế Anti-Rollback giúp vá trực tiếp các lỗ hổng nằm trong ROM khởi động phần cứng đã xuất xưởng bằng bản cập nhật phần mềm",
        "Vì Secure Boot gây giảm FPS nghiêm trọng khi chơi game nên Anti-Rollback được dùng để thay thế hoàn toàn chuỗi tin cậy"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.8 e), kiểm tra chữ ký đơn thuần của Secure Boot không phát hiện được việc kẻ tấn công hạ cấp về firmware cũ có lỗ hổng vì bản cũ vẫn có chữ ký hợp lệ; Anti-Rollback dùng bộ đếm phiên bản an toàn (thường bằng eFuse) để từ chối phiên bản nhỏ hơn.",
      "term": "Anti-Rollback"
    },
    {
      "id": "c3-26",
      "chapter": 3,
      "section": "3.5.1 Defense in Depth và 3.5.2 Chiến lược theo đối tượng",
      "difficulty": "tinh-huong",
      "question": "Một nhóm lập trình đặt ba hàm kiểm tra bản quyền khác nhau ở client nhưng cả ba đều đọc chung một biến cờ isLicensed, đồng thời áp dụng ảo hóa mã (code virtualization) cho cả vòng lặp chạy mỗi khung hình (frame). Thiết kế này mắc hai lỗi nào?",
      "options": [
        "Các lớp dựa chung một biến không độc lập (không đạt Defense in Depth), và đặt bảo vệ nặng trong vòng lặp mỗi khung hình làm giảm hiệu năng của người mua hợp pháp",
        "Ảo hóa mã chỉ áp dụng cho tài sản đồ họa, còn biến isLicensed bắt buộc phải lưu công khai trong tệp cấu hình để tăng tốc độ đọc",
        "Defense in Depth yêu cầu chỉ dùng một điểm kiểm tra duy nhất ở client và phải gọi điểm kiểm tra đó liên tục trong từng khung hình",
        "Chỉ cần đổi tên biến isLicensed bằng công cụ làm rối mã là ba hàm trên sẽ trở thành ba lớp bảo vệ hoàn toàn độc lập với nhau"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.5.1, 3.5.2 b) và phần ghi nhớ mục 3.5, các lớp dựa chung một biến không phải là phòng thủ nhiều lớp độc lập, và không được đặt mã bảo vệ nặng như ảo hóa mã trong vòng lặp chạy mỗi khung hình vì làm giảm hiệu năng của người mua hợp pháp.",
      "term": "Defense in Depth"
    },
    {
      "id": "c3-27",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "tinh-huong",
      "question": "Một studio gửi bản review build cho 20 nhà báo trước ngày ra mắt nhưng bản dựng bị rò rỉ lên mạng. Để cải thiện cho giai đoạn tiền phát hành và giai đoạn vận hành ở dự án kế tiếp, nhóm nên áp dụng cặp giải pháp nào theo mục 3.5.3?",
      "options": [
        "Chỉ tích hợp DRM vào ngày phát hành cuối cùng và mở quyền truy cập toàn bộ kho mã nguồn, khóa ký cho mọi nhân viên để làm việc nhanh hơn",
        "Dùng cùng một tệp build giống hệt nhau cho cả 20 nhà báo và chỉ tạo dấu vân tay nội dung (fingerprint) nhằm truy ra đúng người làm lộ",
        "Gắn mã định danh build/thủy vân riêng theo từng người nhận kèm tài khoản giới hạn thời hạn; đồng thời thiết kế sẵn chu trình Protect-Detect-React-Recover cho vận hành",
        "Giữ vĩnh viễn yêu cầu kích hoạt trực tuyến kể cả khi đóng cửa máy chủ ở giai đoạn kết thúc vòng đời để ngăn chặn các bản sao cũ"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.5.3 b) và d), giai đoạn tiền phát hành nên gắn mã build duy nhất/thủy vân theo người nhận kèm tài khoản giới hạn và thời hạn để truy vết, răn đe; giai đoạn vận hành cần thiết kế sẵn chu trình Protect - Detect - React - Recover (cập nhật bắt buộc, thu hồi và xoay vòng khóa/token).",
      "term": "Protect-Detect-React-Recover"
    },
    {
      "id": "c3-28",
      "chapter": 3,
      "section": "3.5.5 Giới hạn và đánh giá các biện pháp bảo vệ",
      "difficulty": "tinh-huong",
      "question": "Game A bị crack sau 1 ngày phát hành, còn Game B bị crack sau 60 ngày với chi phí triển khai bảo vệ hợp lý, trong khi phần lớn doanh thu nằm ở 30 ngày đầu. Theo mục 3.5.5, đánh giá nào là phù hợp nhất?",
      "options": [
        "Cả Game A và Game B đều thất bại hoàn toàn như nhau vì cuối cùng cơ chế chống sao chép đều bị vượt qua",
        "Game B bắt buộc phải giữ lớp chống can thiệp thương mại vĩnh viễn dù cửa sổ bán hàng chính đã qua và vẫn tốn phí bản quyền",
        "Tiêu chí duy nhất để đánh giá DRM là 'đã bị crack hay chưa', không cần xét tới trải nghiệm người dùng hay chi phí hỗ trợ",
        "Bảo vệ của Game B đã đạt mục tiêu kinh doanh vì thời gian đến khi bị phá (Time-to-crack) vượt cửa sổ bán hàng chính; hiệu quả cần đánh giá theo lợi ích ròng"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.5.3 c) và 3.5.5 b), không đánh giá DRM chỉ bằng 'đã bị crack hay chưa' mà cần dùng chỉ số Time-to-crack gắn với cửa sổ bán hàng chính và tính lợi ích ròng (doanh thu được bảo vệ trừ chi phí bảo vệ và chi phí phiền hà cho người dùng).",
      "term": "Time-to-crack"
    },
    {
      "id": "c3-29",
      "chapter": 3,
      "section": "3.6.1 Game PC offline bị crack ngay ngày đầu phát hành",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống 3.6.1, Studio X phát hành game PC chơi đơn offline hoàn toàn trên Steam, chỉ dùng API kiểm tra sở hữu phía client khi khởi động và Steam DRM wrapper, nên bị crack ngay ngày đầu. Phân tích nguyên nhân và hướng cải thiện thực tế nào phù hợp nhất với Chương 3?",
      "options": [
        "Nguyên nhân là thiếu mã hóa TLS 1.3; lần sau chỉ cần bắt buộc kết nối HTTPS nhưng giữ nguyên một biến kiểm tra sở hữu duy nhất trên client",
        "Nguyên nhân là toàn bộ game và điểm kiểm tra đơn lẻ đều nằm trên client không đáng tin cậy nên dễ bị vá hoặc giả lập; lần sau cần phòng thủ nhiều lớp để trì hoãn crack trong cửa sổ bán hàng đầu và tăng giá trị dịch vụ hợp pháp nhưng vẫn cân bằng chi phí, trải nghiệm người mua",
        "Nguyên nhân là Steam không hỗ trợ ký mã phần mềm; lần sau chỉ cần lưu giá trị băm SHA-256 của tệp thực thi ngay cạnh tệp game",
        "Nguyên nhân là PC thiếu bộ đếm eFuse; lần sau cần tự phát minh thuật toán mật mã đóng nguồn để chống dịch ngược tuyệt đối"
      ],
      "answer": 1,
      "explanation": "Theo tình huống 3.6.1 cùng các nguyên tắc ở mục 3.4.1, 3.5.1 và 3.5.5, đặt toàn bộ game và điểm kiểm tra đơn lẻ ở client không đáng tin cậy khiến bản crack xuất hiện rất nhanh; giải pháp thực tế là phòng thủ nhiều lớp để trì hoãn crack trong cửa sổ doanh thu chính kết hợp nâng giá trị bản quyền (cập nhật, lưu đám mây, cộng đồng) và cân bằng hiệu năng, UX, chi phí.",
      "term": "Steam DRM Wrapper"
    },
    {
      "id": "c3-30",
      "chapter": 3,
      "section": "3.6.2 Game mobile Unity bị sửa coin phía client",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống 3.6.2 về game di động Unity Android bị sửa số coin phía client (liên hệ mục 3.2.10, 3.3.1 và 3.4.7), bộ giải pháp căn bản và hiệu quả nhất là gì?",
      "options": [
        "Chuyển quản lý số coin và xác thực giao dịch sang máy chủ có thẩm quyền (Server Authority), kết hợp biên dịch IL2CPP, làm rối/chống can thiệp và kiểm tra chữ ký/toàn vẹn APK phía server (như Play Integrity API)",
        "Giữ toàn bộ biến số coin trên bộ nhớ máy người chơi nhưng đổi tên tệp lưu cục bộ và nén lại gói APK bằng định dạng nén khác",
        "Chỉ kiểm tra chứng thư ký ngay bên trong mã C# phía client và mặc định tin tưởng số dư coin do ứng dụng di động gửi lên",
        "Yêu cầu người chơi nhập lại chuỗi product key 20 ký tự ở chế độ offline mỗi lần thay đổi số coin trong màn chơi"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.2.10, 3.3.1, 3.4.7 và 3.6.2, logic tài nguyên như coin đặt hoàn toàn ở client rất dễ bị dịch ngược và sửa đổi (APK mod/sửa bộ nhớ); cần áp dụng Server Authority kết hợp tăng chi phí dịch ngược (IL2CPP, làm rối, chống can thiệp) và xác minh chữ ký/toàn vẹn ứng dụng ở phía server.",
      "term": "Client-side Logic Vulnerability"
    },
    {
      "id": "c3-31",
      "chapter": 3,
      "section": "3.1.1 Khái niệm sao chép trái phép",
      "difficulty": "co-ban",
      "question": "Theo Luật Sở hữu trí tuệ Việt Nam được trình bày tại mục 3.1.1, vì sao hành vi sao chép trái phép một trò chơi điện tử có thể đồng thời xâm phạm nhiều quyền khác nhau?",
      "options": [
        "Vì thuật ngữ piracy trong tiếng Anh đồng nhất tuyệt đối với tội danh xâm phạm nhãn hiệu thương mại",
        "Vì game là tập hợp nhiều đối tượng được bảo hộ: mã nguồn và mã máy như tác phẩm văn học (Điều 22), đồ họa/âm nhạc/cắt cảnh (Điều 14), còn tên và logo thường bảo hộ dạng nhãn hiệu",
        "Vì chương trình máy tính chỉ được bảo hộ khi còn ở dạng mã nguồn, còn tệp thực thi mã máy được bảo hộ độc lập bằng bằng sáng chế",
        "Vì mọi yếu tố của game từ luật chơi, ý tưởng cốt truyện đến công cụ phần cứng đều được gộp chung vào một loại hình tác phẩm điện ảnh"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.1.1, game là tập hợp nhiều đối tượng được pháp luật bảo hộ: chương trình máy tính (cả mã nguồn và mã máy) được bảo hộ như tác phẩm văn học theo khoản 1 Điều 22, đồ họa/âm nhạc/cắt cảnh/sưu tập dữ liệu theo Điều 14, còn tên game và logo thường được bảo hộ dưới dạng nhãn hiệu.",
      "term": "Piracy"
    },
    {
      "id": "c3-32",
      "chapter": 3,
      "section": "3.1.2 Phân biệt sao chép, bẻ khóa và phân phối lậu",
      "difficulty": "co-ban",
      "question": "Theo bảng phân biệt tại mục 3.1.2, sự khác nhau về bản chất và đối tượng bị tác động trực tiếp giữa 'sao chép trái phép' và 'phân phối lậu' là gì?",
      "options": [
        "Sao chép trái phép tạo thêm bản sao dữ liệu ngoài phạm vi license (tác động vào bản sao dữ liệu); phân phối lậu đưa bản sao đến người khác qua mạng hoặc vật lý (tác động vào thị trường và doanh thu)",
        "Sao chép trái phép dùng kỹ thuật dịch ngược để vô hiệu hóa kiểm tra đĩa; phân phối lậu là tạo ảnh đĩa ISO để lưu trữ cá nhân trên ổ cứng",
        "Sao chép trái phép chỉ xảy ra qua mạng torrent và kho APK không chính thức; phân phối lậu chỉ xảy ra khi chép thư mục game bằng USB",
        "Sao chép trái phép tác động trực tiếp vào cơ chế bảo vệ kỹ thuật; phân phối lậu chỉ tác động vào phần cứng của máy chơi game"
      ],
      "answer": 0,
      "explanation": "Theo bảng tại mục 3.1.2, sao chép trái phép (unauthorized copying) tạo thêm bản sao dữ liệu ngoài phạm vi license và tác động trực tiếp vào bản sao dữ liệu; phân phối lậu (illegal distribution) đưa bản sao (thường đã bẻ khóa) đến người khác qua torrent, diễn đàn, kho APK lậu hay đĩa lậu, tác động trực tiếp vào thị trường và doanh thu.",
      "term": "Illegal Distribution"
    },
    {
      "id": "c3-33",
      "chapter": 3,
      "section": "3.1.4 Tác hại của sao chép trái phép",
      "difficulty": "co-ban",
      "question": "Theo mục 3.1.4, tác hại kinh tế của sao chép trái phép đối với nhà phát triển và nhà phát hành biểu hiện như thế nào trên các mô hình game khác nhau?",
      "options": [
        "Chỉ ảnh hưởng đến game bán đĩa vật lý truyền thống và hoàn toàn không tác động đến game miễn phí có mua trong ứng dụng",
        "Chỉ làm giảm doanh số ở giai đoạn kết thúc vòng đời sau vài năm phát hành, còn các tuần đầu hầu như không bị ảnh hưởng",
        "Chỉ phát sinh khi mã nguồn máy chủ bị đánh cắp hoàn toàn, còn bản mod mở khóa vật phẩm không gây thất thoát nguồn thu",
        "Giảm doanh số bản quyền đặc biệt trong những tuần đầu; bản mod mở khóa vật phẩm làm mất nguồn thu trực tiếp ở game có mua trong ứng dụng; máy chủ lậu chiếm người chơi và doanh thu của máy chủ chính thức"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.1.4, tác hại kinh tế thể hiện ở cả ba khía cạnh: giảm doanh số bán bản quyền (đặc biệt các tuần đầu sau phát hành), mất nguồn thu trực tiếp do bản mod mở khóa vật phẩm ở game có mua trong ứng dụng, và máy chủ lậu chiếm người chơi cùng doanh thu của máy chủ chính thức.",
      "term": "Economic Impact of Piracy"
    },
    {
      "id": "c3-34",
      "chapter": 3,
      "section": "3.2.8 Trích xuất tài sản (asset ripping)",
      "difficulty": "co-ban",
      "question": "Theo mục 3.2.8, khi xem xét hành vi trích xuất tài sản game (asset ripping), nhận định nào về ranh giới vi phạm và nhóm biện pháp bảo vệ liên quan là đúng?",
      "options": [
        "Mọi hành vi xem tài nguyên trong tệp gói đều bị cấm tuyệt đối kể cả trong học tập, và biện pháp duy nhất là dùng trình bảo vệ phần cứng TPM",
        "Việc tái sử dụng thương mại tài nguyên của người khác không xâm phạm quyền tác giả nếu không sao chép kèm mã nguồn thực thi của game",
        "Cần phân biệt xem, phân tích phục vụ học tập/nghiên cứu với tái sử dụng thương mại xâm phạm quyền tác giả; biện pháp liên quan gồm phân loại, đóng gói, mã hóa, kiểm tra toàn vẹn và thủy vân/dấu vân tay",
        "Trích xuất tài sản chỉ có thể bị ngăn chặn bằng cách đăng ký nhãn hiệu cho tên game và tắt hoàn toàn kết nối mạng trực tuyến"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.2.8, cần phân biệt việc xem, phân tích tài nguyên trong khuôn khổ học tập, nghiên cứu với việc sử dụng lại thương mại (xâm phạm quyền tác giả tác phẩm mỹ thuật, âm nhạc...); nhóm biện pháp liên quan nằm ở mục 3.4.5 gồm phân loại tài sản, đóng gói, mã hóa, toàn vẹn và watermark/fingerprint.",
      "term": "Asset Ripping"
    },
    {
      "id": "c3-35",
      "chapter": 3,
      "section": "3.2.10 Sửa và đóng gói lại APK (APK mod)",
      "difficulty": "van-dung",
      "question": "Khi tích hợp Google Play Integrity API cho game Android (mục 3.2.10), bộ ba kết quả PLAY_RECOGNIZED, LICENSED và MEETS_DEVICE_INTEGRITY lần lượt xác nhận điều gì và bên nào phải xử lý kết quả này?",
      "options": [
        "Ứng dụng và chứng thư khớp bản Google Play phân phối; tài khoản có quyền sử dụng ứng dụng; thiết bị Android được chứng nhận; máy chủ game phải tự giải mã, kiểm tra và quyết định xử lý",
        "Tệp APK đã được mã hóa AES; người dùng đã thanh toán mua vật phẩm; máy có chip TPM 2.0; ứng dụng client tự giải mã và quyết định cho qua",
        "Mã nguồn dự án chưa bị rò rỉ; khóa ký v3 đã được xoay vòng; thiết bị chưa cài trình duyệt web; cửa hàng Google Play tự sửa lại tệp APK",
        "Bản mod được phép cài đè lên ứng dụng gốc; chế độ offline đã bị tắt; kết nối đang dùng TLS 1.2; hệ điều hành tự khóa tài khoản người chơi"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.2.10, Play Integrity API trả về PLAY_RECOGNIZED (ứng dụng và chứng thư khớp bản phân phối trên Google Play), LICENSED (tài khoản có quyền sử dụng) và MEETS_DEVICE_INTEGRITY (thiết bị Android được chứng nhận); máy chủ của game phải tự giải mã, kiểm tra và quyết định cách xử lý.",
      "term": "Play Integrity API"
    },
    {
      "id": "c3-36",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp các hình thức sao chép và bẻ khóa tại mục 3.2.11, cặp so sánh nào sau đây mô tả đúng thành phần bị nhắm đến và yêu cầu dịch ngược?",
      "options": [
        "Lạm dụng khóa hợp lệ đòi hỏi dịch ngược thuật toán kiểm tra khóa, còn Keygen không cần dịch ngược",
        "Modchip và jailbreak nhắm vào quy trình kinh doanh và kênh bán mà không cần dịch ngược chuỗi tin cậy",
        "Warez/Scene ở khâu phân phối bắt buộc phải dịch ngược giao thức máy chủ, còn máy chủ lậu không cần dịch ngược",
        "Keygen nhắm vào thuật toán kiểm tra khóa và cần dịch ngược; còn lạm dụng khóa hợp lệ nhắm vào quy trình kinh doanh, kênh bán và không cần dịch ngược"
      ],
      "answer": 3,
      "explanation": "Theo bảng tại mục 3.2.11, Keygen nhắm vào thuật toán kiểm tra khóa và cần dịch ngược (liên quan ký license 3.4.2 và 3.4.6), trong khi lạm dụng khóa hợp lệ nhắm vào quy trình kinh doanh, kênh bán và không cần dịch ngược (liên quan 3.4.6 và biện pháp quản lý).",
      "term": "Keygen"
    },
    {
      "id": "c3-37",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "van-dung",
      "question": "Theo phần Ghi nhớ và bảng tổng hợp mục 3.2.11, nhận định nào là chính xác về trình giả lập (emulator), ROM và máy chủ lậu (private server)?",
      "options": [
        "Trình giả lập và ROM là một đối tượng pháp lý thống nhất, luôn bất hợp pháp trong mọi tình huống giống như máy chủ lậu",
        "Trình giả lập và ROM là hai đối tượng khác nhau về mặt pháp lý (minh họa qua vụ RomUniverse 2021 và Yuzu 2024); còn máy chủ lậu dựa trên dịch ngược giao thức hoặc mã máy chủ rò rỉ (vụ Blizzard - Scapegaming 2010)",
        "Máy chủ lậu chỉ có thể hoạt động khi kẻ tấn công mua lại quyền sở hữu trí tuệ giao thức mạng từ nhà phát hành gốc",
        "Việc xây dựng trình giả lập, dump ROM và trích khóa giải mã nền tảng đều là một thao tác kỹ thuật duy nhất không cần dịch ngược"
      ],
      "answer": 1,
      "explanation": "Theo bảng và phần Ghi nhớ mục 3.2.11, dump ROM, xây dựng giả lập và trích khóa là các hoạt động khác nhau; trình giả lập và ROM là hai đối tượng khác nhau về mặt pháp lý (vụ RomUniverse 2021, Yuzu 2024 bồi thường 2,4 triệu USD); máy chủ lậu dựa trên dịch ngược giao thức hoặc mã server rò rỉ (Blizzard - Scapegaming 2010 bồi thường khoảng 88 triệu USD).",
      "term": "Private Server"
    },
    {
      "id": "c3-38",
      "chapter": 3,
      "section": "3.3.1 Khái niệm dịch ngược",
      "difficulty": "co-ban",
      "question": "Theo mục 3.3.1, phát biểu nào mô tả đúng đặc điểm kết quả và tính trung tính của kỹ thuật dịch ngược phần mềm?",
      "options": [
        "Dịch ngược luôn khôi phục nguyên vẹn 100% mã nguồn gốc kể cả chú thích và tên biến cục bộ sau khi biên dịch",
        "Dịch ngược là hành vi bất hợp pháp trong mọi trường hợp nên người làm bảo vệ game không bao giờ được sử dụng",
        "Kết quả dịch ngược chỉ là bản diễn giải của công cụ và người phân tích do quá trình biên dịch làm mất thông tin; dịch ngược là kỹ thuật trung tính dùng được cho mục đích hợp pháp như phân tích mã độc, kiểm thử an ninh, tương thích hay bảo tồn phần mềm cũ",
        "Dịch ngược chỉ có tác dụng tạo công cụ gian lận và đánh cắp tài nguyên, không hỗ trợ việc đánh giá cơ chế bảo vệ của chính nhà phát triển"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.3.1, biên dịch làm mất tên biến cục bộ, chú thích và cấu trúc mã ban đầu nên kết quả dịch ngược là bản diễn giải; đây là kỹ thuật trung tính có nhiều ứng dụng hợp pháp (phân tích mã độc, kiểm thử an ninh, đạt khả năng tương thích, khôi phục/bảo tồn phần mềm cũ, học tập nghiên cứu).",
      "term": "Interoperability"
    },
    {
      "id": "c3-39",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "van-dung",
      "question": "Theo kinh nghiệm pháp lý quốc tế tại mục 3.3.7 b), điểm chung và quy định nổi bật của Điều 6 Chỉ thị 2009/24/EC (EU) cùng án lệ Sega Enterprises v. Accolade (1992, Hoa Kỳ) là gì?",
      "options": [
        "Cả hai đều công nhận khả năng dịch ngược vì mục đích tương thích dưới điều kiện chặt chẽ: EU cho phép decompilation cần thiết để tương thích và vô hiệu hóa điều khoản hợp đồng trái Điều 6 (theo Điều 8); Hoa Kỳ coi disassembly để tiếp cận yếu tố chức năng không được bảo hộ là sử dụng hợp lý (fair use)",
        "Cả hai đều cấm tuyệt đối mọi hành vi dịch ngược vì mục đích tương thích nếu điều khoản EULA của nhà sản xuất console có ghi điều khoản cấm",
        "EU cho phép dịch ngược tự do để phân phối bản crack thương mại, còn Hoa Kỳ buộc Accolade bồi thường cho Sega vì đã phân tích máy Sega Genesis",
        "Cả hai quy định đều chỉ áp dụng cho tài liệu văn bản giấy chứ không áp dụng cho mã đối tượng của chương trình máy tính"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.3.7 b), Điều 6 Chỉ thị 2009/24/EC của EU cho phép dịch ngược mã để đạt tương thích khi đáp ứng các điều kiện luật định và Điều 8 tuyên vô hiệu điều khoản hợp đồng trái Điều 6; vụ Sega Enterprises v. Accolade (1992) kết luận disassembly để tiếp cận yếu tố chức năng không được bảo hộ khi không có cách khác là fair use.",
      "term": "Fair Use"
    },
    {
      "id": "c3-40",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "co-ban",
      "question": "Theo Luật Sở hữu trí tuệ Việt Nam (văn bản hợp nhất 2026) nêu ở mục 3.3.7 a), quyền của người sử dụng hợp pháp đối với bản sao dự phòng và quyền tự bảo vệ của chủ thể quyền được quy định như thế nào?",
      "options": [
        "Người sử dụng hợp pháp được làm không giới hạn số bản sao dự phòng và tự do chuyển giao cho bạn bè miễn không thu tiền",
        "Người sử dụng hợp pháp được làm một bản sao dự phòng nhưng không được chuyển giao cho người khác (khoản 1 Điều 22); chủ thể quyền có quyền tự bảo vệ bằng biện pháp công nghệ bảo vệ quyền và thông tin quản lý quyền (điểm a khoản 1 Điều 198)",
        "Chủ thể quyền không được phép tự áp dụng cơ chế kiểm soát sao chép nếu chưa có phán quyết riêng từ tòa án",
        "Người sử dụng hợp pháp bị cấm tạo bất kỳ bản sao dự phòng nào kể cả trên thiết bị lưu trữ cá nhân của chính mình"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.3.7 a), khoản 1 Điều 22 Luật SHTT cho phép người sử dụng hợp pháp làm một bản sao dự phòng nhưng không được chuyển giao cho người khác; điểm a khoản 1 Điều 198 cho phép chủ thể quyền tự bảo vệ bằng cách áp dụng biện pháp công nghệ bảo vệ quyền và đưa thông tin quản lý quyền.",
      "term": "Technological Protection Measure"
    },
    {
      "id": "c3-41",
      "chapter": 3,
      "section": "3.4.1 Tổng quan về bảo vệ chống sao chép",
      "difficulty": "co-ban",
      "question": "Nguyên lý Kerckhoffs được áp dụng trong thiết kế bảo vệ chống sao chép game tại mục 3.4.1 d) yêu cầu điều gì?",
      "options": [
        "Nhà phát triển nên tự sáng tạo thuật toán mật mã đóng nguồn để che giấu hoàn toàn cấu trúc tính toán khỏi kẻ dịch ngược",
        "Độ an toàn của hệ thống phải dựa chủ yếu vào việc giữ bí mật tên các hàm và thuật toán mật mã trong tệp thực thi",
        "Mọi khóa mã hóa có thể công khai hoàn toàn miễn là thuật toán mã hóa không được công bố trên tiêu chuẩn quốc tế",
        "Hệ thống mật mã phải an toàn ngay cả khi kẻ tấn công biết thuật toán, sự an toàn chỉ phụ thuộc vào bí mật của khóa; cần dùng thuật toán và thư viện chuẩn đã được kiểm chứng"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.1 d), nguyên lý Kerckhoffs khẳng định hệ thống mật mã phải an toàn ngay cả khi kẻ tấn công biết thuật toán, sự an toàn chỉ phụ thuộc vào bí mật của khóa; vì thuật toán trong game sớm muộn cũng bị dịch ngược nên cần dùng các chuẩn đã kiểm chứng (SHA-2, HMAC, AES, FIPS 186-5, TLS 1.3).",
      "term": "Kerckhoffs's Principle"
    },
    {
      "id": "c3-42",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.2.1, 3.4.2.2 và phần Ghi nhớ mục 3.4.2, đặc điểm nào phân biệt đúng giữa CRC/checksum với hàm băm mật mã như SHA-256 trong kiểm tra tính toàn vẹn?",
      "options": [
        "CRC/checksum tạo chữ ký số xác minh nguồn phát hành, còn SHA-256 chỉ dùng để nén tệp tài nguyên cho nhỏ gọn",
        "Đầu ra của SHA-256 sẽ dài hơn tỷ lệ thuận với dung lượng tệp game, còn CRC luôn có độ dài cố định 256 bit",
        "CRC/checksum chỉ phát hiện lỗi ngẫu nhiên; hàm băm mật mã như SHA-256 biến đầu vào độ dài tùy ý thành chuỗi cố định 256 bit (64 ký tự hex) theo nguyên lý tạo giá trị tham chiếu, tính lại và so sánh",
        "Hàm băm mật mã thuộc thuộc tính Tính sẵn sàng (Availability) trong bộ ba CIA và dùng khóa công khai để giải mã ngược lại dữ liệu gốc"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.4.2.1, 3.4.2.2 và Ghi nhớ 3.4.2, tính toàn vẹn thuộc bộ ba CIA, hoạt động theo nguyên lý tạo giá trị tham chiếu, tính lại và so sánh; CRC/checksum chỉ phát hiện lỗi ngẫu nhiên, còn SHA-256 luôn cho đầu ra cố định 256 bit (64 ký tự thập lục phân) bất kể kích thước đầu vào.",
      "term": "SHA-256"
    },
    {
      "id": "c3-43",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.2.3, 3.4.2.7 và bảng Thuật ngữ Chương 3, hạn chế của HMAC khi đặt ở phía client là gì và cơ chế nào cung cấp thuộc tính chống chối bỏ (non-repudiation)?",
      "options": [
        "HMAC phụ thuộc vào khóa bí mật dùng chung nên nếu đặt khóa trong client sẽ có nguy cơ bị lộ; còn chống chối bỏ được hỗ trợ bởi chữ ký số (chứng minh khóa bí mật đã được dùng) kết hợp chứng thư số (liên kết khóa công khai với danh tính)",
        "HMAC không hỗ trợ hàm băm SHA-256 theo RFC 2104; còn chống chối bỏ chỉ cần dùng hàm băm không khóa lưu trong tệp cấu hình",
        "HMAC buộc phải lưu khóa riêng của máy chủ trên thiết bị người chơi để mã hóa đồ họa; còn chứng thư số dùng để thay thế thuật toán AES",
        "Chống chối bỏ do HMAC cung cấp đầy đủ vì cả hai bên đều dùng chung một khóa bí mật nên bên nào cũng chứng minh được ai đã ký"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.2.3, 3.4.2.7 và bảng Thuật ngữ Chương 3, HMAC (RFC 2104) phụ thuộc vào bí mật của khóa dùng chung nên dễ bị lộ nếu lưu trong client; chữ ký số kết hợp chứng thư số (liên kết khóa công khai với danh tính) hỗ trợ chống chối bỏ vì cung cấp bằng chứng khóa bí mật đã được dùng.",
      "term": "Non-repudiation"
    },
    {
      "id": "c3-44",
      "chapter": 3,
      "section": "3.4.3 Mã hóa và bảo vệ dữ liệu",
      "difficulty": "co-ban",
      "question": "Theo phần Ghi nhớ mục 3.4.3 và bảng Thuật ngữ Chương 3, nhận định nào là chính xác về mã hóa đối xứng, bất đối xứng và tiêu chuẩn AES?",
      "options": [
        "AES (FIPS 197) là thuật toán mã hóa bất đối xứng dùng cặp khóa 128/192/256 bit để ký số tệp thực thi",
        "Mã hóa đối xứng dùng một khóa và nhanh (AES chuẩn FIPS 197 có khối 128 bit, khóa 128/192/256 bit); bất đối xứng dùng cặp khóa và chậm (RSA, ECC) để thiết lập khóa và ký; thực tế kết hợp cả hai như trong TLS",
        "Mã hóa bất đối xứng nhanh hơn nhiều so với đối xứng nên được dùng để mã hóa trực tiếp toàn bộ luồng dữ liệu truyền trong TLS",
        "Chuẩn AES quy định kích thước khối cố định là 256 bit và chỉ hỗ trợ duy nhất độ dài khóa 128 bit"
      ],
      "answer": 1,
      "explanation": "Theo Ghi nhớ mục 3.4.3 và bảng Thuật ngữ, mã hóa đối xứng dùng một khóa, tốc độ nhanh (AES theo FIPS 197 có kích thước khối 128 bit, khóa 128/192/256 bit); bất đối xứng dùng cặp khóa, chậm hơn (RSA, ECC) cho thiết lập khóa và chữ ký; thực tế kết hợp cả hai (ví dụ TLS).",
      "term": "AES (FIPS 197)"
    },
    {
      "id": "c3-45",
      "chapter": 3,
      "section": "3.4.3.3 Mã hóa dữ liệu khi truyền tải",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.3.3 về chuẩn hóa giao thức TLS cho dữ liệu khi truyền tải, phát biểu nào phản ánh chính xác trạng thái của các phiên bản TLS theo IETF và hướng dẫn vận hành thực tế OWASP?",
      "options": [
        "RFC 8996 yêu cầu giữ lại TLS 1.1 để hỗ trợ game di động cũ, còn TLS 1.3 chưa có bản cập nhật nào sau năm 2018",
        "RFC 9846 đổi số phiên bản giao thức thành TLS 1.4 và phá vỡ hoàn toàn khả năng tương thích ngược với RFC 8446",
        "OWASP cấm tuyệt đối sử dụng TLS 1.2 trong mọi hệ thống vận hành thực tế và khuyến nghị quay lại dùng TLS 1.0",
        "RFC 8996 (2021) loại bỏ TLS 1.0/1.1; RFC 9846 (7/2026) cập nhật TLS 1.3 thay thế RFC 8446 và đưa RFC 5246 (TLS 1.2) vào trạng thái obsolete, nhưng trong vận hành thực tế OWASP vẫn chấp nhận TLS 1.2 vì tương thích với TLS 1.3 là mặc định"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.3.3 và Ghi nhớ 3.4.3, RFC 8996 loại bỏ TLS 1.0/1.1; tháng 7/2026 IETF công bố RFC 9846 cập nhật TLS 1.3 (giữ nguyên số phiên bản, tương thích ngược, thay thế RFC 8446) và đưa RFC 5246 (TLS 1.2) vào trạng thái obsolete; trong vận hành thực tế OWASP dùng TLS 1.3 mặc định nhưng vẫn chấp nhận TLS 1.2 vì tương thích.",
      "term": "TLS 1.3 (RFC 9846)"
    },
    {
      "id": "c3-46",
      "chapter": 3,
      "section": "3.4.3.5 Mối quan hệ giữa các nội dung mã hóa",
      "difficulty": "van-dung",
      "question": "Theo bảng tổng hợp và phân tích tại mục 3.4.3.2 và 3.4.3.5, mối quan hệ giữa mã hóa khi lưu trữ, mã hóa khi truyền tải và quản lý khóa được diễn giải đúng nhất như thế nào?",
      "options": [
        "Mã hóa khi lưu trữ dùng TLS 1.3 cho tệp save, còn mã hóa khi truyền tải dùng AES-GCM cho đường truyền API nên không cần quản lý khóa",
        "Nếu đã chọn thuật toán mạnh như AES-256 đạt chuẩn FIPS 197 thì có thể bù đắp hoàn toàn cho việc lưu khóa cùng tệp dữ liệu",
        "Dữ liệu có hai trạng thái chính là lưu trữ (save, CSDL, cấu hình với AES-AEAD) và truyền tải (client-server, API với TLS 1.3), cả hai đều dựa trên nền tảng quản lý khóa; an toàn mã hóa bằng thuật toán mạnh cộng quản lý khóa an toàn",
        "Chỉ dữ liệu ở trạng thái truyền tải mới cần quản lý vòng đời khóa theo NIST SP 800-57, còn dữ liệu lưu trữ chỉ cần đổi tên tệp"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.4.3.5, dữ liệu có hai trạng thái chính là lưu trữ (at rest) và truyền tải (in transit), mỗi trạng thái có cơ chế riêng (AES-AEAD và TLS 1.3) nhưng đều dựa trên nền tảng chung là quản lý khóa (NIST SP 800-57, HSM, KMS); thuật toán tốt không bù đắp được cho khóa bị quản lý kém.",
      "term": "Encryption at Rest"
    },
    {
      "id": "c3-47",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "van-dung",
      "question": "Khi triển khai nhóm kỹ thuật bảo vệ mã (obfuscation, packing theo MITRE T1027.002 như UPX, anti-debugging, anti-tampering) tại mục 3.4.4.5, đội ngũ phát triển cần cân nhắc nhóm chi phí thực tế nào?",
      "options": [
        "Hiệu năng (FPS, thời gian tải), độ ổn định, báo động nhầm, khả năng tương thích với phần mềm khác và chi phí bảo trì",
        "Chi phí mua bộ đếm eFuse cho từng máy PC của người chơi và chi phí in ấn hộp đĩa CD vật lý",
        "Chỉ có chi phí tăng kích thước tệp thực thi, hoàn toàn không ảnh hưởng đến FPS, độ ổn định hay báo động nhầm",
        "Rủi ro làm mất khả năng sử dụng giao thức TLS 1.3 khi truyền dữ liệu giữa client và máy chủ"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.4.5, khi áp dụng các kỹ thuật bảo vệ mã cần cân nhắc các chi phí gồm: hiệu năng (FPS, thời gian tải), độ ổn định, báo động nhầm, tương thích với phần mềm khác và chi phí bảo trì; đồng thời nên kết hợp nhiều kỹ thuật cùng kiểm tra phía máy chủ.",
      "term": "Code Protection"
    },
    {
      "id": "c3-48",
      "chapter": 3,
      "section": "3.4.5 Bảo vệ tài sản nội dung game",
      "difficulty": "tinh-huong",
      "question": "Một studio đang phân loại tài sản game thành ba nhóm: (1) biểu tượng UI phổ biến, (2) mô hình nhân vật và âm thanh chất lượng cao, (3) bản đồ sự kiện và đoạn phim cắt cảnh chưa ra mắt. Cách chọn mức bảo vệ phù hợp nhất theo bảng phân loại mục 3.4.5 b) là gì?",
      "options": [
        "Áp dụng mức mã hóa nặng nhất kèm thủy vân riêng cho toàn bộ biểu tượng UI để đồng nhất quy trình đóng gói",
        "Nhóm (1) đóng gói và kiểm tra toàn vẹn cơ bản; nhóm (2) đóng gói, mã hóa, kiểm tra toàn vẹn và có thể thủy vân; nhóm (3) không gửi trước xuống client, nếu buộc phải gửi thì mã hóa và chỉ cấp khóa khi phát hành kèm thủy vân bản build nội bộ",
        "Nhóm (3) chỉ cần gom vào tệp .pak bằng công cụ cook của Unreal Engine hoặc AssetBundle của Unity mà không cần mã hóa hay trì hoãn phân phối",
        "Gửi toàn bộ cả ba nhóm ở dạng tệp rời công khai trên client và chỉ dùng dấu vân tay nội dung để chặn người chơi mở tệp"
      ],
      "answer": 1,
      "explanation": "Theo bảng phân loại tại mục 3.4.5 b), tài sản thông thường (UI, texture phổ biến) chỉ cần đóng gói và toàn vẹn cơ bản; tài sản có giá trị (mô hình, texture chất lượng cao, âm thanh, animation, bản đồ) cần đóng gói + mã hóa + toàn vẹn và có thể thủy vân; tài sản nhạy cảm/chưa phát hành không gửi trước hoặc mã hóa chỉ cấp khóa khi phát hành cùng thủy vân bản build nội bộ.",
      "term": "Asset Packaging"
    },
    {
      "id": "c3-49",
      "chapter": 3,
      "section": "3.4.5 Bảo vệ tài sản nội dung game",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.5 g) và bảng Thuật ngữ Chương 3, ưu điểm nhận diện và hạn chế chính của dấu vân tay nội dung (Content Fingerprinting / Perceptual Hash) theo tài liệu WIPO là gì?",
      "options": [
        "Nhúng mã Distribution ID vào từng tệp âm thanh để xác định chính xác tài khoản nào đã tải tệp lên mạng",
        "Mã hóa hoàn toàn phổ tần âm thanh và cấu trúc biên của ảnh nên kẻ trích xuất không thể nghe hay xem tài sản",
        "Chỉ hoạt động nếu bản sao bị phát tán giống hệt từng bit với bản gốc, mất hoàn toàn tác dụng khi ảnh bị nén hoặc cắt xén nhẹ",
        "Trích xuất đặc trưng vốn có mà không sửa tài sản nên nhận diện được bản sao ngay cả khi đã nén, cắt xén hoặc chỉnh màu, nhưng không chỉ ra được người dùng cụ thể đã làm rò rỉ"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.5 g) và bảng Thuật ngữ, dấu vân tay nội dung (dùng băm cảm nhận pHash) trích xuất đặc trưng vốn có (phổ tần âm thanh, cấu trúc biên ảnh) mà không sửa tài sản, giúp nhận diện bản sao dù đã nén, cắt xén hay chỉnh màu; hạn chế chính là không chỉ ra người dùng cụ thể làm rò rỉ vì mọi bản sao có cùng dấu vân tay.",
      "term": "Perceptual Hash (pHash)"
    },
    {
      "id": "c3-50",
      "chapter": 3,
      "section": "3.4.5 Bảo vệ tài sản nội dung game",
      "difficulty": "tinh-huong",
      "question": "Để chống sửa đổi tài sản, một game ký số tệp gói assets.pak bằng khóa riêng trên máy chủ phát hành và chỉ đặt khóa công khai vào client để xác minh trước khi nạp. Vì sao kẻ tấn công trong mô hình MATE vẫn có thể nạp bản assets.pak đã chỉnh sửa?",
      "options": [
        "Vì khóa công khai đặt trong client cho phép kẻ tấn công tính ngược lại khóa riêng của nhà phát hành để tự ký tệp mới",
        "Vì chữ ký số chỉ kiểm tra được tính bí mật của tệp nén chứ không kiểm tra được tính toàn vẹn dữ liệu",
        "Vì dù không giả mạo được chữ ký số hợp lệ, kẻ tấn công vẫn có thể dịch ngược và sửa trực tiếp đoạn mã kiểm tra chữ ký trên client để bỏ qua bước xác minh",
        "Vì thuật toán chữ ký số không thể áp dụng lên các tệp gói có dung lượng lớn hơn 256 bit"
      ],
      "answer": 2,
      "explanation": "Theo bảng so sánh tại mục 3.4.5 e), chữ ký số chống sửa đổi và giả mạo nguồn gốc trong khi client chỉ cần khóa công khai, nhưng hạn chế trên môi trường client không đáng tin cậy là kẻ tấn công vẫn có thể sửa chính đoạn mã kiểm tra chữ ký trên client.",
      "term": "Asset Integrity"
    },
    {
      "id": "c3-51",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.6 a) và b), sự khác biệt giữa hai nghĩa của thuật ngữ 'license' và đặc điểm của khóa tham chiếu (opaque key, ví dụ Steam key) là gì?",
      "options": [
        "Nghĩa pháp lý là thỏa thuận cấp phép (EULA, mua quyền sử dụng chứ không mua quyền tác giả), nghĩa kỹ thuật là bản ghi/key/token để hệ thống quyết định; opaque key là mã ngẫu nhiên không mang thông tin, chỉ là chỉ mục tới bản ghi CSDL và bắt buộc tra cứu server",
        "Nghĩa pháp lý là chuỗi ký tự serial key in trên hộp đĩa, nghĩa kỹ thuật là quyền sở hữu quyền tác giả của người mua; opaque key chứa sẵn toàn bộ thông tin thiết bị để kiểm tra offline không cần server",
        "Cả nghĩa pháp lý và nghĩa kỹ thuật đều đồng nghĩa với việc sở hữu tệp thực thi của game; Steam key có thể tái sử dụng không giới hạn cho nhiều tài khoản khác nhau",
        "Opaque key là thuật toán băm một chiều mã hóa tên người dùng vào tệp thực thi nên không cần lưu bản ghi trên cơ sở dữ liệu nhà phát hành"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.6 a) và b), license có nghĩa pháp lý (EULA/điều khoản dịch vụ; người mua mua quyền sử dụng, không mua quyền tác giả) và nghĩa kỹ thuật (key, token, bản ghi CSDL); opaque key là mã ngẫu nhiên không mang thông tin, chỉ trỏ tới bản ghi trong CSDL nhà phát hành nên bắt buộc tra cứu server (ví dụ Steam key dùng một lần gắn với gói sản phẩm).",
      "term": "Opaque Key"
    },
    {
      "id": "c3-52",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "tinh-huong",
      "question": "Một sinh viên sao chép toàn bộ thư mục cài đặt của một game tải từ Steam sang máy tính khác có đăng nhập tài khoản chưa mua game đó. Nhận định nào sau đây là chính xác theo mục 3.4.6 a)?",
      "options": [
        "Hệ điều hành Windows sẽ tự động chặn thao tác sao chép thư mục game vì hệ thống license luôn cấm tạo bản sao tệp",
        "Hệ thống license tách biệt 'có tệp' khỏi 'có quyền': nếu game dùng DRM của nền tảng hoặc kiểm tra sở hữu thì sẽ không khởi chạy được qua nền tảng; tuy nhiên Steam không bắt buộc DRM nên một số game vẫn chạy được mà không cần kiểm tra quyền sở hữu",
        "Mọi game phát hành trên Steam đều bắt buộc gắn chip TPM 2.0 nên chắc chắn 100% không bao giờ chạy được khi chép thư mục sang máy khác",
        "Thao tác chép thư mục tự động chuyển nhượng quyền tác giả và entitlement từ tài khoản Steam cũ sang tài khoản Steam mới"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.6 a), hệ thống license tách biệt sở hữu bản sao dữ liệu khỏi sở hữu quyền sử dụng: với game có dùng DRM nền tảng hoặc kiểm tra quyền sở hữu, tài khoản chưa mua sẽ không chạy được qua nền tảng; tuy nhiên tài liệu lưu ý Steam không bắt buộc DRM nên một số game trên Steam vẫn chạy được mà không kiểm tra sở hữu.",
      "term": "License and Usage Control"
    },
    {
      "id": "c3-53",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.7 c) và phần Ghi nhớ mục 3.4.7, thứ tự đúng của chuỗi 5 bước kiểm tra phía máy chủ và nguyên tắc xác định danh tính người dùng là gì?",
      "options": [
        "Execute -> Input Validation -> Game Rule Check -> Authentication -> Authorization; server ưu tiên đọc tham số userId do client gửi kèm yêu cầu",
        "Authentication -> Execute -> Input Validation -> Authorization -> Game Rule Check; server tin tưởng trường userId nếu gói tin đã đi qua TLS 1.3",
        "Input Validation -> Authentication -> Authorization -> Game Rule Check -> Execute; server phải lấy UserID từ token đã xác minh, không tin userId do client gửi",
        "Game Rule Check -> Authorization -> Input Validation -> Authentication -> Execute; server lấy UserID trực tiếp từ địa chỉ phần cứng do client tự khai báo"
      ],
      "answer": 2,
      "explanation": "Theo bảng tại mục 3.4.7 c) và Ghi nhớ 3.4.7, chuỗi kiểm tra chuẩn gồm 5 bước: (1) Input Validation, (2) Authentication, (3) Authorization, (4) Game Rule Check, (5) Execute; đồng thời server phải lấy UserID từ token đã xác minh, không tin userId do client tự gửi.",
      "term": "Server-side Validation"
    },
    {
      "id": "c3-54",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "tinh-huong",
      "question": "Một game trực tuyến có kết nối máy chủ, nhưng lập trình viên cho client tự tính sát thương, tự trừ HP của đối thủ rồi đồng bộ kết quả cuối lên server, đồng thời để client giữ biến hasDLC = true để mở khóa màn chơi. Thiết kế này mắc sai lầm kiến trúc cốt lõi nào theo mục 3.4.7 và 3.5.2 d)?",
      "options": [
        "Chỉ 'có server' là chưa đủ khi thiếu thẩm quyền máy chủ (Server Authority): client chỉ nên dựng hình, âm thanh, nhận đầu vào, dự đoán chuyển động và gửi yêu cầu hành động; còn thực thi luật chơi, trạng thái và kiểm tra entitlement DLC phải do server quyết định",
        "Sai lầm duy nhất là dùng dự đoán chuyển động trên client; đáng lẽ server phải trực tiếp dựng hình 3D và phát âm thanh thay cho client",
        "Client hoàn toàn có thể tự tính sát thương và biến hasDLC miễn là gói tin đồng bộ kết quả cuối cùng được mã hóa bằng AES-GCM",
        "Kiến trúc client-server chỉ dùng để lưu nhật ký sự cố, không thể kiểm soát quyền truy cập DLC hay thực thi luật chơi"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.7 a), b) và 3.5.2 d), chỉ có kết nối server là chưa đủ nếu luật chơi và trạng thái quan trọng vẫn nằm ở client; client chỉ nên dựng hình, âm thanh, nhận đầu vào, dự đoán chuyển động và gửi yêu cầu, còn server giữ thẩm quyền quyết định luật chơi, trạng thái và xác minh entitlement.",
      "term": "Authoritative Server"
    },
    {
      "id": "c3-55",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.8 a) và c), cách phân biệt đúng giữa 'xác thực phần cứng' với 'license ràng buộc phần cứng', cùng các giới hạn thực tế của bảo vệ phần cứng là gì?",
      "options": [
        "Xác thực phần cứng trả lời 'license có hợp lệ trên thiết bị này không?'; lỗi trong ROM khởi động phần cứng luôn có thể vá triệt để qua bản cập nhật phần mềm",
        "Bảo vệ phần cứng hoàn toàn miễn nhiễm với tấn công vật lý như nghe trộm tín hiệu bo mạch hay tiêm lỗi điện áp/xung nhịp và phát huy mạnh nhất trên máy PC mở",
        "Cả hai khái niệm đều do hệ điều hành thực hiện hoàn toàn bằng phần mềm thuần túy mà không cần bộ xử lý an ninh hay gốc tin cậy phần cứng",
        "Xác thực phần cứng trả lời 'đây có phải thiết bị hợp lệ hệ thống đã biết không?', license ràng buộc phần cứng trả lời 'license có được phép dùng trên thiết bị này không?'; phần cứng vẫn có thể bị tấn công vật lý (nghe trộm bo mạch, fault injection) và lỗi ROM khởi động không vá được bằng phần mềm"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.4.8 a) và c), Hardware Authentication xác nhận thiết bị hợp lệ, còn Hardware-bound License xác nhận quyền dùng license trên thiết bị đó; phần cứng vẫn chịu giới hạn trước tấn công vật lý (nghe trộm tín hiệu bo mạch, fault injection) và lỗi ROM khởi động không thể vá bằng cập nhật phần mềm.",
      "term": "Hardware Root of Trust"
    },
    {
      "id": "c3-56",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.8 d), f) và bảng Thuật ngữ Chương 3, vai trò của chuỗi tin cậy (chain of trust), cơ sở dữ liệu dbx trong UEFI Secure Boot và mô hình 'Đĩa làm khóa' (Disk as Key) là gì?",
      "options": [
        "Chuỗi tin cậy cho phép hệ điều hành đã sửa bỏ qua bước kiểm tra chữ ký; dbx là danh sách đĩa CD hợp lệ được ưu tiên thấp hơn db",
        "Chuỗi tin cậy xác minh nối tiếp từ khóa gốc phần cứng (trong ROM) tới bootloader và phần mềm; dbx là danh sách thành phần khởi động bị cấm trong UEFI Secure Boot (ưu tiên hơn db); còn Disk as Key dùng chính phương tiện vật lý như một thẻ phần cứng xác thực",
        "dbx là bộ xử lý an ninh tích hợp trên đĩa Blu-ray dùng để chạy mã trò chơi thay cho CPU và RAM của máy console",
        "Mô hình Disk as Key yêu cầu toàn bộ tệp game chỉ được chạy trực tiếp từ máy chủ đám mây mà không bao giờ chép tệp vào ổ cứng"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.8 d), f) và bảng Thuật ngữ Chương 3, Secure Boot xây dựng chuỗi tin cậy từ khóa gốc phần cứng (ROM/vùng không ghi lại được) kiểm tra bootloader; dbx là cơ sở dữ liệu chữ ký bị thu hồi (thành phần khởi động bị cấm) trong UEFI Secure Boot có ưu tiên hơn db; Disk as Key dùng chính đĩa/cartridge như thẻ phần cứng xác thực.",
      "term": "Chain of Trust / dbx"
    },
    {
      "id": "c3-57",
      "chapter": 3,
      "section": "3.5.2 Chiến lược theo đối tượng và 3.5.3 Vòng đời game",
      "difficulty": "tinh-huong",
      "question": "Một studio cấp quyền truy cập chung vào kho mã nguồn, mã server và khóa ký số cho toàn bộ họa sĩ, lập trình viên và nhân viên kiểm thử, đồng thời dự định chỉ thêm DRM vào tuần cuối trước ngày phát hành. Liên hệ vụ rò rỉ mã nguồn Half-Life 2 (2003) tại mục 3.5.2 a) và 3.5.3 a), nhận định nào là đúng?",
      "options": [
        "Thiết kế hợp lý vì chỉ cần tích hợp DRM mạnh ở bản bán lẻ cuối cùng là sẽ vô hiệu hóa hoàn toàn hậu quả của việc rò rỉ mã nguồn trước phát hành",
        "Chỉ cần mã hóa ổ cứng của các họa sĩ là đủ, vẫn nên giữ quyền truy cập kho khóa ký số cho mọi thành viên để tăng tốc độ phát hành",
        "Nếu mã nguồn, tài sản gốc hay khóa ký bị rò rỉ trước phát hành thì DRM trên bản bán lẻ gần như vô nghĩa; cần áp dụng nguyên tắc đặc quyền tối thiểu (họa sĩ chỉ vào kho đồ họa, lập trình viên vào mã nguồn, kỹ sư phát hành mới vào hệ thống ký số) cùng cô lập hệ thống build",
        "Vụ rò rỉ Half-Life 2 (2003) xảy ra do lỗi thuật toán AES-GCM nên biện pháp phòng ngừa duy nhất là thay thuật toán mã hóa dữ liệu"
      ],
      "answer": 2,
      "explanation": "Theo mục 3.5.2 a) và 3.5.3 a), vụ đánh cắp mã nguồn Half-Life 2 (tháng 9-10/2003) cho thấy nếu mã nguồn hay khóa ký rò rỉ trước phát hành thì DRM bản bán lẻ gần như vô nghĩa; giai đoạn phát triển phải áp dụng nguyên tắc đặc quyền tối thiểu (least privilege / need-to-know), phân quyền theo nhánh, cô lập hệ thống build và ghi nhật ký.",
      "term": "Least Privilege"
    },
    {
      "id": "c3-58",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "tinh-huong",
      "question": "Một game chơi đơn yêu cầu kích hoạt trực tuyến sắp bước vào giai đoạn kết thúc vòng đời (ngừng kinh doanh và tắt máy chủ license hoặc đổi nền tảng phân phối). Để DRM không tước quyền sử dụng của người mua hợp pháp, nhà phát hành cần làm gì theo mục 3.5.3 e)?",
      "options": [
        "Giữ nguyên cơ chế kích hoạt trực tuyến rồi tắt máy chủ license để đảm bảo không ai còn chạy được bản sao cũ",
        "Yêu cầu người chơi tự dịch ngược và cài bản crack từ diễn đàn bên thứ ba để tiếp tục chơi hợp pháp",
        "Bổ sung thêm lớp ảo hóa mã nặng hơn vào bản cập nhật cuối để khóa vĩnh viễn tệp thực thi trên máy người dùng",
        "Phát hành bản vá cuối cùng gỡ bỏ yêu cầu kích hoạt trực tuyến trước khi tắt license server, hoặc chuyển (migrate) entitlement từ dịch vụ license cũ sang dịch vụ mới"
      ],
      "answer": 3,
      "explanation": "Theo mục 3.5.3 e), ở giai đoạn kết thúc vòng đời cần tránh để DRM khiến người mua hợp pháp không chơi được game bằng hai hướng: phát hành bản vá cuối gỡ bỏ yêu cầu kích hoạt trực tuyến trước khi tắt server, hoặc chuyển (migrate) entitlement sang dịch vụ license mới.",
      "term": "End-of-Life (EOL) Strategy"
    },
    {
      "id": "c3-59",
      "chapter": 3,
      "section": "3.5.4 Kết hợp biện pháp kỹ thuật - quản lý - pháp lý",
      "difficulty": "tinh-huong",
      "question": "Một công ty đầu tư DRM rất mạnh nhưng chia sẻ chung khóa ký số cho 30 nhân viên không phân tách vai trò, khiến bản build bị lộ; sau đó công ty chỉ dựa vào việc gửi đơn kiện lẻ tẻ từng người tải torrent. Đánh giá nào phù hợp nhất với mục 3.5.4 và phần Ghi nhớ mục 3.5?",
      "options": [
        "Biện pháp kỹ thuật không thể thay thế quản lý (phân tách vai trò, quản lý khóa, đào tạo, nhật ký kiểm toán); còn biện pháp pháp lý không thay thế kỹ thuật và chỉ hiệu quả nhất khi nhắm vào các điểm tập trung như nhà sản xuất thiết bị crack hay máy chủ lậu",
        "Công ty chỉ cần mua thêm một lớp DRM kỹ thuật đắt hơn nữa là sẽ giải quyết được vấn đề chia sẻ khóa ký cho 30 nhân viên",
        "Biện pháp pháp lý có thể thay thế hoàn toàn biện pháp kỹ thuật và quản lý miễn là công ty soạn điều khoản EULA thật dài",
        "Quản lý nhân sự và phân tách vai trò chỉ cần thiết trong giai đoạn kết thúc vòng đời chứ không liên quan đến rò rỉ bản build"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.5.4 và Ghi nhớ 3.5, chiến lược đầy đủ phải kết hợp kỹ thuật, quản lý và pháp lý: DRM mạnh cũng vô nghĩa nếu khóa ký bị chia cho 30 người hoặc build bị đẩy lên kho công khai; pháp lý không thay thế kỹ thuật và hiệu quả nhất khi nhắm vào điểm tập trung (nhà sản xuất thiết bị, máy chủ lậu).",
      "term": "Role Separation"
    },
    {
      "id": "c3-60",
      "chapter": 3,
      "section": "3.5.5 Giới hạn và đánh giá các biện pháp bảo vệ",
      "difficulty": "tinh-huong",
      "question": "Một studio indie mua lớp DRM bên thứ ba rất nặng cho game chơi đơn; hậu quả là FPS sụt giảm mạnh, người mua hợp pháp không chơi được khi máy chủ license lỗi và chi phí hỗ trợ tăng cao. Đánh giá nào phù hợp nhất với mục 3.5.5?",
      "options": [
        "Chiến lược vẫn thành công hoàn toàn miễn là game chưa xuất hiện bản crack công khai sau một tháng phát hành",
        "Chiến lược có thể cho lợi ích ròng âm vì tổng chi phí an ninh (phí bản quyền công nghệ, chi phí hiệu năng, chi phí hỗ trợ, chi phí phiền hà cho người mua hợp pháp) vượt quá doanh thu được bảo vệ",
        "Nên tăng thêm lớp kiểm tra trực tuyến liên tục trong từng khung hình để bù lại chi phí hỗ trợ khách hàng đang tăng",
        "Bộ tiêu chí đánh giá chống sao chép chỉ xét duy nhất yếu tố độ khó bẻ khóa kỹ thuật, không xét tính sẵn sàng hay tính tiện dụng"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.5.5 c), d) và Ghi nhớ 3.5, đánh giá chiến lược bảo vệ phải xét bộ tiêu chí toàn diện (hiệu năng, tính sẵn sàng, tính tiện dụng, chi phí hỗ trợ, tác động kinh doanh) và công thức Lợi ích ròng = doanh thu được bảo vệ trừ chi phí bảo vệ và chi phí phiền hà cho người dùng.",
      "term": "Net Benefit of Protection"
    },
    {
      "id": "c4-01",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "Theo định nghĩa của Jeff Yan và Brian Randell (2005) được trình bày trong Chương 4, yếu tố nào đóng vai trò quyết định ranh giới giữa hành vi hợp lệ và gian lận trong game online?",
      "options": [
        "Hành vi đó có sử dụng phần mềm bên thứ ba can thiệp vào mã chương trình hay không",
        "Lợi thế hoặc mục tiêu đạt được có bị luật chơi hoặc nhà vận hành cấm hay không",
        "Hành vi đó có làm thay đổi trực tiếp cơ sở dữ liệu trên máy chủ của game hay không",
        "Người chơi thực hiện hành vi đó có kỹ năng vượt trội hơn mặt bằng chung hay không"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.1.1a, định nghĩa của Yan & Randell (2005) nhấn mạnh vai trò của nhà vận hành: ranh giới giữa hợp lệ và gian lận không chỉ nằm trong mã chương trình mà còn nằm trong luật chơi, quy định và điều khoản sử dụng do nhà vận hành ban hành.",
      "term": "Gian lận trong game (Cheating)"
    },
    {
      "id": "c4-02",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "van-dung",
      "question": "Một người chơi game nhập vai trực tuyến không cài bất kỳ phần mềm bên ngoài nào, chỉ thực hiện đúng một chuỗi thao tác trong game để kích hoạt lỗi làm nhân đôi vật phẩm hiếm. Theo Bảng 4.1, hành vi này được xếp vào loại nào?",
      "options": [
        "Mã gian lận (cheat code) hợp lệ vì không dùng công cụ bên ngoài can thiệp hệ thống",
        "Tính năng hỗ trợ có sẵn vì mọi người chơi đều có thể tự bấm chuỗi thao tác đó",
        "Khai thác lỗi (exploit) và là hành vi gian lận vì mang lại lợi thế ngoài ý muốn nhà thiết kế",
        "Lỗi trải nghiệm cá nhân và không phải gian lận nếu phần mềm game không ngăn cản"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.1.1a và Bảng 4.1, việc phần mềm game không ngăn cản không đồng nghĩa với hành vi hợp lệ. Khai thác lỗi (exploit) không cần công cụ bên ngoài nhưng vẫn là gian lận trong môi trường nhiều người chơi vì tạo lợi thế ngoài ý đồ của nhà thiết kế.",
      "term": "Khai thác lỗi (Exploit)"
    },
    {
      "id": "c4-03",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "co-ban",
      "question": "Từ ví dụ thông đồng đổi thắng (win-trading) trên bảng xếp hạng StarCraft, Yan & Randell (2005) đề xuất bổ sung thuộc tính an ninh đặc thù nào cho game online bên cạnh bốn thuộc tính truyền thống?",
      "options": [
        "Tính công bằng (fairness)",
        "Tính không thể chối bỏ (non-repudiation)",
        "Tính ẩn danh (anonymity)",
        "Tính khả dụng cao (high availability)"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.1.2a, hành vi win-trading không vi phạm tính bí mật, toàn vẹn, sẵn sàng hay xác thực nhưng vẫn phá hỏng trò chơi. Do đó Yan & Randell (2005) đề xuất bổ sung tính công bằng (fairness) làm thuộc tính an ninh đặc thù của game online.",
      "term": "Tính công bằng (Fairness)"
    },
    {
      "id": "c4-04",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "tinh-huong",
      "question": "Trong một game MMORPG, nhiều người chơi khai thác lỗi nhân bản vàng khiến lượng tiền ảo dư cung tới 500%, làm giá trị tài sản của người chơi trung thực sụt giảm mạnh (tương tự sự cố RF Online Philippines năm 2008). Hậu quả kinh tế trực tiếp và biện pháp khắc phục điển hình của nhà vận hành trong tình huống này là gì?",
      "options": [
        "Giảm phát tiền tệ trong game; nhà vận hành tăng tỷ lệ rơi vàng để cân bằng lại thị trường",
        "Mất tính xác thực tài khoản; nhà vận hành chỉ cần đổi mật khẩu hàng loạt cho người chơi",
        "Nghẽn đường truyền máy chủ; nhà vận hành nâng cấp băng thông mạng và giữ nguyên dữ liệu",
        "Lạm phát nghiêm trọng; nhà vận hành phải quay lui (rollback) dữ liệu, xử lý vi phạm và bồi thường người chơi"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.1.2b và 4.1.2c, lỗi nhân bản tiền tệ gây lạm phát khiến tiền ảo mất giá trị. Trong vụ RF Online Philippines (2008), nhà vận hành Level Up! Games đã phải quay lui (rollback) dữ liệu nhân vật, xử lý kẻ khai thác lỗi và bồi thường cho khoảng 70.000 người chơi.",
      "term": "Lạm phát kinh tế game"
    },
    {
      "id": "c4-05",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "van-dung",
      "question": "Hệ thống phân loại có hệ thống của Yan & Randell (2005) tổ chức 15 hình thức gian lận phổ biến (A-O) dựa trên ba chiều phân tích nào sau đây?",
      "options": [
        "Điểm tấn công, mục đích gian lận và mức độ thiệt hại về doanh thu của nhà phát hành",
        "Lỗ hổng bị khai thác, hậu quả gây ra và chủ thể thực hiện hành vi gian lận",
        "Kiến trúc mạng sử dụng, nền tảng thiết bị chơi game và thể loại trò chơi điện tử",
        "Chi phí tạo công cụ gian lận, tốc độ phát tán và khả năng phát hiện của máy chủ"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.1.3d, điểm mạnh của hệ thống phân loại Yan & Randell (2005) là phân tích theo ba chiều: lỗ hổng bị khai thác (hệ thống hoặc con người), hậu quả (vi phạm bí mật, toàn vẹn, sẵn sàng, xác thực, công bằng) và chủ thể gian lận (độc lập hoặc hợp tác).",
      "term": "Phân loại Yan & Randell (2005)"
    },
    {
      "id": "c4-06",
      "chapter": 4,
      "section": "4.1.4 Mô hình tin cậy",
      "difficulty": "co-ban",
      "question": "Trong mô hình máy chủ toàn quyền (server-authoritative), Gabriel Gambetta mô tả vai trò của máy khách (client) như thế nào?",
      "options": [
        "Là nơi lưu trữ trạng thái chính thức của nhân vật và tự quyết định kết quả trúng hay trượt",
        "Là một nút ngang hàng có quyền kiểm tra và phủ quyết kết quả tính toán của máy chủ trung tâm",
        "Là bộ phận mã hóa toàn bộ dữ liệu trận đấu để gửi trực tiếp cho các người chơi khác tin theo",
        "Là khán giả có đặc quyền, chỉ gửi ý định hay đầu vào lên máy chủ và hiển thị trạng thái nhận về"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.1.4b, với nguyên tắc 'đừng tin người chơi', mô hình server-authoritative giữ trạng thái chính thức tại máy chủ; máy khách chỉ là 'những khán giả có đặc quyền', gửi đầu vào hoặc ý định và hiển thị kết quả do máy chủ xác nhận.",
      "term": "Server-authoritative"
    },
    {
      "id": "c4-07",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "co-ban",
      "question": "Điểm khác biệt cơ bản giữa Radar/ESP với Wallhack khi tấn công vào ứng dụng game trên máy người chơi là gì?",
      "options": [
        "Radar và ESP đọc thông tin bị ẩn đã gửi sẵn xuống máy khách, còn Wallhack can thiệp vào hiển thị làm tường trong suốt",
        "Radar và ESP sửa trực tiếp dữ liệu trên máy chủ, còn Wallhack chỉ sửa file lưu cục bộ trên ổ cứng",
        "Radar và ESP hoạt động bằng cách tự động bấm chuột thay người, còn Wallhack làm chậm gói tin mạng",
        "Radar và ESP chỉ tồn tại trên máy chơi game console, còn Wallhack chỉ hoạt động trên máy tính cá nhân"
      ],
      "answer": 0,
      "explanation": "Theo phần Ghi nhớ mục 4.2 và bảng Thuật ngữ Chương 4, Radar và ESP không sửa dữ liệu mà đọc thông tin đối thủ bị ẩn đã được gửi sẵn xuống máy người chơi để vẽ lên bản đồ nhỏ hoặc màn hình, còn Wallhack can thiệp vào phần hiển thị để làm tường trong suốt.",
      "term": "Radar / ESP / Wallhack"
    },
    {
      "id": "c4-08",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "van-dung",
      "question": "Kỹ thuật DLL giả mạo (tương ứng MITRE ATT&CK T1574.001) trong gian lận đồ họa game hoạt động dựa trên cơ chế nào sau đây?",
      "options": [
        "Ghi đè trực tiếp lên nhân hệ điều hành để ngăn chương trình chống gian lận khởi động cùng máy",
        "Sửa đổi file lưu game trên ổ cứng sau khi đã bẻ khóa mã xác thực thông điệp có khóa bí mật",
        "Lợi dụng thứ tự tìm kiếm DLL của hệ điều hành để chèn thư viện giả đứng giữa game và thư viện thật",
        "Chặn các gói tin truyền qua bộ định tuyến rồi gửi lặp lại nhiều lần nhằm nhân bản vật phẩm"
      ],
      "answer": 2,
      "explanation": "Theo phần Ghi nhớ mục 4.2, DLL giả mạo lợi dụng thứ tự tìm kiếm DLL để chen vào đứng giữa ứng dụng game và thư viện thật (MITRE ATT&CK T1574.001), là cơ sở của nhiều công cụ gian lận đồ họa.",
      "term": "DLL giả mạo (T1574.001)"
    },
    {
      "id": "c4-09",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "co-ban",
      "question": "Vì sao các phần mềm chống gian lận cấp nhân (kernel-level anti-cheat) như Riot Vanguard hay RICOCHET lại gây ra tranh luận lớn về mặt an toàn và quyền riêng tư?",
      "options": [
        "Vì chúng buộc người chơi phải tắt toàn bộ tường lửa mạng và chia sẻ mật khẩu tài khoản cho máy chủ",
        "Vì driver chạy ở chế độ nhân có quyền cao nhất trên máy cá nhân, tạo rủi ro về quyền riêng tư và an ninh hệ thống",
        "Vì chúng chỉ chạy được trên máy chơi game console nên làm mất cân bằng với người chơi trên máy tính",
        "Vì chúng tự động xóa các tệp tin hệ điều hành mỗi khi phát hiện người chơi có tỷ lệ thắng bất thường"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.2.3b và Ghi nhớ 4.2, anti-cheat cấp nhân cần quyền cao nhất để giám sát tiến trình và chặn driver gian lận, nhưng càng nhiều quyền trên máy cá nhân thì càng làm tăng lo ngại quyền riêng tư và rủi ro an ninh (như trường hợp mhyprot2).",
      "term": "Kernel-level anti-cheat"
    },
    {
      "id": "c4-10",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "tinh-huong",
      "question": "Hệ thống RICOCHET (Call of Duty) áp dụng các cơ chế như Damage Shield (vô hiệu hóa sát thương chí mạng), Hallucinations (tạo đối thủ ảo) và nhiều nhà vận hành lựa chọn khóa tài khoản theo đợt (ban wave) thay vì khóa ngay lập tức. Mục đích chính của chiến lược này là gì?",
      "options": [
        "Tiết kiệm băng thông đường truyền mạng vì máy chủ không cần gửi thông báo khóa tài khoản riêng lẻ",
        "Đáp ứng yêu cầu của pháp luật về việc phải thông báo trước ít nhất một tháng cho người gian lận",
        "Giảm tải cho trình điều khiển cấp nhân trên máy người chơi khi có quá nhiều tiến trình đang mở",
        "Áp dụng tư duy phạt mềm để kẻ gian khó biết thời điểm và dấu hiệu bị phát hiện, từ đó khó sửa công cụ né tránh"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.2.3a và 4.2.3b, việc dùng bẫy, phạt mềm (soft failure) và cấm theo đợt (ban wave) giúp trì hoãn hoặc ngẫu nhiên hóa phản ứng xử phạt, khiến kẻ gian khó xác định mình bị phát hiện lúc nào và bởi dấu hiệu nào để điều chỉnh công cụ.",
      "term": "Phạt mềm (Soft failure)"
    },
    {
      "id": "c4-11",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "van-dung",
      "question": "Nhận định nào sau đây mô tả đúng hai hạn chế đáng chú ý của biện pháp cấm theo mã phần cứng (HWID ban) được nêu trong Chương 4?",
      "options": [
        "Mã phần cứng có thể bị công cụ gian lận làm giả, và người mua lại linh kiện cũ có thể bị cấm oan",
        "Không thể áp dụng trên hệ điều hành Windows, và chỉ chặn được tài khoản trong tối đa 24 giờ",
        "Gây sụt giảm nghiêm trọng tốc độ khung hình của game, và chỉ có tác dụng khi dùng kết nối ngang hàng",
        "Người chơi chỉ cần khởi động lại bộ định tuyến đổi địa chỉ IP là vượt qua được mà không cần công cụ"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.2.3b, HWID ban nhắm vào các linh kiện vật lý của máy tính thay vì chỉ một tài khoản, nhưng có hai hạn chế rõ ràng là mã phần cứng có thể bị công cụ gian lận làm giả và người mua lại linh kiện cũ có thể bị ảnh hưởng oan.",
      "term": "HWID ban"
    },
    {
      "id": "c4-12",
      "chapter": 4,
      "section": "4.3.1 Kiến trúc mạng và đồng bộ",
      "difficulty": "co-ban",
      "question": "Khi so sánh kiến trúc mạng khách-chủ (client-server) và kiến trúc ngang hàng (peer-to-peer) trong game nhiều người chơi, phát biểu nào sau đây là chính xác?",
      "options": [
        "Mô hình ngang hàng có chi phí hạ tầng máy chủ cao hơn nhưng dễ áp dụng giao dịch ACID hơn",
        "Mô hình khách-chủ không có bên trung lập kiểm tra nên mỗi máy phải tự tin dữ liệu từ máy khác",
        "Mô hình khách-chủ có bên trung lập giữ bản gốc trận đấu nên nguy cơ gian lận mạng thấp hơn và dễ áp dụng ACID hơn",
        "Mô hình ngang hàng loại bỏ hoàn toàn nguy cơ gian lận độ trễ vì mọi máy đều kết nối qua máy chủ trung tâm"
      ],
      "answer": 2,
      "explanation": "Theo bảng so sánh ở mục 4.3.1a, mô hình khách-chủ (server-authoritative) có máy chủ trung lập giữ bản gốc trận đấu, nguy cơ gian lận qua mạng thấp hơn và dễ áp dụng nguyên tắc giao dịch ACID trên một cơ sở dữ liệu duy nhất, đổi lại chi phí hạ tầng cao hơn ngang hàng.",
      "term": "Kiến trúc mạng game"
    },
    {
      "id": "c4-13",
      "chapter": 4,
      "section": "4.3.1 Kiến trúc mạng và đồng bộ",
      "difficulty": "van-dung",
      "question": "Vì sao kiểu đồng bộ hành động (gửi ý định) giúp chống gian lận sửa đổi chỉ số nhân vật hiệu quả hơn đồng bộ trạng thái (gửi kết quả)?",
      "options": [
        "Vì đồng bộ hành động tự động mã hóa toàn bộ bộ nhớ RAM của máy khách bằng khóa bí mật",
        "Vì máy khách chỉ gửi điều muốn làm, còn máy chủ kiểm tra theo luật và cập nhật dựa trên trạng thái thật do máy chủ giữ",
        "Vì đồng bộ hành động không cần truyền bất kỳ gói tin nào qua Internet trong suốt thời gian diễn ra trận đấu",
        "Vì đồng bộ hành động chỉ cho phép người chơi sử dụng bàn phím chuẩn và chặn toàn bộ tín hiệu từ chuột"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.3.1b, nếu dùng đồng bộ trạng thái (gửi kết quả như 'tôi còn 9999 máu'), các máy khác sẽ tin theo. Với đồng bộ hành động (gửi ý định), máy chủ vẫn giữ con số thật (ví dụ 100 máu) và kiểm tra theo luật trước khi cập nhật, khiến việc sửa dữ liệu trên máy khách vô hiệu.",
      "term": "Đồng bộ hành động (Action synchronization)"
    },
    {
      "id": "c4-14",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "co-ban",
      "question": "Theo Davis (2009), vì sao proxy phòng thủ (lớp kiểm tra đặt trước game) nên được thiết kế ở dạng không lưu trạng thái (stateless) về từng người chơi?",
      "options": [
        "Để proxy có thể trực tiếp thực hiện giao dịch cơ sở dữ liệu ACID thay cho máy chủ lõi của game",
        "Để proxy không cần ghi nhật ký các thông điệp đáng ngờ hay kiểm tra mẫu dữ liệu đầu vào",
        "Để proxy chỉ hoạt động với kiến trúc mạng khách-chủ và chặn hoàn toàn kết nối ngang hàng",
        "Để có thể nhân thành nhiều bản chạy song song với chi phí thấp, phục vụ được nhiều người chơi hơn"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.3.3b, thiết kế proxy phòng thủ không lưu trạng thái (stateless) về từng người chơi cho phép nhân bản thành nhiều phiên chạy song song với chi phí thấp, giúp hệ thống mở rộng để phục vụ nhiều người chơi hơn.",
      "term": "Proxy phòng thủ"
    },
    {
      "id": "c4-15",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "tinh-huong",
      "question": "Một hệ thống game có đặt proxy phòng thủ phía trước lõi game. Người chơi X gửi gói tin bị sửa thành yêu cầu 'mua -500 thanh kiếm', còn người chơi Y gửi gói tin đúng mẫu 'mua 1 thanh kiếm' nhưng chỉ còn 20 vàng (không đủ tiền mua). Hai yêu cầu này được xử lý ra sao?",
      "options": [
        "Yêu cầu của X bị proxy loại ngay vì sai miền giá trị; yêu cầu của Y qua được proxy nhưng bị lõi game từ chối vì không đủ vàng",
        "Cả hai yêu cầu của X và Y đều bị proxy chặn lại ngay lập tức vì proxy nắm giữ toàn bộ số dư vàng của người chơi",
        "Cả hai yêu cầu của X và Y đều đi qua proxy và chỉ bị phát hiện khi lõi game kiểm tra cú pháp chuỗi ký tự",
        "Yêu cầu của X qua được proxy để lõi game ghi nhật ký, còn yêu cầu của Y bị proxy loại vì sai định dạng số lượng"
      ],
      "answer": 0,
      "explanation": "Theo ví dụ ở mục 4.3.3c, proxy chỉ kiểm tra hình thức, mẫu và miền giá trị nên loại ngay yêu cầu số lượng âm (-500). Yêu cầu đúng mẫu 'mua 1 thanh kiếm' qua được proxy nhưng bị lõi game kiểm tra ngữ cảnh và từ chối vì tài khoản không đủ vàng.",
      "term": "Phòng thủ nhiều lớp"
    },
    {
      "id": "c4-16",
      "chapter": 4,
      "section": "4.4.1 Khái niệm hỗ trợ tự động",
      "difficulty": "co-ban",
      "question": "Hai tiêu chí cốt lõi dùng để phân định một công cụ hỗ trợ tự động thuộc nhóm hợp lệ hay là hành vi gian lận là gì?",
      "options": [
        "Công cụ đó có chạy trên thiết bị di động hay không và có tốn phí mua từ bên thứ ba hay không",
        "Công cụ đó có sử dụng trí tuệ nhân tạo hay không và có can thiệp vào tệp lưu cục bộ hay không",
        "Nhà phát hành có cho phép theo luật/điều khoản hay không và nó có tạo ra lợi thế mà người chơi khác không thể có hay không",
        "Công cụ đó có làm giảm tốc độ khung hình của người chơi khác hay không và có hoạt động quá 8 giờ mỗi ngày hay không"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.4.1, hai tiêu chí phân định là: (1) nhà phát hành có cho phép hay không (căn cứ luật chơi, điều khoản sử dụng), và (2) công cụ có tạo ra lợi thế mà người chơi khác không thể có hay không.",
      "term": "Hỗ trợ tự động"
    },
    {
      "id": "c4-17",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động",
      "difficulty": "co-ban",
      "question": "Trong game bắn súng, vì sao công cụ Triggerbot thường khó phát hiện hơn so với Aimbot?",
      "options": [
        "Vì Triggerbot hoạt động trực tiếp trên máy chủ của nhà phát hành thay vì trên máy khách",
        "Vì Triggerbot chỉ tự động bóp cò khi tâm ngắm nằm trên đối thủ, còn chuyển động chuột vẫn do người thật thực hiện",
        "Vì Triggerbot chỉ gợi ý vị trí ẩn nấp bằng âm thanh mà không hề thực hiện thao tác bắn nào",
        "Vì Triggerbot chỉ dùng được ở chế độ chơi đơn ngoại tuyến nên không để lại nhật ký trận đấu"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.4.2, Triggerbot chỉ tự động bóp cò khi tâm ngắm đang nằm trên đối thủ (dựa vào màu điểm ảnh giữa màn hình hoặc dữ liệu game), còn việc di chuyển tâm vẫn do người thật làm nên khó phát hiện hơn Aimbot.",
      "term": "Triggerbot"
    },
    {
      "id": "c4-18",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động",
      "difficulty": "van-dung",
      "question": "Vì sao bot vẫn có thể gian lận được ngay cả khi game áp dụng mô hình máy chủ toàn quyền, và cơ chế nhận biết nào trong vòng lặp Nhận biết - Quyết định - Hành động của bot là khó phát hiện nhất từ phía máy khách?",
      "options": [
        "Vì bot tắt được máy chủ toàn quyền; nhận biết qua đọc trực tiếp bộ nhớ RAM là khó phát hiện nhất",
        "Vì bot giải mã được cơ sở dữ liệu máy chủ; nhận biết qua chặn bắt gói tin mạng là khó phát hiện nhất",
        "Vì bot vượt qua được xác thực tài khoản; nhận biết qua thay thế thư viện DLL đồ họa là khó phát hiện nhất",
        "Vì bot chỉ gửi các đầu vào hợp lệ; nhận biết qua phân tích hình ảnh màn hình là khó phát hiện nhất"
      ],
      "answer": 3,
      "explanation": "Theo phần dẫn nhập mục 4.4 và Ghi nhớ mục 4.4, bot vẫn gian lận được với máy chủ toàn quyền vì nó gửi đầu vào hợp lệ (chỉ quá nhanh, quá chính xác hoặc quá bền bỉ). Trong vòng lặp Nhận biết - Quyết định - Hành động, nhận biết qua phân tích hình ảnh màn hình là khó phát hiện nhất vì không chạm vào bộ nhớ hay gói tin.",
      "term": "Vòng lặp bot"
    },
    {
      "id": "c4-19",
      "chapter": 4,
      "section": "4.4.4 Hệ quả của bot và RMT",
      "difficulty": "van-dung",
      "question": "Phát biểu nào sau đây phân biệt ĐÚNG giữa cày tài nguyên để bán (gold farming), cày thuê (boosting/power-leveling) và mua bán bằng tiền thật (RMT)?",
      "options": [
        "Gold farming là tổ chức thu gom tài nguyên số lượng lớn để bán; boosting là chơi hộ trên tài khoản người khác để tăng cấp/hạng; RMT là giao dịch tài nguyên, vật phẩm hoặc dịch vụ game lấy tiền thật",
        "Gold farming là dùng phần mềm tự động hóa nói chung; boosting là mua bán tiền ảo giữa các người chơi; RMT là dịch vụ chơi hộ tài khoản để lên cấp nhanh",
        "Gold farming chỉ dùng người thật làm thủ công; boosting chỉ dùng bot tự động 24/7; RMT là hình thức nạp tiền chính thức qua cổng thanh toán của nhà phát hành",
        "Gold farming và boosting là các tính năng hợp lệ do nhà phát hành cung cấp, chỉ có RMT mới bị coi là gian lận làm lạm phát kinh tế trong game"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.4.4, gold farming là tổ chức dùng bot hoặc thuê người gom tài nguyên số lượng lớn để bán lại; boosting/power-leveling là chơi hộ trên tài khoản người khác để tăng cấp, tăng hạng; còn RMT là việc bán tài nguyên, vật phẩm hoặc dịch vụ trong game lấy tiền thật.",
      "term": "Real-Money Trading (RMT)"
    },
    {
      "id": "c4-20",
      "chapter": 4,
      "section": "4.4.5 Phát hiện và hạn chế công cụ tự động",
      "difficulty": "tinh-huong",
      "question": "Một game nhập vai trực tuyến đối mặt với tình trạng nhiều tài khoản dùng công cụ tự động hóa đầu vào hiện đại (không sửa file hay bộ nhớ game) chạy 20 tiếng/ngày theo đúng lộ trình cố định để vét sạch bãi quái. Theo mục 4.4.5, hướng giải quyết bền vững nhất cho đội ngũ phát triển là gì?",
      "options": [
        "Chỉ tăng cường quét chữ ký tệp tin cục bộ trên máy người chơi và hiển thị CAPTCHA sau mỗi 30 giây",
        "Chuyển toàn bộ trò chơi sang kiến trúc mạng ngang hàng để giảm chi phí vận hành máy chủ theo dõi",
        "Kết hợp phân tích hành vi phía máy chủ (nhịp và độ ổn định đầu vào) với thiết kế ngẫu nhiên hóa xuất hiện quái và tăng chiều sâu chiến lược",
        "Cho phép mọi người chơi tự do sử dụng bot bên thứ ba để bãi bỏ lợi thế riêng của nhóm cày tài nguyên"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.4.5 (kèm phân tích của Irdeto và đề xuất của Davis), vì công cụ đầu vào hiện đại không sửa file hay bộ nhớ nên hướng bền vững nhất là kết hợp phân tích hành vi phía máy chủ với thiết kế game khó tự động hóa (ngẫu nhiên hóa vị trí/thời gian quái, giảm lặp lại, tăng chiều sâu chiến lược).",
      "term": "Phân tích hành vi phía máy chủ"
    },
    {
      "id": "c4-21",
      "chapter": 4,
      "section": "4.5.1 Lỗi thiết kế bị khai thác",
      "difficulty": "co-ban",
      "question": "Trong trò chơi Habitat (Lucasfilm, thập niên 1980), mã chương trình chạy đúng như thiết kế nhưng giá bán vật phẩm cho tiệm cầm đồ lại cao hơn giá mua từ máy bán hàng tự động, giúp người chơi làm giàu chỉ sau một đêm. Đây là loại lỗi nào và giải pháp phát hiện sớm rẻ nhất theo Davis (2009) là gì?",
      "options": [
        "Kẽ hở thiết kế (design loophole); phát hiện sớm bằng chơi thử trên giấy bút (paper prototyping) và kiểm tra cân bằng kinh tế",
        "Lỗi triển khai (implementation bug); phát hiện sớm bằng cài đặt phần mềm chống gian lận cấp nhân trên máy người chơi",
        "Lỗi đồng bộ đường truyền mạng; phát hiện sớm bằng cách đặt proxy phòng thủ không lưu trạng thái trước máy chủ",
        "Lỗi rò rỉ bộ nhớ trên máy khách; phát hiện sớm bằng kỹ thuật ngẫu nhiên hóa không gian địa chỉ (ASLR)"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.5.1, ví dụ Habitat minh họa kẽ hở thiết kế (design loophole - mã chạy đúng thiết kế nhưng chính luật chơi có lỗ hổng). Davis (2009) nhấn mạnh chơi thử bằng giấy bút (paper prototyping), mô hình bảng tính cân bằng kinh tế và thử nghiệm đóng vai kẻ gian là cách rẻ, hiệu quả nhất để loại bỏ lỗi thiết kế sớm.",
      "term": "Design loophole"
    },
    {
      "id": "c4-22",
      "chapter": 4,
      "section": "4.5.2 Thông đồng giữa người chơi",
      "difficulty": "tinh-huong",
      "question": "Trong một game bài trực tuyến nhiều người chơi, kẻ gian thường gọi điện thoại cho nhau bên ngoài game để báo bài và ép người chơi trung thực. Vì không thể kiểm soát liên lạc ngoài game, cách xử lý bằng thiết kế nào dưới đây phản ánh đúng tư duy của trò Königrufen (Áo) hoặc EVE Online?",
      "options": [
        "Cấm tuyệt đối việc người chơi sử dụng điện thoại thông qua điều khoản sử dụng và yêu cầu bật micro liên tục",
        "Để luật chơi xác định đồng minh ngẫu nhiên bí mật theo từng ván hoặc tích hợp cơ chế cho phép hợp tác và phản bội vào lối chơi",
        "Áp dụng mã hóa đường truyền mạnh hơn giữa máy khách và máy chủ để người chơi không đọc được bài của chính mình",
        "Tăng thời gian suy nghĩ mỗi lượt lên gấp đôi để người chơi trung thực có thêm cơ hội tính toán đối phó"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.5.2, đặt luật cấm thông đồng đơn thuần thường vô ích vì không chặn được liên lạc ngoài game. Hướng hiệu quả là xử lý bằng thiết kế: để luật tự quyết định đồng minh ngẫu nhiên bí mật theo ván (như Königrufen), biến hợp tác thành hợp lệ, cho phép phản bội (như EVE Online) hoặc cho đặt cược phụ.",
      "term": "Thông đồng (Collusion)"
    },
    {
      "id": "c4-23",
      "chapter": 4,
      "section": "4.5.3 Điểm yếu đặc thù theo thể loại game",
      "difficulty": "van-dung",
      "question": "Davis (2009) đúc kết nguyên tắc 'cái gì mô hình hóa được thì sẽ bị tự động hóa' khi phân tích thể loại game vật lý, thuật toán. Hướng khắc phục phù hợp nhất cho điểm yếu của thể loại game này theo Bảng 4.15 là gì?",
      "options": [
        "Không công bố đáp án từng câu hỏi và tổ chức vòng chung kết gặp mặt trực tiếp giữa các thí sinh",
        "Đóng cửa đặt cược trước thời điểm công bố kết quả và yêu cầu xác minh danh tính người chơi",
        "Tách ngân hàng câu hỏi riêng cho các giải thưởng lớn và chèn thêm nhiều câu hỏi mồi để bẫy bot",
        "Đặt mô hình tính toán trên máy chủ, bổ sung yếu tố ngẫu nhiên (như gió, mặt cỏ) và dùng cơ chế trừu tượng"
      ],
      "answer": 3,
      "explanation": "Theo Bảng 4.15 ở mục 4.5.3, game vật lý, thuật toán thực chất là bài toán dễ bị thử nghiệm để suy ra mô hình và tự động hóa; hướng khắc phục là đặt mô hình trên máy chủ, thêm yếu tố ngẫu nhiên (gió, mặt cỏ) và sử dụng cơ chế trừu tượng.",
      "term": "Điểm yếu theo thể loại game"
    },
    {
      "id": "c4-24",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "co-ban",
      "question": "Theo các nguyên tắc thiết kế chống gian lận ở mục 4.5.4, vì sao những trò chơi như Oẳn tù tì, Poker hay Magic: The Gathering khó bị tự động hóa hiệu quả hơn các trò chơi có chiến lược thống trị?",
      "options": [
        "Vì chúng không sử dụng kết nối Internet nên kẻ gian không thể chặn bắt gói tin mạng",
        "Vì dung lượng bộ nhớ của các trò chơi này quá lớn khiến công cụ quét bộ nhớ không hoạt động được",
        "Vì chúng có chiều sâu chiến lược, cơ chế khắc chế lẫn nhau, yếu tố tâm lý hoặc luật thay đổi linh hoạt nên không có một chiến lược áp đảo duy nhất",
        "Vì tất cả các trò chơi này đều bắt buộc sử dụng phần mềm chống gian lận cấp nhân khởi động cùng máy"
      ],
      "answer": 2,
      "explanation": "Theo nguyên tắc 5 ở mục 4.5.4 ('Tăng chiều sâu chiến lược, tránh chiến lược thống trị'), Oẳn tù tì có tính khắc chế lẫn nhau, Poker có yếu tố tâm lý, còn Magic: The Gathering có lá bài làm thay đổi luật chơi, khiến máy tính khó tìm một chiến lược thống trị để tự động hóa.",
      "term": "Chiến lược thống trị"
    },
    {
      "id": "c4-25",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "tinh-huong",
      "question": "Một tựa game bắn súng trực tuyến đã chuyển sang mô hình máy chủ toàn quyền nên loại bỏ được gian lận sửa máu và đạn, nhưng vẫn bị bùng phát công cụ Radar và ESP hiển thị đối thủ đứng sau tường. Nguyên nhân thiết kế và biện pháp khắc phục trực tiếp nhất là gì?",
      "options": [
        "Do máy chủ chưa mã hóa file lưu cục bộ; cần bổ sung hàm băm không khóa cho toàn bộ thư mục cài đặt game",
        "Do máy chủ vẫn gửi thừa thông tin vị trí đối thủ bị che khuất xuống máy khách; cần áp dụng nguyên tắc không nạp thông tin thừa như cơ chế Fog of War",
        "Do game thiếu chế độ chơi thử trên giấy bút; cần bỏ hẳn bản đồ nhỏ và tăng gấp đôi tốc độ di chuyển nhân vật",
        "Do người chơi thông đồng qua điện thoại; cần bổ sung cơ chế cho phép đặt cược phụ và phản bội đồng đội"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.1.3e, 4.1.4b và nguyên tắc 2 ở mục 4.5.4 ('Không nạp thông tin thừa cho máy người chơi'), cái gì không gửi xuống máy khách thì không thể bị đọc. Do đó cần máy chủ lọc dữ liệu và không gửi vị trí đối thủ ngoài tầm nhìn (như Fog of War của VALORANT hoặc PVS).",
      "term": "Fog of War"
    },
    {
      "id": "c4-26",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "co-ban",
      "question": "Hệ thống học sâu VACNet của Valve (giới thiệu tại GDC tháng 3/2018 cho CS:GO) sử dụng kết quả gắn cờ các trường hợp nghi vấn aimbot theo cách nào?",
      "options": [
        "Chuyển các ca bị gắn cờ cho con người xem xét quyết định (qua hệ thống Overwatch), không tự động cấm ngay",
        "Tự động cấm phần cứng (HWID ban) ngay lập tức trong trận đấu mà không cần bất kỳ bước xác minh nào",
        "Gửi lệnh xóa toàn bộ tệp tin thực thi trên máy khách và đóng ứng dụng game của người bị nghi ngờ",
        "Công khai nhật ký thao tác chuột của người chơi lên diễn đàn để các đối thủ tự bỏ phiếu khóa tài khoản"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.6.1b, VACNet học từ dữ liệu đã được hệ thống Overwatch xác nhận và chuyển các trường hợp bị gắn cờ cho người xem xét quyết định chứ không tự động cấm, nhằm hạn chế rủi ro kết luận nhầm.",
      "term": "VACNet"
    },
    {
      "id": "c4-27",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "tinh-huong",
      "question": "Một nhà vận hành triển khai mô hình học máy phân tích tỷ lệ bắn trúng đầu và thời gian phản xạ ở máy chủ, rồi cài đặt tự động khóa vĩnh viễn mọi tài khoản vượt ngưỡng. Kết quả là một số tuyển thủ chuyên nghiệp có kỹ năng xuất sắc bị khóa nhầm. Sự cố này phản ánh hạn chế nào và cần chỉnh sửa quy trình phát hiện ra sao?",
      "options": [
        "Hạn chế về tốc độ xử lý chậm hơn chữ ký; cần tăng số lượng CPU chạy mô hình để khóa nhanh hơn",
        "Hạn chế kẻ gian làm mượt aimbot; cần hạ thấp ngưỡng tỷ lệ bắn trúng đầu để bắt nhiều tài khoản hơn",
        "Hạn chế xâm phạm quyền riêng tư máy khách; cần ngừng thu thập nhật ký trận đấu trên máy chủ",
        "Hạn chế dương tính giả (false positive); cần bổ sung bước xác minh của con người, cơ chế khiếu nại và dùng kết quả xác minh để huấn luyện lại mô hình"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.6.1a và 4.6.1c, kết luận nhầm người chơi giỏi là hạn chế dương tính giả (false positive) của phát hiện dựa trên dữ liệu. Vì vậy quy trình chuẩn cần bước xác minh (bởi nhân viên, cộng đồng xem replay hoặc bằng chứng anti-cheat), có cơ chế khiếu nại và phản hồi dữ liệu để huấn luyện lại mô hình.",
      "term": "Dương tính giả (False positive)"
    },
    {
      "id": "c4-28",
      "chapter": 4,
      "section": "4.6.2 Biện pháp pháp lý trên thế giới",
      "difficulty": "van-dung",
      "question": "Hai vụ kiện nổi tiếng tại Hoa Kỳ là Blizzard kiện Bossland (2016-2017) và Bungie kiện AimJunkies (2021-2024) cho thấy những căn cứ pháp lý quan trọng nào thường được nhà phát hành sử dụng để xử lý bên bán công cụ gian lận?",
      "options": [
        "Luật hình sự về tội đánh bạc trực tuyến và quy định xử phạt hành chính đối với người mua tài khoản",
        "Luật bảo vệ dữ liệu cá nhân của châu Âu và quy định cấm sử dụng phần mềm mã nguồn mở trong game",
        "Quy định chống vượt qua biện pháp bảo vệ kỹ thuật của DMCA và vi phạm bản quyền phần mềm game",
        "Quy định về độc quyền phần cứng máy chơi game và luật chống bán phá giá hàng hóa kỹ thuật số"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.6.2, các căn cứ thường gặp ở Hoa Kỳ gồm vi phạm bản quyền (sao chép, sửa đổi phần mềm game), vượt qua biện pháp bảo vệ kỹ thuật theo DMCA, vi phạm hợp đồng và cạnh tranh không lành mạnh. Cả hai vụ Blizzard - Bossland (vượt qua Warden theo DMCA) và Bungie - AimJunkies (DMCA qua trọng tài và phán quyết bồi thẩm đoàn về bản quyền năm 2024) đều xoay quanh hai căn cứ cốt lõi này.",
      "term": "DMCA và bản quyền"
    },
    {
      "id": "c4-29",
      "chapter": 4,
      "section": "4.6.3 Pháp luật Việt Nam liên quan",
      "difficulty": "van-dung",
      "question": "Theo Nghị định 147/2024/NĐ-CP và chế tài tại Nghị định 174/2026/NĐ-CP (cập nhật đến tháng 12/2026 trong giáo trình), hành vi mua, bán vật phẩm ảo, đơn vị ảo, điểm thưởng trong game tại Việt Nam được quy định và xử phạt như thế nào?",
      "options": [
        "Được phép mua bán tự do giữa người chơi nhưng cấm doanh nghiệp thu phí giao dịch trung gian",
        "Bị cấm theo Điều 57 Nghị định 147/2024/NĐ-CP; cá nhân vi phạm bị phạt 2 đến 3 triệu đồng (Điều 101) và doanh nghiệp cho phép mua bán bị phạt 60 đến 80 triệu đồng (Điều 99 Nghị định 174/2026/NĐ-CP)",
        "Chỉ cấm quy đổi ra tiền thật ở game nhập vai nước ngoài; cá nhân vi phạm bị phạt 60 đến 80 triệu đồng như tổ chức",
        "Chưa có bất kỳ chế tài xử phạt hành chính nào đối với việc mua bán vật phẩm ảo mà chỉ xử lý theo thỏa thuận dân sự"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.6.3, Điều 57 Nghị định 147/2024/NĐ-CP cấm quy đổi vật phẩm ảo ra tiền/hiện vật ngoài game và cấm mua bán giữa người chơi. Nghị định 174/2026/NĐ-CP quy định phạt cá nhân mua bán từ 2.000.000 đến 3.000.000 đồng (điểm b khoản 3 Điều 101, được loại trừ khỏi quy tắc tổ chức phạt gấp đôi tại khoản 3 Điều 4) và phạt doanh nghiệp cho phép mua bán từ 60.000.000 đến 80.000.000 đồng (điểm b khoản 4 Điều 99).",
      "term": "Nghị định 147/2024/NĐ-CP và 174/2026/NĐ-CP"
    },
    {
      "id": "c4-30",
      "chapter": 4,
      "section": "4.6.3 Pháp luật Việt Nam liên quan",
      "difficulty": "tinh-huong",
      "question": "Tại Việt Nam, một đối tượng A phát tán công cụ 'hack' game có nhúng kèm mã độc đánh cắp mật khẩu người dùng, còn đối tượng B xâm nhập trái phép vào máy chủ của nhà phát hành để sửa dữ liệu nhân vật. Theo mục 4.6.3, nhận định pháp lý nào sau đây là chính xác theo Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017)?",
      "options": [
        "Hành vi của A có thể bị xem xét theo Điều 286 (phát tán chương trình tin học gây hại), hành vi của B theo Điều 289 (xâm nhập trái phép); còn Điều 285 không tự động áp dụng cho mọi công cụ gian lận mà phải chứng minh có tính năng tấn công mạng và mục đích trái pháp luật",
        "Cả hai hành vi của A và B chỉ bị xử lý nội bộ bằng cách khóa tài khoản game vì pháp luật Việt Nam chưa có điều khoản hình sự nào liên quan đến hệ thống thông tin",
        "Mọi hành vi sản xuất hoặc sử dụng công cụ gian lận game đều tự động cấu thành tội phạm theo Điều 285 mà không cần chứng minh tính năng tấn công mạng",
        "Hành vi của A và B chỉ bị xử phạt hành chính từ 2 đến 3 triệu đồng theo Điều 101 Nghị định 174/2026/NĐ-CP về mua bán vật phẩm ảo"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.6.3, Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017) có thể áp dụng Điều 286 với hành vi phát tán công cụ gian lận kèm mã độc và Điều 289 với hành vi xâm nhập trái phép máy chủ game. Riêng Điều 285 không tự động áp dụng cho mọi công cụ gian lận mà phải chứng minh công cụ có tính năng tấn công mạng và được dùng vào mục đích trái pháp luật.",
      "term": "Bộ luật Hình sự 2015"
    },
    {
      "id": "c4-31",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "Trong ba dấu hiệu nhận biết hành vi gian lận được trình bày ở mục 4.1.1b, dấu hiệu thứ ba (gây ảnh hưởng đến người khác hoặc đến hệ thống) có vai trò như thế nào?",
      "options": [
        "Là điều kiện tiên quyết duy nhất để xác định gian lận, bất kể người chơi có dùng phương tiện ngoài luật hay không",
        "Chỉ áp dụng khi hành vi gian lận làm sập máy chủ vật lý của nhà phát hành game",
        "Không phải điều kiện bắt buộc mà là hậu quả thường gặp để đánh giá mức độ nghiêm trọng và giải thích vì sao gian lận chủ yếu được bàn tới trong game nhiều người chơi",
        "Là tiêu chí thay thế hoàn toàn vai trò quy định của nhà vận hành và luật chơi trong mọi thể loại game"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.1.1b, hai dấu hiệu đầu (có lợi thế không chính đáng và dùng phương tiện ngoài luật) là cốt lõi; dấu hiệu thứ ba không bắt buộc mà dùng để đánh giá mức độ nghiêm trọng và lý giải vì sao gian lận chủ yếu được xem xét trong game nhiều người chơi/online.",
      "term": "Dấu hiệu nhận biết gian lận"
    },
    {
      "id": "c4-32",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "Theo Bảng 4.1 và phần Lưu ý ở mục 4.1.1c, điểm mấu chốt để phân biệt mã gian lận (cheat code) trong game chơi đơn hoặc chế độ tự động đánh có sẵn với hành vi gian lận là gì, và cần dùng từ 'hack' như thế nào khi làm bài?",
      "options": [
        "Điểm mấu chốt là ai cho phép và có ảnh hưởng đến người khác hay không; khi làm bài cần dùng thuật ngữ chính xác thay vì dùng từ 'hack' chung chung theo tiếng lóng game",
        "Điểm mấu chốt là hành vi có chạy trên điện thoại di động hay không; khi làm bài luôn gọi mọi công cụ gian lận là 'hack' để thống nhất với an toàn thông tin",
        "Điểm mấu chốt là hành vi có mang chữ 'cheat' trong tên gọi hay không; mọi mã có chữ 'cheat' đều là gian lận nghiêm trọng",
        "Điểm mấu chốt là người chơi có trả phí cho nhà phát hành hay không; các tính năng miễn phí không bao giờ bị coi là gian lận"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.1.1c, mã gian lận chơi đơn và tính năng hỗ trợ có sẵn (như auto-battle) không phải gian lận vì do nhà phát triển cung cấp và không gây bất công cho người khác. Phần Lưu ý nhấn mạnh 'hack' trong ATTT rộng hơn tiếng lóng game nên cần dùng thuật ngữ chính xác (wallhack, aimbot, exploit...).",
      "term": "Cheat code và thuật ngữ hack"
    },
    {
      "id": "c4-33",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "van-dung",
      "question": "Tổng hợp quan điểm của Pritchard (2000), Davis (2009) và Yan & Randell (2005) ở mục 4.1.1d, đâu là ba nguyên nhân chính khiến game online đặc biệt dễ bị gian lận?",
      "options": [
        "Tốc độ Internet quá cao, thiếu phần mềm diệt virus miễn phí và đồ họa game ngày càng nặng",
        "Game chạy trên máy do người chơi kiểm soát, yếu tố an toàn thường không được thiết kế từ đầu và công cụ cùng hướng dẫn gian lận rất dễ tiếp cận",
        "Máy chủ game không dùng hệ điều hành Windows, người chơi không đọc điều khoản và thiếu giải đấu thể thao điện tử",
        "Chi phí thuê băng thông quá đắt, game chỉ phát hành trên trình duyệt và mọi mã nguồn game đều công khai"
      ],
      "answer": 1,
      "explanation": "Mục 4.1.1d nêu ba lý do: (1) game chạy trên máy người chơi nên file, bộ nhớ, trình điều khiển dễ bị khai thác (Pritchard, 2000); (2) thường làm bản chơi đơn rồi mới thêm online, 'không an toàn ngay từ thiết kế' (Davis, 2009; Yan & Randell, 2005); (3) công cụ, video hướng dẫn tràn lan (như game Sonny) và game càng nổi tiếng càng bị tấn công.",
      "term": "Không an toàn ngay từ thiết kế"
    },
    {
      "id": "c4-34",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "co-ban",
      "question": "Thủ thuật 'standby' trong trò chơi Halo 2 trên máy Xbox (2004) được nêu ở mục 4.1.2a minh họa tác hại nào đối với người chơi trung thực?",
      "options": [
        "Kẻ gian đọc trộm mật khẩu tài khoản Xbox của đồng đội rồi xóa nhân vật của họ",
        "Kẻ gian nhân bản vũ khí hiếm làm đồng tiền trong game mất giá tới 500%",
        "Kẻ gian cài phần mềm ghi thao tác bàn phím lên máy của các đối thủ cùng phòng",
        "Kẻ gian bấm nút chờ trên modem làm màn hình mọi người khác đứng hình để tự do cướp cờ, gây mất công bằng, mất hứng thú và dẫn tới người chơi rời bỏ game"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.1.2a, trong Halo 2 (2004), kẻ gian bấm nút chờ (standby) trên modem khiến mọi người chơi khác bị đứng hình trong khi mình tự do di chuyển, hạ người cầm cờ và mang cờ về. Điều này gây mất công bằng, mất hứng thú và tạo vòng xoáy người chơi trung thực rời bỏ game.",
      "term": "Thủ thuật standby"
    },
    {
      "id": "c4-35",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "van-dung",
      "question": "Hai sự cố thực tế là cuộc thi chứng khoán ảo của CNBC (2007) và game Ultima Online (1997) ở mục 4.1.2b phản ánh cơ chế khai thác và hậu quả nào đối với nhà vận hành?",
      "options": [
        "CNBC bị khai thác khe hở thời điểm đặt lệnh sau giờ giao dịch phải hoãn trao giải và điều tra; Ultima Online bị lợi dụng độ trễ giữa máy chủ các vùng bản đồ để nhân bản vật phẩm phải gắn mã nhận dạng truy vết",
        "Cả CNBC và Ultima Online đều bị tấn công bằng công cụ sửa bộ nhớ cục bộ trên console nên phải ngừng phát hành vĩnh viễn",
        "CNBC bị bot cày tài nguyên 24/7 vét sạch cổ phiếu ảo; Ultima Online bị rò rỉ mã nguồn máy chủ khiến không thể khóa tài khoản gian lận",
        "Cả CNBC và Ultima Online đều chỉ bị ảnh hưởng nhỏ về trải nghiệm cá nhân mà không phát sinh chi phí khắc phục hay tổn hại uy tín"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.1.2b, vụ CNBC 'Million Dollar Portfolio Challenge' (2007) bị lợi dụng khe hở thời điểm đặt lệnh sau giờ giao dịch khiến phải hoãn công bố người thắng và thuê cựu thẩm phán liên bang điều tra; còn Ultima Online (1997) bị nhân bản vật phẩm hiếm do độ trễ giữa các máy chủ vùng bản đồ, buộc đội ngũ phát triển gắn mã nhận dạng từng vật phẩm hiếm để truy vết và khóa hàng loạt tài khoản.",
      "term": "Tác hại với nhà phát hành"
    },
    {
      "id": "c4-36",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "co-ban",
      "question": "Ngoài nguy cơ bị khóa tài khoản vĩnh viễn và rủi ro pháp lý, Davis (2009) cảnh báo mối nguy hiểm trực tiếp nào đối với chính người tải và sử dụng công cụ gian lận?",
      "options": [
        "Tài khoản của họ tự động bị chia sẻ công khai điểm số lên trang chủ của nhà phát hành",
        "Phần cứng máy tính bị nhà vận hành định dạng lại toàn bộ ổ đĩa ngay trong trận đấu",
        "Công cụ gian lận thường đi kèm 'tính năng phụ' như phần mềm ghi thao tác bàn phím (keylogger) hoặc đánh cắp mật khẩu, mở cửa cho kẻ xấu xâm nhập máy tính",
        "Đường truyền Internet tại nhà của người gian lận bị nhà mạng cắt vĩnh viễn ngay khi mở công cụ"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.1.2d, người gian lận đối mặt với nguy cơ bị khóa tài khoản vĩnh viễn, rủi ro pháp lý (nếu sản xuất, kinh doanh công cụ) và đặc biệt nguy cơ nhiễm mã độc vì Davis (2009) cảnh báo công cụ gian lận thường kèm keylogger hoặc mã độc đánh cắp mật khẩu.",
      "term": "Rủi ro đối với người gian lận"
    },
    {
      "id": "c4-37",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "tinh-huong",
      "question": "Trong ví dụ về World of Warcraft được Davis (2009) nhắc tới ở mục 4.1.3a, người chơi chuyển toàn bộ vàng sang tài khoản khác rồi thoát game thật nhanh khiến khi đăng nhập lại số vàng vẫn còn ở tài khoản cũ. Nếu kết hợp hai cách phân loại thực hành của học phần, hành vi này thuộc nhóm nào?",
      "options": [
        "Điểm tấn công: can thiệp ứng dụng trên máy người chơi; Mục đích: biết thông tin bị che giấu",
        "Điểm tấn công: can thiệp đường truyền mạng (lợi dụng độ trễ cập nhật dữ liệu); Mục đích: tăng tài nguyên, chỉ số",
        "Điểm tấn công: tự động hóa thao tác chơi; Mục đích: vượt giới hạn năng lực con người",
        "Điểm tấn công: lợi dụng sự phối hợp giữa người chơi; Mục đích: thao túng thời điểm thoát trận"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.1.3a và 4.1.3b, ví dụ World of Warcraft lợi dụng khoảng thời gian trễ khi hệ thống cập nhật dữ liệu qua mạng thuộc Nhóm 2 theo điểm tấn công (can thiệp đường truyền mạng) và nhằm mục đích tăng tài nguyên, chỉ số (nhân đôi vàng).",
      "term": "Phân loại theo điểm tấn công và mục đích"
    },
    {
      "id": "c4-38",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "co-ban",
      "question": "Trong bài viết kinh điển năm 2000 tổng kết kinh nghiệm từ loạt game Age of Empires, Matt Pritchard nêu quy tắc nổi tiếng nào về bảo mật và đường truyền trong game nhiều người chơi?",
      "options": [
        "Chỉ cần ẩn cấu trúc gói tin là đủ ngăn chặn hoàn toàn mọi cuộc tấn công từ máy khách",
        "Đường truyền Internet luôn an toàn nếu trò chơi chỉ có dưới 100 người chơi trực tuyến",
        "Trong mô hình khách-chủ, cần trao toàn bộ quyền xác nhận trạng thái cho máy khách để tối ưu bảo mật",
        "Che giấu không phải là bảo mật (obscurity is not security), mọi liên lạc trên đường truyền mở đều có thể bị chặn, phân tích, sửa đổi và trong game khách-chủ sự tin cậy vào máy chủ là tất cả"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.1.3c, Pritchard (2000) chia gian lận thành 6 nhóm và nêu các quy tắc nổi tiếng: kẻ gian sẽ tìm đến nếu game thành công; che giấu không phải là bảo mật (obscurity is not security); mọi liên lạc trên đường truyền mở đều có thể bị chặn, phân tích và sửa đổi; trong game khách-chủ, sự tin cậy vào máy chủ là tất cả.",
      "term": "Quy tắc Pritchard (2000)"
    },
    {
      "id": "c4-39",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "van-dung",
      "question": "Khi xem xét danh sách 15 hình thức gian lận (A đến O) và chiều phân loại 'chủ thể gian lận' của Yan & Randell (2005), nhận định nào sau đây là chính xác?",
      "options": [
        "Tất cả 15 hình thức đều hoàn toàn đặc thù cho game online và chỉ do người chơi đơn lẻ bên ngoài thực hiện",
        "Chỉ có 4 hình thức đặc thù cho game online; nhà vận hành và nhân viên nội bộ luôn được giả định là hoàn toàn trung thực",
        "Có 7 hình thức (A, B, C, D, E, F, H) đặc thù với game online, 8 hình thức còn lại là chung với các ứng dụng mạng khác; chủ thể gian lận bao gồm cả nhà vận hành hoặc sự cấu kết với người bên trong nhà vận hành",
        "Danh sách 15 hình thức chỉ tập trung vào tấn công vật lý vào máy chơi game console và bỏ qua lỗ hổng con người"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.1.3d, Yan & Randell (2005) xếp 7 hình thức A, B, C, D, E, F, H là đặc thù game online và 8 hình thức còn lại là 'chung' (gặp ở ứng dụng mạng khác). Ở chiều chủ thể gian lận, họ tính cả trường hợp độc lập (người chơi đơn lẻ hoặc riêng nhà vận hành) và hợp tác (nhiều người chơi hoặc người chơi cấu kết với người bên trong nhà vận hành).",
      "term": "15 hình thức gian lận A-O"
    },
    {
      "id": "c4-40",
      "chapter": 4,
      "section": "4.1.4 Mô hình tin cậy",
      "difficulty": "tinh-huong",
      "question": "Một studio chuyển kiến trúc tựa game hành động nhiều người chơi từ kiểu lưu dữ liệu nhân vật cục bộ như Diablo (1996) sang kiểu 'realm' lưu trên máy chủ như Diablo II (2000). Đội ngũ phát triển phải chuẩn bị cho sự đánh đổi kỹ thuật và nhóm gian lận còn sót lại nào?",
      "options": [
        "Chi phí máy chủ tăng cao do phải mô phỏng thế giới game, cần dự đoán phía máy khách và bù trễ để phản hồi mượt; các gian lận còn lại gồm đọc thông tin thừa, tự động hóa đầu vào và lợi dụng độ trễ",
        "Chi phí máy chủ giảm mạnh xuống gần bằng 0, phản hồi trở nên tức thời hơn và mọi dạng bot hay aimbot đều bị triệt tiêu hoàn toàn",
        "Không thể kiểm soát sửa máu và đạn trên máy khách nữa nhưng lại loại bỏ hoàn toàn nhu cầu chống lộ thông tin vị trí đối thủ",
        "Nhân vật trên 'realm' vẫn dễ bị sửa trực tiếp từ ổ cứng như chế độ 'open' nên không mang lại cải thiện nào về chống sửa dữ liệu"
      ],
      "answer": 0,
      "explanation": "Theo bảng so sánh và ví dụ Diablo/Diablo II ở mục 4.1.4b, chuyển sang server-authoritative giúp chống sửa dữ liệu tốt nhưng đánh đổi bằng chi phí máy chủ cao và phải dùng dự đoán phía máy khách, bù trễ để mượt; gian lận không biến mất hoàn toàn mà thu hẹp về đọc thông tin thừa, tự động hóa đầu vào (bot, aimbot) và lợi dụng độ trễ.",
      "term": "Đánh đổi server-authoritative"
    },
    {
      "id": "c4-41",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "co-ban",
      "question": "Theo phần Ghi nhớ mục 4.2 và bảng Thuật ngữ Chương 4, biện pháp kỹ thuật đúng để phòng chống hành vi sửa đổi hoặc chia sẻ tệp lưu game trên máy chơi game console là gì?",
      "options": [
        "Chỉ sử dụng hàm băm không khóa (như băm thông thường) lưu ngay cạnh tệp dữ liệu trên ổ cứng",
        "Sử dụng mã xác thực thông điệp (MAC) hoặc chữ ký có khóa bí mật, không dùng hàm băm không khóa",
        "Đổi phần mở rộng của tệp lưu game sang tên khác để người chơi không biết vị trí lưu",
        "Xóa toàn bộ tệp lưu game sau mỗi lần người chơi tắt máy chơi game"
      ],
      "answer": 1,
      "explanation": "Theo phần Ghi nhớ mục 4.2 và Thuật ngữ Chương 4, trên console kẻ gian có thể sửa hoặc chia sẻ file lưu game; cách phòng chống là dùng MAC (Message Authentication Code - mã kiểm tra toàn vẹn tạo bằng khóa bí mật) hoặc chữ ký có khóa, không dùng hàm băm không khóa.",
      "term": "Mã xác thực thông điệp (MAC)"
    },
    {
      "id": "c4-42",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "van-dung",
      "question": "Phát biểu nào sau đây ghép ĐÚNG vai trò của các khái niệm liên quan đến tấn công và phòng chống sửa bộ nhớ trong game?",
      "options": [
        "ASLR là bảng địa chỉ gian lận chia sẻ trên mạng; làm rối dữ liệu là kỹ thuật làm tường trong suốt trên màn hình",
        "Cheat table là cơ chế bảo vệ của hệ điều hành; con trỏ (pointer) là phần mềm quét chữ ký tiến trình ở chế độ nhân",
        "Map hack là kỹ thuật lưu tách biến máu trong RAM; công cụ sửa bộ nhớ là tính năng nén dữ liệu gói tin mạng",
        "Cheat table là tập chuỗi con trỏ, địa chỉ, kiểu dữ liệu tìm sẵn để chia sẻ; ASLR nạp chương trình ở vị trí ngẫu nhiên mỗi lần chạy; làm rối dữ liệu (lưu tách, lưu gián tiếp, mã hóa đơn giản) khiến công cụ quét khó tìm giá trị"
      ],
      "answer": 3,
      "explanation": "Theo phần Ghi nhớ mục 4.2 và bảng Thuật ngữ Chương 4, cheat table chứa chuỗi con trỏ, địa chỉ, kiểu dữ liệu tìm sẵn; con trỏ (pointer) là ô nhớ chứa địa chỉ ô nhớ khác; ASLR nạp chương trình ở vị trí ngẫu nhiên mỗi lần chạy; làm rối dữ liệu (data obfuscation) gồm lưu tách, lưu gián tiếp, mã hóa đơn giản để chống công cụ quét bộ nhớ.",
      "term": "ASLR và Làm rối dữ liệu"
    },
    {
      "id": "c4-43",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "van-dung",
      "question": "Hai ví dụ về Pirates of the Caribbean Online và EVE Online được nhắc trong phần Ghi nhớ mục 4.2 minh họa bài học nào về bảo vệ mã chương trình game?",
      "options": [
        "Mã chương trình cũng là dữ liệu nên sửa hằng số cấu hình là sửa luật chơi (Pirates of the Caribbean Online), còn mô hình máy chủ toàn quyền giúp vô hiệu hóa hậu quả khi bị lộ mã (EVE Online)",
        "Mã chương trình chạy trên máy khách luôn bất khả xâm phạm nên không cần triển khai kiểm tra ở máy chủ",
        "Chỉ cần biên dịch sang mã máy thì không ai có thể đọc hay sửa đổi các hằng số cấu hình cục bộ",
        "Mọi game bị lộ mã nguồn phía máy khách đều chắc chắn phải đóng cửa do không thể bảo vệ bằng máy chủ"
      ],
      "answer": 0,
      "explanation": "Theo phần Ghi nhớ mục 4.2, mã chương trình cũng là dữ liệu: việc sửa hằng số cấu hình phía máy khách thực chất là sửa luật chơi (như vụ Pirates of the Caribbean Online), còn kiến trúc máy chủ toàn quyền giúp vô hiệu hóa hậu quả của việc lộ mã phía máy khách (như trường hợp EVE Online).",
      "term": "Bảo vệ mã chương trình"
    },
    {
      "id": "c4-44",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "co-ban",
      "question": "Vì sao phần mềm chống gian lận chuyển xuống chạy ở chế độ nhân (kernel mode), và điểm khác biệt đáng chú ý về thời điểm chạy giữa trình điều khiển của RICOCHET với Riot Vanguard là gì?",
      "options": [
        "Để giảm dung lượng cài đặt game; RICOCHET chạy vĩnh viễn ngay cả khi gỡ game, còn Vanguard chỉ chạy trên trình duyệt",
        "Để tự động sửa lỗi phần cứng card đồ họa; cả RICOCHET và Vanguard đều chỉ chạy ở chế độ người dùng (user mode)",
        "Để đối phó với công cụ gian lận dùng driver cấp nhân, giám sát và chặn mở 'tay cầm' (handle) tới tiến trình game; RICOCHET chỉ chạy khi game mở còn Vanguard khởi động cùng hệ điều hành",
        "Để thay thế hoàn toàn máy chủ toàn quyền; RICOCHET khởi động cùng BIOS còn Vanguard chỉ kích hoạt khi có báo cáo từ người chơi"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.2.3a và 4.2.3b, khi gian lận dùng driver cấp nhân để đọc bộ nhớ và ẩn mình khỏi user-mode anti-cheat, anti-cheat chuyển xuống kernel mode để giám sát tiến trình và chặn mở handle tới game. Driver của RICOCHET chỉ chạy khi game mở, trong khi Riot Vanguard khởi động cùng hệ điều hành để ngăn gian lận nạp trước.",
      "term": "User mode và Kernel mode"
    },
    {
      "id": "c4-45",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "van-dung",
      "question": "Tranh luận năm 2005 xoay quanh hệ thống chống gian lận Warden của Blizzard (liên quan đến Greg Hoglund và Gary McGraw) cho thấy vấn đề cốt lõi nào của anti-cheat phía máy khách?",
      "options": [
        "Tòa án bang California đã ra phán quyết hình sự cấm hoàn toàn mọi phần mềm chống gian lận trên máy tính cá nhân",
        "Mâu thuẫn cố hữu giữa nhu cầu quyền giám sát tiến trình/cửa sổ để tìm dấu hiệu gian lận với lo ngại xâm phạm quyền riêng tư trên máy cá nhân, dù nhà phát hành khẳng định không thu thập định danh cá nhân và đã ghi trong điều khoản sử dụng",
        "Warden chứng minh rằng chỉ cần quét tiêu đề cửa sổ ở chế độ người dùng là đủ chặn mọi driver gian lận cấp nhân mà không gây tranh cãi",
        "Greg Hoglund phát triển công cụ 'The Governor' cho Blizzard nhằm tăng tốc độ quét bộ nhớ của Warden lên gấp đôi"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.2.3b, Greg Hoglund dùng 'The Governor' phát hiện Warden quét bộ nhớ tiến trình khác và đọc tiêu đề cửa sổ; Gary McGraw nêu ý kiến cá nhân (không phải phán quyết) rằng Warden có thể vi phạm luật chống phần mềm gián điệp bang California, còn Blizzard khẳng định chỉ tìm dấu hiệu gian lận và đã nêu trong điều khoản sử dụng. Điều này phản ánh mâu thuẫn cố hữu giữa quyền kiểm soát và rủi ro riêng tư.",
      "term": "Warden và quyền riêng tư"
    },
    {
      "id": "c4-46",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "tinh-huong",
      "question": "Một nhà phát hành game bắn súng chỉ dựa vào khóa tài khoản và chặn địa chỉ IP để xử lý kẻ gian, đồng thời tin rằng cài anti-cheat cấp nhân là đủ nên không cần đầu tư máy chủ toàn quyền. Nhận định nào sau đây chỉ ra đúng lỗ hổng trong chiến lược này?",
      "options": [
        "Chặn địa chỉ IP là biện pháp mạnh nhất không thể vượt qua, nhưng anti-cheat cấp nhân lại không thể giám sát tiến trình game",
        "Khóa tài khoản và chặn IP hoàn toàn thay thế được HWID ban, chỉ cần bổ sung thêm cơ chế phạt cứng ngay lập tức",
        "Anti-cheat cấp nhân đã đủ ngăn mọi gian lận sửa dữ liệu nên việc chuyển sang máy chủ toàn quyền là lãng phí không cần thiết",
        "Chặn địa chỉ IP dễ bị né bằng cách đổi mạng, còn anti-cheat phía máy khách chỉ là một lớp bổ trợ, không thể thay thế thiết kế máy chủ toàn quyền và phân tích hành vi phía máy chủ"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.2.3b, chặn địa chỉ IP rất dễ bị né bằng cách đổi mạng (nên các hãng mới dùng thêm HWID ban cho người tái phạm), và các chuyên gia luôn nhấn mạnh anti-cheat phía máy khách chỉ là một lớp phòng vệ, không thay thế được thiết kế máy chủ toàn quyền và phân tích phía máy chủ.",
      "term": "Nhiều lớp chống gian lận"
    },
    {
      "id": "c4-47",
      "chapter": 4,
      "section": "4.3 Các nguy cơ tấn công mạng để thực hiện gian lận",
      "difficulty": "co-ban",
      "question": "Theo phân tích của Davis (2009) ở phần mở đầu mục 4.3, chế độ chơi mạng đòi hỏi ba yêu cầu nào mà game chơi đơn không cần, và nhóm game nào đặc biệt đáng lo ngại trước các cuộc tấn công qua đường truyền mạng?",
      "options": [
        "Tính toán thời gian chính xác (việc trước/sau), xử lý chặt chẽ mua bán trao đổi và quản lý tương tác giữa nhiều người chơi; đặc biệt đáng lo với game console (khó tấn công trực tiếp chương trình hơn) và game trực tuyến rất đông người chơi",
        "Đồ họa 3D chân thực, âm thanh vòm và bộ nhớ RAM lớn; đặc biệt đáng lo với game giải đố chơi đơn ngoại tuyến",
        "Hỗ trợ tay cầm không dây, chế độ lưu tự động và bảng xếp hạng cục bộ; chỉ đáng lo với game chạy trên máy tính cá nhân",
        "Mã hóa ổ cứng người chơi, chạy driver cấp nhân và tích hợp cửa hàng vật phẩm; chỉ xảy ra ở game trên trình duyệt web"
      ],
      "answer": 0,
      "explanation": "Theo mở đầu mục 4.3, chơi mạng đòi hỏi ba điều chơi đơn không cần: tính toán thời gian chính xác, xử lý chặt chẽ mua bán/trao đổi và quản lý tương tác nhiều người chơi. Davis (2009) nhận xét tấn công mạng đặc biệt đáng lo với game console (nơi tấn công trực tiếp chương trình khó hơn) và game trực tuyến rất đông người chơi.",
      "term": "Nguy cơ tấn công mạng game"
    },
    {
      "id": "c4-48",
      "chapter": 4,
      "section": "4.3.1 Kiến trúc mạng và đồng bộ",
      "difficulty": "van-dung",
      "question": "Nhận định nào sau đây mô tả đúng về biến thể 'máy chủ do người chơi làm chủ phòng' (listen server/host) và cách hạn chế gian lận khi game bắt buộc dùng mô hình ngang hàng (peer-to-peer)?",
      "options": [
        "Trong listen server, người làm chủ phòng không có lợi thế nào; trong mô hình ngang hàng, đồng bộ trạng thái (gửi kết quả) an toàn hơn đồng bộ hành động",
        "Listen server là tên gọi khác của proxy phòng thủ; trong mô hình ngang hàng, chỉ cần mã hóa file lưu là chặn được toàn bộ gian lận mạng",
        "Trong listen server (phổ biến trên console), người làm chủ phòng có lợi thế đặc biệt như vụ Halo 2; trong mô hình ngang hàng, nên dùng đồng bộ hành động kết hợp mỗi máy tự kiểm tra lệnh của máy khác và định kỳ so khớp trạng thái",
        "Listen server luôn áp dụng giao dịch ACID tốt hơn máy chủ chuyên dụng; trong mô hình ngang hàng, không có bất kỳ biện pháp nào giúp phát hiện máy khách lệch trạng thái"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.3.1a và 4.3.1b, biến thể listen server/host (phổ biến trên console) trao lợi thế đặc biệt cho người chơi làm chủ phòng (như vụ Halo 2). Với mô hình ngang hàng, gửi ý định (đồng bộ hành động) kết hợp mỗi máy tự kiểm tra lệnh của máy khác và định kỳ so khớp trạng thái (theo gợi ý kiểm tra đồng bộ của Pritchard, 2000) giúp phát hiện máy khách bị sửa hoặc lệch trạng thái.",
      "term": "Listen server và kiểm tra đồng bộ P2P"
    },
    {
      "id": "c4-49",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "tinh-huong",
      "question": "Để tăng cường phòng thủ nhiều lớp (defense in depth), một công ty game giao nhóm A viết lõi máy chủ game và nhóm B viết proxy phòng thủ đặt phía trước. Tuy nhiên, để kịp tiến độ, nhóm B sao chép nguyên đoạn mã kiểm tra dữ liệu đầu vào của nhóm A dán sang proxy. Hệ quả kỹ thuật của cách làm này theo Davis (2009) là gì?",
      "options": [
        "Giúp proxy chuyển sang trạng thái lưu toàn bộ phiên chơi của từng người dùng nên tăng gấp đôi tốc độ xử lý",
        "Làm mất đi lợi ích ngầm của việc phát triển độc lập vì cùng một lỗi kiểm tra sẽ xuất hiện ở cả proxy lẫn lõi game thay vì có hai cơ hội phát hiện độc lập",
        "Khiến proxy không còn sử dụng được trong mô hình mạng khách-chủ mà chỉ chạy được ở mô hình ngang hàng",
        "Bắt buộc lõi game phải xử lý trực tiếp dữ liệu thô chưa qua kiểm tra định dạng nhưng lại loại bỏ hoàn toàn mọi lỗi cú pháp"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.3.3b, lợi ích ngầm của proxy phòng thủ là khi do một nhóm khác viết độc lập, một lỗi sẽ có hai cơ hội bị phát hiện (ở proxy và ở game). Điều kiện bắt buộc là hai bên không được chép lẫn mã kiểm tra của nhau, nếu không cùng một lỗi sẽ tồn tại ở cả hai nơi.",
      "term": "Defense in depth"
    },
    {
      "id": "c4-50",
      "chapter": 4,
      "section": "4.3 Các nguy cơ tấn công mạng để thực hiện gian lận",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 4 và mục 4.3.1, hai khái niệm 'Gian lận nhìn trước' (Look-ahead cheat) và 'ACID' được hiểu chính xác như thế nào?",
      "options": [
        "Look-ahead cheat là dùng camera ngoài game xem màn hình đối thủ; ACID là bốn bước phát hiện bot bằng học máy",
        "Look-ahead cheat là xóa sương mù chiến tranh trong game chiến thuật; ACID là chuẩn mã hóa gói tin giữa máy khách và proxy",
        "Look-ahead cheat là tự động bóp cò khi tâm ngắm trùng đối thủ; ACID là bốn cấp độ xử phạt từ cảnh cáo đến cấm phần cứng",
        "Look-ahead cheat là trì hoãn hành động của mình để biết trước hành động đối thủ; ACID là bốn tính chất của giao dịch cơ sở dữ liệu (Atomicity, Consistency, Isolation, Durability)"
      ],
      "answer": 3,
      "explanation": "Theo bảng Thuật ngữ Chương 4 (và mục 4.3.1a, 4.3.3c), Look-ahead cheat là việc trì hoãn hành động của mình để biết trước hành động của đối thủ, còn ACID là bốn tính chất của giao dịch cơ sở dữ liệu (Atomicity, Consistency, Isolation, Durability) giúp đảm bảo an toàn khi mua bán, trao đổi trong game.",
      "term": "Look-ahead cheat và ACID"
    },
    {
      "id": "c4-51",
      "chapter": 4,
      "section": "4.4.1 Khái niệm hỗ trợ tự động",
      "difficulty": "tinh-huong",
      "question": "Một game nhập vai trực tuyến cho phép người chơi dùng chuột gaming gán phím tắt đơn giản (trong giới hạn cho phép). Tuy nhiên, một người chơi lập trình lại macro trên chuột để chỉ cần nhấn một phím duy nhất là nhân vật tự thực hiện hoàn hảo cả chuỗi kỹ năng tối ưu kéo dài nhiều giây. Theo dải liên tục ở mục 4.4.1, hành vi này chuyển dịch như thế nào?",
      "options": [
        "Từ 'vùng xám' (phụ thuộc quy định cho phép trong giới hạn) vượt ranh giới sang gian lận vì thực hiện chuỗi hành động tối ưu vượt quá giới hạn nhà phát hành cho phép",
        "Vẫn nằm trong nhóm hoàn toàn hợp lệ vì macro được lưu trên phần cứng chuột chứ không cài phần mềm bên thứ ba vào ổ cứng",
        "Chuyển từ gian lận sang tính năng hỗ trợ có sẵn vì bất kỳ ai mua cùng mẫu chuột đó đều làm được",
        "Được xếp vào nhóm khai thác lỗi (exploit) của lõi trò chơi chứ không liên quan đến hỗ trợ tự động"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.4.1, dải liên tục hỗ trợ tự động gồm: hợp lệ (tính năng có sẵn của nhà phát hành), vùng xám (add-on, bàn phím/chuột có macro trong giới hạn cho phép) và gian lận. Nếu vượt giới hạn cho phép (ví dụ một phím bấm thực hiện cả chuỗi hành động tối ưu) thì trở thành gian lận.",
      "term": "Vùng xám hỗ trợ tự động"
    },
    {
      "id": "c4-52",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động",
      "difficulty": "co-ban",
      "question": "Sự khác biệt giữa công cụ 'chơi mạnh' (strong play tool) và tấn công lập danh mục (catalog attack) trong mục 4.4.2 là gì?",
      "options": [
        "Công cụ 'chơi mạnh' chỉ chạy trên game bắn súng FPS; tấn công lập danh mục chỉ áp dụng cho game chiến thuật thời gian thực",
        "Công cụ 'chơi mạnh' không chơi thay mà gợi ý nước đi đủ tốt (như Scrabble, cờ vua); tấn công lập danh mục thu thập và lưu lại toàn bộ câu hỏi cùng đáp án trong game đố vui để tra cứu lại",
        "Công cụ 'chơi mạnh' sửa trực tiếp bộ nhớ RAM để thắng ngay; tấn công lập danh mục gửi lặp lại gói tin mạng để nhân bản điểm số",
        "Công cụ 'chơi mạnh' là tính năng hợp lệ do nhà phát hành tạo sẵn; tấn công lập danh mục là hình thức macro bàn phím đơn giản nhất"
      ],
      "answer": 1,
      "explanation": "Theo mục 4.4.2, công cụ 'chơi mạnh' (strong play tool) gợi ý tập lựa chọn/nước đi đủ tốt để thắng phần lớn đối thủ (như gợi ý từ trong Scrabble theo Davis 2009 hoặc engine cờ vua theo Yan & Randell 2005); còn tấn công lập danh mục (catalog attack) thu thập, lưu lại toàn bộ câu hỏi và đáp án game đố vui để dùng lại.",
      "term": "Strong play tool và Catalog attack"
    },
    {
      "id": "c4-53",
      "chapter": 4,
      "section": "4.4.4 Hệ quả của bot và RMT",
      "difficulty": "van-dung",
      "question": "Bên cạnh gây lạm phát và mất cân bằng tài nguyên, hoạt động cày tài nguyên để bán (gold farming) và thị trường ngầm RMT quy mô lớn còn gây ra những tác động và rủi ro an ninh kèm theo nào được nêu ở mục 4.4.4?",
      "options": [
        "Làm giảm độ trễ đường truyền mạng của toàn máy chủ nhưng tăng tốc độ khung hình cho người chơi thật",
        "Giúp nhà phát hành giảm chi phí vận hành máy chủ nhờ bot thay người chơi thật kiểm thử bản đồ",
        "Bot lập lộ trình tối ưu vét sạch các bãi quái cố định lấn át người chơi thật, đồng thời thị trường ngầm gắn với tài khoản bị đánh cắp, thẻ thanh toán gian lận và lừa đảo người mua - người bán",
        "Chỉ làm ảnh hưởng tới bảng xếp hạng đấu trường PvP mà không tác động đến người chơi thu thập tài nguyên hay an toàn tài khoản"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.4.4, ngoài lạm phát và mất cân bằng, gold farming còn dẫn tới chiếm khu vực cày cố định (Davis, 2009) khiến người chơi thật bị lấn át, và kéo theo rủi ro an ninh như tài khoản bị đánh cắp, thẻ thanh toán gian lận, lừa đảo giữa người mua và người bán (hình thức D của Yan & Randell).",
      "term": "Chiếm khu vực cày và rủi ro RMT"
    },
    {
      "id": "c4-54",
      "chapter": 4,
      "section": "4.4.5 Phát hiện và hạn chế công cụ tự động",
      "difficulty": "tinh-huong",
      "question": "Để hạn chế bot cày quái trong một game MMORPG, đội ngũ thiết kế đề xuất đồng thời: (1) chèn thử thách kiểu CAPTCHA ở tần suất vừa phải và (2) ngẫu nhiên hóa vị trí, thời gian xuất hiện cũng như hành vi của quái vật thay vì để cố định. Mục đích và lưu ý thiết kế của hai biện pháp này là gì?",
      "options": [
        "CAPTCHA kiểm tra người hay máy nhưng phải ở mức vừa phải để tránh làm phiền người chơi thật; ngẫu nhiên hóa phá lộ trình lặp lại của bot đồng thời khiến thế giới game trở nên 'thật' hơn",
        "CAPTCHA sẽ khóa vĩnh viễn mọi công cụ đọc màn hình 100%, còn ngẫu nhiên hóa giúp giảm chi phí thuê máy chủ trung tâm",
        "Cả hai biện pháp đều nhằm ép người chơi phải cài đặt trình điều khiển chống gian lận cấp nhân khi khởi động máy",
        "CAPTCHA chỉ nên hiển thị trong trận đấu PvP căng thẳng, còn ngẫu nhiên hóa chỉ áp dụng cho giá bán vật phẩm trong cửa hàng"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.4.5b và 4.4.5c, kiểm tra người hay máy (CAPTCHA, câu hỏi tình huống) cần giữ ở mức vừa phải để không gây phiền hà cho người chơi thật; còn ngẫu nhiên hóa vị trí, thời gian và hành vi quái (Davis, 2009) vừa phá lộ trình lặp lại của bot vừa làm thế giới game sinh động, 'thật' hơn.",
      "term": "Ngẫu nhiên hóa và kiểm tra người-máy"
    },
    {
      "id": "c4-55",
      "chapter": 4,
      "section": "4.5.1 Lỗi thiết kế bị khai thác",
      "difficulty": "van-dung",
      "question": "Theo mục 4.5.1, đâu là sự khác biệt giữa lỗi triển khai (implementation bug) với kẽ hở thiết kế (design loophole), và vì sao loại lỗi khai thác thiết kế thường xảy ra trong thực tế (như vụ Age of Conan tháng 5/2008)?",
      "options": [
        "Lỗi triển khai là lỗi do người chơi cố ý sửa mã máy khách; kẽ hở thiết kế là lỗi do đường truyền mạng bị trễ",
        "Lỗi triển khai thuộc nhóm tấn công tự động hóa; kẽ hở thiết kế chỉ xảy ra khi nhà phát hành không mua phần mềm chống gian lận",
        "Lỗi triển khai chỉ gặp ở game chơi đơn; kẽ hở thiết kế là do hacker xâm nhập cơ sở dữ liệu máy chủ sửa cấp độ nhân vật",
        "Lỗi triển khai là mã chạy khác với thiết kế, còn kẽ hở thiết kế là mã chạy đúng thiết kế nhưng chính luật chơi có lỗ hổng; thường xảy ra do vội vàng hoàn thành, quá chú trọng đồ họa/'trang trí' mà thiếu phân tích kỹ luật chơi"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.5.1, implementation bug là mã làm khác thiết kế còn design loophole là mã chạy đúng thiết kế nhưng luật chơi có lỗ hổng (cả hai thuộc hình thức L của Yan & Randell). Davis (2009) cho rằng nguyên nhân thường do vội vàng hoàn thành, tập trung vào đồ họa/'trang trí' hơn là kiểm tra kỹ hệ thống luật chơi.",
      "term": "Implementation bug và Design loophole"
    },
    {
      "id": "c4-56",
      "chapter": 4,
      "section": "4.5.3 Điểm yếu đặc thù theo thể loại game",
      "difficulty": "tinh-huong",
      "question": "Một công ty tổ chức giải đấu game đố vui (trivia) trực tuyến với giải thưởng tiền mặt lớn, nhưng lo ngại kẻ gian lập danh mục câu hỏi - đáp án do chi phí soạn câu hỏi mới rất cao so với chi phí sao chép. Dựa theo Bảng 4.15 ở mục 4.5.3, bộ giải pháp nào phù hợp nhất?",
      "options": [
        "Công khai toàn bộ đáp án ngay sau mỗi câu hỏi, tăng tốc độ bấm phím và cho phép người chơi đặt cược phụ cho nhau",
        "Không công bố đáp án từng câu, tách ngân hàng câu hỏi riêng cho giải lớn, chèn câu hỏi mồi, theo dõi tỷ lệ trả lời đúng bất thường và tổ chức nhiều vòng với vòng cuối gặp mặt trực tiếp",
        "Chuyển toàn bộ trò chơi sang cơ chế vật lý thời gian thực và yêu cầu mọi thí sinh dùng kiến trúc mạng ngang hàng",
        "Giữ nguyên một ngân hàng câu hỏi công khai duy nhất nhưng bắt người chơi tự sinh số ngẫu nhiên chọn câu hỏi trên máy khách"
      ],
      "answer": 1,
      "explanation": "Theo Bảng 4.15 (mục 4.5.3), với game đố vui (trivia) dễ bị lập danh mục câu hỏi - đáp án, các hướng khắc phục gồm: không công bố đáp án từng câu, tách ngân hàng câu hỏi cho giải lớn, theo dõi tỷ lệ trả lời đúng bất thường, dùng câu hỏi mồi, chia nhiều vòng và tổ chức vòng cuối gặp mặt trực tiếp.",
      "term": "Phòng chống gian lận game đố vui"
    },
    {
      "id": "c4-57",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "co-ban",
      "question": "Theo Nguyên tắc 3 (Ngẫu nhiên hóa có kiểm soát) và Nguyên tắc 6 (Coi chừng cái bẫy tiện lợi) trong mục 4.5.4, phát biểu nào sau đây là ĐÚNG?",
      "options": [
        "Số ngẫu nhiên quan trọng nên được sinh ngay trên máy khách để giảm tải máy chủ, và nên ưu tiên lối tắt tiện lợi tối đa cho trải nghiệm mượt mà",
        "Chỉ cần dùng số ngẫu nhiên cố định theo giờ hệ thống máy khách, còn trò chơi roulette nên cho phép đặt cược đến tận khi bóng dừng hẳn để tối đa doanh thu",
        "Số ngẫu nhiên quan trọng phải được sinh ở máy chủ hoặc bằng giao thức cùng tạo thay vì để máy khách tự sinh; đồng thời cần cảnh giác lối tắt tiện lợi vì chúng dễ mở lỗ hổng (như roulette an toàn hơn nếu đóng cược ngay khi bóng tung ra)",
        "Ngẫu nhiên hóa chỉ áp dụng cho giao diện đồ họa, còn bẫy tiện lợi là thuật ngữ chỉ các công cụ macro bàn phím do bên thứ ba bán"
      ],
      "answer": 2,
      "explanation": "Theo mục 4.5.4, Nguyên tắc 3 yêu cầu số ngẫu nhiên quan trọng phải sinh ở máy chủ hoặc bằng giao thức cùng tạo, không để máy khách tự sinh; Nguyên tắc 6 (Davis, 2009) cảnh báo các lối tắt vì tiện lợi hay doanh thu thường mở lỗ hổng (như roulette an toàn hơn nhiều nếu đóng cược ngay khi bóng được tung ra).",
      "term": "Bẫy tiện lợi và sinh số ngẫu nhiên"
    },
    {
      "id": "c4-58",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "co-ban",
      "question": "Hai nguyên tắc thiết kế chống gian lận số 8 (Tận dụng tính năng thiết kế cho an toàn) và số 9 (Thiết kế để phát hiện được) ở mục 4.5.4 đề xuất những cơ chế cụ thể nào?",
      "options": [
        "Tận dụng hệ thống xem lại trận đấu (replay), báo cáo người chơi và cộng đồng xem xét bằng chứng (như Overwatch) làm 'tai mắt'; ghi nhật ký chi tiết (ai, làm gì, lúc nào, từ đâu) và đặt sẵn 'bẫy' (honeypot) như vật phẩm mồi, đối thủ giả",
        "Tắt hoàn toàn tính năng xem lại trận đấu để kẻ gian không học được lối chơi, đồng thời không ghi nhật ký giao dịch để tiết kiệm dung lượng lưu trữ",
        "Giao toàn bộ quyền khóa tài khoản vĩnh viễn cho người chơi có hạng cao nhất và ẩn mọi thông báo về quy tắc xử lý tình huống rớt mạng",
        "Chỉ thu thập địa chỉ MAC của bộ định tuyến người chơi mà không cần ghi nhận thời điểm hay nội dung hành động trong trận đấu"
      ],
      "answer": 0,
      "explanation": "Theo mục 4.5.4, Nguyên tắc 8 nhấn mạnh tận dụng replay, báo cáo người chơi và cơ chế cộng đồng xem bằng chứng (như Overwatch của Counter-Strike) để biến người chơi trung thực thành 'tai mắt'; Nguyên tắc 9 yêu cầu ghi nhật ký đủ chi tiết (ai, làm gì, lúc nào, từ đâu) và đặt sẵn bẫy (honeypot) như vật phẩm mồi, đối thủ giả.",
      "term": "Honeypot và hệ thống Overwatch"
    },
    {
      "id": "c4-59",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "tinh-huong",
      "question": "Một studio triển khai hệ thống học sâu phía máy chủ tương tự VACNet để bắt aimbot. Sau một thời gian, các nhóm bán công cụ gian lận cập nhật phiên bản mới làm mượt chuyển động chuột và giới hạn tỷ lệ bắn trúng đầu ở mức gần giống người chơi khá. Đây là hạn chế nào của phát hiện dựa trên dữ liệu, và VACNet thực tế còn đòi hỏi điều kiện vận hành nào?",
      "options": [
        "Hạn chế xâm phạm quyền riêng tư máy khách; VACNet chỉ cần 1 máy tính cá nhân và hoạt động hiệu quả nhất với kẻ gian tinh vi",
        "Hạn chế phải biết trước chữ ký tệp tin công cụ gian lận; VACNet tự động cấm ngay mà không cần dữ liệu gán nhãn",
        "Hạn chế không áp dụng được cho máy chủ toàn quyền; VACNet chỉ phân tích lưu lượng mạng ngang hàng mà bỏ qua chuyển động ngắm bắn",
        "Hạn chế kẻ gian thích nghi (làm mượt, giới hạn aimbot nằm trong phân phối người bình thường); bên cạnh đó hệ thống cần lượng dữ liệu gán nhãn và tài nguyên tính toán lớn (VACNet dùng khoảng 1.700 CPU hằng ngày và chủ yếu hiệu quả với kẻ gian 'lộ liễu')"
      ],
      "answer": 3,
      "explanation": "Theo mục 4.6.1b và bảng ở mục 4.6.1c, bên cạnh dương tính giả, phát hiện dựa trên dữ liệu còn gặp hạn chế kẻ gian thích nghi (làm mượt/giới hạn aimbot nằm trong phân phối người bình thường), cần nhiều dữ liệu gán nhãn và tài nguyên tính toán lớn (VACNet được tường thuật dùng khoảng 1.700 CPU hằng ngày và chủ yếu hiệu quả với kẻ gian 'lộ liễu'), khó giải thích và chậm hơn phát hiện chữ ký.",
      "term": "Hạn chế phát hiện dựa trên dữ liệu"
    },
    {
      "id": "c4-60",
      "chapter": 4,
      "section": "4.6.2 & 4.6.3 Khía cạnh pháp lý",
      "difficulty": "van-dung",
      "question": "Đối chiếu số liệu hai vụ kiện quốc tế nổi bật ở mục 4.6.2 (Blizzard - Bossland và Bungie - AimJunkies) với khung pháp lý Việt Nam ở mục 4.6.3, nhận định nào sau đây là CHÍNH XÁC?",
      "options": [
        "Vụ Blizzard - Bossland (2017) kết thúc bằng phán quyết bồi thẩm đoàn 63.210 USD, còn Việt Nam không có điều khoản nào trong Luật SHTT bảo hộ phần mềm game",
        "Blizzard - Bossland (2017) là phán quyết vắng mặt khoảng 8,56 triệu USD (vượt qua Warden); Bungie - AimJunkies gồm phán quyết trọng tài 2023 khoảng 4,3 triệu USD theo DMCA và bồi thẩm đoàn 5/2024 63.210 USD về bản quyền; tại Việt Nam kết hợp Nghị định 147/2024, 174/2026, BLHS 2015 và Luật SHTT",
        "Cả hai vụ Blizzard - Bossland và Bungie - AimJunkies đều xử phạt hành chính cá nhân sử dụng cheat tại tòa án châu Âu theo quy tắc 2 đến 3 triệu đồng",
        "Tại Việt Nam, Điều 69 Nghị định 147/2024/NĐ-CP miễn toàn bộ trách nhiệm pháp lý cho người chơi nếu chỉ mua bán vật phẩm ảo trong khuôn khổ trò chơi điện tử"
      ],
      "answer": 1,
      "explanation": "Theo Ghi nhớ mục 4.6 và mục 4.6.2, 4.6.3: Blizzard - Bossland (2017) là phán quyết vắng mặt khoảng 8,56 triệu USD bồi thường theo luật định vì vượt qua Warden; Bungie - AimJunkies có phán quyết trọng tài 2023 khoảng 4,3 triệu USD (DMCA) và bồi thẩm đoàn 5/2024 là 63.210 USD (vi phạm bản quyền); còn tại Việt Nam áp dụng kết hợp Nghị định 147/2024/NĐ-CP (Điều 57, 69), Nghị định 174/2026/NĐ-CP, BLHS 2015 (Điều 285, 286, 289) và Luật SHTT.",
      "term": "So sánh pháp lý quốc tế và Việt Nam"
    },
    {
      "id": "c5-01",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo khoản 42 Điều 3 Nghị định 147/2024/NĐ-CP được trình bày ở phần Thuật ngữ then chốt, thẻ game được định nghĩa như thế nào?",
      "options": [
        "Thẻ thanh toán đa năng do ngân hàng phát hành để nạp tiền vào mọi trò chơi trực tuyến hợp pháp trên thị trường",
        "Thẻ trả trước viễn thông được doanh nghiệp game kết nối để quy đổi ngược vật phẩm ảo thành tiền mặt cho người chơi",
        "Thẻ nội bộ do doanh nghiệp phát hành, chỉ dùng để nạp tiền vào game hợp pháp của doanh nghiệp đó hoặc cùng tập đoàn, nhóm công ty",
        "Thẻ quà tặng do kho ứng dụng phân phối dùng để mua vật phẩm số thông qua Google Play Billing và In-App Purchase"
      ],
      "answer": 2,
      "explanation": "Theo khoản 42 Điều 3 Nghị định 147/2024/NĐ-CP (phần Thuật ngữ then chốt Chương 5), thẻ game là thẻ nội bộ do doanh nghiệp phát hành, chỉ dùng để nạp tiền vào trò chơi hợp pháp của doanh nghiệp đó hoặc doanh nghiệp cùng tập đoàn, nhóm công ty.",
      "term": "Thẻ game"
    },
    {
      "id": "c5-02",
      "chapter": 5,
      "section": "Tình huống dẫn nhập",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống dẫn nhập, trưởng nhóm Studio Sao Việt dự định tuần sau đưa game đấu trường 5 đấu 5 Rồng Lửa Arena lên Google Play và App Store kèm chạy quảng cáo ngay. Nhận định nào sau đây phản ánh đúng vướng mắc pháp lý của kế hoạch này?",
      "options": [
        "Chỉ cần phát hành bản thử qua kênh kiểm thử mở trên Google Play và TestFlight thì doanh nghiệp sẽ được miễn nghĩa vụ pháp lý tại Việt Nam",
        "Bản thử cho người dùng Việt Nam chơi thật vẫn chịu nghĩa vụ pháp lý, đồng thời việc quảng cáo game khi chưa có quyết định phát hành bị cấm theo khoản 8 Điều 54 Nghị định 147/2024/NĐ-CP",
        "Khi Apple và Google đã xét duyệt cho phép tải ứng dụng lên kho tại Việt Nam thì trò chơi tự động không phải thực hiện thủ tục giấy tờ với cơ quan nhà nước",
        "Do Rồng Lửa Arena được phát triển bởi một studio nước ngoài nên Sao Việt chỉ cần đăng ký nhãn tuổi IARC trên kho mà không cần phân loại nhóm G1-G4"
      ],
      "answer": 1,
      "explanation": "Theo Tình huống dẫn nhập Chương 5, bản thử cho người dùng Việt Nam chơi thật vẫn chịu nghĩa vụ pháp lý tại Việt Nam, và khoản 8 Điều 54 Nghị định 147/2024/NĐ-CP cấm quảng cáo trò chơi khi chưa có quyết định phát hành.",
      "term": "Quảng cáo trước khi có quyết định phát hành"
    },
    {
      "id": "c5-03",
      "chapter": 5,
      "section": "5.1.1 Hai cổng kiểm soát và ba chủ thể",
      "difficulty": "co-ban",
      "question": "Theo mục 5.1 và Tóm tắt Chương 5, một trò chơi điện tử muốn đến tay người chơi Việt Nam phải vượt qua hai cổng kiểm soát độc lập nào?",
      "options": [
        "Cổng nhà nước (giấy tờ theo pháp luật Việt Nam, hậu kiểm và xử phạt) và cổng nền tảng phân phối (xét duyệt, chính sách riêng của kho ứng dụng hoặc cửa hàng)",
        "Cổng kiểm định mã nguồn của studio phát triển trò chơi và cổng kết nối thanh toán của các tổ chức trung gian thanh toán trong nước",
        "Cổng thẩm định nội dung của Hội đồng tư vấn trò chơi điện tử và cổng cấp nhãn xếp hạng độ tuổi quốc tế IARC trên thiết bị di động",
        "Cổng quản lý hạ tầng máy chủ của doanh nghiệp viễn thông và cổng kiểm duyệt quảng cáo của các mạng quảng cáo bên thứ ba"
      ],
      "answer": 0,
      "explanation": "Mục 5.1.1 và Tóm tắt Chương 5 nêu rõ hai cổng kiểm soát độc lập là cổng nhà nước (theo Nghị định 147/2024/NĐ-CP) và cổng nền tảng phân phối; được nền tảng duyệt không thay cho giấy phép và ngược lại.",
      "term": "Hai cổng kiểm soát độc lập"
    },
    {
      "id": "c5-04",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "co-ban",
      "question": "Trong bảng phân loại các nhóm nền tảng phân phối tại mục 5.1.2, nhóm nền tảng nào được đánh giá là khép kín nhất và đòi hỏi hợp đồng cùng quy trình chứng nhận kỹ thuật riêng với hãng trước khi lên cửa hàng?",
      "options": [
        "Kho ứng dụng di động (Google Play, App Store)",
        "Cửa hàng phân phối trên PC (Steam, Epic Games Store)",
        "Các kho Android khác (Samsung Galaxy Store, Huawei AppGallery)",
        "Nền tảng Console (PlayStation, Xbox, Nintendo)"
      ],
      "answer": 3,
      "explanation": "Theo bảng phân loại tại mục 5.1.2, nhóm nền tảng Console (PlayStation, Xbox, Nintendo) là nhóm khép kín nhất vì yêu cầu ký hợp đồng với hãng và vượt qua quy trình chứng nhận kỹ thuật riêng trước khi lên cửa hàng.",
      "term": "Nền tảng Console"
    },
    {
      "id": "c5-05",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "van-dung",
      "question": "Đối chiếu chính sách của Google Play, App Store và Steam được tổng hợp trong Chương 5, phát biểu nào sau đây là chính xác?",
      "options": [
        "Google Play thu phí 99 USD mỗi năm, yêu cầu dùng TestFlight cho bản thử và hiển thị nhãn tuổi riêng cho Việt Nam từ ngày 18/6/2026",
        "Google Play thu 25 USD một lần và dùng thang IARC chung tại Việt Nam, còn App Store thu 99 USD mỗi năm và hiển thị nhãn riêng cho Việt Nam (00+, 12+, 16+, 18+) từ ngày 18/6/2026",
        "Steam miễn phí đăng bán sản phẩm nhưng bắt buộc mọi giao dịch vật phẩm số trong game phải đi qua Google Play Billing hoặc In-App Purchase",
        "Cả Google Play và App Store đều cấm tuyệt đối cơ chế hộp vật phẩm ngẫu nhiên (loot box) trên gian hàng Việt Nam dù có công bố tỷ lệ"
      ],
      "answer": 1,
      "explanation": "Theo Tóm tắt Chương 5 và Thuật ngữ then chốt, Google Play thu 25 USD một lần (dùng IARC chung 3+ đến 18+), App Store thu 99 USD/năm (hiển thị nhãn riêng Việt Nam 00+, 12+, 16+, 18+ từ 18/6/2026), Steam thu 100 USD/sản phẩm, và cả hai kho di động đều yêu cầu công bố tỷ lệ loot box trước khi mua.",
      "term": "Chính sách Google Play và App Store"
    },
    {
      "id": "c5-06",
      "chapter": 5,
      "section": "5.1.3 Các bên trong chuỗi phát hành",
      "difficulty": "van-dung",
      "question": "Theo mục 5.1.3 về trách nhiệm của các bên trong chuỗi phát hành trò chơi, nhận định nào sau đây là đúng?",
      "options": [
        "Khi ứng dụng tích hợp SDK quảng cáo của bên thứ ba và xảy ra vi phạm chính sách, nhà cung cấp SDK phải chịu toàn bộ trách nhiệm thay cho nhà phát triển",
        "Doanh nghiệp cho thuê máy chủ và nhà cung cấp dịch vụ Internet (ISP) chỉ cung cấp hạ tầng kỹ thuật nên không có trách nhiệm ngăn chặn dịch vụ game vi phạm",
        "Nhà phát triển vẫn chịu trách nhiệm về mọi SDK bên thứ ba trong ứng dụng, còn nhà phát triển nước ngoài muốn khai thác thị trường Việt Nam phải thành lập doanh nghiệp tại Việt Nam hoặc ký thỏa thuận cho doanh nghiệp Việt Nam phát hành",
        "Doanh nghiệp cung cấp dịch vụ game có thể tự do kết nối mọi tổ chức thanh toán quốc tế mà không bị xử phạt miễn là được kho ứng dụng di động chấp thuận"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.1.3, nhà phát triển chịu trách nhiệm về mọi SDK bên thứ ba trong ứng dụng, đồng thời tổ chức nước ngoài phải lập doanh nghiệp tại Việt Nam hoặc ký văn bản thỏa thuận với doanh nghiệp Việt Nam để phát hành (khoản 4 Điều 37, khoản 2 Điều 44 Nghị định 147/2024/NĐ-CP).",
      "term": "Trách nhiệm chuỗi phát hành"
    },
    {
      "id": "c5-07",
      "chapter": 5,
      "section": "5.2.2 Bốn nhóm game theo Điều 37",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 37 Nghị định 147/2024/NĐ-CP (mục 5.2.2), tiêu chí cốt lõi để phân loại một trò chơi điện tử trên mạng vào nhóm G1, G2, G3 hay G4 là gì?",
      "options": [
        "Cách thức người chơi tương tác với nhau và tương tác với hệ thống máy chủ trò chơi của doanh nghiệp",
        "Nền tảng phần cứng mà trò chơi vận hành như điện thoại di động, máy tính cá nhân, console hay trình duyệt web",
        "Mức độ thể hiện bạo lực, hình ảnh vũ khí cận cảnh và giới hạn độ tuổi phù hợp của nội dung trò chơi",
        "Mô hình thu phí của trò chơi như tải miễn phí có quảng cáo, mua bản quyền một lần hay bán vật phẩm ảo"
      ],
      "answer": 0,
      "explanation": "Theo khoản 1 Điều 37 Nghị định 147/2024/NĐ-CP (mục 5.2.2), bốn nhóm G1, G2, G3, G4 được phân loại dựa trên cách người chơi tương tác với nhau và với hệ thống máy chủ trò chơi của doanh nghiệp, không dựa trên nền tảng chạy game.",
      "term": "Tiêu chí phân loại G1-G4"
    },
    {
      "id": "c5-08",
      "chapter": 5,
      "section": "5.2.3 Xếp nhóm bằng hai câu hỏi",
      "difficulty": "co-ban",
      "question": "Áp dụng cây quyết định hai tầng câu hỏi tại mục 5.2.3, một trò chơi đối kháng hai người kết nối ngang hàng (P2P) trực tiếp với nhau mà không có sự tương tác giữa người chơi với hệ thống máy chủ trò chơi của doanh nghiệp thuộc nhóm nào?",
      "options": [
        "Nhóm G1",
        "Nhóm G2",
        "Nhóm G4",
        "Nhóm G3"
      ],
      "answer": 3,
      "explanation": "Theo khoản 1 Điều 37 Nghị định 147/2024/NĐ-CP và cây quyết định tại mục 5.2.3, trò chơi có sự tương tác giữa nhiều người chơi với nhau nhưng không tương tác với hệ thống máy chủ của doanh nghiệp thuộc nhóm G3.",
      "term": "Trò chơi G3"
    },
    {
      "id": "c5-09",
      "chapter": 5,
      "section": "5.2.4 Vì sao máy chủ quyết định mức quản lý và các ca khó",
      "difficulty": "van-dung",
      "question": "Xét ba trò chơi giả định: (1) Game đua xe chơi một mình, có bảng xếp hạng trực tuyến, không đối kháng trực tiếp; (2) Game cờ tướng có hai chế độ gồm chơi với máy và chơi với người lạ ghép trận qua máy chủ doanh nghiệp; (3) Game phiêu lưu offline ban đầu là G4 nay cập nhật tính năng đồng bộ tiến trình lên đám mây của studio. Cách xếp nhóm đúng lần lượt là gì?",
      "options": [
        "(1) G1, (2) G2, (3) G4",
        "(1) G2, (2) G1, (3) G2",
        "(1) G1, (2) G1, (3) G3",
        "(1) G4, (2) G3, (3) G2"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.2.4 và 5.2.8, bảng xếp hạng trực tuyến không biến game G2 thành G1; game có nhiều chế độ phải xếp theo tính năng có mức quản lý cao nhất (cờ tướng đấu qua máy chủ là G1); còn game G4 thêm đồng bộ tiến trình lên máy chủ chuyển thành G2.",
      "term": "Ca khó phân loại G1-G4"
    },
    {
      "id": "c5-10",
      "chapter": 5,
      "section": "5.2.5 Phân loại theo độ tuổi: Điều 38",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP (mục 5.2.5), phát biểu nào sau đây đúng khi phân biệt các mức phân loại độ tuổi 00+, 12+, 16+ và 18+?",
      "options": [
        "Mức 18+ được phép có hình ảnh, lời thoại khiêu dâm nhẹ miễn là không quay cận cảnh bộ phận nhạy cảm trên cơ thể người",
        "Mức 12+ cho phép sử dụng nhân vật mô phỏng người thật cầm vũ khí cận cảnh nếu doanh nghiệp tiết chế âm thanh va chạm",
        "Chỉ mức 18+ được dùng hình ảnh vũ khí cận cảnh và nhân vật mô phỏng người thật trong đối kháng, còn nội dung khiêu dâm bị cấm ở mọi mức tuổi",
        "Mức 16+ cho phép hoạt động đối kháng có hình ảnh, hoạt động thể hiện tính chất bạo lực miễn là không có cảnh ma quái, kinh dị"
      ],
      "answer": 2,
      "explanation": "Theo khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP (mục 5.2.5), chỉ mức 18+ được dùng hình ảnh vũ khí cận cảnh và nhân vật mô phỏng người thật trong hoạt động đối kháng, 16+ không có hình ảnh bạo lực, 12+ chỉ dùng nhân vật và vũ khí hoạt họa không cận cảnh, còn khiêu dâm bị cấm ở tất cả các mức kể cả 18+.",
      "term": "Phân loại độ tuổi Điều 38"
    },
    {
      "id": "c5-11",
      "chapter": 5,
      "section": "5.2.8 Thực hành phân loại",
      "difficulty": "van-dung",
      "question": "Một trò chơi phiêu lưu đồ họa hoạt hình được tải về chơi hoàn toàn offline, không có đối kháng bằng vũ khí và không có bạo lực, nhưng có chứa các cảnh ma quái. Theo mục 5.2.5 và 5.2.8, kết luận phân loại nào sau đây là đúng?",
      "options": [
        "Thuộc nhóm G4 và không đạt mức 00+ vì có cảnh ma quái, cần xếp mức tuổi cao hơn phù hợp (thường là 12+) hoặc bỏ cảnh ma quái để về 00+",
        "Thuộc nhóm G4 và vẫn đạt mức 00+ vì toàn bộ nhân vật mô phỏng dạng hoạt hình và trò chơi không có hoạt động đối kháng bằng vũ khí",
        "Thuộc nhóm G2 và bắt buộc phải xếp mức 16+ vì mọi trò chơi có yếu tố ma quái, kinh dị đều không được phép xếp mức 12+",
        "Thuộc nhóm G4 và phải xếp mức 18+ vì trò chơi tải về chơi offline có cảnh ma quái không thể giám sát qua máy chủ doanh nghiệp"
      ],
      "answer": 0,
      "explanation": "Theo Thẻ 4 mục 5.2.8 và khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP, trò chơi tải về chơi offline là G4; tiêu chí mức 00+ yêu cầu không có hình ảnh, âm thanh ma quái, kinh dị nên trò chơi này không đạt 00+ mà phải xếp mức cao hơn (thường là 12+) hoặc bỏ cảnh ma quái.",
      "term": "Tiêu chí mức tuổi 00+"
    },
    {
      "id": "c5-12",
      "chapter": 5,
      "section": "5.2.7 Quyết định thiết kế quyết định mức tuổi",
      "difficulty": "tinh-huong",
      "question": "Studio Sao Việt muốn phục vụ nhóm học sinh từ 12 tuổi trở lên trên App Store tại Việt Nam, nhưng dự định bổ sung đồng thời sự kiện bán rương trang phục ngẫu nhiên và tab bạn bè kiểu mạng xã hội. Theo mục 5.2.7 và Ghi nhớ mục 5.2, tác động nào sẽ xảy ra?",
      "options": [
        "Cả hai tính năng đều giữ nguyên nhãn 00+ trên App Store nếu nhân vật ở dạng hoạt hình, và studio không cần cập nhật hồ sơ cấp phép tại Việt Nam",
        "Rương ngẫu nhiên đẩy nhãn App Store lên 18+ còn tab mạng xã hội chỉ đưa nhãn lên 12+, nên studio chỉ cần loại bỏ rương ngẫu nhiên để giữ nhóm 12-15 tuổi",
        "Doanh nghiệp chỉ cần giữ nhãn 12+ trên hồ sơ cơ quan nhà nước Việt Nam, còn nhãn 16+ hiển thị trên App Store không cần đồng bộ với hồ sơ đã duyệt",
        "Rương ngẫu nhiên đưa nhãn Việt Nam trên App Store lên ít nhất 12+, còn tab mạng xã hội đẩy nhãn lên 16+ làm mất nhóm 12-15 tuổi và kéo theo thủ tục sửa đổi Quyết định phát hành cho vật phẩm mới"
      ],
      "answer": 3,
      "explanation": "Theo tình huống tại mục 5.2.7 và Ghi nhớ mục 5.2, trên gian hàng Việt Nam của App Store, loot box đưa nhãn lên ít nhất 12+ còn tính năng mạng xã hội đưa lên 16+ (làm mất nhóm 12-15 tuổi), đồng thời rương và vật phẩm mới phải báo cáo theo Điều 57 nên kéo theo thủ tục sửa đổi Quyết định phát hành.",
      "term": "Nhãn tuổi App Store Việt Nam"
    },
    {
      "id": "c5-13",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "co-ban",
      "question": "Sau đợt sắp xếp bộ máy giai đoạn 2025-2026 (Nghị định 43/2025/NĐ-CP, Nghị định 298/2026/NĐ-CP và Quyết định 2559/QĐ-BVHTTDL từ 01/10/2026), cơ quan quản lý nhà nước đối với dịch vụ trò chơi điện tử trên mạng hiện nay là cơ quan nào?",
      "options": [
        "Bộ Khoa học và Công nghệ (Cục An toàn thông tin) đối với G1 và Sở Khoa học và Công nghệ đối với G2, G3, G4",
        "Bộ Văn hóa, Thể thao và Du lịch (Cục Thông tin điện tử và Chuyển đổi số) đối với G1, và Sở Văn hóa và Thể thao hoặc Sở Văn hóa, Thể thao và Du lịch đối với G2, G3, G4",
        "Bộ Thông tin và Truyền thông (Cục Phát thanh, truyền hình và thông tin điện tử) đối với G1 và Sở Thông tin và Truyền thông đối với G2, G3, G4",
        "Bộ Công an (Cục An ninh mạng) đối với G1 và Ủy ban nhân dân cấp tỉnh trực tiếp tiếp nhận hồ sơ đối với G2, G3, G4"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.3.1.b, sau sắp xếp bộ máy 2025-2026, thẩm quyền cấp Bộ thuộc Bộ Văn hóa, Thể thao và Du lịch (từ 01/10/2026 là Cục Thông tin điện tử và Chuyển đổi số), còn cấp địa phương đối với G2, G3, G4 là Sở Văn hóa và Thể thao hoặc Sở Văn hóa, Thể thao và Du lịch.",
      "term": "Cơ quan quản lý game"
    },
    {
      "id": "c5-14",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "van-dung",
      "question": "Theo mục 5.3.1, 5.3.2.f và 5.4.2, Nghị định 116/2026/NĐ-CP (hiệu lực từ 08/4/2026) đã bãi bỏ những yêu cầu thủ tục nào của Nghị định 147/2024/NĐ-CP?",
      "options": [
        "Bãi bỏ điều kiện về phương án dự phòng thiết bị, kết nối, sao lưu dữ liệu (điểm l khoản 1 Điều 39), bản sao giấy chứng nhận đăng ký doanh nghiệp (khoản 2 Điều 40) và thủ tục cấp lại Giấy phép G1 (khoản 6 Điều 42, Mẫu số 33)",
        "Bãi bỏ nghĩa vụ đặt ít nhất 01 hệ thống máy chủ tại Việt Nam (khoản 1 Điều 54), nghĩa vụ xác thực số điện thoại di động và nghĩa vụ hiển thị phân loại độ tuổi trên kho ứng dụng",
        "Bãi bỏ hoàn toàn thủ tục xin Quyết định phát hành đối với từng trò chơi G1 (Điều 43-45) và chuyển toàn bộ việc thẩm định kịch bản G1 về Sở ở địa phương",
        "Bãi bỏ quy định giới hạn 180 phút mỗi ngày đối với người chơi dưới 18 tuổi và bãi bỏ mức xử phạt tiền của Nghị định 174/2026/NĐ-CP đối với doanh nghiệp mới thành lập"
      ],
      "answer": 0,
      "explanation": "Theo bảng văn bản mục 5.3.1 và mục 5.4.2, Nghị định 116/2026/NĐ-CP (khoản 8, 9 Điều 26) đã bãi bỏ điểm l khoản 1 Điều 39 (phương án dự phòng, sao lưu), khoản 2 Điều 40 (bản sao giấy chứng nhận đăng ký doanh nghiệp) và khoản 6 Điều 42 cùng Mẫu số 33 (thủ tục cấp lại Giấy phép G1).",
      "term": "Nghị định 116/2026/NĐ-CP"
    },
    {
      "id": "c5-15",
      "chapter": 5,
      "section": "5.3.2.b Quản lý thông tin người chơi",
      "difficulty": "co-ban",
      "question": "Theo Điều 56 và điểm đ khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), quy định nào sau đây là chính xác về đăng ký, xác thực và lưu trữ thông tin người chơi?",
      "options": [
        "Người chơi chỉ cần đăng ký bằng địa chỉ thư điện tử cá nhân và doanh nghiệp phải lưu trữ vĩnh viễn toàn bộ dữ liệu sau khi người chơi ngừng sử dụng dịch vụ",
        "Người dưới 18 tuổi được tự đăng ký tài khoản bằng số điện thoại cá nhân nhưng phải gửi bản sao căn cước công dân của cha mẹ qua hệ thống hỗ trợ trong game",
        "Doanh nghiệp có quyền mặc định sử dụng thông tin cá nhân của người chơi cho mục đích quảng bá, truyền thông hoặc cung cấp cho bên thứ ba mà không cần sự đồng ý",
        "Tài khoản phải xác thực bằng số điện thoại di động tại Việt Nam, người dưới 16 tuổi do cha mẹ hoặc người giám hộ đăng ký bằng thông tin của mình, và dữ liệu được lưu trong quá trình dùng cộng 06 tháng sau khi ngừng rồi xóa"
      ],
      "answer": 3,
      "explanation": "Theo Điều 56 và điểm đ khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), người chơi phải cung cấp họ tên, ngày sinh, số điện thoại di động tại Việt Nam để xác thực; người dưới 16 tuổi do cha mẹ hoặc người giám hộ đăng ký bằng thông tin của họ; dữ liệu lưu suốt quá trình sử dụng và 06 tháng sau khi ngừng rồi xóa.",
      "term": "Xác thực và lưu trữ thông tin người chơi"
    },
    {
      "id": "c5-16",
      "chapter": 5,
      "section": "5.3.2.c Bảo vệ người chơi nhỏ tuổi",
      "difficulty": "tinh-huong",
      "question": "Một học sinh 17 tuổi chơi liên tiếp ba trò chơi khác nhau đều do Công ty Sao Việt cung cấp, mỗi trò chơi đúng 60 phút trong cùng một ngày. Theo điểm e và điểm g khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP (mục 5.3.2.c), hệ thống của Sao Việt phải xử lý thế nào và khuyến cáo sức khỏe hiển thị với tần suất bao nhiêu?",
      "options": [
        "Cho phép em tiếp tục mở trò chơi thứ tư của Sao Việt vì mỗi trò chơi riêng lẻ đều không vượt quá 60 phút, đồng thời hiển thị khuyến cáo 60 phút một lần",
        "Chỉ chặn trò chơi đầu tiên sau 60 phút nhưng vẫn cho chơi không giới hạn hai trò chơi còn lại trong ngày, đồng thời hiển thị khuyến cáo 15 phút một lần",
        "Chặn mọi trò chơi của Sao Việt đối với em đến hết ngày (24h00) vì tổng thời gian đã đạt 180 phút, đồng thời hiển thị khuyến cáo sức khỏe với tần suất 30 phút một lần trong quá trình chơi",
        "Tạm khóa tài khoản trong 07 ngày do vượt quá mức 60 phút mỗi ngày dành cho người dưới 18 tuổi, và hiển thị khuyến cáo một lần duy nhất tại màn hình đăng nhập"
      ],
      "answer": 2,
      "explanation": "Theo điểm e, g khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP và ví dụ tại mục 5.3.2.c, người dưới 18 tuổi chỉ được chơi tối đa 60 phút mỗi game và tổng không quá 180 phút/ngày (00h00-24h00) cho mọi game của cùng doanh nghiệp, kèm khuyến cáo sức khỏe 30 phút/lần.",
      "term": "Giới hạn thời gian chơi dưới 18 tuổi"
    },
    {
      "id": "c5-17",
      "chapter": 5,
      "section": "5.3.2.d Vật phẩm ảo, đơn vị ảo, điểm thưởng",
      "difficulty": "co-ban",
      "question": "Theo Điều 57 Nghị định 147/2024/NĐ-CP (mục 5.3.2.d), hoạt động nào sau đây ĐƯỢC PHÉP thực hiện đối với vật phẩm ảo, đơn vị ảo và điểm thưởng?",
      "options": [
        "Quy đổi ngược vật phẩm ảo hoặc điểm thưởng thành tiền mặt, thẻ trả trước di động, thẻ ngân hàng hoặc thẻ quà tặng có giá trị bên ngoài trò chơi",
        "Người chơi sử dụng điểm thưởng hoặc đơn vị ảo để mua, đổi vật phẩm ảo do doanh nghiệp khởi tạo đúng nội dung đã báo cáo trong hồ sơ, trong chính trò chơi đó",
        "Doanh nghiệp thiết kế chợ giao dịch trực tiếp để những người chơi mua, bán vật phẩm ảo, đơn vị ảo và điểm thưởng với nhau nhằm tăng tính sôi động",
        "Gắn chương trình khuyến mại có thưởng bằng tiền hoặc hiện vật thật bên ngoài trò chơi trực tiếp vào giao diện và các tính năng của trò chơi"
      ],
      "answer": 1,
      "explanation": "Theo khoản 1 và khoản 2 Điều 57 Nghị định 147/2024/NĐ-CP (mục 5.3.2.d), doanh nghiệp chỉ được khởi tạo vật phẩm ảo đúng hồ sơ đã báo cáo và người chơi được dùng điểm thưởng, đơn vị ảo để mua, đổi vật phẩm ảo trong chính trò chơi đó; quy đổi ra tiền, mua bán giữa người chơi và gắn thưởng hiện vật thật đều bị cấm.",
      "term": "Vật phẩm ảo và Điều 57"
    },
    {
      "id": "c5-18",
      "chapter": 5,
      "section": "5.3.2.g Công khai thông tin và ngừng dịch vụ",
      "difficulty": "co-ban",
      "question": "Theo khoản 6 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g và 5.4.4), khi doanh nghiệp chủ động ngừng cung cấp dịch vụ một trò chơi (không phải bị đình chỉ theo yêu cầu), doanh nghiệp phải tuân thủ mốc thời gian thông báo và báo cáo nào?",
      "options": [
        "Thông báo trên trang thông tin điện tử tối thiểu 90 ngày trước ngày dự kiến ngừng và báo cáo bằng văn bản với cơ quan cấp phép 15 ngày trước ngày chính thức ngừng",
        "Thông báo trên trang thông tin điện tử tối thiểu 30 ngày trước ngày dự kiến ngừng và báo cáo bằng văn bản với cơ quan cấp phép 05 ngày trước ngày chính thức ngừng",
        "Thông báo trong phần mô tả kho ứng dụng tối thiểu 60 ngày trước ngày dự kiến ngừng và gửi báo cáo tổng kết cho cơ quan cấp phép sau khi đóng máy chủ 15 ngày",
        "Gửi thông báo trong hộp thư trò chơi tối thiểu 15 ngày trước khi đóng máy chủ và hoàn trả toàn bộ giá trị nạp tiền của người chơi trong 30 ngày gần nhất"
      ],
      "answer": 0,
      "explanation": "Theo khoản 6 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g), doanh nghiệp ngừng cung cấp dịch vụ phải thông báo trên trang thông tin điện tử tối thiểu 90 ngày trước ngày dự kiến ngừng, có giải pháp bảo đảm quyền lợi người chơi và báo cáo bằng văn bản cho cơ quan cấp phép 15 ngày trước ngày chính thức ngừng.",
      "term": "Ngừng cung cấp dịch vụ game"
    },
    {
      "id": "c5-19",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "van-dung",
      "question": "Theo Nghị định 174/2026/NĐ-CP (hiệu lực từ 01/7/2026) được trình bày tại mục 5.2.1, 5.3.2.d và 5.3.3, cặp hành vi vi phạm và mức xử phạt nào sau đây là CHÍNH XÁC?",
      "options": [
        "Người chơi đăng ký sai thông tin cá nhân khi chơi G1 bị phạt 2 đến 3 triệu đồng, còn doanh nghiệp cung cấp G1 không có Giấy phép bị phạt 70 đến 100 triệu đồng",
        "Doanh nghiệp cho phép mua bán vật phẩm ảo giữa người chơi bị phạt 10 đến 20 triệu đồng, còn người chơi mua bán vật phẩm ảo chỉ bị áp dụng hình thức cảnh cáo",
        "Mức phạt tiền quy định trong Nghị định 174/2026/NĐ-CP áp dụng cho cá nhân, còn tổ chức có cùng hành vi vi phạm sẽ bị xử phạt gấp 03 lần mức của cá nhân",
        "Tổ chức cung cấp G1 thiếu Giấy phép bị phạt 150 đến 170 triệu đồng, quy đổi vật phẩm ảo ra tiền hoặc hiện vật bị phạt 170 đến 200 triệu đồng, và người chơi mua bán vật phẩm ảo bị phạt 2 đến 3 triệu đồng"
      ],
      "answer": 3,
      "explanation": "Theo Nghị định 174/2026/NĐ-CP (mục 5.2.1, 5.3.2.d và 5.3.3), mức phạt trong Nghị định áp dụng cho tổ chức (cá nhân bằng 1/2 trừ Điều 101): thiếu Giấy phép G1 phạt 150-170 triệu đồng (Điều 98), quy đổi vật phẩm ảo ra tiền/hiện vật phạt 170-200 triệu đồng (Điều 99), và người chơi mua bán vật phẩm ảo phạt 2-3 triệu đồng (Điều 101).",
      "term": "Chế tài Nghị định 174/2026/NĐ-CP"
    },
    {
      "id": "c5-20",
      "chapter": 5,
      "section": "5.3.4 Đình chỉ, thu hồi và biện pháp ngăn chặn",
      "difficulty": "co-ban",
      "question": "Theo Điều 47 và Điều 53 Nghị định 147/2024/NĐ-CP (mục 5.3.4), trường hợp nào sau đây dẫn tới việc THU HỒI Giấy phép, Quyết định phát hành (hoặc Giấy chứng nhận, Giấy xác nhận)?",
      "options": [
        "Doanh nghiệp gửi chậm báo cáo định kỳ lần đầu quá 05 ngày làm việc nhưng đã nộp văn bản giải trình lý do kỹ thuật cho cơ quan quản lý",
        "Doanh nghiệp thực hiện thay đổi địa chỉ trụ sở chính hoặc địa chỉ đặt hệ thống máy chủ trong phạm vi cùng một tỉnh, thành phố trực thuộc trung ương",
        "Hết thời gian đình chỉ 03 tháng mà doanh nghiệp không khắc phục, hoặc sau 12 tháng kể từ ngày giấy tờ có hiệu lực mà không triển khai cung cấp dịch vụ và không báo cáo",
        "Cơ quan quản lý không liên hệ được với người đại diện của doanh nghiệp trong vòng 12 giờ kể từ thời điểm gửi thông báo qua thư điện tử"
      ],
      "answer": 2,
      "explanation": "Theo Điều 47 và Điều 53 Nghị định 147/2024/NĐ-CP (mục 5.3.4), giấy tờ bị thu hồi khi hết thời gian đình chỉ 03 tháng mà không khắc phục, giấy tờ hết hiệu lực, doanh nghiệp chấm dứt hoạt động, hoặc sau 12 tháng có hiệu lực mà không triển khai cung cấp dịch vụ và không báo cáo.",
      "term": "Thu hồi giấy phép game"
    },
    {
      "id": "c5-21",
      "chapter": 5,
      "section": "5.3.6 Từ nghĩa vụ pháp lý đến thiết kế hệ thống",
      "difficulty": "van-dung",
      "question": "Khi chuyển hóa nghĩa vụ pháp lý thành yêu cầu thiết kế hệ thống theo góc nhìn an toàn game tại mục 5.3.6, nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Đặt bộ đếm giờ chơi hoàn toàn ở phía máy khách giúp kiểm soát chính xác hơn máy chủ và tránh được việc người chơi can thiệp thời gian hệ thống",
        "Trang tra cứu lịch sử thanh toán có nguy cơ lộ dữ liệu nếu kiểm soát truy cập kém (IDOR), còn lịch xóa dữ liệu sau 06 tháng thường gặp rủi ro bỏ sót các bản sao lưu",
        "Ngưỡng giới hạn giờ chơi cho người dưới 18 tuổi nên được viết cứng trực tiếp trong mã nguồn ứng dụng để ngăn ngừa nguy cơ cấu hình sai",
        "Triển khai xác thực mã OTP qua số điện thoại di động tại Việt Nam sẽ loại bỏ hoàn toàn nguy cơ khai sai ngày sinh và tấn công chiếm đoạt tài khoản"
      ],
      "answer": 1,
      "explanation": "Theo bảng phân tích tại mục 5.3.6, trang tra cứu giao dịch có thể lộ dữ liệu thanh toán do lỗ hổng kiểm soát truy cập (IDOR) và việc xóa dữ liệu sau 06 tháng dễ bỏ sót bản sao lưu; trong khi đó bộ đếm giờ phải đặt phía máy chủ, ngưỡng giờ chơi cần là tham số cấu hình và OTP vẫn tồn tại rủi ro SIM swap, số không chính chủ hay khai sai ngày sinh.",
      "term": "Điểm yếu chức năng tuân thủ"
    },
    {
      "id": "c5-22",
      "chapter": 5,
      "section": "5.4.1 Hai lớp giấy tờ",
      "difficulty": "co-ban",
      "question": "Theo mục 5.4.1, cơ chế cấp giấy tờ pháp lý đối với trò chơi điện tử trên mạng tại Việt Nam được chia thành hai lớp như thế nào?",
      "options": [
        "Lớp doanh nghiệp (Giấy phép G1 hoặc Giấy chứng nhận G2, G3, G4 tối đa 10 năm) và lớp từng game (Quyết định phát hành G1 hoặc Giấy xác nhận thông báo phát hành G2, G3, G4 tối đa 05 năm)",
        "Lớp phần mềm (Giấy chứng nhận quyền sở hữu trí tuệ trò chơi tối đa 05 năm) và lớp hạ tầng (Giấy phép vận hành trung tâm dữ liệu và máy chủ tối đa 10 năm)",
        "Lớp nội địa (do cấp Sở cấp cho mọi nhóm game tối đa 10 năm) và lớp phân phối (do kho ứng dụng di động hoặc cửa hàng PC cấp tối đa 05 năm)",
        "Lớp thử nghiệm (cho phép chạy quảng cáo tối đa 01 năm) và lớp thương mại (gộp chung tư cách doanh nghiệp và toàn bộ trò chơi vào một giấy phép tối đa 10 năm)"
      ],
      "answer": 0,
      "explanation": "Theo bảng hai lớp giấy tờ tại mục 5.4.1, lớp doanh nghiệp gồm Giấy phép G1 hoặc Giấy chứng nhận G2, G3, G4 (tối đa 10 năm), còn lớp từng game gồm Quyết định phát hành G1 hoặc Giấy xác nhận thông báo phát hành G2, G3, G4 (tối đa 05 năm).",
      "term": "Hai lớp giấy tờ cấp phép"
    },
    {
      "id": "c5-23",
      "chapter": 5,
      "section": "5.4.3 Thủ tục cho game G2, G3, G4",
      "difficulty": "van-dung",
      "question": "So sánh thủ tục cấp phép đối với trò chơi G1 và nhóm trò chơi G2, G3, G4 tại mục 5.4.1 và 5.4.3, điểm khác biệt nào sau đây là ĐÚNG?",
      "options": [
        "Doanh nghiệp phát hành G2, G3, G4 được miễn toàn bộ nghĩa vụ xác thực số điện thoại, giới hạn giờ chơi người dưới 18 tuổi và đặt máy chủ tại Việt Nam",
        "Cả G1 lẫn G2, G3, G4 đều phải gửi hồ sơ thẩm định lên Hội đồng tư vấn trò chơi điện tử ở cấp Bộ với thời hạn giải quyết 20 ngày cho mỗi bước",
        "G1 nộp ở cấp Bộ với thời hạn 20 ngày mỗi bước và có thể lấy ý kiến Hội đồng tư vấn thẩm định, còn G2, G3, G4 nộp tại Sở với thời hạn 15 ngày và 10 ngày theo cơ chế thông báo - xác nhận",
        "Nhóm G2, G3, G4 không bắt buộc tuân thủ điều cấm mô phỏng casino, hình ảnh lá bài và không cần thực hiện phân loại độ tuổi theo Điều 38"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.4.1 và 5.4.3, thủ tục G2-G4 nhẹ hơn G1 ở ba điểm: nộp tại Sở thay vì cấp Bộ, thời hạn ngắn hơn (15 và 10 ngày thay vì 20 và 20 ngày), và theo cơ chế thông báo - xác nhận không có Hội đồng tư vấn thẩm định; còn khung nghĩa vụ chung và nội dung cấm vẫn áp dụng tương tự G1.",
      "term": "So sánh thủ tục G1 và G2-G4"
    },
    {
      "id": "c5-24",
      "chapter": 5,
      "section": "5.4.2 Thủ tục cho game G1",
      "difficulty": "tinh-huong",
      "question": "Doanh nghiệp A đang có Giấy phép cung cấp dịch vụ G1 còn thời hạn 04 tháng và dự định nộp hồ sơ xin Quyết định phát hành cho một trò chơi G1 ký thỏa thuận bản quyền với studio Hàn Quốc. Dựa vào mục 5.4.2.b (Điều 43 và Điều 44), doanh nghiệp A cần xử lý yêu cầu bắt buộc nào?",
      "options": [
        "Có thể nộp hồ sơ ngay vì Giấy phép G1 vẫn đang còn hiệu lực, chỉ cần đính kèm bản dịch nội bộ sang tiếng Việt của văn bản thỏa thuận phát hành",
        "Thực hiện chuyển nhượng Giấy phép G1 sang một pháp nhân mới thành lập để tự động kéo dài thời hạn lên 10 năm trước khi gửi video minh họa",
        "Bổ sung bản sao giấy chứng nhận đăng ký doanh nghiệp và kê khai đầy đủ địa chỉ IP, tên miền vào Đề án phát hành G1 theo mẫu cũ",
        "Phải bảo đảm Giấy phép G1 còn thời hạn ít nhất 06 tháng, đồng thời văn bản thỏa thuận phát hành với đối tác nước ngoài phải được hợp pháp hóa lãnh sự và dịch sang tiếng Việt có chứng thực"
      ],
      "answer": 3,
      "explanation": "Theo khoản 1 Điều 43 và khoản 2 Điều 44 Nghị định 147/2024/NĐ-CP (mục 5.4.2.b), doanh nghiệp xin Quyết định phát hành G1 phải có Giấy phép G1 còn thời hạn ít nhất 06 tháng (Giấy phép không được chuyển nhượng), và văn bản thỏa thuận với đối tác nước ngoài phải được hợp pháp hóa lãnh sự và dịch sang tiếng Việt có chứng thực.",
      "term": "Hồ sơ Quyết định phát hành G1"
    },
    {
      "id": "c5-25",
      "chapter": 5,
      "section": "5.4.1 & 5.4.2 Thời hạn và gia hạn",
      "difficulty": "van-dung",
      "question": "Khi lập kế hoạch thời gian theo mục 5.4.1, 5.4.2 và 5.4.3, phát biểu nào sau đây là ĐÚNG về cách tính thời hạn giải quyết hồ sơ và quy định gia hạn giấy tờ lớp doanh nghiệp?",
      "options": [
        "Cả thủ tục cấp mới lẫn sửa đổi, gia hạn đều tính theo ngày làm việc, và Giấy phép G1 được phép gia hạn nhiều lần với thời hạn mỗi lần tối đa 05 năm",
        "Thủ tục cấp mới tính theo đơn vị ngày (20, 15, 10 ngày) còn sửa đổi, gia hạn tính theo ngày làm việc (05 ngày làm việc); Giấy phép G1 nộp gia hạn chậm nhất 30 ngày trước hạn (Giấy chứng nhận G2-G4 là 15 ngày), chỉ gia hạn 01 lần tối đa 02 năm",
        "Thủ tục cấp mới tính theo ngày làm việc còn sửa đổi, gia hạn tính theo ngày dương lịch; cả Giấy phép G1 lẫn Giấy chứng nhận G2-G4 đều phải nộp gia hạn chậm nhất 90 ngày trước hạn",
        "Giấy phép G1 được phép chuyển nhượng giữa các doanh nghiệp cùng ngành nghề nếu còn hạn trên 02 năm và thông báo sửa đổi cho cơ quan cấp Bộ trong vòng 10 ngày"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.4.1, 5.4.2 và 5.4.3, thủ tục cấp mới tính bằng ngày (20, 15, 10 ngày) còn sửa đổi và gia hạn tính bằng ngày làm việc (05 ngày làm việc); Giấy phép G1 (nộp trước 30 ngày) và Giấy chứng nhận G2-G4 (nộp trước 15 ngày) chỉ được gia hạn 01 lần, tối đa 02 năm.",
      "term": "Thời hạn giải quyết và gia hạn"
    },
    {
      "id": "c5-26",
      "chapter": 5,
      "section": "5.4.4 & 5.4.6 Sau khi có giấy tờ và sai lầm thường gặp",
      "difficulty": "van-dung",
      "question": "Theo mục 5.3.2.g, 5.4.4 và 5.4.6, sau khi được cấp giấy tờ phát hành trò chơi, doanh nghiệp phải công khai thông tin nào trên kho ứng dụng và chịu hệ quả gì nếu không gắn đoạn mã liên kết hoặc để nhãn tuổi không phù hợp?",
      "options": [
        "Chỉ cần công khai số quyết định trên trang thông tin điện tử của doanh nghiệp, không cần đưa lên mô tả kho ứng dụng vì nền tảng đã hiển thị nhãn tuổi riêng",
        "Chỉ cần kiểm tra tên trò chơi đã hiển thị trên cổng game.gov.vn là đủ thay thế việc rà soát hồ sơ pháp lý và được miễn gắn đoạn mã liên kết trên kho",
        "Phải gắn số giấy tờ, ngày cấp và đoạn mã liên kết vào mô tả trên kho ứng dụng và website; không gắn đoạn mã bị phạt 10 đến 20 triệu đồng, còn nhãn tuổi lệch bị yêu cầu sửa trong 15 ngày rồi có thể bị ngừng phát hành, thu hồi",
        "Được phép chạy chiến dịch quảng cáo sớm tối đa 15 ngày trước khi nhận Quyết định phát hành miễn là ghi chú rõ tình trạng hồ sơ đang chờ thẩm định"
      ],
      "answer": 2,
      "explanation": "Theo khoản 3 Điều 45, khoản 2 Điều 54 Nghị định 147/2024/NĐ-CP và mục 5.4.4, 5.4.6, doanh nghiệp phải gắn số giấy tờ, ngày cấp và đoạn mã liên kết trên mô tả kho ứng dụng và website (thiếu đoạn mã phạt 10-20 triệu đồng theo điểm c khoản 1 Điều 99 Nghị định 174/2026/NĐ-CP), còn phân loại tuổi lệch bị yêu cầu sửa trong 15 ngày, sau đó có thể bị ngừng phát hành và thu hồi.",
      "term": "Đoạn mã liên kết và đồng bộ nhãn tuổi"
    },
    {
      "id": "c5-27",
      "chapter": 5,
      "section": "5.5.1 Sao Việt chuẩn bị ra mắt Rồng Lửa Arena",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống 5.5.1, Công ty TNHH Sao Việt chuẩn bị phát hành Rồng Lửa Arena (5 đấu 5 qua máy chủ, nhân vật hoạt họa, kiếm hoạt họa không cận cảnh, bán ngọc và rương ngẫu nhiên, thỏa thuận phát hành 3 năm với studio nước ngoài, đăng ký kinh doanh chưa có ngành nghề cung cấp dịch vụ trò chơi điện tử trên mạng, đã đưa bản thử công khai lên kho). Phương án xử lý tổng hợp nào sau đây là ĐÚNG nhất?",
      "options": [
        "Xếp nhóm G1 và mức tuổi dự kiến 12+; phải bổ sung ngành nghề đăng ký kinh doanh, xử lý ngay bản thử công khai khi chưa có giấy tờ, nộp hồ sơ hai lớp ở cấp Bộ và thời hạn Quyết định phát hành tối đa là 3 năm theo thỏa thuận",
        "Xếp nhóm G2 và mức tuổi 00+; chỉ cần nộp hồ sơ tại cấp Sở và có thể giữ nguyên bản thử công khai trên kho để kiểm tra tải máy chủ trước ngày ra mắt",
        "Xếp nhóm G1 nhưng vì thỏa thuận phát hành với đối tác nước ngoài chỉ kéo dài 3 năm nên Sao Việt được miễn Giấy phép G1 và chỉ cần xin Quyết định phát hành 5 năm",
        "Xếp nhóm G3 vì trận đấu chỉ diễn ra giữa 10 người trong từng phòng riêng, đồng thời không cần hợp pháp hóa lãnh sự văn bản thỏa thuận với studio nước ngoài"
      ],
      "answer": 0,
      "explanation": "Theo mục 5.5.1 kết hợp Điều 37, 38, 39 và khoản 2 Điều 43 Nghị định 147/2024/NĐ-CP, Rồng Lửa Arena là game G1 (5 đấu 5 qua máy chủ) mức 12+, Sao Việt phải bổ sung ngành nghề kinh doanh, không được để bản thử công khai cho người chơi Việt Nam khi chưa có giấy phép, và Quyết định phát hành có thời hạn tối đa 3 năm theo thỏa thuận phát hành.",
      "term": "Tình huống Rồng Lửa Arena"
    },
    {
      "id": "c5-28",
      "chapter": 5,
      "section": "5.5.2 Kịch bản B: Bé Học Chữ",
      "difficulty": "tinh-huong",
      "question": "Xét kịch bản 5.5.2 (Bé Học Chữ): trò chơi dạy chữ cho trẻ 5-8 tuổi, chơi một mình, đăng nhập để lưu tiến trình lên máy chủ, hoạt hình, không bạo lực, có quảng cáo, phát hành trên Google Play và App Store. Đánh giá tuân thủ nào sau đây là ĐẦY ĐỦ và ĐÚNG?",
      "options": [
        "Thuộc nhóm G4 và mức 00+, không phải xin giấy tờ phát hành tại Việt Nam vì đây là trò chơi giáo dục chơi một mình không có tương tác giữa nhiều người",
        "Thuộc nhóm G1 và mức 12+, phải nộp hồ sơ tại cấp Bộ và trẻ từ đủ 07 tuổi được tự đăng ký tài khoản bằng số điện thoại riêng mà không cần cha mẹ",
        "Thuộc nhóm G2 và mức 00+, nộp hồ sơ tại cấp Sở và có thể tích hợp bất kỳ SDK quảng cáo bên thứ ba nào miễn là không hiển thị hình ảnh bạo lực",
        "Thuộc nhóm G2 và mức 00+, làm thủ tục Giấy chứng nhận và Giấy xác nhận tại Sở; tuân thủ chính sách Families (SDK quảng cáo tự chứng nhận) và Kids Category; cha mẹ đăng ký tài khoản cho trẻ và bảo vệ dữ liệu trẻ em"
      ],
      "answer": 3,
      "explanation": "Theo mục 5.5.2 kết hợp mục 5.1.3, 5.2.2, 5.2.5, 5.3.2 và 5.4.3, Bé Học Chữ là game G2 (đăng nhập lưu tiến trình qua máy chủ) mức 00+, nộp hồ sơ tại Sở, phải tuân thủ Families (SDK quảng cáo tự chứng nhận) và Kids Category, đồng thời cha mẹ phải đăng ký tài khoản cho trẻ dưới 16 tuổi và tuân thủ bảo vệ dữ liệu trẻ em.",
      "term": "Tình huống Bé Học Chữ"
    },
    {
      "id": "c5-29",
      "chapter": 5,
      "section": "5.5.3 Kịch bản C: Sòng Bài Mini",
      "difficulty": "tinh-huong",
      "question": "Trong kịch bản 5.5.3 (Sòng Bài Mini), một doanh nghiệp muốn phát hành trò chơi bài mô phỏng nhiều người cùng bàn qua máy chủ, bán chip ảo bằng In-App Purchase và Google Play Billing, cam kết không quy đổi ra tiền thật và dự kiến xếp nhãn 16+. Nhận định pháp lý nào sau đây là CHÍNH XÁC nhất tại Việt Nam?",
      "options": [
        "Vì chip ảo không đổi ra tiền thật và thanh toán qua cổng chính thức của Google và Apple nên trò chơi đủ điều kiện được cấp Quyết định phát hành G1 với nhãn 16+",
        "Dù thuộc cơ chế G1 và không đổi ra tiền thật, trò chơi vẫn không thể được cấp phép tại Việt Nam vì vi phạm điều cấm mô phỏng trò chơi có thưởng trong casino và trò chơi sử dụng hình ảnh lá bài theo điểm b khoản 1 Điều 43 Nghị định 147/2024/NĐ-CP",
        "Doanh nghiệp chỉ cần nâng nhãn độ tuổi từ 16+ lên 18+ cho phù hợp với mức cờ bạc mô phỏng thường xuyên trên App Store là sẽ được cơ quan nhà nước phê duyệt",
        "Doanh nghiệp nên chuyển sang nộp tờ khai thông báo phát hành nhóm G2 tại Sở để rút ngắn thời gian xuống 10 ngày và tránh Hội đồng tư vấn thẩm định"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.5.3 và điểm b khoản 1 Điều 43 Nghị định 147/2024/NĐ-CP (mục 5.3.2.e), pháp luật Việt Nam nghiêm cấm nội dung trò chơi mô phỏng các trò chơi có thưởng trong cơ sở kinh doanh casino và các trò chơi sử dụng hình ảnh lá bài, nên Sòng Bài Mini không thể được cấp phép dù không quy đổi ra tiền thật.",
      "term": "Tình huống Sòng Bài Mini"
    },
    {
      "id": "c5-30",
      "chapter": 5,
      "section": "5.5.4 Bản cập nhật mùa giải",
      "difficulty": "tinh-huong",
      "question": "Trong kịch bản 5.5.4, sáu tháng sau khi ra mắt Rồng Lửa Arena, Sao Việt định tung ra trong 01 tuần bản cập nhật Mùa giải Rồng Băng gồm: bản đồ mới, đơn vị ảo mới băng tinh bán bằng tiền, tính năng tặng vật phẩm cho bạn bè và đưa game lên Steam. Nhận định nào sau đây là ĐÚNG về rủi ro pháp lý và an toàn game?",
      "options": [
        "Vì Rồng Lửa Arena đã được cấp Quyết định phát hành từ trước nên doanh nghiệp được tự do thêm đơn vị ảo mới và mở thêm kênh Steam trong 01 tuần mà không cần làm thủ tục gì",
        "Chỉ cần nộp phí 100 USD cho Steam là đủ phát hành hợp pháp tại Việt Nam, còn tính năng tặng vật phẩm cho bạn bè hoàn toàn không liên quan đến điều cấm mua bán vật phẩm ảo",
        "Phải làm thủ tục sửa đổi hồ sơ phát hành cho nội dung, đơn vị ảo mới và kênh phân phối Steam; đồng thời tính năng tặng vật phẩm tiềm ẩn rủi ro bị lợi dụng để mua bán vật phẩm ảo giữa người chơi trái Điều 57",
        "Bản cập nhật chỉ cần thông báo bằng văn bản cho cơ quan cấp phép sau khi phát hành 15 ngày và không cần rà soát lại chính sách hay nguy cơ gián đoạn truy cập của Steam tại Việt Nam"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.4.6, 5.5.4 và Tóm tắt Chương 5, mọi thay đổi về nội dung, vật phẩm, đơn vị ảo mới và kênh phân phối (như đưa lên Steam) đều phải làm thủ tục sửa đổi hồ sơ trước khi phát hành (thêm đơn vị ảo ngoài kịch bản bị phạt), còn tính năng tặng vật phẩm có nguy cơ bị lợi dụng làm kênh mua bán vật phẩm ảo giữa người chơi vi phạm Điều 57 Nghị định 147/2024/NĐ-CP.",
      "term": "Sửa đổi hồ sơ khi cập nhật game"
    },
    {
      "id": "c5-31",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo khoản 38, 39 và 40 Điều 3 Nghị định 147/2024/NĐ-CP được trình bày trong Chương 5, cách phân biệt nào sau đây giữa đơn vị ảo, vật phẩm ảo và điểm thưởng là chính xác?",
      "options": [
        "Đơn vị ảo là đối tượng mô phỏng theo kịch bản, vật phẩm ảo là công cụ quy ước để đổi tính năng, còn điểm thưởng bao gồm cả tiền thưởng quy đổi ngoài game",
        "Đơn vị ảo là công cụ quy ước để đổi vật phẩm ảo hoặc tính năng trong game, vật phẩm ảo là đối tượng mô phỏng theo kịch bản, còn điểm thưởng là điểm đạt được khi chơi không có giá trị bên ngoài game",
        "Cả ba khái niệm đều là tài sản số có thể mua bán giữa người chơi với nhau nếu được ghi nhận trên máy chủ tại Việt Nam và có hóa đơn thanh toán",
        "Điểm thưởng và đơn vị ảo do kho ứng dụng khởi tạo để tính hoa hồng, còn vật phẩm ảo do nhà phát triển tự bổ sung linh hoạt mà không cần ghi trong kịch bản"
      ],
      "answer": 1,
      "explanation": "Theo khoản 38, 39, 40 Điều 3 Nghị định 147/2024/NĐ-CP (bảng Thuật ngữ Chương 5), đơn vị ảo là công cụ quy ước để đổi vật phẩm ảo hoặc tính năng trong game, vật phẩm ảo là đối tượng mô phỏng theo hình dạng và phân loại trong kịch bản, còn điểm thưởng là điểm đạt được khi chơi không bao gồm tiền thưởng hay giá trị bên ngoài game.",
      "term": "Đơn vị ảo, vật phẩm ảo và điểm thưởng"
    },
    {
      "id": "c5-32",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo Điều 3 Nghị định 147/2024/NĐ-CP được tóm tắt ở phần Thuật ngữ Chương 5, phát biểu nào sau đây định nghĩa đúng về doanh nghiệp cung cấp dịch vụ trò chơi điện tử trên mạng và kho ứng dụng trên mạng?",
      "options": [
        "Doanh nghiệp cung cấp dịch vụ có thể là bất kỳ tổ chức nước ngoài nào sở hữu phần mềm trò chơi, còn kho ứng dụng là trang web giới thiệu game của doanh nghiệp đó",
        "Kho ứng dụng trên mạng chỉ bao gồm các cửa hàng phân phối trò chơi trên máy tính cá nhân và máy chơi game chuyên dụng có thu phí bản quyền",
        "Dịch vụ trò chơi điện tử trên mạng chỉ áp dụng cho trò chơi nhóm G1, còn điểm cung cấp dịch vụ trò chơi điện tử công cộng thuộc thẩm quyền cấp phép của kho ứng dụng",
        "Doanh nghiệp cung cấp dịch vụ phải thành lập theo pháp luật Việt Nam, thiết lập hệ thống thiết bị và sử dụng hợp pháp phần mềm trò chơi; kho ứng dụng là nền tảng số dùng để đăng tải, phân phối, cài đặt, cập nhật ứng dụng trên mạng"
      ],
      "answer": 3,
      "explanation": "Theo khoản 32 và khoản 35 Điều 3 Nghị định 147/2024/NĐ-CP (Thuật ngữ Chương 5), kho ứng dụng trên mạng là nền tảng số dùng để đăng tải, phân phối, cài đặt, cập nhật ứng dụng trên mạng, còn doanh nghiệp cung cấp dịch vụ trò chơi điện tử trên mạng phải thành lập theo pháp luật Việt Nam, thiết lập hệ thống thiết bị và sử dụng hợp pháp phần mềm trò chơi.",
      "term": "Doanh nghiệp cung cấp dịch vụ và kho ứng dụng"
    },
    {
      "id": "c5-33",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "co-ban",
      "question": "Theo mục 5.1.2 và Tóm tắt Chương 5, các nền tảng phân phối trò chơi khác nhau cơ bản ở bốn điểm kiểm soát nào?",
      "options": [
        "Ai được đăng ký, trò chơi phải qua quy trình xét duyệt nào, nhãn độ tuổi lấy từ đâu, và tiền trong trò chơi đi qua kênh nào",
        "Loại ngôn ngữ lập trình sử dụng, cấu hình phần cứng tối thiểu, kích thước tệp cài đặt và thời lượng chơi trung bình của người dùng",
        "Địa chỉ đặt trung tâm dữ liệu, số lượng nhân sự kiểm thử, tỷ lệ chia sẻ quảng cáo và chính sách hoàn tiền của ngân hàng nội địa",
        "Hình thức hợp đồng bản quyền với studio nước ngoài, số lượng máy chủ dự phòng, thời hạn giấy phép doanh nghiệp và loại hình nhóm G1-G4"
      ],
      "answer": 0,
      "explanation": "Mục 5.1.2 và Tóm tắt Chương 5 nêu rõ mỗi nền tảng phân phối kiểm soát bốn việc: ai được đăng ký, game phải qua xét duyệt nào, nhãn tuổi lấy từ đâu và tiền trong game đi qua kênh nào.",
      "term": "Bốn điểm kiểm soát của nền tảng"
    },
    {
      "id": "c5-34",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "van-dung",
      "question": "Dựa vào bảng phân loại các nhóm nền tảng phân phối tại mục 5.1.2, nhận định nào sau đây là chính xác khi so sánh nhóm PC, kho Android khác và nhóm web, mạng xã hội, cổng game nội địa, cloud gaming?",
      "options": [
        "Các kho Android khác như Samsung Galaxy Store và Huawei AppGallery dùng chung một quy tắc nhãn tuổi thống nhất và miễn tuân thủ pháp luật nước phát hành",
        "Các nhà phát hành PC tự vận hành launcher riêng được nền tảng trung gian quản lý toàn bộ tài khoản và thanh toán thay cho doanh nghiệp",
        "Với nhóm web, mạng xã hội, cổng game nội địa và cloud gaming, doanh nghiệp tự vận hành gần như toàn bộ nên gắn trực tiếp nhất với nghĩa vụ cung cấp dịch vụ theo pháp luật",
        "Khi doanh nghiệp mở rộng một trò chơi đã cấp phép từ di động sang bản PC trên Steam, doanh nghiệp không cần làm thủ tục sửa đổi hồ sơ vì nhóm tương tác không đổi"
      ],
      "answer": 2,
      "explanation": "Theo bảng mục 5.1.2, nhóm web, mạng xã hội, cổng game nội địa và cloud gaming do doanh nghiệp tự vận hành gần như toàn bộ nên gắn trực tiếp nhất với nghĩa vụ cung cấp dịch vụ; các kho Android khác vẫn phải tuân thủ luật nước phát hành, nhà phát hành launcher PC tự chịu trách nhiệm tài khoản/thanh toán, và thêm kênh phân phối như Steam phải sửa đổi hồ sơ.",
      "term": "Phân nhóm nền tảng phân phối"
    },
    {
      "id": "c5-35",
      "chapter": 5,
      "section": "5.1.2 & Tóm tắt Chương 5",
      "difficulty": "co-ban",
      "question": "Theo Tình huống dẫn nhập và Tóm tắt Chương 5, nhận định nào sau đây phản ánh đúng thực tế chính sách nền tảng và tác động thực thi của nhà nước tại Việt Nam năm 2026?",
      "options": [
        "Google Play miễn yêu cầu kiểm thử kín đối với tài khoản cá nhân mới và từ chối mọi yêu cầu gỡ trò chơi vi phạm của cơ quan quản lý Việt Nam",
        "Google Play yêu cầu kiểm thử kín với tài khoản cá nhân mới, Steam thu 100 USD mỗi sản phẩm và cấm nội dung vi phạm luật nơi bán; năm 2026 ghi nhận gỡ hàng loạt trò chơi vi phạm trên kho và các gián đoạn với Steam",
        "Nhà nước chỉ có thể xử phạt tiền doanh nghiệp trong nước, không có công cụ yêu cầu gỡ trò chơi, cắt thanh toán hay áp dụng biện pháp kỹ thuật ngăn chặn",
        "Trong 6 tháng đầu năm 2026, cơ quan quản lý chỉ mới đề nghị gỡ dưới 100 trò chơi trên App Store và chưa thu hồi quyết định phát hành G1 nào"
      ],
      "answer": 1,
      "explanation": "Theo Tình huống dẫn nhập và Tóm tắt Chương 5, Google Play yêu cầu kiểm thử kín với tài khoản cá nhân mới, Steam thu 100 USD/sản phẩm và cấm nội dung vi phạm luật nơi bán; nhà nước tác động bằng yêu cầu gỡ game, cắt thanh toán và biện pháp kỹ thuật ngăn chặn (6 tháng đầu 2026 đề nghị Apple và Google chặn hơn 1.125 game với tỷ lệ gỡ 100%, thu hồi 90 quyết định G1, và xuất hiện các gián đoạn với Steam).",
      "term": "Kiểm thử kín, Steam và thực thi 2026"
    },
    {
      "id": "c5-36",
      "chapter": 5,
      "section": "5.1.3 Các bên trong chuỗi phát hành",
      "difficulty": "van-dung",
      "question": "Theo bảng trách nhiệm của các bên trong chuỗi phát hành tại mục 5.1.3, vai trò và ràng buộc pháp lý của tổ chức trung gian thanh toán và nhà cung cấp hạ tầng (doanh nghiệp cho thuê máy chủ, doanh nghiệp viễn thông, ISP) được quy định như thế nào?",
      "options": [
        "Doanh nghiệp game chỉ được kết nối thanh toán đúng quy định nếu không sẽ bị xử phạt theo Điều 99 Nghị định 174/2026/NĐ-CP; còn doanh nghiệp cho thuê máy chủ, doanh nghiệp viễn thông và ISP phải phối hợp ngăn chặn dịch vụ vi phạm theo yêu cầu của cơ quan có thẩm quyền theo Điều 59 Nghị định 147/2024/NĐ-CP",
        "Tổ chức trung gian thanh toán có quyền tự thẩm định kịch bản trò chơi thay cơ quan quản lý, còn doanh nghiệp viễn thông và ISP được miễn trách nhiệm ngăn chặn nhằm bảo đảm tính trung lập của mạng",
        "Chỉ doanh nghiệp cho thuê máy chủ tại nước ngoài mới phải phối hợp ngăn chặn dịch vụ vi phạm, còn tổ chức thanh toán trong nước không chịu ràng buộc với Điều 39 và Điều 54 Nghị định 147/2024/NĐ-CP",
        "Doanh nghiệp game chỉ cần ký hợp đồng thương mại với một trung gian thanh toán quốc tế là đáp ứng đầy đủ yêu cầu kết nối thanh toán hợp pháp tại Việt Nam"
      ],
      "answer": 0,
      "explanation": "Theo bảng mục 5.1.3, doanh nghiệp chỉ được kết nối thanh toán đúng quy định (điểm d khoản 1 Điều 39, khoản 14 Điều 54 Nghị định 147/2024/NĐ-CP; kết nối sai bị phạt theo điểm i khoản 2 và khoản 3 Điều 99 Nghị định 174/2026/NĐ-CP), còn doanh nghiệp cho thuê máy chủ, doanh nghiệp viễn thông và ISP có trách nhiệm phối hợp ngăn chặn dịch vụ vi phạm theo yêu cầu của cơ quan có thẩm quyền (Điều 59 Nghị định 147/2024/NĐ-CP).",
      "term": "Trách nhiệm trung gian thanh toán và ISP"
    },
    {
      "id": "c5-37",
      "chapter": 5,
      "section": "5.2 & 5.2.2 Phân loại game",
      "difficulty": "co-ban",
      "question": "Theo mục 5.2 và điểm đ khoản 1 Điều 37 Nghị định 147/2024/NĐ-CP (mục 5.2.2), nhận định nào sau đây là đúng về mối quan hệ giữa hai trục phân loại và cách xử lý thể loại trò chơi mới phát sinh không thuộc bốn nhóm G1, G2, G3, G4?",
      "options": [
        "Mọi trò chơi trực tuyến nhóm G1 bắt buộc có nhãn từ 16+ trở lên, còn thể loại trò chơi mới phát sinh sẽ mặc định được xếp vào nhóm G4 để doanh nghiệp tự công bố",
        "Hai trục phân loại phụ thuộc chặt chẽ vào nhau nên game offline luôn là 00+, còn thể loại mới phát sinh do Sở Văn hóa tại địa phương tự ban hành quy chế quản lý riêng",
        "Hai trục phân loại độc lập nhau nên game offline vẫn có thể là 18+ và game trực tuyến vẫn có thể là 00+; với thể loại mới phát sinh không thuộc G1-G4, cơ quan quản lý (nay là Bộ Văn hóa, Thể thao và Du lịch) tham mưu, đề xuất biện pháp quản lý trình Thủ tướng Chính phủ quyết định",
        "Khi xuất hiện thể loại trò chơi mới ngoài bốn nhóm G1-G4, Hội đồng tư vấn thẩm định sẽ tự quyết định cấp Giấy phép G1 tạm thời có thời hạn 01 năm mà không cần báo cáo Chính phủ"
      ],
      "answer": 2,
      "explanation": "Mục 5.2 nêu hai trục phân loại (G1-G4 và độ tuổi) độc lập nên game offline vẫn có thể là 18+ và game trực tuyến vẫn có thể là 00+. Theo điểm đ khoản 1 Điều 37 Nghị định 147/2024/NĐ-CP (mục 5.2.2), với thể loại trò chơi mới phát sinh ngoài bốn nhóm trên, cơ quan quản lý (nay là Bộ Văn hóa, Thể thao và Du lịch) tham mưu, đề xuất biện pháp quản lý trình Thủ tướng Chính phủ quyết định.",
      "term": "Hai trục phân loại và thể loại mới phát sinh"
    },
    {
      "id": "c5-38",
      "chapter": 5,
      "section": "5.2.4 Vì sao máy chủ quyết định mức quản lý và các ca khó",
      "difficulty": "van-dung",
      "question": "Theo phân tích tại mục 5.2.4, vì sao nhóm trò chơi G1 bị quản lý chặt nhất và điều gì xảy ra nếu một trò chơi đối kháng ghép nối ngang hàng (G3) chuyển sang kết nối qua máy chủ trung gian của doanh nghiệp?",
      "options": [
        "Vì G1 có dung lượng cài đặt lớn nhất trên thiết bị di động; và game G3 chuyển sang qua máy chủ trung gian vẫn giữ nguyên là G3 vì số lượng người chơi mỗi trận không đổi",
        "Vì G1 luôn sử dụng hình ảnh vũ khí cận cảnh và nhân vật mô phỏng người thật; còn game G3 chuyển sang máy chủ trung gian sẽ đổi thành nhóm G2",
        "Vì G1 chỉ phát hành trên máy tính cá nhân và console; còn game G3 chuyển sang máy chủ trung gian sẽ được miễn thủ tục tại Việt Nam nếu máy chủ đặt ở nước ngoài",
        "Vì mọi tin nhắn, giao dịch và kết quả trận đấu đều đi qua máy chủ doanh nghiệp nên doanh nghiệp vừa có khả năng vừa có trách nhiệm kiểm soát gian lận, nội dung trao đổi, dữ liệu và vật phẩm ảo; còn game G3 chuyển sang kết nối qua máy chủ trung gian của doanh nghiệp sẽ chuyển thành G1 nếu nhiều người chơi tương tác đồng thời qua máy chủ đó"
      ],
      "answer": 3,
      "explanation": "Mục 5.2.4 lý giải G1 được quản lý chặt nhất vì mọi tin nhắn, giao dịch và kết quả trận đi qua máy chủ doanh nghiệp, gắn với khả năng và trách nhiệm kiểm soát chống gian lận, nội dung, dữ liệu và vật phẩm ảo; đồng thời bảng tác động tính năng nêu rõ game ghép nối ngang hàng (G3) chuyển sang kết nối qua máy chủ trung gian của doanh nghiệp sẽ chuyển sang G1 nếu nhiều người chơi tương tác đồng thời qua máy chủ đó.",
      "term": "Vai trò máy chủ trong phân loại G1"
    },
    {
      "id": "c5-39",
      "chapter": 5,
      "section": "5.2.4 Vì sao máy chủ quyết định mức quản lý và các ca khó",
      "difficulty": "tinh-huong",
      "question": "Một doanh nghiệp đã được Sở cấp Giấy chứng nhận và Giấy xác nhận phát hành cho một trò chơi xếp hình nhóm G2 (chơi một mình, lưu tiến trình trên máy chủ). Nay doanh nghiệp muốn cập nhật chế độ đấu xếp hình thời gian thực giữa nhiều người chơi qua máy chủ của doanh nghiệp. Thủ tục pháp lý nào là đúng?",
      "options": [
        "Chỉ cần gửi thông báo bổ sung theo Mẫu số 45 đến Sở nơi đặt trụ sở vì trò chơi đã có Giấy xác nhận thông báo phát hành từ trước",
        "Trò chơi đã chuyển từ nhóm G2 sang nhóm G1 nên doanh nghiệp không thể chỉ sửa Giấy chứng nhận ở Sở mà phải thực hiện bộ thủ tục mới ở cấp Bộ để xin Giấy phép G1 và Quyết định phát hành G1 trước khi phát hành tính năng",
        "Chỉ cần sửa đổi Giấy chứng nhận theo điểm c khoản 1 Điều 51 tại Sở và bổ sung thêm một hệ thống bảng xếp hạng trực tuyến để giữ trò chơi ở nhóm G2",
        "Doanh nghiệp có thể phát hành bản cập nhật trước trên kho ứng dụng để đo lường số người chơi, sau 90 ngày mới phải báo cáo chuyển đổi nhóm nếu lượng người chơi vượt ngưỡng"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.2.4, việc game G2 thêm chế độ đấu thời gian thực giữa nhiều người qua máy chủ làm trò chơi chuyển sang nhóm G1. Trong khi thay đổi loại hình trong phạm vi G2-G4 chỉ cần sửa đổi Giấy chứng nhận (điểm c khoản 1 Điều 51) và thông báo bổ sung (điểm c khoản 3 Điều 52), việc chuyển từ G2-G4 sang G1 đòi hỏi Giấy phép G1 và Quyết định phát hành G1 ở cấp Bộ.",
      "term": "Chuyển đổi nhóm từ G2 sang G1"
    },
    {
      "id": "c5-40",
      "chapter": 5,
      "section": "5.2.5 Phân loại theo độ tuổi: Điều 38",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP (bảng tiêu chí tại mục 5.2.5), điều kiện nội dung nào sau đây áp dụng đúng cho mức phân loại độ tuổi 12+?",
      "options": [
        "Không khiêu dâm, không có nhân vật mặc hở hang, không quay cận cảnh bộ phận nhạy cảm; nếu có đối kháng thì chỉ dùng nhân vật hoạt họa hoặc trang thiết bị, phương tiện chiến đấu không có nhân vật mô phỏng người thật, vũ khí hoạt họa không cận cảnh và tiết chế âm thanh va chạm",
        "Cho phép sử dụng nhân vật mô phỏng người thật và vũ khí cận cảnh miễn là không có cảnh máu me, kinh dị hoặc lời thoại dung tục",
        "Không được phép có bất kỳ hoạt động đối kháng hay vũ khí nào dưới mọi hình thức, kể cả vũ khí hoạt họa hoặc phương tiện chiến đấu",
        "Cho phép nhân vật mặc hở hang ở mức vừa phải và âm thanh va chạm vũ khí chân thực miễn là đồ họa trò chơi được thiết kế theo phong cách hoạt hình"
      ],
      "answer": 0,
      "explanation": "Theo bảng tóm tắt khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP tại mục 5.2.5, mức 12+ yêu cầu không khiêu dâm, không có nhân vật mặc hở hang, không quay cận cảnh bộ phận nhạy cảm; trò chơi có đối kháng chỉ dùng nhân vật hoạt họa hoặc trang thiết bị, phương tiện chiến đấu không có nhân vật mô phỏng người thật, vũ khí hoạt họa không cận cảnh và tiết chế âm thanh va chạm.",
      "term": "Tiêu chí mức độ tuổi 12+"
    },
    {
      "id": "c5-41",
      "chapter": 5,
      "section": "5.2.5 & 5.2.8 Mở rộng thẻ 1",
      "difficulty": "tinh-huong",
      "question": "Một studio đã được cấp Quyết định phát hành cho trò chơi G1 với mức phân loại độ tuổi 12+. Khi khai báo câu hỏi xếp hạng trên App Store cho gian hàng Việt Nam, studio khai vũ khí xuất hiện thường xuyên khiến nhãn hiển thị trên App Store trở thành 16+. Theo mục 5.2.5 và mở rộng thẻ 1 mục 5.2.8, hướng xử lý đúng là gì?",
      "options": [
        "Giữ nguyên nhãn 12+ trong trò chơi và nhãn 16+ trên App Store vì hai cổng kiểm soát độc lập nhau nên không bắt buộc thống nhất nhãn hiển thị",
        "Chỉ cần ẩn biểu tượng phân loại độ tuổi trong màn hình trò chơi và chỉ hiển thị ở màn hình đăng nhập để tránh gây nhầm lẫn cho người chơi",
        "Phải thống nhất một kết quả ở mọi nơi: hoặc điều chỉnh giảm tần suất xuất hiện vũ khí để giữ mức 12+, hoặc chấp nhận mức 16+ và làm thủ tục sửa đổi Quyết định phát hành theo điểm b khoản 1 Điều 46 rồi cập nhật đồng bộ cả trong game, quảng cáo và kho ứng dụng",
        "Tự động đổi biểu tượng trong trò chơi lên 16+ cho khớp với App Store mà không cần làm thủ tục sửa đổi Quyết định phát hành vì mức tuổi mới chặt chẽ hơn"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.2.5 và mở rộng thẻ 1 mục 5.2.8, kết quả phân loại độ tuổi phải hiển thị liên tục trong màn hình trò chơi, quảng cáo và đồng bộ với kho ứng dụng; khi App Store ra nhãn 16+ lệch với hồ sơ 12+, doanh nghiệp phải giảm tần suất vũ khí để giữ 12+ hoặc chấp nhận 16+ và làm thủ tục sửa đổi Quyết định phát hành theo điểm b khoản 1 Điều 46 Nghị định 147/2024/NĐ-CP.",
      "term": "Đồng bộ nhãn tuổi và sửa đổi Quyết định"
    },
    {
      "id": "c5-42",
      "chapter": 5,
      "section": "5.2 Ghi nhớ - Nhãn tuổi App Store Việt Nam",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp nhãn độ tuổi riêng cho gian hàng Việt Nam của App Store tại phần Ghi nhớ mục 5.2, tổ hợp quy tắc gán nhãn nào sau đây là chính xác?",
      "options": [
        "Hộp vật phẩm ngẫu nhiên (loot box) là 00+; vũ khí thường xuyên là 12+; tính năng mạng xã hội là 12+; cờ bạc mô phỏng thỉnh thoảng là 16+",
        "Hộp vật phẩm ngẫu nhiên (loot box) là 16+; vũ khí thường xuyên là 18+; tính năng mạng xã hội là 12+; cờ bạc mô phỏng thường xuyên là 16+",
        "Hộp vật phẩm ngẫu nhiên (loot box) là 12+; vũ khí thường xuyên là 12+; tính năng mạng xã hội là 18+; cờ bạc mô phỏng mọi tần suất đều là 18+",
        "Hộp vật phẩm ngẫu nhiên (loot box) là 12+; vũ khí thường xuyên là 16+; tính năng mạng xã hội là 16+; cờ bạc mô phỏng thỉnh thoảng là 16+ và thường xuyên là 18+"
      ],
      "answer": 3,
      "explanation": "Theo Ghi nhớ mục 5.2, trên gian hàng Việt Nam của App Store: loot box áp mức 12+; vũ khí thường xuyên 16+; mạng xã hội 16+; cờ bạc mô phỏng thỉnh thoảng 16+ và thường xuyên 18+.",
      "term": "Quy tắc nhãn tuổi App Store Việt Nam"
    },
    {
      "id": "c5-43",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "co-ban",
      "question": "Theo bảng các văn bản pháp luật chính liên quan tới trò chơi điện tử tại mục 5.3.1.a, phát biểu nào sau đây là chính xác?",
      "options": [
        "Nghị định 121/2021/NĐ-CP là văn bản thay thế Nghị định 147/2024/NĐ-CP để quản lý toàn bộ trò chơi điện tử G1 trên mạng dành cho người Việt Nam",
        "Luật An ninh mạng 2018 (Điều 8) và Luật An ninh mạng 2025 (Điều 7, hiệu lực 01/7/2026) là chuẩn thẩm định nội dung, kịch bản; Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (hiệu lực 01/01/2026) điều chỉnh xử lý dữ liệu người chơi và dữ liệu trẻ em",
        "Nghị định 356/2025/NĐ-CP quy định mức phạt hành chính về giấy phép game, vật phẩm ảo và điểm cung cấp dịch vụ trò chơi công cộng thay thế Nghị định 15/2020/NĐ-CP",
        "Nghị định 147/2024/NĐ-CP có hiệu lực từ 01/7/2026 và chỉ quy định về bảo vệ quyền sở hữu trí tuệ đối với mã nguồn trò chơi điện tử"
      ],
      "answer": 1,
      "explanation": "Theo bảng mục 5.3.1.a, Luật An ninh mạng 2018 (Điều 8) và Luật An ninh mạng 2025 số 116/2025/QH15 (Điều 7, hiệu lực 01/7/2026) là chuẩn thẩm định nội dung kịch bản; Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (hiệu lực 01/01/2026, thay Nghị định 13/2023/NĐ-CP) điều chỉnh dữ liệu cá nhân và dữ liệu trẻ em; còn Nghị định 121/2021/NĐ-CP về kinh doanh trò chơi có thưởng cho người nước ngoài nằm ngoài phạm vi chương.",
      "term": "Hệ thống văn bản pháp luật về game"
    },
    {
      "id": "c5-44",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "van-dung",
      "question": "Theo lộ trình sắp xếp bộ máy giai đoạn 2025-2026 được trình bày tại mục 5.3.1.b, trình tự chuyển giao thẩm quyền quản lý trò chơi điện tử trên mạng ở cấp Bộ diễn ra đúng như thế nào?",
      "options": [
        "Từ 01/3/2025 (Nghị định 43/2025/NĐ-CP) chuyển từ Bộ Thông tin và Truyền thông về Bộ Văn hóa, Thể thao và Du lịch; ngày 27/7/2026 ban hành Nghị định 298/2026/NĐ-CP (hiệu lực 28/7/2026) sắp xếp lại thành Cục Thông tin điện tử và Chuyển đổi số; từ 01/10/2026 (Quyết định 2559/QĐ-BVHTTDL) Cục mới chính thức tiếp nhận nhiệm vụ quản lý game",
        "Từ 01/01/2025 chuyển hoàn toàn về Bộ Khoa học và Công nghệ; đến ngày 08/4/2026 (Nghị định 116/2026/NĐ-CP) bàn giao lại cho Bộ Công an trực tiếp cấp phép G1",
        "Từ 01/3/2025 giải thể ngay Cục Phát thanh, truyền hình và thông tin điện tử và chuyển toàn bộ thẩm quyền thẩm định kịch bản G1 về Sở Văn hóa ở địa phương",
        "Từ 01/10/2026, Cục Báo chí tiếp nhận chức năng quản lý trò chơi điện tử trên mạng và mạng xã hội thay cho Cục Thông tin điện tử và Chuyển đổi số"
      ],
      "answer": 0,
      "explanation": "Mục 5.3.1.b nêu rõ 3 mốc: (1) từ 01/3/2025 theo Nghị định 43/2025/NĐ-CP chuyển lĩnh vực game về Bộ Văn hóa, Thể thao và Du lịch; (2) ngày 27/7/2026 ban hành Nghị định 298/2026/NĐ-CP (hiệu lực 28/7/2026) sắp xếp lại thành Cục Thông tin điện tử và Chuyển đổi số; (3) từ 01/10/2026 theo Quyết định 2559/QĐ-BVHTTDL, Cục mới tiếp nhận nhiệm vụ của Cục cũ (trừ phần báo chí chuyển sang Cục Báo chí).",
      "term": "Lộ trình chuyển giao cơ quan quản lý"
    },
    {
      "id": "c5-45",
      "chapter": 5,
      "section": "5.3.2.a Tư cách pháp lý",
      "difficulty": "tinh-huong",
      "question": "Một nhóm người chơi tự dựng máy chủ cộng đồng cho một trò chơi PC nổi tiếng của nước ngoài, mở cho hàng nghìn người vào chơi cùng nhau và nhận tiền ủng hộ từ người chơi. Theo hướng phân tích tình huống tại mục 5.3.2.a, nhận định nào sau đây là đầy đủ và chính xác nhất?",
      "options": [
        "Hoạt động này hoàn toàn hợp pháp và không liên quan đến Nghị định 147/2024/NĐ-CP vì nhóm chỉ gọi khoản thu là tiền ủng hộ tự nguyện chứ không bán thẻ game",
        "Nhóm chỉ cần đăng ký hộ kinh doanh cá thể tại quận, huyện là đủ tư cách cung cấp dịch vụ trò chơi điện tử trên mạng theo khoản 35 Điều 3",
        "Vì trò chơi gốc thuộc quyền sở hữu của studio nước ngoài nên chỉ studio nước ngoài mới chịu trách nhiệm pháp lý nếu phát sinh vi phạm tại Việt Nam",
        "Hoạt động vận hành máy chủ cho công chúng tương tác có các dấu hiệu của cung cấp dịch vụ trò chơi điện tử trên mạng (trong khi chỉ doanh nghiệp Việt Nam sử dụng hợp pháp phần mềm mới được cung cấp), đồng thời đặt ra vấn đề quyền sở hữu trí tuệ đối với phần mềm gốc và pháp luật về doanh nghiệp, thuế đối với khoản tiền ủng hộ"
      ],
      "answer": 3,
      "explanation": "Theo tình huống mục 5.3.2.a, căn cứ khoản 34, 35 Điều 3 và khoản 4 Điều 37 Nghị định 147/2024/NĐ-CP, việc tự dựng máy chủ cho công chúng chơi có dấu hiệu cung cấp dịch vụ trò chơi điện tử trên mạng (chỉ doanh nghiệp thành lập theo pháp luật Việt Nam và sử dụng hợp pháp phần mềm mới được thực hiện), đồng thời đặt ra vấn đề sở hữu trí tuệ và pháp luật về doanh nghiệp, thuế.",
      "term": "Rủi ro máy chủ cộng đồng tự dựng"
    },
    {
      "id": "c5-46",
      "chapter": 5,
      "section": "5.3.2.a & 5.3.2.b Nghĩa vụ hạ tầng và lưu trữ",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 54, điểm i khoản 1 Điều 39 và khoản 2 Điều 56 Nghị định 147/2024/NĐ-CP (mục 5.3.2.a và 5.3.2.b), nghĩa vụ đặt máy chủ và lưu trữ quá trình sử dụng dịch vụ của doanh nghiệp game bao gồm nội dung nào?",
      "options": [
        "Chỉ cần đặt máy chủ tại Việt Nam khi doanh thu vượt 10 tỷ đồng mỗi năm và chỉ cần lưu tổng số tiền nạp của tài khoản mà không cần lưu thời gian chơi",
        "Được đặt toàn bộ hệ thống máy chủ ở nước ngoài nếu doanh nghiệp ký thỏa thuận ủy quyền giải quyết khiếu nại với kho ứng dụng di động",
        "Phải có ít nhất 01 hệ thống máy chủ đặt tại Việt Nam để phục vụ thanh tra, kiểm tra, lưu trữ, cung cấp thông tin và giải quyết khiếu nại; lưu trữ đầy đủ, cập nhật liên tục tên tài khoản, thời gian sử dụng, thông tin sở hữu vật phẩm ảo, đơn vị ảo, điểm thưởng; và triển khai kết nối CSDL quốc gia về dân cư hoặc hộ tịch điện tử khi có yêu cầu",
        "Chỉ lưu trữ nhật ký sử dụng dịch vụ trong vòng 07 ngày gần nhất để tiết kiệm dung lượng và tuyệt đối không kết nối với cơ sở dữ liệu quốc gia về dân cư"
      ],
      "answer": 2,
      "explanation": "Theo khoản 1 Điều 54 (mục 5.3.2.a), doanh nghiệp phải có ít nhất 01 hệ thống máy chủ tại Việt Nam để phục vụ thanh tra, kiểm tra, lưu trữ, cung cấp thông tin và giải quyết khiếu nại; theo điểm i khoản 1 Điều 39 và khoản 2 Điều 56 (mục 5.3.2.b), phải lưu trữ cập nhật liên tục tên tài khoản, thời gian sử dụng, thông tin sở hữu vật phẩm ảo/đơn vị ảo/điểm thưởng và kết nối CSDL quốc gia về dân cư hoặc hộ tịch điện tử khi có yêu cầu.",
      "term": "Máy chủ tại Việt Nam và lưu trữ quá trình chơi"
    },
    {
      "id": "c5-47",
      "chapter": 5,
      "section": "5.3.2.e Nội dung, kịch bản trò chơi",
      "difficulty": "co-ban",
      "question": "Theo điểm b khoản 1 Điều 43 và khoản 1 Điều 52 Nghị định 147/2024/NĐ-CP (mục 5.3.2.e), nhóm nội dung nào sau đây bị NGHIÊM CẤM đưa vào nội dung, kịch bản của cả trò chơi G1 lẫn G2, G3, G4?",
      "options": [
        "Mô phỏng trò chơi có thưởng trong casino, trò chơi dùng hình ảnh lá bài; miêu tả cụ thể khủng bố, giết người, tra tấn, ngược đãi phụ nữ và trẻ em, xuyên tạc lịch sử, vi phạm chủ quyền lãnh thổ, sử dụng ma túy, uống rượu, hút thuốc lá, đánh bạc",
        "Các trò chơi có yếu tố phép thuật viễn tưởng, nhân vật hoạt họa sử dụng kiếm không quay cận cảnh hoặc có chế độ đấu trường nhiều người chơi",
        "Các trò chơi có hệ thống điểm thưởng, đơn vị ảo hoặc rương trang phục ngẫu nhiên đã công bố tỷ lệ và báo cáo đầy đủ trong hồ sơ cấp phép",
        "Các trò chơi mang nội dung lịch sử Việt Nam, giáo dục trẻ em hoặc có cốt truyện phiêu lưu giải đố chơi một mình không kết nối mạng"
      ],
      "answer": 0,
      "explanation": "Theo mục 5.3.2.e (điểm b khoản 1 Điều 43 và khoản 1 Điều 52 Nghị định 147/2024/NĐ-CP), nội dung trò chơi không được vi phạm Luật An ninh mạng và sở hữu trí tuệ, không mô phỏng casino hay dùng hình ảnh lá bài, không miêu tả cụ thể khủng bố, giết người, tra tấn, ngược đãi/xâm hại/buôn bán phụ nữ và trẻ em, kích động tự tử, bạo lực, khiêu dâm, xuyên tạc lịch sử, vi phạm chủ quyền lãnh thổ, sử dụng ma túy, uống rượu, hút thuốc lá, đánh bạc.",
      "term": "Nội dung kịch bản bị cấm"
    },
    {
      "id": "c5-48",
      "chapter": 5,
      "section": "5.3.2.f Kỹ thuật, an toàn thông tin và dữ liệu",
      "difficulty": "van-dung",
      "question": "Theo mục 5.3.2.f về xử lý dữ liệu trẻ em theo Điều 24 Luật Bảo vệ dữ liệu cá nhân 2025 (và Nghị định 356/2025/NĐ-CP) cùng nghĩa vụ bảo mật theo Nghị định 147/2024/NĐ-CP, phát biểu nào sau đây là đúng?",
      "options": [
        "Khi công bố hoặc tiết lộ thông tin về đời sống riêng tư, bí mật cá nhân của trẻ em dưới 16 tuổi, doanh nghiệp chỉ cần sự đồng ý của người đại diện theo pháp luật mà không cần hỏi ý kiến trẻ ở mọi độ tuổi",
        "Việc công bố, tiết lộ thông tin về đời sống riêng tư, bí mật cá nhân của trẻ từ đủ 07 tuổi trở lên cần sự đồng ý của cả trẻ và người đại diện theo pháp luật; đồng thời doanh nghiệp phải có hệ thống quản lý nội dung trao đổi trong game và cung cấp thông tin người chơi khi cơ quan có thẩm quyền yêu cầu bằng văn bản phục vụ điều tra",
        "Doanh nghiệp được phép từ chối cung cấp thông tin người chơi phục vụ điều tra dù có yêu cầu bằng văn bản của cơ quan có thẩm quyền để bảo vệ bí mật kinh doanh",
        "Vì Nghị định 116/2026/NĐ-CP đã bãi bỏ điểm l khoản 1 Điều 39 nên doanh nghiệp không còn nghĩa vụ bảo đảm an toàn thông tin mạng và an ninh thông tin theo điểm k khoản 1 Điều 39"
      ],
      "answer": 1,
      "explanation": "Mục 5.3.2.f nêu rõ theo Điều 24 Luật Bảo vệ dữ liệu cá nhân 2025, công bố hoặc tiết lộ thông tin đời sống riêng tư, bí mật cá nhân của trẻ từ đủ 07 tuổi trở lên cần sự đồng ý của trẻ và người đại diện theo pháp luật; đồng thời doanh nghiệp vẫn phải bảo đảm an toàn thông tin (điểm k khoản 1 Điều 39), quản lý nội dung trao đổi (khoản 7 Điều 54) và cung cấp thông tin phục vụ điều tra khi có yêu cầu bằng văn bản (khoản 12 Điều 54).",
      "term": "Bảo vệ dữ liệu trẻ em và an toàn thông tin"
    },
    {
      "id": "c5-49",
      "chapter": 5,
      "section": "5.3.2.g Công khai thông tin, quảng cáo và ngừng dịch vụ",
      "difficulty": "co-ban",
      "question": "Theo khoản 2 và điểm a khoản 3 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g), doanh nghiệp phải công khai thông tin trên trang thông tin điện tử và bảo đảm yêu cầu nào đối với nội dung quảng cáo trò chơi?",
      "options": [
        "Trang thông tin điện tử chỉ cần đăng liên kết tải ứng dụng, còn quảng cáo chỉ bắt buộc ghi tên trò chơi và giá bán các gói vật phẩm ảo",
        "Trang thông tin điện tử chỉ bắt buộc hiển thị địa chỉ đặt máy chủ, còn quảng cáo chỉ cần hiển thị nhãn độ tuổi đối với trò chơi từ 16+ trở lên",
        "Quảng cáo được phép phóng đại tính năng chưa có trong kịch bản được duyệt để thu hút người tải miễn là có gắn đoạn mã liên kết cấp phép ở cuối trang",
        "Trang thông tin điện tử phải hiển thị phân loại độ tuổi, quy tắc trò chơi (gồm việc thu tiền), quy định quản lý nội dung, quy tắc giải quyết khiếu nại tranh chấp, thông tin doanh nghiệp, số giấy phép và đoạn mã liên kết; còn quảng cáo phải đúng nội dung đã duyệt, có tên trò chơi, phân loại độ tuổi và khuyến cáo về tác động ngoài mong muốn"
      ],
      "answer": 3,
      "explanation": "Theo khoản 2 và điểm a khoản 3 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g), trang thông tin điện tử phải công khai phân loại độ tuổi, quy tắc trò chơi (gồm thu tiền), quy định quản lý nội dung, quy tắc giải quyết khiếu nại tranh chấp, thông tin doanh nghiệp, số giấy tờ và đoạn mã liên kết; nội dung quảng cáo phải đúng nội dung đã được cấp phép, có tên game, phân loại độ tuổi và khuyến cáo tác động ngoài mong muốn.",
      "term": "Công khai thông tin và yêu cầu quảng cáo"
    },
    {
      "id": "c5-50",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "van-dung",
      "question": "Đối chiếu các quy định xử phạt tại Nghị định 174/2026/NĐ-CP được trích dẫn trong mục 5.2.1, 5.3.2.d, 5.3.3 và bảng 5.4.6, nhận định nào sau đây là CHÍNH XÁC?",
      "options": [
        "Mức phạt tiền trong Nghị định áp dụng cho cá nhân, còn tổ chức bị phạt gấp đôi; hành vi không có máy chủ tại Việt Nam chỉ bị nhắc nhở bằng văn bản",
        "Quảng cáo G1 trước khi có Quyết định phát hành bị phạt 10 đến 20 triệu đồng, còn thiếu Quyết định phát hành G1 bị phạt 40 đến 60 triệu đồng",
        "Mức phạt tiền ghi trong Nghị định áp dụng cho tổ chức (cá nhân bằng 1/2 trừ Điều 101); thiếu Quyết định phát hành G1 phạt 70-100 triệu đồng, quảng cáo G1 chưa có quyết định phạt 40-60 triệu đồng, cho phép mua bán vật phẩm ảo giữa người chơi phạt 60-80 triệu đồng, và không có máy chủ tại Việt Nam bị phạt kèm đình chỉ phát hành 01-03 tháng",
        "Các hành vi vi phạm tại Điều 98 và Điều 99 chỉ bị phạt tiền mà không áp dụng hình thức xử phạt bổ sung như tịch thu tang vật, đình chỉ phát hành hay buộc thu hồi tên miền, ứng dụng"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.2.1, 5.3.2.d, 5.3.3 và bảng 5.4.6, Nghị định 174/2026/NĐ-CP quy định mức phạt tiền áp dụng cho tổ chức (cá nhân bằng 1/2 theo khoản 3 Điều 4, trừ Điều 101): thiếu Quyết định phát hành G1 phạt 70-100 triệu đồng, quảng cáo G1 trước khi có Quyết định phạt 40-60 triệu đồng, cho phép mua bán vật phẩm ảo giữa người chơi phạt 60-80 triệu đồng, không có máy chủ tại Việt Nam bị phạt và đình chỉ phát hành 01-03 tháng, cùng các biện pháp bổ sung như tịch thu tang vật, nộp lại số lợi bất hợp pháp, thu hồi tên miền/ứng dụng.",
      "term": "Mức phạt cụ thể theo Nghị định 174/2026/NĐ-CP"
    },
    {
      "id": "c5-51",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "van-dung",
      "question": "Theo Điều 100 và Điều 101 Nghị định 174/2026/NĐ-CP (mục 5.3.3), cặp hành vi và mức xử phạt nào sau đây đối với điểm cung cấp dịch vụ trò chơi điện tử công cộng và người chơi là ĐÚNG?",
      "options": [
        "Điểm trò chơi công cộng hoạt động ngoài khung 08 giờ đến 22 giờ bị phạt 3-5 triệu đồng; người chơi đăng ký sai thông tin cá nhân khi chơi G1 bị phạt 2-3 triệu đồng",
        "Điểm trò chơi công cộng hoạt động không có Giấy chứng nhận đủ điều kiện hoặc hoạt động ngoài khung 08 giờ đến 22 giờ bị phạt 10-15 triệu đồng; người chơi đăng ký sai thông tin cá nhân khi chơi G1 bị phạt cảnh cáo và không chấp hành quy định giờ chơi tại điểm công cộng bị phạt 600.000-1.000.000 đồng",
        "Điểm trò chơi công cộng không có bảng danh sách game đã cấp phép kèm độ tuổi bị phạt 10-15 triệu đồng; người chơi mua bán vật phẩm ảo bị phạt cảnh cáo",
        "Điểm trò chơi công cộng được hoạt động đến 24 giờ nếu niêm yết đầy đủ nội quy; người chơi chỉ bị xử phạt hành chính khi là người dưới 18 tuổi"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.3.3, Điều 100 phạt điểm trò chơi công cộng 3-5 triệu (niêm yết nội quy không đầy đủ), 5-10 triệu (thiếu thông tin biển hiệu, không niêm yết nội quy, không có bảng danh sách game cấp phép kèm độ tuổi), 10-15 triệu (không có Giấy chứng nhận đủ điều kiện, không bảo đảm an ninh mạng, hoạt động ngoài 08h-22h). Điều 101 phạt người chơi cảnh cáo nếu đăng ký sai thông tin G1, 600.000-1.000.000 đồng nếu không chấp hành giờ chơi tại điểm công cộng, và 2-3 triệu nếu mua bán vật phẩm ảo hoặc gây mất trật tự.",
      "term": "Xử phạt điểm công cộng và người chơi"
    },
    {
      "id": "c5-52",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "tinh-huong",
      "question": "Thanh tra phát hiện Doanh nghiệp B có hai vi phạm: (1) một hành vi quảng cáo sai quy định đã chấm dứt hoàn toàn vào ngày 20/6/2026; (2) một hành vi vận hành trò chơi G1 không có Quyết định phát hành bắt đầu từ tháng 5/2026 và vẫn tiếp tục diễn ra đến tháng 8/2026. Căn cứ Lưu ý tại mục 5.3.3, văn bản xử phạt nào được áp dụng cho từng hành vi?",
      "options": [
        "Hành vi (1) đã kết thúc trước 01/7/2026 nên xử lý theo văn bản có hiệu lực tại thời điểm vi phạm (Nghị định 15/2020/NĐ-CP đã sửa đổi); hành vi (2) vẫn đang diễn ra khi Nghị định 174/2026/NĐ-CP có hiệu lực từ 01/7/2026 nên áp dụng Nghị định 174/2026/NĐ-CP",
        "Cả hai hành vi đều xử lý theo Nghị định 15/2020/NĐ-CP vì thời điểm bắt đầu của cả hai hành vi đều diễn ra trước ngày 01/7/2026",
        "Cả hai hành vi đều xử lý theo Nghị định 174/2026/NĐ-CP vì thời điểm đoàn thanh tra phát hiện và lập biên bản diễn ra sau ngày 01/7/2026",
        "Hành vi (1) được miễn xử phạt do Điều 117 Nghị định 174/2026/NĐ-CP đã bãi bỏ các điều tương ứng của Nghị định 15/2020/NĐ-CP, chỉ xử phạt hành vi (2)"
      ],
      "answer": 0,
      "explanation": "Theo Lưu ý tại mục 5.3.3, hành vi vi phạm đã kết thúc trước ngày 01/7/2026 được xử lý theo văn bản có hiệu lực tại thời điểm vi phạm (Nghị định 15/2020/NĐ-CP đã sửa đổi bởi Nghị định 14/2022/NĐ-CP), còn hành vi vẫn đang diễn ra khi Nghị định 174/2026/NĐ-CP có hiệu lực từ 01/7/2026 thì áp dụng Nghị định 174/2026/NĐ-CP.",
      "term": "Hiệu lực chuyển tiếp Nghị định 174/2026/NĐ-CP"
    },
    {
      "id": "c5-53",
      "chapter": 5,
      "section": "5.3.4 Đình chỉ, thu hồi và biện pháp ngăn chặn",
      "difficulty": "van-dung",
      "question": "Theo Điều 47 và Điều 53 Nghị định 147/2024/NĐ-CP (mục 5.3.4), nhận định nào sau đây phân biệt ĐÚNG căn cứ áp dụng biện pháp đình chỉ 03 tháng và biện pháp kỹ thuật ngăn chặn?",
      "options": [
        "Mọi vi phạm đều phải chờ nhắc nhở bằng văn bản đủ 30 ngày mới được đình chỉ 03 tháng, còn biện pháp kỹ thuật ngăn chặn chỉ áp dụng sau khi doanh nghiệp giải thể",
        "Đình chỉ 03 tháng chỉ áp dụng cho trò chơi nhóm G1 theo Điều 47, còn nhóm G2, G3, G4 theo Điều 53 chỉ áp dụng biện pháp cảnh cáo bằng văn bản",
        "Biện pháp kỹ thuật ngăn chặn chỉ áp dụng khi không liên hệ được với doanh nghiệp trong 15 ngày liên tiếp, còn vi phạm Điều 8 Luật An ninh mạng được gia hạn khắc phục 15 ngày trước khi đình chỉ",
        "Đình chỉ 03 tháng áp dụng ngay khi vi phạm Điều 8 Luật An ninh mạng hoặc sau 15 ngày kể từ hết thời hạn khắc phục bằng văn bản mà vẫn không đáp ứng điều kiện cấp phép; biện pháp kỹ thuật ngăn chặn áp dụng khi doanh nghiệp không dừng phát hành game vi phạm, không liên hệ được trong 24 giờ, hoặc không dừng, chấm dứt hoạt động theo yêu cầu"
      ],
      "answer": 3,
      "explanation": "Theo mục 5.3.4 (Điều 47 với G1 và Điều 53 với G2-G4), đình chỉ 03 tháng áp dụng ngay khi vi phạm Điều 8 Luật An ninh mạng hoặc khi quá 15 ngày kể từ hết thời hạn khắc phục bằng văn bản vẫn không đáp ứng điều kiện cấp phép; biện pháp kỹ thuật ngăn chặn áp dụng khi không dừng phát hành game vi phạm theo yêu cầu, không liên hệ được trong 24 giờ, hoặc không dừng, chấm dứt hoạt động theo yêu cầu.",
      "term": "Đình chỉ 03 tháng và biện pháp kỹ thuật ngăn chặn"
    },
    {
      "id": "c5-54",
      "chapter": 5,
      "section": "5.3.5 Xu hướng siết chặt quản lý",
      "difficulty": "van-dung",
      "question": "Theo mục 5.3.5 về xu hướng siết chặt quản lý ngành game năm 2026 (Công văn 5615/VPCP-KGVX ngày 16/6/2026 và Dự thảo sửa đổi Nghị định 147/2024/NĐ-CP lấy ý kiến tháng 7/2026), phát biểu nào sau đây là CHÍNH XÁC?",
      "options": [
        "Dự thảo sửa đổi Nghị định 147/2024/NĐ-CP đã chính thức có hiệu lực từ tháng 7/2026 và áp dụng mức giới hạn 60 phút mỗi ngày cho mọi người chơi dưới 18 tuổi",
        "Dự thảo đề xuất nới lỏng giờ chơi cho trẻ dưới 16 tuổi lên 240 phút mỗi ngày nhưng bỏ hoàn toàn cơ chế ưu đãi cho trò chơi Việt có nội dung giáo dục, văn hóa, lịch sử",
        "Tính đến tháng 12/2026 các nội dung trong dự thảo mới chỉ là đề xuất chưa ban hành, bao gồm: trẻ dưới 16 tuổi chơi tổng 60 phút/ngày kèm tự động ngắt kết nối, cảnh báo sức khỏe hiển thị tối thiểu 10 giây (G1) và 15 giây (G2) mỗi 30 phút, trẻ dưới 16 tuổi không vào điểm trò chơi công cộng sau 21 giờ, và ưu đãi game Việt về giáo dục, văn hóa, lịch sử",
        "Công văn 5615/VPCP-KGVX yêu cầu dừng cấp mới toàn bộ giấy phép G1 trong 03 năm và chuyển toàn bộ hoạt động quản lý giờ chơi sang cho các kho ứng dụng nước ngoài"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.3.5, Công văn 5615/VPCP-KGVX (16/6/2026) yêu cầu rà soát hoàn thiện pháp luật và xử lý nghiêm vi phạm; còn Dự thảo sửa đổi Nghị định 147 (tháng 7/2026, đến 12/2026 vẫn chỉ là đề xuất chưa ban hành) đề xuất giới hạn 60 phút/ngày cho trẻ dưới 16 tuổi kèm tự ngắt kết nối, cảnh báo 30 phút/lần tối thiểu 10 giây (G1) và 15 giây (G2), dưới 16 tuổi không vào điểm công cộng sau 21 giờ, và ưu đãi game Việt về giáo dục, văn hóa, lịch sử.",
      "term": "Dự thảo sửa đổi Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c5-55",
      "chapter": 5,
      "section": "5.3.5 & 5.3.6 Tình huống dự thảo 60 phút/ngày và điểm yếu tuân thủ",
      "difficulty": "tinh-huong",
      "question": "Theo tình huống ở mục 5.3.5 và bảng phân tích mục 5.3.6, nếu quy định giới hạn 60 phút/ngày cho người dưới 16 tuổi được ban hành, đâu là cách lách phổ biến của người chơi và giải pháp kỹ thuật phù hợp nhất mà đội phát triển cần thiết kế sẵn?",
      "options": [
        "Cách lách phổ biến là chỉnh đồng hồ trên điện thoại, nên chỉ cần đặt bộ đếm giờ chơi phía máy khách và viết cứng con số 60 phút trong mã nguồn",
        "Cách lách phổ biến là mượn tài khoản hoặc số điện thoại người lớn, khai sai ngày sinh hoặc dùng nhiều tài khoản; đội kỹ thuật nên để ngưỡng giờ chơi là tham số cấu hình linh hoạt ở máy chủ, bổ sung tự ngắt kết nối phía máy chủ, liên kết tài khoản phụ huynh và phát hiện hành vi bất thường (như tài khoản 'người lớn' chơi đúng khung giờ tan học)",
        "Chỉ cần yêu cầu người chơi tự tích vào ô xác nhận 'tôi đã đủ 18 tuổi' khi cài ứng dụng là ngăn được hoàn toàn việc mượn tài khoản người lớn",
        "Doanh nghiệp nên xóa dữ liệu tài khoản ngay sau 24 giờ ngừng chơi để tránh rủi ro bị người chơi mượn số điện thoại đăng ký nhiều tài khoản"
      ],
      "answer": 1,
      "explanation": "Theo tình huống mục 5.3.5 và bảng mục 5.3.6, người chơi thường lách bằng mượn tài khoản/số điện thoại người lớn, khai sai ngày sinh hoặc chơi game xuyên biên giới; đội kỹ thuật cần dùng tham số cấu hình linh hoạt (không viết cứng ngưỡng giờ chơi), đặt bộ đếm và cơ chế tự ngắt phía máy chủ, liên kết tài khoản trẻ với cha mẹ, đối chiếu CSDL dân cư khi được yêu cầu và phát hiện hành vi bất thường.",
      "term": "Thiết kế hệ thống tuân thủ linh hoạt"
    },
    {
      "id": "c5-56",
      "chapter": 5,
      "section": "5.3.6 Từ nghĩa vụ pháp lý đến thiết kế hệ thống",
      "difficulty": "van-dung",
      "question": "Theo bảng phân tích mục 5.3.6 về điểm yếu an toàn trong các chức năng tuân thủ pháp luật, cặp chức năng tuân thủ và rủi ro bị lách tương ứng nào sau đây là CHÍNH XÁC?",
      "options": [
        "Quản lý nội dung trao đổi có nguy cơ bị né bộ lọc bằng ký tự biến thể, viết lái, hình ảnh; còn sao lưu máy chủ tại Việt Nam có rủi ro bản sao lưu chứa dữ liệu cá nhân nhưng ít được bảo vệ bằng hệ thống chính",
        "Danh mục vật phẩm ảo có kiểm soát phiên bản loại bỏ hoàn toàn rủi ro giao dịch ngầm qua tặng quà, thua cố ý hay lỗ hổng nhân bản vật phẩm",
        "Hiển thị nhãn tuổi cố định trên giao diện trò chơi tự động đồng bộ lại bảng câu hỏi xếp hạng tuổi trên Google Play và App Store mỗi khi có bản cập nhật",
        "Xác thực bằng mã OTP qua số điện thoại di động tại Việt Nam miễn nhiễm hoàn toàn với tấn công SIM swap và tình trạng nhiều tài khoản trên một số điện thoại"
      ],
      "answer": 0,
      "explanation": "Theo bảng mục 5.3.6, bộ lọc quản lý nội dung trao đổi dễ bị né bằng ký tự biến thể, viết lái, hình ảnh; máy chủ dự phòng và bản sao lưu thường chứa dữ liệu cá nhân nhưng ít được bảo vệ bằng hệ thống chính; ngoài ra còn các rủi ro giao dịch ngầm qua tặng quà/thua cố ý, SIM swap, nhiều tài khoản trên một số điện thoại và nhãn trên kho bị lệch.",
      "term": "Rủi ro kỹ thuật của chức năng tuân thủ"
    },
    {
      "id": "c5-57",
      "chapter": 5,
      "section": "5.4.2 Thủ tục cho game G1",
      "difficulty": "co-ban",
      "question": "Theo Điều 40, 41 và 42 Nghị định 147/2024/NĐ-CP (đã sửa đổi bởi Nghị định 116/2026/NĐ-CP tại mục 5.4.2), phát biểu nào sau đây đúng về hồ sơ, sửa đổi và tính không chuyển nhượng của Giấy phép cung cấp dịch vụ G1?",
      "options": [
        "Hồ sơ nộp trực tuyến không cần chữ ký số; doanh nghiệp mua lại hoặc sáp nhập tạo pháp nhân mới được kế thừa trực tiếp Giấy phép G1 cũ mà không phải xin cấp mới",
        "Khi thay đổi tên doanh nghiệp, người đại diện theo pháp luật, địa chỉ trụ sở chính hoặc địa chỉ đặt máy chủ, doanh nghiệp có tối đa 90 ngày để gửi hồ sơ sửa đổi",
        "Hồ sơ gồm đơn Mẫu số 29 và Đề án cung cấp dịch vụ (nộp trực tuyến phải ký số); khi đổi tên doanh nghiệp, người đại diện, trụ sở chính hoặc địa chỉ đặt máy chủ phải gửi hồ sơ sửa đổi Mẫu số 31 trong 10 ngày (xử lý 05 ngày làm việc); Giấy phép G1 không được chuyển nhượng",
        "Hồ sơ xin Giấy phép G1 bắt buộc nộp kèm bản sao công chứng giấy chứng nhận đăng ký doanh nghiệp và bản sao Quyết định phát hành của ít nhất 01 trò chơi G1"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.4.2.a (Điều 40-42), hồ sơ cấp Giấy phép G1 gồm đơn Mẫu số 29 và Đề án cung cấp dịch vụ (hồ sơ điện tử phải ký số; bản sao ĐKKD đã bị Nghị định 116/2026 bãi bỏ); trong 10 ngày kể từ khi đổi tên DN, người đại diện, trụ sở chính hoặc địa chỉ máy chủ phải gửi Mẫu số 31 (xử lý 05 ngày làm việc); và Giấy phép G1 không được chuyển nhượng (tạo pháp nhân mới phải xin cấp mới).",
      "term": "Hồ sơ và sửa đổi Giấy phép G1"
    },
    {
      "id": "c5-58",
      "chapter": 5,
      "section": "5.4.2.b Quyết định phát hành cho từng game G1",
      "difficulty": "van-dung",
      "question": "Theo Điều 44 và Điều 45 Nghị định 147/2024/NĐ-CP (đã sửa đổi bởi Nghị định 116/2026/NĐ-CP tại mục 5.4.2.b), thành phần nào sau đây BẮT BUỘC có trong hồ sơ xin Quyết định phát hành game G1 và điểm nào đã được Nghị định 116/2026/NĐ-CP sửa đổi?",
      "options": [
        "Bắt buộc nộp đĩa cứng máy chủ thật và mã nguồn C++ đầy đủ của trò chơi; Nghị định 116/2026 bãi bỏ yêu cầu chứng minh quyền sở hữu trí tuệ hoặc thỏa thuận phát hành",
        "Bắt buộc nộp đơn Mẫu số 34, tài liệu chứng minh quyền SHTT hoặc thỏa thuận phát hành (hợp pháp hóa lãnh sự và dịch chứng thực nếu đối tác nước ngoài), Đề án phát hành và thiết bị lưu trữ chứa video minh họa tính năng chủ yếu; Nghị định 116/2026 bãi bỏ mục kê khai tên miền, địa chỉ IP, kho ứng dụng trong Đề án phát hành và đưa việc kéo dài thời hạn về thủ tục sửa đổi theo Điều 46",
        "Chỉ cần nộp duy nhất tờ khai Mẫu số 43 và liên kết tải ứng dụng trên Google Play; Nghị định 116/2026 bỏ hoàn toàn việc gửi đoạn mã liên kết tới số liệu cấp phép",
        "Bắt buộc nộp kèm báo cáo tài chính kiểm toán 03 năm liên tiếp; Nghị định 116/2026 nâng thời hạn tối đa của Quyết định phát hành G1 từ 05 năm lên 10 năm"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.4.2.b (Điều 44, 45), hồ sơ Quyết định phát hành G1 gồm đơn Mẫu số 34, tài liệu chứng minh quyền SHTT hoặc thỏa thuận phát hành (đối tác nước ngoài phải hợp pháp hóa lãnh sự và dịch chứng thực), Đề án phát hành và thiết bị lưu trữ chứa video minh họa; Nghị định 116/2026 bãi bỏ điểm (b) trong Đề án phát hành (tên miền, IP, kho ứng dụng) và quy định kéo dài thời hạn theo thủ tục sửa đổi Điều 46.",
      "term": "Thành phần hồ sơ Quyết định phát hành G1"
    },
    {
      "id": "c5-59",
      "chapter": 5,
      "section": "5.4.3 Thủ tục cho game G2, G3, G4",
      "difficulty": "tinh-huong",
      "question": "Một doanh nghiệp đã có Giấy chứng nhận G2-G4 (cấp bởi Sở) và dự định phát hành một trò chơi phiêu lưu chơi hoàn toàn offline tải từ kho ứng dụng (nhóm G4). Theo phân tích cuối mục 5.4.3, đâu là thủ tục đúng và bài toán kỹ thuật đặc thù của game G4?",
      "options": [
        "Nộp tờ khai Mẫu số 43 tại Sở để nhận Giấy xác nhận Mẫu số 44 trong 10 ngày (thời hạn tối đa 05 năm); về kỹ thuật, dù vẫn thuộc khung nghĩa vụ chung về phân loại tuổi, nội dung cấm và bảo vệ trẻ em, việc đếm giờ và kiểm soát trong lúc chơi offline khó hơn vì không dựa vào máy chủ trong lúc chơi",
        "Vì là trò chơi G4 chơi hoàn toàn offline nên doanh nghiệp được miễn luôn bước nộp tờ khai Mẫu số 43 tại Sở và được phép đưa nội dung lá bài, casino vào cốt truyện",
        "Phải nộp hồ sơ tại cấp Bộ trong 20 ngày để Hội đồng tư vấn thẩm định kịch bản vì không thể kiểm soát thời gian chơi qua máy chủ",
        "Giấy xác nhận thông báo phát hành G4 có thời hạn tối đa 10 năm giống Giấy chứng nhận doanh nghiệp và tự động cho phép chuyển sang G1 mà không cần cấp phép lại"
      ],
      "answer": 0,
      "explanation": "Theo mục 5.4.3.b, với game G2-G4 doanh nghiệp nộp tờ khai Mẫu số 43 tại Sở để nhận Giấy xác nhận Mẫu số 44 trong 10 ngày (thời hạn tối đa 05 năm theo Nghị định 116/2026/NĐ-CP). Khung nghĩa vụ chung và nội dung cấm vẫn áp dụng, nhưng cách triển khai phụ thuộc đặc thù nhóm: với game G4 chơi hoàn toàn offline, việc đếm giờ và kiểm soát không thể dựa vào máy chủ trong lúc chơi nên là bài toán thiết kế khó hơn.",
      "term": "Thủ tục và đặc thù kỹ thuật game G4"
    },
    {
      "id": "c5-60",
      "chapter": 5,
      "section": "5.4.4 Sau khi có giấy tờ",
      "difficulty": "co-ban",
      "question": "Theo mục 5.4.4 về các việc doanh nghiệp phải làm sau khi có giấy tờ phát hành và vai trò của cổng thông tin game.gov.vn, nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Trên App Store, doanh nghiệp chỉ cần gửi số giấy phép cho Apple qua email nội bộ mà không cần đặt trong phần mô tả bản địa hóa tiếng Việt",
        "Khi ngừng cung cấp dịch vụ, doanh nghiệp chỉ cần tắt máy chủ đúng hẹn sau thông báo 90 ngày mà không cần phương án bảo đảm quyền lợi người chơi",
        "Cổng thông tin game.gov.vn cho phép tra cứu tên trò chơi, doanh nghiệp phát hành, số quyết định và trạng thái để kiểm tra sơ bộ, nhưng không thay thế việc rà soát toàn bộ hồ sơ pháp lý; đồng thời trên App Store thông tin cấp phép phải đặt trong phần mô tả bản địa hóa tiếng Việt (theo thông báo của Apple ngày 4/2/2025)",
        "Chỉ cần tên trò chơi xuất hiện trên cổng game.gov.vn là doanh nghiệp được miễn toàn bộ nghĩa vụ báo cáo định kỳ và báo cáo khi triển khai chính thức"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.4.4, doanh nghiệp phải đặt thông tin cấp phép và đoạn mã liên kết trong mô tả trên kho (trên App Store là bản địa hóa tiếng Việt theo thông báo của Apple ngày 4/2/2025), báo cáo định kỳ/đột xuất, có phương án bảo đảm quyền lợi người chơi khi ngừng dịch vụ (quy đổi sang game khác hoặc hoàn tiền), và tra cứu trên game.gov.vn hữu ích cho kiểm tra sơ bộ nhưng không thay thế rà soát toàn bộ hồ sơ pháp lý.",
      "term": "Cổng game.gov.vn và nghĩa vụ sau cấp phép"
    }
  ]
};
