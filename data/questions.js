window.QUIZ_BANK = {
  "meta": {
    "title": "Ngân hàng trắc nghiệm An toàn Game",
    "sourceFile": "Li_Thuyet_An_Toan_Game.md",
    "totalQuestions": 600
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
      "id": "c1-61",
      "chapter": 1,
      "section": "1.2.1 Khái niệm an toàn game",
      "difficulty": "co-ban",
      "question": "Theo phân tích cụm từ 'trong toàn bộ vòng đời của sản phẩm' tại mục 1.2.1, phạm vi thời gian của an toàn game kéo dài đến thời điểm nào?",
      "options": [
        "Từ ý tưởng, thiết kế, lập trình, kiểm thử, phát hành, vận hành cho đến cả khi đóng cửa máy chủ và xử lý dữ liệu người chơi khi dừng dịch vụ",
        "Từ khi bắt đầu lập trình mã nguồn cho đến khi hoàn tất giai đoạn kiểm thử và phát hành chính thức phiên bản đầu tiên",
        "Chủ yếu trong giai đoạn vận hành trực tuyến sau khi phát hành để cập nhật bản vá chống gian lận và xử lý sự cố mạng",
        "Từ lúc thiết kế giao diện người dùng cho đến khi kết thúc chiến dịch tiếp thị và mở bán gói nội dung đầu tiên"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.1 nhấn mạnh an toàn game trải dài trong toàn bộ vòng đời sản phẩm: từ ý tưởng, thiết kế, lập trình, kiểm thử đến phát hành, vận hành và cả khi đóng cửa máy chủ (xử lý dữ liệu người chơi khi dừng dịch vụ).",
      "term": "Vòng đời an toàn game"
    },
    {
      "id": "c1-62",
      "chapter": 1,
      "section": "1.2.1 Khái niệm an toàn game",
      "difficulty": "van-dung",
      "question": "Trong định nghĩa an toàn game tại mục 1.2.1, hành vi 'lạm dụng' (abuse) được phân biệt với tấn công mạng thông thường ở đặc điểm nào?",
      "options": [
        "Chỉ xảy ra khi kẻ xấu sử dụng phần mềm can thiệp trực tiếp vào bộ nhớ RAM của máy chủ trò chơi",
        "Sử dụng chính các tính năng hợp lệ của trò chơi vào mục đích xấu, chẳng hạn dùng kênh chat để lừa đảo người chơi khác",
        "Là các sự cố ngoài ý muốn do lỗi phần cứng trung tâm dữ liệu hoặc thiên tai làm gián đoạn dịch vụ",
        "Chỉ do nhân viên nội bộ nhà phát hành thực hiện bằng công cụ quản trị để thay đổi thông số nhân vật"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.2.1, an toàn game bảo vệ khỏi các hành vi gây hại, gian lận hoặc lạm dụng, trong đó lạm dụng là việc dùng tính năng hợp lệ vào mục đích xấu (ví dụ dùng kênh chat để lừa đảo).",
      "term": "Lạm dụng (Abuse)"
    },
    {
      "id": "c1-63",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "co-ban",
      "question": "Theo mục 1.2.2a về khái niệm Truy nhập (Access), những trường hợp nào sau đây thuộc dạng truy nhập trái phép hoặc vi phạm phạm vi quyền?",
      "options": [
        "Chỉ khi tin tặc từ bên ngoài vượt qua tường lửa để xâm nhập vào cơ sở dữ liệu trung tâm của trò chơi",
        "Chỉ khi một tiến trình phần mềm đọc dữ liệu công khai trên bảng xếp hạng thông qua API chính thức",
        "Tin tặc truy nhập bất hợp pháp vào hệ thống, hoặc người dùng hợp pháp vượt quá phạm vi quyền được cấp",
        "Người chơi hợp pháp đăng nhập vào tài khoản cá nhân của mình từ hai thiết bị khác nhau trong cùng một ngày"
      ],
      "answer": 2,
      "explanation": "Mục 1.2.2a nêu rõ người dùng hợp pháp chỉ có quyền truy nhập trong phạm vi được cấp; truy nhập vi phạm bao gồm việc tin tặc truy nhập bất hợp pháp hoặc người dùng hợp pháp vượt quá phạm vi quyền được cấp.",
      "term": "Truy nhập (Access)"
    },
    {
      "id": "c1-64",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "co-ban",
      "question": "Theo mục 1.2.2b, ngoài tài sản thông tin, tài sản ảo và tài sản vật lý, hệ thống game còn có nhóm tài sản vô hình nào cần được bảo vệ?",
      "options": [
        "Máy chủ trung tâm, thiết bị định tuyến mạng và hệ thống lưu trữ sao lưu dữ liệu",
        "Tiền tệ ảo, vật phẩm hiếm trong kho đồ và điểm thành tích của từng nhân vật",
        "Mã nguồn ứng dụng, cơ sở dữ liệu tài khoản và nhật ký giao dịch nạp tiền",
        "Uy tín thương hiệu, lòng tin của cộng đồng người chơi và sự cân bằng của trò chơi"
      ],
      "answer": 3,
      "explanation": "Mục 1.2.2b phân loại tài sản trong game gồm tài sản thông tin, tài sản ảo, tài sản vật lý và tài sản vô hình (uy tín thương hiệu, lòng tin cộng đồng, sự cân bằng của trò chơi).",
      "term": "Tài sản (Asset)"
    },
    {
      "id": "c1-65",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "tinh-huong",
      "question": "Một kẻ xấu không tấn công thẳng vào máy chủ trò chơi mà lừa đảo nhân viên bộ phận hỗ trợ khách hàng để chiếm quyền kiểm soát tài khoản của một game thủ nổi tiếng. Theo phân loại tại mục 1.2.2e, đây là dạng tấn công nào?",
      "options": [
        "Tấn công gián tiếp (thông qua bên trung gian)",
        "Tấn công trực tiếp vào hạ tầng kỹ thuật",
        "Sự cố vận hành không chủ ý",
        "Tấn công từ chối dịch vụ phân tán"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.2e phân loại tấn công thành trực tiếp (tác động thẳng vào mục tiêu như máy chủ game) và gián tiếp (thông qua bên trung gian như tấn công cổng thanh toán hoặc lừa nhân viên hỗ trợ khách hàng).",
      "term": "Tấn công gián tiếp (Indirect Attack)"
    },
    {
      "id": "c1-66",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "van-dung",
      "question": "Theo mục 1.2.2f về khái niệm Rủi ro (Risk), nhận định nào sau đây phản ánh đúng bản chất và điều kiện hình thành rủi ro?",
      "options": [
        "Rủi ro chỉ phụ thuộc vào số lượng lỗ hổng phần mềm hiện có, không liên quan đến giá trị tài sản hay tác động khi sự cố xảy ra",
        "Rủi ro kết hợp khả năng xảy ra và mức độ tác động; nó xuất hiện khi có đồng thời tài sản có giá trị, mối đe dọa và lỗ hổng để khai thác",
        "Rủi ro chỉ tồn tại khi một cuộc tấn công mạng đã thực sự diễn ra thành công và gây thiệt hại tài chính đo lường được",
        "Rủi ro hoàn toàn không thể giảm nhẹ nếu vẫn còn sự tồn tại của các tác nhân đe dọa bên ngoài hệ thống"
      ],
      "answer": 1,
      "explanation": "Mục 1.2.2f xác định rủi ro là sự kết hợp giữa khả năng xảy ra (likelihood) và mức độ tác động (impact), xuất hiện khi có đủ ba yếu tố: tài sản có giá trị, mối đe dọa và lỗ hổng; thiếu một trong ba thì rủi ro giảm mạnh.",
      "term": "Rủi ro (Risk)"
    },
    {
      "id": "c1-67",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "tinh-huong",
      "question": "Trong một trò chơi trực tuyến, quy trình khôi phục tài khoản chỉ yêu cầu người dùng cung cấp ngày sinh để đặt lại mật khẩu. Theo mục 1.2.2d và khối Lưu ý tại mục 1.2.2, yếu tố này được xếp vào khái niệm nào và nhà phát triển nên xử lý theo hướng nào?",
      "options": [
        "Là một mối đe dọa bên ngoài; nhà phát triển cần loại bỏ hoàn toàn các tác nhân đe dọa trên Internet",
        "Là một cuộc tấn công trực tiếp; nhà phát triển chỉ cần ghi nhật ký mà không cần sửa quy trình",
        "Là một lỗ hổng trong quy trình an ninh; nhà phát triển nên khắc phục lỗ hổng này để giảm rủi ro vì không thể loại bỏ hoàn toàn mối đe dọa",
        "Là một biện pháp kiểm soát phòng ngừa giúp người chơi khôi phục tài khoản nhanh chóng và giảm tác động sự cố"
      ],
      "answer": 2,
      "explanation": "Mục 1.2.2d lấy chính ví dụ 'quy trình khôi phục tài khoản chỉ hỏi ngày sinh' làm minh họa cho lỗ hổng (vulnerability). Lưu ý tại mục 1.2.2 nhấn mạnh nhà phát triển thường không loại bỏ được mối đe dọa nhưng có thể giảm lỗ hổng và giảm tác động.",
      "term": "Lỗ hổng quy trình (Process Vulnerability)"
    },
    {
      "id": "c1-68",
      "chapter": 1,
      "section": "1.2.2 Các khái niệm nền tảng của an toàn thông tin",
      "difficulty": "van-dung",
      "question": "Ngoài ranh giới tin cậy quan trọng nhất giữa client và máy chủ, mục 1.2.2i còn chỉ ra những ranh giới tin cậy nào khác trong hệ thống game và yêu cầu gì khi mô hình hóa mối đe dọa?",
      "options": [
        "Chỉ cần xét thêm ranh giới giữa hai người chơi cùng tổ đội; các luồng dữ liệu nội bộ không cần phân tích",
        "Ranh giới giữa màn hình và card đồ họa của người chơi; cần phân tích kỹ nhất tốc độ khung hình",
        "Ranh giới giữa nhà phát triển và người thiết kế đồ họa; không cần kiểm tra dữ liệu đi qua cổng thanh toán",
        "Ranh giới giữa máy chủ game với dịch vụ thanh toán bên thứ ba và giữa mạng nội bộ với công cụ GM; cần phân tích kỹ nhất các luồng dữ liệu cắt qua ranh giới tin cậy"
      ],
      "answer": 3,
      "explanation": "Mục 1.2.2i nêu rõ ngoài ranh giới client - máy chủ, còn có ranh giới giữa máy chủ game với dịch vụ thanh toán của bên thứ ba và giữa mạng nội bộ với công cụ GM; khi mô hình hóa mối đe dọa, các luồng dữ liệu cắt qua ranh giới tin cậy là nơi cần phân tích kỹ nhất.",
      "term": "Ranh giới tin cậy (Trust Boundary)"
    },
    {
      "id": "c1-69",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "co-ban",
      "question": "Theo mục 1.2.3, tính chống chối bỏ (Non-repudiation) trong hệ thống game trực tuyến có ý nghĩa thực tiễn quan trọng nhất trong trường hợp nào?",
      "options": [
        "Chứng minh người chơi đã tự nguyện trao vật phẩm hoặc thực hiện giao dịch nạp tiền thông qua nhật ký giao dịch khi xử lý tranh chấp và gian lận hoàn tiền",
        "Ẩn giấu vị trí nhân vật đối thủ sau bức tường để ngăn chặn phần mềm wallhack hiển thị thông tin trái phép",
        "Đảm bảo máy chủ trò chơi luôn duy trì độ trễ thấp và không bị gián đoạn khi lưu lượng truy cập tăng đột biến",
        "Kiểm soát để tài khoản người chơi thông thường không thể gọi các lệnh tạo vật phẩm dành riêng cho quản trị viên"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.3 giải thích tính chống chối bỏ đảm bảo một bên không thể phủ nhận hành động đã thực hiện; trong game, nhật ký giao dịch chứng minh người chơi đã tự nguyện trao vật phẩm hay nạp tiền, rất quan trọng khi xử lý tranh chấp và gian lận hoàn tiền.",
      "term": "Tính chống chối bỏ (Non-repudiation)"
    },
    {
      "id": "c1-70",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "tinh-huong",
      "question": "Kẻ tấn công dựng một máy chủ giả mạo có giao diện kết nối giống hệt máy chủ trò chơi chính thức để lừa ứng dụng client của người chơi kết nối vào. Theo mục 1.2.3, hành vi này vi phạm trực tiếp thuộc tính an ninh nào?",
      "options": [
        "Tính sẵn sàng (Availability)",
        "Tính xác thực (Authenticity)",
        "Tính chống chối bỏ (Non-repudiation)",
        "Phân quyền (Authorization)"
      ],
      "answer": 1,
      "explanation": "Theo mục 1.2.3, tính xác thực (Authenticity) đảm bảo chủ thể hoặc dữ liệu đúng là cái mà nó tự nhận, bao gồm cả việc máy chủ mà người chơi kết nối đúng là máy chủ chính thức.",
      "term": "Tính xác thực (Authenticity)"
    },
    {
      "id": "c1-71",
      "chapter": 1,
      "section": "1.2.3 Bộ ba bí mật - toàn vẹn - sẵn sàng và các thuộc tính mở rộng",
      "difficulty": "co-ban",
      "question": "Ngoài mật khẩu, dữ liệu thanh toán và tin nhắn riêng, tính bí mật (Confidentiality) trong game tại mục 1.2.3 còn bảo vệ nhóm thông tin đặc thù nào sau đây?",
      "options": [
        "Bảng xếp hạng công khai và thông báo lịch bảo trì máy chủ của nhà phát hành",
        "Tên nhân vật hiển thị công khai và danh sách điều khoản sử dụng của trò chơi",
        "Thông tin trạng thái trò chơi bị che giấu như vị trí đối thủ sau bức tường, bài trên tay đối thủ và vùng bản đồ chưa khám phá",
        "Tốc độ đường truyền mạng trung bình và cấu hình phần cứng tối thiểu để cài đặt trò chơi"
      ],
      "answer": 2,
      "explanation": "Mục 1.2.3 chỉ rõ tính bí mật trong game không chỉ bảo vệ mật khẩu, thanh toán, tin nhắn riêng mà còn bảo vệ thông tin trạng thái trò chơi bị che giấu (vị trí đối thủ sau tường, bài trên tay đối thủ, vùng bản đồ chưa khám phá).",
      "term": "Tính bí mật (Confidentiality)"
    },
    {
      "id": "c1-72",
      "chapter": 1,
      "section": "1.2.4 Khái niệm gian lận trong game trực tuyến",
      "difficulty": "van-dung",
      "question": "Theo ba điểm quan trọng được rút ra từ định nghĩa gian lận của Jeff Yan và Brian Randell (2005) tại mục 1.2.4, nhận định nào sau đây là chính xác?",
      "options": [
        "Chỉ nhà phát triển viết ra mã nguồn mới có quyền xác định hành vi nào là gian lận, còn nhà vận hành không có thẩm quyền này",
        "Một hành vi chỉ được coi là gian lận khi nó gây thiệt hại trực tiếp cho một người chơi khác, không tính việc trục lợi phần thưởng từ hệ thống",
        "Gian lận phải được đo bằng mức độ phức tạp của công cụ kỹ thuật sử dụng thay vì căn cứ vào luật chơi",
        "Nhà vận hành có quyền xác định đâu là gian lận thông qua điều khoản sử dụng, và gian lận có thể nhắm đến người chơi khác hoặc nhắm đến chính hệ thống"
      ],
      "answer": 3,
      "explanation": "Mục 1.2.4 rút ra 3 điểm: (1) gian lận đo bằng luật chơi, không bằng kỹ thuật; (2) nhà vận hành (không nhất thiết là nhà phát triển) có quyền xác định đâu là gian lận; (3) gian lận có thể nhắm đến người chơi khác hoặc nhắm đến hệ thống.",
      "term": "Định nghĩa gian lận (Yan & Randell)"
    },
    {
      "id": "c1-73",
      "chapter": 1,
      "section": "1.2.5 Sự khác biệt giữa an toàn game và bảo mật CNTT truyền thống",
      "difficulty": "co-ban",
      "question": "Theo giải thích tại mục 1.2.5, nguồn gốc và tính chất của mô hình ba trụ cột 'Bảo mật - An toàn - Công bằng' được dùng trong giáo trình là gì?",
      "options": [
        "Là khung phân tích tổng hợp từ cách tiếp cận của Steven B. Davis và lập luận của Yan và Randell, không phải một tiêu chuẩn quốc tế được chuẩn hóa",
        "Là bộ tiêu chuẩn kỹ thuật bắt buộc do Tổ chức Tiêu chuẩn hóa Quốc tế (ISO) ban hành riêng cho ngành công nghiệp game",
        "Là khung phân loại mối đe dọa mạng được trích nguyên văn từ tiêu chuẩn NIST FIPS 199",
        "Là quy định pháp lý thống nhất áp dụng cho mọi nhà phát hành game tại Liên minh châu Âu và Hoa Kỳ"
      ],
      "answer": 0,
      "explanation": "Mục 1.2.5 lưu ý rõ ba trụ cột là khung phân tích dùng trong giáo trình, tổng hợp từ cách tiếp cận của Davis về an ninh, an toàn trẻ em, gian lận và từ lập luận của Yan và Randell về tính công bằng; không phải một tiêu chuẩn quốc tế được chuẩn hóa.",
      "term": "Khung ba trụ cột an toàn game"
    },
    {
      "id": "c1-74",
      "chapter": 1,
      "section": "1.2.5 Sự khác biệt giữa an toàn game và bảo mật CNTT truyền thống",
      "difficulty": "van-dung",
      "question": "Theo bảng so sánh tại mục 1.2.5, sự khác biệt về 'Thiết bị đầu cuối' và 'Yêu cầu hiệu năng' giữa bảo mật CNTT nội bộ doanh nghiệp và an toàn game là gì?",
      "options": [
        "Thiết bị đầu cuối trong game do nhà phát hành quản lý tập trung và có thể chấp nhận vài giây trễ để kiểm tra an ninh",
        "Thiết bị đầu cuối trong game do người chơi kiểm soát hoàn toàn nhưng vẫn phải xử lý một phần trạng thái bí mật theo thời gian thực với độ trễ tính bằng mili giây",
        "Hệ thống CNTT doanh nghiệp yêu cầu độ trễ tính bằng mili giây còn trò chơi trực tuyến không nhạy cảm với độ trễ kiểm tra an ninh",
        "Cả hai môi trường đều coi thiết bị đầu cuối là vùng tin cậy tuyệt đối và không cần lưu trữ bất kỳ trạng thái nào ở phía client"
      ],
      "answer": 1,
      "explanation": "Bảng mục 1.2.5 chỉ ra: trong an toàn game, thiết bị đầu cuối hoàn toàn do người chơi kiểm soát (vùng không tin cậy) nhưng vẫn phải giữ và xử lý một phần trạng thái 'bí mật' theo thời gian thực; yêu cầu hiệu năng tính bằng mili giây và kiểm tra an ninh không được làm giảm trải nghiệm.",
      "term": "Đặc thù hiệu năng và thiết bị đầu cuối"
    },
    {
      "id": "c1-75",
      "chapter": 1,
      "section": "1.3.1 Bảo mật (Security)",
      "difficulty": "co-ban",
      "question": "Theo mục 1.3.1a và 1.3.1b, hoạt động nào sau đây thuộc phạm vi tiêu biểu của trụ cột Bảo mật (Security) và cần lưu ý điều gì về thuật ngữ tiếng Việt?",
      "options": [
        "Lọc ngôn từ độc hại trong kênh chat; trong tiếng Việt 'security' chỉ dùng để chỉ bảo vệ trẻ em trên mạng",
        "Xử phạt hành vi cày thuê xếp hạng; trong tiếng Việt 'security' và 'fairness' thường bị dịch trùng nhau",
        "Chống chiếm đoạt tài khoản, chống DDoS, chống dịch ngược mã nguồn và bảo vệ dữ liệu; trong tiếng Việt cả 'security' và 'safety' đều thường được dịch là 'an toàn' nên cần chú ý ngữ cảnh",
        "Thiết lập chế độ kiểm soát của phụ huynh; trong tiếng Việt 'security' luôn đồng nghĩa với 'safety' trong mọi ngữ cảnh"
      ],
      "answer": 2,
      "explanation": "Mục 1.3.1a liệt kê bốn hoạt động tiêu biểu của Bảo mật (chống hack tài khoản, chống DDoS, chống dịch ngược/sửa đổi ứng dụng, bảo vệ dữ liệu), và mục 1.3.1b lưu ý trong tiếng Việt cả security và safety đều hay dịch là 'an toàn' nên cần phân biệt theo ngữ cảnh.",
      "term": "Bảo mật (Security)"
    },
    {
      "id": "c1-76",
      "chapter": 1,
      "section": "1.3.2 An toàn (Safety)",
      "difficulty": "van-dung",
      "question": "Trong trụ cột An toàn (Safety) tại mục 1.3.2, điểm đặc trưng giúp nhận diện hành vi bắt nạt trực tuyến (cyberbullying) so với phát ngôn độc hại đơn lẻ là gì, và các biện pháp ứng phó thường mang tính chất nào?",
      "options": [
        "Chỉ xảy ra thông qua việc phát tán mã độc đánh cắp mật khẩu; ứng phó hoàn toàn bằng tường lửa mạng",
        "Chỉ diễn ra bằng cách cố tình thua trận để hạ điểm đồng đội; ứng phó bằng thuật toán chống aimbot",
        "Là việc mạo danh quản trị viên để lừa đảo vật phẩm ảo; ứng phó duy nhất bằng mã hóa cơ sở dữ liệu",
        "Là các hành vi cô lập, lan truyền thông tin sai lệch, chế giễu công khai một người chơi một cách lặp đi lặp lại; ứng phó bằng kết hợp kỹ thuật và quản lý như lọc ngôn từ, báo cáo, kiểm duyệt và chế tài"
      ],
      "answer": 3,
      "explanation": "Mục 1.3.2 định nghĩa bắt nạt trực tuyến (cyberbullying) là hành vi cô lập, lan truyền thông tin sai lệch, chế giễu công khai một người chơi một cách lặp đi lặp lại; các biện pháp thuộc trụ cột An toàn thường kết hợp kỹ thuật và quản lý.",
      "term": "Bắt nạt trực tuyến (Cyberbullying)"
    },
    {
      "id": "c1-77",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "tinh-huong",
      "question": "Một người chơi cờ vua trực tuyến đăng nhập đúng tài khoản của mình và lén chạy phần mềm máy tính bên ngoài để gợi ý nước đi tối ưu mà không xâm nhập hay sửa dữ liệu máy chủ. Theo mục 1.3.3a, tình huống này chứng minh điều gì?",
      "options": [
        "Bốn thuộc tính an ninh truyền thống (bí mật, toàn vẹn, sẵn sàng, xác thực) đều còn nguyên vẹn nhưng trận đấu vẫn không công bằng, nên cần bổ sung tính công bằng",
        "Hành vi này vi phạm trực tiếp tính sẵn sàng và tính bí mật của máy chủ cờ vua trực tuyến",
        "Vì không vi phạm thuộc tính nào trong bộ ba CIA nên đây không được coi là hành vi gian lận trong game",
        "Chỉ cần tăng cường mã hóa đường truyền giữa client và máy chủ là có thể loại bỏ hoàn toàn dạng gian lận này"
      ],
      "answer": 0,
      "explanation": "Mục 1.3.3a dùng đúng ví dụ người chơi cờ vua trực tuyến chạy chương trình gợi ý nước đi để chứng minh: không có dữ liệu nào bị lộ, bị sửa, máy chủ vẫn hoạt động, tài khoản đúng chủ, nhưng trận đấu vẫn không công bằng, từ đó cho thấy CIA và xác thực là chưa đủ.",
      "term": "Tính công bằng (Fairness)"
    },
    {
      "id": "c1-78",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "co-ban",
      "question": "Theo mô tả kỹ thuật tại mục 1.3.3b, phần mềm gian lận Aimbot hoạt động dựa trên cơ chế cơ bản nào?",
      "options": [
        "Gửi hàng loạt gói tin giả mạo làm nghẽn băng thông của đối thủ để họ không thể di chuyển",
        "Đọc dữ liệu tọa độ thực tế của nhân vật đối thủ trong bộ nhớ rồi giả lập thao tác chuột để tự động căn chỉnh tâm ngắm vào mục tiêu",
        "Sửa đổi cơ sở dữ liệu trung tâm của nhà phát hành để tăng sát thương vũ khí lên mức tối đa",
        "Can thiệp vào hệ thống ghép trận để luôn xếp người chơi đấu với những tài khoản mới tạo"
      ],
      "answer": 1,
      "explanation": "Mục 1.3.3b nêu rõ Aimbot tự động căn chỉnh tâm ngắm vào mục tiêu thông qua việc đọc dữ liệu tọa độ thực tế của nhân vật đối thủ trong bộ nhớ, rồi giả lập thao tác chuột.",
      "term": "Aimbot"
    },
    {
      "id": "c1-79",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "van-dung",
      "question": "Theo mục 1.3.3c, hoạt động tự động hóa hành vi (Bot / Botting) và cày vàng thuê (gold farming) tác động tiêu cực đến nền kinh tế trong game theo cơ chế nào?",
      "options": [
        "Làm giảm tổng lượng tiền ảo lưu hành khiến người chơi mới không thể mua được trang bị cơ bản",
        "Chỉ làm ảnh hưởng đến bảng xếp hạng kỹ năng PvP mà không tác động đến giá trị vật phẩm trên thị trường",
        "Bơm lượng lớn tiền ảo và vật phẩm vào thị trường trong thời gian ngắn mà không tốn công sức tương ứng, gây lạm phát và làm mất giá tài sản của người chơi chân chính",
        "Tự động xóa dữ liệu giao dịch cũ trong cơ sở dữ liệu khiến nhà phát hành không thể đối soát doanh thu"
      ],
      "answer": 2,
      "explanation": "Mục 1.3.3c phân tích bot hoạt động 24/7 bơm một lượng lớn tiền ảo, vật phẩm vào thị trường trong thời gian ngắn mà không tốn công sức tương ứng, dẫn đến lạm phát, khiến tiền tích lũy của người chơi chân chính mất giá và vật phẩm khó kiếm trở nên rẻ mạt.",
      "term": "Cày vàng thuê (Gold Farming)"
    },
    {
      "id": "c1-80",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "co-ban",
      "question": "Theo mục 1.3.3e, hành vi cày thuê tài khoản (Boosting) được định nghĩa như thế nào và gây ảnh hưởng trực tiếp đến hệ thống nào của trò chơi?",
      "options": [
        "Là việc người chơi giỏi tạo tài khoản mới để đấu với người mới; ảnh hưởng trực tiếp đến hệ thống thanh toán",
        "Là việc dùng phần mềm tăng tốc độ di chuyển nhân vật; ảnh hưởng trực tiếp đến hệ thống chống DDoS",
        "Là việc khai thác lỗi đi xuyên tường để né sát thương; ảnh hưởng trực tiếp đến quy trình kết xuất đồ họa",
        "Là việc chủ tài khoản giao tài khoản cho người có kỹ năng cao hơn (thường trả phí) để nâng xếp hạng; làm hỏng hệ thống ghép đội (matchmaking)"
      ],
      "answer": 3,
      "explanation": "Mục 1.3.3e định nghĩa Boosting là việc chủ tài khoản giao tài khoản cho người chơi kỹ năng cao hơn để nâng xếp hạng, phá hỏng thuật toán xếp cặp (matchmaking) dựa trên kỹ năng vì xếp hạng không còn phản ánh trình độ thật.",
      "term": "Cày thuê tài khoản (Boosting)"
    },
    {
      "id": "c1-81",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "van-dung",
      "question": "Theo phân loại gian lận của Yan và Randell (2005) tại mục 1.3.3f, xét theo chiều 'chủ thể gian lận', những nhóm đối tượng nào có thể thực hiện gian lận và thuật ngữ 'insecure by design' dùng để chỉ điều gì?",
      "options": [
        "Chủ thể gồm một người chơi đơn lẻ, nhiều người chơi thông đồng, người nội bộ nhà vận hành, hoặc người chơi thông đồng với nội bộ; 'insecure by design' chỉ các hệ thống có gian lận bắt nguồn từ thiết kế không an toàn ngay từ đầu",
        "Chủ thể chỉ bao gồm tin tặc bên ngoài không chơi game; 'insecure by design' chỉ lỗi phát sinh do đường truyền mạng của người dùng",
        "Chủ thể chỉ gồm các nhóm lập trình viên bán phần mềm cheat thương mại; 'insecure by design' chỉ việc thiếu mã hóa mật khẩu",
        "Chủ thể chỉ gồm người chơi đơn lẻ dùng phần mềm bên thứ ba; 'insecure by design' chỉ việc trò chơi không có chế độ kiểm soát của phụ huynh"
      ],
      "answer": 0,
      "explanation": "Mục 1.3.3f nêu rõ theo chiều chủ thể, gian lận có thể do một người chơi đơn lẻ, nhiều người chơi thông đồng, người trong nội bộ nhà vận hành, hoặc người chơi thông đồng với nội bộ; một phần không nhỏ gian lận là hệ quả của thiết kế không an toàn ngay từ đầu (insecure by design).",
      "term": "Không an toàn do thiết kế (Insecure by Design)"
    },
    {
      "id": "c1-82",
      "chapter": 1,
      "section": "1.3.3 Công bằng (Fairness)",
      "difficulty": "tinh-huong",
      "question": "Một tựa game bắn súng cạnh tranh không kiểm soát tốt nạn gian lận, khiến các quy tắc không còn được thực thi nhất quán. Theo mục 1.3.3g, 'vòng xoáy tiêu cực' nào sẽ diễn ra trong cộng đồng trò chơi?",
      "options": [
        "Người chơi gian lận tự động rời bỏ trước vì không còn đối thủ xứng tầm, giúp cộng đồng dần cân bằng trở lại",
        "Người chơi trung thực rời đi làm tỷ lệ kẻ gian lận trong cộng đồng còn lại tăng cao hơn, khiến trải nghiệm càng tệ và càng nhiều người rời đi",
        "Doanh thu từ vật phẩm trang trí tăng đột biến vì người chơi trung thực mua thêm trang bị để chống lại kẻ gian lận",
        "Hạ tầng máy chủ nhẹ tải hơn nên trải nghiệm của số người chơi còn lại được cải thiện rõ rệt"
      ],
      "answer": 1,
      "explanation": "Mục 1.3.3g mô tả vòng xoáy tiêu cực khi công bằng bị suy giảm: người chơi trung thực rời đi -> tỷ lệ kẻ gian lận trong cộng đồng còn lại càng cao -> trải nghiệm càng tệ -> càng nhiều người rời đi, gây thiệt hại trực tiếp đến doanh thu và uy tín.",
      "term": "Vòng xoáy tiêu cực do mất công bằng"
    },
    {
      "id": "c1-83",
      "chapter": 1,
      "section": "1.4.1 Người chơi",
      "difficulty": "co-ban",
      "question": "Theo mục 1.4.1, ngoài vai trò người tiêu dùng cuối cùng và nguồn doanh thu, người chơi đóng vai trò gì đối với hệ sinh thái game, và vì sao tài sản ảo trong tài khoản game hấp dẫn tội phạm mạng?",
      "options": [
        "Đóng vai trò kiểm thử viên miễn phí cho mã nguồn; tài sản ảo hấp dẫn vì luôn được bảo hiểm bởi ngân hàng",
        "Đóng vai trò quản trị viên phân tán của máy chủ; tài sản ảo hấp dẫn vì không cần internet để giao dịch",
        "Duy trì tính 'thanh khoản' của hệ sinh thái (người mua, người bán, đối thủ, đồng đội); tài sản ảo hấp dẫn vì có thể quy đổi ra tiền và khó truy vết hơn tiền trong ngân hàng",
        "Đóng vai trò thiết kế cốt truyện chính; tài sản ảo hấp dẫn vì mọi giao dịch đều được nhà phát hành ẩn danh hoàn toàn"
      ],
      "answer": 2,
      "explanation": "Mục 1.4.1 nhấn mạnh người chơi duy trì tính 'thanh khoản' của hệ sinh thái (người mua, người bán, đối thủ, đồng đội) và là nguồn doanh thu; tài khoản game bị đánh cắp hấp dẫn tội phạm vì tài sản ảo có thể quy đổi ra tiền và khó truy vết hơn tiền trong ngân hàng.",
      "term": "Vai trò người chơi trong hệ sinh thái"
    },
    {
      "id": "c1-84",
      "chapter": 1,
      "section": "1.4.1 Người chơi",
      "difficulty": "tinh-huong",
      "question": "Một đối tượng nhắn tin trong game mạo danh quản trị viên, đe dọa sẽ khóa vĩnh viễn tài khoản nếu người chơi không gửi ngay mật khẩu và chuyển tạm vật phẩm hiếm để 'kiểm tra lỗi'. Theo mục 1.4.1, tình huống này thuộc nhóm rủi ro nào đối với người chơi?",
      "options": [
        "Rò rỉ dữ liệu cá nhân (Personal Data Breach) do lỗi hạ tầng máy chủ",
        "Xâm hại hành vi và quấy rối lối chơi (Griefing)",
        "Khai thác lỗi logic trò chơi (Game Exploit)",
        "Tấn công phi kỹ thuật và lừa đảo trực tuyến (Scams & Social Engineering)"
      ],
      "answer": 3,
      "explanation": "Mục 1.4.1 mô tả Tấn công phi kỹ thuật và lừa đảo trực tuyến (Scams & Social Engineering) không khai thác mã nguồn mà đánh vào yếu tố con người: mạo danh quản trị viên hoặc thao túng tâm lý (hứa tặng quà, dọa khóa tài khoản) để chiếm đoạt thông tin xác thực hoặc tài sản ảo.",
      "term": "Tấn công phi kỹ thuật (Social Engineering)"
    },
    {
      "id": "c1-85",
      "chapter": 1,
      "section": "1.4.2 Tài khoản",
      "difficulty": "co-ban",
      "question": "Theo phân loại các mối đe dọa tự động của OWASP (OWASP Automated Threats) được trích dẫn tại mục 1.4.2b, hai mã OAT-008 và OAT-007 lần lượt tương ứng với kỹ thuật tấn công tài khoản nào?",
      "options": [
        "OAT-008 là nhồi thông tin xác thực (Credential Stuffing); OAT-007 là tấn công dò tìm thông tin xác thực bằng đoán (Credential Cracking / Brute Force)",
        "OAT-008 là tấn công giả mạo (Phishing); OAT-007 là chiếm đoạt phiên làm việc (Session Hijacking)",
        "OAT-008 là tấn công từ chối dịch vụ (DDoS); OAT-007 là nhân bản vật phẩm (Duping)",
        "OAT-008 là dò mật khẩu bằng từ điển (Credential Cracking); OAT-007 là nhồi thông tin xác thực đã lộ (Credential Stuffing)"
      ],
      "answer": 0,
      "explanation": "Mục 1.4.2b nêu rõ dự án OWASP Automated Threats xếp nhồi thông tin xác thực (Credential Stuffing) là OAT-008 và tấn công dò tìm thông tin xác thực bằng đoán (Credential Cracking, gồm Brute Force và từ điển) là OAT-007.",
      "term": "OWASP OAT-007 và OAT-008"
    },
    {
      "id": "c1-86",
      "chapter": 1,
      "section": "1.4.2 Tài khoản",
      "difficulty": "tinh-huong",
      "question": "Một người chơi đặt mật khẩu game rất mạnh nhưng lại để lộ quyền truy cập vào địa chỉ email đã liên kết với tài khoản game đó. Theo mục 1.4.2a, rủi ro nghiêm trọng nhất xảy ra trong tình huống này là gì?",
      "options": [
        "Kẻ tấn công chỉ có thể đọc được thông báo khuyến mãi chứ không thể tác động vào tài khoản game",
        "Kẻ tấn công có thể dùng chức năng 'quên mật khẩu' qua email để đặt lại mật khẩu và chiếm quyền kiểm soát tài khoản game",
        "Hệ thống game sẽ tự động xóa toàn bộ lịch sử giao dịch và kho vật phẩm của người chơi",
        "Địa chỉ IP của người chơi lập tức bị công khai cho mọi người chơi khác trong máy chủ"
      ],
      "answer": 1,
      "explanation": "Mục 1.4.2a chỉ rõ địa chỉ email liên kết phục vụ khởi tạo, khôi phục thông tin xác thực và gửi thông báo an ninh; chiếm được email thường đồng nghĩa với chiếm được tài khoản game vì kẻ gian có thể dùng chức năng 'quên mật khẩu'.",
      "term": "Địa chỉ email liên kết tài khoản"
    },
    {
      "id": "c1-87",
      "chapter": 1,
      "section": "1.4.3 Dữ liệu người chơi",
      "difficulty": "van-dung",
      "question": "Theo mục 1.4.3b và khối Lưu ý đi kèm, nhà phát hành khai thác dữ liệu hoạt động để quản trị tỷ lệ rời bỏ (churn) như thế nào và cần tuân thủ nguyên tắc bảo vệ dữ liệu nào?",
      "options": [
        "Thu thập toàn bộ dữ liệu cá nhân trên thiết bị người chơi càng nhiều càng tốt mà không cần thông báo để tăng độ chính xác mô hình",
        "Chỉ phân tích nhật ký thanh toán của người chơi trả phí cao nhất và chia sẻ công khai dữ liệu này với bên thứ ba",
        "Dùng mô hình học máy trên dữ liệu hoạt động để nhận diện sớm dấu hiệu giảm tương tác nhằm giữ chân người dùng; chỉ thu thập dữ liệu cần thiết, có sự đồng ý và đặc biệt thận trọng với dữ liệu trẻ em",
        "Khóa tạm thời những tài khoản có dấu hiệu giảm tương tác để buộc người chơi liên hệ bộ phận hỗ trợ"
      ],
      "answer": 2,
      "explanation": "Mục 1.4.3b nêu doanh nghiệp dùng mô hình học máy trên dữ liệu hoạt động để nhận diện sớm dấu hiệu giảm tương tác (dự báo churn); đồng thời Lưu ý yêu cầu chỉ thu thập dữ liệu cần thiết, có sự đồng ý của chủ thể dữ liệu và đặc biệt thận trọng với dữ liệu trẻ em.",
      "term": "Quản trị tỷ lệ rời bỏ (Churn) và bảo vệ dữ liệu"
    },
    {
      "id": "c1-88",
      "chapter": 1,
      "section": "1.4.4 Hệ thống game",
      "difficulty": "van-dung",
      "question": "Theo mục 1.4.4 và 1.4.4b, vì sao hệ thống game trực tuyến cần cơ chế phòng thủ theo chiều sâu (defense in depth), và kỹ thuật 'can thiệp luồng dữ liệu mạng' gây hại bằng những cách nào?",
      "options": [
        "Vì hệ thống game chỉ có duy nhất một máy chủ vật lý; can thiệp mạng chỉ có thể làm chậm tốc độ tải hình ảnh",
        "Vì phòng thủ theo chiều sâu giúp thay thế hoàn toàn nhu cầu mã hóa; can thiệp mạng chỉ xảy ra trên kiến trúc P2P",
        "Vì trò chơi chỉ cần bảo vệ cổng thanh toán; can thiệp mạng chủ yếu dùng để thay đổi giao diện người dùng",
        "Vì hạ tầng game là mạng lưới phân tán nhiều tầng cần bảo vệ tại từng mắt xích; can thiệp luồng dữ liệu gồm nghe lén gói tin để lấy thông tin xác thực/trạng thái game và chỉnh sửa, phát lại (replay) gói tin để làm sai lệch kết quả xử lý logic"
      ],
      "answer": 3,
      "explanation": "Mục 1.4.4 nêu hệ thống game là mạng lưới phân tán phức tạp nên đòi hỏi phòng thủ theo chiều sâu tại từng mắt xích kiến trúc; mục 1.4.4b mô tả can thiệp luồng dữ liệu mạng gồm nghe lén gói tin và chỉnh sửa, phát lại (replay) gói tin để làm sai lệch logic.",
      "term": "Phòng thủ theo chiều sâu và Replay gói tin"
    },
    {
      "id": "c1-89",
      "chapter": 1,
      "section": "1.4.5 Tài sản số",
      "difficulty": "co-ban",
      "question": "Theo phân loại các nhóm tài sản số tại mục 1.4.5a, điểm khác biệt cơ bản giữa vật phẩm chức năng và vật phẩm trang trí (cosmetic, skin) là gì?",
      "options": [
        "Vật phẩm chức năng mang lại lợi thế trong trò chơi tùy độ hiếm, còn vật phẩm trang trí chỉ thay đổi ngoại hình mà không thay đổi thông số sức mạnh nhưng vẫn có thể có giá giao dịch rất cao",
        "Vật phẩm chức năng không bao giờ có giá trị kinh tế quy đổi, còn vật phẩm trang trí luôn có tỷ giá cố định với tiền thật",
        "Vật phẩm chức năng chỉ tồn tại trên công nghệ chuỗi khối (NFT), còn vật phẩm trang trí chỉ lưu cục bộ trên máy người chơi",
        "Vật phẩm trang trí làm tăng trực tiếp chỉ số chiến đấu của nhân vật để thể hiện vị thế xã hội trong các trận PvP"
      ],
      "answer": 0,
      "explanation": "Mục 1.4.5a phân biệt vật phẩm chức năng (vũ khí, giáp trụ, nguyên liệu có giá trị theo độ hiếm và mức lợi thế mang lại) với vật phẩm trang trí (cosmetic, skin chỉ thay đổi ngoại hình, không đổi thông số sức mạnh nhưng skin hiếm vẫn có giá giao dịch rất cao).",
      "term": "Vật phẩm chức năng và vật phẩm trang trí"
    },
    {
      "id": "c1-90",
      "chapter": 1,
      "section": "1.4.5 Tài sản số",
      "difficulty": "tinh-huong",
      "question": "Trong Entropia Universe, khu nghỉ dưỡng không gian 'Club Neverdie' được mua năm 2005 với giá 100.000 USD rồi bán lại năm 2010 với tổng giá trị khoảng 635.000 USD, còn trạm 'Crystal Palace' được mua với giá tương đương 330.000 USD. Theo mục 1.4.5b, tình huống thực tế này khẳng định điều gì?",
      "options": [
        "Tài sản ảo chỉ có giá trị tinh thần tạm thời và ít khi là mục tiêu của các cuộc tấn công có tổ chức",
        "Tài sản số có giá trị kinh tế thực tế rất lớn nên thiết lập giải pháp bảo mật toàn diện cho tài sản số là yêu cầu ưu tiên đối với kỹ sư an toàn hệ thống game",
        "Các trò chơi có nền kinh tế gắn với tiền thật tự động miễn nhiễm với lỗi nhân bản vật phẩm và RMT trái phép",
        "Nhà phát hành nên chuyển toàn bộ vật phẩm trong game sang dạng trang trí để loại bỏ hoàn toàn thị trường giao dịch"
      ],
      "answer": 1,
      "explanation": "Tình huống Entropia Universe ở cuối mục 1.4.5b minh họa quy mô giá trị kinh tế thực tế khổng lồ của tài sản ảo, khẳng định việc thiết lập giải pháp bảo mật toàn diện cho tài sản số là yêu cầu ưu tiên đối với các kỹ sư an toàn hệ thống trò chơi.",
      "term": "Giá trị kinh tế của tài sản số"
    },
    {
      "id": "c1-91",
      "chapter": 1,
      "section": "1.5.1 Nhóm nguy cơ kỹ thuật",
      "difficulty": "co-ban",
      "question": "Theo mục 1.5.1b, việc giao quyền xử lý các logic quan trọng như tính toán va chạm, tầm nhìn, tọa độ, sát thương hoặc kết quả rơi đồ cho ứng dụng phía người dùng (client) tương ứng với dạng gian lận nào trong phân loại của Yan và Randell?",
      "options": [
        "Khai thác sự tin tưởng đặt sai chỗ (dạng A)",
        "Khai thác lỗ hổng thông đồng giữa nhiều người chơi",
        "Lạm dụng cơ chế hoàn tiền từ cổng thanh toán",
        "Tấn công từ chối dịch vụ phân tán vào hạ tầng mạng"
      ],
      "answer": 0,
      "explanation": "Mục 1.5.1b nêu rõ thiết kế sai lầm khi giao quyền xử lý logic quan trọng cho client tạo điều kiện sửa mã nhị phân hoặc bộ nhớ, và đây chính là dạng 'khai thác sự tin tưởng đặt sai chỗ' (dạng A) trong phân loại của Yan và Randell.",
      "term": "Khai thác sự tin tưởng đặt sai chỗ"
    },
    {
      "id": "c1-92",
      "chapter": 1,
      "section": "1.5.1 Nhóm nguy cơ kỹ thuật",
      "difficulty": "co-ban",
      "question": "Theo mục 1.5.1c, đặc điểm nào sau đây thuộc nhóm lỗ hổng xác thực và an toàn đường truyền trong hệ thống game?",
      "options": [
        "Máy chủ không khóa giao dịch khi xử lý hai yêu cầu chuyển vật phẩm đồng thời",
        "Lưu trữ hoặc truyền thông tin xác thực dạng văn bản rõ, thiếu yếu tố xác thực thứ hai, hoặc dùng mã phiên dễ đoán và không hết hạn",
        "Người chơi sử dụng phần mềm đọc bộ nhớ RAM để tự động ngắm bắn mục tiêu",
        "Nhà phát hành không công bố tỷ lệ rơi vật phẩm của hộp quà ngẫu nhiên"
      ],
      "answer": 1,
      "explanation": "Mục 1.5.1c xác định lỗ hổng xác thực yếu, tĩnh gồm: lưu trữ hoặc truyền thông tin xác thực ở dạng văn bản rõ (dễ bị nghe lén), chỉ dùng mật khẩu không có yếu tố thứ hai, và mã phiên dễ đoán, không hết hạn.",
      "term": "Lỗ hổng xác thực và đường truyền"
    },
    {
      "id": "c1-93",
      "chapter": 1,
      "section": "1.5.2 Nhóm nguy cơ từ hành vi người dùng",
      "difficulty": "van-dung",
      "question": "Theo phân tích tại mục 1.5.2 về tác động dây chuyền giữa các nhóm nguy cơ, việc hệ thống bot khai thác tài nguyên quy mô công nghiệp (nhóm nguy cơ hành vi người dùng) dẫn trực tiếp tới hệ lụy nào cho nền kinh tế và tài chính trò chơi?",
      "options": [
        "Làm lộ địa chỉ email của người chơi thông qua giao diện lập trình ứng dụng API",
        "Buộc nhà phát hành phải ngừng hỗ trợ các phương thức thanh toán qua thẻ ngân hàng",
        "Bơm lượng lớn tài nguyên vào thị trường nội bộ gây lạm phát, làm mất giá trị đầu tư của người chơi và thúc đẩy thị trường giao dịch ngầm",
        "Gây tràn bộ đệm trên máy chủ và cho phép tài khoản thường gọi lệnh quản trị của GM"
      ],
      "answer": 2,
      "explanation": "Mục 1.5.2 chỉ ra rằng bot hoạt động không nghỉ để thu gom tài nguyên rồi đẩy lượng lớn vào thị trường nội bộ, gây lạm phát, làm mất giá trị thời gian đầu tư của cộng đồng và dẫn tới thị trường ngầm (nguy cơ tài chính).",
      "term": "Tự động hóa hành vi (Botting)"
    },
    {
      "id": "c1-94",
      "chapter": 1,
      "section": "1.5.2 Nhóm nguy cơ từ hành vi người dùng",
      "difficulty": "co-ban",
      "question": "Trong mục 1.5.2c về lệch chuẩn hành vi và phá hoại trận đấu, hành vi người chơi cố tình để đối thủ hạ gục liên tục nhằm gây thất bại cho đồng đội được gọi là gì?",
      "options": [
        "Treo máy (AFK)",
        "Stream sniping",
        "Smurfing",
        "Feeding"
      ],
      "answer": 3,
      "explanation": "Mục 1.5.2c định nghĩa phá hoại trận đấu gồm các hành vi như cố tình để bị hạ gục liên tục ('feeding'), treo máy (AFK) và cản trở tiến trình chơi, làm tăng tỷ lệ rời bỏ của người dùng chân chính.",
      "term": "Feeding"
    },
    {
      "id": "c1-95",
      "chapter": 1,
      "section": "1.5.3 Nhóm nguy cơ tài chính và kinh doanh",
      "difficulty": "van-dung",
      "question": "Theo mục 1.5.3a và 1.5.3c (gắn với cảnh báo năm 2007 của Symantec về Second Life và World of Warcraft), đặc tính nào khiến trò chơi trực tuyến trở thành kênh hấp dẫn cho hoạt động 'rửa' thẻ đánh cắp và rửa tiền?",
      "options": [
        "Tiền ảo và tài sản ảo có thể dễ dàng chuyển nhượng giữa các tài khoản hoặc bán lại, giúp chuyển giá trị và che giấu nguồn gốc tiền bất hợp pháp",
        "Mọi giao dịch nạp tiền trong game đều được miễn hoàn toàn phí xử lý tranh chấp từ ngân hàng",
        "Hệ thống game không bao giờ lưu trữ nhật ký giao dịch hay lịch sử đăng nhập của người dùng",
        "Tài sản trong game luôn được cơ quan quản lý tài chính quốc gia bảo chứng tỷ giá quy đổi cố định"
      ],
      "answer": 0,
      "explanation": "Mục 1.5.3a nêu game là kênh 'rửa' thẻ đánh cắp hấp dẫn vì tài sản ảo dễ chuyển nhượng và bán lại; mục 1.5.3c dẫn cảnh báo năm 2007 của Symantec rằng tiền ảo và vật phẩm có thể dùng để chuyển giá trị và che giấu nguồn gốc tiền bất hợp pháp.",
      "term": "Rửa tiền qua tài sản ảo"
    },
    {
      "id": "c1-96",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Theo mục 1.5.4a, Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 của Việt Nam bắt đầu có hiệu lực từ ngày nào và Điều 7 của Luật quy định nghiêm cấm hành vi nào?",
      "options": [
        "Có hiệu lực từ ngày 25/12/2024; cấm mọi hình thức lưu trữ dữ liệu người chơi trên máy chủ đặt tại nước ngoài",
        "Có hiệu lực từ ngày 01/01/2026; cấm mua, bán dữ liệu cá nhân, trừ trường hợp luật có quy định khác",
        "Có hiệu lực từ ngày 26/06/2025; cấm doanh nghiệp game thu thập số điện thoại của người chơi trên 18 tuổi",
        "Có hiệu lực từ ngày 01/07/2025; cấm triển khai phần mềm chống gian lận hoạt động trên thiết bị người dùng"
      ],
      "answer": 1,
      "explanation": "Mục 1.5.4a nêu Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 được Quốc hội thông qua ngày 26/6/2025, có hiệu lực từ ngày 01/01/2026 (cùng Nghị định 356/2025/NĐ-CP thay thế Nghị định 13/2023/NĐ-CP); Điều 7 cấm mua, bán dữ liệu cá nhân, trừ trường hợp luật có quy định khác.",
      "term": "Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15"
    },
    {
      "id": "c1-97",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "co-ban",
      "question": "Theo mục 1.5.4b, ba hình thức xâm phạm quyền sở hữu trí tuệ điển hình đối với nhà phát hành trò chơi bao gồm những hành vi nào?",
      "options": [
        "Tấn công DDoS, nhồi thông tin xác thực và chiếm đoạt mã phiên",
        "Sử dụng aimbot, vận hành bot cày vàng và thông đồng xếp hạng",
        "Vận hành máy chủ lậu (private server), sao chép thiết kế (sản phẩm 'nhái') và sao chép lậu/bẻ khóa (piracy)",
        "Lạm dụng hoàn tiền, rửa thẻ đánh cắp và gian lận biên nhận thanh toán"
      ],
      "answer": 2,
      "explanation": "Mục 1.5.4b liệt kê ba nhóm hành vi xâm phạm quyền sở hữu trí tuệ: vận hành máy chủ lậu (private server), sao chép thiết kế (sản phẩm 'nhái' dùng trái phép đồ họa, âm thanh, thương hiệu) và sao chép lậu (piracy).",
      "term": "Xâm phạm quyền sở hữu trí tuệ"
    },
    {
      "id": "c1-98",
      "chapter": 1,
      "section": "1.5.4 Nhóm nguy cơ pháp lý và tuân thủ",
      "difficulty": "tinh-huong",
      "question": "Một doanh nghiệp Việt Nam xây dựng hệ thống kỹ thuật xin cấp Giấy phép cung cấp trò chơi điện tử trên mạng G1 theo Nghị định 147/2024/NĐ-CP. Bên cạnh cơ chế giới hạn thời gian chơi đối với người dưới 18 tuổi, theo mục 1.5.4c doanh nghiệp còn phải triển khai yêu cầu kỹ thuật bắt buộc nào đối với tài khoản người chơi?",
      "options": [
        "Bắt buộc liên kết tài khoản với ví chuỗi khối công khai để truy vết tài sản",
        "Bắt buộc bật tính năng trò chuyện thoại mặc định để hệ thống ghi âm kiểm duyệt",
        "Bắt buộc cài đặt trình điều khiển chống gian lận mức nhân khởi động cùng hệ điều hành",
        "Xác thực tài khoản người chơi bằng số điện thoại di động Việt Nam"
      ],
      "answer": 3,
      "explanation": "Mục 1.5.4c nêu rõ điều kiện cấp Giấy phép G1 (điểm e khoản 1 Điều 39) và Giấy chứng nhận G2, G3, G4 (điểm e khoản 1 Điều 48) của Nghị định 147/2024/NĐ-CP ngoài giới hạn thời gian chơi dưới 18 tuổi còn bao gồm xác thực tài khoản người chơi bằng số điện thoại di động Việt Nam.",
      "term": "Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c1-99",
      "chapter": 1,
      "section": "1.5.6 Mô hình STRIDE và ứng dụng trong game",
      "difficulty": "van-dung",
      "question": "Theo khối Lưu ý tại mục 1.5.6, vì sao cần bổ sung thêm câu hỏi riêng khi áp dụng mô hình STRIDE để phân tích mối đe dọa cho hệ thống trò chơi?",
      "options": [
        "Vì STRIDE được thiết kế cho phần mềm nói chung nên không có loại riêng cho vi phạm công bằng; cần hỏi thêm liệu người chơi có thể giành lợi thế trái luật chơi (như thông đồng, cày thuê) dù không vi phạm thuộc tính nào trong STRIDE hay không",
        "Vì STRIDE chỉ áp dụng cho ứng dụng di động và không hỗ trợ phân tích sơ đồ luồng dữ liệu có ranh giới tin cậy",
        "Vì STRIDE không có hạng mục nào đề cập đến tính sẵn sàng và tấn công từ chối dịch vụ trên máy chủ game",
        "Vì các loại mối đe dọa trong STRIDE hoàn toàn tách biệt và không bao giờ chồng lấn nhau trong thực tế"
      ],
      "answer": 0,
      "explanation": "Khối Lưu ý ở mục 1.5.6 nhấn mạnh STRIDE không có loại riêng cho 'vi phạm công bằng', do đó khi áp dụng cho game phải bổ sung câu hỏi xem người chơi có thể giành lợi thế trái luật chơi kể cả khi không vi phạm thuộc tính nào trong STRIDE hay không.",
      "term": "Hạn chế của STRIDE trong game"
    },
    {
      "id": "c1-100",
      "chapter": 1,
      "section": "1.5.6 Mô hình STRIDE và ứng dụng trong game",
      "difficulty": "tinh-huong",
      "question": "Trong một đợt rà soát an ninh game, nhóm kỹ thuật phát hiện hai sự cố: (1) một giao diện API vô tình trả về địa chỉ email của người chơi khác trong phản hồi; (2) phần mềm wallhack đọc được vị trí đối thủ ẩn sau bức tường. Theo bảng STRIDE tại mục 1.5.6, cả hai sự cố này thuộc loại mối đe dọa nào và vi phạm thuộc tính nào?",
      "options": [
        "Tampering (Giả mạo/Sửa đổi dữ liệu) - vi phạm tính Toàn vẹn",
        "Information Disclosure (Lộ lọt thông tin) - vi phạm tính Bí mật",
        "Spoofing (Giả mạo danh tính) - vi phạm tính Xác thực",
        "Repudiation (Chối bỏ) - vi phạm tính Chống chối bỏ"
      ],
      "answer": 1,
      "explanation": "Bảng STRIDE tại mục 1.5.6 xếp cả hai ví dụ 'wallhack/maphack đọc vị trí đối thủ' và 'API trả về email người chơi' vào nhóm Information Disclosure (Lộ lọt thông tin), vi phạm thuộc tính Bí mật.",
      "term": "Information Disclosure"
    },
    {
      "id": "c1-101",
      "chapter": 1,
      "section": "1.6.1 Mục đích, ba lớp và ba mặt phẳng",
      "difficulty": "co-ban",
      "question": "Trong kiến trúc bảo mật đầu cuối ITU-T X.805 (mục 1.6.1), ba lớp bảo mật dùng để xác định thành phần cần bảo vệ bao gồm những lớp nào?",
      "options": [
        "Lớp vật lý, lớp phiên và lớp trình diễn",
        "Lớp khách hàng, lớp trung gian thanh toán và lớp quản trị",
        "Lớp hạ tầng, lớp dịch vụ và lớp ứng dụng",
        "Lớp bảo mật, lớp an toàn và lớp công bằng"
      ],
      "answer": 2,
      "explanation": "Mục 1.6.1 xác định ba lớp bảo mật của ITU-T X.805 gồm: lớp hạ tầng (thiết bị, mạng, máy chủ), lớp dịch vụ (chức năng cung cấp qua mạng) và lớp ứng dụng (ứng dụng sử dụng dịch vụ, chẳng hạn ứng dụng game trực tuyến).",
      "term": "Ba lớp bảo mật ITU-T X.805"
    },
    {
      "id": "c1-102",
      "chapter": 1,
      "section": "1.6.2 Tám chiều bảo mật",
      "difficulty": "co-ban",
      "question": "Trong tám chiều bảo mật của kiến trúc ITU-T X.805 được trình bày tại mục 1.6.2, chiều 'Bảo mật liên lạc' có chức năng chính là gì?",
      "options": [
        "Kiểm tra danh tính hoặc nguồn đã khai báo của chủ thể",
        "Bảo vệ thông tin cá nhân có thể suy ra từ mẫu sử dụng mạng",
        "Đảm bảo dữ liệu không bị thay đổi trái phép sau khi lưu trữ",
        "Giới hạn luồng thông tin chỉ lưu chuyển giữa các điểm cuối được phép"
      ],
      "answer": 3,
      "explanation": "Mục 1.6.2 định nghĩa chiều Bảo mật liên lạc có vai trò giới hạn luồng thông tin giữa các điểm cuối được phép.",
      "term": "Bảo mật liên lạc (ITU-T X.805)"
    },
    {
      "id": "c1-103",
      "chapter": 1,
      "section": "1.6.2 Tám chiều bảo mật",
      "difficulty": "van-dung",
      "question": "Theo mục 1.6.2, sự khác biệt chính xác giữa chiều 'Bí mật dữ liệu' và chiều 'Chống chối bỏ' trong tám chiều bảo mật của ITU-T X.805 là gì?",
      "options": [
        "Bí mật dữ liệu giới hạn việc đọc dữ liệu cho các bên có quyền, còn chống chối bỏ cung cấp bằng chứng xác lập việc một bên đã tham gia hành động hoặc trao đổi",
        "Bí mật dữ liệu bảo vệ hệ thống trước tấn công DDoS, còn chống chối bỏ ẩn vị trí địa lý của người dùng",
        "Bí mật dữ liệu kiểm tra danh tính lúc đăng nhập, còn chống chối bỏ kiểm tra xem tài khoản có quyền nhận phần thưởng hay không",
        "Bí mật dữ liệu chỉ áp dụng cho lớp hạ tầng, còn chống chối bỏ chỉ áp dụng cho lớp ứng dụng phía client"
      ],
      "answer": 0,
      "explanation": "Mục 1.6.2 nêu rõ: Bí mật dữ liệu giới hạn việc đọc dữ liệu cho các bên có quyền; Chống chối bỏ cung cấp bằng chứng để xác lập việc một bên đã tham gia một hành động hay trao đổi.",
      "term": "Tám chiều bảo mật ITU-T X.805"
    },
    {
      "id": "c1-104",
      "chapter": 1,
      "section": "1.6.3 Áp dụng cho một phiên game trực tuyến",
      "difficulty": "tinh-huong",
      "question": "Trong tình huống vận hành một phiên game trực tuyến tại mục 1.6.3, khi đội vận hành thực hiện thao tác điều chỉnh cấu hình cụm máy chủ dịch vụ, hoạt động này thuộc mặt phẳng nào của ITU-T X.805 và cần ưu tiên hai yêu cầu bảo mật nào?",
      "options": [
        "Mặt phẳng điều khiển; ưu tiên ẩn danh người dùng và tăng tốc độ khung hình",
        "Mặt phẳng quản lý; ưu tiên giới hạn quyền truy cập và lưu bằng chứng phù hợp",
        "Mặt phẳng người dùng cuối; ưu tiên làm rối mã client và chống tường xuyên thấu",
        "Mặt phẳng ứng dụng; ưu tiên mã hóa toàn bộ lưu lượng chat thoại công cộng"
      ],
      "answer": 1,
      "explanation": "Mục 1.6.3 chỉ rõ: ở mặt phẳng quản lý, thao tác thay đổi cấu hình dịch vụ của đội vận hành cần giới hạn quyền (kiểm soát truy cập) và lưu bằng chứng phù hợp (chống chối bỏ).",
      "term": "Mặt phẳng quản lý (ITU-T X.805)"
    },
    {
      "id": "c1-105",
      "chapter": 1,
      "section": "1.6.3 Áp dụng cho một phiên game trực tuyến",
      "difficulty": "van-dung",
      "question": "Theo hướng dẫn 'Trình tự làm bài' tại mục 1.6.3, khi phân tích một tình huống game liên quan đồng thời đến nhiều chiều bảo mật trong kiến trúc ITU-T X.805, cách trình bày đúng là gì?",
      "options": [
        "Chỉ cần liệt kê đủ cả tám chiều bảo mật mà không cần gắn với hoạt động cụ thể",
        "Bỏ qua việc xác định lớp và mặt phẳng, chỉ gọi tên mối đe dọa theo STRIDE",
        "Xác định đối tượng và hoạt động đang xét, chọn lớp, mặt phẳng, nêu chiều gắn trực tiếp nhất với hành vi được hỏi và giải thích bằng dữ kiện trong đề",
        "Mặc định xếp mọi hành vi phát sinh trên máy chủ vào lớp hạ tầng và mặt phẳng quản lý"
      ],
      "answer": 2,
      "explanation": "Mục 1.6.3 hướng dẫn trình tự làm bài: xác định đối tượng và hoạt động đang xét, chọn lớp, mặt phẳng và chiều liên quan, giải thích bằng dữ kiện trong đề; khi liên quan nhiều chiều thì nêu chiều gắn trực tiếp nhất với hành vi được hỏi.",
      "term": "Áp dụng ITU-T X.805"
    },
    {
      "id": "c1-106",
      "chapter": 1,
      "section": "1.5.6 Mô hình STRIDE và ứng dụng trong game",
      "difficulty": "van-dung",
      "question": "Theo mục 1.5.6, cách áp dụng mô hình STRIDE trong quá trình mô hình hóa mối đe dọa cho hệ thống game được thực hiện như thế nào?",
      "options": [
        "Chỉ áp dụng sau khi trò chơi đã phát hành thương mại và ghi nhận khiếu nại gian lận",
        "Chạy công cụ dò quét lỗ hổng tự động trên máy khách rồi tự động gán nhãn STRIDE",
        "Phân loại người chơi theo bốn kiểu của Bartle rồi gán mỗi kiểu với một chữ cái STRIDE",
        "Vẽ sơ đồ luồng dữ liệu (tiến trình, kho dữ liệu, luồng dữ liệu, ranh giới tin cậy), sau đó với từng thành phần lần lượt đặt sáu câu hỏi tương ứng sáu chữ cái STRIDE"
      ],
      "answer": 3,
      "explanation": "Mục 1.5.6 mô tả cách dùng STRIDE: vẽ sơ đồ luồng dữ liệu gồm tiến trình, kho dữ liệu, luồng dữ liệu và ranh giới tin cậy (đặc biệt giữa client và server), rồi đặt lần lượt sáu câu hỏi STRIDE cho từng thành phần.",
      "term": "Mô hình hóa mối đe dọa"
    },
    {
      "id": "c1-107",
      "chapter": 1,
      "section": "1.7 Vòng đời phát triển an toàn trong game",
      "difficulty": "co-ban",
      "question": "Theo mục 1.7, vì sao công tác an toàn phải được tích hợp từ những bước đầu của vòng đời phát triển game thay vì chỉ bổ sung sau khi đóng gói sản phẩm?",
      "options": [
        "Theo nguyên lý chi phí khắc phục, sửa một lỗ hổng ở giai đoạn thiết kế dễ và ít tốn kém hơn nhiều so với xử lý sự cố khi hệ thống đã phát hành",
        "Vì sau khi phát hành trò chơi trực tuyến, nhà phát hành không thể triển khai thêm bất kỳ bản vá lỗi nào",
        "Vì các khung chuẩn như Microsoft SDL chỉ cho phép thực hiện kiểm thử an ninh ở giai đoạn lên ý tưởng",
        "Vì chi phí vận hành máy chủ sẽ bằng không nếu trò chơi được thiết kế an toàn ngay từ đầu"
      ],
      "answer": 0,
      "explanation": "Mục 1.7 nhấn mạnh nguyên lý chi phí khắc phục: chi phí sửa một lỗ hổng ở giai đoạn thiết kế thấp hơn nhiều so với xử lý sự cố sau khi phát hành, đúng tinh thần nhận diện và giảm thiểu sớm của Microsoft SDL.",
      "term": "Nguyên lý chi phí khắc phục"
    },
    {
      "id": "c1-108",
      "chapter": 1,
      "section": "1.7 Vòng đời phát triển an toàn trong game",
      "difficulty": "van-dung",
      "question": "Trong khung NIST SSDF (NIST SP 800-218 phiên bản 1.1) được giới thiệu ở mục 1.7, hai nhóm thực hành PS (bảo vệ phần mềm) và RV (ứng phó với lỗ hổng) lần lượt giải quyết nhiệm vụ nào?",
      "options": [
        "PS chuẩn bị con người và quy trình tổ chức; RV xây dựng phần mềm không có lỗi ngay từ bản nháp đầu",
        "PS chống sửa đổi và truy cập trái phép vào mã nguồn, sản phẩm; RV phát hiện lỗ hổng trong bản đã phát hành, khắc phục và ngăn lỗi tương tự tái diễn",
        "PS mô hình hóa mối đe dọa bằng STRIDE; RV kiểm duyệt ngôn từ thù ghét trên kênh chat cộng đồng",
        "PS mã hóa dữ liệu thẻ ngân hàng; RV thực hiện chiến dịch truyền thông quảng bá bản cập nhật"
      ],
      "answer": 1,
      "explanation": "Mục 1.7 giải thích bốn nhóm của NIST SSDF: PO (chuẩn bị tổ chức), PS (bảo vệ phần mềm chống sửa đổi và truy cập trái phép vào mã nguồn, sản phẩm), PW (tạo phần mềm bảo mật tốt), và RV (phát hiện lỗ hổng trong bản đã phát hành, khắc phục và ngăn tái diễn).",
      "term": "NIST SSDF (PS và RV)"
    },
    {
      "id": "c1-109",
      "chapter": 1,
      "section": "1.7.1 Giai đoạn thiết kế kiến trúc",
      "difficulty": "tinh-huong",
      "question": "Ngay từ giai đoạn thiết kế một game nhập vai trực tuyến mới, nhóm phát triển quy định rõ loại vật phẩm nào được phép giao dịch và áp dụng giới hạn giao dịch đối với các tài khoản mới tạo. Theo mục 1.7.1, hoạt động này thuộc nội dung nào của giai đoạn thiết kế kiến trúc?",
      "options": [
        "Rà soát mã nguồn tĩnh và làm rối mã client",
        "Giám sát lưu lượng mạng và quản trị nhật ký",
        "Thiết kế cơ chế game có tính đến gian lận",
        "Kiểm thử xâm nhập từ góc nhìn kẻ tấn công bên ngoài"
      ],
      "answer": 2,
      "explanation": "Mục 1.7.1 liệt kê việc quyết định vật phẩm nào được giao dịch và có giới hạn giao dịch với tài khoản mới hay không là ví dụ trực tiếp của 'Thiết kế cơ chế game có tính đến gian lận' trong giai đoạn thiết kế kiến trúc.",
      "term": "Thiết kế cơ chế chống gian lận"
    },
    {
      "id": "c1-110",
      "chapter": 1,
      "section": "1.7.2 Giai đoạn phát triển mã nguồn",
      "difficulty": "co-ban",
      "question": "Theo mục 1.7.2, trong giai đoạn phát triển mã nguồn, biện pháp lập trình an toàn nào được nêu cụ thể nhằm phòng chống lỗ hổng SQL injection?",
      "options": [
        "Áp dụng làm rối mã nhị phân phía client trước khi đóng gói",
        "Chuyển toàn bộ truy vấn cơ sở dữ liệu sang thực thi trực tiếp trên máy khách",
        "Tăng thời gian hết hạn của mã phiên để giảm số lần truy vấn xác thực",
        "Kiểm tra mọi dữ liệu đầu vào và sử dụng truy vấn tham số hóa"
      ],
      "answer": 3,
      "explanation": "Mục 1.7.2 nêu quy chuẩn lập trình an toàn bao gồm tránh lỗi bộ nhớ kinh điển, kiểm tra mọi dữ liệu đầu vào và dùng truy vấn tham số hóa để chống SQL injection.",
      "term": "Lập trình an toàn"
    },
    {
      "id": "c1-111",
      "chapter": 1,
      "section": "1.7.3 Giai đoạn kiểm thử an ninh",
      "difficulty": "tinh-huong",
      "question": "Trước khi ra mắt trò chơi, đội ngũ đảm bảo chất lượng xây dựng các kịch bản mua đi bán lại vật phẩm để tìm kẽ hở kiếm lời vô hạn (tương tự lỗi định giá trong Habitat), thử thực hiện giao dịch đồng thời và hủy giao dịch giữa chừng. Theo mục 1.7.3, đây là hoạt động kiểm thử nào?",
      "options": [
        "Kiểm thử thiết kế kinh tế và cơ chế",
        "Dò quét lỗ hổng cấu hình mạng tự động",
        "Đánh giá tuân thủ quyền riêng tư trẻ em theo COPPA",
        "Kiểm thử hiệu năng đồ họa trên thiết bị cấu hình thấp"
      ],
      "answer": 0,
      "explanation": "Mục 1.7.3 mô tả 'Kiểm thử thiết kế kinh tế và cơ chế' gồm việc thử các kịch bản lạm dụng như mua đi bán lại kiếm lời (như lỗi định giá trong Habitat), giao dịch đồng thời và hủy giao dịch giữa chừng.",
      "term": "Kiểm thử thiết kế kinh tế"
    },
    {
      "id": "c1-112",
      "chapter": 1,
      "section": "1.7.4 Giai đoạn vận hành và duy trì trực tuyến",
      "difficulty": "van-dung",
      "question": "Theo mục 1.7.4, điểm mới của tùy chọn 'Vanguard On-Demand' được Riot bổ sung từ tháng 6/2026 so với chế độ mặc định nạp trình điều khiển nhân cùng Windows là gì?",
      "options": [
        "Loại bỏ hoàn toàn trình điều khiển mức nhân và chỉ dùng báo cáo của người chơi",
        "Cho phép trình điều khiển nhân chỉ chạy khi chơi game nếu máy tính đáp ứng các yêu cầu bảo mật như Secure Boot và TPM 2.0",
        "Chuyển toàn bộ phần mềm chống gian lận lên chạy độc quyền trên trình duyệt web",
        "Tự động tắt mọi kết nối mạng của hệ điều hành trong suốt thời gian chơi game"
      ],
      "answer": 1,
      "explanation": "Mục 1.7.4 ghi nhận từ tháng 6/2026, Riot bổ sung tùy chọn 'Vanguard On-Demand' cho phép trình điều khiển nhân chỉ chạy khi chơi game nếu máy đáp ứng các yêu cầu bảo mật (Secure Boot, TPM 2.0...).",
      "term": "Vanguard On-Demand"
    },
    {
      "id": "c1-113",
      "chapter": 1,
      "section": "1.7.4 Giai đoạn vận hành và duy trì trực tuyến",
      "difficulty": "co-ban",
      "question": "Theo mục 1.7.4, tài liệu chuẩn NIST SP 800-61 phiên bản 3 (tháng 4/2025) gắn hoạt động ứng phó sự cố vào sáu chức năng của Khung An ninh mạng NIST CSF 2.0, trong đó ba chức năng nào đóng vai trò ứng phó trực tiếp?",
      "options": [
        "Govern, Identify và Protect",
        "Prepare, Contain và Eradicate",
        "Detect, Respond và Recover",
        "Plan, Build và Operate"
      ],
      "answer": 2,
      "explanation": "Mục 1.7.4 nêu NIST SP 800-61 phiên bản 3 (4/2025) gắn ứng phó sự cố vào 6 chức năng của NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover), trong đó Detect, Respond, Recover là phần ứng phó trực tiếp.",
      "term": "NIST SP 800-61 và NIST CSF 2.0"
    },
    {
      "id": "c1-114",
      "chapter": 1,
      "section": "1.7.5 Các nguyên tắc thiết kế an toàn cho hệ thống game",
      "difficulty": "tinh-huong",
      "question": "Một nhà phát hành phân quyền hệ thống nội bộ sao cho nhân viên hỗ trợ khách hàng không có quyền tạo vật phẩm mới trong game, đồng thời mọi thao tác của quản trị viên trên công cụ GM đều được ghi nhật ký đầy đủ. Theo bảng mục 1.7.5, cách thiết kế này minh họa trực tiếp cho nguyên tắc nào?",
      "options": [
        "Tối thiểu thông tin",
        "Đơn giản hóa nền kinh tế",
        "Máy chủ có thẩm quyền",
        "Đặc quyền tối thiểu"
      ],
      "answer": 3,
      "explanation": "Bảng mục 1.7.5 lấy chính ví dụ 'Nhân viên hỗ trợ không có quyền tạo vật phẩm; công cụ GM được ghi nhật ký đầy đủ' để minh họa cho nguyên tắc Đặc quyền tối thiểu (mỗi chủ thể chỉ có quyền tối thiểu cần thiết).",
      "term": "Đặc quyền tối thiểu"
    },
    {
      "id": "c1-115",
      "chapter": 1,
      "section": "1.7.5 Các nguyên tắc thiết kế an toàn cho hệ thống game",
      "difficulty": "tinh-huong",
      "question": "Thay vì chỉ phụ thuộc vào một công cụ chống gian lận phía client, đội vận hành kết hợp đồng thời chống cheat phía client, thuật toán phân tích hành vi phía máy chủ, cơ chế báo cáo của người chơi và quy trình xử phạt để các biện pháp bù trừ cho nhau. Theo bảng mục 1.7.5, đây là ứng dụng của nguyên tắc thiết kế nào?",
      "options": [
        "Phòng thủ nhiều lớp (Defense in depth)",
        "An ninh nhờ che giấu (Security by obscurity)",
        "Tối thiểu thông tin gửi tới client",
        "Mặc định an toàn cho tài khoản trẻ em"
      ],
      "answer": 0,
      "explanation": "Bảng mục 1.7.5 mô tả nguyên tắc Phòng thủ nhiều lớp là kết hợp nhiều biện pháp độc lập để lớp này bù cho lớp kia, với ví dụ: chống cheat phía client + phân tích hành vi phía máy chủ + báo cáo của người chơi + xử phạt.",
      "term": "Phòng thủ nhiều lớp"
    },
    {
      "id": "c1-116",
      "chapter": 1,
      "section": "1.8 An toàn game và mô hình kinh doanh",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp tại mục 1.8, đối với mô hình kinh doanh bán bản quyền (bán đứt bản sao trò chơi), mối đe dọa an toàn chủ yếu và vai trò của an toàn là gì?",
      "options": [
        "Mối đe dọa là dàn xếp tỷ số; an toàn giúp duy trì bản quyền phát sóng giải đấu",
        "Mối đe dọa là sao chép lậu, bẻ khóa, chia sẻ khóa kích hoạt; bảo vệ bản quyền (DRM, kích hoạt trực tuyến) giúp chuyển một phần người dùng lậu thành khách hàng",
        "Mối đe dọa là tấn công hợp đồng thông minh; an toàn tập trung bảo vệ khóa bí mật ví điện tử",
        "Mối đe dọa là nội dung độc hại từ người sáng tạo; an toàn tập trung kiểm duyệt nội dung UGC"
      ],
      "answer": 1,
      "explanation": "Bảng mục 1.8 chỉ rõ mô hình bán bản quyền (bán đứt) đối mặt chủ yếu với sao chép lậu, bẻ khóa, chia sẻ khóa kích hoạt; vai trò của an toàn là bảo vệ bản quyền (DRM, kích hoạt trực tuyến) để chuyển một phần người dùng lậu thành khách hàng.",
      "term": "Mô hình bán bản quyền"
    },
    {
      "id": "c1-117",
      "chapter": 1,
      "section": "1.8 An toàn game và mô hình kinh doanh",
      "difficulty": "van-dung",
      "question": "Theo bảng tổng hợp tại mục 1.8, nhóm mối đe dọa đặc trưng nào có thể dẫn tới nguy cơ làm sụp đổ cả hệ sinh thái đối với mô hình 'Chơi để kiếm tiền (play-to-earn), tài sản blockchain'?",
      "options": [
        "Chia sẻ khóa kích hoạt trò chơi ngoại tuyến và bẻ khóa DRM",
        "Người chơi trình độ cao lập tài khoản phụ smurf để hạ hạng đấu với người mới",
        "Tấn công hợp đồng thông minh, cầu nối chuỗi khối, đánh cắp ví và bot quy mô lớn",
        "Treo máy AFK và sử dụng ngôn từ công kích trong kênh chat bang hội"
      ],
      "answer": 2,
      "explanation": "Bảng mục 1.8 nêu rõ mô hình play-to-earn/tài sản blockchain đối mặt với tấn công hợp đồng thông minh, cầu nối chuỗi khối, đánh cắp ví và bot quy mô lớn; do đó cần bảo vệ khóa bí mật, kiểm toán hợp đồng thông minh vì sự cố có thể làm sụp đổ cả hệ sinh thái.",
      "term": "Mô hình Play-to-earn"
    },
    {
      "id": "c1-118",
      "chapter": 1,
      "section": "1.8 An toàn game và mô hình kinh doanh",
      "difficulty": "tinh-huong",
      "question": "Một doanh nghiệp vận hành nền tảng trò chơi theo mô hình nội dung do người dùng tạo (UGC) và chia sẻ doanh thu với người sáng tạo. Theo bảng mục 1.8, nhóm mối đe dọa an toàn chủ yếu và trọng tâm bảo vệ của nền tảng này là gì?",
      "options": [
        "Gian lận phần cứng thi đấu và dàn xếp tỷ số; trọng tâm là đảm bảo tính công bằng giải đấu",
        "Bẻ khóa tệp cài đặt ngoại tuyến; trọng tâm là triển khai khóa kích hoạt trực tuyến",
        "Tấn công cầu nối chuỗi khối; trọng tâm là kiểm toán hợp đồng thông minh",
        "Nội dung độc hại, lừa đảo, xâm hại trẻ em và vi phạm bản quyền; trọng tâm là kiểm duyệt nội dung và an toàn trẻ em"
      ],
      "answer": 3,
      "explanation": "Bảng mục 1.8 xác định với nền tảng nội dung do người dùng tạo (UGC), mối đe dọa chủ yếu là nội dung độc hại, lừa đảo, xâm hại trẻ em, vi phạm bản quyền; vai trò trọng tâm của an toàn là kiểm duyệt nội dung và an toàn trẻ em.",
      "term": "Nền tảng UGC"
    },
    {
      "id": "c1-119",
      "chapter": 1,
      "section": "1.9.1 Ba tình huống điển hình",
      "difficulty": "van-dung",
      "question": "Theo phân tích cơ chế kỹ thuật tại mục 1.9.1a về tình huống gian lận trong trò chơi bắn súng góc nhìn thứ nhất, công cụ aimbot và wallhack thực hiện hành vi gian lận bằng cách nào?",
      "options": [
        "Đọc trực tiếp bộ nhớ của tiến trình game trên thiết bị để lấy tọa độ không gian 3D của đối thủ, rồi tự động căn chỉnh tâm ngắm hoặc can thiệp quy trình kết xuất đồ họa để vẽ thêm thông tin lên màn hình",
        "Gửi lưu lượng giả mạo từ mạng botnet làm tràn băng thông và cạn kiệt CPU, RAM của máy chủ game",
        "Dựng trang web khuyến mãi giả mạo để dụ người chơi nhập tên đăng nhập, mật khẩu và mã OTP",
        "Khai thác lỗi định giá cửa hàng NPC để mua đi bán lại vật phẩm nhằm tạo ra lượng tiền ảo vô hạn"
      ],
      "answer": 0,
      "explanation": "Mục 1.9.1a mô tả cơ chế kỹ thuật: công cụ gian lận đọc trực tiếp bộ nhớ tiến trình game trên thiết bị để lấy tọa độ 3D của đối thủ, sau đó tự động căn chỉnh tâm ngắm (aimbot) hoặc vẽ thêm thông tin lên màn hình bằng cách can thiệp quy trình kết xuất đồ họa (wallhack).",
      "term": "Cơ chế Aimbot và Wallhack"
    },
    {
      "id": "c1-120",
      "chapter": 1,
      "section": "Thuật ngữ Chương 1",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 1, khái niệm 'Truy nhập' (Access) được giải thích ngắn gọn là gì?",
      "options": [
        "Điểm yếu trong hệ thống có thể bị kẻ tấn công khai thác để gây hại",
        "Khả năng chủ thể sử dụng, sửa đổi hoặc tác động tới đối tượng",
        "Hành động phối hợp giữa nhiều người chơi nhằm gian lận trong trận đấu",
        "Kết hợp giữa khả năng xảy ra sự cố và mức độ tác động của sự cố đó"
      ],
      "answer": 1,
      "explanation": "Bảng Thuật ngữ Chương 1 định nghĩa ngắn gọn: Truy nhập (Access) là khả năng chủ thể sử dụng, sửa đổi, tác động tới đối tượng.",
      "term": "Truy nhập (Access)"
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
      "id": "c2-61",
      "chapter": 2,
      "section": "2.1.1 Sở hữu trí tuệ là gì",
      "difficulty": "co-ban",
      "question": "Theo mục 2.1.1, vì sao pháp luật phải tạo ra cơ chế 'độc quyền nhân tạo' đối với tài sản trí tuệ và mục tiêu chính sách song song của cơ chế này là gì?",
      "options": [
        "Vì tài sản trí tuệ luôn có giá trị kinh tế cao hơn tài sản hữu hình, nhằm bảo vệ vĩnh viễn lợi ích của nhà đầu tư lớn",
        "Vì tài sản trí tuệ có thể bị sao chép vô hạn lần với chi phí gần như bằng không, nhằm khuyến khích sáng tạo đồng thời bảo đảm lợi ích công cộng khi hết thời hạn bảo hộ",
        "Vì tài sản trí tuệ không thể lưu trữ trên máy chủ vật lý, nhằm hạn chế người dùng cá nhân tiếp cận sản phẩm số",
        "Vì tài sản trí tuệ chỉ tồn tại ở dạng ý tưởng trừu tượng, nhằm ngăn chặn mọi doanh nghiệp khác phát triển cùng thể loại sản phẩm"
      ],
      "answer": 1,
      "explanation": "Mục 2.1.1 nêu rõ khác với tài sản hữu hình chỉ một người chiếm giữ tại một thời điểm, tài sản trí tuệ (như tệp mã nguồn) có thể bị sao chép vô hạn lần với chi phí gần như bằng không. Pháp luật tạo ra độc quyền nhân tạo có phạm vi và thời hạn nhất định để khuyến khích đầu tư sáng tạo, đồng thời bảo đảm lợi ích công cộng vì khi hết thời hạn, đối tượng bảo hộ trở thành tài sản chung của xã hội.",
      "term": "Độc quyền nhân tạo trong sở hữu trí tuệ"
    },
    {
      "id": "c2-62",
      "chapter": 2,
      "section": "2.1.1 Sở hữu trí tuệ là gì",
      "difficulty": "co-ban",
      "question": "Theo phân loại ba nhóm lớn của Luật Sở hữu trí tuệ Việt Nam tại mục 2.1.1, nhóm quyền nào KHÔNG liên quan trực tiếp đến ngành công nghiệp game và quyền sở hữu công nghiệp bao gồm những đối tượng nào sau đây?",
      "options": [
        "Quyền liên quan không liên quan trực tiếp; quyền sở hữu công nghiệp gồm chương trình máy tính, bản ghi âm và sáng chế",
        "Quyền đối với thiết kế bố trí mạch tích hợp không liên quan trực tiếp; quyền sở hữu công nghiệp gồm tác phẩm mỹ thuật, nhãn hiệu và bí mật kinh doanh",
        "Quyền đối với giống cây trồng không liên quan trực tiếp; quyền sở hữu công nghiệp gồm sáng chế, kiểu dáng công nghiệp, thiết kế bố trí mạch tích hợp bán dẫn, nhãn hiệu, tên thương mại, chỉ dẫn địa lý, bí mật kinh doanh và quyền chống cạnh tranh không lành mạnh",
        "Quyền chống cạnh tranh không lành mạnh không liên quan trực tiếp; quyền sở hữu công nghiệp chỉ gồm sáng chế, nhãn hiệu và kiểu dáng công nghiệp"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.1.1, Luật SHTT Việt Nam chia thành ba nhóm lớn: (1) Quyền tác giả và quyền liên quan; (2) Quyền sở hữu công nghiệp (gồm sáng chế, kiểu dáng công nghiệp, thiết kế bố trí mạch tích hợp bán dẫn, nhãn hiệu, tên thương mại, chỉ dẫn địa lý, bí mật kinh doanh và quyền chống cạnh tranh không lành mạnh); và (3) Quyền đối với giống cây trồng (không liên quan trực tiếp đến ngành game).",
      "term": "Ba nhóm quyền SHTT theo Luật Việt Nam"
    },
    {
      "id": "c2-63",
      "chapter": 2,
      "section": "2.1.2 Sở hữu trí tuệ trong bối cảnh ngành game",
      "difficulty": "van-dung",
      "question": "Theo mục 2.1.2, hai lý do cốt lõi khiến việc bảo vệ SHTT trong game phức tạp hơn so với phần mềm thông thường là gì?",
      "options": [
        "Một game chứa đồng thời rất nhiều loại đối tượng bảo hộ khác nhau, và ngành game phát triển dựa trên sự kế thừa ý tưởng lối chơi nên phải phân định ranh giới kế thừa hợp pháp với sao chép trái phép",
        "Mã nguồn game luôn phải công khai trên máy người chơi, và người chơi luôn có quyền đồng sở hữu cốt truyện khi mua bản quyền",
        "Game không được bảo hộ quyền tác giả tại Việt Nam, và mọi cơ chế gameplay đều bắt buộc phải đăng ký sáng chế trước khi phát hành",
        "Game chỉ tồn tại trên máy chủ trực tuyến nên không có tài sản nghe nhìn, và mỗi thể loại game chỉ được một studio duy nhất phát triển"
      ],
      "answer": 0,
      "explanation": "Mục 2.1.2 chỉ ra hai lý do làm bảo vệ SHTT trong game phức tạp hơn phần mềm nói chung: thứ nhất, một game chứa đồng thời rất nhiều loại đối tượng bảo hộ khác nhau (phần mềm, nội dung, thương hiệu, công nghệ - dữ liệu, bí quyết kinh doanh); thứ hai, ngành game phát triển dựa trên sự kế thừa ý tưởng lối chơi giữa các thể loại, đòi hỏi vạch rõ ranh giới giữa kế thừa hợp pháp và sao chép biểu đạt trái phép.",
      "term": "Đặc thù bảo vệ SHTT trong ngành game"
    },
    {
      "id": "c2-64",
      "chapter": 2,
      "section": "2.1.3 Bản chất pháp lý của việc mua game",
      "difficulty": "tinh-huong",
      "question": "Một người chơi nạp tiền mua nhiều vật phẩm ảo hiếm trong một game trực tuyến. Sau ba năm, nhà phát hành thông báo ngừng vận hành và đóng máy chủ theo đúng điều khoản dịch vụ (ToS). Người chơi khiếu nại rằng mình đã mua đứt vật phẩm nên có quyền sử dụng vĩnh viễn và tự dựng máy chủ riêng để chơi tiếp. Theo mục 2.1.3, nhận định nào chính xác?",
      "options": [
        "Người chơi đúng về quyền tự dựng máy chủ riêng vì đã trả tiền mua bản sao trò chơi và vật phẩm ảo",
        "Nhà phát hành bắt buộc phải chuyển giao mã nguồn máy chủ cho cộng đồng khi đóng game vì người chơi đồng sở hữu tài sản ảo",
        "Người chơi chỉ mất quyền truy cập tài khoản nhưng vẫn nắm quyền tác giả đối với các vật phẩm ảo đã mua bằng tiền thật",
        "Vật phẩm ảo về nguyên tắc là quyền sử dụng theo điều khoản dịch vụ; khi game ngừng vận hành, quyền sử dụng có thể chấm dứt theo thỏa thuận và người chơi không có quyền tự dựng máy chủ riêng nếu giấy phép không cho phép"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.1.3, người mua game chỉ nhận giấy phép sử dụng có giới hạn (limited license) theo EULA/ToS. Vật phẩm ảo, tiền ảo về nguyên tắc là quyền sử dụng theo điều khoản dịch vụ của nhà phát hành; người chơi không có quyền dựng máy chủ riêng nếu giấy phép không cho phép, và khi game ngừng vận hành (đóng máy chủ), quyền sử dụng có thể chấm dứt theo điều khoản đã thỏa thuận.",
      "term": "Quyền sử dụng vật phẩm ảo và đóng máy chủ"
    },
    {
      "id": "c2-65",
      "chapter": 2,
      "section": "2.1.4 Khung pháp lý điều chỉnh SHTT trong game",
      "difficulty": "co-ban",
      "question": "Theo cập nhật khung pháp lý Việt Nam tại mục 2.1.4, đạo luật nào ban hành năm 2025 có liên quan đến việc sử dụng dữ liệu và kết quả do AI tạo ra, và điểm thay đổi nổi bật của luật sửa đổi Luật SHTT thông qua ngày 21/11/2026 là gì?",
      "options": [
        "Luật An ninh mạng 2025; luật ngày 21/11/2026 bắt buộc đăng ký quyền tác giả đối với mọi trò chơi điện tử",
        "Luật Trí tuệ nhân tạo số 134/2025/QH15 (hiệu lực 01/3/2026); luật ngày 21/11/2026 cắt giảm thủ tục hành chính, bãi bỏ 18 thủ tục (gồm đăng ký hợp đồng chuyển nhượng quyền SHCN), hiệu lực 01/3/2027",
        "Luật Công nghiệp công nghệ số 2025; luật ngày 21/11/2026 kéo dài thời hạn bảo hộ sáng chế từ 20 năm lên 50 năm",
        "Luật Giao dịch điện tử 2025; luật ngày 21/11/2026 bãi bỏ toàn bộ chế tài hình sự đối với xâm phạm nhãn hiệu"
      ],
      "answer": 1,
      "explanation": "Mục 2.1.4 nêu rõ Luật Trí tuệ nhân tạo số 134/2025/QH15 (thông qua 10/12/2025, hiệu lực 01/3/2026) liên quan đến việc sử dụng dữ liệu và kết quả do AI tạo ra; đồng thời luật sửa đổi, bổ sung một số điều của Luật SHTT thông qua ngày 21/11/2026 chủ yếu cắt giảm thủ tục hành chính, bãi bỏ 18 thủ tục (trong đó có thủ tục đăng ký hợp đồng chuyển nhượng quyền sở hữu công nghiệp), hiệu lực từ 01/3/2027.",
      "term": "Luật Trí tuệ nhân tạo 134/2025/QH15 và sửa đổi Luật SHTT 2026"
    },
    {
      "id": "c2-66",
      "chapter": 2,
      "section": "2.1.4 Khung pháp lý điều chỉnh SHTT trong game",
      "difficulty": "co-ban",
      "question": "Theo Hiệp định TRIPS của WTO được tóm tắt tại mục 2.1.4, quy định tối thiểu về thời hạn bảo hộ của nhãn hiệu (Điều 18) và sáng chế (Điều 27(1) và Điều 33) là gì?",
      "options": [
        "Nhãn hiệu có thời hạn đăng ký không dưới 7 năm và được gia hạn vô hạn lần; sáng chế được cấp cho mọi lĩnh vực công nghệ với thời hạn không ngắn hơn 20 năm từ ngày nộp đơn",
        "Nhãn hiệu có thời hạn cố định 10 năm không được gia hạn; sáng chế có thời hạn tối thiểu 50 năm từ ngày công bố",
        "Nhãn hiệu được bảo hộ tự động không cần đăng ký trong 20 năm; sáng chế chỉ cấp cho phần cứng với thời hạn tối thiểu 10 năm",
        "Nhãn hiệu có thời hạn không dưới 15 năm; sáng chế có thời hạn không ngắn hơn 70 năm tính từ ngày tác giả sáng tạo"
      ],
      "answer": 0,
      "explanation": "Mục 2.1.4 ghi rõ theo Hiệp định TRIPS: Điều 18 quy định đăng ký nhãn hiệu có thời hạn không dưới 7 năm và được gia hạn vô hạn lần; Điều 27(1) và Điều 33 quy định sáng chế được cấp cho mọi lĩnh vực công nghệ với thời hạn không ngắn hơn 20 năm tính từ ngày nộp đơn.",
      "term": "Hiệp định TRIPS (Điều 18, 27, 33)"
    },
    {
      "id": "c2-67",
      "chapter": 2,
      "section": "2.1.4 Khung pháp lý điều chỉnh SHTT trong game",
      "difficulty": "van-dung",
      "question": "Một studio Việt Nam phát hành game sang thị trường Hoa Kỳ cần nắm các đạo luật liên bang thường phát sinh án lệ. Cách ghép đúng giữa đạo luật Hoa Kỳ và lĩnh vực điều chỉnh theo mục 2.1.4 là gì?",
      "options": [
        "Lanham Act về quyền tác giả; DTSA về sáng chế phần mềm; DMCA về nhãn hiệu thương mại",
        "Lanham Act về bí mật thương mại; UTSA về bản quyền kỹ thuật số; DMCA về quyền hình ảnh cá nhân",
        "Lanham Act (1946) về nhãn hiệu; DTSA (2016) và UTSA về bí mật thương mại; DMCA (1998) về chống vượt rào kỹ thuật (17 U.S.C. §1201) và thông báo - gỡ bỏ",
        "Đạo luật Bản quyền 1976 về nhãn hiệu; Lanham Act về chống vượt rào DRM; DTSA về thủ tục thông báo - gỡ bỏ"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.1.4, pháp luật Hoa Kỳ thường gặp trong ngành game gồm: Đạo luật Bản quyền 1976 (17 U.S.C.), DMCA (1998) với cơ chế chống vượt rào kỹ thuật (17 U.S.C. §1201) và thủ tục thông báo - gỡ bỏ, Đạo luật Lanham (1946) về nhãn hiệu, và DTSA (2016, 18 U.S.C. §1836) cùng UTSA về bí mật thương mại.",
      "term": "Hệ thống luật SHTT Hoa Kỳ trong ngành game"
    },
    {
      "id": "c2-68",
      "chapter": 2,
      "section": "2.1.7 Tình huống mở đầu",
      "difficulty": "tinh-huong",
      "question": "Trong vụ việc sao chép game 'Ninja School Online' (Quảng Ninh, 2026) tại mục 2.1.7, đối tượng sao chép game rồi phát hành miễn phí để người chơi tải về, sau đó bán tài khoản và tiền ảo thu lợi khoảng 2,5 tỷ đồng. Bài học pháp lý cốt lõi từ vụ việc này là gì?",
      "options": [
        "Việc phát hành bản game sao chép miễn phí giúp loại trừ yếu tố thương mại nên chỉ bị xử phạt vi phạm hành chính",
        "Chỉ người trực tiếp viết mã mới chịu trách nhiệm hình sự, còn người thuê lập trình chỉ phải bồi thường dân sự",
        "Đổi tên game thành 'Trường Học Ninja School' giúp tránh hoàn toàn cáo buộc xâm phạm quyền tác giả",
        "Sao chép kịch bản, giao diện, nhân vật, cốt truyện rồi kiếm tiền qua bán tài khoản, tiền ảo vẫn cấu thành tội xâm phạm quyền tác giả, quyền liên quan theo Điều 225 Bộ luật Hình sự khi có yếu tố thu lợi lớn"
      ],
      "answer": 3,
      "explanation": "Mục 2.1.7 phân tích vụ khởi tố ngày 06/8/2026 tại Quảng Ninh (sao chép 'Ninja School Online' của Công ty TNHH Gomobi thành 'Trường Học Ninja School', phát hành miễn phí nhưng bán tài khoản, tiền ảo thu lợi khoảng 2,5 tỷ đồng). Bài học: vi phạm SHTT trong game không chỉ là tranh chấp dân sự mà có thể bị truy cứu trách nhiệm hình sự theo Điều 225 BLHS khi có yếu tố thu lợi lớn.",
      "term": "Vụ sao chép Ninja School Online (2026)"
    },
    {
      "id": "c2-69",
      "chapter": 2,
      "section": "2.2.1 Khái niệm, căn cứ phát sinh và nội dung quyền tác giả",
      "difficulty": "van-dung",
      "question": "Theo mục 2.2.1c, vì sao quyền tác giả thường được mô tả là một 'quyền ngăn cấm' (negative right) chứ không tự động bảo đảm quyền tự do khai thác trong mọi trường hợp?",
      "options": [
        "Vì tác giả chỉ được phép ngăn cấm sao chép ở nước ngoài chứ không có quyền kinh doanh tác phẩm tại quốc gia của mình",
        "Vì giá trị thực tiễn lớn nhất của quyền tài sản là cho phép ngăn cấm người khác sao chép, làm phái sinh, phân phối trái phép; còn bản thân tác phẩm vẫn không được tự do khai thác nếu nó là tác phẩm phái sinh trái phép của người khác",
        "Vì quyền tác giả chỉ có hiệu lực sau khi có bản án cấm của tòa án đối với từng hành vi vi phạm cụ thể",
        "Vì chủ sở hữu quyền tác giả không có quyền chuyển nhượng hay cấp phép sử dụng tác phẩm cho bên thứ ba"
      ],
      "answer": 1,
      "explanation": "Mục 2.2.1c giải thích bản chất quyền tài sản (Điều 20 khoản 2) là quyền độc quyền thực hiện hoặc cho phép người khác thực hiện hành vi khai thác, nên quyền tác giả là 'quyền ngăn cấm' (negative right). Nó không bảo đảm chủ sở hữu được tự do khai thác tác phẩm trong mọi trường hợp, ví dụ nếu tác phẩm đó là tác phẩm phái sinh trái phép từ tác phẩm của người khác.",
      "term": "Quyền ngăn cấm (Negative right)"
    },
    {
      "id": "c2-70",
      "chapter": 2,
      "section": "2.2.2 Video game là tập hợp nhiều lớp tác phẩm được bảo hộ song song",
      "difficulty": "co-ban",
      "question": "Theo bảng các lớp tác phẩm trong game tại mục 2.2.2, bộ dữ liệu vật phẩm và bảng chỉ số trong game có thể được bảo hộ quyền tác giả theo loại hình nào của Điều 14 khoản 1 Luật SHTT Việt Nam và phạm vi bảo hộ tập trung vào yếu tố nào?",
      "options": [
        "Sưu tập dữ liệu (điểm m), bảo hộ sự tuyển chọn và sắp xếp có tính sáng tạo",
        "Tác phẩm khoa học (điểm b), bảo hộ độc quyền mọi con số và tham số toán học thô bên trong bảng",
        "Tác phẩm điện ảnh (điểm e), bảo hộ hiệu ứng hiển thị của bảng dữ liệu trên màn hình",
        "Tác phẩm mỹ thuật ứng dụng (điểm g), bảo hộ phông chữ dùng để trình bày bảng chỉ số"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.2.2, cơ sở dữ liệu nội dung (bộ dữ liệu vật phẩm, bảng chỉ số) thuộc loại hình 'sưu tập dữ liệu' (Điều 14 khoản 1 điểm m Luật SHTT), và quyền tác giả bảo hộ sự tuyển chọn, sắp xếp có tính sáng tạo đối với dữ liệu đó.",
      "term": "Sưu tập dữ liệu trong game"
    },
    {
      "id": "c2-71",
      "chapter": 2,
      "section": "2.2.2 Video game là tập hợp nhiều lớp tác phẩm được bảo hộ song song",
      "difficulty": "van-dung",
      "question": "Theo phần Lưu ý và quy định về quyền liên quan (Điều 4 khoản 3, Điều 29-31, Điều 34 Luật SHTT) tại mục 2.2.2, khi thuê diễn viên lồng tiếng, ca sĩ và nhạc công thu âm cho game, studio cần đặc biệt lưu ý điều gì?",
      "options": [
        "Chỉ cần ký hợp đồng bản quyền với nhạc sĩ viết nhạc vì người biểu diễn không có quyền liên quan trong game",
        "Quyền liên quan chỉ bị xử lý dân sự và không thuộc phạm vi điều chỉnh của Điều 225 Bộ luật Hình sự",
        "Hợp đồng phải xử lý cả quyền liên quan của người biểu diễn và nhà sản xuất bản ghi âm bên cạnh quyền tác giả; đồng thời hành vi xâm phạm quyền liên quan cũng có thể bị xử lý theo Điều 225 Bộ luật Hình sự",
        "Giọng lồng tiếng chỉ thuộc quyền nhân thân của diễn viên nên studio không thể thỏa thuận quyền sử dụng thương mại"
      ],
      "answer": 2,
      "explanation": "Mục 2.2.2 lưu ý giọng lồng tiếng và bản thu âm nhạc nền liên quan đến cả quyền tác giả (nhạc sĩ, người viết lời) lẫn quyền liên quan (người biểu diễn, nhà sản xuất bản ghi âm), nên hợp đồng với diễn viên lồng tiếng, ca sĩ, nhạc công phải xử lý cả nhóm quyền này. Ngoài ra, Điều 225 BLHS cũng áp dụng cho hành vi xâm phạm quyền liên quan.",
      "term": "Quyền liên quan trong âm thanh và lồng tiếng game"
    },
    {
      "id": "c2-72",
      "chapter": 2,
      "section": "2.2.3 Quyền tác giả chỉ bảo hộ sự biểu đạt, không bảo hộ ý tưởng hay luật chơi",
      "difficulty": "co-ban",
      "question": "Theo mục 2.2.3, Luật số 131/2025/QH15 đã bổ sung khoản 4 vào Điều 15 Luật SHTT Việt Nam nhằm khẳng định rõ những đối tượng nào sau đây KHÔNG được bảo hộ quyền tác giả một cách độc lập?",
      "options": [
        "Chương trình máy tính mã nguồn mở, thư viện đồ họa miễn phí và mã máy biên dịch",
        "Nhân vật 3D, bản đồ môi trường và đoạn phim cắt cảnh ngắn dưới 30 giây",
        "Cốt truyện trò chơi điện tử, lời thoại ngắn và tài liệu thiết kế game (GDD)",
        "Ý tưởng, khẩu hiệu và tên tác phẩm một cách độc lập"
      ],
      "answer": 3,
      "explanation": "Mục 2.2.3 nêu rõ bên cạnh Điều 15 khoản 3 (loại trừ quy trình, hệ thống, phương pháp hoạt động, khái niệm, nguyên lý, số liệu), Luật 131/2025/QH15 bổ sung khoản 4 Điều 15 nêu rõ ý tưởng, khẩu hiệu và tên tác phẩm một cách độc lập cũng không được bảo hộ quyền tác giả.",
      "term": "Điều 15 khoản 4 Luật SHTT (Luật 131/2025/QH15)"
    },
    {
      "id": "c2-73",
      "chapter": 2,
      "section": "2.2.3a Các án lệ tiêu biểu về game nhái (cloning) tại Hoa Kỳ",
      "difficulty": "van-dung",
      "question": "Theo phần Lưu ý về vụ việc Spry Fox kiện 6waves tại mục 2.2.3a, nhận định nào phản ánh đúng bản chất pháp lý của kết quả vụ việc này?",
      "options": [
        "Tòa án đã tuyên án lệ bắt buộc mọi công ty làm game nhái phải chuyển giao toàn bộ quyền sở hữu game cho nguyên đơn",
        "Việc chuyển giao quyền là kết quả của thỏa thuận hòa giải tháng 10/2012 sau khi tòa bác yêu cầu bác đơn của bị đơn, không phải phán quyết sau xét xử nên không có giá trị án lệ",
        "Tòa án tuyên bố 6waves thắng kiện vì luật chơi không được bảo hộ quyền tác giả",
        "Vụ việc được giải quyết tại cơ quan trọng tài quốc tế và buộc bị đơn bồi thường theo luật nhãn hiệu"
      ],
      "answer": 1,
      "explanation": "Lưu ý tại mục 2.2.3a nhấn mạnh vụ Spry Fox thường bị mô tả nhầm là tòa án buộc 6waves chuyển giao quyền sở hữu game; thực tế đó là kết quả thỏa thuận hòa giải tháng 10/2012 sau khi tòa bác yêu cầu bác đơn của bị đơn. Cần phân biệt phán quyết của tòa (có giá trị án lệ) với hòa giải (không có giá trị án lệ).",
      "term": "Vụ Spry Fox và phân biệt phán quyết với hòa giải"
    },
    {
      "id": "c2-74",
      "chapter": 2,
      "section": "2.2.4a Mã nguồn và mã thực thi",
      "difficulty": "van-dung",
      "question": "Theo mục 2.2.4a về bảo hộ mã nguồn game, phát biểu nào chính xác về các đoạn mã KHÔNG tự động trở thành tác phẩm được bảo hộ của studio và quy định về sửa chữa, nâng cấp chương trình máy tính tại Điều 22 khoản 1 Luật SHTT?",
      "options": [
        "Những đoạn mã chỉ thể hiện một cách làm duy nhất, mã sinh tự động, dữ liệu thuần túy hoặc mã lấy từ thư viện bên khác không tự động trở thành tác phẩm của studio; tác giả và chủ sở hữu có quyền thỏa thuận bằng văn bản về việc sửa chữa, nâng cấp chương trình",
        "Mọi dòng mã nằm trong thư mục dự án, kể cả mã sinh tự động và thư viện bên thứ ba, đều tự động thuộc bản quyền của studio; tác giả không có quyền thỏa thuận về việc nâng cấp phần mềm",
        "Chỉ mã nguồn ở ngôn ngữ C++ và C# mới được bảo hộ, còn mã kịch bản Python không được coi là chương trình máy tính; việc sửa chữa chương trình phải được Cục Bản quyền phê duyệt",
        "Chỉ mã máy đã biên dịch mới được bảo hộ nguyên gốc; tác giả và chủ sở hữu không được thỏa thuận bằng văn bản về việc sửa chữa chương trình vì vi phạm quyền nhân thân"
      ],
      "answer": 0,
      "explanation": "Mục 2.2.4a nêu rõ các tệp mã nguồn chỉ được bảo hộ nếu chứa biểu đạt nguyên gốc do lập trình viên tự viết; đoạn mã chỉ thể hiện một cách làm duy nhất, mã sinh tự động, dữ liệu thuần túy hoặc mã lấy từ thư viện bên khác không tự động trở thành tác phẩm của studio. Ngoài ra, Điều 22 khoản 1 quy định tác giả và chủ sở hữu quyền tác giả có quyền thỏa thuận bằng văn bản về việc sửa chữa, nâng cấp chương trình.",
      "term": "Phạm vi bảo hộ mã nguồn và Điều 22 khoản 1"
    },
    {
      "id": "c2-75",
      "chapter": 2,
      "section": "2.2.4c Âm thanh, âm nhạc và giọng nói",
      "difficulty": "tinh-huong",
      "question": "Một studio mua một gói hiệu ứng âm thanh 'miễn phí bản quyền' (royalty-free) để dùng trong game rồi đăng tải lại các tệp âm thanh gốc đó lên kho chia sẻ công cộng; đồng thời muốn chèn bản thu gốc một ca khúc nổi tiếng của bên thứ ba vào đoạn trailer thương mại. Theo mục 2.2.4c, đánh giá nào đúng?",
      "options": [
        "Mua gói royalty-free đồng nghĩa studio sở hữu toàn quyền phân phối lại tệp gốc; còn với ca khúc nổi tiếng chỉ cần xin phép nhạc sĩ sáng tác",
        "Gói royalty-free không ràng buộc điều kiện giấy phép nào; còn với ca khúc nổi tiếng chỉ cần giấy phép sử dụng bản ghi (master use license)",
        "Gói royalty-free vẫn buộc tuân thủ điều kiện giấy phép (thường cấm phân phối lại tệp gốc); còn dùng bản thu gốc ca khúc bên thứ ba thường cần đồng thời giấy phép đồng bộ (synchronization license) cho tác phẩm âm nhạc và giấy phép sử dụng bản ghi (master use license) cho bản thu",
        "Cả hai trường hợp đều hợp pháp nếu studio ghi tên tác giả ở cuối trailer và không bán riêng lẻ tệp âm thanh"
      ],
      "answer": 2,
      "explanation": "Mục 2.2.4c nêu rõ thư viện 'royalty-free' thường chỉ trả phí một lần hoặc miễn phí nhưng vẫn phải tuân thủ điều kiện giấy phép (phạm vi thương mại, ghi nguồn, cấm phân phối lại tệp gốc). Với bản thu gốc bài hát của bên thứ ba, theo thông lệ quốc tế studio thường cần cả giấy phép đồng bộ (synchronization license) cho tác phẩm âm nhạc và giấy phép sử dụng bản ghi (master use license) cho bản thu.",
      "term": "Royalty-free, Synchronization license và Master use license"
    },
    {
      "id": "c2-76",
      "chapter": 2,
      "section": "2.2.4d Tác phẩm phái sinh",
      "difficulty": "van-dung",
      "question": "Một studio được cấp phép chuyển thể một cuốn tiểu thuyết thành trò chơi điện tử (tác phẩm phái sinh) và sáng tạo thêm nhiều tuyến nhiệm vụ phụ mới. Theo Điều 14 khoản 2, Điều 20 khoản 2 Luật SHTT và phân tích tại mục 2.2.4d, nhận định nào chính xác?",
      "options": [
        "Vì studio đã được cấp phép chuyển thể nên studio mặc nhiên có quyền cấp phép tiếp cho một hãng phim sử dụng toàn bộ cốt truyện cuốn tiểu thuyết gốc",
        "Phần nội dung mới mà studio sáng tạo thêm không được bảo hộ độc lập mà tự động thuộc hoàn toàn về tác giả tiểu thuyết gốc",
        "Làm tác phẩm phái sinh chỉ cần xin phép chủ sở hữu quyền tài sản, không bao giờ cần sự đồng ý của tác giả gốc ngay cả khi làm ảnh hưởng đến sự toàn vẹn của tác phẩm",
        "Tác phẩm phái sinh chỉ được bảo hộ nếu không gây phương hại đến quyền tác giả tác phẩm gốc (nếu ảnh hưởng quyền bảo vệ sự toàn vẹn phải được tác giả đồng ý bằng văn bản); phần nội dung mới được bảo hộ độc lập nhưng studio không tự động có quyền cấp phép đối với tác phẩm gốc"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.2.4d, tác phẩm phái sinh chỉ được bảo hộ nếu không gây phương hại đến quyền tác giả tác phẩm gốc (Điều 14 khoản 2); nếu ảnh hưởng đến quyền bảo vệ sự toàn vẹn tác phẩm còn phải được tác giả đồng ý bằng văn bản (Điều 20 khoản 2). Phần nội dung mới bổ sung được bảo hộ độc lập, nhưng người làm tác phẩm phái sinh không tự động có quyền cấp phép đối với tác phẩm gốc cho bên thứ ba.",
      "term": "Điều kiện bảo hộ và giới hạn cấp phép tác phẩm phái sinh"
    },
    {
      "id": "c2-77",
      "chapter": 2,
      "section": "2.2.4e Ngoại lệ, giới hạn quyền tác giả và học thuyết sử dụng hợp lý",
      "difficulty": "co-ban",
      "question": "Theo mục 2.2.4e, bốn yếu tố mà tòa án Hoa Kỳ cân nhắc trong học thuyết sử dụng hợp lý (fair use, 17 U.S.C. §107) là gì và cơ chế này khác Luật SHTT Việt Nam ở điểm nào?",
      "options": [
        "Thương mại hóa, số lượng người xem, thời hạn bảo hộ, quốc tịch tác giả; Luật Việt Nam áp dụng nguyên văn bốn yếu tố này",
        "Mục đích và tính chất sử dụng (có tính biến đổi không), bản chất tác phẩm được sử dụng, lượng và tính trọng yếu của phần sử dụng, ảnh hưởng đến thị trường tiềm năng hoặc giá trị tác phẩm; Việt Nam không có học thuyết mở tương đương mà áp dụng danh mục ngoại lệ cụ thể (Điều 25, 25a) và giới hạn (Điều 26)",
        "Giá bán sản phẩm, mức độ nổi tiếng của tác giả, dung lượng tệp sao chép, giấy phép mã nguồn mở; Việt Nam không quy định bất kỳ ngoại lệ nào về quyền tác giả",
        "Tính nguyên gốc, hình thức định hình, đăng ký bản quyền, thời gian công bố; cả Hoa Kỳ và Việt Nam đều chỉ miễn trừ cho tổ chức giáo dục công lập"
      ],
      "answer": 1,
      "explanation": "Mục 2.2.4e liệt kê 4 yếu tố fair use (17 U.S.C. §107): (1) mục đích và tính chất sử dụng; (2) bản chất tác phẩm được sử dụng; (3) lượng và tính trọng yếu của phần được sử dụng; (4) ảnh hưởng đến thị trường tiềm năng hoặc giá trị tác phẩm. Fair use là học thuyết linh hoạt theo từng vụ việc, còn Việt Nam không có học thuyết mở tương đương mà áp dụng danh mục ngoại lệ cụ thể (Điều 25, 25a) và giới hạn (Điều 26).",
      "term": "Học thuyết Fair Use (17 U.S.C. §107)"
    },
    {
      "id": "c2-78",
      "chapter": 2,
      "section": "2.2.4e Ngoại lệ, giới hạn quyền tác giả và học thuyết sử dụng hợp lý",
      "difficulty": "tinh-huong",
      "question": "Một nhà sáng tạo nội dung phát trực tiếp (livestream / Let's Play) toàn bộ phần chơi cốt truyện của một tựa game mới phát hành và bị nhà phát hành gửi yêu cầu gỡ video. Người này phản đối vì cho rằng livestream và làm bản mod game mặc nhiên thuộc ngoại lệ quyền tác giả. Theo Lưu ý tại mục 2.2.4e, đánh giá nào chính xác?",
      "options": [
        "Livestream, Let's Play, làm bản mod hay video nhại không mặc nhiên thuộc ngoại lệ; trên thực tế chúng thường được phép nhờ chính sách cấp phép của nhà phát hành, và nếu không có sự cho phép đó thì phải đánh giá cụ thể theo Điều 25 (Việt Nam) hoặc các yếu tố fair use (Hoa Kỳ)",
        "Mọi hoạt động livestream và làm bản mod của người chơi đã mua game hợp pháp đều mặc nhiên là ngoại lệ tuyệt đối theo Công ước Berne",
        "Chỉ livestream có bật quảng cáo mới vi phạm, còn làm bản mod và video nhại luôn được miễn trừ hoàn toàn mà không cần đánh giá điều kiện",
        "Nhà phát hành không có quyền gỡ video livestream vì hình ảnh gameplay trên màn hình không phải đối tượng của quyền tác giả"
      ],
      "answer": 0,
      "explanation": "Lưu ý tại mục 2.2.4e khẳng định rõ các hoạt động phổ biến của cộng đồng như livestream, Let's Play, làm bản mod, video nhại (parody) không mặc nhiên thuộc ngoại lệ. Trên thực tế chúng thường được phép nhờ chính sách cấp phép của nhà phát hành (chính sách nội dung video, công cụ mod chính thức); khi không có sự cho phép đó, tính hợp pháp phải đánh giá theo Điều 25 (Việt Nam) hoặc các yếu tố fair use (Hoa Kỳ).",
      "term": "Tính pháp lý của livestream, mod và parody"
    },
    {
      "id": "c2-79",
      "chapter": 2,
      "section": "2.2.5 Chủ sở hữu quyền tác giả: tác giả không phải lúc nào cũng là chủ sở hữu",
      "difficulty": "van-dung",
      "question": "Đối chiếu quy định về quyền sở hữu tác phẩm do người làm tự do (freelancer) tạo ra giữa Luật SHTT Việt Nam và pháp luật Hoa Kỳ tại mục 2.2.5, nhận định nào chính xác?",
      "options": [
        "Cả Việt Nam và Hoa Kỳ đều mặc định freelancer luôn giữ quyền tài sản trừ khi có bản án tòa án chuyển giao",
        "Cả Việt Nam và Hoa Kỳ đều mặc định bên trả tiền là chủ sở hữu quyền tài sản mà không cần bất kỳ văn bản nào",
        "Điều 39 khoản 2 Luật SHTT Việt Nam mặc định bên giao kết hợp đồng với tác giả là chủ sở hữu quyền tài sản trừ khi có thỏa thuận khác; còn tại Hoa Kỳ, tác phẩm của freelancer chỉ là 'work made for hire' nếu thuộc loại hình luật định và có văn bản thỏa thuận, nếu không cần văn bản chuyển nhượng (IP assignment)",
        "Tại Việt Nam, hợp đồng chuyển nhượng quyền tác giả theo Điều 46 có thể giao kết bằng lời nói, còn tại Hoa Kỳ bắt buộc công chứng"
      ],
      "answer": 2,
      "explanation": "Mục 2.2.5 và phần Lưu ý phân biệt rõ: Điều 39 khoản 2 Luật SHTT Việt Nam mặc định tổ chức, cá nhân giao kết hợp đồng với tác giả là chủ sở hữu quyền tài sản và quyền công bố (trừ khi có thỏa thuận khác), trong khi tại Hoa Kỳ tác phẩm của freelancer chỉ là 'work made for hire' nếu thuộc loại hình luật định và có văn bản thỏa thuận; nếu không freelancer vẫn là chủ sở hữu và cần văn bản chuyển nhượng quyền (IP assignment). Ngoài ra, Điều 46 Luật SHTT yêu cầu hợp đồng chuyển nhượng lập thành văn bản.",
      "term": "Điều 39 Luật SHTT và Work Made for Hire"
    },
    {
      "id": "c2-80",
      "chapter": 2,
      "section": "2.2.6 - 2.2.7 Thời hạn bảo hộ và Đăng ký quyền tác giả",
      "difficulty": "co-ban",
      "question": "Theo mục 2.2.6 và 2.2.7, thời hạn bảo hộ quyền tác giả tại Hoa Kỳ đối với tác phẩm làm thuê (work made for hire) là bao lâu, và Điều 198a Luật SHTT Việt Nam (bổ sung năm 2022) quy định nguyên tắc gì để lý giải việc studio nên ghi rõ thông tin bản quyền trên màn hình khởi động và trang credits?",
      "options": [
        "50 năm từ khi công bố; Điều 198a quy định tác phẩm không ghi thông tin bản quyền sẽ bị mất quyền tác giả ngay lập tức",
        "75 năm từ khi sáng tạo; Điều 198a quy định ghi tên trên credits là thủ tục thay thế cho hợp đồng lao động",
        "Vô thời hạn nếu gia hạn mỗi 10 năm; Điều 198a miễn nộp án phí khi khởi kiện xâm phạm bản quyền",
        "95 năm từ khi công bố hoặc 120 năm từ khi sáng tạo (95/120 năm); Điều 198a đặt ra giả định về quyền tác giả rằng cá nhân, tổ chức được nêu tên theo cách thông thường trên tác phẩm được coi là chủ thể quyền nếu không có chứng cứ ngược lại"
      ],
      "answer": 3,
      "explanation": "Mục 2.2.6 nêu thời hạn theo luật Hoa Kỳ là 70 năm sau khi tác giả chết và 95/120 năm với tác phẩm làm thuê. Mục 2.2.7 nêu Điều 198a Luật SHTT (bổ sung năm 2022) đặt ra giả định về quyền tác giả: cá nhân, tổ chức được nêu tên theo cách thông thường trên tác phẩm được coi là chủ thể quyền nếu không có chứng cứ ngược lại, nên studio cần ghi rõ thông tin bản quyền trên màn hình khởi động, trang credits và website.",
      "term": "Giả định về quyền tác giả (Điều 198a)"
    },
    {
      "id": "c2-81",
      "chapter": 2,
      "section": "2.2.8c Phần mềm gian lận (cheat) và các vụ việc tiêu biểu",
      "difficulty": "tinh-huong",
      "question": "Một nhóm lập trình phát triển và bán công cụ gian lận (cheat) cho game bắn súng trực tuyến, lập luận rằng công cụ của họ chỉ đọc bộ nhớ và không bán lại tệp cài đặt game nên không thể bị kiện về sở hữu trí tuệ. Dựa trên vụ Bungie kiện AimJunkies (Destiny 2) tại mục 2.2.8c, nhận định nào chính xác?",
      "options": [
        "Nhóm lập trình đúng vì phần mềm cheat chỉ vi phạm quy tắc cộng đồng trong game chứ không liên quan đến quyền tác giả hay DMCA",
        "Hành vi làm và bán cheat có thể bị xử lý đồng thời theo nhiều cơ chế pháp lý: quy định chống vượt rào (DMCA, như phán quyết trọng tài buộc AimJunkies trả khoảng 4,3-4,4 triệu USD), quyền tác giả (bồi thẩm đoàn buộc bồi thường thêm 63.210 USD) và vi phạm hợp đồng (điều khoản sử dụng)",
        "Nhà phát hành chỉ có thể khởi kiện theo luật nhãn hiệu nếu tên công cụ cheat trùng với tên tựa game",
        "Tòa án liên bang chỉ cho phép xử lý hành vi bán cheat bằng trọng tài thương mại và bác bỏ mọi cáo buộc về quyền tác giả"
      ],
      "answer": 1,
      "explanation": "Ví dụ Bungie kiện AimJunkies (Destiny 2) tại mục 2.2.8c cho thấy phần tranh chấp DMCA (vượt rào biện pháp chống gian lận, chống truy cập) dẫn đến phán quyết trọng tài buộc AimJunkies trả khoảng 4,3-4,4 triệu USD (2/2023), còn phần quyền tác giả được bồi thẩm đoàn kết luận xâm phạm và buộc bồi thường thêm 63.210 USD (5/2024). Ý nghĩa: làm và bán cheat có thể bị xử lý đồng thời theo quyền tác giả, chống vượt rào và hợp đồng.",
      "term": "Vụ Bungie kiện AimJunkies (Destiny 2)"
    },
    {
      "id": "c2-82",
      "chapter": 2,
      "section": "2.2.9 Chế tài đối với hành vi xâm phạm quyền tác giả tại Việt Nam",
      "difficulty": "co-ban",
      "question": "Theo mục 2.2.9 về chế tài xâm phạm quyền tác giả tại Việt Nam, nhận định nào chính xác về bồi thường thiệt hại tinh thần, chi phí luật sư (Điều 205), hàng hóa sao chép lậu (Điều 213 khoản 4) và trách nhiệm hình sự của pháp nhân thương mại (Điều 225 khoản 4 BLHS)?",
      "options": [
        "Bồi thường thiệt hại tinh thần từ 10 đến 100 lần mức lương cơ sở và được yêu cầu thanh toán chi phí hợp lý thuê luật sư; hàng hóa sao chép lậu là bản sao sản xuất không được phép của chủ sở hữu quyền; pháp nhân thương mại cũng có thể bị truy cứu trách nhiệm hình sự (phạt tiền đến hàng tỷ đồng hoặc đình chỉ hoạt động có thời hạn)",
        "Bồi thường thiệt hại tinh thần cố định 50 triệu đồng và mỗi bên tự chịu chi phí luật sư; pháp nhân thương mại chỉ bị xử phạt hành chính chứ không bị truy cứu trách nhiệm hình sự",
        "Chỉ cá nhân mới bị áp dụng Điều 225 BLHS, còn pháp nhân thương mại được miễn trừ; hàng hóa sao chép lậu chỉ bao gồm đĩa vật lý mà không áp dụng cho bản sao số",
        "Tòa án không buộc bên vi phạm xin lỗi, cải chính công khai và chỉ cho phép yêu cầu bồi thường thiệt hại vật chất thực tế"
      ],
      "answer": 0,
      "explanation": "Mục 2.2.9 nêu rõ: theo Điều 205, bồi thường thiệt hại tinh thần từ 10 đến 100 lần mức lương cơ sở và chủ thể quyền có quyền yêu cầu bên vi phạm thanh toán chi phí hợp lý để thuê luật sư; theo Điều 213 khoản 4, 'hàng hóa sao chép lậu' là bản sao được sản xuất mà không được phép của chủ sở hữu quyền tác giả hoặc quyền liên quan; theo Điều 225 khoản 4 BLHS, pháp nhân thương mại cũng có thể bị truy cứu trách nhiệm hình sự với hình phạt chính là phạt tiền (đến hàng tỷ đồng) hoặc đình chỉ hoạt động có thời hạn.",
      "term": "Chế tài dân sự, hành chính và hình sự (Điều 205, 213, 225)"
    },
    {
      "id": "c2-83",
      "chapter": 2,
      "section": "2.3.1 Khái niệm và điều kiện bảo hộ bí mật kinh doanh",
      "difficulty": "co-ban",
      "question": "Theo Điều 85 Luật SHTT Việt Nam được dẫn tại mục 2.3.1b, nhóm đối tượng nào sau đây bị loại trừ KHÔNG được bảo hộ với danh nghĩa bí mật kinh doanh?",
      "options": [
        "Thuật toán ghép trận ẩn (MMR), công thức điều chỉnh độ khó động (DDA) và danh sách khách hàng VIP",
        "Lộ trình cập nhật nhân vật mới, ngân sách phát triển và điều khoản hợp đồng thương mại chưa công bố",
        "Bí mật về nhân thân, bí mật về quản lý nhà nước, bí mật về quốc phòng, an ninh và thông tin bí mật khác không liên quan đến kinh doanh",
        "Mã nguồn máy chủ chưa phát hành, công cụ nội bộ và ngưỡng cảnh báo hệ thống chống gian lận"
      ],
      "answer": 2,
      "explanation": "Mục 2.3.1b dẫn Điều 85 Luật SHTT quy định loại trừ các đối tượng không được bảo hộ với danh nghĩa bí mật kinh doanh gồm: bí mật về nhân thân, bí mật về quản lý nhà nước, bí mật về quốc phòng, an ninh và thông tin bí mật khác không liên quan đến kinh doanh.",
      "term": "Đối tượng không được bảo hộ BMKD (Điều 85)"
    },
    {
      "id": "c2-84",
      "chapter": 2,
      "section": "2.3.1 Khái niệm và điều kiện bảo hộ bí mật kinh doanh",
      "difficulty": "co-ban",
      "question": "Theo mục 2.3.1a, quyền đối với bí mật kinh doanh theo Điều 6 khoản 3 điểm c Luật SHTT Việt Nam được xác lập trên cơ sở nào, và Hiệp định TRIPS (Điều 39) gọi đối tượng này là gì?",
      "options": [
        "Xác lập qua việc nộp đơn thẩm định và cấp văn bằng tại Cục SHTT; TRIPS gọi là 'sáng chế không công bố'",
        "Xác lập tự động khi lưu dưới dạng văn bản có công chứng; TRIPS gọi là 'tác phẩm nội bộ'",
        "Xác lập sau 5 năm sử dụng liên tục trên thị trường; TRIPS gọi là 'dữ liệu độc quyền thương mại'",
        "Xác lập trên cơ sở có được một cách hợp pháp bí mật kinh doanh và thực hiện việc bảo mật bí mật kinh doanh đó (không đăng ký, không có văn bằng); TRIPS gọi là 'thông tin không được tiết lộ' (undisclosed information)"
      ],
      "answer": 3,
      "explanation": "Mục 2.3.1a nêu rõ theo Điều 6 khoản 3 điểm c Luật SHTT, quyền đối với bí mật kinh doanh được xác lập trên cơ sở có được một cách hợp pháp bí mật kinh doanh và thực hiện việc bảo mật bí mật kinh doanh đó (không có thủ tục đăng ký, không có văn bằng). Hiệp định TRIPS (Điều 39) gọi đối tượng này là 'thông tin không được tiết lộ' (undisclosed information).",
      "term": "Căn cứ xác lập BMKD (Điều 6 khoản 3 điểm c)"
    },
    {
      "id": "c2-85",
      "chapter": 2,
      "section": "2.3.1c So sánh chiến lược: bí mật kinh doanh - quyền tác giả - sáng chế",
      "difficulty": "van-dung",
      "question": "Theo mục 2.3.1c, ba điểm khác biệt chiến lược cốt lõi của bí mật kinh doanh khi so sánh với quyền tác giả và sáng chế là gì?",
      "options": [
        "Không công khai và không đăng ký (nhưng bị lộ có thể mất bảo hộ); không giới hạn thời hạn chừng nào còn giữ bí mật; và không chống được việc đối thủ tự nghiên cứu độc lập hoặc phân tích sản phẩm hợp pháp",
        "Bắt buộc đăng ký quốc tế; có thời hạn cố định 20 năm; và ngăn cấm tuyệt đối mọi đối thủ phát minh lại giải pháp tương tự",
        "Tự động bảo hộ cả khi công khai rộng rãi; chỉ áp dụng cho mã nguồn; và thời hạn kéo dài suốt đời tác giả cộng 50 năm",
        "Chỉ bảo vệ hình thức thể hiện nghệ thuật; phải công bố toàn bộ thuật toán sau 18 tháng; và chỉ có hiệu lực trong phạm vi một quốc gia đăng ký"
      ],
      "answer": 0,
      "explanation": "Mục 2.3.1c tóm tắt ba điểm khác biệt chiến lược của bí mật kinh doanh so với quyền tác giả và sáng chế: (1) không công khai, không đăng ký (ngược lại, bị lộ có thể mất bảo hộ); (2) không giới hạn thời hạn, tồn tại chừng nào còn giữ được bí mật; (3) không chống được tự nghiên cứu độc lập hoặc phân tích sản phẩm hợp pháp (khác với sáng chế).",
      "term": "Đặc điểm chiến lược của bí mật kinh doanh"
    },
    {
      "id": "c2-86",
      "chapter": 2,
      "section": "2.3.2 Sáu nhóm bí mật kinh doanh cốt lõi trong studio game",
      "difficulty": "co-ban",
      "question": "Trong các nhóm bí mật kinh doanh cốt lõi của studio game tại mục 2.3.2, thuật toán điều chỉnh độ khó động (Dynamic Difficulty Adjustment - DDA) có chức năng gì và lộ trình nội dung chưa công bố (unannounced roadmap) bao gồm những thông tin tiêu biểu nào?",
      "options": [
        "DDA là cơ chế mã hóa đường truyền mạng chống nghe lén; lộ trình chưa công bố chỉ gồm danh sách lỗi phần mềm đã sửa",
        "DDA là mô hình học máy hoặc heuristic phân tích hành vi, thời gian chơi, tỷ lệ thất bại để tăng giảm độ thử thách theo thời gian thực; lộ trình chưa công bố gồm thiết kế nhân vật mới, cốt truyện bản mở rộng, kế hoạch marketing, ngân sách và điều khoản hợp đồng đối tác",
        "DDA là thuật toán xếp hạng giải đấu eSports công khai; lộ trình chưa công bố là các bản vá lỗi bảo mật đã phát hành cho người chơi",
        "DDA là công cụ tự động nén đồ họa trên thiết bị di động; lộ trình chưa công bố chỉ gồm tệp cấu hình máy chủ công khai"
      ],
      "answer": 1,
      "explanation": "Mục 2.3.2 mô tả DDA (Dynamic Difficulty Adjustment) là mô hình học máy hoặc heuristic phân tích hành vi, thời gian chơi, tỷ lệ thất bại để tăng giảm độ thử thách theo thời gian thực; còn lộ trình nội dung chưa công bố (unannounced roadmap) gồm thiết kế nhân vật mới, cốt truyện bản mở rộng, kế hoạch marketing, ngân sách và điều khoản hợp đồng với đối tác.",
      "term": "Thuật toán DDA và lộ trình nội dung chưa công bố"
    },
    {
      "id": "c2-87",
      "chapter": 2,
      "section": "2.3.3a Hành vi xâm phạm bí mật kinh doanh",
      "difficulty": "van-dung",
      "question": "Theo Điều 127 Luật SHTT Việt Nam được trình bày tại mục 2.3.3a, hành vi nào sau đây cấu thành xâm phạm quyền đối với bí mật kinh doanh?",
      "options": [
        "Đội ngũ kỹ sư đối thủ tự nghiên cứu độc lập và xây dựng thuật toán ghép trận có hiệu quả tương đương mà không tiếp cận tài liệu của studio",
        "Một doanh nghiệp vô tình sử dụng thông tin mua từ bên thứ ba khi hoàn toàn không biết và không có nghĩa vụ phải biết thông tin đó bị thu thập bất hợp pháp",
        "Đối thủ xui khiến, mua chuộc hoặc lợi dụng lòng tin của nhân sự có nghĩa vụ bảo mật để thu thập thuật toán, hoặc tiếp cận bí mật kinh doanh bằng cách chống lại các biện pháp bảo mật của chủ sở hữu",
        "Chuyên gia bảo mật phân tích sản phẩm được phân phối hợp pháp trên thị trường khi không có thỏa thuận cấm phân tích với chủ sở hữu"
      ],
      "answer": 2,
      "explanation": "Theo Điều 127 Luật SHTT (mục 2.3.3a), hành vi xâm phạm BMKD gồm: tiếp cận, thu thập bằng cách chống lại biện pháp bảo mật; bộc lộ, sử dụng không được phép; vi phạm hợp đồng bảo mật hoặc lừa gạt, xui khiến, mua chuộc, ép buộc, dụ dỗ, lợi dụng lòng tin người có nghĩa vụ bảo mật; sử dụng, bộc lộ khi đã biết hoặc có nghĩa vụ phải biết bí mật thu được bất hợp pháp. Ba phương án còn lại là các trường hợp chủ sở hữu không có quyền cấm theo Điều 125 khoản 3.",
      "term": "Hành vi xâm phạm BMKD (Điều 127)"
    },
    {
      "id": "c2-88",
      "chapter": 2,
      "section": "2.3.1b & 2.3.4 Rủi ro khi nhân sự nghỉ việc (offboarding)",
      "difficulty": "tinh-huong",
      "question": "Khi một chuyên gia dữ liệu nghỉ việc tại studio, bộ phận vận hành chỉ vô hiệu hóa tài khoản email công ty nhưng quên thu hồi quyền truy cập kho Git, khóa SSH, VPN và token đám mây. Hai tháng sau, dữ liệu thuật toán bị tải trái phép. Theo mục 2.3.1b và 2.3.4, hệ lụy kép về kỹ thuật và pháp lý của sai sót này là gì?",
      "options": [
        "Chỉ là rủi ro kỹ thuật đơn thuần vì hợp đồng lao động cũ tự động bảo vệ mọi dữ liệu dù studio không áp dụng biện pháp kiểm soát truy cập",
        "Studio không bị ảnh hưởng về tư cách bí mật kinh doanh vì chỉ cần đóng dấu mật lên thư mục mã nguồn là đủ đáp ứng Điều 84 Luật SHTT",
        "Bộ phận IT chỉ cần xóa lịch sử đăng nhập để khôi phục tư cách bí mật kinh doanh trước khi khởi kiện",
        "Về kỹ thuật, lỗ hổng offboarding tạo cửa ngõ cho nhân sự cũ tiếp tục truy cập và đánh cắp tài sản lõi; về pháp lý, việc thiếu biện pháp bảo mật cần thiết có thể khiến studio mất tư cách được pháp luật bảo hộ bí mật kinh doanh theo điều kiện thứ ba của Điều 84 Luật SHTT"
      ],
      "answer": 3,
      "explanation": "Mục 2.3.4 chỉ rõ khi nhân sự rời đi, chỉ vô hiệu hóa email mà quên thu hồi quyền Git, khóa SSH, VPN, token đám mây, tài khoản dịch vụ là lỗ hổng nghiêm trọng. Kết hợp Lưu ý mục 2.3.1b (Điều 84 khoản 3): nếu studio không áp dụng biện pháp bảo mật cần thiết, khi thông tin bị lộ studio có thể mất luôn tư cách được pháp luật bảo hộ bí mật kinh doanh.",
      "term": "Lỗ hổng offboarding và điều kiện bảo mật hợp lý"
    },
    {
      "id": "c2-89",
      "chapter": 2,
      "section": "2.3.5b Nguyên tắc đặc quyền tối thiểu và Zero Trust",
      "difficulty": "tinh-huong",
      "question": "Một studio đang tái cấu trúc hệ thống phân quyền kho tài sản game theo nguyên tắc đặc quyền tối thiểu và Zero Trust tại mục 2.3.5b. Phương án phân quyền nào sau đây thể hiện đúng nguyên tắc này?",
      "options": [
        "Lập trình viên gameplay chỉ truy cập mã client, nhà khoa học dữ liệu chỉ truy cập đường ống dữ liệu, họa sĩ chỉ truy cập kho mỹ thuật; mọi truy cập đều được xác thực, cấp quyền theo ngữ cảnh và ghi nhật ký",
        "Cấp toàn quyền truy cập tất cả kho mã nguồn và dữ liệu cho mọi nhân sự chính thức sau khi đã ký NDA để tăng tốc độ phối hợp",
        "Chỉ yêu cầu xác thực một lần khi truy cập từ mạng văn phòng nội bộ vì mạng nội bộ mặc định là đáng tin cậy",
        "Cho phép toàn bộ nhóm kỹ thuật dùng chung một tài khoản quản trị kho dữ liệu để đơn giản hóa việc quản lý mật khẩu"
      ],
      "answer": 0,
      "explanation": "Mục 2.3.5b nêu rõ nguyên tắc đặc quyền tối thiểu và Zero Trust ('không mặc định tin tưởng, luôn xác minh'): không cấp toàn quyền toàn bộ dự án cho mọi nhân sự; lập trình viên gameplay chỉ truy cập mã client, nhà khoa học dữ liệu chỉ truy cập đường ống dữ liệu, họa sĩ chỉ truy cập kho mỹ thuật; mọi truy cập đều được xác thực, cấp quyền theo ngữ cảnh và ghi nhật ký.",
      "term": "Đặc quyền tối thiểu và Zero Trust trong studio game"
    },
    {
      "id": "c2-90",
      "chapter": 2,
      "section": "2.3.5c Áp dụng quy trình ứng phó cho tình huống kho Git bị công khai nhầm",
      "difficulty": "tinh-huong",
      "question": "Theo mục 2.3.5c, khi phát hiện kho Git nội bộ của studio đang bị để công khai nhầm (rò rỉ đang diễn ra, mỗi phút có thêm người tải), cách điều chỉnh thứ tự giữa bước cô lập và bước bảo toàn chứng cứ so với xử lý website phát tán bản lậu bên ngoài là gì?",
      "options": [
        "Bắt buộc phải giữ nguyên kho Git ở chế độ công khai ít nhất 24 giờ để thu thập đủ bằng chứng rồi mới đóng quyền truy cập",
        "Có thể thực hiện cô lập khẩn cấp song song hoặc ngay trước khi thu thập đầy đủ chứng cứ để chặn thiệt hại lan rộng, với điều kiện bắt buộc là nhật ký hệ thống phải được giữ nguyên",
        "Xóa ngay toàn bộ kho Git kèm toàn bộ nhật ký truy cập để không lưu lại dấu vết sự cố trước khi báo cáo ban lãnh đạo",
        "Gửi thư yêu cầu chấm dứt vi phạm cho tất cả người đã tải mã nguồn trước khi chuyển kho Git về chế độ riêng tư"
      ],
      "answer": 1,
      "explanation": "Mục 2.3.5c phân biệt rõ: với rò rỉ đang diễn ra như kho Git công khai (mỗi phút có thêm người tải), việc cô lập khẩn cấp có thể thực hiện song song hoặc ngay trước khi thu thập đầy đủ chứng cứ để chặn thiệt hại lan rộng, với điều kiện nhật ký hệ thống được giữ nguyên; khác với hành vi vi phạm bên ngoài (website, ứng dụng lậu) vốn cần bảo toàn chứng cứ trước vì đối tượng có thể xóa dấu vết khi bị phát hiện.",
      "term": "Cô lập khẩn cấp và giữ nguyên nhật ký hệ thống"
    },
    {
      "id": "c2-91",
      "chapter": 2,
      "section": "2.4.1 Khái niệm, điều kiện bảo hộ và cơ chế xác lập nhãn hiệu",
      "difficulty": "co-ban",
      "question": "Theo Điều 95 Luật Sở hữu trí tuệ Việt Nam (mục 2.4.1c), ngoài việc không nộp phí gia hạn hoặc nhãn hiệu trở thành tên gọi thông thường, Giấy chứng nhận đăng ký nhãn hiệu của một tựa game có thể bị chấm dứt hiệu lực khi rơi vào trường hợp nào sau đây?",
      "options": [
        "Nhãn hiệu không được sử dụng trong 2 năm liên tục kể từ ngày nộp đơn dù có lý do chính đáng",
        "Chủ sở hữu nhãn hiệu thay đổi thiết kế giao diện người dùng trong phiên bản cập nhật mới của game",
        "Nhãn hiệu không được sử dụng trong 5 năm liên tục mà không có lý do chính đáng",
        "Nhãn hiệu không được đăng ký mở rộng ra thị trường quốc tế thông qua hệ thống Madrid trong vòng 3 năm"
      ],
      "answer": 2,
      "explanation": "Theo Điều 95 Luật SHTT (mục 2.4.1c), hiệu lực Giấy chứng nhận đăng ký nhãn hiệu bị chấm dứt khi không nộp phí gia hạn; nhãn hiệu không được sử dụng trong 5 năm liên tục mà không có lý do chính đáng; nhãn hiệu trở thành tên gọi thông thường của chính hàng hóa, dịch vụ đã đăng ký; hoặc chủ sở hữu không còn hoạt động kinh doanh mà không có người kế thừa.",
      "term": "Chấm dứt hiệu lực nhãn hiệu (Điều 95 Luật SHTT)"
    },
    {
      "id": "c2-92",
      "chapter": 2,
      "section": "2.4.1 Khái niệm, điều kiện bảo hộ và cơ chế xác lập nhãn hiệu",
      "difficulty": "co-ban",
      "question": "So sánh cơ chế xác lập quyền nhãn hiệu giữa Việt Nam và Hoa Kỳ theo mục 2.4.1b, nhận định nào sau đây là chính xác?",
      "options": [
        "Việt Nam áp dụng nguyên tắc nộp đơn đầu tiên (first-to-file) trừ nhãn hiệu nổi tiếng, còn tại Hoa Kỳ quyền có thể phát sinh từ việc sử dụng thực tế trong thương mại (common law) và đăng ký tại USPTO theo Đạo luật Lanham giúp mở rộng, tăng cường bảo hộ",
        "Cả Việt Nam và Hoa Kỳ đều chỉ công nhận quyền nhãn hiệu sau khi có quyết định cấp văn bằng đăng ký, không công nhận quyền phát sinh từ việc sử dụng thực tế",
        "Việt Nam xác lập quyền nhãn hiệu hoàn toàn dựa trên thời điểm phát hành game đầu tiên, còn Hoa Kỳ bắt buộc đăng ký qua hệ thống Madrid trước khi thương mại hóa",
        "Theo Điều 18 Hiệp định TRIPS, cả Việt Nam và Hoa Kỳ đều giới hạn thời hạn đăng ký nhãn hiệu tối đa là 7 năm và chỉ được gia hạn một lần duy nhất"
      ],
      "answer": 0,
      "explanation": "Mục 2.4.1b nêu rõ: Việt Nam xác lập quyền nhãn hiệu qua quyết định cấp văn bằng hoặc công nhận đăng ký quốc tế Madrid theo nguyên tắc nộp đơn đầu tiên (trừ nhãn hiệu nổi tiếng xác lập qua sử dụng). Tại Hoa Kỳ, quyền có thể phát sinh từ việc sử dụng thực tế trong thương mại (common law), còn đăng ký liên bang tại USPTO theo Đạo luật Lanham mở rộng và tăng cường bảo hộ. TRIPS Điều 18 quy định thời hạn mỗi lần không dưới 7 năm và gia hạn vô thời hạn.",
      "term": "Nguyên tắc nộp đơn đầu tiên (First-to-file) & Đạo luật Lanham"
    },
    {
      "id": "c2-93",
      "chapter": 2,
      "section": "2.4.3 Năm cấp độ khả năng phân biệt (học thuyết Abercrombie)",
      "difficulty": "van-dung",
      "question": "Theo các lưu ý về ranh giới giữa năm cấp độ của học thuyết Abercrombie tại mục 2.4.3, phát biểu nào sau đây phản ánh đúng bản chất pháp lý khi đánh giá tên một tựa game hoặc studio?",
      "options": [
        "Mọi tên ghép từ các từ có nghĩa như Ubisoft hay từ cổ nước ngoài như Eidos đều mặc nhiên thuộc cấp tự tạo và được cấp văn bằng bảo hộ ngay lập tức",
        "Một từ ngữ có cấp độ phân biệt cố định không đổi bất kể nó được gắn với loại hàng hóa, dịch vụ nào trên thị trường",
        "Cấp độ tự tạo đảm bảo đơn đăng ký nhãn hiệu được miễn bước thẩm định nội dung và không cần đối chiếu với các nhãn hiệu có trước",
        "Ranh giới giữa các cấp không phải lúc nào cũng rạch ròi (như tên ghép, từ cổ nước ngoài hay Space Invaders), và ngay cả dấu hiệu cấp tự tạo vẫn phải qua thẩm định hình thức, nội dung và đối chiếu với nhãn hiệu có trước"
      ],
      "answer": 3,
      "explanation": "Mục 2.4.3 lưu ý: cấp độ phân biệt phụ thuộc vào mối quan hệ với hàng hóa, dịch vụ cụ thể; các tên ghép (Ubisoft, BioWare), từ cổ nước ngoài (Eidos) hay Space Invaders có ranh giới không rạch ròi; và dấu hiệu cấp tự tạo không có nghĩa là được cấp bảo hộ ngay lập tức mà vẫn phải qua thẩm định hình thức, nội dung và đối chiếu với nhãn hiệu có trước.",
      "term": "Phổ khả năng phân biệt (Spectrum of Distinctiveness)"
    },
    {
      "id": "c2-94",
      "chapter": 2,
      "section": "2.4.3 Năm cấp độ khả năng phân biệt (học thuyết Abercrombie)",
      "difficulty": "co-ban",
      "question": "Liên hệ giữa học thuyết Abercrombie và Điều 74 khoản 2 Luật Sở hữu trí tuệ Việt Nam (mục 2.4.3), một dấu hiệu mang tính mô tả đặc tính, công dụng của sản phẩm game vẫn có thể được công nhận có khả năng phân biệt trong trường hợp nào?",
      "options": [
        "Khi chủ sở hữu nộp kèm mã nguồn và tài liệu thiết kế game chứng minh tính mới kỹ thuật của sản phẩm",
        "Khi dấu hiệu đó đã đạt được khả năng phân biệt thông qua quá trình sử dụng trước ngày nộp đơn (tương ứng khái niệm ý nghĩa thứ cấp)",
        "Khi dấu hiệu đó được thể hiện bằng ít nhất ba màu sắc khác nhau hoặc đi kèm ký hiệu thương mại TM",
        "Khi chủ sở hữu cam kết chỉ sử dụng dấu hiệu đó cho trò chơi trực tuyến miễn phí mà không thu phí tải xuống"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.4.3 (liên hệ Điều 74 khoản 2 Luật SHTT), dấu hiệu mang tính mô tả hàng hóa, dịch vụ bị coi là không có khả năng phân biệt, trừ trường hợp dấu hiệu đó đã đạt được khả năng phân biệt thông qua quá trình sử dụng trước ngày nộp đơn (tương ứng cấp mô tả và khái niệm ý nghĩa thứ cấp - secondary meaning).",
      "term": "Ý nghĩa thứ cấp (Secondary Meaning) & Điều 74 khoản 2 Luật SHTT"
    },
    {
      "id": "c2-95",
      "chapter": 2,
      "section": "2.4.4 Hành vi xâm phạm quyền đối với nhãn hiệu và cạnh tranh không lành mạnh",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 226 Bộ luật Hình sự (Tội xâm phạm quyền sở hữu công nghiệp) được trình bày tại mục 2.4.4, ngưỡng định lượng nào làm căn cứ truy cứu trách nhiệm hình sự ở khung cơ bản đối với hành vi cố ý làm hàng hóa giả mạo nhãn hiệu?",
      "options": [
        "Thu lợi bất chính từ 50 triệu đến dưới 100 triệu đồng, hoặc gây thiệt hại từ 100 triệu đến dưới 200 triệu đồng",
        "Thu lợi bất chính từ 50 triệu đến dưới 300 triệu đồng, áp dụng chung cho cả xâm phạm nhãn hiệu, sáng chế và bí mật kinh doanh",
        "Thu lợi bất chính từ 100 triệu đến dưới 300 triệu đồng, hoặc gây thiệt hại cho chủ sở hữu hay hàng hóa vi phạm trị giá từ 200 triệu đến dưới 500 triệu đồng",
        "Chỉ cần có hành vi đăng ký tên miền gây nhầm lẫn với nhãn hiệu game là đủ cấu thành tội phạm không cần xét mức thu lợi hay thiệt hại"
      ],
      "answer": 2,
      "explanation": "Mục 2.4.4 nêu rõ: khoản 1 Điều 226 BLHS chỉ áp dụng cho hành vi cố ý xâm phạm nhãn hiệu hoặc chỉ dẫn địa lý (hàng hóa giả mạo nhãn hiệu) khi thu lợi bất chính từ 100 triệu đến dưới 300 triệu đồng, hoặc gây thiệt hại / hàng hóa vi phạm trị giá từ 200 triệu đến dưới 500 triệu đồng (ngưỡng cao hơn Điều 225). Khung cơ bản là phạt tiền từ 50 triệu đến 500 triệu đồng hoặc cải tạo không giam giữ đến 3 năm.",
      "term": "Điều 226 Bộ luật Hình sự (Hàng hóa giả mạo nhãn hiệu)"
    },
    {
      "id": "c2-96",
      "chapter": 2,
      "section": "2.4.6 Quy trình bảo vệ thương hiệu",
      "difficulty": "co-ban",
      "question": "Theo Bảng phân loại Nice được đề cập tại bước Tra cứu (Clear) trong quy trình bảo vệ thương hiệu (mục 2.4.6), ba nhóm hàng hóa, dịch vụ thường gặp nhất đối với một dự án game có cả bản tải xuống, dịch vụ trực tuyến và sản phẩm đồ chơi vật lý là các nhóm nào?",
      "options": [
        "Nhóm 9 (phần mềm trò chơi tải xuống), Nhóm 41 (dịch vụ giải trí, trò chơi trực tuyến) và Nhóm 28 (đồ chơi, thiết bị trò chơi)",
        "Nhóm 5 (sản phẩm kỹ thuật số), Nhóm 35 (quảng cáo trực tuyến) và Nhóm 42 (lập trình máy tính thuần túy)",
        "Nhóm 9 (phần mềm trò chơi), Nhóm 16 (ấn phẩm in ấn) và Nhóm 38 (viễn thông)",
        "Nhóm 28 (đồ chơi vật lý), Nhóm 36 (thanh toán điện tử) và Nhóm 45 (dịch vụ pháp lý SHTT)"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.4.6 (bước 2 - Clear), các nhóm thường gặp với game theo Bảng phân loại Nice là Nhóm 9 (phần mềm trò chơi có thể tải xuống, phần mềm máy tính), Nhóm 41 (dịch vụ giải trí, cung cấp trò chơi trực tuyến) và Nhóm 28 (đồ chơi, thiết bị trò chơi) khi có sản phẩm vật lý.",
      "term": "Bảng phân loại Nice (Nhóm 9, 41, 28)"
    },
    {
      "id": "c2-97",
      "chapter": 2,
      "section": "2.4.6 Quy trình bảo vệ thương hiệu",
      "difficulty": "van-dung",
      "question": "Trong vòng đời an ninh thương hiệu năm bước (Create - Clear - Register - Monitor - Enforce) tại mục 2.4.6, ngoài việc nộp đơn đăng ký nhãn hiệu tại Việt Nam và các thị trường mục tiêu, studio cần thực hiện song song biện pháp phòng ngừa nào ngay tại bước 3 (Register) khi vừa chốt dự án?",
      "options": [
        "Công bố toàn bộ bản mô tả thuật toán máy chủ để xác lập ngày ưu tiên chống lại các đơn đăng ký sau",
        "Đăng ký sớm các tên miền chính (.com, .vn, .net...) và giữ chỗ tài khoản chính thức trên các nền tảng như Facebook, TikTok, YouTube, Discord",
        "Gửi thông báo gỡ bỏ theo DMCA đến tất cả các kho ứng dụng để chặn trước các từ khóa liên quan đến thể loại game",
        "Nộp đơn đăng ký kiểu dáng công nghiệp cho toàn bộ nhân vật phụ để thay thế cho việc giám sát mạng xã hội"
      ],
      "answer": 1,
      "explanation": "Tại bước 3 (Register - Đăng ký) của mục 2.4.6, studio nộp đơn đăng ký nhãn hiệu tại Việt Nam và các thị trường mục tiêu (có thể qua hệ thống Madrid), đồng thời đăng ký sớm tên miền chính (.com, .vn, .net...) và giữ chỗ tài khoản chính thức trên Facebook, TikTok, YouTube, Discord ngay khi chốt dự án để ngăn chặn mạo danh và chiếm giữ tên miền.",
      "term": "Vòng đời an ninh thương hiệu (Create-Clear-Register-Monitor-Enforce)"
    },
    {
      "id": "c2-98",
      "chapter": 2,
      "section": "2.4.7 Các vụ việc thực tiễn về nhãn hiệu",
      "difficulty": "tinh-huong",
      "question": "Một tập đoàn công nghệ phát triển game nhập vai trực tuyến (MMORPG) đặt tên gần trùng với nhãn hiệu đã đăng ký của một hãng game trực tuyến lâu năm, dẫn đến bị khởi kiện vì nguy cơ gây nhầm lẫn; sau đó dự án bị hủy vì lý do kinh doanh và hai bên đạt thỏa thuận hòa giải. Diễn biến này tương ứng với vụ việc thực tiễn nào tại mục 2.4.7 và kết quả hòa giải gồm cam kết gì?",
      "options": [
        "Vụ Xbox (2000-2001): bên bị kiện được giữ nguyên tên game và buộc bên nguyên đơn phải chuyển nhượng toàn bộ tên miền liên quan",
        "Vụ The Day Before (2023): tòa án Hoa Kỳ tuyên án phạt tiền nặng và buộc đóng cửa studio ngay sau khi trang Steam bị gỡ",
        "Vụ Monster Energy và Ubisoft (2020): tòa án tuyên Ubisoft vi phạm nhãn hiệu và buộc đổi tên game sang Immortals Fenyx Rising",
        "Vụ Mythica (2003-2004) giữa Mythic Entertainment và Microsoft: Microsoft cam kết không dùng tên Mythica cho game trực tuyến, rút đơn tại Hoa Kỳ và chuyển nhượng một số đơn quốc tế cùng tên miền liên quan, không bên nào thừa nhận vi phạm"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.4.7, tháng 12/2003 Mythic Entertainment kiện Microsoft vì tên MMORPG Mythica quá giống nhãn hiệu Mythic. Tháng 02/2004 Microsoft hủy dự án (tuyên bố vì lý do kinh doanh). Tháng 5/2004 hai bên hòa giải: Microsoft cam kết không dùng tên Mythica cho game trực tuyến, rút đơn tại Hoa Kỳ và chuyển nhượng cho Mythic một số đơn, đăng ký quốc tế cùng tên miền liên quan; không bên nào thừa nhận vi phạm.",
      "term": "Vụ việc nhãn hiệu Mythica (2003-2004)"
    },
    {
      "id": "c2-99",
      "chapter": 2,
      "section": "2.4.7 Các vụ việc thực tiễn về nhãn hiệu",
      "difficulty": "van-dung",
      "question": "Theo lưu ý phân tích cuối mục 2.4.7 về các vụ việc thực tiễn nhãn hiệu (Gods & Monsters và The Day Before), nhận định nào sau đây chỉ ra đúng sai sót phổ biến khi truyền thông tường thuật đơn giản hóa hai vụ việc này?",
      "options": [
        "Monster Energy chỉ nộp đơn phản đối (opposition) và Ubisoft phủ nhận việc đổi tên do tranh chấp; còn với The Day Before, đây là yêu cầu gỡ trên nền tảng Steam chứ không phải vụ khởi kiện tòa án và thông tin ban đầu chủ yếu do chính Fntastic tự công bố",
        "Cả hai vụ việc đều kết thúc bằng phán quyết cuối cùng của Tòa án Tối cao Hoa Kỳ xác lập án lệ bắt buộc cho toàn ngành game",
        "Cả Ubisoft và Fntastic đều thừa nhận hành vi cố ý xâm phạm nhãn hiệu và phải bồi thường hàng chục triệu USD theo phán quyết của TTAB",
        "Hội đồng TTAB đã chấp nhận đơn phản đối của Monster Energy đối với cả Ubisoft lẫn Glowstick Entertainment vì chữ Monster thuộc quyền độc quyền tuyệt đối"
      ],
      "answer": 0,
      "explanation": "Lưu ý cuối mục 2.4.7 nhấn mạnh: trong vụ Gods & Monsters, Monster Energy có nộp đơn phản đối nhưng quan hệ nhân quả với việc đổi tên chưa được xác nhận (Ubisoft phủ nhận); trong vụ The Day Before, đó là yêu cầu gỡ trên nền tảng Steam chứ không phải vụ kiện, nguồn tin chủ yếu từ tuyên bố của chính Fntastic và sau đó studio tự điều chỉnh lời giải thích. Ngoài ra, TTAB đã bác đơn của Monster Energy trong vụ Glowstick Entertainment (25/8/2023).",
      "term": "Phân biệt đơn phản đối nhãn hiệu, gỡ bỏ nền tảng và khởi kiện"
    },
    {
      "id": "c2-100",
      "chapter": 2,
      "section": "2.5.1 Khái niệm và điều kiện bảo hộ sáng chế",
      "difficulty": "co-ban",
      "question": "Theo Điều 58 Luật Sở hữu trí tuệ Việt Nam (mục 2.5.1b), ngoài điều kiện tính mới (Novelty), hai điều kiện còn lại để một giải pháp kỹ thuật trong game được cấp Bằng độc quyền sáng chế được hiểu chính xác như thế nào?",
      "options": [
        "Có giá trị nghệ thuật độc đáo (Artistic merit) và được cộng đồng game thủ bình chọn rộng rãi trên ít nhất hai nền tảng",
        "Đã được giữ bí mật tuyệt đối trên máy chủ trong ít nhất 5 năm và mang lại lợi nhuận thương mại tối thiểu theo quy định",
        "Có trình độ sáng tạo (không thể được tạo ra một cách dễ dàng đối với người có hiểu biết trung bình trong lĩnh vực) và có khả năng áp dụng công nghiệp (chế tạo, sản xuất hàng loạt hoặc áp dụng lặp đi lặp lại thu kết quả ổn định)",
        "Được viết bằng mã nguồn mở chuẩn hóa và có khả năng chạy tương thích trên mọi hệ máy chơi game hiện hành"
      ],
      "answer": 2,
      "explanation": "Theo Điều 58 Luật SHTT (mục 2.5.1b), Bằng độc quyền sáng chế đòi hỏi 3 điều kiện: (1) Tính mới (Điều 60); (2) Trình độ sáng tạo (không thể được tạo ra một cách dễ dàng đối với người có hiểu biết trung bình trong lĩnh vực kỹ thuật tương ứng); và (3) Khả năng áp dụng công nghiệp (có thể chế tạo, sản xuất hàng loạt hoặc áp dụng lặp đi lặp lại và thu được kết quả ổn định).",
      "term": "Trình độ sáng tạo & Khả năng áp dụng công nghiệp (Điều 58 Luật SHTT)"
    },
    {
      "id": "c2-101",
      "chapter": 2,
      "section": "2.5.1 Khái niệm và điều kiện bảo hộ sáng chế",
      "difficulty": "co-ban",
      "question": "Theo mục 2.5.1c về thời hạn, thủ tục và nghĩa vụ duy trì văn bằng sáng chế tại Việt Nam (cập nhật Luật 131/2025/QH15), phát biểu nào sau đây là chính xác?",
      "options": [
        "Sau khi được cấp Bằng độc quyền sáng chế, chủ sở hữu chỉ cần nộp lệ phí cấp bằng một lần duy nhất để hưởng trọn 20 năm bảo hộ",
        "Luật 131/2025/QH15 rút ngắn thời hạn thẩm định nội dung sáng chế từ 18 tháng xuống 12 tháng, bổ sung cơ chế thẩm định nhanh; và chủ văn bằng phải nộp phí duy trì hiệu lực hằng năm nếu không văn bằng tự động chấm dứt hiệu lực",
        "Luật 131/2025/QH15 kéo dài thời hạn bảo hộ Bằng độc quyền sáng chế lên 30 năm và Bằng độc quyền giải pháp hữu ích lên 15 năm kể từ ngày cấp",
        "Nếu không nộp phí duy trì hiệu lực hằng năm, Bằng độc quyền sáng chế vẫn còn hiệu lực nhưng bị chuyển thành bí mật kinh doanh bắt buộc"
      ],
      "answer": 1,
      "explanation": "Mục 2.5.1c nêu: chủ văn bằng sáng chế/giải pháp hữu ích phải nộp phí duy trì hiệu lực hằng năm, không nộp thì văn bằng tự động chấm dứt hiệu lực (Điều 94, 95). Về thủ tục, Luật 131/2025/QH15 rút ngắn thời hạn thẩm định nội dung sáng chế từ 18 xuống 12 tháng và bổ sung cơ chế thẩm định nhanh.",
      "term": "Phí duy trì hiệu lực & Thẩm định nội dung sáng chế (Luật 131/2025/QH15)"
    },
    {
      "id": "c2-102",
      "chapter": 2,
      "section": "2.5.1 Khái niệm và điều kiện bảo hộ sáng chế",
      "difficulty": "co-ban",
      "question": "Bản chất \"đánh đổi công khai\" (public disclosure trade-off) của hệ thống bằng độc quyền sáng chế được giải thích tại mục 2.5.1d có nội dung cốt lõi là gì?",
      "options": [
        "Chủ sở hữu được phép giữ kín hoàn toàn nguyên lý hoạt động của sáng chế trong suốt 20 năm và chỉ cần công bố tên gọi sản phẩm",
        "Chủ sở hữu phải công khai toàn bộ mã nguồn của trò chơi ngay tại thời điểm nộp đơn để cơ quan nhà nước kiểm định an toàn mạng",
        "Chủ sở hữu phải chuyển giao miễn phí quyền sử dụng sáng chế cho các trường đại học trong nước đổi lấy việc miễn thuế thu nhập doanh nghiệp",
        "Để nhận độc quyền trong thời hạn bảo hộ, người nộp đơn phải bộc lộ đầy đủ bản chất giải pháp trong bản mô tả đến mức người có trình độ trung bình trong lĩnh vực có thể thực hiện được; đơn được công bố công khai và sau khi hết hạn bất kỳ ai cũng có thể sử dụng"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.5.1d, để nhận độc quyền, người nộp đơn phải bộc lộ đầy đủ bản chất giải pháp trong bản mô tả đến mức người có trình độ trung bình trong lĩnh vực có thể thực hiện được. Đơn sáng chế được công bố công khai và sau khi hết hạn, bất kỳ ai cũng có thể sử dụng. Đây là điểm đối lập trực tiếp với bí mật kinh doanh.",
      "term": "Bản chất đánh đổi công khai của sáng chế"
    },
    {
      "id": "c2-103",
      "chapter": 2,
      "section": "2.5.3 So sánh ba trụ cột bảo vệ công nghệ",
      "difficulty": "co-ban",
      "question": "Theo bảng so sánh ba trụ cột bảo vệ công nghệ (quyền tác giả, sáng chế, bí mật kinh doanh) tại mục 2.5.3, ưu thế độc nhất nào của sáng chế mà hai cơ chế còn lại không có được?",
      "options": [
        "Ngăn chặn đối thủ triển khai cùng nguyên lý kỹ thuật được nêu trong yêu cầu bảo hộ, kể cả khi đối thủ viết lại mã bằng ngôn ngữ khác hoặc tự phát triển độc lập",
        "Tự động phát sinh ngay khi lập trình viên viết xong dòng mã mà không cần nộp đơn hay trải qua quy trình thẩm định",
        "Bảo vệ công nghệ vĩnh viễn không giới hạn thời gian và không cần công bố thông tin kỹ thuật ra công chúng",
        "Có hiệu lực bảo hộ tự động trên toàn cầu chỉ với một lần nộp đơn duy nhất tại quốc gia nơi studio đặt trụ sở"
      ],
      "answer": 0,
      "explanation": "Mục 2.5.3 chỉ rõ điểm mạnh riêng của sáng chế: đây là cơ chế duy nhất cho phép ngăn đối thủ ngay cả khi họ viết lại mã từ đầu (thiết kế phòng sạch) hay tự phát triển độc lập giải pháp đó, vì độc quyền gắn với nội dung giải pháp kỹ thuật nêu trong yêu cầu bảo hộ chứ không gắn với việc sao chép hay đánh cắp.",
      "term": "Độc quyền chống phát triển độc lập của sáng chế"
    },
    {
      "id": "c2-104",
      "chapter": 2,
      "section": "2.5.4a Sáng chế về cơ chế gameplay và logic AI",
      "difficulty": "van-dung",
      "question": "Khi phân tích bằng sáng chế Hoa Kỳ US 10,926,179 B2 về Hệ thống Nemesis của Warner Bros. tại mục 2.5.4a, nhận định nào sau đây là chính xác cả về nội dung kỹ thuật lẫn lưu ý pháp lý?",
      "options": [
        "Sáng chế bảo hộ độc quyền mọi hệ thống AI có nhân vật phản diện trong game trên toàn thế giới và chắc chắn hết hiệu lực vào đúng ngày 23/02/2041 theo phán quyết của tòa án",
        "Sáng chế chỉ bảo hộ phần thiết kế đồ họa 3D của các pháo đài trong Middle-earth: Shadow of Mordor và không liên quan đến hành vi NPC",
        "Sáng chế mô tả hệ thống NPC phản ứng với hành động người chơi và tiến hóa (thay đổi thông số, cấp bậc, ngoại hình, lời thoại, phòng thủ pháo đài) sau các sự kiện trong game; mốc hết hiệu lực năm 2036 trên Google Patents chỉ là ước tính chứ không phải kết luận pháp lý",
        "Sáng chế này đã bị tuyên vô hiệu theo án lệ Alice Corp. v. CLS Bank ngay sau khi nộp đơn vào năm 2016 vì liên quan đến phần mềm trò chơi"
      ],
      "answer": 2,
      "explanation": "Theo mục 2.5.4a, US 10,926,179 B2 (cấp 23/02/2021) của Warner Bros. mô tả hệ thống trong đó NPC phản ứng với hành động của người chơi, có thể tiến hóa (thay đổi thông số, cấp bậc, ngoại hình, lời thoại, phòng thủ pháo đài) sau các sự kiện trong game. Tài liệu cũng lưu ý rõ mốc hết hạn dự kiến năm 2036 theo Google Patents chỉ là ước tính, không phải kết luận pháp lý.",
      "term": "Hệ thống Nemesis (US 10,926,179 B2)"
    },
    {
      "id": "c2-105",
      "chapter": 2,
      "section": "2.5.4b Sáng chế phần cứng và kiểu dáng công nghiệp",
      "difficulty": "van-dung",
      "question": "Tại sao công nghệ tạo lực cản động trên nút cò (adaptive triggers) và bộ truyền động phản hồi rung (haptic feedback) trên tay cầm DualSense của PlayStation 5 lại đặc biệt phù hợp với cơ chế sáng chế, và kiểu dáng công nghiệp đóng vai trò gì bên cạnh sáng chế theo mục 2.5.4b?",
      "options": [
        "Vì phần cứng không thể bị tháo rời phân tích nên cần đăng ký sáng chế để tăng giá bán; còn kiểu dáng công nghiệp bảo hộ mã nhị phân firmware bên trong tay cầm",
        "Vì đây là giải pháp kỹ thuật phần cứng rõ ràng mà đối thủ có thể tháo rời phân tích nên khó giữ bí mật kinh doanh; còn kiểu dáng công nghiệp bổ trợ ở mặt thẩm mỹ cho hình dáng bên ngoài của tay cầm, phụ kiện (và theo luật mới là GUI, biểu tượng)",
        "Vì luật Việt Nam cấm bảo hộ phần cứng bằng bí mật kinh doanh; còn kiểu dáng công nghiệp tự động phát sinh không cần đăng ký để thay thế quyền tác giả",
        "Vì sáng chế phần cứng có thời hạn bảo hộ vĩnh viễn; còn kiểu dáng công nghiệp dùng để bảo hộ tên thương hiệu DualSense"
      ],
      "answer": 1,
      "explanation": "Mục 2.5.4b giải thích: các công nghệ tay cầm như adaptive triggers và haptic feedback là đối tượng điển hình phù hợp với sáng chế vì là giải pháp kỹ thuật phần cứng rõ ràng, đối thủ có thể tháo rời phân tích sản phẩm nên khó giữ bí mật. Kiểu dáng công nghiệp bổ trợ cho sáng chế ở mặt thẩm mỹ (hình dáng bên ngoài tay cầm, máy chơi game, phụ kiện và theo Luật 131/2025/QH15 là cả GUI, biểu tượng).",
      "term": "Sáng chế phần cứng & Kiểu dáng công nghiệp bổ trợ"
    },
    {
      "id": "c2-106",
      "chapter": 2,
      "section": "2.5.6 Lựa chọn chiến lược: sáng chế hay bí mật kinh doanh?",
      "difficulty": "tinh-huong",
      "question": "Một studio tầm trung tự phát triển kỹ thuật tối ưu kết xuất ánh sáng phía client (đối thủ có thể dịch ngược từ bản cài đặt), nhưng kỹ thuật này có vòng đời thương mại ước tính chỉ khoảng 2 năm trước khi thế hệ phần cứng đồ họa mới làm nó lỗi thời, trong khi ngân sách pháp lý của studio hạn chế. Theo mục 2.5.6, yếu tố chiến lược nào khiến studio nên cân nhắc kỹ trước khi nộp đơn sáng chế?",
      "options": [
        "Pháp luật quy định mọi kỹ thuật kết xuất đồ họa phía client đều thuộc đối tượng tuyệt đối không được bảo hộ sáng chế ở mọi quốc gia",
        "Nếu nộp đơn sáng chế, studio sẽ tự động mất quyền tác giả đối với toàn bộ mã nguồn của game engine",
        "Kỹ thuật phía client có thể giữ bí mật tuyệt đối vĩnh viễn chỉ bằng cách bật tính năng mã hóa đường truyền HTTPS",
        "Thời gian thẩm định sáng chế kéo dài có thể không đáng với vòng đời thương mại chỉ 2 đến 3 năm, đi kèm chi phí đăng ký cao và rủi ro bị loại trừ hoặc phải công khai bản mô tả"
      ],
      "answer": 3,
      "explanation": "Mục 2.5.6 nêu ngoài câu hỏi về khả năng dịch ngược, studio phải cân nhắc thêm: giải pháp có đủ điều kiện sáng chế không; vòng đời thương mại của công nghệ (nếu chỉ hữu ích 2-3 năm, thời gian thẩm định có thể không đáng); ngân sách; và nhu cầu dùng sáng chế để cấp phép, gọi vốn hoặc phòng thủ.",
      "term": "Yếu tố vòng đời công nghệ trong chiến lược sáng chế"
    },
    {
      "id": "c2-107",
      "chapter": 2,
      "section": "2.5.7 Tra cứu tự do hoạt động (Freedom to Operate - FTO)",
      "difficulty": "tinh-huong",
      "question": "Một studio Việt Nam chuẩn bị phát hành một tựa game ứng dụng công nghệ VR tự phát triển sang Hoa Kỳ, Nhật Bản và châu Âu. Giám đốc kỹ thuật cho rằng chỉ cần tra cứu xem giải pháp của mình có \"mới\" để nộp đơn sáng chế hay không là đủ. Theo mục 2.5.7, nhận định này thiếu sót ở điểm nào khi xét về tra cứu tự do hoạt động (FTO)?",
      "options": [
        "Tra cứu khả năng bảo hộ chỉ xem giải pháp có mới không, trong khi FTO tập trung vào rủi ro bị kiện xâm phạm sáng chế đang có hiệu lực của bên khác; do sáng chế có tính lãnh thổ, FTO phải làm riêng cho từng thị trường mục tiêu và xem cả các đơn đang chờ cấp",
        "FTO chỉ cần thực hiện một lần duy nhất tại Cục SHTT Việt Nam vì bằng sáng chế có hiệu lực thống nhất toàn cầu theo Công ước Berne",
        "FTO chỉ kiểm tra các bằng sáng chế đã hết hạn 20 năm để tận dụng công nghệ miễn phí, không cần quan tâm đến các đơn đang chờ cấp",
        "FTO là thủ tục bắt buộc của cơ quan hải quan nhằm kiểm tra giấy phép mã nguồn mở (SBOM) trước khi đưa game lên cửa hàng ứng dụng"
      ],
      "answer": 0,
      "explanation": "Theo mục 2.5.7, khác với tra cứu khả năng bảo hộ (xem giải pháp của mình có mới không), FTO tập trung vào rủi ro bị kiện xâm phạm bằng sáng chế đang có hiệu lực của bên khác. Do sáng chế có tính lãnh thổ, FTO phải thực hiện theo từng thị trường (Hoa Kỳ, Nhật Bản, châu Âu...) và phải xem cả các đơn đang chờ cấp có thể được cấp trong tương lai.",
      "term": "Tra cứu tự do hoạt động (FTO) theo lãnh thổ"
    },
    {
      "id": "c2-108",
      "chapter": 2,
      "section": "2.6.1 Tư duy quản trị: SHTT là tài sản doanh nghiệp liên phòng ban",
      "difficulty": "van-dung",
      "question": "Theo mô hình phối hợp ba trụ cột quản trị SHTT trong studio game tại mục 2.6.1 (Pháp lý - Kỹ thuật và an toàn thông tin - Kinh doanh), cách phân bổ trách nhiệm nào sau đây là đúng?",
      "options": [
        "Pháp lý lập danh mục thành phần phần mềm (SBOM) và cấu hình phân quyền Git; Kỹ thuật đàm phán cấp phép phim truyện; Kinh doanh thẩm định giấy phép middleware",
        "Pháp lý chịu trách nhiệm toàn bộ từ kiểm soát truy cập máy chủ đến phát hiện APK giả mạo vì SHTT là công việc thuần túy của bộ phận pháp chế",
        "Pháp lý chuẩn hóa hợp đồng, đăng ký văn bằng và thẩm định giấy phép middleware; Kỹ thuật và ATTT quản lý định danh, lập SBOM, bảo vệ nhánh mã chính và triển khai DLP; Kinh doanh tối ưu doanh thu, khai thác đa phương tiện và gia tăng định giá gọi vốn/M&A nhờ tài sản trí tuệ sạch",
        "Kỹ thuật và ATTT chịu trách nhiệm nộp đơn đăng ký nhãn hiệu quốc tế; Pháp lý thiết kế kiến trúc xác thực đa yếu tố; Kinh doanh thực hiện thu hồi khóa API khi rò rỉ"
      ],
      "answer": 2,
      "explanation": "Mục 2.6.1 khẳng định quan niệm SHTT chỉ là việc của pháp chế là sai lầm nguy hiểm và phân rõ 3 trụ cột: Pháp lý (hợp đồng, đăng ký văn bằng, thẩm định giấy phép tài nguyên/middleware); Kỹ thuật và ATTT (IAM/RBAC/MFA, SBOM, bảo vệ nhánh mã chính, cấm commit khóa bí mật, DLP, giám sát gỡ bỏ bản giả); Kinh doanh (tối ưu doanh thu, khai thác đa phương tiện, gia tăng định giá khi gọi vốn/M&A nhờ IP sạch).",
      "term": "Quản trị SHTT liên phòng ban (Ba trụ cột)"
    },
    {
      "id": "c2-109",
      "chapter": 2,
      "section": "2.6.2 Khung quản trị SHTT tám giai đoạn",
      "difficulty": "van-dung",
      "question": "Trong khung quản trị SHTT tám giai đoạn tại mục 2.6.2, nội dung trọng tâm của Giai đoạn 4 (Bảo vệ tích hợp ngay từ thiết kế) và Giai đoạn 8 (Kiểm toán định kỳ) lần lượt là gì?",
      "options": [
        "Giai đoạn 4 là lập danh mục IP ban đầu; Giai đoạn 8 là gửi thư cảnh báo và khởi kiện các trang web phát tán bản lậu",
        "Giai đoạn 4 là nộp đơn xác lập quyền sớm (nhãn hiệu, sáng chế trước khi công bố) kết hợp xây dựng kiến trúc ATTT ngay từ giai đoạn lập tài liệu thiết kế; Giai đoạn 8 là rà soát SBOM, nghĩa vụ tuân thủ giấy phép nguồn mở và thu hồi quyền truy cập của nhân sự đã nghỉ",
        "Giai đoạn 4 là rà soát hợp đồng với freelancer; Giai đoạn 8 là cài đặt công cụ tự động quét APK giả mạo trên kho ứng dụng",
        "Giai đoạn 4 là phân loại cơ chế bảo hộ cho từng tài sản; Giai đoạn 8 là tổ chức chiến dịch truyền thông chống thoái hóa nhãn hiệu"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.6.2, Giai đoạn 4 (Bảo vệ tích hợp ngay từ thiết kế) gồm nộp đơn xác lập quyền sớm kết hợp xây dựng kiến trúc an toàn thông tin ngay từ giai đoạn lập tài liệu thiết kế; Giai đoạn 8 (Kiểm toán định kỳ) gồm rà soát SBOM, nghĩa vụ tuân thủ giấy phép nguồn mở và thu hồi quyền truy cập của nhân sự đã nghỉ.",
      "term": "Khung quản trị SHTT tám giai đoạn (Giai đoạn 4 & 8)"
    },
    {
      "id": "c2-110",
      "chapter": 2,
      "section": "2.6.3 Quyền sở hữu và chuỗi cung ứng phần mềm",
      "difficulty": "tinh-huong",
      "question": "Một studio tại Việt Nam thuê một công ty gia công (outsourcing) ở nước ngoài thiết kế toàn bộ hệ thống nhân vật và âm thanh cho dự án game mới. Để phòng ngừa tối đa tranh chấp quyền sở hữu và rủi ro pháp lý từ tài nguyên bên thứ ba, hợp đồng với đối tác gia công cần bao gồm đầy đủ nhóm điều khoản nào theo mục 2.6.3a?",
      "options": [
        "Chỉ cần thỏa thuận miệng về phí gia công và nhận tệp hình ảnh, âm thanh đã nén cuối cùng là đủ vì người trả tiền mặc nhiên sở hữu toàn bộ quyền SHTT ở mọi quốc gia",
        "Chỉ cần yêu cầu đối tác ký cam kết bảo mật (NDA) sau khi dự án hoàn thành và không cần điều khoản về quyền tác giả hay tệp gốc",
        "Yêu cầu đối tác đăng ký bản quyền dưới tên của đối tác tại nước sở tại rồi cấp cho studio giấy phép sử dụng không độc quyền trong 1 năm",
        "Ký hợp đồng bằng văn bản có điều khoản chuyển giao quyền SHTT trước khi tiếp nhận sản phẩm, yêu cầu bàn giao tệp gốc (source files), cam kết không sử dụng tài nguyên vi phạm của bên thứ ba và có điều khoản bồi hoàn nếu vi phạm"
      ],
      "answer": 3,
      "explanation": "Mục 2.6.3a nêu rõ đối với cộng tác viên tự do và đối tác gia công: phải ký hợp đồng bằng văn bản có điều khoản chuyển giao quyền SHTT trước khi tiếp nhận sản phẩm; yêu cầu bàn giao tệp gốc (source files); cam kết không sử dụng tài nguyên vi phạm của bên thứ ba và bồi hoàn nếu vi phạm. Với đối tác nước ngoài, điều khoản rõ ràng càng quan trọng vì quy tắc mặc định từng nước khác nhau.",
      "term": "Hợp đồng gia công & Chuyển giao quyền SHTT"
    },
    {
      "id": "c2-111",
      "chapter": 2,
      "section": "2.6.3 Quyền sở hữu và chuỗi cung ứng phần mềm",
      "difficulty": "co-ban",
      "question": "Theo định nghĩa của NTIA (Bộ Thương mại Hoa Kỳ, 12/7/2021) được trích dẫn tại mục 2.6.3b, SBOM (Software Bill of Materials) là gì và phục vụ đồng thời hai mục tiêu nào trong quản trị dự án game?",
      "options": [
        "Là bản ghi chính thức chứa thông tin chi tiết và quan hệ chuỗi cung ứng của các thành phần dùng để xây dựng phần mềm; giúp đồng thời kiểm soát tuân thủ giấy phép và quản lý lỗ hổng bảo mật trong chuỗi cung ứng",
        "Là danh sách các tài khoản người chơi chi tiêu cao (whales) và lịch sử giao dịch nạp tiền; giúp tối ưu hóa doanh thu và chống rửa tiền trong game",
        "Là bản kê khai chi phí bản quyền âm nhạc và diễn viên lồng tiếng; giúp nộp thuế và đăng ký nhãn hiệu quốc tế nhanh hơn",
        "Là tệp cấu hình tường lửa máy chủ game; giúp ngăn chặn tấn công từ chối dịch vụ (DDoS) và phát hiện phần mềm gian lận phía client"
      ],
      "answer": 0,
      "explanation": "Mục 2.6.3b trích định nghĩa của NTIA (12/7/2021): SBOM là bản ghi chính thức chứa thông tin chi tiết và quan hệ chuỗi cung ứng của các thành phần được dùng để xây dựng phần mềm. SBOM giúp đồng thời hai việc: kiểm soát tuân thủ giấy phép và quản lý lỗ hổng bảo mật trong chuỗi cung ứng (khi một thư viện công bố lỗ hổng, biết ngay game nào bị ảnh hưởng).",
      "term": "SBOM (Software Bill of Materials)"
    },
    {
      "id": "c2-112",
      "chapter": 2,
      "section": "2.6.3 Quyền sở hữu và chuỗi cung ứng phần mềm",
      "difficulty": "tinh-huong",
      "question": "Một nhóm phát triển game thương mại mã đóng đang cân nhắc sử dụng một thư viện nguồn mở mang giấy phép LGPL hoặc GPL. Theo bảng phân loại và lưu ý về hướng dẫn của Free Software Foundation (FSF) tại mục 2.6.3b, cách hiểu nào sau đây là chính xác?",
      "options": [
        "Thư viện LGPL thuộc nhóm cho phép hoàn toàn như MIT nên không bao giờ yêu cầu công khai các sửa đổi trên chính thư viện đó",
        "Chỉ cần đặt chương trình viết riêng và thư viện GPL trong cùng một thư mục cài đặt (aggregate) thì toàn bộ game chắc chắn bị lan truyền GPL bất kể cách giao tiếp",
        "Với LGPL/MPL (copyleft yếu), cần công khai mã nguồn của chính thư viện và sửa đổi trên nó kèm kiến trúc liên kết phù hợp; còn ranh giới giữa tác phẩm kết hợp (combined work) và tập hợp độc lập (aggregate) với GPL phụ thuộc cách liên kết (tĩnh, động, chung không gian địa chỉ hay qua socket, dòng lệnh) và cuối cùng là câu hỏi pháp lý nên cần tham vấn pháp chế trước khi tích hợp",
        "Nếu tích hợp nhầm thư viện GPL vào lõi game rồi phân phối, hệ thống pháp luật tự động chuyển đổi toàn bộ mã nguồn game thành mã nguồn mở mà studio không thể lựa chọn gỡ bỏ hay thay thế"
      ],
      "answer": 2,
      "explanation": "Mục 2.6.3b nêu: LGPL/MPL (copyleft yếu) yêu cầu công khai mã nguồn của chính thư viện và các sửa đổi trên nó khi phân phối, đòi hỏi kiến trúc liên kết phù hợp. Với GPL, chương trình độc lập chỉ phân phối chung (aggregate) không bị ràng buộc, nhưng ranh giới với tác phẩm kết hợp phụ thuộc cách liên kết (tĩnh, động, chung không gian địa chỉ hay socket, dòng lệnh) và theo FSF đây cuối cùng là câu hỏi pháp lý do tòa án quyết định, cần tham vấn pháp chế.",
      "term": "Copyleft yếu (LGPL/MPL) & Ranh giới Combined Work vs Aggregate"
    },
    {
      "id": "c2-113",
      "chapter": 2,
      "section": "2.6.5 Quy trình ứng phó sự cố SHTT (sáu bước)",
      "difficulty": "van-dung",
      "question": "Theo mục 2.6.5, khi thực hiện Bước 2 (Bảo toàn chứng cứ số) đối với một sự cố xâm phạm bản quyền hoặc phát tán tệp cài đặt giả mạo có khả năng phải đưa ra tòa án tại Việt Nam, đội ngũ ứng phó cần đảm bảo các thao tác nào?",
      "options": [
        "Chỉ cần lưu một ảnh chụp màn hình cắt gọn không có mốc thời gian rồi lập tức yêu cầu quản trị viên mạng xóa nhật ký truy cập để tránh đầy bộ nhớ",
        "Chụp màn hình có thời gian, lưu tệp nhị phân vi phạm kèm giá trị băm (hash), ghi nhận địa chỉ mạng, định danh tài khoản, trích xuất nhật ký hệ thống, bảo đảm chuỗi lưu giữ chứng cứ (chain of custody) và cân nhắc lập vi bằng qua thừa phát lại",
        "Tấn công truy ngược vào máy chủ của đối tượng vi phạm để tự tải cơ sở dữ liệu khách hàng làm bằng chứng trước khi trình báo cơ quan công an",
        "Gửi tệp vi phạm lên diễn đàn cộng đồng để người chơi tự xác nhận độ xác thực thay vì lập chuỗi lưu giữ chứng cứ nội bộ"
      ],
      "answer": 1,
      "explanation": "Bước 2 tại mục 2.6.5 quy định rõ: chụp màn hình có thời gian, lưu tệp nhị phân vi phạm kèm giá trị băm (hash), ghi nhận địa chỉ mạng, định danh tài khoản đối tượng, trích xuất nhật ký hệ thống; bảo đảm chuỗi lưu giữ chứng cứ (chain of custody). Với vụ việc có thể đưa ra tòa tại Việt Nam, có thể cân nhắc lập vi bằng qua thừa phát lại.",
      "term": "Chuỗi lưu giữ chứng cứ (Chain of Custody) & Vi bằng thừa phát lại"
    },
    {
      "id": "c2-114",
      "chapter": 2,
      "section": "2.6.7 Chiến lược theo quy mô studio",
      "difficulty": "co-ban",
      "question": "Theo bảng chiến lược quản trị SHTT theo quy mô tại mục 2.6.7, điểm khác biệt trọng tâm giữa \"Studio quy mô trung bình\" và \"Nhà phát triển, nhà phát hành lớn\" là gì?",
      "options": [
        "Studio quy mô trung bình chỉ cần ký hợp đồng với cộng tác viên mà chưa cần quy trình nghỉ việc; còn nhà phát hành lớn không cần giám sát tên miền",
        "Cả hai quy mô đều không cần xây dựng danh mục sáng chế vì sáng chế không áp dụng cho ngành công nghiệp game",
        "Studio quy mô trung bình tập trung đăng ký nhãn hiệu quốc tế qua hệ thống Madrid; còn nhà phát hành lớn chỉ tập trung kiểm tra giấy phép tài nguyên tải từ mạng",
        "Studio quy mô trung bình tập trung vào danh mục IP tập trung, đánh giá an toàn nhà cung cấp, giám sát tên miền và quy trình nghỉ việc bài bản; còn nhà phát triển, nhà phát hành lớn tập trung vào danh mục sáng chế phòng thủ, đăng ký nhãn hiệu quốc tế (Madrid), hệ thống quét vi phạm toàn cầu và quản lý nhượng quyền đa phương tiện"
      ],
      "answer": 3,
      "explanation": "Bảng mục 2.6.7 phân rõ: Studio quy mô trung bình tập trung vào danh mục IP tập trung, quy trình đánh giá an toàn nhà cung cấp, giám sát tên miền và quy trình nghỉ việc bài bản; Nhà phát triển, nhà phát hành lớn tập trung vào danh mục sáng chế phòng thủ, đăng ký nhãn hiệu quốc tế (hệ thống Madrid), hệ thống quét vi phạm toàn cầu và quản lý các thỏa thuận chuyển thể, nhượng quyền đa phương tiện.",
      "term": "Chiến lược SHTT theo quy mô studio (Trung bình vs Lớn)"
    },
    {
      "id": "c2-115",
      "chapter": 2,
      "section": "2.6.8 Bảng tổng kết so sánh bốn cơ chế bảo vệ",
      "difficulty": "co-ban",
      "question": "Đối chiếu bảng tổng kết so sánh bốn cơ chế bảo vệ SHTT thường dùng trong game tại mục 2.6.8, nhận định nào sau đây mô tả ĐÚNG về mức độ chi phí, độ khó xác lập và phạm vi bảo hộ?",
      "options": [
        "Quyền tác giả có chi phí rất cao, độ khó xác lập rất khó và phạm vi bảo hộ hẹp theo từng nhóm hàng hóa, dịch vụ",
        "Bí mật kinh doanh bắt buộc phải đăng ký tại cơ quan nhà nước với mức độ phổ biến ít nhất trong ngành game",
        "Sáng chế có chi phí rất cao, độ khó xác lập rất khó, ít phổ biến trong game và phạm vi bảo hộ trung bình (theo yêu cầu bảo hộ, theo lãnh thổ); còn nhãn hiệu có phạm vi hẹp (theo nhóm hàng hóa, dịch vụ)",
        "Nhãn hiệu có phạm vi bảo hộ rất rộng (mọi tác phẩm sáng tạo) và độ khó xác lập dễ hơn quyền tác giả"
      ],
      "answer": 2,
      "explanation": "Theo bảng tổng kết mục 2.6.8: Sáng chế có chi phí rất cao, độ khó rất khó, mức độ phổ biến ít, phạm vi trung bình (theo yêu cầu bảo hộ, lãnh thổ); Nhãn hiệu có chi phí trung bình, độ khó trung bình, phạm vi hẹp (theo nhóm hàng hóa, dịch vụ); Quyền tác giả có chi phí thấp, dễ xác lập, rất thường xuyên, phạm vi rất rộng.",
      "term": "So sánh chi phí, độ khó và phạm vi bốn cơ chế SHTT"
    },
    {
      "id": "c2-116",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "tinh-huong",
      "question": "Trong hai án lệ tiêu biểu tại Hoa Kỳ là No Doubt v. Activision Publishing (2011) và Hart / Keller v. Electronic Arts (2013) được phân tích tại mục 2.6.9a, khi nhà phát hành lập luận rằng việc đưa hình ảnh người nổi tiếng vào game được Tu chính án thứ Nhất (tự do ngôn luận) bảo vệ, tòa án đã đánh giá như thế nào?",
      "options": [
        "Tòa án bác bỏ lập luận miễn trừ; trong vụ Hart và Keller, tòa áp dụng phép thử sử dụng mang tính biến đổi (transformative use test) và kết luận việc tái hiện gần như nguyên mẫu cầu thủ trong chính bối cảnh môn thể thao của họ không đủ tính biến đổi để được Tu chính án thứ Nhất bảo vệ",
        "Tòa án chấp nhận hoàn toàn lập luận Tu chính án thứ Nhất vì trò chơi điện tử là tác phẩm nghệ thuật tương tác nên luôn được miễn xin phép quyền hình ảnh cá nhân",
        "Tòa án cho rằng chỉ cần bỏ tên thật của cầu thủ nhưng giữ nguyên số áo, vóc dáng, quê quán và chỉ số thì tự động thỏa mãn phép thử sử dụng mang tính biến đổi",
        "Tòa án tuyên bố quyền hình ảnh cá nhân chỉ áp dụng cho phim điện ảnh và quảng cáo truyền hình, không áp dụng cho trò chơi điện tử thương mại"
      ],
      "answer": 0,
      "explanation": "Mục 2.6.9a nêu: trong No Doubt v. Activision (2011), tòa không chấp nhận lập luận Tu chính án thứ Nhất khi game cho phép điều khiển ban nhạc hát bài của nghệ sĩ khác vượt quá phạm vi cấp phép. Trong Hart và Keller v. EA (2013), tòa áp dụng phép thử sử dụng mang tính biến đổi (transformative use test) và kết luận việc tái hiện gần như nguyên mẫu cầu thủ trong chính môn thể thao của họ không đủ tính biến đổi; EA và CLC sau đó hòa giải 40 triệu USD.",
      "term": "Phép thử sử dụng mang tính biến đổi (Transformative Use Test)"
    },
    {
      "id": "c2-117",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "van-dung",
      "question": "Theo Điều 32 Bộ luật Dân sự 2015 của Việt Nam và kinh nghiệm đàm phán hợp đồng sử dụng hình ảnh người nổi tiếng tại mục 2.6.9a, nhận định nào sau đây là đầy đủ và chính xác nhất?",
      "options": [
        "Tại Việt Nam, studio được tự do dùng hình ảnh nghệ sĩ trong game thương mại không cần trả thù lao nếu nghệ sĩ đó đã công khai ảnh trên mạng xã hội",
        "Tại Việt Nam, việc sử dụng hình ảnh cá nhân về nguyên tắc phải được người đó đồng ý và sử dụng vì mục đích thương mại phải trả thù lao (trừ khi có thỏa thuận khác); khi đàm phán hợp đồng cần xác định rõ lãnh thổ, thời hạn, phạm vi sử dụng (game, quảng cáo, phái sinh), quyền thay đổi hình ảnh và quy định nghiệp đoàn nghệ sĩ (như SAG-AFTRA)",
        "Tại Hoa Kỳ, quyền hình ảnh cá nhân được điều chỉnh thống nhất bằng một đạo luật liên bang duy nhất và tự động chấm dứt ở mọi bang ngay khi cá nhân qua đời",
        "Khi ký hợp đồng dùng hình ảnh người nổi tiếng trong game, studio chỉ cần ghi rõ mức thù lao một lần mà không cần xác định phạm vi sử dụng trong quảng cáo hay sản phẩm phái sinh"
      ],
      "answer": 1,
      "explanation": "Mục 2.6.9a nêu rõ: ở Việt Nam (Điều 32 BLDS 2015), dùng hình ảnh cá nhân về nguyên tắc phải được đồng ý, dùng cho mục đích thương mại phải trả thù lao (trừ khi có thỏa thuận khác). Khi đàm phán hợp đồng dùng hình ảnh người nổi tiếng cần làm rõ: phạm vi lãnh thổ, thời hạn, phạm vi sử dụng (trong game, quảng cáo, phái sinh), quyền thay đổi hình ảnh và quy định nghiệp đoàn nghệ sĩ (như SAG-AFTRA tại Hoa Kỳ).",
      "term": "Điều 32 Bộ luật Dân sự 2015 & Hợp đồng quyền hình ảnh"
    },
    {
      "id": "c2-118",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "van-dung",
      "question": "So sánh hai vụ tranh chấp về điệu nhảy (emote) trong Fortnite được phân tích tại mục 2.6.9a là vụ Alfonso Ribeiro (2018-2019) và vụ Hanagami v. Epic Games (2023), điểm tiến triển pháp lý đáng chú ý nào được rút ra?",
      "options": [
        "Cả hai vụ việc đều bị Tòa phúc thẩm Khu vực 9 bác đơn ngay từ đầu vì mọi điệu nhảy trong trò chơi điện tử đều không thuộc đối tượng bảo hộ quyền tác giả",
        "Cục Bản quyền Hoa Kỳ đã cấp giấy chứng nhận đăng ký vũ đạo cho điệu Carlton của Ribeiro nhưng từ chối bảo hộ mọi tác phẩm vũ đạo ngắn dưới 1 phút",
        "Cả hai vụ việc đều được tòa án giải quyết theo luật quyền hình ảnh cá nhân cấp bang thay vì luật quyền tác giả liên bang",
        "Trong khi điệu Carlton của Ribeiro bị Cục Bản quyền Hoa Kỳ từ chối đăng ký vì là chuỗi động tác đơn giản (Ribeiro sau đó rút đơn), thì trong vụ Hanagami (2023) Tòa phúc thẩm Khu vực 9 đã hủy quyết định bác đơn cấp dưới, cho rằng một tác phẩm vũ đạo ngắn vẫn có thể được bảo hộ khi xem xét toàn bộ các yếu tố sáng tạo chứ không chỉ từng tư thế riêng lẻ"
      ],
      "answer": 3,
      "explanation": "Theo mục 2.6.9a, Cục Bản quyền Hoa Kỳ từ chối đăng ký điệu Carlton của Alfonso Ribeiro vì cho rằng đó là chuỗi động tác đơn giản, không đăng ký được như tác phẩm vũ đạo (tháng 3/2019 Ribeiro rút đơn). Ngược lại, năm 2023 trong vụ Hanagami v. Epic Games, Tòa phúc thẩm Khu vực 9 hủy quyết định bác đơn của tòa cấp dưới, cho rằng tác phẩm vũ đạo ngắn vẫn có thể được bảo hộ khi xem xét toàn bộ các yếu tố sáng tạo (không chỉ từng tư thế riêng lẻ).",
      "term": "Án lệ Hanagami v. Epic Games (2023) về tác phẩm vũ đạo"
    },
    {
      "id": "c2-119",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "tinh-huong",
      "question": "Một studio game thành lập tại Việt Nam sao chép mẫu hợp đồng lao động từ Hoa Kỳ có điều khoản \"tác giả từ bỏ hoàn toàn quyền nhân thân\" (waiver of moral rights) để thoải mái chỉnh sửa kịch bản, mã nguồn và không cần ghi tên tác giả trong các bản làm lại (remaster). Theo mục 2.6.9b, cách làm này có rủi ro gì tại Việt Nam và studio nên sửa hợp đồng như thế nào?",
      "options": [
        "Cách làm này hoàn toàn hợp lệ tại Việt Nam vì Điều 45 Luật SHTT cho phép chuyển nhượng và từ bỏ mọi quyền nhân thân khi có thỏa thuận trong hợp đồng lao động",
        "Cách làm này chỉ rủi ro đối với họa sĩ tự do nước ngoài, còn với nhân viên ký hợp đồng lao động toàn thời gian tại Việt Nam thì quyền nhân thân tự động chuyển sang công ty",
        "Pháp luật Việt Nam không có cơ chế từ bỏ quyền nhân thân (các quyền đặt tên, đứng tên, bảo vệ sự toàn vẹn được bảo hộ vô thời hạn và không chuyển nhượng); thay vào đó hợp đồng cần thỏa thuận cách thức nêu tên tác giả (credits), ghi nhận sự đồng ý bằng văn bản đối với việc sửa đổi, cải biên, làm tác phẩm phái sinh (Điều 20 khoản 2) và sửa chữa, nâng cấp chương trình máy tính (Điều 22 khoản 1)",
        "Studio chỉ cần nộp lệ phí đăng ký quyền tác giả tại Cục Bản quyền tác giả để tự động vô hiệu hóa quyền đứng tên và quyền bảo vệ sự toàn vẹn của nhân viên"
      ],
      "answer": 2,
      "explanation": "Mục 2.6.9b phân tích rõ sự khác biệt: thông luật (Hoa Kỳ, Anh) cho phép waiver of moral rights, còn pháp luật Việt Nam không có cơ chế tương đương (quyền đặt tên, đứng tên, bảo vệ sự toàn vẹn được bảo hộ vô thời hạn theo Điều 27 khoản 1 và không chuyển nhượng theo Điều 45 khoản 2). Do đó hợp đồng tại Việt Nam cần thỏa thuận cách thức nêu tên (credits), sự đồng ý bằng văn bản cho việc sửa đổi/cải biên/làm tác phẩm phái sinh (Điều 20 khoản 2) và sửa chữa/nâng cấp chương trình máy tính (Điều 22 khoản 1).",
      "term": "Quyền nhân thân (Moral Rights) & Thỏa thuận sửa đổi, cải biên"
    },
    {
      "id": "c2-120",
      "chapter": 2,
      "section": "2.6.9 Quyền hình ảnh cá nhân và quyền nhân thân của tác giả",
      "difficulty": "tinh-huong",
      "question": "Một nhà phát hành game muốn dùng công nghệ AI nhân bản giọng nói và hình thể (digital replica) của diễn viên lồng tiếng đã từng thu âm cho phần trước để tạo hàng loạt lời thoại mới trong bản mở rộng mà không thông báo lại. Nhìn từ kết quả cuộc đình công của nghiệp đoàn diễn viên trò chơi điện tử SAG-AFTRA (2024-2025) tại mục 2.6.9b, nguyên tắc cốt lõi nào đã được xác lập đối với thực tiễn này?",
      "options": [
        "Thỏa thuận mới cho phép nhà phát hành tự do tạo bản sao kỹ thuật số bằng AI từ mọi bản thu âm cũ mà không cần sự đồng ý nếu dự án có ngân sách dưới 10 triệu USD",
        "Thỏa thuận mới (được 95,04% thành viên phê chuẩn ngày 09/7/2025) yêu cầu nhà sản xuất phải có sự đồng ý và công khai khi sử dụng bản sao kỹ thuật số (digital replica) do AI tạo ra từ giọng nói, hình thể của diễn viên, đồng thời cho phép diễn viên tạm ngừng sự đồng ý tạo nội dung mới trong thời gian đình công",
        "Thỏa thuận mới cấm tuyệt đối mọi ứng dụng AI trong ngành công nghiệp game trên toàn thế giới trong thời hạn 10 năm",
        "Thỏa thuận mới quy định bản sao kỹ thuật số do AI tạo ra thuộc phạm vi sáng chế phần cứng của nhà phát hành và không liên quan đến quyền giọng nói, hình ảnh của diễn viên"
      ],
      "answer": 1,
      "explanation": "Theo mục 2.6.9b, cuộc đình công của diễn viên trò chơi điện tử SAG-AFTRA (26/7/2024 đến 09/7/2025, 95,04% thành viên phê chuẩn thỏa thuận mới) yêu cầu nhà sản xuất phải có sự đồng ý và công khai khi sử dụng bản sao kỹ thuật số (digital replica) do AI tạo ra từ giọng nói, hình thể của diễn viên, và cho phép diễn viên tạm ngừng sự đồng ý tạo nội dung mới trong thời gian đình công.",
      "term": "Bản sao kỹ thuật số (Digital Replica) & Thỏa thuận SAG-AFTRA"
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
      "id": "c3-61",
      "chapter": 3,
      "section": "3.1.1 Khái niệm sao chép trái phép",
      "difficulty": "co-ban",
      "question": "Theo mục 3.1.1, mối quan hệ giữa thuật ngữ 'piracy' (sao chép trái phép) với các khái niệm pháp lý cụ thể được hiểu như thế nào?",
      "options": [
        "Piracy là thuật ngữ bao quát, không đồng nhất tuyệt đối với một khái niệm pháp lý đơn lẻ; tùy tình huống có thể cấu thành xâm phạm quyền tác giả, vi phạm EULA, lạm dụng tài khoản hoặc vô hiệu hóa biện pháp công nghệ bảo vệ",
        "Piracy trong mọi trường hợp chỉ đồng nhất duy nhất với hành vi xâm phạm quyền tác giả đối với mã nguồn chương trình máy tính",
        "Piracy chỉ áp dụng cho hành vi bán đĩa game vật lý không có bản quyền, không áp dụng cho phân phối số hay vi phạm điều khoản sử dụng",
        "Piracy là thuật ngữ kỹ thuật chỉ riêng việc dịch ngược mã máy, không xuất hiện trong văn bản pháp lý hay truyền thông"
      ],
      "answer": 0,
      "explanation": "Mục 3.1.1 nêu 'piracy' là thuật ngữ bao quát, không đồng nhất tuyệt đối với từng khái niệm pháp lý mà tùy tình huống và pháp luật áp dụng.",
      "term": "Piracy (Sao chép trái phép)"
    },
    {
      "id": "c3-62",
      "chapter": 3,
      "section": "3.1.1 Khái niệm sao chép trái phép",
      "difficulty": "co-ban",
      "question": "Theo Luật Sở hữu trí tuệ Việt Nam (sửa đổi gần nhất bởi Luật số 131/2025/QH15) trình bày ở mục 3.1.1, chương trình máy tính cùng với tên game và logo thường được bảo hộ dưới các hình thức nào?",
      "options": [
        "Chương trình máy tính được bảo hộ như sáng chế độc quyền; tên game và logo được bảo hộ như tác phẩm văn học",
        "Chương trình máy tính được bảo hộ như tác phẩm văn học (dù ở dạng mã nguồn hay mã máy theo khoản 1 Điều 22); tên game và logo thường được bảo hộ dưới dạng nhãn hiệu",
        "Chương trình máy tính chỉ được bảo hộ khi ở dạng mã nguồn; tên game và logo được bảo hộ như sưu tập dữ liệu",
        "Cả chương trình máy tính, tên game và logo đều chỉ được bảo hộ thông qua hợp đồng EULA mà không thuộc phạm vi Luật Sở hữu trí tuệ"
      ],
      "answer": 1,
      "explanation": "Khoản 1 Điều 22 Luật SHTT bảo hộ chương trình máy tính như tác phẩm văn học (cả mã nguồn và mã máy), còn tên game và logo thường được bảo hộ dưới dạng nhãn hiệu.",
      "term": "Bảo hộ chương trình máy tính và nhãn hiệu"
    },
    {
      "id": "c3-63",
      "chapter": 3,
      "section": "3.1.2 Phân biệt sao chép, bẻ khóa và phân phối lậu",
      "difficulty": "tinh-huong",
      "question": "Trong một chuỗi phát tán game lậu: người A tạo tệp ảnh đĩa (ISO) từ đĩa game gốc để dùng trên máy khác; người B chỉnh sửa tệp thực thi để bỏ bước kiểm tra đĩa gốc; người C đăng tải bản đã chỉnh sửa lên mạng torrent. Theo mục 3.1.2, hành vi của A, B, C lần lượt tương ứng với khái niệm nào?",
      "options": [
        "A: Bẻ khóa; B: Sao chép trái phép; C: Phân phối lậu",
        "A: Phân phối lậu; B: Bẻ khóa; C: Sao chép trái phép",
        "A: Sao chép trái phép; B: Bẻ khóa; C: Phân phối lậu",
        "A: Sao chép trái phép; B: Phân phối lậu; C: Bẻ khóa"
      ],
      "answer": 2,
      "explanation": "Mục 3.1.2 phân tách rõ ba khâu: tạo ảnh đĩa ISO là sao chép trái phép, sửa tệp thực thi bỏ kiểm tra là bẻ khóa, đăng lên torrent là phân phối lậu.",
      "term": "Chuỗi sao chép - bẻ khóa - phân phối lậu"
    },
    {
      "id": "c3-64",
      "chapter": 3,
      "section": "3.2.7 Chia sẻ tài khoản và lạm dụng license",
      "difficulty": "co-ban",
      "question": "Theo mục 3.2.7, nhóm biện pháp nào sau đây liên quan trực tiếp đến việc ngăn chặn hành vi chia sẻ tài khoản, thuê/bán tài khoản và lạm dụng chế độ ngoại tuyến?",
      "options": [
        "Đóng gói tệp .pak, chèn thủy vân vào texture và nén mã bằng UPX",
        "Chỉ sử dụng hàm băm CRC để kiểm tra tệp cài đặt ở máy người chơi",
        "Mã hóa ổ đĩa cứng của người chơi bằng khóa đối xứng cố định",
        "Áp dụng account-based license, giới hạn số thiết bị và phiên đồng thời, phát hiện bất thường đăng nhập và xác thực đa yếu tố"
      ],
      "answer": 3,
      "explanation": "Mục 3.2.7 chỉ rõ bốn biện pháp liên quan gồm account-based license, giới hạn số thiết bị và phiên đồng thời, phát hiện bất thường đăng nhập và xác thực đa yếu tố.",
      "term": "Kiểm soát lạm dụng tài khoản"
    },
    {
      "id": "c3-65",
      "chapter": 3,
      "section": "3.2.7 Chia sẻ tài khoản và lạm dụng license",
      "difficulty": "tinh-huong",
      "question": "Một cửa hàng trực tuyến kinh doanh dịch vụ cho thuê tài khoản đã mua sẵn game để hàng chục khách hàng đăng nhập và chuyển sang chế độ ngoại tuyến chơi cùng lúc. Nhận định nào phản ánh đúng bản chất và rủi ro của hành vi này theo mục 3.2.7?",
      "options": [
        "Hành vi này không đòi hỏi bẻ khóa kỹ thuật nhưng vẫn gây thất thoát doanh thu và kéo theo rủi ro an ninh như lộ mật khẩu, chiếm đoạt tài khoản",
        "Hành vi này bắt buộc phải dịch ngược và sửa đổi tệp thực thi của game thì mới thực hiện được",
        "Hành vi này hoàn toàn hợp lệ vì tài khoản ban đầu đã thanh toán tiền mua bản quyền game",
        "Hành vi này chỉ ảnh hưởng đến hiệu năng máy chủ mà không gây rủi ro an ninh cho người tham gia"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.2.7, chia sẻ/thuê tài khoản và lạm dụng chế độ offline thường không cần bẻ khóa kỹ thuật nhưng vẫn thất thoát doanh thu và gây rủi ro lộ mật khẩu, chiếm đoạt tài khoản.",
      "term": "Thuê/bán tài khoản và lạm dụng chế độ offline"
    },
    {
      "id": "c3-66",
      "chapter": 3,
      "section": "3.2.9 Game nhái (clone)",
      "difficulty": "van-dung",
      "question": "Theo Điều 15 Luật Sở hữu trí tuệ (văn bản hợp nhất 2026) và án lệ Tetris - Xio (2012) được nêu tại mục 3.2.9 và 3.2.11, nguyên tắc phân định ranh giới bảo hộ quyền tác giả đối với game nhái là gì?",
      "options": [
        "Quyền tác giả bảo hộ cả ý tưởng lẫn luật chơi tự thân ngay cả khi cách thể hiện hoàn toàn khác biệt",
        "Quyền tác giả không bảo hộ ý tưởng, quy trình, hệ thống, phương pháp hoạt động hay luật chơi tự thân, nhưng có thể bảo hộ cách thể hiện cụ thể (đồ họa, bố cục, nhân vật, âm thanh)",
        "Luật Sở hữu trí tuệ Việt Nam liệt kê cụ thể khái niệm 'luật chơi' trong Điều 15 như một đối tượng được bảo hộ độc quyền",
        "Mọi trò chơi có giao diện giống nhau đều chỉ được xử lý bằng quyền sở hữu công nghiệp chứ không thuộc quyền tác giả"
      ],
      "answer": 1,
      "explanation": "Khoản 3, 4 Điều 15 Luật SHTT loại trừ ý tưởng, quy trình, phương pháp hoạt động khỏi bảo hộ quyền tác giả; quyền tác giả bảo hộ cách thể hiện cụ thể.",
      "term": "Ranh giới ý tưởng và cách thể hiện"
    },
    {
      "id": "c3-67",
      "chapter": 3,
      "section": "3.2.10 Sửa và đóng gói lại APK (APK mod)",
      "difficulty": "van-dung",
      "question": "Theo cơ chế kiểm tra chữ ký ứng dụng của hệ điều hành Android nêu tại mục 3.2.10, vì sao người dùng không thể cài đè một bản APK mod như bản cập nhật lên trên ứng dụng gốc đã cài?",
      "options": [
        "Vì hệ điều hành Android cấm mọi tệp APK không tải từ Google Play thực hiện thao tác cập nhật",
        "Vì bản APK mod luôn có dung lượng lớn hơn giới hạn cập nhật của hệ điều hành Android",
        "Vì Android chỉ chấp nhận bản cập nhật khi chữ ký khớp với ứng dụng đã cài (cùng khóa ký hoặc khóa mới thuộc chuỗi xoay khóa hợp lệ theo lược đồ v3), trong khi người sửa không có khóa ký của nhà phát triển",
        "Vì tệp APK mod không thể ký lại bằng bất kỳ khóa nào sau khi đã giải nén và đóng gói lại"
      ],
      "answer": 2,
      "explanation": "Android yêu cầu chữ ký bản cập nhật khớp với ứng dụng đã cài (cùng khóa hoặc thuộc signing lineage theo lược đồ v3); người mod không có khóa gốc nên phải gỡ bản gốc trước.",
      "term": "Signing lineage và chữ ký APK"
    },
    {
      "id": "c3-68",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp các hình thức sao chép và bẻ khóa tại mục 3.2.11, công cụ tạo khóa kích hoạt trái phép (Keygen) nhắm vào thành phần nào của game và gắn với nhóm biện pháp bảo vệ nào?",
      "options": [
        "Nhắm vào kênh phân phối; gắn với thủy vân số (3.4.5) và biện pháp pháp lý",
        "Nhắm vào chuỗi tin cậy của console; gắn với bảo vệ phần cứng (3.4.8)",
        "Nhắm vào tài nguyên nội dung; gắn với bảo vệ tài sản nội dung (3.4.5)",
        "Nhắm vào thuật toán kiểm tra khóa (có cần dịch ngược); gắn với ký license (3.4.2) và kiểm soát quyền sử dụng (3.4.6)"
      ],
      "answer": 3,
      "explanation": "Bảng mục 3.2.11 xác định Keygen nhắm vào thuật toán kiểm tra khóa, cần dịch ngược, và liên quan đến ký license (3.4.2) cùng kiểm soát quyền sử dụng (3.4.6).",
      "term": "Keygen"
    },
    {
      "id": "c3-69",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp mục 3.2.11, hai hình thức 'Lạm dụng khóa hợp lệ' và 'Warez/Scene, P2P' (ở khâu phân phối) có điểm chung nào sau đây?",
      "options": [
        "Đều không đòi hỏi thực hiện dịch ngược ở khâu này và nhấn mạnh vào các biện pháp quản lý, pháp lý hoặc truy vết bên cạnh kỹ thuật",
        "Đều nhắm trực tiếp vào thuật toán kiểm tra bản quyền trong mã máy client",
        "Đều bắt buộc phải bẻ gãy chuỗi tin cậy phần cứng của thiết bị chơi game",
        "Đều chỉ xuất hiện trên nền tảng game di động Android dưới dạng APK mod"
      ],
      "answer": 0,
      "explanation": "Theo bảng 3.2.11, cả lạm dụng khóa hợp lệ và khâu phân phối Warez/Scene, P2P đều không cần dịch ngược và chủ yếu xử lý bằng biện pháp quản lý, pháp lý và watermark.",
      "term": "Warez/Scene và lạm dụng khóa hợp lệ"
    },
    {
      "id": "c3-70",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "co-ban",
      "question": "Theo bảng tổng hợp tại mục 3.2.11, nhóm hình thức 'Modchip, flash cart, jailbreak' nhắm trực tiếp vào thành phần nào của hệ thống game?",
      "options": [
        "Quy trình kinh doanh và kênh bán khóa bản quyền",
        "Chuỗi tin cậy của hệ máy console",
        "Giao thức mạng và logic xử lý trên máy chủ game",
        "Tài khoản người chơi và chế độ chơi ngoại tuyến"
      ],
      "answer": 1,
      "explanation": "Bảng 3.2.11 phân loại modchip, flash cart, jailbreak nhắm vào chuỗi tin cậy của console, cần dịch ngược và gắn với Code Signing (3.4.2) cùng bảo vệ phần cứng (3.4.8).",
      "term": "Modchip, flash cart, jailbreak"
    },
    {
      "id": "c3-71",
      "chapter": 3,
      "section": "3.2.11 Tổng hợp các hình thức sao chép và bẻ khóa",
      "difficulty": "van-dung",
      "question": "Các vụ kiện thực tế được nhắc đến ở phần Ghi nhớ mục 3.2.11 minh họa cho những nhóm vi phạm nào?",
      "options": [
        "Cả RomUniverse (2021), Yuzu (2024) và Blizzard - Scapegaming (2010) đều là các vụ kiện về game nhái (clone)",
        "RomUniverse (2021) và Yuzu (2024) là ví dụ về máy chủ lậu; Blizzard - Scapegaming (2010) là ví dụ về ROM và giả lập",
        "RomUniverse (2021) và Yuzu (2024, 2,4 triệu USD) liên quan đến trình giả lập và ROM; Blizzard - Scapegaming (2010, khoảng 88 triệu USD) liên quan đến máy chủ lậu",
        "Yuzu (2024) và Tetris - Xio (2012) đều là các vụ kiện liên quan đến sửa và đóng gói lại APK mod"
      ],
      "answer": 2,
      "explanation": "Phần Ghi nhớ mục 3.2.11 dẫn RomUniverse (2021) và Yuzu (2024) cho vấn đề giả lập/ROM, còn Blizzard - Scapegaming (2010) cho máy chủ lậu.",
      "term": "Án lệ thực tế về giả lập, ROM và máy chủ lậu"
    },
    {
      "id": "c3-72",
      "chapter": 3,
      "section": "3.3.1 Khái niệm dịch ngược",
      "difficulty": "co-ban",
      "question": "Theo mục 3.3.1, vì sao kết quả dịch ngược một tệp nhị phân chỉ là bản diễn giải của công cụ và người phân tích chứ không phải mã nguồn gốc?",
      "options": [
        "Vì mọi tệp nhị phân đều tự động xóa toàn bộ mã máy sau khi biên dịch xong",
        "Vì công cụ dịch ngược chỉ được phép đọc phần giao diện mà không đọc được phần mã lệnh",
        "Vì hệ điều hành luôn thay đổi toàn bộ thuật toán gốc trước khi lưu tệp thực thi",
        "Vì quá trình biên dịch làm mất mát nhiều thông tin như tên biến cục bộ, chú thích và cấu trúc mã ban đầu"
      ],
      "answer": 3,
      "explanation": "Mục 3.3.1 giải thích quá trình biên dịch làm mất tên biến cục bộ, chú thích và cấu trúc mã ban đầu, nên kết quả dịch ngược chỉ là bản diễn giải.",
      "term": "Mất mát thông tin khi biên dịch"
    },
    {
      "id": "c3-73",
      "chapter": 3,
      "section": "3.3 Dịch ngược - nền tảng kỹ thuật của bẻ khóa",
      "difficulty": "van-dung",
      "question": "Theo mục 3.3 và 3.3.1, mục đích chuyên môn chính khi người làm bảo vệ game học và hiểu về dịch ngược (reverse engineering) là gì?",
      "options": [
        "Đánh giá cơ chế bảo vệ của chính mình dưới góc nhìn kẻ tấn công để biết thông tin nào bị lộ, điểm kiểm tra nào dễ tìm thấy và dữ liệu nào client tự quyết định",
        "Tạo bản bẻ khóa của các game đối thủ để nghiên cứu doanh thu thị trường",
        "Thay thế hoàn toàn quy trình kiểm thử phần mềm và quản lý mã nguồn trong studio",
        "Chứng minh rằng mã máy native không bao giờ có thể bị phân tích bằng bất kỳ công cụ nào"
      ],
      "answer": 0,
      "explanation": "Mở đầu mục 3.3 nhấn mạnh người làm bảo vệ game hiểu dịch ngược để tự đánh giá điểm yếu của cơ chế bảo vệ dưới góc nhìn kẻ tấn công.",
      "term": "Vai trò phòng thủ của dịch ngược"
    },
    {
      "id": "c3-74",
      "chapter": 3,
      "section": "3.3.2 Phân tích tĩnh và phân tích động",
      "difficulty": "tinh-huong",
      "question": "Một kỹ sư kiểm thử bảo mật sử dụng công cụ phân tích tĩnh (đọc danh sách hàm, chuỗi ký tự, mã giả) lên tệp thực thi game nhưng không thấy logic kiểm tra bản quyền vì tệp đã bị nén/mã hóa (packing) và chỉ giải nén khi chạy. Theo mục 3.3.2, nhận định nào là đúng?",
      "options": [
        "Phân tích tĩnh không thể xem được các nhánh mã hiếm khi chạy nên không phù hợp với mọi tệp thực thi",
        "Đây là nhược điểm cố hữu của phân tích tĩnh đối với mã bị làm rối, packing hoặc giá trị chỉ xác định lúc chạy; trong thực tế cần kết hợp cả phân tích tĩnh và phân tích động",
        "Kỹ sư nên tiếp tục chỉ dùng phân tích tĩnh vì phân tích động không thể quan sát dữ liệu sau khi giải nén",
        "Việc phân tích tĩnh không thấy mã kiểm tra chứng tỏ trò chơi đã đạt mức chống dịch ngược tuyệt đối"
      ],
      "answer": 1,
      "explanation": "Mục 3.3.2 chỉ rõ phân tích tĩnh khó xử lý mã bị làm rối, packing chỉ giải ra lúc chạy và giá trị động, nên thực tế luôn kết hợp phân tích tĩnh và phân tích động.",
      "term": "Kết hợp phân tích tĩnh và phân tích động"
    },
    {
      "id": "c3-75",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "co-ban",
      "question": "Theo khoản 10b và 10c Điều 4 Luật Sở hữu trí tuệ Việt Nam (văn bản hợp nhất 2026) nêu tại mục 3.3.7 a), 'biện pháp công nghệ hữu hiệu' là gì?",
      "options": [
        "Mọi phần mềm diệt virus được cài đặt mặc định trên máy tính của người chơi",
        "Chỉ các thiết bị phần cứng gắn ngoài được nhà nước cấp phép lưu hành riêng cho ngành game",
        "Biện pháp mà chủ thể quyền kiểm soát việc sử dụng tác phẩm thông qua ứng dụng kiểm soát truy cập, quy trình bảo vệ hoặc cơ chế kiểm soát sao chép",
        "Điều khoản hợp đồng bằng văn bản yêu cầu người chơi không được chia sẻ tài khoản"
      ],
      "answer": 2,
      "explanation": "Khoản 10c Điều 4 Luật SHTT định nghĩa biện pháp công nghệ hữu hiệu là biện pháp kiểm soát việc sử dụng tác phẩm qua kiểm soát truy cập, quy trình bảo vệ hoặc kiểm soát sao chép.",
      "term": "Biện pháp công nghệ hữu hiệu"
    },
    {
      "id": "c3-76",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "van-dung",
      "question": "Theo khoản 4 và khoản 5 Điều 28 Luật Sở hữu trí tuệ Việt Nam (văn bản hợp nhất 2026) trình bày tại mục 3.3.7 a), hành vi nào sau đây có thể bị coi là xâm phạm quyền tác giả?",
      "options": [
        "Người sử dụng hợp pháp tạo một bản sao dự phòng cho cá nhân và không chuyển giao cho người khác",
        "Chủ thể quyền áp dụng biện pháp công nghệ bảo vệ quyền và gắn thông tin quản lý quyền vào phần mềm",
        "Tự kiểm thử an ninh và dịch ngược phần mềm do chính công ty mình sở hữu để rà soát lỗ hổng",
        "Cố ý vô hiệu hóa biện pháp công nghệ hữu hiệu để xâm phạm, hoặc sản xuất, phân phối, chào bán, cho thuê vì mục đích thương mại các thiết bị, linh kiện, dịch vụ nhằm vô hiệu hóa biện pháp đó (như phát hành crack, bán modchip)"
      ],
      "answer": 3,
      "explanation": "Khoản 4 và 5 Điều 28 Luật SHTT quy định hành vi vô hiệu hóa biện pháp công nghệ hữu hiệu và thương mại hóa công cụ/dịch vụ vô hiệu hóa (crack, modchip) là xâm phạm quyền tác giả.",
      "term": "Xâm phạm biện pháp công nghệ bảo vệ quyền"
    },
    {
      "id": "c3-77",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "tinh-huong",
      "question": "Một nhóm lập trình tại Việt Nam tự ý dịch ngược game thương mại của công ty khác mà không có sự đồng ý, với lập luận rằng pháp luật Việt Nam có điều khoản riêng cho phép dịch ngược để tạo tương thích giống hệt Liên minh châu Âu. Nhận định nào chính xác theo mục 3.3.7 a)?",
      "options": [
        "Lập luận này không chính xác: văn bản hợp nhất Luật SHTT Việt Nam (2026) không có điều khoản riêng nêu rõ ngoại lệ cho phép dịch ngược vì mục đích tương thích như pháp luật châu Âu, nên cần thực hiện thận trọng trong khuôn khổ được phép",
        "Lập luận này hoàn toàn chính xác vì Điều 6 Chỉ thị 2009/24/EC được áp dụng trực tiếp làm luật nội địa tại Việt Nam",
        "Lập luận này chính xác miễn là nhóm lập trình không công bố mã nguồn dịch ngược ra bên ngoài",
        "Pháp luật Việt Nam cấm tuyệt đối mọi hoạt động dịch ngược kể cả với phần mềm của chính mình"
      ],
      "answer": 0,
      "explanation": "Mục 3.3.7 a) lưu ý Luật SHTT Việt Nam không có điều khoản riêng cho ngoại lệ dịch ngược tương thích như EU, nên cần tuân thủ khuôn khổ được phép.",
      "term": "Khung pháp lý dịch ngược tại Việt Nam"
    },
    {
      "id": "c3-78",
      "chapter": 3,
      "section": "3.3.7 Khía cạnh pháp lý và đạo đức của dịch ngược",
      "difficulty": "van-dung",
      "question": "Theo kinh nghiệm pháp lý của Liên minh châu Âu tại mục 3.3.7 b) (Chỉ thị 2009/24/EC), Điều 8 của Chỉ thị quy định như thế nào đối với các điều khoản hợp đồng (EULA) ngăn cấm ngoại lệ dịch ngược tương thích tại Điều 6?",
      "options": [
        "Điều khoản hợp đồng luôn có hiệu lực cao hơn Điều 6 và người dùng bắt buộc phải tuân theo",
        "Điều khoản hợp đồng trái với Điều 6 (hoặc trái với các ngoại lệ tại khoản 2, 3 Điều 5) bị vô hiệu",
        "Điều khoản hợp đồng chỉ bị vô hiệu nếu người dịch ngược đã trả thêm phí bản quyền tương thích",
        "Điều 8 cho phép chủ sở hữu hủy bỏ quyền sử dụng hợp pháp nếu người dùng viện dẫn Điều 6"
      ],
      "answer": 1,
      "explanation": "Mục 3.3.7 b) nêu rõ theo Điều 8 Chỉ thị 2009/24/EC, điều khoản hợp đồng trái với Điều 6 hoặc khoản 2, 3 Điều 5 bị vô hiệu.",
      "term": "Chỉ thị 2009/24/EC (Điều 6 và Điều 8)"
    },
    {
      "id": "c3-79",
      "chapter": 3,
      "section": "3.4.1 Tổng quan về bảo vệ chống sao chép",
      "difficulty": "co-ban",
      "question": "Theo mô hình phân lớp các biện pháp chống sao chép (mục 3.4.2 đến 3.4.8) được tổng kết tại phần Ghi nhớ mục 3.4.1, bảy lớp biện pháp bảo vệ bao gồm những nhóm nào?",
      "options": [
        "Toàn vẹn, bí mật dữ liệu, nén tệp, kiểm thử hộp đen, tài sản nội dung, mạng P2P và phần cứng",
        "Toàn vẹn, tường lửa, chống phân tích, quảng cáo, quyền sử dụng, kiến trúc Client-Server và pháp lý",
        "Toàn vẹn, bí mật dữ liệu, chống phân tích, tài sản nội dung, quyền sử dụng, kiến trúc Client-Server và phần cứng",
        "Hash, HMAC, AES, TLS, UPX, APK mod và TPM"
      ],
      "answer": 2,
      "explanation": "Phần Ghi nhớ mục 3.4.1 tổng kết 7 lớp: toàn vẹn (3.4.2), bí mật dữ liệu (3.4.3), chống phân tích (3.4.4), tài sản nội dung (3.4.5), quyền sử dụng (3.4.6), Client-Server (3.4.7) và phần cứng (3.4.8).",
      "term": "Mô hình 7 lớp chống sao chép"
    },
    {
      "id": "c3-80",
      "chapter": 3,
      "section": "3.4.1 Tổng quan về bảo vệ chống sao chép",
      "difficulty": "tinh-huong",
      "question": "Một nhóm phát triển tự viết thuật toán mã hóa riêng không theo chuẩn nào để bảo vệ tệp license ở phía client, vì cho rằng giữ bí mật thuật toán sẽ giúp hệ thống an toàn. Theo mục 3.4.1 d), cách làm này vi phạm cặp nguyên tắc chung nào?",
      "options": [
        "Vi phạm nguyên tắc tối ưu hiệu năng khung hình và nguyên tắc tương thích đa nền tảng",
        "Vi phạm nguyên tắc bảo vệ tài sản nội dung và nguyên tắc thủy vân số",
        "Vi phạm nguyên tắc chống chối bỏ và nguyên tắc khởi động an toàn",
        "Vi phạm nguyên lý Kerckhoffs (không dựa vào sự bí mật của thuật toán) và nguyên tắc dùng thuật toán, thư viện chuẩn đã được kiểm chứng"
      ],
      "answer": 3,
      "explanation": "Mục 3.4.1 d) yêu cầu tuân theo nguyên lý Kerckhoffs (an toàn dựa vào khóa, vì thuật toán ở client sớm muộn bị dịch ngược) và chỉ dùng thuật toán, thư viện chuẩn.",
      "term": "Nguyên lý Kerckhoffs và thuật toán chuẩn"
    },
    {
      "id": "c3-81",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.2.1, tính toàn vẹn (integrity) thuộc bộ ba thuộc tính cơ bản nào của an toàn thông tin và được dùng để phát hiện thay đổi trên những đối tượng nào trong hệ thống game?",
      "options": [
        "Thuộc bộ ba CIA (Bí mật, Toàn vẹn, Sẵn sàng); dùng cho file thực thi, thư viện, dữ liệu cấu hình, tài sản game, bản cập nhật, dữ liệu save và thông điệp trao đổi với máy chủ",
        "Thuộc bộ ba AAA; chỉ dùng cho dữ liệu truyền qua mạng giữa client và máy chủ",
        "Thuộc bộ ba CIA; chỉ dùng duy nhất cho tệp thực thi chính của trò chơi",
        "Thuộc bộ ba DRM; chỉ dùng để mã hóa mật khẩu đăng nhập của người chơi"
      ],
      "answer": 0,
      "explanation": "Mục 3.4.2.1 đặt tính toàn vẹn trong bộ ba CIA và liệt kê phạm vi kiểm tra gồm file thực thi, thư viện, cấu hình, tài sản, bản cập nhật, save và thông điệp mạng.",
      "term": "Tính toàn vẹn (Integrity) trong bộ ba CIA"
    },
    {
      "id": "c3-82",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.2.2 và 3.4.2.3, đặc điểm kỹ thuật nào sau đây là đúng về hàm băm SHA-256 và cơ chế HMAC?",
      "options": [
        "Độ dài đầu ra của SHA-256 tăng tỷ lệ thuận với dung lượng tệp game đầu vào; HMAC chỉ chạy được với MD5",
        "SHA-256 luôn cho đầu ra cố định 256 bit (64 ký tự hệ thập lục phân) bất kể kích thước đầu vào; HMAC được đặc tả trong RFC 2104 và có thể dùng với bất kỳ hàm băm lặp nào",
        "SHA-256 yêu cầu khóa bí mật dùng chung để tạo giá trị băm; HMAC không sử dụng khóa mật mã",
        "SHA-256 và HMAC đều dùng cặp khóa bất đối xứng để tạo mã xác thực thông điệp"
      ],
      "answer": 1,
      "explanation": "Mục 3.4.2.2 nêu SHA-256 luôn cho đầu ra 256 bit (64 ký tự hex), còn mục 3.4.2.3 nêu HMAC đặc tả trong RFC 2104 và dùng được với bất kỳ hàm băm lặp nào.",
      "term": "SHA-256 và RFC 2104 (HMAC)"
    },
    {
      "id": "c3-83",
      "chapter": 3,
      "section": "3.4.2 Kiểm tra tính toàn vẹn",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.2.4 và 3.4.2.5, mối quan hệ chính xác giữa Code Signing (ký mã phần mềm) và Chữ ký số (Digital Signature) là gì?",
      "options": [
        "Code Signing là một thuật toán mã hóa đối xứng độc lập, thay thế hoàn toàn cho chữ ký số",
        "Code Signing sử dụng hàm băm không khóa nên không cần cặp khóa bí mật và công khai",
        "Code Signing là ứng dụng thực tế của chữ ký số đối với phần mềm chứ không phải một kỹ thuật mật mã độc lập, trong đó khóa bí mật chỉ bên ký giữ để tạo chữ ký",
        "Code Signing yêu cầu phân phát khóa bí mật cho mọi máy người chơi để hệ điều hành xác minh phần mềm"
      ],
      "answer": 2,
      "explanation": "Mục 3.4.2.5 khẳng định Code Signing là ứng dụng thực tế của chữ ký số đối với phần mềm, không phải kỹ thuật mật mã độc lập; khóa bí mật chỉ bên ký giữ.",
      "term": "Code Signing (Ký mã phần mềm)"
    },
    {
      "id": "c3-84",
      "chapter": 3,
      "section": "3.4.3 Mã hóa và bảo vệ dữ liệu",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.3.2 và 3.4.3.3, cặp phân loại nào ghép đúng các ví dụ dữ liệu game vào hai trạng thái 'dữ liệu khi lưu trữ' (data at rest) và 'dữ liệu khi truyền tải' (data in transit)?",
      "options": [
        "At rest: thông tin đăng nhập đang gửi lên API, request/response; In transit: tệp save game trên ổ đĩa, cấu hình cục bộ",
        "At rest: lưu lượng mạng qua Wi-Fi công cộng, trạng thái trận đấu đang đồng bộ; In transit: cơ sở dữ liệu cục bộ, dữ liệu đệm (cache)",
        "At rest: chỉ gồm mã nguồn trên máy lập trình viên; In transit: chỉ gồm tệp cập nhật tải từ trình duyệt",
        "At rest: save game, cấu hình, cơ sở dữ liệu cục bộ, token và cache lưu trên thiết bị; In transit: thông tin đăng nhập, token phiên, request/response API, trạng thái game và thông tin mua hàng/entitlement đang truyền"
      ],
      "answer": 3,
      "explanation": "Mục 3.4.3.2 và 3.4.3.3 phân rõ data at rest (save, cấu hình, CSDL cục bộ, token, cache lưu trên thiết bị) và data in transit (đăng nhập, API, trạng thái, mua hàng đang truyền).",
      "term": "Data at Rest và Data in Transit"
    },
    {
      "id": "c3-85",
      "chapter": 3,
      "section": "3.4.3.3 Mã hóa dữ liệu khi truyền tải",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.3.3, thông tin nào sau đây phản ánh chính xác các mốc chuẩn hóa RFC của giao thức TLS?",
      "options": [
        "TLS 1.3 được đặc tả trong RFC 8446 (2018) và thay thế bởi bản cập nhật tương thích ngược RFC 9846 (7/2026, đồng thời đưa RFC 5246 về TLS 1.2 vào trạng thái lỗi thời); TLS 1.0 và 1.1 bị loại bỏ bởi RFC 8996 (2021)",
        "RFC 9846 (2026) đổi số phiên bản giao thức lên TLS 1.4 và hủy bỏ tính tương thích ngược với TLS 1.3",
        "RFC 8996 (2021) chính thức loại bỏ TLS 1.2 và TLS 1.3 để quay lại dùng TLS 1.1",
        "TLS 1.3 chỉ áp dụng cho web tĩnh và không thể dùng cho kết nối API giữa client game và máy chủ"
      ],
      "answer": 0,
      "explanation": "Mục 3.4.3.3 ghi nhận: RFC 8446 (TLS 1.3, 2018), RFC 9846 (7/2026 cập nhật nhỏ TLS 1.3 giữ số phiên bản và đưa RFC 5246/TLS 1.2 thành obsolete), RFC 8996 (3/2021 loại bỏ TLS 1.0/1.1).",
      "term": "Chuẩn hóa TLS (RFC 8446, 9846, 8996)"
    },
    {
      "id": "c3-86",
      "chapter": 3,
      "section": "3.4.3.4 Quản lý khóa",
      "difficulty": "tinh-huong",
      "question": "Một lập trình viên cần tạo khóa mã hóa AES từ mật khẩu người chơi để mã hóa dữ liệu cục bộ, nên dự định dùng trực tiếp chuỗi mật khẩu hoặc băm SHA-256 một lần duy nhất làm khóa. Theo mục 3.4.3.4, cách làm đúng phải là gì?",
      "options": [
        "Tiếp tục dùng trực tiếp mật khẩu vì AES-256 tự động xử lý độ mạnh của mật khẩu yếu",
        "Sử dụng hàm dẫn xuất khóa (KDF - Key Derivation Function) có muối (salt) và chi phí tính toán phù hợp, không dùng trực tiếp mật khẩu hay một lần băm đơn giản",
        "Nối mật khẩu với tên tệp save game rồi dùng làm khóa cố định trong mã nguồn",
        "Chuyển sang dùng chế độ ECB để không cần quan tâm đến cách tạo khóa"
      ],
      "answer": 1,
      "explanation": "Mục 3.4.3.4 hướng dẫn khi buộc phải dẫn xuất khóa từ mật khẩu hoặc bí mật khác phải dùng KDF có salt và chi phí tính toán phù hợp, không dùng trực tiếp mật khẩu hay một lần băm đơn giản.",
      "term": "Hàm dẫn xuất khóa (KDF)"
    },
    {
      "id": "c3-87",
      "chapter": 3,
      "section": "3.4.3.4 Quản lý khóa",
      "difficulty": "co-ban",
      "question": "Theo hướng dẫn NIST SP 800-57 được tóm tắt tại phần Ghi nhớ mục 3.4.3, vòng đời cơ bản của khóa mật mã cùng hai quy tắc bảo vệ khóa quan trọng là gì?",
      "options": [
        "Vòng đời: tạo - sử dụng - nén; quy tắc: lưu khóa ngay trong tệp bản mã và hard-code khóa vào client",
        "Vòng đời: phân phối - mã hóa - giải mã; quy tắc: dùng chung một khóa vĩnh viễn cho mọi máy chủ và mọi dữ liệu",
        "Vòng đời: tạo - lưu - phân phối - sử dụng - thay đổi - thu hồi/hủy; quy tắc: không hard-code khóa và tách khóa khỏi dữ liệu",
        "Vòng đời: tạo - công khai - chia sẻ; quy tắc: chỉ cần bảo mật thuật toán mã hóa, không cần quản lý khóa"
      ],
      "answer": 2,
      "explanation": "Phần Ghi nhớ mục 3.4.3 tóm tắt vòng đời khóa theo NIST SP 800-57 (tạo - lưu - phân phối - sử dụng - thay đổi - thu hồi/hủy) cùng quy tắc không hard-code và tách khóa khỏi dữ liệu.",
      "term": "Vòng đời quản lý khóa (NIST SP 800-57)"
    },
    {
      "id": "c3-88",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "van-dung",
      "question": "Theo phần Ghi nhớ mục 3.4.4, kỹ thuật chống gỡ lỗi (anti-debugging) được chia thành hai hướng tiếp cận nào và chủ yếu nhằm cản trở phương pháp phân tích nào?",
      "options": [
        "Đóng gói tĩnh và đóng gói động; chủ yếu cản trở phân tích tĩnh",
        "Mã hóa đối xứng và bất đối xứng; chủ yếu cản trở trích xuất tài sản",
        "Kiểm tra chữ ký và kiểm tra chứng thư; chủ yếu cản trở phân phối lậu",
        "Preventive (ngăn gắn debugger) và reactive (phát hiện rồi phản ứng); chủ yếu cản trở phân tích động"
      ],
      "answer": 3,
      "explanation": "Phần Ghi nhớ mục 3.4.4 phân loại anti-debugging thành preventive (ngăn gắn debugger) và reactive (phát hiện rồi phản ứng), chủ yếu nhằm cản trở phân tích động.",
      "term": "Anti-debugging (Preventive & Reactive)"
    },
    {
      "id": "c3-89",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "tinh-huong",
      "question": "Một game đặt một hàm kiểm tra toàn vẹn mã khi chạy (anti-tampering) duy nhất ở lúc khởi động để ngăn sửa đổi bộ nhớ. Theo phần Ghi nhớ mục 3.4.4, nhược điểm lớn nhất của thiết kế này và hướng khắc phục là gì?",
      "options": [
        "Chính mã kiểm tra đó cũng có thể bị kẻ tấn công sửa đổi hoặc bỏ qua; cần thiết kế kiểm tra đan xen, kết hợp nhiều kỹ thuật bảo vệ mã và kiểm tra phía máy chủ",
        "Hàm kiểm tra toàn vẹn không thể chạy trên hệ điều hành 64-bit nên phải thay bằng hàm băm CRC",
        "Anti-tampering chỉ dùng để phát hiện debugger chứ không phát hiện được việc sửa mã",
        "Chỉ cần đổi tên hàm kiểm tra là kẻ tấn công không thể tìm thấy hoặc vô hiệu hóa được nữa"
      ],
      "answer": 0,
      "explanation": "Phần Ghi nhớ mục 3.4.4 nêu chính mã kiểm tra anti-tampering cũng có thể bị sửa, nên cần kiểm tra đan xen kết hợp nhiều kỹ thuật và kiểm tra phía máy chủ.",
      "term": "Kiểm tra đan xen trong Anti-tampering"
    },
    {
      "id": "c3-90",
      "chapter": 3,
      "section": "3.4.4 Bảo vệ mã chương trình và làm khó phân tích",
      "difficulty": "tinh-huong",
      "question": "Một studio đóng gói tệp thực thi game bằng công cụ packing (như UPX, kỹ thuật MITRE T1027.002) và cho rằng mã nguồn đã được giấu vĩnh viễn khỏi mọi công cụ dịch ngược. Đánh giá nào chính xác nhất theo mục 3.4.4?",
      "options": [
        "Đúng, vì tệp đã nén và mã hóa không bao giờ cần giải nén khi bộ xử lý thực thi",
        "Chưa chính xác: packing giúp cản phân tích tĩnh, nhưng khi chương trình chạy mã vẫn phải được khôi phục trong bộ nhớ nên vẫn có thể bị quan sát bằng phân tích động",
        "Chưa chính xác: packing chỉ cản phân tích động chứ hoàn toàn không ảnh hưởng gì đến phân tích tĩnh",
        "Đúng, miễn là studio không kết hợp packing với obfuscation hay kiểm tra phía máy chủ"
      ],
      "answer": 1,
      "explanation": "Phần Ghi nhớ mục 3.4.4 nêu rõ packing cản phân tích tĩnh bằng cách nén/mã hóa tệp thực thi, nhưng mã vẫn phải xuất hiện trong bộ nhớ khi chạy.",
      "term": "Giới hạn của Packing (MITRE T1027.002)"
    },
    {
      "id": "c3-91",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.6 b), đặc điểm nào sau đây mô tả đúng về Steam key trong hệ thống Steamworks?",
      "options": [
        "Là mã chữ số dùng một lần, duy nhất, gắn với một gói sản phẩm (kể cả DLC), được Valve cấp miễn phí để nhà phát triển phân phối qua kênh khác hoặc gửi báo chí",
        "Là tệp cài đặt nén chứa toàn bộ mã nguồn và tài sản của game để người chơi chạy ngoại tuyến mà không cần tài khoản Steam",
        "Là khóa công khai dùng chung cho mọi người mua trên cùng một khu vực địa lý và có thể kích hoạt lặp lại không giới hạn số tài khoản",
        "Là khóa phần cứng gắn cố định với số sê-ri bo mạch chủ của người mua nên không thể dùng để đăng ký nội dung mở rộng DLC"
      ],
      "answer": 0,
      "explanation": "Theo mục 3.4.6 b), Steam key là mã chữ số dùng một lần, duy nhất, gắn với một gói (package) sản phẩm trên Steam; Valve cấp miễn phí để nhà phát triển bán qua cửa hàng khác, bán lẻ hoặc gửi cho người thử nghiệm và báo chí, và DLC cũng có thể đăng ký bằng key.",
      "term": "Steam key"
    },
    {
      "id": "c3-92",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "co-ban",
      "question": "Điểm khác biệt cơ bản giữa mô hình license gắn với tài khoản (Account-based License) và license key truyền thống theo mục 3.4.6 e) là gì?",
      "options": [
        "License gắn với tài khoản không cần xác thực người dùng, còn license key truyền thống bắt buộc xác thực hai yếu tố mỗi khi khởi động",
        "License key truyền thống thường liên kết với một bản cài đặt hoặc máy tính, còn license gắn với tài khoản xác định quyền sử dụng dựa trên tài khoản sau khi người dùng đăng nhập",
        "License gắn với tài khoản chỉ áp dụng cho game ngoại tuyến trên đĩa quang, còn license key truyền thống chỉ dùng cho game trực tuyến nhiều người chơi",
        "License gắn với tài khoản cho phép sao chép tệp thực thi sang máy bất kỳ để chơi tự do không cần kiểm tra quyền sở hữu"
      ],
      "answer": 1,
      "explanation": "Mục 3.4.6 e) nêu rõ license key truyền thống thường gắn với một bản cài đặt (máy tính), còn Account-based License gắn quyền sử dụng với tài khoản: người dùng đăng nhập bằng tên, mật khẩu (và yếu tố xác thực thứ hai nếu có) để hệ thống xác định game họ được phép dùng.",
      "term": "Account-based License"
    },
    {
      "id": "c3-93",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "co-ban",
      "question": "Trong bảng phân chia vai trò điển hình của kiến trúc Client-Server (mục 3.4.7 a), nhóm nhiệm vụ nào chủ yếu thuộc về phía Client?",
      "options": [
        "Xác thực người dùng, kiểm tra entitlement và lưu trữ trạng thái tiền tệ chính thức",
        "Thực thi các luật chơi quan trọng, kiểm tra tính hợp lệ của yêu cầu và cấp quyền truy cập DLC",
        "Hiển thị (dựng hình, âm thanh, giao diện), nhận đầu vào từ người chơi, gửi yêu cầu và dự đoán chuyển động để giảm độ trễ",
        "Quản lý cơ sở dữ liệu tài khoản, kiểm soát bảng xếp hạng và quyết định kết quả giao dịch mua vật phẩm"
      ],
      "answer": 2,
      "explanation": "Theo bảng phân chia vai trò ở mục 3.4.7 a), client chủ yếu thực hiện hiển thị (dựng hình, âm thanh, giao diện), nhận đầu vào, gửi yêu cầu lên server, hiển thị kết quả và dự đoán chuyển động để giảm độ trễ; các chức năng xác thực, luật chơi và trạng thái thuộc về server.",
      "term": "Kiến trúc Client-Server"
    },
    {
      "id": "c3-94",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.7 f) và bảng Thuật ngữ Chương 3, vai trò chính của Cổng API (API Gateway) hoặc Proxy phòng thủ (Defensive Proxy) đặt trước game server là gì?",
      "options": [
        "Thay thế hoàn toàn game server trong việc tính toán vật lý và dựng hình 3D cho phía client",
        "Cho phép client gửi trực tiếp câu lệnh truy vấn cơ sở dữ liệu mà không cần qua lớp ứng dụng",
        "Lưu trữ bản sao khóa bí mật của máy chủ ngay trên máy người chơi để giảm độ trễ mạng",
        "Kiểm tra cấu trúc và nội dung thông điệp, xác thực, giới hạn tần suất và ghi nhật ký tập trung trước khi thông điệp chạm tới logic game"
      ],
      "answer": 3,
      "explanation": "Mục 3.4.7 f) nêu luồng Internet -> API Gateway/Proxy -> Game Server -> Cơ sở dữ liệu; proxy kiểm tra định dạng, kích thước, các trường hợp lệ của thông điệp, xác thực nguồn gửi, giới hạn tần suất và ghi nhật ký tập trung trước khi chuyển vào game server.",
      "term": "API Gateway / Defensive Proxy"
    },
    {
      "id": "c3-95",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "co-ban",
      "question": "Theo mục 3.4.8 b), điểm then chốt giúp Bộ xử lý an ninh (Security Processor) bảo vệ khóa thiết bị (Device Key) tốt hơn cách lưu trong tệp thực thi hay RAM là gì?",
      "options": [
        "Game có thể gửi yêu cầu để phần cứng thực hiện phép toán ký hoặc giải mã bằng khóa bên trong và chỉ nhận kết quả, nhưng không thể đọc trực tiếp khóa đó",
        "Bộ xử lý an ninh tự động xóa toàn bộ mã nguồn game khỏi ổ cứng ngay sau khi hoàn tất quá trình cài đặt",
        "Khóa thiết bị được lưu ở dạng văn bản rõ trong registry của hệ điều hành nhưng bị ẩn khỏi trình quản lý tệp",
        "Bộ xử lý an ninh chặn hoàn toàn mọi kết nối mạng của hệ điều hành nên kẻ tấn công không thể gửi gói tin ra ngoài"
      ],
      "answer": 0,
      "explanation": "Mục 3.4.8 b) chỉ rõ: game gửi yêu cầu giải mã hoặc ký dữ liệu tới bộ xử lý an ninh; bộ xử lý dùng Device Key bên trong để thực hiện và chỉ trả kết quả, nên phần mềm sử dụng được khóa mà không đọc được trực tiếp khóa đó.",
      "term": "Security Processor"
    },
    {
      "id": "c3-96",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "co-ban",
      "question": "Trong đặc tả TPM 2.0 nêu tại mục 3.4.8 b), chức năng của thanh ghi PCR (Platform Configuration Register) và cơ chế niêm phong dữ liệu (sealing) là gì?",
      "options": [
        "PCR dùng để lưu tốc độ khung hình của game, còn sealing dùng để nén tài sản đồ họa nhằm giảm dung lượng cài đặt",
        "PCR ghi giá trị băm đo lường các thành phần khởi động, còn sealing bảo đảm dữ liệu chỉ được mở khi giá trị PCR khớp với trạng thái hệ thống mong đợi",
        "PCR lưu mật khẩu đăng nhập tài khoản người chơi, còn sealing dùng để chia sẻ khóa bí mật giữa nhiều máy tính khác nhau",
        "PCR thay thế hoàn toàn RAM của CPU khi chạy game, còn sealing tự động vô hiệu hóa toàn bộ trình gỡ lỗi ở tầng ứng dụng"
      ],
      "answer": 1,
      "explanation": "Theo mục 3.4.8 b), TPM ghi giá trị băm của các thành phần khởi động vào các thanh ghi PCR để phục vụ Measured Boot và chứng thực từ xa, đồng thời hỗ trợ sealing để dữ liệu chỉ mở được khi giá trị PCR khớp trạng thái hệ thống mong đợi.",
      "term": "PCR và Sealing (TPM)"
    },
    {
      "id": "c3-97",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "co-ban",
      "question": "Về định danh thiết bị trong TPM 2.0 (mục 3.4.8 b), mối quan hệ giữa khóa chứng thực gốc Endorsement Key (EK) và khóa chứng thực Attestation Key (AK) là gì?",
      "options": [
        "AK là khóa công khai dùng để mã hóa tệp save game, còn EK là khóa đối xứng được gửi kèm theo mỗi gói tin mạng",
        "EK và AK là hai tên gọi khác nhau của cùng một mã sản phẩm (product key) do nhà phát hành game cấp cho người mua",
        "Mỗi TPM có EK riêng làm gốc định danh để chứng nhận các AK, và chính AK mới ký dữ liệu đo lường khi thực hiện chứng thực từ xa",
        "AK được tạo ra trước trên máy chủ phát hành để cấp phát lại EK cho bo mạch chủ mỗi khi người chơi cài đặt lại hệ điều hành"
      ],
      "answer": 2,
      "explanation": "Mục 3.4.8 b) giải thích: mỗi TPM có khóa chứng thực gốc (Endorsement Key - EK) riêng dùng làm gốc định danh để chứng nhận các khóa chứng thực (Attestation Key - AK), và chính AK mới là khóa ký dữ liệu đo lường khi chứng thực từ xa.",
      "term": "Endorsement Key (EK) và Attestation Key (AK)"
    },
    {
      "id": "c3-98",
      "chapter": 3,
      "section": "3.5 Chiến lược chống sao chép game",
      "difficulty": "co-ban",
      "question": "Theo mục 3.5, một chiến lược chống sao chép game thực tế thường kết hợp ba mục tiêu nào sau đây?",
      "options": [
        "Ngăn sao chép tuyệt đối vĩnh viễn, loại bỏ hoàn toàn chế độ chơi đơn và cấm mọi hoạt động cập nhật phần mềm",
        "Tối đa hóa độ phức tạp của mã nguồn, mã hóa toàn bộ khung hình hiển thị và từ chối hỗ trợ người mua khi gặp lỗi",
        "Thay thế mọi biện pháp kỹ thuật bằng thỏa thuận người dùng EULA, đóng cửa toàn bộ máy chủ và ngừng bán DLC",
        "Tăng chi phí tấn công, giảm giá trị của bản sao trái phép, đồng thời phát hiện và phục hồi khi bảo vệ bị phá"
      ],
      "answer": 3,
      "explanation": "Mục 3.5 xác định mục tiêu thực tế của chiến lược chống sao chép không phải ngăn tuyệt đối mà là kết hợp 3 mục tiêu: (1) tăng chi phí tấn công, (2) giảm giá trị của bản sao trái phép, và (3) phát hiện và phục hồi khi bảo vệ bị phá.",
      "term": "Chiến lược chống sao chép"
    },
    {
      "id": "c3-99",
      "chapter": 3,
      "section": "3.5.4 Kết hợp biện pháp kỹ thuật - quản lý - pháp lý",
      "difficulty": "co-ban",
      "question": "Theo Luật Sở hữu trí tuệ Việt Nam (văn bản hợp nhất số 160/2026/VBHN-LQ-VPQH) được dẫn tại mục 3.5.4 c), phát biểu nào về \"biện pháp công nghệ hữu hiệu\" là chính xác?",
      "options": [
        "Là biện pháp công nghệ mà chủ thể quyền dùng để kiểm soát việc sử dụng tác phẩm (khoản 10c Điều 4); việc cố ý vô hiệu hóa hoặc phân phối thiết bị, dịch vụ nhằm vô hiệu hóa biện pháp này đều là hành vi xâm phạm quyền tác giả (khoản 4, khoản 5 Điều 28)",
        "Chỉ áp dụng cho các tác phẩm âm nhạc và điện ảnh, không bao gồm DRM hay cơ chế chống can thiệp của trò chơi điện tử",
        "Chỉ cấm hành vi cá nhân tự hủy bỏ biện pháp bảo vệ, còn việc sản xuất và chào bán công cụ vượt bảo vệ không bị điều chỉnh bởi Điều 28",
        "Chủ thể quyền không được phép tự áp dụng biện pháp công nghệ bảo vệ quyền mà bắt buộc phải chờ cơ quan nhà nước cài đặt"
      ],
      "answer": 0,
      "explanation": "Mục 3.5.4 c) nêu rõ khoản 10c Điều 4 định nghĩa biện pháp công nghệ hữu hiệu; Điều 28 quy định hành vi xâm phạm gồm cố ý hủy bỏ/làm vô hiệu (khoản 4) và sản xuất, phân phối, chào bán, quảng cáo thiết bị/dịch vụ vô hiệu hóa (khoản 5); điểm a khoản 1 Điều 198 cho phép chủ thể quyền tự áp dụng biện pháp công nghệ bảo vệ quyền.",
      "term": "Biện pháp công nghệ hữu hiệu"
    },
    {
      "id": "c3-100",
      "chapter": 3,
      "section": "3.5.5 Giới hạn và đánh giá các biện pháp bảo vệ",
      "difficulty": "co-ban",
      "question": "Theo mục 3.5.5 c) và phần Ghi nhớ mục 3.5, lợi ích ròng của một chiến lược bảo vệ chống sao chép được xác định theo công thức nào?",
      "options": [
        "Lợi ích ròng = Tổng doanh thu toàn vòng đời + Chi phí phát triển DRM",
        "Lợi ích ròng = Doanh thu được bảo vệ - Chi phí bảo vệ - Chi phí phiền hà cho người dùng",
        "Lợi ích ròng = Số ngày chưa bị crack x Tổng số dòng mã được làm rối",
        "Lợi ích ròng = Phí bản quyền công nghệ + Chi phí hạ tầng + Chi phí hỗ trợ khách hàng"
      ],
      "answer": 1,
      "explanation": "Phần Ghi nhớ mục 3.5 chốt công thức: Lợi ích ròng = doanh thu được bảo vệ - chi phí bảo vệ - chi phí phiền hà cho người dùng; trong đó tổng chi phí an ninh bao gồm chi phí phát triển, phí bản quyền công nghệ, hạ tầng, hiệu năng, hỗ trợ khách hàng và bảo trì.",
      "term": "Lợi ích ròng của bảo vệ"
    },
    {
      "id": "c3-101",
      "chapter": 3,
      "section": "3.7 Tổng kết",
      "difficulty": "co-ban",
      "question": "Theo phần Tóm tắt Chương 3 (mục 3.7), nghiên cứu của Volckmann (2025) ước lượng thiệt hại doanh thu do sao chép lậu tập trung chủ yếu ở khoảng thời gian nào nếu game bị bẻ khóa sớm?",
      "options": [
        "Chỉ trong vòng 24 giờ đầu tiên sau khi mở bán",
        "Phân bổ đều đặn trong suốt 5 năm kể từ ngày phát hành",
        "Tập trung ở khoảng 12 tuần đầu, nên mục tiêu thực tế là trì hoãn bẻ khóa trong cửa sổ bán hàng quan trọng",
        "Chỉ xuất hiện sau khi game đã ngừng kinh doanh và chuyển sang giai đoạn kết thúc vòng đời"
      ],
      "answer": 2,
      "explanation": "Tóm tắt Chương 3 (mục 3.7) nêu nghiên cứu Volckmann (2025) ước lượng thiệt hại tập trung ở khoảng 12 tuần đầu nếu bị bẻ khóa sớm, vì vậy mục tiêu thực tế là trì hoãn bẻ khóa trong cửa sổ bán hàng quan trọng (Critical Sales Window).",
      "term": "Critical Sales Window"
    },
    {
      "id": "c3-102",
      "chapter": 3,
      "section": "Thuật ngữ (Chương 3)",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 3, cặp định nghĩa nào mô tả chính xác hai thuật ngữ Downgrader và Account Takeover?",
      "options": [
        "Downgrader là công cụ nén đồ họa giảm dung lượng game; Account Takeover là tính năng chuyển đổi tài khoản giữa các máy chủ khu vực",
        "Downgrader là phần mềm sinh mã sản phẩm hợp lệ; Account Takeover là cơ chế khóa tài khoản tự động khi người chơi đổi mật khẩu",
        "Downgrader là tầng proxy lọc gói tin dị dạng; Account Takeover là hành vi sao chép đĩa quang vật lý sang ổ cứng",
        "Downgrader là công cụ đưa firmware về phiên bản cũ dễ khai thác; Account Takeover là hành vi kẻ tấn công kiểm soát tài khoản người dùng (qua phishing, credential stuffing)"
      ],
      "answer": 3,
      "explanation": "Bảng Thuật ngữ Chương 3 định nghĩa: Chương trình hạ cấp (Downgrader) là công cụ đưa firmware về phiên bản cũ dễ khai thác; Chiếm đoạt tài khoản (Account Takeover) là kẻ tấn công kiểm soát tài khoản người dùng (qua phishing, credential stuffing...).",
      "term": "Downgrader và Account Takeover"
    },
    {
      "id": "c3-103",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "van-dung",
      "question": "Vì sao việc kiểm tra một khóa tham chiếu (opaque key) như H7A2K-3P9DM-WX82L bắt buộc phải thực hiện tra cứu trên máy chủ của nhà phát hành theo mục 3.4.6 b)?",
      "options": [
        "Vì bản thân chuỗi ký tự là mã ngẫu nhiên không mang thông tin, chỉ đóng vai trò chỉ mục tới bản ghi trong cơ sở dữ liệu máy chủ chứa sản phẩm, phiên bản, trạng thái, số thiết bị tối đa và thời hạn",
        "Vì khóa tham chiếu có độ dài quá lớn nên bộ nhớ RAM của máy tính cá nhân không thể lưu trữ hoặc xử lý cục bộ",
        "Vì khóa tham chiếu chỉ chứa mã băm của ổ cứng người chơi nên phải tải toàn bộ hệ điều hành lên máy chủ để đối chiếu",
        "Vì khóa tham chiếu luôn thay đổi ngẫu nhiên sau mỗi khung hình dựng hình nên client không thể giữ cố định"
      ],
      "answer": 0,
      "explanation": "Mục 3.4.6 b) giải thích opaque key là mã ngẫu nhiên đủ dài, không mang thông tin bên trong mà chỉ là chỉ mục tới bản ghi trên cơ sở dữ liệu của nhà phát hành (chứa Product, Edition, Status, Maximum Devices, Expiration), nên việc kiểm tra bắt buộc phải tra cứu server.",
      "term": "Key tham chiếu (Opaque Key)"
    },
    {
      "id": "c3-104",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "van-dung",
      "question": "Theo phần Ghi nhớ mục 3.4.7 và phân tích ở mục 3.5.1, vì sao việc kẻ tấn công bẻ khóa được tệp thực thi client vẫn chưa đủ để chiếm đoạt toàn bộ giá trị của một game có kiến trúc Client-Server chuẩn?",
      "options": [
        "Vì tệp thực thi sau khi bị crack sẽ tự động xóa sạch tài sản đồ họa trên ổ cứng của người chơi",
        "Vì client đã crack không tự tạo ra tài khoản hợp lệ, và tài khoản hợp lệ cũng không tự tạo ra entitlement hợp lệ phía máy chủ",
        "Vì giao thức TLS 1.3 ngăn chặn tuyệt đối mọi hành vi dịch ngược hoặc vá mã trên máy tính người chơi",
        "Vì kiến trúc Client-Server không cần bất kỳ tệp thực thi hay tài sản nào lưu trên máy người chơi"
      ],
      "answer": 1,
      "explanation": "Phần Ghi nhớ mục 3.4.7 khẳng định: client đã crack không tạo ra tài khoản hợp lệ; tài khoản hợp lệ không tạo ra entitlement hợp lệ. Khi xác thực, license, entitlement và logic quan trọng nằm ở server, bản client bị crack không mở khóa được các dịch vụ và nội dung phía server.",
      "term": "Authentication và Entitlement Verification"
    },
    {
      "id": "c3-105",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "van-dung",
      "question": "Theo mục 3.4.8 a), những giới hạn vật lý và kỹ thuật nào khiến bảo vệ dựa trên phần cứng vẫn không phải là giải pháp tuyệt đối?",
      "options": [
        "Phần cứng tin cậy không thể thực hiện các phép toán mật mã cơ bản như ký số hay sinh số ngẫu nhiên",
        "Bảo vệ phần cứng chỉ hoạt động trên máy tính cá nhân PC và không thể triển khai trên máy chơi game console",
        "Phần cứng có thể bị tấn công vật lý (nghe trộm tín hiệu trên bo mạch, tiêm lỗi điện áp/xung nhịp - fault injection) hoặc tồn tại lỗi trong ROM khởi động không vá được bằng phần mềm",
        "Mọi chip bảo mật đều lưu khóa thiết bị dưới dạng văn bản rõ để hệ điều hành đọc trực tiếp khi khởi động"
      ],
      "answer": 2,
      "explanation": "Mục 3.4.8 a) chỉ ra ba giới hạn: trên PC game vẫn phải chạy trên CPU/RAM do người dùng kiểm soát; phần cứng có thể bị tấn công vật lý (nghe trộm tín hiệu trên bo mạch, fault injection) hoặc có lỗi thiết kế/firmware; và lỗi trong ROM khởi động đã bán ra không thể vá bằng cập nhật phần mềm.",
      "term": "Hardware Root of Trust"
    },
    {
      "id": "c3-106",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "van-dung",
      "question": "Cơ chế Chống hạ cấp phiên bản (Anti-Rollback) tại mục 3.4.8 e) ngăn chặn việc chạy firmware cũ có chữ ký hợp lệ nhưng tồn tại lỗ hổng bằng cách nào?",
      "options": [
        "Hủy bỏ toàn bộ chữ ký số của nhà sản xuất trên tất cả các thiết bị mỗi khi phát hành bản vá mới",
        "Yêu cầu người chơi nhập lại product key mỗi lần hệ thống kiểm tra phiên bản firmware khi khởi động",
        "Mã hóa toàn bộ tệp lưu game bằng chế độ ECB để phiên bản firmware cũ không thể đọc được",
        "Lưu một bộ đếm phiên bản an toàn chỉ tăng không giảm (thường dùng cầu chì điện tử eFuse hoặc bộ nhớ chống ghi ngược) và từ chối firmware có số phiên bản nhỏ hơn bộ đếm"
      ],
      "answer": 3,
      "explanation": "Mục 3.4.8 e) mô tả giải pháp Anti-Rollback là bộ đếm phiên bản an toàn (secure version counter) lưu trong vùng bảo vệ chỉ tăng không giảm (eFuse hoặc bộ nhớ chống ghi ngược); nếu firmware muốn chạy có số phiên bản nhỏ hơn bộ đếm (ví dụ 3 < 5) thì hệ thống từ chối.",
      "term": "Anti-Rollback (eFuse)"
    },
    {
      "id": "c3-107",
      "chapter": 3,
      "section": "3.5.1 Defense in Depth - Phòng thủ nhiều lớp",
      "difficulty": "van-dung",
      "question": "Trong ví dụ chiến lược phòng thủ nhiều lớp cho một game PC thương mại tại mục 3.5.1 (gồm 6 lớp từ ký số mã đến nội dung phía server), mục tiêu cốt lõi của thiết kế này là gì?",
      "options": [
        "Buộc kẻ tấn công phải giải nhiều bài toán độc lập để một lớp thất bại không kéo theo toàn hệ thống thất bại, thay vì tìm một điểm bỏ qua duy nhất",
        "Bảo đảm mỗi lớp đơn lẻ đều hoàn hảo tuyệt đối và không bao giờ bị vượt qua dưới mọi nguồn lực tấn công",
        "Tập trung toàn bộ kiểm tra bảo mật vào lớp ký số mã đầu tiên để giảm tải hoàn toàn cho máy chủ phía sau",
        "Loại bỏ nhu cầu xác thực tài khoản và kiểm tra entitlement vì lớp chống can thiệp đã đủ bảo vệ tệp thực thi"
      ],
      "answer": 0,
      "explanation": "Mục 3.5.1 nhấn mạnh mục tiêu của Defense in Depth không phải làm mỗi lớp \"không thể phá\", mà là xây dựng nhiều hàng rào độc lập (lớp 1 thất bại không kéo theo hệ thống thất bại) để buộc kẻ tấn công phải giải nhiều bài toán độc lập.",
      "term": "Defense in Depth"
    },
    {
      "id": "c3-108",
      "chapter": 3,
      "section": "3.5.2 Chiến lược bảo vệ theo đối tượng",
      "difficulty": "van-dung",
      "question": "Theo bảng Chiến lược bảo vệ theo đối tượng (mục 3.5.2), cách ghép nối nào sau đây phản ánh đúng cặp (Đối tượng - Nguy cơ chính - Biện pháp phù hợp)?",
      "options": [
        "Mã server - Trích xuất âm thanh - Thủy vân số; Phương tiện vật lý - Rò rỉ mã nguồn - Phân quyền theo nhánh",
        "Tài khoản - Đánh cắp tài khoản - Xác thực mạnh và bảo mật phiên; Mã server - Máy chủ lậu - Hạn chế phân phối và giữ logic ở server",
        "DLC/Entitlement - Sao chép đĩa quang - Xác thực phương tiện vật lý; Trạng thái game - Giả mạo keygen - Ký số mã nguồn",
        "License - Sửa túi đồ và tiền tệ - Ảo hóa vòng lặp dựng hình; Mã nguồn - Bẻ khóa tệp thực thi - Đóng gói packing"
      ],
      "answer": 1,
      "explanation": "Theo bảng mục 3.5.2: Tài khoản đối mặt nguy cơ đánh cắp tài khoản (biện pháp: xác thực mạnh, bảo mật phiên); Mã server đối mặt nguy cơ máy chủ lậu (biện pháp: hạn chế phân phối, giữ logic ở server); DLC/Entitlement dùng entitlement phía server; Trạng thái game dùng thẩm quyền của server.",
      "term": "Chiến lược bảo vệ theo đối tượng"
    },
    {
      "id": "c3-109",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "van-dung",
      "question": "Theo mục 3.5.3 c) về giai đoạn phát hành, vì sao một số nhà phát hành chủ động gỡ bỏ lớp chống can thiệp thương mại khỏi game sau một thời gian bán ra?",
      "options": [
        "Vì pháp luật bắt buộc mọi trò chơi điện tử phải trở thành phần mềm mã nguồn mở sau 30 ngày phát hành",
        "Vì lớp chống can thiệp thương mại chỉ hoạt động được khi game đang ở giai đoạn kiểm thử nội bộ",
        "Vì khi cửa sổ bán hàng quan trọng đã qua, chi phí duy trì (phí bản quyền công nghệ, ảnh hưởng hiệu năng) không còn tương xứng với lợi ích bảo vệ doanh thu",
        "Vì sau ngày phát hành, toàn bộ dữ liệu trên máy người chơi đã tự động được bảo vệ tuyệt đối bởi phần cứng TPM"
      ],
      "answer": 2,
      "explanation": "Mục 3.5.3 c) giải thích mục tiêu thực tế là trì hoãn crack đủ lâu trong cửa sổ bán hàng quan trọng; khi cửa sổ này đã qua, chi phí (phí bản quyền, hiệu năng) không còn tương xứng với lợi ích nên một số nhà phát hành gỡ lớp chống can thiệp thương mại.",
      "term": "Phân phối an toàn và gỡ DRM"
    },
    {
      "id": "c3-110",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "van-dung",
      "question": "Để chu trình Bảo vệ - Phát hiện - Phản ứng - Phục hồi (Protect - Detect - React - Recover) trong giai đoạn vận hành (mục 3.5.3 d) thực sự khả thi, hệ thống cần được thiết kế sẵn những năng lực nào từ đầu?",
      "options": [
        "Chế độ chơi ngoại tuyến hoàn toàn không có cơ chế cập nhật để tránh thay đổi tệp thực thi",
        "Khóa bí mật cố định vĩnh viễn trong mã nguồn client và tắt toàn bộ nhật ký hệ thống để tiết kiệm băng thông",
        "Chỉ tích hợp lớp làm rối mã tĩnh mà không cần theo dõi hay kiểm soát phiên đăng nhập trên máy chủ",
        "Cơ chế cập nhật bắt buộc, khả năng thu hồi token hoặc khóa, khả năng xoay vòng khóa và nhật ký đủ chi tiết để điều tra sự cố"
      ],
      "answer": 3,
      "explanation": "Mục 3.5.3 d) nêu rõ điều kiện để chu trình Protect - Detect - React - Recover khả thi là phải thiết kế sẵn từ đầu: cơ chế cập nhật bắt buộc, khả năng thu hồi token/khóa, khả năng xoay vòng khóa và nhật ký đủ để điều tra.",
      "term": "Protect-Detect-React-Recover"
    },
    {
      "id": "c3-111",
      "chapter": 3,
      "section": "3.5.4 Kết hợp biện pháp kỹ thuật - quản lý - pháp lý",
      "difficulty": "van-dung",
      "question": "Theo mục 3.5.4 c) và phần Ghi nhớ mục 3.5, nhận định nào phản ánh đúng phạm vi bảo hộ chương trình máy tính tại Việt Nam và điểm phát huy hiệu quả nhất của biện pháp pháp lý?",
      "options": [
        "Chương trình máy tính được bảo hộ như tác phẩm văn học ở cả dạng mã nguồn lẫn mã máy (Điều 14, Điều 22 Luật SHTT); biện pháp pháp lý hiệu quả nhất khi nhắm vào điểm tập trung như nhà sản xuất thiết bị vượt bảo vệ hoặc máy chủ lậu (như vụ Blizzard thắng khoảng 88 triệu USD trước Scapegaming)",
        "Luật Sở hữu trí tuệ chỉ bảo hộ mã nguồn viết bằng ngôn ngữ bậc cao, không bảo hộ mã máy sau khi biên dịch",
        "Biện pháp pháp lý có thể thay thế hoàn toàn các biện pháp kỹ thuật nếu nhà phát hành soạn thảo thỏa thuận EULA đủ dài",
        "Biện pháp pháp lý chỉ có hiệu quả khi khởi kiện từng cá nhân tải bản sao lậu và không áp dụng được với máy chủ lậu"
      ],
      "answer": 0,
      "explanation": "Mục 3.5.4 c) dẫn Điều 14 và khoản 1 Điều 22 Luật SHTT: chương trình máy tính được bảo hộ như tác phẩm văn học dù ở dạng mã nguồn hay mã máy. Ghi nhớ mục 3.5 nêu rõ pháp lý không thay thế kỹ thuật, hiệu quả nhất khi nhắm vào điểm tập trung (ví dụ Blizzard thắng khoảng 88 triệu USD trước máy chủ lậu Scapegaming tháng 8/2010).",
      "term": "Bảo hộ chương trình máy tính"
    },
    {
      "id": "c3-112",
      "chapter": 3,
      "section": "3.5.5 Giới hạn và đánh giá các biện pháp bảo vệ",
      "difficulty": "van-dung",
      "question": "Trong bộ 10 tiêu chí đánh giá biện pháp bảo vệ tại mục 3.5.5 d), ba tiêu chí Tính độc lập (Independence), Tính sẵn sàng (Availability) và Khả năng bảo trì (Maintainability) lần lượt trả lời các câu hỏi nào?",
      "options": [
        "Bảo vệ được tài sản nào; có làm giảm FPS không; có bù đắp đủ chi phí không",
        "Hỏng một lớp có làm hỏng toàn hệ thống không; server license lỗi có làm người dùng mất quyền chơi không; có thể cập nhật, thu hồi và phục hồi không",
        "Mất bao lâu để bị vượt qua; người mua hợp pháp có bị phiền không; có làm tăng yêu cầu hỗ trợ không",
        "Tăng độ khó sao chép bao nhiêu; có dùng phần cứng chuyên dụng không; có tuân thủ EULA không"
      ],
      "answer": 1,
      "explanation": "Theo bảng tiêu chí mục 3.5.5 d): Independence hỏi hỏng một lớp có làm hỏng toàn hệ thống không; Availability hỏi server license lỗi có làm người dùng mất quyền chơi không; Maintainability hỏi có thể cập nhật, thu hồi, phục hồi không.",
      "term": "Tiêu chí đánh giá bảo vệ"
    },
    {
      "id": "c3-113",
      "chapter": 3,
      "section": "3.4.6 Kiểm soát quyền sử dụng",
      "difficulty": "tinh-huong",
      "question": "Một game áp dụng mô hình kích hoạt với giới hạn thiết bị (device limit) là tối đa 3 máy và giới hạn đồng thời (concurrent limit) là tối đa 1 máy. Người chơi A đã kích hoạt hợp lệ trên PC ở nhà và laptop cá nhân; khi anh ta mở game đồng thời trên cả hai máy này, hệ thống từ chối máy thứ hai. Cách giải thích nào đúng theo mục 3.4.6 d)?",
      "options": [
        "Hệ thống bị lỗi vì người chơi mới kích hoạt trên 2 máy, chưa đạt mức tối đa 3 máy",
        "Hệ thống đã thu hồi vĩnh viễn license của người chơi do phát hiện hành vi bẻ khóa tệp thực thi",
        "Hệ thống hoạt động đúng quy định: người chơi chưa vượt giới hạn thiết bị (2 <= 3) nhưng đã vi phạm giới hạn đồng thời (chỉ tối đa 1 máy chơi tại một thời điểm)",
        "Giới hạn đồng thời chỉ áp dụng cho tài khoản chơi miễn phí nên không thể chặn license đã mua"
      ],
      "answer": 2,
      "explanation": "Mục 3.4.6 d) phân biệt rõ: giới hạn thiết bị là số thiết bị được đăng ký/kích hoạt (tối đa 3 máy), còn giới hạn đồng thời là số thiết bị được sử dụng cùng một lúc (tối đa 1 máy tại một thời điểm). Mở game trên 2 máy cùng lúc vi phạm giới hạn đồng thời.",
      "term": "Giới hạn đồng thời (Concurrent Limit)"
    },
    {
      "id": "c3-114",
      "chapter": 3,
      "section": "3.4.7 Bảo vệ bằng kiến trúc Client-Server",
      "difficulty": "tinh-huong",
      "question": "Một game trực tuyến liên tục nhận các gói tin có cấu trúc dị dạng, vượt kích thước chuẩn và tần suất gửi bất thường nhằm khai thác lỗi phân tích cú pháp trên game server. Theo mục 3.4.7 f), giải pháp kiến trúc phù hợp nhất để chặn lớp tấn công này là gì?",
      "options": [
        "Chuyển toàn bộ logic xử lý trạng thái game và cơ sở dữ liệu xuống chạy cục bộ trên máy người chơi",
        "Tắt bước kiểm tra đầu vào trên game server để giảm tải CPU và chỉ kiểm tra ở phía client",
        "Cho phép client ghi thẳng dữ liệu vào cơ sở dữ liệu đám mây để giảm số lượng yêu cầu đi qua game server",
        "Đặt một tầng API Gateway hoặc Defensive Proxy trước game server để kiểm tra định dạng, kích thước, các trường hợp lệ, giới hạn tần suất, xác thực nguồn gửi và ghi nhật ký tập trung"
      ],
      "answer": 3,
      "explanation": "Mục 3.4.7 f) chỉ ra rằng đặt API Gateway/Defensive Proxy trước game server giúp chặn thông điệp dị dạng trước khi chạm tới logic game (nơi có thể có lỗi phân tích cú pháp), đồng thời kiểm soát truy cập, giới hạn tần suất và ghi nhật ký tập trung.",
      "term": "Defensive Proxy"
    },
    {
      "id": "c3-115",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "tinh-huong",
      "question": "Một thiết bị chơi game sử dụng bộ xử lý an ninh riêng để giữ khóa giải mã game mà không cho phần mềm đọc trực tiếp khóa, nhưng lại không triển khai Khởi động an toàn (Secure Boot). Kẻ tấn công vẫn có thể lấy được dữ liệu rõ của game bằng kịch bản nào theo mục 3.4.8 d)?",
      "options": [
        "Thay đổi bootloader hoặc hệ điều hành bằng phiên bản đã sửa đổi, rồi dùng chính hệ điều hành bị sửa đó gửi yêu cầu xuống bộ xử lý an ninh giải mã game và chép dữ liệu rõ ra ngoài",
        "Đọc trực tiếp chuỗi khóa thiết bị từ tệp cấu hình văn bản thuần trong thư mục cài đặt game",
        "Chỉnh sửa giá trị thanh ghi PCR trên máy chủ từ xa để buộc bộ xử lý an ninh gửi khóa bí mật qua email",
        "Xóa bộ đếm phiên bản eFuse bằng phần mềm cập nhật thông thường để tắt chức năng mã hóa của chip"
      ],
      "answer": 0,
      "explanation": "Mục 3.4.8 d) nêu rõ chỉ lưu khóa an toàn là chưa đủ: nếu kẻ tấn công thay được bootloader hoặc hệ điều hành bằng phiên bản đã sửa đổi, môi trường sử dụng khóa bị kiểm soát và hệ điều hành đã sửa có thể yêu cầu bộ xử lý an ninh giải mã game rồi chép dữ liệu rõ ra ngoài.",
      "term": "Secure Boot"
    },
    {
      "id": "c3-116",
      "chapter": 3,
      "section": "3.4.8 Các cơ chế bảo vệ dựa trên phần cứng",
      "difficulty": "tinh-huong",
      "question": "Một thành viên dự án đề xuất tích hợp chip TPM 2.0 cho game PC chơi đơn và khẳng định: \"Vì khóa không bao giờ rời khỏi TPM ở dạng rõ nên game chắc chắn không thể bị crack\". Theo mục 3.4.8 a) và b), lập luận này sai ở điểm cốt lõi nào?",
      "options": [
        "TPM 2.0 không có khả năng lưu trữ khóa hoặc thực hiện phép toán giải mã trên máy tính cá nhân",
        "Trên PC, TPM chỉ giữ khóa và thực hiện phép toán mật mã chứ không \"chạy game hộ\"; mã và dữ liệu game cuối cùng vẫn phải nạp vào CPU và RAM trong môi trường do người dùng kiểm soát",
        "TPM 2.0 chỉ dùng cho phương tiện đĩa quang vật lý (CD/DVD) và không hỗ trợ game phân phối số",
        "Tiêu chuẩn ISO/IEC 11889:2015 cấm các ứng dụng trò chơi điện tử gọi hàm mật mã của TPM"
      ],
      "answer": 1,
      "explanation": "Mục 3.4.8 a) nhấn mạnh: trên PC, ngay cả khi có TPM, game vẫn phải được đưa vào môi trường thực thi (CPU, RAM) mà người dùng kiểm soát; TPM giữ được khóa nhưng không \"chạy game hộ\", do đó chỉ tăng độ khó chứ không bảo đảm tuyệt đối không thể bị phá.",
      "term": "Giới hạn của TPM trên PC"
    },
    {
      "id": "c3-117",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "tinh-huong",
      "question": "Hai tuần sau ngày ra mắt, lớp chống can thiệp của phiên bản 1.0 trên một game trực tuyến bị bẻ khóa. Vận dụng chu trình vận hành Protect - Detect - React - Recover tại mục 3.5.3 d), tổ hợp hành động phản ứng và phục hồi nào là phù hợp nhất?",
      "options": [
        "Giữ nguyên phiên bản 1.0 và các phiên đăng nhập cũ để không làm gián đoạn người chơi, chỉ gửi thông báo khuyến cáo trên diễn đàn",
        "Tắt vĩnh viễn toàn bộ máy chủ game và ngừng kinh doanh ngay lập tức vì lớp bảo vệ đầu tiên đã bị vượt qua",
        "Phát hành bản cập nhật 1.1 bổ sung kiểm tra mới, buộc client cập nhật lên phiên bản mới và thu hồi các token cũ trên máy chủ",
        "Gỡ bỏ toàn bộ cơ chế xác thực tài khoản và entitlement phía máy chủ để chuyển game thành bản ngoại tuyến hoàn toàn"
      ],
      "answer": 2,
      "explanation": "Mục 3.5.3 d) đưa ra chính xác ví dụ này: khi phiên bản 1 bị phá lớp chống can thiệp, bản 1.1 bổ sung kiểm tra mới, server thu hồi các token cũ và buộc client cập nhật để hoàn thiện vòng lặp giám sát, phát hiện, vá, thu hồi và phục hồi.",
      "term": "Phản ứng và phục hồi sự cố"
    },
    {
      "id": "c3-118",
      "chapter": 3,
      "section": "3.5.3 Chiến lược bảo vệ theo vòng đời game",
      "difficulty": "tinh-huong",
      "question": "Trong giai đoạn phát triển một dự án game thương mại có ba nhóm nhân sự (họa sĩ, lập trình viên và kỹ sư phát hành), cách phân quyền truy cập nào tuân thủ đúng nguyên tắc đặc quyền tối thiểu (least privilege) và phân tách vai trò theo mục 3.5.3 a) và 3.5.4 b)?",
      "options": [
        "Cấp toàn quyền truy cập kho mã nguồn, kho tài sản và khóa ký số cho cả ba nhóm để tối ưu tốc độ phối hợp",
        "Chỉ khóa quyền truy cập của họa sĩ, còn lập trình viên và nhân viên kiểm thử QA dùng chung khóa ký số phát hành",
        "Không phân quyền theo vai trò mà chỉ cài DRM lên bản dựng cuối cùng ngay trước giờ mở bán",
        "Họa sĩ chỉ truy cập kho tài sản đồ họa, lập trình viên truy cập mã nguồn game, còn chỉ kỹ sư phát hành mới được truy cập hệ thống khóa ký số trong môi trường build được cô lập"
      ],
      "answer": 3,
      "explanation": "Mục 3.5.3 a) và 3.5.4 b) nêu rõ nguyên tắc đặc quyền tối thiểu và phân tách vai trò: họa sĩ chỉ cần kho tài sản đồ họa, lập trình viên cần mã nguồn game, QA cần bản build kiểm thử, và chỉ kỹ sư/nhóm phát hành mới cần hệ thống khóa ký số cùng hệ thống build cô lập.",
      "term": "Nguyên tắc đặc quyền tối thiểu (Least Privilege)"
    },
    {
      "id": "c3-119",
      "chapter": 3,
      "section": "3.5.5 Giới hạn và đánh giá các biện pháp bảo vệ",
      "difficulty": "tinh-huong",
      "question": "Một game có bản lậu xuất hiện sau vài tháng nhưng bản lậu chỉ chạy được phần client ngoại tuyến, trong khi bản gốc cung cấp chế độ nhiều người chơi trực tuyến, lưu trữ đám mây, cập nhật liên tục, cộng đồng và DLC quản lý qua máy chủ. Đánh giá nào đúng theo mục 3.5.5 a)?",
      "options": [
        "Chiến lược bảo vệ vẫn đạt thành công đáng kể vì đã giảm mạnh giá trị của bản sao lậu so với bản gốc, dù bản sao vẫn tồn tại",
        "Chiến lược bảo vệ hoàn toàn thất bại vì tiêu chí duy nhất để đánh giá là game có bị crack hay chưa",
        "Nhà phát hành bắt buộc phải bỏ toàn bộ dịch vụ trực tuyến để tránh chênh lệch trải nghiệm giữa bản gốc và bản lậu",
        "Mô hình kinh doanh này vi phạm nguyên tắc kiến trúc Client-Server vì bản lậu vẫn mở được giao diện client"
      ],
      "answer": 0,
      "explanation": "Mục 3.5.5 a) lấy đúng ví dụ này để minh họa chiến lược giảm giá trị bản sao: khi bản gốc có client, multiplayer, lưu trữ đám mây, cập nhật, cộng đồng, DLC còn bản lậu chỉ có client thì giá trị bản sao thấp hơn đáng kể, và đó là thành công của chiến lược.",
      "term": "Giảm giá trị bản sao trái phép"
    },
    {
      "id": "c3-120",
      "chapter": 3,
      "section": "3.5.4 Kết hợp biện pháp kỹ thuật - quản lý - pháp lý",
      "difficulty": "tinh-huong",
      "question": "Một đơn vị tại Việt Nam công khai quảng cáo và bán thiết bị phần cứng (kiểu R4) cùng công cụ crack nhằm vô hiệu hóa cơ chế DRM của game để thu lợi thương mại. Theo Luật Sở hữu trí tuệ Việt Nam nêu tại mục 3.5.4 c), hành vi này trực tiếp thuộc trường hợp nào?",
      "options": [
        "Quyền sao chép dự phòng hợp pháp của người sử dụng phần mềm nên không vi phạm pháp luật",
        "Hành vi xâm phạm quyền tác giả theo khoản 5 Điều 28 về sản xuất, phân phối, chào bán, quảng cáo thiết bị, sản phẩm hoặc dịch vụ nhằm vô hiệu hóa biện pháp công nghệ hữu hiệu",
        "Tranh chấp kỹ thuật thuần túy ngoài phạm vi điều chỉnh của Luật Sở hữu trí tuệ vì DRM không phải là tác phẩm",
        "Chỉ bị coi là vi phạm nếu người bán đồng thời tự viết lại toàn bộ mã nguồn của trò chơi điện tử đó"
      ],
      "answer": 1,
      "explanation": "Mục 3.5.4 c) khẳng định DRM và chống can thiệp của game có thể là \"biện pháp công nghệ hữu hiệu\" theo khoản 10c Điều 4, và việc phát tán công cụ crack hay thiết bị kiểu R4 nhằm mục đích thương mại thuộc hành vi xâm phạm quyền tác giả tại khoản 5 Điều 28 Luật Sở hữu trí tuệ.",
      "term": "Khoản 5 Điều 28 Luật SHTT"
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
      "id": "c4-61",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "So với nguy cơ sao chép game trái phép ở Chương 3, thiệt hại do gian lận trong game (Chương 4) khác biệt ở thời điểm xảy ra như thế nào, và Chương 4 tổ chức nội dung chính theo tiêu chí nào?",
      "options": [
        "Thiệt hại do gian lận xảy ra trước khi phát hành game; Chương 4 tổ chức nội dung theo từng thể loại game từ đơn giản đến phức tạp.",
        "Thiệt hại do gian lận xảy ra trong khi trò chơi đang diễn ra; Chương 4 tổ chức nội dung theo điểm tấn công của kẻ gian lận (ứng dụng máy khách, đường truyền mạng, tự động hóa và luật chơi).",
        "Thiệt hại do gian lận chỉ xảy ra sau khi trò chơi ngừng vận hành; Chương 4 tổ chức nội dung theo mức độ xử phạt hành chính và hình sự.",
        "Thiệt hại do gian lận xảy ra ngay tại khâu biên dịch mã nguồn; Chương 4 tổ chức nội dung theo kiến trúc phần cứng của PC và máy chơi game console."
      ],
      "answer": 1,
      "explanation": "Phần mở đầu Chương 4 nêu rõ: sao chép trái phép gây thiệt hại trước khi người chơi bước vào trò chơi, còn gian lận gây thiệt hại trong khi trò chơi đang diễn ra. Chương 4 được tổ chức theo 'điểm tấn công' của kẻ gian: ứng dụng game (4.2), đường truyền mạng (4.3), công cụ tự động (4.4) và luật chơi, sự phối hợp giữa người chơi (4.5).",
      "term": "Cấu trúc phân loại theo điểm tấn công"
    },
    {
      "id": "c4-62",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "Trong định nghĩa gian lận dùng trong học phần ở mục 4.1.1a, vì sao cần đặc biệt lưu ý cụm từ 'ngoài ý đồ của nhà thiết kế'?",
      "options": [
        "Vì chỉ những hành vi có sự tham gia của phần mềm bên ngoài mới bị coi là trái ý đồ của nhà thiết kế.",
        "Vì mọi tính năng mà nhà thiết kế chưa kịp viết tài liệu hướng dẫn đều mặc định bị xem là gian lận.",
        "Vì luật chơi được lập trình thành phần mềm nên có thể tồn tại hành vi phần mềm không ngăn cản (như lỗi nhân đôi vật phẩm), do đó việc game cho phép làm được không đồng nghĩa hành vi đó hợp lệ.",
        "Vì nhà thiết kế luôn giữ quyền thay đổi luật chơi sau khi trận đấu kết thúc để hủy bỏ kết quả của người thắng."
      ],
      "answer": 2,
      "explanation": "Mục 4.1.1a nhấn mạnh: trong game máy tính, luật chơi được lập trình thành phần mềm. Có những hành vi phần mềm không ngăn cản (ví dụ khai thác lỗi nhân đôi vật phẩm) nhưng rõ ràng nhà thiết kế không hề muốn xảy ra, nên 'game cho phép làm được' không có nghĩa là hợp lệ.",
      "term": "Ngoài ý đồ của nhà thiết kế"
    },
    {
      "id": "c4-63",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "van-dung",
      "question": "Một người chơi chuyên nghiệp luyện tập nhiều năm giúp đạt tỷ lệ thắng rất cao bằng kỹ năng cá nhân trong game đối kháng trực tuyến, khiến nhiều người chơi mới nản lòng và rời bỏ game. Xét theo ba dấu hiệu nhận biết gian lận ở mục 4.1.1b, hành vi này được đánh giá như thế nào?",
      "options": [
        "Không phải gian lận, vì hai dấu hiệu cốt lõi (lợi thế không chính đáng và dùng phương tiện ngoài luật chơi) đều không thỏa mãn; kết quả đến từ kỹ năng hợp lệ.",
        "Là gian lận mức độ nhẹ, vì đã thỏa mãn dấu hiệu thứ ba là gây ảnh hưởng tâm lý khiến người chơi khác rời bỏ game.",
        "Là gian lận nếu tỷ lệ thắng vượt quá ngưỡng trung bình của cộng đồng, bất kể có dùng công cụ hỗ trợ hay không.",
        "Không xác định được nếu nhà phát hành chưa công bố bảng thống kê số giờ luyện tập của người chơi đó."
      ],
      "answer": 0,
      "explanation": "Theo mục 4.1.1b, hai dấu hiệu đầu là cốt lõi: (1) có lợi thế không chính đáng mà người trung thực dù giỏi đến đâu cũng không thể có bằng cách chơi bình thường và (2) dùng phương tiện ngoài luật chơi thay vì kỹ năng. Dấu hiệu thứ ba chỉ dùng đánh giá mức độ nghiêm trọng, không đủ để kết luận gian lận khi người chơi thắng bằng kỹ năng hợp lệ.",
      "term": "Hai dấu hiệu cốt lõi của gian lận"
    },
    {
      "id": "c4-64",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "tinh-huong",
      "question": "Một nhân viên vận hành (GM) của công ty phát hành game bí mật tạo vật phẩm siêu hiếm rồi chuyển cho tài khoản của người quen để tham gia tranh hạng. Đồng thời, công ty phát hành (không phải studio phát triển gốc) ban hành điều khoản cấm hành vi này. Theo định nghĩa học phần và quan điểm của Yan & Randell (2005), nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Đây không phải gian lận trong game mà chỉ là vi phạm nội quy lao động, vì định nghĩa gian lận chỉ áp dụng cho người chơi độc lập.",
        "Đây chỉ bị coi là gian lận nếu studio phát triển gốc (chứ không phải nhà vận hành) đã lập trình sẵn cơ chế chặn trong mã nguồn.",
        "Đây là lỗi thiết kế thuần túy của hệ thống quản trị, không liên quan đến khái niệm gian lận của người chơi.",
        "Đây là hành vi gian lận, vì định nghĩa bao gồm cả việc người chơi phối hợp với người bên trong nhà vận hành, và ranh giới hợp lệ còn do quy định của nhà vận hành quyết định."
      ],
      "answer": 3,
      "explanation": "Mục 4.1.1a ghi rõ định nghĩa gian lận bao gồm hành vi của người chơi 'một mình hoặc phối hợp với người khác, kể cả với người bên trong nhà vận hành'. Đồng thời, Yan & Randell (2005) nhấn mạnh vai trò quyết định của nhà vận hành (không nhất thiết là nhà phát triển game) thông qua quy định và điều khoản sử dụng.",
      "term": "Vai trò nhà vận hành và nội gián"
    },
    {
      "id": "c4-65",
      "chapter": 4,
      "section": "4.1.1 Khái niệm gian lận trong game",
      "difficulty": "co-ban",
      "question": "Ví dụ về trò chơi nhập vai trên trình duyệt 'Sonny' có khoảng 60 video hướng dẫn hack trên YouTube (Davis, 2009) cùng nhận định 'gian lận là cái giá của sự nổi tiếng' (Pritchard, 2000) minh họa cho nguyên nhân nào khiến game dễ bị gian lận?",
      "options": [
        "Chi phí thuê máy chủ vật lý quá cao khiến nhà phát triển không thể triển khai mã hóa đường truyền.",
        "Công cụ và kiến thức gian lận rất dễ tiếp cận với người không chuyên, đồng thời game càng thành công càng thu hút nhiều kẻ tấn công.",
        "Các trình duyệt web không hỗ trợ cơ chế lưu tệp tin cục bộ nên buộc phải để lộ mã nguồn cho người chơi.",
        "Người chơi game miễn phí luôn có trình độ lập trình cao hơn đội ngũ phát triển của nhà phát hành."
      ],
      "answer": 1,
      "explanation": "Ở mục 4.1.1d, ví dụ game 'Sonny' với khoảng 60 video hướng dẫn hack trên YouTube minh họa rằng công cụ và kiến thức gian lận rất phổ biến, người gian lận không cần là chuyên gia. Pritchard (2000) bổ sung quy luật: game càng thành công càng bị tấn công nhiều ('cái giá của sự nổi tiếng').",
      "term": "Cái giá của sự nổi tiếng"
    },
    {
      "id": "c4-66",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "co-ban",
      "question": "Khi nói về tác hại của gian lận đối với người chơi trung thực (mục 4.1.2a), hệ quả dây chuyền nào xảy ra khi nạn gian lận không được kiểm soát?",
      "options": [
        "Mất công bằng dẫn đến mất hứng thú, người chơi trung thực rời bỏ game làm cộng đồng thu hẹp, khiến những người ở lại càng gặp nhiều kẻ gian lận hơn.",
        "Người chơi trung thực tự động nâng cao kỹ năng nhanh hơn, giúp cộng đồng phát triển mạnh và kéo dài vòng đời trò chơi.",
        "Chỉ ảnh hưởng đến nhóm người chơi đứng đầu bảng xếp hạng, còn người chơi phổ thông hoàn toàn không chịu tác động.",
        "Làm tăng doanh thu quảng cáo cho nhà phát hành vì thời gian mỗi trận đấu kéo dài hơn bình thường."
      ],
      "answer": 0,
      "explanation": "Mục 4.1.2a mô tả rõ chuỗi hệ quả: mất công bằng -> mất hứng thú -> người chơi trung thực rời bỏ game -> cộng đồng thu hẹp dần -> tỷ lệ kẻ gian lận mà những người ở lại phải đối mặt ngày càng cao hơn. Pritchard (2000) khẳng định không có gian lận hay khai thác lỗi nào là 'vô hại'.",
      "term": "Hiệu ứng vòng xoáy rời bỏ game"
    },
    {
      "id": "c4-67",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "van-dung",
      "question": "Theo phân tích về tác hại đối với nhà phát hành ở mục 4.1.2b, nhận định nào sau đây mô tả ĐÚNG cả ba hướng thiệt hại và thực tế khắc phục tại RF Online Philippines (2008)?",
      "options": [
        "Nhà phát hành chỉ mất doanh thu trực tiếp từ bán vật phẩm; trong vụ RF Online Philippines, nhà vận hành chỉ cần xóa tiền ảo dư thừa mà không cần bồi thường người chơi.",
        "Tổn hại uy tín chỉ gói gọn trong một tựa game duy nhất; trong vụ RF Online Philippines, Level Up! Games đã đóng cửa trò chơi vĩnh viễn ngay khi phát hiện lỗi.",
        "Thiệt hại gồm giảm doanh thu, tổn hại uy tín (có thể lan sang sản phẩm khác của cùng nhà phát hành) và chi phí khắc phục lớn; vụ RF Online Philippines buộc phải quay lui dữ liệu và bồi thường khoảng 70.000 người chơi bằng thời gian chơi miễn phí và tiền trong game.",
        "Chi phí khắc phục chủ yếu là chi phí thuê máy chủ dự phòng; vụ RF Online Philippines chỉ ảnh hưởng khoảng 700 tài khoản nên được xử lý thủ công trong một ngày."
      ],
      "answer": 2,
      "explanation": "Mục 4.1.2b nêu ba hướng thiệt hại cho nhà phát hành: doanh thu giảm, uy tín bị tổn hại (hình ảnh xấu có thể ảnh hưởng tới các sản phẩm khác của cùng nhà phát hành) và chi phí khắc phục lớn. Trong sự cố RF Online Philippines (2008), Level Up! Games phải rollback dữ liệu và bồi thường cho khoảng 70.000 người chơi bằng thời gian chơi miễn phí và tiền trong game.",
      "term": "Thiệt hại ba hướng của nhà phát hành"
    },
    {
      "id": "c4-68",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "co-ban",
      "question": "Theo mục 4.1.2c, gian lận phá vỡ sự ổn định của nền kinh tế trong game thông qua ba cơ chế chính nào?",
      "options": [
        "Giảm phát do thiếu tiền ảo, tăng tốc độ tải bản đồ và hạn chế giao dịch liên máy chủ.",
        "Tăng thuế giao dịch trong game, giảm số lượng vật phẩm rơi từ quái và khóa chợ đấu giá.",
        "Độc quyền nhà phát hành, tăng giá gói thuê bao hàng tháng và giới hạn thời gian đăng nhập.",
        "Lạm phát do nhân bản tiền và vật phẩm, mất cân bằng cạnh tranh do bot thu thập tài nguyên suốt ngày đêm, và hình thành thị trường ngầm bán tài sản ảo lấy tiền thật."
      ],
      "answer": 3,
      "explanation": "Mục 4.1.2c chỉ rõ ba cách gian lận phá vỡ nền kinh tế trong game: (1) Lạm phát do nhân bản tiền/vật phẩm ngoài kiểm soát, (2) Mất cân bằng do bot cày tài nguyên suốt ngày đêm khiến người thật không thể cạnh tranh, và (3) Hình thành thị trường ngầm mua bán tài sản ảo lấy tiền thật ngoài kiểm soát nhà phát hành.",
      "term": "Tác hại lên nền kinh tế trong game"
    },
    {
      "id": "c4-69",
      "chapter": 4,
      "section": "4.1.2 Tác hại của gian lận",
      "difficulty": "tinh-huong",
      "question": "Một tựa game MMORPG chia bản đồ thế giới cho nhiều máy chủ vùng khác nhau phụ trách. Kẻ gian lợi dụng độ trễ đồng bộ giữa các máy chủ vùng để nhân bản vật phẩm hiếm rồi bán lấy vàng. Tham chiếu cách xử lý thực tế của Ultima Online (1997) ở mục 4.1.2b, đội ngũ phát triển có thể áp dụng biện pháp kỹ thuật nào để truy vết và xử lý triệt để các bản sao?",
      "options": [
        "Chặn hoàn toàn việc người chơi di chuyển giữa các vùng bản đồ trong suốt vòng đời của trò chơi.",
        "Gắn mã nhận dạng duy nhất cho từng vật phẩm hiếm để truy vết các bản sao trùng lặp, sau đó khóa hàng loạt tài khoản gian lận.",
        "Tăng độ trễ mạng nhân tạo trên toàn bộ máy chủ để tất cả người chơi đều có tốc độ cập nhật ngang nhau.",
        "Cho phép mọi người chơi tự do tạo vật phẩm hiếm nhằm triệt tiêu giá trị kinh tế của vật phẩm nhân bản."
      ],
      "answer": 1,
      "explanation": "Trong ví dụ Ultima Online (từ 1997) ở mục 4.1.2b, lỗi nhân bản vật phẩm hiếm lợi dụng độ trễ giữa các máy chủ phụ trách các vùng bản đồ khác nhau. Đội ngũ phát triển đã khắc phục bằng cách gắn mã nhận dạng cho từng vật phẩm hiếm để truy vết bản sao, sau đó khóa hàng loạt tài khoản gian lận.",
      "term": "Truy vết vật phẩm bằng mã nhận dạng"
    },
    {
      "id": "c4-70",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "co-ban",
      "question": "Trong ví dụ về trò chơi nhảy Audition ở mục 4.1.3a, kẻ gian dùng chương trình tự bấm phím mũi tên đúng nhịp theo mẫu một cách hoàn hảo thay vì tự chơi. Theo cách phân loại theo điểm tấn công của học phần, hành vi này thuộc nhóm nào?",
      "options": [
        "Nhóm 1: Can thiệp vào ứng dụng game trên máy người chơi.",
        "Nhóm 2: Can thiệp vào đường truyền mạng.",
        "Nhóm 3: Tự động hóa thao tác chơi.",
        "Nhóm 4: Lợi dụng luật chơi và sự phối hợp giữa người chơi."
      ],
      "answer": 2,
      "explanation": "Mục 4.1.3a xếp ví dụ dùng chương trình tự bấm phím mũi tên đúng nhịp trong game nhảy Audition vào Nhóm 3 (Tự động hóa thao tác chơi), nơi kẻ gian để máy tính chơi thay mình nhằm khai thác ưu thế tuyệt đối về tốc độ, độ chính xác và sức bền.",
      "term": "Phân loại theo điểm tấn công"
    },
    {
      "id": "c4-71",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "co-ban",
      "question": "Hành vi cố tình thoát trận khi sắp thua để hệ thống không tính là một trận thua được xếp vào nhóm mục đích gian lận nào theo mục 4.1.3b?",
      "options": [
        "Thao túng kết quả hoặc thời điểm.",
        "Tăng tài nguyên, chỉ số.",
        "Biết những thông tin bị che giấu.",
        "Vượt giới hạn năng lực con người."
      ],
      "answer": 0,
      "explanation": "Mục 4.1.3b chia mục đích gian lận thành 4 nhóm: tăng tài nguyên/chỉ số; biết thông tin bị che giấu; vượt giới hạn năng lực con người; và thao túng kết quả hoặc thời điểm (bao gồm hành động khi đã biết trước kết quả như vụ CNBC hoặc cố tình thoát trận khi sắp thua để không bị tính thua).",
      "term": "Phân loại theo mục đích gian lận"
    },
    {
      "id": "c4-72",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "tinh-huong",
      "question": "Trong một ván bài poker trực tuyến, hai người chơi ngồi cùng bàn bí mật gọi điện thoại cho nhau bên ngoài game để báo lá bài đang cầm nhằm ép người chơi còn lại. Nếu kết hợp cả hai cách phân loại thực hành (theo điểm tấn công và theo mục đích) ở mục 4.1.3, hành vi này được mô tả chính xác là gì?",
      "options": [
        "Nhóm 1 (can thiệp ứng dụng game) nhằm mục đích tăng tài nguyên, chỉ số.",
        "Nhóm 2 (can thiệp đường truyền mạng) nhằm mục đích thao túng kết quả hoặc thời điểm.",
        "Nhóm 3 (tự động hóa thao tác chơi) nhằm mục đích vượt giới hạn năng lực con người.",
        "Nhóm 4 (lợi dụng luật chơi và sự phối hợp giữa người chơi) nhằm mục đích biết những thông tin bị che giấu."
      ],
      "answer": 3,
      "explanation": "Theo mục 4.1.3a, việc nhiều người chơi poker online bí mật báo bài qua điện thoại thuộc Nhóm 4 (lợi dụng luật chơi và sự phối hợp giữa người chơi, không cần công cụ kỹ thuật). Theo mục 4.1.3b, mục đích của hành vi là biết bài trên tay đối thủ, thuộc nhóm 'biết những thông tin bị che giấu'.",
      "term": "Kết hợp hai cách phân loại thực hành"
    },
    {
      "id": "c4-73",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "van-dung",
      "question": "Trong bài báo tại hội thảo ACM NetGames 2005, vì sao Jeff Yan và Brian Randell đề xuất hệ thống 15 hình thức gian lận (A đến O), và 15 hình thức này được chia thành hai nhóm tính chất như thế nào?",
      "options": [
        "Vì các phân loại trước đó chỉ áp dụng cho game chơi đơn; 15 hình thức được chia đều thành 7 hình thức trên PC và 8 hình thức trên console.",
        "Vì các phân loại trước đó (kể cả của Pritchard) mang tính tùy hứng và chưa bao quát; trong 15 hình thức có 7 hình thức (A, B, C, D, E, F, H) đặc thù với game online và 8 hình thức chung cũng gặp ở các ứng dụng mạng khác.",
        "Vì Pritchard chỉ nêu 3 nhóm nên thiếu phần mạng; 15 hình thức được chia thành 10 hình thức tấn công phần cứng và 5 hình thức tấn công phần mềm.",
        "Vì cần thay thế hoàn toàn quy chuẩn ISO về bảo mật; 15 hình thức được chia thành 5 hình thức hợp pháp và 10 hình thức bất hợp pháp."
      ],
      "answer": 1,
      "explanation": "Mục 4.1.3d nêu rõ: Yan & Randell nhận xét các phân loại trước đó (kể cả Pritchard) mang tính 'tùy hứng', chưa bao quát. Trong 15 hình thức A-O, có 7 hình thức (A, B, C, D, E, F, H) mang ý nghĩa đặc thù với game online, còn 8 hình thức lại là 'chung', cũng gặp ở các ứng dụng mạng khác.",
      "term": "7 hình thức đặc thù trong 15 dạng A-O"
    },
    {
      "id": "c4-74",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "co-ban",
      "question": "Trong chiều phân loại thứ nhất 'Theo lỗ hổng bị khai thác' của Yan & Randell (2005), lỗ hổng được chia thành những nhánh nào?",
      "options": [
        "Lỗ hổng trong thiết kế hệ thống (gồm hệ thống game và hệ thống nền như hệ điều hành, mạng) và lỗ hổng ở con người (người chơi hoặc người của nhà vận hành).",
        "Lỗ hổng ở trình biên dịch mã nguồn và lỗ hổng ở card đồ họa của người chơi.",
        "Lỗ hổng trong giao thức TCP/IP và lỗ hổng trong cơ sở dữ liệu quan hệ.",
        "Lỗ hổng ở khâu phát hành đĩa vật lý và lỗ hổng ở khâu thanh toán trực tuyến."
      ],
      "answer": 0,
      "explanation": "Theo mục 4.1.3d, chiều thứ nhất (Theo lỗ hổng bị khai thác - khai thác cái gì?) của Yan & Randell gồm hai nhánh: (1) lỗ hổng trong thiết kế hệ thống (hệ thống game và hệ thống nền như hệ điều hành, mạng) và (2) lỗ hổng ở con người (người chơi hoặc người của nhà vận hành).",
      "term": "Chiều phân loại theo lỗ hổng bị khai thác"
    },
    {
      "id": "c4-75",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "van-dung",
      "question": "Theo chiều phân loại 'Theo hậu quả' của Yan & Randell (2005) ở mục 4.1.3d, phát biểu nào sau đây ghép ĐÚNG loại hậu quả với thuộc tính an ninh bị vi phạm?",
      "options": [
        "Lộ thông tin hoặc tài sản vi phạm tính sẵn sàng; từ chối dịch vụ vi phạm tính toàn vẹn.",
        "Sửa đổi trái phép đặc tính game vi phạm tính bí mật; giả danh vi phạm tính công bằng.",
        "Lộ thông tin hoặc tài sản vi phạm tính bí mật; sửa đổi trái phép đặc tính game vi phạm tính toàn vẹn; từ chối dịch vụ vi phạm tính sẵn sàng; giả danh vi phạm tính xác thực.",
        "Từ chối dịch vụ vi phạm tính xác thực; sửa đổi trái phép đặc tính game vi phạm tính sẵn sàng."
      ],
      "answer": 2,
      "explanation": "Mục 4.1.3d liệt kê chính xác 5 loại thất bại theo chiều hậu quả của Yan & Randell: lộ thông tin/tài sản (vi phạm tính bí mật), sửa đổi trái phép đặc tính game (vi phạm tính toàn vẹn), từ chối dịch vụ (vi phạm tính sẵn sàng), giả danh (vi phạm tính xác thực) và vi phạm tính công bằng.",
      "term": "Chiều phân loại theo hậu quả"
    },
    {
      "id": "c4-76",
      "chapter": 4,
      "section": "4.1.3 Phân loại các hình thức gian lận",
      "difficulty": "van-dung",
      "question": "Theo mục 4.1.3e, phần lớn các hình thức gian lận dù rất đa dạng đều bắt nguồn từ hai nguyên nhân gốc rễ nào trong cách xây dựng game?",
      "options": [
        "Game sử dụng công cụ đồ họa mã nguồn mở và không nén tệp âm thanh trước khi phát hành.",
        "Game không yêu cầu cấu hình máy cao và cho phép người chơi tự chọn độ phân giải màn hình.",
        "Game không tích hợp mạng xã hội và không giới hạn số lượng nhân vật trên mỗi tài khoản.",
        "Game tin vào dữ liệu gửi từ máy người chơi (sự tin cậy đặt sai chỗ) và gửi xuống máy người chơi những thông tin mà họ không cần biết (lộ thông tin)."
      ],
      "answer": 3,
      "explanation": "Mục 4.1.3e tổng kết hai điểm yếu chung: (1) Game tin vào dữ liệu gửi từ máy người chơi (tương ứng hình thức A 'sự tin cậy đặt sai chỗ' của Yan & Randell và 'máy khách có thẩm quyền' của Pritchard); (2) Game gửi xuống máy người chơi những thông tin họ không cần biết để chạy mượt ('lộ thông tin').",
      "term": "Hai nguyên nhân gốc rễ của gian lận"
    },
    {
      "id": "c4-77",
      "chapter": 4,
      "section": "4.1.4 Mô hình tin cậy",
      "difficulty": "co-ban",
      "question": "Theo bảng so sánh hai mô hình tin cậy ở mục 4.1.4b, hai điểm đánh đổi (hạn chế) kỹ thuật và chi phí chính của mô hình máy chủ toàn quyền so với máy khách toàn quyền là gì?",
      "options": [
        "Khả năng chống sửa dữ liệu kém hơn và không thể lưu trạng thái chính thức của trận đấu.",
        "Chi phí máy chủ cao (vì phải mô phỏng thế giới game) và cần kỹ thuật dự đoán phía máy khách cùng bù trễ để giữ cảm giác phản hồi mượt.",
        "Máy khách buộc phải gửi kết quả tính toán cuối cùng nên băng thông tải lên tăng gấp nhiều lần.",
        "Không thể áp dụng cho game nhiều người chơi trên máy tính cá nhân vì hệ điều hành không hỗ trợ."
      ],
      "answer": 1,
      "explanation": "Bảng so sánh ở mục 4.1.4b chỉ rõ: máy chủ toàn quyền chống sửa dữ liệu tốt, nhưng đánh đổi bằng chi phí máy chủ cao (phải mô phỏng thế giới game) và cảm giác phản hồi không tức thời tự nhiên như máy khách toàn quyền mà cần dự đoán phía máy khách và bù trễ để mượt.",
      "term": "Đánh đổi giữa máy khách và máy chủ toàn quyền"
    },
    {
      "id": "c4-78",
      "chapter": 4,
      "section": "4.1.4 Mô hình tin cậy",
      "difficulty": "tinh-huong",
      "question": "Trong một tựa game trực tuyến áp dụng mô hình máy chủ toàn quyền, người chơi A dùng công cụ sửa bộ nhớ trên máy mình để đổi chỉ số máu từ 100 thành 9999. Điều gì thực sự xảy ra khi người chơi A trúng đòn tấn công gây 120 sát thương trong trận đấu?",
      "options": [
        "Nhân vật của A vẫn bị hạ gục bình thường, vì việc sửa trên máy khách chỉ làm thay đổi con số hiển thị cục bộ, còn máy chủ vẫn trừ máu dựa trên giá trị thật là 100.",
        "Nhân vật của A còn lại 9879 máu và máy chủ tự động cập nhật lại cơ sở dữ liệu theo con số mới do máy khách báo lên.",
        "Trận đấu bị hủy ngay lập tức cho mọi người chơi vì máy chủ không thể xử lý hai con số máu khác nhau.",
        "Sát thương của đối thủ tự động bị giảm về 0 vì máy khách của A nắm quyền xác nhận trạng thái trúng hay trượt."
      ],
      "answer": 0,
      "explanation": "Mục 4.1.4b giải thích rõ: trong mô hình máy chủ toàn quyền, máy chủ giữ trạng thái chính thức của trò chơi; việc sửa máu trên máy khách chỉ làm thay đổi con số hiển thị, còn máy chủ vẫn trừ máu theo giá trị thật.",
      "term": "Giới hạn của sửa bộ nhớ trên máy chủ toàn quyền"
    },
    {
      "id": "c4-79",
      "chapter": 4,
      "section": "4.1.4 Mô hình tin cậy",
      "difficulty": "van-dung",
      "question": "Khi phân tích bước chuyển từ Diablo (1996) sang Diablo II (2000) trên Battle.net ở mục 4.1.4b, nhận định nào sau đây phản ánh ĐÚNG sự khác biệt giữa chế độ nhân vật 'realm' và nhân vật 'open' trong Diablo II?",
      "options": [
        "Cả nhân vật 'realm' và 'open' đều lưu trên ổ cứng người chơi nhưng 'realm' được nén bằng mật khẩu.",
        "Nhân vật 'realm' hoàn toàn miễn nhiễm với mọi cuộc tấn công trong suốt lịch sử game vì đã tách khỏi máy khách.",
        "Nhân vật 'realm' được lưu trên máy chủ của Blizzard nên tách khỏi ổ cứng người chơi, còn nhân vật 'open' vẫn lưu trên máy người chơi nên vẫn có thể bị sửa; tuy nhiên về sau các 'realm' vẫn từng bị tấn công.",
        "Nhân vật 'open' dùng kiến trúc máy chủ toàn quyền còn nhân vật 'realm' dùng kết nối ngang hàng để giảm tải cho Blizzard."
      ],
      "answer": 2,
      "explanation": "Ví dụ mục 4.1.4b chỉ rõ: Diablo II (2000) đưa ra các 'realm' lưu dữ liệu nhân vật trên máy chủ Blizzard (tách khỏi ổ cứng người chơi), trong khi nhân vật 'open' lưu cục bộ trên máy người chơi vẫn có thể bị sửa. Dù là bước chuyển điển hình sang máy chủ toàn quyền, về sau các realm vẫn từng bị tấn công.",
      "term": "Nhân vật Realm và Open trong Diablo II"
    },
    {
      "id": "c4-80",
      "chapter": 4,
      "section": "4.2 Các nguy cơ tấn công ứng dụng game",
      "difficulty": "co-ban",
      "question": "Theo tổng kết ở phần Ghi nhớ mục 4.2, nhóm biện pháp nào sau đây được liệt kê đầy đủ để phòng chống tấn công sửa bộ nhớ trong game?",
      "options": [
        "Chỉ cần mã hóa toàn bộ ổ cứng người chơi và cấm sử dụng chuột gaming có phím phụ.",
        "Chỉ cần dùng hàm băm không khóa cho tệp lưu game và yêu cầu đổi mật khẩu đăng nhập hàng tuần.",
        "Chỉ cần ẩn thư mục cài đặt game trên hệ điều hành và đổi tên tệp thực thi định kỳ.",
        "Không gửi dữ liệu thừa (Fog of War, PVS, nhìn trước), để máy chủ quyết định, làm rối dữ liệu (lưu tách, lưu gián tiếp, mã hóa đơn giản), đặt bẫy và áp dụng phạt mềm."
      ],
      "answer": 3,
      "explanation": "Phần Ghi nhớ mục 4.2 tổng kết chính xác các biện pháp phòng chống sửa bộ nhớ: không gửi dữ liệu thừa (Fog of War, PVS, nhìn trước), để máy chủ quyết định, làm rối dữ liệu (lưu tách, lưu gián tiếp, mã hóa đơn giản), bẫy và phạt mềm.",
      "term": "Biện pháp phòng chống sửa bộ nhớ"
    },
    {
      "id": "c4-81",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "co-ban",
      "question": "Trong hệ thống chống gian lận RICOCHET (Call of Duty) của Activision được mô tả ở mục 4.2.3a, hai cơ chế phạt mềm 'Disarm' và 'Cloaking' tác động lên kẻ gian bị phát hiện như thế nào?",
      "options": [
        "Disarm tước vũ khí của kẻ gian, còn Cloaking khiến kẻ gian không nhìn thấy những người chơi khác.",
        "Disarm làm giảm tốc độ khung hình xuống 10 FPS, còn Cloaking tự động xóa tệp cài đặt game trên ổ cứng.",
        "Disarm khóa chức năng trò chuyện thoại, còn Cloaking ẩn tên tài khoản của kẻ gian khỏi bảng xếp hạng.",
        "Disarm chặn địa chỉ IP của kẻ gian, còn Cloaking mã hóa toàn bộ gói tin mạng gửi về máy chủ."
      ],
      "answer": 0,
      "explanation": "Ví dụ ở mục 4.2.3a mô tả bốn cơ chế phạt mềm và bẫy của RICOCHET: Damage Shield (vô hiệu hóa sát thương chí mạng), Disarm (bị tước vũ khí), Cloaking (không nhìn thấy người chơi khác) và Hallucinations (tạo đối thủ giả chỉ kẻ gian mới thấy).",
      "term": "Cơ chế phạt mềm Disarm và Cloaking"
    },
    {
      "id": "c4-82",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "van-dung",
      "question": "Trên hệ điều hành Windows, cơ chế kỹ thuật nào giúp phần mềm chống gian lận cấp nhân (kernel-level anti-cheat) đối phó hiệu quả hơn với các công cụ gian lận dùng trình điều khiển riêng?",
      "options": [
        "Chạy trên trình duyệt web độc lập nên không bị ảnh hưởng bởi các tiến trình khác của Windows.",
        "Hoạt động ở chế độ nhân với quyền cao nhất (cùng mức hoặc cao hơn công cụ gian lận) để giám sát truy cập vào tiến trình game, phát hiện trình điều khiển đáng ngờ và chặn việc mở 'tay cầm' (handle) tới game.",
        "Tự động biên dịch lại mã nguồn nhân hệ điều hành Windows mỗi khi người chơi khởi động trò chơi.",
        "Chuyển toàn bộ quá trình xử lý đồ họa của game lên máy chủ đám mây để không còn tiến trình nào chạy trên máy người chơi."
      ],
      "answer": 1,
      "explanation": "Mục 4.2.3b giải thích: khi công cụ gian lận dùng driver ở chế độ nhân để đọc bộ nhớ và ẩn mình khỏi anti-cheat chế độ người dùng, anti-cheat cấp nhân đáp trả bằng quyền tương đương hoặc cao hơn để giám sát truy cập tiến trình game, phát hiện driver đáng ngờ và chặn việc mở tay cầm (handle) tới game.",
      "term": "Chặn mở tay cầm (handle) cấp nhân"
    },
    {
      "id": "c4-83",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "van-dung",
      "question": "Cuộc tranh luận xoay quanh anti-cheat cấp nhân (như Riot Vanguard hay rủi ro an ninh kiểu mhyprot2) ở mục 4.2.3b phản ánh mâu thuẫn cố hữu nào, và lập trường do Riot Games công bố về Vanguard là gì?",
      "options": [
        "Mâu thuẫn giữa đồ họa đẹp và dung lượng RAM; Riot Games công bố Vanguard chỉ hoạt động khi người chơi bật chế độ xếp hạng.",
        "Mâu thuẫn giữa tốc độ mạng và số lượng người chơi; Riot Games công bố người chơi có thể tắt Vanguard mà vẫn vào trận bình thường.",
        "Mâu thuẫn giữa nhu cầu có quyền cao trên máy người chơi để phát hiện gian lận với việc càng nhiều quyền thì càng nhiều rủi ro cho người dùng; Riot Games tuyên bố driver không thu thập dữ liệu ngoài phạm vi chống gian lận và có thể gỡ bỏ bất cứ lúc nào (nhưng khi đó không thể chơi game).",
        "Mâu thuẫn giữa hệ điều hành Windows và macOS; Riot Games công bố Vanguard đã được cơ quan tư pháp chứng nhận không bao giờ có lỗ hổng bảo mật."
      ],
      "answer": 2,
      "explanation": "Mục 4.2.3b chỉ rõ mâu thuẫn cố hữu: muốn phát hiện gian lận trên máy người chơi thì phải có quyền trên máy đó, mà càng nhiều quyền thì càng nhiều rủi ro. Riot Games tuyên bố Vanguard không thu thập hay gửi thông tin ngoài phạm vi chống gian lận và có thể gỡ bất cứ lúc nào (nhưng không chơi được game). Phần Ghi nhớ 4.2 cũng nhắc rủi ro an ninh của driver cấp nhân qua ví dụ mhyprot2.",
      "term": "Mâu thuẫn cố hữu của anti-cheat phía máy khách"
    },
    {
      "id": "c4-84",
      "chapter": 4,
      "section": "4.2.3 Phần mềm chống gian lận chuyên dụng",
      "difficulty": "tinh-huong",
      "question": "Một sinh viên mua lại một bộ máy tính đã qua sử dụng từ người khác, tạo tài khoản hoàn toàn mới và chưa từng cài bất kỳ phần mềm gian lận nào, nhưng vẫn bị hệ thống chống gian lận chặn ngay khi đăng nhập vào game. Tình huống này minh họa hạn chế nào của các mức xử lý vi phạm ở mục 4.2.3b?",
      "options": [
        "Chặn địa chỉ IP làm ảnh hưởng đến toàn bộ khu vực địa lý của nhà cung cấp dịch vụ mạng.",
        "Khóa tài khoản theo đợt (ban wave) gây nhầm lẫn giữa tài khoản mới tạo và tài khoản cũ.",
        "Trình điều khiển cấp nhân xung đột với phiên bản hệ điều hành cũ nên tự động khóa tài khoản.",
        "Cấm theo mã phần cứng (HWID ban) nhắm vào linh kiện vật lý nên người mua lại linh kiện hoặc máy cũ của kẻ gian trước đó có thể bị ảnh hưởng oan."
      ],
      "answer": 3,
      "explanation": "Mục 4.2.3b nêu rõ hai hạn chế của cấm theo mã phần cứng (HWID ban): mã phần cứng có thể bị công cụ gian lận làm giả, và người mua lại linh kiện cũ có thể bị ảnh hưởng oan do lệnh cấm gắn với linh kiện vật lý.",
      "term": "Tác dụng phụ của HWID ban với linh kiện cũ"
    },
    {
      "id": "c4-85",
      "chapter": 4,
      "section": "4.3 Các nguy cơ tấn công mạng để thực hiện gian lận",
      "difficulty": "van-dung",
      "question": "Theo phân tích của Davis (2009) ở phần mở đầu mục 4.3, điểm khác biệt cơ bản của gian lận qua đường truyền mạng so với tấn công ứng dụng ở mục 4.2 là gì, và vì sao game trên máy console lại đặc biệt đáng lo trước dạng tấn công này?",
      "options": [
        "Kẻ gian không nhất thiết phải sửa ứng dụng game mà chỉ cần làm chậm, đổi nội dung hoặc đánh lừa dữ liệu trên đường truyền; game trên console khó bị tấn công trực tiếp vào chương trình hơn nên kẻ gian thường chuyển sang nhắm vào đường truyền mạng.",
        "Kẻ gian bắt buộc phải giải mã hoàn toàn mã nguồn máy chủ trước khi can thiệp đường truyền; game trên console dễ bị tấn công hơn vì không dùng giao thức Internet chuẩn.",
        "Gian lận qua đường truyền mạng chỉ hoạt động khi người chơi ngắt kết nối Internet hoàn toàn; game trên console bị ảnh hưởng vì không có ổ cứng lưu dữ liệu.",
        "Gian lận qua đường truyền mạng chỉ làm thay đổi hiển thị đồ họa cục bộ; game trên console đáng lo vì phần cứng yếu hơn máy tính cá nhân."
      ],
      "answer": 0,
      "explanation": "Phần mở đầu mục 4.3 nêu rõ: với tấn công mạng, kẻ gian không nhất thiết phải sửa game mà chỉ cần làm dữ liệu trên đường đi bị chậm lại, đổi nội dung hoặc bị lừa. Theo Davis (2009), dạng tấn công này đặc biệt đáng lo với game trên console (nơi tấn công trực tiếp vào chương trình khó hơn) và game trực tuyến đông người chơi.",
      "term": "Đặc trưng tấn công đường truyền mạng"
    },
    {
      "id": "c4-86",
      "chapter": 4,
      "section": "4.3.1 Kiến trúc mạng và đồng bộ",
      "difficulty": "van-dung",
      "question": "Theo bảng so sánh kiến trúc mạng ở mục 4.3.1a, vì sao việc áp dụng các nguyên tắc giao dịch (ACID) trong kiến trúc khách - chủ lại thuận lợi hơn nhiều so với kiến trúc ngang hàng (peer-to-peer)?",
      "options": [
        "Vì kiến trúc khách - chủ không cần truyền gói tin qua Internet nên không bao giờ xảy ra mất gói.",
        "Vì kiến trúc khách - chủ quản lý trạng thái trên một cơ sở dữ liệu tập trung duy nhất, trong khi kiến trúc ngang hàng không có một bản gốc duy nhất của trận đấu.",
        "Vì kiến trúc ngang hàng bị hệ điều hành cấm sử dụng bất kỳ cơ chế khóa dữ liệu nào.",
        "Vì kiến trúc khách - chủ có chi phí hạ tầng thấp hơn nên dễ mua bản quyền hệ quản trị cơ sở dữ liệu."
      ],
      "answer": 1,
      "explanation": "Bảng so sánh ở mục 4.3.1a chỉ rõ: trong mô hình khách - chủ, việc áp dụng nguyên tắc giao dịch (ACID) tương đối dễ vì chỉ có một cơ sở dữ liệu; ngược lại, trong mô hình ngang hàng việc này rất khó vì mỗi máy giữ một bản riêng, không có bản gốc duy nhất.",
      "term": "Áp dụng ACID trong kiến trúc mạng game"
    },
    {
      "id": "c4-87",
      "chapter": 4,
      "section": "4.3.1 Kiến trúc mạng và đồng bộ",
      "difficulty": "tinh-huong",
      "question": "Một studio nhỏ phát triển game chiến thuật thời gian thực theo kiến trúc ngang hàng (peer-to-peer) để tiết kiệm chi phí hạ tầng máy chủ, nhưng lo ngại người chơi sửa dữ liệu trên máy mình rồi phát tán kết quả giả cho cả phòng. Theo gợi ý của mục 4.3.1b và Pritchard (2000), giải pháp thiết kế đồng bộ nào phù hợp nhất trong mô hình ngang hàng này?",
      "options": [
        "Dùng đồng bộ trạng thái (gửi kết quả) và yêu cầu tất cả các máy tin tuyệt đối vào gói tin nhận được sớm nhất.",
        "Chỉ định ngẫu nhiên một người chơi làm người kiểm duyệt thủ công và cấm gửi tin nhắn văn bản trong trận.",
        "Dùng đồng bộ hành động (gửi ý định), kết hợp để mỗi máy tự kiểm tra tính hợp lệ của lệnh từ máy khác và định kỳ so khớp trạng thái (kiểm tra đồng bộ) để phát hiện máy khách bị sửa hoặc lệch trạng thái.",
        "Lưu toàn bộ trạng thái trận đấu vào tệp văn bản không mã hóa trên máy người chơi có tốc độ mạng nhanh nhất."
      ],
      "answer": 2,
      "explanation": "Mục 4.3.1b nêu rõ: trong mô hình ngang hàng, gửi ý định (đồng bộ hành động) kết hợp với việc mỗi máy tự kiểm tra lệnh của máy khác và định kỳ so khớp trạng thái (Pritchard, 2000 gợi ý kiểm tra đồng bộ để phát hiện máy khách bị sửa hoặc lệch trạng thái) giúp hạn chế gian lận đáng kể.",
      "term": "Kiểm tra đồng bộ định kỳ trong mạng ngang hàng"
    },
    {
      "id": "c4-88",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "co-ban",
      "question": "Trong quy trình 4 bước của lớp kiểm tra đặt trước game (proxy phòng thủ) ở mục 4.3.3a, trách nhiệm kiểm tra được phân chia giữa proxy và lõi game như thế nào?",
      "options": [
        "Proxy chỉ kiểm tra hình thức (đúng mẫu, không hỏng/dị dạng, miền giá trị hợp lệ, không quan tâm diễn biến trận đấu); thông điệp đạt mới chuyển cho lõi game kiểm tra nội dung (hợp lý với tình huống hiện tại và nguồn hợp lệ).",
        "Proxy kiểm tra toàn bộ logic chiến đấu và số dư tài khoản của người chơi, còn lõi game chỉ kiểm tra định dạng gói tin.",
        "Proxy và lõi game chạy song song độc lập, chỉ cần một trong hai chốt chấp nhận là hành động của người chơi được thực hiện.",
        "Proxy chỉ ghi lại nhật ký mà không bao giờ loại bỏ gói tin, mọi quyết định từ chối đều dồn hết cho lõi game."
      ],
      "answer": 0,
      "explanation": "Mục 4.3.3a mô tả rõ 4 bước: thông điệp tới proxy -> proxy chỉ kiểm tra hình thức (đúng mẫu, không hỏng/dị dạng, trường nằm trong miền hợp lệ, không quan tâm chuyện đang xảy ra trong trận) -> đạt mới chuyển cho game kiểm tra nội dung (hợp lý với tình huống hiện tại, nguồn hợp lệ) -> qua cả hai chốt mới thực hiện hành động.",
      "term": "Quy trình kiểm tra hai chốt của proxy phòng thủ"
    },
    {
      "id": "c4-89",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "tinh-huong",
      "question": "Một đội ngũ kỹ thuật muốn giảm nguy cơ lõi máy chủ game bị khai thác khi xử lý trực tiếp dữ liệu thô từ Internet, đồng thời muốn tách biệt phần xử lý mạng khỏi phần lõi game để dùng được cho cả dự án khách - chủ lẫn dự án ngang hàng. Dựa theo phân tích của Davis (2009) ở mục 4.3.3b, thiết kế proxy phòng thủ nào đáp ứng đúng các mục tiêu này?",
      "options": [
        "Nhúng mã tường lửa trực tiếp vào vòng lặp đồ họa của lõi game để bỏ qua bước trung chuyển gói tin.",
        "Đặt proxy phòng thủ phía trước để kiểm tra mẫu, kiểm soát truy cập, xác thực nguồn, ghi nhật ký đáng ngờ và chuyển thông điệp sang dạng biểu diễn nội bộ riêng trước khi đưa vào lõi game.",
        "Chỉ triển khai proxy phòng thủ cho game khách - chủ vì kiến trúc ngang hàng không thể đặt lớp kiểm tra trung gian.",
        "Cho phép proxy chuyển thẳng dữ liệu thô chưa chuẩn hóa vào lõi game để giảm thời gian xử lý của CPU."
      ],
      "answer": 1,
      "explanation": "Mục 4.3.3b (Davis, 2009) nêu rõ: ngoài kiểm tra mẫu, proxy còn có thể chuyển thông điệp sang dạng biểu diễn riêng bên trong để game không phải làm việc trực tiếp với dữ liệu thô từ bên ngoài, kiểm soát truy cập, xác thực nguồn, ghi nhật ký đáng ngờ, dùng được cho cả game khách - chủ lẫn ngang hàng và giúp tách phần mạng khỏi lõi game.",
      "term": "Chức năng mở rộng của proxy phòng thủ"
    },
    {
      "id": "c4-90",
      "chapter": 4,
      "section": "4.3.3 Lớp kiểm tra đặt trước game",
      "difficulty": "tinh-huong",
      "question": "Khi thiết kế hệ thống cho một game trực tuyến rất đông người chơi, một kỹ sư đề xuất lưu toàn bộ trạng thái túi đồ, lượng vàng và bối cảnh trận đấu của từng người chơi ngay bên trong proxy phòng thủ để proxy có thể tự từ chối các yêu cầu 'không đủ tiền mua kiếm' trước khi tới lõi game. Theo khuyến nghị của Davis (2009) ở mục 4.3.3b, đề xuất này có nhược điểm lớn nào?",
      "options": [
        "Làm cho proxy không còn khả năng kiểm tra định dạng mẫu của gói tin mạng gửi đến.",
        "Khiến người chơi không thể kết nối vào game nếu sử dụng tường lửa cá nhân trên Windows.",
        "Bắt buộc lõi game phải chuyển từ mô hình máy chủ toàn quyền sang mô hình ngang hàng để đồng bộ vàng.",
        "Phá vỡ tính không lưu trạng thái (stateless) của proxy, làm mất khả năng nhân thành nhiều bản chạy song song với chi phí thấp để phục vụ đông người chơi và làm mờ ranh giới kiểm tra hình thức với kiểm tra nội dung của game."
      ],
      "answer": 3,
      "explanation": "Mục 4.3.3a và 4.3.3b (Davis, 2009) nhấn mạnh proxy chỉ nên kiểm tra hình thức và được thiết kế không lưu trạng thái (stateless) về từng người chơi, nhờ đó có thể nhân thành nhiều bản chạy song song với chi phí thấp để phục vụ nhiều người chơi hơn, còn việc kiểm tra nội dung gắn với trạng thái trận đấu (như đủ vàng hay không) thuộc về lõi game.",
      "term": "Tách biệt kiểm tra hình thức và trạng thái ở proxy"
    },
    {
      "id": "c4-91",
      "chapter": 4,
      "section": "4.4 Hỗ trợ tự động cho người chơi",
      "difficulty": "co-ban",
      "question": "Trong bảng phân loại gian lận ở Chương 4, nhóm 'hỗ trợ tự động cho người chơi' (mục 4.4) tương ứng với nhóm nào của Pritchard (2000) và hình thức nào của Yan & Randell (2005)?",
      "options": [
        "Nhóm 'tăng cường phản xạ' của Pritchard (2000) và hình thức E 'lợi dụng trí tuệ máy' của Yan & Randell (2005).",
        "Nhóm 'khai thác lỗi thiết kế' của Pritchard (2000) và hình thức L 'khai thác lỗi hoặc kẽ hở' của Yan & Randell (2005).",
        "Nhóm 'can thiệp đường truyền' của Pritchard (2000) và hình thức D 'gian lận liên quan đến tài sản ảo' của Yan & Randell (2005).",
        "Nhóm 'sửa đổi dữ liệu cục bộ' của Pritchard (2000) và hình thức A 'thông đồng giữa người chơi' của Yan & Randell (2005)."
      ],
      "answer": 0,
      "explanation": "Phần mở đầu mục 4.4 nêu rõ nhóm hỗ trợ tự động tương ứng với nhóm 'tăng cường phản xạ' của Pritchard (2000) và hình thức E 'lợi dụng trí tuệ máy' của Yan & Randell (2005).",
      "term": "Hỗ trợ tự động"
    },
    {
      "id": "c4-92",
      "chapter": 4,
      "section": "4.4.1 Khái niệm hỗ trợ tự động và ranh giới với gian lận",
      "difficulty": "co-ban",
      "question": "Theo dải liên tục phân loại hỗ trợ tự động ở mục 4.4.1, chế độ tự đánh (auto-battle) được nhà phát hành xây sẵn trong nhiều game di động thuộc nhóm nào và vì sao không bị coi là gian lận?",
      "options": [
        "Nhóm vùng xám, vì người chơi vẫn phải bật thủ công trước mỗi trận đấu.",
        "Nhóm hợp lệ do nhà phát hành cung cấp, vì tính năng áp dụng như nhau cho mọi người nên không phá vỡ sự công bằng.",
        "Nhóm gian lận nhẹ, chỉ được bỏ qua do nhà phát hành không đủ công cụ kiểm soát trên thiết bị di động.",
        "Nhóm công cụ bên ngoài được cấp phép tạm thời, tùy thuộc vào phần cứng điện thoại của từng người chơi."
      ],
      "answer": 1,
      "explanation": "Mục 4.4.1 xếp chế độ tự đánh tích hợp sẵn trong game di động vào nhóm 'Hợp lệ - do nhà phát hành cung cấp': một tính năng ai cũng dùng được và được nhà phát hành cho phép thì không phá vỡ công bằng.",
      "term": "Hỗ trợ tự động hợp lệ"
    },
    {
      "id": "c4-93",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động phổ biến",
      "difficulty": "co-ban",
      "question": "Theo mục 4.4.2, dạng công cụ tự động đơn giản nhất, gồm một chuỗi thao tác bàn phím hoặc chuột được lập trình sẵn để kích hoạt chỉ bằng một lệnh, được gọi là gì?",
      "options": [
        "Triggerbot.",
        "Bot cày cuốc (farming bot).",
        "Macro.",
        "Công cụ chơi mạnh (strong play tool)."
      ],
      "answer": 2,
      "explanation": "Mục 4.4.2 định nghĩa Macro là một chuỗi thao tác bàn phím, chuột được lập trình sẵn để kích hoạt bằng một lệnh và là dạng công cụ tự động đơn giản nhất.",
      "term": "Macro"
    },
    {
      "id": "c4-94",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động phổ biến",
      "difficulty": "co-ban",
      "question": "Ví dụ về trò chơi nhảy Audition (nơi người chơi phải bấm phím mũi tên đúng nhịp theo một mẫu đơn giản) do Davis (2009) nêu ở mục 4.4.2 minh họa cho dạng công cụ tự động nào?",
      "options": [
        "Tấn công lập danh mục (catalog attack).",
        "Bot cày cuốc (farming bot).",
        "Triggerbot dựa trên màu điểm ảnh.",
        "Bot phản xạ / bot nhịp điệu."
      ],
      "answer": 3,
      "explanation": "Davis (2009) lấy ví dụ game nhảy Audition trong mục 4.4.2 để minh họa cho bot phản xạ / bot nhịp điệu: máy tính bấm phím đúng thời điểm hoàn hảo hơn bất kỳ người chơi nào.",
      "term": "Bot phản xạ / bot nhịp điệu"
    },
    {
      "id": "c4-95",
      "chapter": 4,
      "section": "4.4.2 Các dạng công cụ tự động phổ biến",
      "difficulty": "van-dung",
      "question": "Khi bàn về công cụ 'chơi mạnh' (strong play tool) như phần mềm gợi ý nước đi trong cờ vua trực tuyến, Yan & Randell (2005) nhận xét mức độ nguy hiểm của dạng công cụ này phụ thuộc vào hai yếu tố nào?",
      "options": [
        "Khả năng mô hình hóa trò chơi thành bài toán tính toán và trình độ trí tuệ nhân tạo tại thời điểm đó.",
        "Tốc độ đường truyền mạng của máy chủ và dung lượng bộ nhớ trống trên máy người chơi.",
        "Số lượng người chơi trực tuyến đồng thời và mức giá bán vật phẩm trong cửa hàng game.",
        "Việc game chạy trên máy tính hay điện thoại và ngôn ngữ lập trình dùng để viết máy khách."
      ],
      "answer": 0,
      "explanation": "Mục 4.4.2 trích nhận xét của Yan & Randell (2005) khi phân tích cờ vua trực tuyến: mức độ nguy hiểm của công cụ chơi mạnh phụ thuộc vào việc game có mô hình hóa được thành bài toán tính toán hay không và trình độ trí tuệ nhân tạo tại thời điểm đó.",
      "term": "Công cụ chơi mạnh (Strong play tool)"
    },
    {
      "id": "c4-96",
      "chapter": 4,
      "section": "4.4.4 Hệ quả của bot và RMT",
      "difficulty": "co-ban",
      "question": "Theo mục 4.4.4, khi bot được sử dụng ở quy mô lớn để kiếm tiền, dây chuyền kinh tế ngầm vận hành theo trình tự nào sau đây?",
      "options": [
        "Người mua trả tiền thật cho nhà phát hành -> nhà phát hành phát hành vật phẩm -> bot thu gom lại để bán cho người chơi mới.",
        "Bot hoặc người được thuê thu gom tài nguyên -> tài nguyên được bán qua các trang trung gian -> người mua trả tiền thật -> tiền ảo được chuyển vào tài khoản người mua trong game.",
        "Trang trung gian thuê máy chủ game -> chỉnh sửa trực tiếp cơ sở dữ liệu -> gửi thẳng mã nạp tiền ảo cho người mua.",
        "Người chơi tự viết macro cá nhân -> đổi trực tiếp lấy tiền mặt từ hệ thống ngân hàng tích hợp sẵn trong game."
      ],
      "answer": 1,
      "explanation": "Mục 4.4.4 mô tả rõ dây chuyền kinh tế ngầm gồm 4 mắt xích theo thứ tự: bot hoặc người được thuê thu gom tài nguyên -> bán qua trang trung gian -> người mua trả tiền thật -> chuyển tiền ảo vào tài khoản người mua trong game.",
      "term": "Dây chuyền kinh tế ngầm (RMT)"
    },
    {
      "id": "c4-97",
      "chapter": 4,
      "section": "4.4.4 Hệ quả của bot và RMT",
      "difficulty": "van-dung",
      "question": "Theo mục 4.4.4, mối quan hệ giữa 'dùng bot (botting)' với 'cày tài nguyên để bán (gold farming)' và 'cày thuê (boosting/power-leveling)' là gì, và ví dụ Blizzard năm 2005-2006 minh họa điều gì?",
      "options": [
        "Botting chỉ phục vụ cày thuê chứ không phục vụ cày tài nguyên; Blizzard đã hợp pháp hóa RMT để thu thuế giao dịch.",
        "Botting đồng nghĩa hoàn toàn với RMT; Blizzard chỉ cảnh cáo nhẹ mà không khóa tài khoản người chơi.",
        "Botting là công cụ tự động hóa có thể phục vụ cả gold farming lẫn boosting; Blizzard cấm RMT trong điều khoản sử dụng và đã khóa hàng nghìn tài khoản World of Warcraft liên quan.",
        "Gold farming bắt buộc dùng người thật nên không liên quan đến botting; Blizzard chỉ xử lý các trang web trung gian chứ không xử lý tài khoản trong game."
      ],
      "answer": 2,
      "explanation": "Mục 4.4.4 phân biệt rõ: dùng bot (botting) là công cụ tự động hóa có thể phục vụ cả cày tài nguyên để bán lẫn cày thuê; còn nhiều nhà phát hành cấm RMT, điển hình là Blizzard đã khóa hàng nghìn tài khoản World of Warcraft trong giai đoạn 2005-2006.",
      "term": "Botting và RMT"
    },
    {
      "id": "c4-98",
      "chapter": 4,
      "section": "4.4.5 Phát hiện và hạn chế công cụ tự động",
      "difficulty": "van-dung",
      "question": "Theo phân tích của Irdeto được dẫn trong mục 4.4.5a, vì sao việc phát hiện các công cụ tự động hóa đầu vào hiện đại từ phía máy người chơi bị hạn chế tầm nhìn, và phân tích hành vi phía máy chủ tập trung vào yếu tố nào?",
      "options": [
        "Vì các công cụ này mã hóa toàn bộ ổ cứng máy khách; máy chủ chỉ cần kiểm tra địa chỉ IP đăng nhập.",
        "Vì các công cụ này tự động gỡ bỏ phần mềm diệt virus; máy chủ phải yêu cầu người chơi chụp ảnh màn hình định kỳ.",
        "Vì các công cụ này chỉ chạy trên máy chủ đám mây; máy chủ game phải chặn toàn bộ kết nối từ nhà mạng nước ngoài.",
        "Vì các công cụ này hoạt động mà không sửa tệp hay cấu trúc bộ nhớ game; máy chủ tập trung theo dõi nhịp và độ ổn định của đầu vào (thời gian trực tuyến, độ đều đặn, khoảng cách bấm phím)."
      ],
      "answer": 3,
      "explanation": "Irdeto chỉ ra rằng công cụ tự động hóa đầu vào hiện đại thường không sửa file hay cấu trúc bộ nhớ game nên anti-cheat máy khách bị hạn chế tầm nhìn; phân tích hành vi phía máy chủ theo dõi nhịp và độ ổn định của đầu vào khiến kẻ gian khó né tránh hơn nhiều.",
      "term": "Phân tích hành vi phía máy chủ"
    },
    {
      "id": "c4-99",
      "chapter": 4,
      "section": "4.4.5 Phát hiện và hạn chế công cụ tự động",
      "difficulty": "tinh-huong",
      "question": "Một nhóm phát triển game chiến thuật trực tuyến lo ngại bot sẽ thống trị chế độ đấu hạng nếu lối chơi quá đơn điệu. Dựa trên nhận định của Davis (2009) ở mục 4.4.5d về năng lực của phần lớn người viết bot, giải pháp thiết kế nào khai thác đúng điểm yếu này?",
      "options": [
        "Tăng chiều sâu chiến lược cho lối chơi vì phần lớn người viết bot không phải chuyên gia trí tuệ nhân tạo, nên trò chơi càng đòi hỏi tư duy chiến lược sâu càng khó tự động hóa.",
        "Yêu cầu người chơi nhập mật khẩu mới sau mỗi 5 phút thi đấu để buộc bot dừng hoạt động.",
        "Giảm tốc độ khung hình của trò chơi xuống mức tối thiểu để phần mềm tự động không đọc kịp màn hình.",
        "Tắt hoàn toàn hệ thống bảng xếp hạng để người viết bot không còn động lực cạnh tranh."
      ],
      "answer": 0,
      "explanation": "Mục 4.4.5d dẫn nhận định của Davis (2009): phần lớn người viết bot không phải chuyên gia trí tuệ nhân tạo, do đó game có lối chơi càng đòi hỏi chiều sâu chiến lược thì càng khó bị tự động hóa.",
      "term": "Tăng chiều sâu chiến lược"
    },
    {
      "id": "c4-100",
      "chapter": 4,
      "section": "4.5 Các giải pháp thiết kế game phòng ngừa gian lận",
      "difficulty": "co-ban",
      "question": "Theo nguyên lý chung của vòng đời phát triển an toàn được nhắc lại ở phần mở đầu mục 4.5 (dẫn Davis, 2009), chi phí khắc phục một vấn đề an toàn trong game thay đổi như thế nào theo thời điểm phát hiện?",
      "options": [
        "Phát hiện ở giai đoạn thiết kế tốn kém nhất vì phải thay đổi toàn bộ ý tưởng ban đầu.",
        "Càng được phát hiện muộn (từ thiết kế, lập trình, thử nghiệm đến sau khi phát hành) thì chi phí khắc phục càng lớn.",
        "Chi phí khắc phục là như nhau ở mọi giai đoạn nếu đội ngũ sử dụng kiến trúc máy chủ toàn quyền.",
        "Phát hiện sau khi phát hành có chi phí thấp nhất vì có thể tận dụng người chơi báo cáo lỗi miễn phí."
      ],
      "answer": 1,
      "explanation": "Phần mở đầu mục 4.5 khẳng định: cân nhắc an toàn ngay trong thiết kế là cách dùng nguồn lực hiệu quả nhất; vấn đề càng phát hiện muộn (từ thiết kế, lập trình, thử nghiệm tới sau phát hành) thì chi phí khắc phục càng lớn.",
      "term": "An toàn ngay từ thiết kế"
    },
    {
      "id": "c4-101",
      "chapter": 4,
      "section": "4.5.1 Lỗi thiết kế bị khai thác (design exploit)",
      "difficulty": "van-dung",
      "question": "Bên cạnh phương pháp chơi thử bằng giấy bút (paper prototyping), mục 4.5.1 đề xuất thêm hai biện pháp thực hành nào trước khi phát hành để phát hiện sớm kẽ hở thiết kế và lỗi cân bằng kinh tế?",
      "options": [
        "Cài đặt phần mềm chống gian lận cấp nhân và mã hóa toàn bộ gói tin mạng.",
        "Thuê công ty luật soạn thảo điều khoản sử dụng và đăng ký bản quyền hình ảnh nhân vật.",
        "Dùng mô hình bảng tính để kiểm tra cân bằng kinh tế (nguồn tạo tiền - nơi tiêu tiền) và cho một nhóm thử nghiệm đóng vai kẻ gian.",
        "Tăng cấu hình máy chủ gấp đôi và tắt chức năng giao dịch giữa người chơi trong tháng đầu tiên."
      ],
      "answer": 2,
      "explanation": "Mục 4.5.1 nêu rõ ngoài paper prototyping, hai biện pháp rất hữu ích trước khi phát hành là dùng mô hình bảng tính kiểm tra cân bằng kinh tế (nguồn tạo tiền - nơi tiêu tiền) và cho một nhóm thử nghiệm 'đóng vai kẻ gian'.",
      "term": "Kiểm tra cân bằng kinh tế"
    },
    {
      "id": "c4-102",
      "chapter": 4,
      "section": "4.5.1 Lỗi thiết kế bị khai thác (design exploit)",
      "difficulty": "tinh-huong",
      "question": "Trước ngày ra mắt một game nhập vai trực tuyến, ban quản lý cắt bỏ bước phân tích luật chơi và kiểm thử hệ thống kinh tế để tập trung toàn lực trau chuốt đồ họa cho kịp lịch phát hành. Theo phân tích của Davis (2009) và ví dụ Age of Conan (5/2008) ở mục 4.5.1, hệ quả nào dễ xảy ra nhất ngay sau khi mở máy chủ?",
      "options": [
        "Máy chủ lập tức bị tấn công từ chối dịch vụ (DDoS) do đồ họa quá nặng.",
        "Người chơi không thể đăng nhập vì tệp cài đặt bị thiếu chữ ký số.",
        "Phần mềm chống gian lận xung đột với trình điều khiển card đồ họa của người chơi.",
        "Người chơi sớm phát hiện kẽ hở luật chơi để lên cấp tối đa hoặc trục lợi ngoài ý muốn mà không cần sửa mã, buộc nhà phát hành vừa vá gấp vừa khó xử với các tài khoản đã hưởng lợi."
      ],
      "answer": 3,
      "explanation": "Davis (2009) chỉ ra nguyên nhân phổ biến của lỗi thiết kế là vội vàng hoàn thành, tập trung vào đồ họa và phần 'trang trí' hơn là kiểm tra luật chơi. Vụ Age of Conan (5/2008) minh họa việc người chơi lên cấp tối đa 80 chỉ sau vài ngày nhờ lỗi, khiến Funcom phải vá lỗi và đối mặt bài toán xử lý nhân vật đã lên cấp.",
      "term": "Kẽ hở thiết kế (Design loophole)"
    },
    {
      "id": "c4-103",
      "chapter": 4,
      "section": "4.5.2 Thông đồng giữa người chơi (collusion)",
      "difficulty": "co-ban",
      "question": "Theo mục 4.5.2, vì sao Davis (2009) cho rằng chỉ đơn thuần ban hành quy định cấm thông đồng trong game trực tuyến thường là vô ích?",
      "options": [
        "Vì khi chơi trực tuyến, nhà phát hành không thể ngăn người chơi liên lạc với nhau bên ngoài trò chơi (như gọi điện thoại, nhắn tin hay ngồi cạnh nhau).",
        "Vì thông đồng luôn đi kèm với việc sửa đổi mã nguồn máy chủ nên luật chơi không điều chỉnh được.",
        "Vì pháp luật các nước không cho phép nhà phát hành đưa điều khoản cấm hợp tác vào thỏa thuận người dùng.",
        "Vì mọi hình thức thông đồng đều không tạo ra lợi thế đáng kể trong các trò chơi thông tin ẩn."
      ],
      "answer": 0,
      "explanation": "Mục 4.5.2 giải thích thông đồng là một trong những vấn đề khó chống nhất vì khi chơi trực tuyến không thể ngăn người chơi liên lạc ngoài game (điện thoại, tin nhắn, ngồi cạnh nhau), nên chỉ đặt luật cấm thường vô ích.",
      "term": "Thông đồng (Collusion)"
    },
    {
      "id": "c4-104",
      "chapter": 4,
      "section": "4.5.2 Thông đồng giữa người chơi (collusion)",
      "difficulty": "van-dung",
      "question": "Trong bốn giải pháp thiết kế xử lý thông đồng ở mục 4.5.2, hai cơ chế 'biến thông đồng thành cơ chế hợp tác hợp lệ' và 'cho phép đặt cược phụ' hoạt động dựa trên nguyên lý nào?",
      "options": [
        "Cả hai đều ẩn hoàn toàn tên tài khoản người chơi để họ không thể tìm thấy nhau trong trận đấu.",
        "Cho phép hợp tác (đội, bang hội, liên minh) khiến mọi người có cơ hội như nhau nên phối hợp không còn là gian lận; cho phép đặt cược phụ ủng hộ hoặc chống lại bất kỳ ai làm giảm lợi ích của việc thông đồng.",
        "Cả hai đều yêu cầu người chơi bật camera và micro suốt ván đấu để máy chủ giám sát liên lạc ngoài game.",
        "Cho phép hợp tác giúp giảm tải máy chủ, còn đặt cược phụ nhằm tăng thời gian giữ chân người chơi ở lại sảnh chờ."
      ],
      "answer": 1,
      "explanation": "Mục 4.5.2 nêu rõ: khi hợp tác được cho phép (đội, bang hội, liên minh), việc phối hợp không còn là gian lận và mọi người bình đẳng; trong game cá cược, cho phép cược ủng hộ hoặc chống lại bất kỳ ai sẽ làm giảm lợi ích của việc thông đồng.",
      "term": "Thiết kế chống thông đồng"
    },
    {
      "id": "c4-105",
      "chapter": 4,
      "section": "4.5.3 Điểm yếu đặc thù theo thể loại game",
      "difficulty": "van-dung",
      "question": "Theo Bảng 4.15 ở mục 4.5.3, điểm yếu an toàn chính của thể loại game 'tốc độ, phản xạ' là gì và hướng khắc phục bằng thiết kế nào được đề xuất?",
      "options": [
        "Dễ bị lập danh mục câu hỏi; khắc phục bằng cách thêm câu hỏi mồi và tổ chức vòng cuối trực tiếp.",
        "Dễ bị lộ thông tin bài và đặt cược muộn; khắc phục bằng cách đóng cược đúng thời điểm và xác minh danh tính.",
        "Dễ bị bot vì chỉ cần bấm đúng và nhanh; khắc phục bằng cách cho kết quả phụ thuộc cả trạng thái nhân vật, giảm tốc độ hoặc biến tình huống nhanh thành mini-game.",
        "Dễ bị công cụ chơi mạnh vét cạn lời giải; khắc phục bằng cách tắt hoàn toàn chế độ chơi trực tuyến."
      ],
      "answer": 2,
      "explanation": "Bảng 4.15 ở mục 4.5.3 chỉ rõ game tốc độ, phản xạ dễ bị bot vì chỉ cần bấm đúng và nhanh; hướng khắc phục là cho kết quả phụ thuộc cả trạng thái nhân vật, giảm tốc độ, hoặc biến tình huống nhanh thành mini-game.",
      "term": "Điểm yếu game tốc độ, phản xạ"
    },
    {
      "id": "c4-106",
      "chapter": 4,
      "section": "4.5.3 Điểm yếu đặc thù theo thể loại game",
      "difficulty": "tinh-huong",
      "question": "Một cổng game bài và cá cược trực tuyến bị phàn nàn về tình trạng kẻ gian đọc trộm bài đối thủ trên máy khách, đặt cược muộn khi đã biết diễn biến và lập nhóm thông đồng ép người chơi lẻ. Dựa theo Bảng 4.15 ở mục 4.5.3, bộ biện pháp nào giải quyết đúng các điểm yếu này?",
      "options": [
        "Thêm yếu tố ngẫu nhiên như gió, mặt cỏ và chuyển mô hình vật lý lên máy chủ.",
        "Tăng tốc độ chia bài lên mức cực nhanh và biến mỗi lượt đánh thành một mini-game phản xạ.",
        "Không công bố luật chơi chi tiết và thay đổi bộ câu hỏi sau mỗi tuần thi đấu.",
        "Để máy chủ giữ bài và chỉ gửi bài của chính người chơi, đóng cược đúng thời điểm, kết hợp phân tích thống kê và xác minh danh tính."
      ],
      "answer": 3,
      "explanation": "Theo Bảng 4.15 (mục 4.5.3), với thể loại game bài và cá cược (điểm yếu: thông đồng, lộ thông tin bài, đặt cược muộn), hướng khắc phục gồm: máy chủ giữ bài và chỉ gửi bài của chính người chơi, đóng cược đúng thời điểm, phân tích thống kê và xác minh danh tính.",
      "term": "Điểm yếu game bài, cá cược"
    },
    {
      "id": "c4-107",
      "chapter": 4,
      "section": "4.5.3 Điểm yếu đặc thù theo thể loại game",
      "difficulty": "co-ban",
      "question": "Theo Bảng 4.15 ở mục 4.5.3, với thể loại game 'chữ, số, giải đố' (vốn dễ bị công cụ chơi mạnh gợi ý và vét cạn lời giải), hướng khắc phục nào được Davis (2009) đề xuất?",
      "options": [
        "Hạn chế tính cạnh tranh trực tuyến hoặc thay đổi cơ chế chơi.",
        "Đặt toàn bộ mô hình vật lý trên máy chủ và thêm yếu tố ngẫu nhiên như gió.",
        "Tích hợp phần mềm chống gian lận cấp nhân để chặn toàn bộ trình duyệt web.",
        "Bắt buộc người chơi thi đấu theo cặp ngẫu nhiên như trò bài Königrufen."
      ],
      "answer": 0,
      "explanation": "Bảng 4.15 ở mục 4.5.3 ghi rõ đối với game chữ, số, giải đố (điểm yếu: bị công cụ chơi mạnh gợi ý và vét cạn lời giải), hướng khắc phục là hạn chế tính cạnh tranh trực tuyến hoặc thay đổi cơ chế chơi.",
      "term": "Điểm yếu game chữ, số, giải đố"
    },
    {
      "id": "c4-108",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "van-dung",
      "question": "Theo Nguyên tắc 4 (Trừu tượng hóa cơ chế) và Nguyên tắc 7 (Có chính sách rõ ràng cho các tình huống 'xám') trong mục 4.5.4, phát biểu nào sau đây mô tả đúng yêu cầu của cả hai nguyên tắc?",
      "options": [
        "Nguyên tắc 4 yêu cầu ẩn mã nguồn bằng kỹ thuật làm rối; Nguyên tắc 7 yêu cầu cấm mọi bản mở rộng giao diện.",
        "Nguyên tắc 4 cho kết quả phụ thuộc vào sự kết hợp lựa chọn của nhiều bên thay vì chỉ tốc độ tay; Nguyên tắc 7 công bố trước quy tắc xử lý cho các tình huống như thoát trận, rớt mạng, quay lui dữ liệu hay mua bán tài sản ảo.",
        "Nguyên tắc 4 yêu cầu máy chủ không gửi dữ liệu đối thủ ngoài tầm nhìn; Nguyên tắc 7 yêu cầu đặt vật phẩm mồi để bẫy kẻ gian.",
        "Nguyên tắc 4 yêu cầu sinh số ngẫu nhiên trên máy chủ; Nguyên tắc 7 yêu cầu xây dựng hệ thống xem lại trận đấu cho cộng đồng."
      ],
      "answer": 1,
      "explanation": "Mục 4.5.4 trình bày Nguyên tắc 4 (Trừu tượng hóa cơ chế): cho kết quả phụ thuộc sự kết hợp lựa chọn của nhiều bên thay vì chỉ tốc độ tay; và Nguyên tắc 7: có quy tắc công bố trước cho các tình huống xám như thoát trận, rớt mạng, quay lui dữ liệu, mua bán tài sản ảo.",
      "term": "Trừu tượng hóa cơ chế và chính sách vùng xám"
    },
    {
      "id": "c4-109",
      "chapter": 4,
      "section": "4.5.4 Các nguyên tắc thiết kế chống gian lận",
      "difficulty": "tinh-huong",
      "question": "Trong thiết kế một trò chơi Roulette trực tuyến, nhóm kinh doanh đề xuất vẫn cho phép người chơi đặt thêm cược trong vài giây sau khi bóng đã được tung ra để tăng trải nghiệm mượt mà và tăng tổng tiền cược. Dựa vào Nguyên tắc 6 (Coi chừng cái bẫy tiện lợi) của Davis (2009) ở mục 4.5.4, quyết định đúng về mặt an toàn là gì?",
      "options": [
        "Chấp nhận đề xuất vì việc đóng cược sớm luôn làm hỏng trải nghiệm và không ảnh hưởng tới tính công bằng.",
        "Chấp nhận đề xuất nhưng chỉ áp dụng cho các tài khoản nạp tiền ở mức VIP.",
        "Từ chối đề xuất và đóng cược ngay khi bóng được tung ra, vì các lối tắt vì tiện lợi hoặc doanh thu ngắn hạn thường mở ra lỗ hổng gian lận (đặt cược muộn).",
        "Chuyển toàn bộ quá trình quay bóng xuống máy khách xử lý để giảm độ trễ mạng."
      ],
      "answer": 2,
      "explanation": "Nguyên tắc 6 ở mục 4.5.4 dẫn trực tiếp ví dụ của Davis (2009): các lối tắt vì trải nghiệm mượt mà thường mở ra lỗ hổng; roulette sẽ an toàn hơn nhiều nếu đóng cược ngay khi bóng được tung ra, dù sòng bạc thu ít tiền cược hơn.",
      "term": "Cái bẫy tiện lợi"
    },
    {
      "id": "c4-110",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "co-ban",
      "question": "Theo mục 4.6.1a, quy trình điển hình của một hệ thống phát hiện gian lận dựa trên dữ liệu phía máy chủ gồm 5 bước theo đúng thứ tự nào?",
      "options": [
        "Phát hiện -> Thu thập dữ liệu -> Xác minh -> Trích xuất đặc trưng -> Xử lý và phản hồi.",
        "Thu thập dữ liệu -> Xác minh -> Phát hiện -> Trích xuất đặc trưng -> Xử lý và phản hồi.",
        "Trích xuất đặc trưng -> Thu thập dữ liệu -> Phát hiện -> Xử lý và phản hồi -> Xác minh.",
        "Thu thập dữ liệu -> Trích xuất đặc trưng -> Phát hiện -> Xác minh -> Xử lý và phản hồi."
      ],
      "answer": 3,
      "explanation": "Mục 4.6.1a liệt kê quy trình 5 bước theo đúng trình tự: (1) Thu thập dữ liệu -> (2) Trích xuất đặc trưng -> (3) Phát hiện -> (4) Xác minh -> (5) Xử lý và phản hồi.",
      "term": "Quy trình phát hiện dựa trên dữ liệu"
    },
    {
      "id": "c4-111",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "van-dung",
      "question": "So với phần mềm chống gian lận dò 'chữ ký' (signature) truyền thống trên máy người chơi, ưu điểm nổi bật của phương pháp phát hiện gian lận dựa trên dữ liệu phía máy chủ (mục 4.6.1) là gì?",
      "options": [
        "Chạy ở máy chủ nơi kẻ gian không can thiệp được, không cần biết trước công cụ gian lận cụ thể (phát hiện được cả bot dùng thị giác máy tính) và không xâm phạm máy người chơi.",
        "Luôn có tốc độ phản ứng nhanh hơn phát hiện chữ ký và không bao giờ xảy ra dương tính giả.",
        "Không cần dữ liệu đã gán nhãn, tiêu tốn rất ít tài nguyên tính toán và dễ dàng giải thích chi tiết lý do khóa cho người chơi.",
        "Thay thế hoàn toàn nhu cầu thiết kế máy chủ toàn quyền và loại bỏ triệt để mọi lỗi thiết kế luật chơi."
      ],
      "answer": 0,
      "explanation": "Bảng ưu điểm và hạn chế ở mục 4.6.1c nêu rõ: phát hiện dựa trên dữ liệu chạy ở máy chủ (kẻ gian không can thiệp được), phát hiện được công cụ chưa biết và bot thị giác máy tính, không xâm phạm máy người chơi nên ít tranh cãi quyền riêng tư. Ngược lại, nó chậm hơn dò chữ ký, tốn tài nguyên và có nguy cơ dương tính giả.",
      "term": "Phát hiện dựa trên dữ liệu"
    },
    {
      "id": "c4-112",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "tinh-huong",
      "question": "Một nhà vận hành game nhập vai trực tuyến muốn phát hiện các đường dây cày tài nguyên để bán (gold farming), mua bán tiền thật (RMT) và nhóm tài khoản thông đồng chuyển đồ mà không xâm phạm quyền riêng tư trên máy người chơi. Theo mục 4.6.1, kỹ thuật phân tích nào ở phía máy chủ là phù hợp nhất?",
      "options": [
        "Cài trình điều khiển cấp nhân để quét lịch sử duyệt web và tin nhắn riêng tư của người chơi.",
        "Trích xuất đặc trưng và phân tích mạng lưới giao dịch giữa các tài khoản kết hợp nhật ký trận đấu, tỷ lệ thắng bất thường khi gặp nhau.",
        "Chỉ dựa vào tỷ lệ bắn trúng đầu và tốc độ di chuyển chuột quanh thời điểm tấn công.",
        "Khóa tự động mọi tài khoản có thời gian chơi trên 4 tiếng mỗi ngày mà không cần xác minh."
      ],
      "answer": 1,
      "explanation": "Mục 4.6.1a và 4.6.1c chỉ rõ phương pháp phát hiện dựa trên dữ liệu phía máy chủ áp dụng rất hiệu quả cho thông đồng, RMT và cày tài nguyên để bán thông qua việc trích xuất và phân tích mạng lưới giao dịch giữa các tài khoản cùng dữ liệu trận đấu.",
      "term": "Phân tích mạng lưới giao dịch"
    },
    {
      "id": "c4-113",
      "chapter": 4,
      "section": "4.6.1 Phát hiện gian lận dựa trên dữ liệu",
      "difficulty": "co-ban",
      "question": "Theo phần trình bày của kỹ sư John McDonald (Valve) tại GDC tháng 3/2018 về VACNet cho CS:GO (mục 4.6.1b), mô hình học sâu này được huấn luyện từ nguồn dữ liệu đã xác nhận nào?",
      "options": [
        "Từ danh sách chữ ký mã độc do các hãng phần mềm diệt virus quốc tế chia sẻ.",
        "Từ dữ liệu quét toàn bộ bộ nhớ RAM và ổ đĩa trên máy tính của mọi người chơi CS:GO.",
        "Từ dữ liệu chuỗi chuyển động ngắm bắn đã được hệ thống Overwatch (người chơi có kinh nghiệm xem lại replay và kết luận) xác nhận.",
        "Từ bộ dữ liệu mô phỏng hoàn toàn bằng máy tính mà không sử dụng trận đấu thực tế."
      ],
      "answer": 2,
      "explanation": "Mục 4.6.1b cho biết VACNet phân tích chuỗi chuyển động ngắm bắn quanh các thời điểm bắn và học phân biệt người thật với aimbot từ dữ liệu đã được hệ thống Overwatch (cơ chế để người chơi có kinh nghiệm xem lại replay và kết luận ca bị báo cáo) xác nhận.",
      "term": "VACNet và Overwatch"
    },
    {
      "id": "c4-114",
      "chapter": 4,
      "section": "4.6.2 Biện pháp pháp lý trên thế giới",
      "difficulty": "van-dung",
      "question": "Khi phân tích vụ kiện Blizzard kiện Bossland (2016-2017) với mức bồi thường theo luật định 8.563.600 USD ở mục 4.6.2, giáo trình lưu ý hai điểm thận trọng quan trọng nào về giá trị thực tế của phán quyết này?",
      "options": [
        "Phán quyết chỉ áp dụng cho trò chơi Overwatch và không đề cập đến hệ thống chống gian lận Warden.",
        "Phán quyết bị tòa phúc thẩm hủy bỏ ngay trong năm 2017 và Blizzard phải hoàn trả án phí.",
        "Số tiền bồi thường chỉ tính theo thiệt hại doanh thu thực tế và không áp dụng điều khoản của DMCA.",
        "Đây là phán quyết vắng mặt (default judgment) do Bossland ngừng tham gia tố tụng chứ không phải xét xử nội dung, và việc thu hồi tiền từ một công ty nước ngoài (Đức) là không chắc chắn."
      ],
      "answer": 3,
      "explanation": "Mục 4.6.2 lưu ý rõ về vụ Blizzard - Bossland: Tòa ra phán quyết vắng mặt (default judgment) vì Bossland ngừng tham gia tố tụng sau khi đề nghị bác đơn bị từ chối; đây không phải phán quyết sau xét xử nội dung, và việc thu hồi tiền từ một công ty nước ngoài là không chắc chắn.",
      "term": "Phán quyết vắng mặt (Default judgment)"
    },
    {
      "id": "c4-115",
      "chapter": 4,
      "section": "4.6.2 Biện pháp pháp lý trên thế giới",
      "difficulty": "tinh-huong",
      "question": "Trong vụ Bungie kiện AimJunkies (2021-2024) được trình bày ở mục 4.6.2, bị đơn James May đã nộp yêu cầu phản tố cáo buộc Bungie vượt qua biện pháp bảo vệ kỹ thuật (theo DMCA) để truy cập máy tính của ông. Kết quả xét xử của bồi thẩm đoàn liên bang tại Seattle ngày 24/5/2024 đối với vụ án này là gì?",
      "options": [
        "Bồi thẩm đoàn bác yêu cầu phản tố của James May và kết luận các bị đơn vi phạm bản quyền (trực tiếp, liên đới và gián tiếp); đây được xem là phán quyết bồi thẩm đoàn đầu tiên thuộc loại này đối với bên bán công cụ gian lận.",
        "Bồi thẩm đoàn chấp nhận yêu cầu phản tố của James May và buộc Bungie ngừng vận hành hệ thống chống gian lận trên toàn cầu.",
        "Bồi thẩm đoàn đình chỉ vụ án vì toàn bộ khiếu nại về bản quyền đã được giải quyết xong ở giai đoạn trọng tài năm 2023.",
        "Bồi thẩm đoàn tuyên các bị đơn vô tội về bản quyền và chỉ phạt hành chính vì vi phạm điều khoản người dùng."
      ],
      "answer": 0,
      "explanation": "Mục 4.6.2 nêu rõ ngày 24/5/2024, bồi thẩm đoàn liên bang tại Seattle kết luận các bị đơn vi phạm bản quyền (trực tiếp, liên đới và gián tiếp), bồi thường 63.210 USD, đồng thời bác yêu cầu phản tố theo DMCA của James May. Đây được xem là phán quyết bồi thẩm đoàn đầu tiên thuộc loại này đối với một bên bán công cụ gian lận.",
      "term": "Bungie kiện AimJunkies"
    },
    {
      "id": "c4-116",
      "chapter": 4,
      "section": "4.6.3 Pháp luật Việt Nam liên quan",
      "difficulty": "tinh-huong",
      "question": "Tại Việt Nam, một doanh nghiệp cung cấp dịch vụ trò chơi điện tử cho phép người chơi mua, bán vật phẩm ảo với nhau, còn cá nhân N trực tiếp thực hiện hành vi mua, bán đơn vị ảo trên hệ thống đó. Theo Nghị định 174/2026/NĐ-CP (hiệu lực từ 01/7/2026) trong mục 4.6.3, khung phạt tiền áp dụng cho doanh nghiệp và cho cá nhân N lần lượt là bao nhiêu?",
      "options": [
        "Doanh nghiệp bị phạt từ 20.000.000 đến 40.000.000 đồng; cá nhân N chỉ bị nhắc nhở cảnh cáo.",
        "Doanh nghiệp bị phạt từ 60.000.000 đến 80.000.000 đồng (điểm b khoản 4 Điều 99); cá nhân N bị phạt từ 2.000.000 đến 3.000.000 đồng (điểm b khoản 3 Điều 101).",
        "Cả doanh nghiệp và cá nhân N đều bị phạt từ 2.000.000 đến 3.000.000 đồng theo cùng một điều khoản.",
        "Doanh nghiệp bị phạt từ 4.000.000 đến 6.000.000 đồng theo quy tắc gấp đôi mức phạt cá nhân tại Điều 101."
      ],
      "answer": 1,
      "explanation": "Theo mục 4.6.3, Nghị định 174/2026/NĐ-CP quy định: cá nhân mua, bán vật phẩm ảo/đơn vị ảo/điểm thưởng bị phạt từ 2.000.000 đến 3.000.000 đồng (điểm b khoản 3 Điều 101, không áp dụng quy tắc gấp đôi cho tổ chức tại Điều 101); doanh nghiệp cho phép người chơi mua, bán bị phạt từ 60.000.000 đến 80.000.000 đồng (điểm b khoản 4 Điều 99).",
      "term": "Nghị định 174/2026/NĐ-CP"
    },
    {
      "id": "c4-117",
      "chapter": 4,
      "section": "4.6.3 Pháp luật Việt Nam liên quan",
      "difficulty": "tinh-huong",
      "question": "Một nhóm lập trình viên tại Việt Nam rao bán phần mềm gian lận game trực tuyến. Khi xem xét khả năng áp dụng Điều 285 Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017) về tội sản xuất, mua bán công cụ có tính năng tấn công mạng, nhận định nào sau đây là chính xác theo mục 4.6.3?",
      "options": [
        "Mọi phần mềm gian lận game đều tự động cấu thành tội theo Điều 285 mà không cần giám định tính năng kỹ thuật.",
        "Điều 285 không bao giờ áp dụng được cho lĩnh vực phần mềm mà chỉ áp dụng cho thiết bị phần cứng viễn thông.",
        "Không thể suy diễn mọi công cụ gian lận đều tự động cấu thành tội này; phải chứng minh công cụ có tính năng tấn công mạng máy tính, mạng viễn thông, phương tiện điện tử và được sử dụng vào mục đích trái pháp luật.",
        "Chỉ người mua về sử dụng mới bị truy cứu theo Điều 285, còn người lập trình và rao bán chỉ bị xử phạt vi phạm hành chính."
      ],
      "answer": 2,
      "explanation": "Mục 4.6.3 nhấn mạnh: gần nhất với hoạt động kinh doanh công cụ gian lận là Điều 285 BLHS 2015, nhưng không thể suy diễn mọi công cụ gian lận đều tự động cấu thành tội này; phải chứng minh công cụ có tính năng tấn công mạng máy tính, mạng viễn thông, phương tiện điện tử và được dùng vào mục đích trái pháp luật.",
      "term": "Điều 285 Bộ luật Hình sự 2015"
    },
    {
      "id": "c4-118",
      "chapter": 4,
      "section": "4.6.3 Pháp luật Việt Nam liên quan",
      "difficulty": "co-ban",
      "question": "Theo Nghị định 147/2024/NĐ-CP (hiệu lực từ 25/12/2024) được trình bày ở mục 4.6.3, Điều 69 quy định nội dung cốt lõi nào về quyền và nghĩa vụ của người chơi trò chơi điện tử?",
      "options": [
        "Người chơi có toàn quyền sở hữu mã nguồn trò chơi và được tự do quy đổi vật phẩm ảo ra tiền mặt.",
        "Người chơi có quyền sử dụng mọi công cụ tự động hóa miễn là không can thiệp vào máy chủ của doanh nghiệp.",
        "Người chơi bắt buộc phải đăng ký bản quyền đối với các vật phẩm hiếm thu được trong quá trình chơi.",
        "Người chơi được doanh nghiệp bảo đảm quyền lợi theo quy tắc trò chơi và quy trình giải quyết khiếu nại, tranh chấp; đồng thời không được lợi dụng trò chơi điện tử để thực hiện hành vi vi phạm pháp luật."
      ],
      "answer": 3,
      "explanation": "Mục 4.6.3 nêu rõ Điều 69 Nghị định 147/2024/NĐ-CP về quyền và nghĩa vụ của người chơi: được doanh nghiệp bảo đảm quyền lợi theo quy tắc trò chơi và quy trình giải quyết khiếu nại, tranh chấp; và không được lợi dụng trò chơi điện tử để thực hiện hành vi vi phạm pháp luật.",
      "term": "Điều 69 Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c4-119",
      "chapter": 4,
      "section": "Thuật ngữ Chương 4",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 4, khái niệm 'Phạt mềm' (Soft failure) được giải thích ngắn gọn như thế nào?",
      "options": [
        "Trì hoãn hoặc ngẫu nhiên hóa hình phạt để kẻ gian khó biết mình đã bị phát hiện.",
        "Gửi thư cảnh cáo qua email thay vì khóa tài khoản đối với người chơi vi phạm lần đầu.",
        "Giảm tốc độ khung hình của trò chơi khi phát hiện cấu hình máy tính quá thấp.",
        "Cho phép người chơi nộp phí để xóa lịch sử vi phạm gian lận khỏi hệ thống."
      ],
      "answer": 0,
      "explanation": "Bảng Thuật ngữ Chương 4 định nghĩa 'Phạt mềm (Soft failure)' là việc trì hoãn hoặc ngẫu nhiên hóa hình phạt để kẻ gian khó biết mình đã bị phát hiện.",
      "term": "Phạt mềm (Soft failure)"
    },
    {
      "id": "c4-120",
      "chapter": 4,
      "section": "Thuật ngữ Chương 4",
      "difficulty": "van-dung",
      "question": "Theo bảng Thuật ngữ Chương 4, cặp khái niệm 'Sương mù chiến tranh (Fog of War)' và 'Hack bản đồ (Map hack)' có mối quan hệ và bản chất như thế nào?",
      "options": [
        "Sương mù chiến tranh là một dạng mã độc làm mờ màn hình, còn Hack bản đồ là tính năng chống giật của nhà phát hành.",
        "Sương mù chiến tranh là cơ chế che phần bản đồ hoặc đối thủ mà người chơi không được phép thấy (như ở VALORANT là máy chủ không gửi vị trí đối thủ), còn Hack bản đồ là hành vi xóa sương mù chiến tranh trong game chiến thuật.",
        "Cả hai đều là kỹ thuật làm rối địa chỉ bộ nhớ (ASLR) để ngăn công cụ quét tìm ra tọa độ nhân vật.",
        "Sương mù chiến tranh chỉ dùng trong game chơi đơn ngoại tuyến, còn Hack bản đồ là việc sửa tốc độ di chuyển nhân vật trên bản đồ."
      ],
      "answer": 1,
      "explanation": "Bảng Thuật ngữ Chương 4 giải thích: Sương mù chiến tranh (Fog of War) che phần bản đồ/đối thủ người chơi không được thấy (ở VALORANT là cơ chế máy chủ không gửi vị trí đối thủ); Hack bản đồ (Map hack) là hành vi xóa sương mù chiến tranh trong game chiến thuật.",
      "term": "Map hack và Fog of War"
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
    },
    {
      "id": "c5-61",
      "chapter": 5,
      "section": "Mở đầu Chương 5",
      "difficulty": "co-ban",
      "question": "Theo phần mở đầu Chương 5, vì sao các quy định pháp lý và chính sách nền tảng về phát hành trò chơi lại có ý nghĩa đặc biệt đối với người học an toàn game?",
      "options": [
        "Vì chúng thay thế hoàn toàn nhu cầu kiểm thử lỗ hổng kỹ thuật và bảo vệ máy chủ trong quá trình vận hành trò chơi",
        "Vì hầu hết nghĩa vụ pháp lý và chính sách nền tảng đều chuyển hóa thành yêu cầu chức năng của hệ thống, và các chức năng này có thể bị lách hoặc bị tấn công",
        "Vì pháp luật Việt Nam chỉ yêu cầu các kỹ sư an toàn thông tin chịu trách nhiệm nộp hồ sơ cấp phép thay cho ban lãnh đạo doanh nghiệp",
        "Vì nền tảng phân phối sẽ tự động khắc phục toàn bộ lỗi bảo mật nếu trò chơi đã được cấp giấy phép phát hành tại Việt Nam"
      ],
      "answer": 1,
      "explanation": "Phần mở đầu Chương 5 nêu rõ: hầu hết nghĩa vụ pháp lý và chính sách nền tảng biến thành yêu cầu chức năng của hệ thống (xác thực số điện thoại, bộ đếm giờ chơi, bộ lọc trò chuyện, nhật ký vật phẩm ảo, lịch lưu trữ và xóa dữ liệu); mỗi chức năng như vậy đều có thể bị lách, bị tấn công và trở thành đối tượng của an toàn game.",
      "term": "Yêu cầu chức năng tuân thủ"
    },
    {
      "id": "c5-62",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo khoản 34 và khoản 37 Điều 3 Nghị định 147/2024/NĐ-CP được trình bày ở phần Thuật ngữ then chốt Chương 5, phát biểu nào sau đây định nghĩa đúng về dịch vụ trò chơi điện tử trên mạng và người chơi?",
      "options": [
        "Dịch vụ trò chơi điện tử trên mạng là việc bán đĩa cài đặt game trực tuyến; người chơi chỉ bao gồm người đã nạp tiền mua vật phẩm ảo",
        "Dịch vụ trò chơi điện tử trên mạng chỉ áp dụng cho game di động; người chơi là bất kỳ cá nhân nào tải tệp cài đặt trò chơi về thiết bị",
        "Dịch vụ trò chơi điện tử trên mạng là việc cung cấp cho người chơi khả năng truy nhập vào mạng để chơi các trò chơi điện tử; người chơi là cá nhân giao kết hợp đồng với doanh nghiệp cung cấp dịch vụ hoặc đến điểm cung cấp dịch vụ trò chơi điện tử công cộng để chơi",
        "Dịch vụ trò chơi điện tử trên mạng là hoạt động phát triển mã nguồn trò chơi; người chơi là đại diện hợp pháp của các tổ chức thuê máy chủ chơi game"
      ],
      "answer": 2,
      "explanation": "Khoản 34 Điều 3 định nghĩa dịch vụ trò chơi điện tử trên mạng là việc cung cấp cho người chơi khả năng truy nhập vào mạng để chơi các trò chơi điện tử; khoản 37 Điều 3 định nghĩa người chơi là cá nhân giao kết hợp đồng với doanh nghiệp cung cấp dịch vụ hoặc đến điểm cung cấp dịch vụ trò chơi điện tử công cộng để chơi.",
      "term": "Dịch vụ trò chơi điện tử trên mạng và Người chơi"
    },
    {
      "id": "c5-63",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo phần Thuật ngữ then chốt của Chương 5, hộp vật phẩm ngẫu nhiên (loot box) là gì và Google Play cùng App Store đều áp dụng yêu cầu chung nào đối với cơ chế này?",
      "options": [
        "Là cơ chế cho người chơi trả tiền để nhận vật phẩm ảo ngẫu nhiên; cả Google Play và App Store đều yêu cầu công bố tỷ lệ nhận vật phẩm trước khi mua",
        "Là cơ chế thưởng miễn phí theo điểm danh hằng ngày; cả Google Play và App Store đều cấm tuyệt đối không cho phép tồn tại trong mọi trò chơi",
        "Là cơ chế trao đổi vật phẩm trực tiếp giữa hai người chơi; Google Play và App Store chỉ yêu cầu công bố tỷ lệ sau khi người chơi mở xong hộp",
        "Là cơ chế quy đổi điểm thưởng thành tiền mặt; Google Play và App Store yêu cầu gắn nhãn 18+ cho mọi trò chơi có cơ chế này"
      ],
      "answer": 0,
      "explanation": "Bảng Thuật ngữ then chốt Chương 5 nêu rõ: hộp vật phẩm ngẫu nhiên (loot box) là cơ chế cho người chơi trả tiền để nhận vật phẩm ảo ngẫu nhiên; Google Play và App Store đều yêu cầu công bố tỷ lệ trước khi mua.",
      "term": "Hộp vật phẩm ngẫu nhiên (loot box)"
    },
    {
      "id": "c5-64",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo phần Thuật ngữ then chốt và Ghi nhớ mục 5.2, IARC là viết tắt của tổ chức nào và đóng vai trò gì trên Google Play?",
      "options": [
        "Hiệp hội Kiểm định An toàn Mạng Quốc tế, phụ trách cấp giấy phép cung cấp dịch vụ G1 cho doanh nghiệp Việt Nam",
        "Hội đồng Thẩm định Kịch bản Trò chơi Quốc tế, chịu trách nhiệm kiểm duyệt toàn bộ lời thoại game phát hành trên App Store",
        "Cơ quan Quản lý Thanh toán Ứng dụng Quốc tế, dùng để kiểm soát giao dịch nạp thẻ game nội bộ tại Việt Nam",
        "Liên minh xếp hạng độ tuổi quốc tế (International Age Rating Coalition); Google Play dùng bảng câu hỏi IARC để cấp nhãn của nhiều cơ quan xếp hạng cùng lúc và áp dụng thang IARC chung tại Việt Nam"
      ],
      "answer": 3,
      "explanation": "IARC là Liên minh xếp hạng độ tuổi quốc tế (International Age Rating Coalition). Google Play sử dụng bảng câu hỏi IARC để cấp nhãn của nhiều cơ quan xếp hạng cùng lúc, và tại Việt Nam Google Play dùng thang IARC chung.",
      "term": "IARC"
    },
    {
      "id": "c5-65",
      "chapter": 5,
      "section": "Thuật ngữ then chốt",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ then chốt của Chương 5, các khái niệm Families, Kids Category và Hậu kiểm được hiểu đúng như thế nào?",
      "options": [
        "Families và Kids Category là hai mức phân loại độ tuổi theo Nghị định 147/2024/NĐ-CP; hậu kiểm là bước thẩm định trước khi cấp phép",
        "Families là bộ chính sách của Google Play và Kids Category là danh mục của App Store dành cho ứng dụng có trẻ em trong đối tượng; hậu kiểm là kiểm tra sau khi đã cấp phép hoặc sau khi game đã phát hành, có thể dẫn tới đình chỉ, thu hồi giấy tờ hoặc yêu cầu gỡ game",
        "Families là chương trình chia sẻ tài khoản trả phí trên Steam; Kids Category là chế độ kiểm soát của phụ huynh trên máy console; hậu kiểm là hoạt động thử nghiệm nội bộ trước khi đưa game lên kho",
        "Families là danh mục của App Store; Kids Category là bộ chính sách của Google Play; hậu kiểm chỉ áp dụng cho trò chơi nhóm G4 không kết nối mạng"
      ],
      "answer": 1,
      "explanation": "Bảng Thuật ngữ then chốt xác định: Families (Google Play) và Kids Category (App Store) dành cho ứng dụng có trẻ em trong đối tượng; hậu kiểm là kiểm tra sau khi đã cấp phép hoặc sau khi game đã phát hành, có thể dẫn tới đình chỉ, thu hồi giấy tờ hoặc yêu cầu gỡ game.",
      "term": "Families, Kids Category và Hậu kiểm"
    },
    {
      "id": "c5-66",
      "chapter": 5,
      "section": "Thuật ngữ then chốt & Tình huống dẫn nhập",
      "difficulty": "van-dung",
      "question": "Khi chuẩn bị đưa bản thử nghiệm của một trò chơi di động lên kho ứng dụng cho người dùng tại Việt Nam trải nghiệm, nhận định nào sau đây là ĐÚNG về kênh kiểm thử và nghĩa vụ pháp lý?",
      "options": [
        "Apple yêu cầu dùng TestFlight, còn Google Play có các kênh kiểm thử nội bộ, kín và mở (kênh mở có thể hiển thị công khai); tuy nhiên, dù dùng kênh nào thì bản thử cho người dùng Việt Nam chơi thật vẫn chịu nghĩa vụ pháp lý tại Việt Nam",
        "Nếu phát hành qua TestFlight của Apple hoặc kênh kiểm thử kín của Google Play, trò chơi được miễn hoàn toàn mọi nghĩa vụ pháp lý tại Việt Nam cho tới khi mở bán chính thức",
        "Google Play chỉ cho phép một kênh kiểm thử duy nhất là kiểm thử nội bộ không hiển thị công khai, còn Apple cho phép tải trực tiếp bản thử trên gian hàng công khai không cần TestFlight",
        "Chỉ cần gắn nhãn bản thử nghiệm (beta) trên màn hình đăng nhập thì doanh nghiệp có thể mở công khai cho người dùng Việt Nam chơi thật và chạy quảng cáo trước khi xin giấy phép"
      ],
      "answer": 0,
      "explanation": "Tình huống dẫn nhập và phần Thuật ngữ then chốt nêu rõ: bản thử phải đi qua kênh kiểm thử riêng (Apple dùng TestFlight; Google Play có kênh nội bộ, kín và mở, trong đó kênh mở có thể hiển thị công khai). Dù nền tảng cho phép kênh nào, bản thử cho người dùng Việt Nam chơi thật vẫn chịu nghĩa vụ pháp lý tại Việt Nam.",
      "term": "Kiểm thử kín và TestFlight"
    },
    {
      "id": "c5-67",
      "chapter": 5,
      "section": "Tình huống dẫn nhập",
      "difficulty": "co-ban",
      "question": "Theo số liệu báo cáo của Bộ Văn hóa, Thể thao và Du lịch tại họp báo quý II năm 2026 được trích dẫn ở Tình huống dẫn nhập, kết quả xử lý các trò chơi vi phạm trong 6 tháng đầu năm 2026 là gì?",
      "options": [
        "Đề nghị Apple và Google chặn 250 trò chơi vi phạm với tỷ lệ gỡ bỏ 65% và cảnh cáo 30 trò chơi G1",
        "Đề nghị chặn hơn 500 trò chơi trên Steam với tỷ lệ gỡ bỏ 80% và đình chỉ tạm thời 45 giấy phép doanh nghiệp",
        "Đề nghị Apple và Google chặn hơn 1.125 trò chơi vi phạm trên kho ứng dụng với tỷ lệ gỡ bỏ 100%, đồng thời thu hồi 90 quyết định phê duyệt nội dung, kịch bản hoặc quyết định phát hành trò chơi G1",
        "Chỉ xử phạt hành chính đối với các trò chơi phát hành qua web nội địa vì cơ quan quản lý chưa thể yêu cầu Apple và Google gỡ ứng dụng trên kho"
      ],
      "answer": 2,
      "explanation": "Phần Tình huống dẫn nhập dẫn báo cáo của Bộ Văn hóa, Thể thao và Du lịch (Báo Thanh tra, 15/7/2026): trong 6 tháng đầu năm 2026, Bộ đã đề nghị Apple và Google chặn hơn 1.125 trò chơi vi phạm với tỷ lệ gỡ bỏ 100%, đồng thời thu hồi 90 quyết định phê duyệt nội dung, kịch bản hoặc quyết định phát hành trò chơi G1.",
      "term": "Hiệu lực cổng kiểm soát nhà nước"
    },
    {
      "id": "c5-68",
      "chapter": 5,
      "section": "Tình huống dẫn nhập",
      "difficulty": "tinh-huong",
      "question": "Một studio tại TP. Hồ Chí Minh đã hoàn thiện bản dựng trò chơi trực tuyến và đang chờ cơ quan quản lý thẩm định hồ sơ. Để tạo đà truyền thông, bộ phận tiếp thị đề xuất chạy quảng cáo giới thiệu trò chơi trên mạng xã hội trước một tuần để thu hút người chơi tải sớm. Nhận định nào sau đây là CHÍNH XÁC?",
      "options": [
        "Được phép chạy quảng cáo sớm nếu chiến dịch chỉ giới thiệu hình ảnh nhân vật mà chưa mở cổng nạp tiền",
        "Được phép chạy quảng cáo nếu nền tảng mạng xã hội đã duyệt nội dung bài đăng quảng cáo",
        "Chỉ bị cấm nếu trò chơi thuộc nhóm G1, còn các nhóm G2, G3, G4 được quảng cáo tự do trước khi có giấy xác nhận",
        "Bị cấm, vì theo khoản 8 Điều 54 Nghị định 147/2024/NĐ-CP, quảng cáo trò chơi khi chưa có quyết định phát hành là hành vi bị cấm"
      ],
      "answer": 3,
      "explanation": "Phần Tình huống dẫn nhập khẳng định rõ: quảng cáo game khi chưa có quyết định phát hành là hành vi bị cấm theo khoản 8 Điều 54 Nghị định 147/2024/NĐ-CP.",
      "term": "Cấm quảng cáo game chưa có quyết định phát hành"
    },
    {
      "id": "c5-69",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "co-ban",
      "question": "Theo bảng phân loại các nhóm nền tảng phân phối tại mục 5.1.2, đặc điểm kiểm soát chính của nhóm nền tảng Di động (Google Play, App Store) là gì?",
      "options": [
        "Nhà phát triển đăng ký tài khoản; game được nền tảng rà soát trước khi lên kệ; vật phẩm số bán trong ứng dụng phải đi qua hệ thống thanh toán của nền tảng; bắt buộc có xếp hạng tuổi",
        "Nhà phát triển tự vận hành toàn bộ cổng thanh toán riêng trong ứng dụng mà không cần qua hệ thống thanh toán của kho, chỉ cần nộp thuế tại địa phương",
        "Không yêu cầu rà soát ứng dụng trước khi lên kệ mà chỉ áp dụng hậu kiểm khi có khiếu nại từ người dùng",
        "Chỉ yêu cầu hợp đồng chứng nhận phần cứng riêng với hãng sản xuất điện thoại và không bắt buộc xếp hạng độ tuổi"
      ],
      "answer": 0,
      "explanation": "Bảng mục 5.1.2 nêu rõ đặc điểm kiểm soát của nhóm nền tảng Di động (Google Play, App Store): nhà phát triển đăng ký tài khoản, game được nền tảng rà soát trước khi lên kệ, vật phẩm số bán trong ứng dụng phải đi qua hệ thống thanh toán của nền tảng (Google Play Billing, In-App Purchase), và bắt buộc có xếp hạng tuổi.",
      "term": "Kiểm soát nền tảng di động"
    },
    {
      "id": "c5-70",
      "chapter": 5,
      "section": "5.1.2 Các nhóm nền tảng phân phối",
      "difficulty": "tinh-huong",
      "question": "Giả sử Công ty Sao Việt đã được cấp đầy đủ giấy tờ hợp pháp để phát hành Rồng Lửa Arena trên Google Play và App Store. Một năm sau, công ty dự định phát hành thêm phiên bản PC của chính trò chơi này trên Steam. Theo mục 5.1.2, Sao Việt phải xử lý thủ tục pháp lý như thế nào?",
      "options": [
        "Phải thành lập một doanh nghiệp mới chuyên phát hành game PC và xin lại Giấy phép G1 từ đầu vì Steam là nền tảng khác với kho di động",
        "Vẫn dùng chính doanh nghiệp và bộ giấy tờ đó, nhưng vì kênh phân phối là một nội dung trong hồ sơ (điểm d khoản 3 Điều 40; điểm d khoản 1 Điều 46 Nghị định 147/2024/NĐ-CP) nên phải làm thủ tục sửa đổi, bổ sung tương ứng khi thêm kênh mới",
        "Không cần làm bất kỳ thủ tục bổ sung nào với cơ quan nhà nước vì pháp luật Việt Nam chỉ quản lý trò chơi di động mà không quản lý game phát hành trên Steam",
        "Chỉ cần chuyển Rồng Lửa Arena sang nhóm G2 trên Steam để nộp thông báo tại Sở địa phương thay vì báo cáo cơ quan cấp Bộ"
      ],
      "answer": 1,
      "explanation": "Mục 5.1.2 nêu rõ: tiêu chí phân loại của pháp luật Việt Nam là cơ chế tương tác, không phải nền tảng. Nếu ra thêm bản PC trên Steam, Sao Việt vẫn dùng chính doanh nghiệp và bộ giấy tờ đó; tuy nhiên kênh phân phối là một nội dung trong hồ sơ (điểm d khoản 3 Điều 40; điểm d khoản 1 Điều 46 Nghị định 147/2024/NĐ-CP), nên thêm kênh mới đòi hỏi thủ tục sửa đổi, bổ sung tương ứng.",
      "term": "Thay đổi kênh phân phối trong hồ sơ"
    },
    {
      "id": "c5-71",
      "chapter": 5,
      "section": "5.1.3 Các bên trong chuỗi phát hành",
      "difficulty": "van-dung",
      "question": "Theo bảng trách nhiệm các bên trong chuỗi phát hành tại mục 5.1.3, khi trò chơi tích hợp mạng quảng cáo hoặc SDK bên thứ ba (hiển thị quảng cáo, đo lường, đăng nhập), trách nhiệm pháp lý và chính sách nền tảng được quy định như thế nào?",
      "options": [
        "Đơn vị cung cấp SDK chịu hoàn toàn trách nhiệm trước kho ứng dụng, còn nhà phát triển game được miễn trừ nếu đã ký điều khoản sử dụng SDK",
        "Chỉ Apple yêu cầu kiểm soát SDK bên thứ ba, còn Google Play không đặt ra yêu cầu nào đối với SDK quảng cáo trong ứng dụng dành cho trẻ em",
        "Nhà phát triển vẫn chịu trách nhiệm về mọi SDK trong ứng dụng; Apple nêu rõ điều này trong App Review Guidelines, còn Google Play yêu cầu SDK quảng cáo trong ứng dụng cho trẻ em phải tự chứng nhận",
        "Mạng quảng cáo tự động chịu trách nhiệm đăng ký giấy phép phát hành game tại Việt Nam thay cho nhà phát triển"
      ],
      "answer": 2,
      "explanation": "Bảng mục 5.1.3 chỉ rõ: với mạng quảng cáo và SDK bên thứ ba, nhà phát triển vẫn chịu trách nhiệm về mọi SDK trong ứng dụng; Apple nêu rõ điều này trong App Review Guidelines, và Google Play yêu cầu SDK quảng cáo trong ứng dụng cho trẻ em phải tự chứng nhận.",
      "term": "Trách nhiệm đối với SDK bên thứ ba"
    },
    {
      "id": "c5-72",
      "chapter": 5,
      "section": "5.1.3 & 5.3.2.a Tư cách pháp lý",
      "difficulty": "van-dung",
      "question": "Một studio phát triển game có trụ sở tại nước ngoài muốn khai thác hợp pháp thị trường Việt Nam. Theo khoản 4 Điều 37 và khoản 2 Điều 44 Nghị định 147/2024/NĐ-CP (mục 5.1.3 và 5.3.2.a), yêu cầu bắt buộc đối với studio này là gì?",
      "options": [
        "Chỉ cần mở tài khoản nhà phát triển quốc tế trên Google Play và App Store rồi chọn vùng hiển thị Việt Nam mà không cần pháp nhân tại Việt Nam",
        "Có thể tự bán trực tiếp xuyên biên giới cho người chơi Việt Nam nếu chỉ thu tiền qua cổng thanh toán quốc tế",
        "Chỉ cần gửi thư xác nhận bản quyền bằng tiếng Anh qua email cho cơ quan quản lý mà không cần ký thỏa thuận với doanh nghiệp Việt Nam",
        "Phải thành lập doanh nghiệp theo pháp luật Việt Nam hoặc ký văn bản thỏa thuận cho một doanh nghiệp Việt Nam phát hành; văn bản thỏa thuận với đối tác nước ngoài phải được hợp pháp hóa lãnh sự và dịch sang tiếng Việt có chứng thực"
      ],
      "answer": 3,
      "explanation": "Theo mục 5.1.3 và 5.3.2.a (khoản 4 Điều 37; khoản 2 Điều 44 Nghị định 147/2024/NĐ-CP), tổ chức, cá nhân nước ngoài cung cấp dịch vụ cho người dùng tại Việt Nam (kể cả xuyên biên giới) phải thành lập doanh nghiệp tại Việt Nam hoặc ký văn bản thỏa thuận cho một doanh nghiệp Việt Nam phát hành; văn bản thỏa thuận với đối tác nước ngoài phải được hợp pháp hóa lãnh sự và dịch sang tiếng Việt có chứng thực.",
      "term": "Cung cấp dịch vụ xuyên biên giới và hợp pháp hóa lãnh sự"
    },
    {
      "id": "c5-73",
      "chapter": 5,
      "section": "5.1.3 Các bên trong chuỗi phát hành",
      "difficulty": "co-ban",
      "question": "Theo bảng trách nhiệm của các bên tại mục 5.1.3 (dẫn chiếu Điều 56 Nghị định 147/2024/NĐ-CP), quyền và trách nhiệm của người chơi và phụ huynh bao gồm nội dung nào sau đây?",
      "options": [
        "Người chơi được ẩn danh hoàn toàn khi đăng ký tài khoản và doanh nghiệp có toàn quyền sử dụng dữ liệu cá nhân của người chơi để quảng bá",
        "Người chơi cung cấp thông tin chính xác và quyết định việc dùng thông tin cá nhân cho mục đích quảng bá; người dưới 16 tuổi do cha mẹ hoặc người giám hộ đăng ký và giám sát",
        "Người chơi từ 12 tuổi trở lên được tự đăng ký tài khoản bằng thông tin cá nhân và tự chịu trách nhiệm quản lý giờ chơi mà không cần phụ huynh",
        "Phụ huynh chỉ cần xác nhận bằng lời nói khi trẻ chơi game tại nhà, không cần trực tiếp đăng ký tài khoản cho trẻ dưới 16 tuổi"
      ],
      "answer": 1,
      "explanation": "Bảng mục 5.1.3 (Điều 56) nêu rõ: người chơi phải cung cấp thông tin chính xác và quyết định việc dùng thông tin cá nhân cho mục đích quảng bá; người dưới 16 tuổi do cha mẹ hoặc người giám hộ đăng ký và giám sát.",
      "term": "Trách nhiệm của người chơi và phụ huynh"
    },
    {
      "id": "c5-74",
      "chapter": 5,
      "section": "5.2.1 Vì sao phải phân loại trước khi làm hồ sơ",
      "difficulty": "tinh-huong",
      "question": "Nếu Studio Sao Việt phân loại nhầm trò chơi đấu trường 5 đấu 5 qua máy chủ (Rồng Lửa Arena) là nhóm G2, nộp hồ sơ xin Giấy chứng nhận tại Sở rồi đưa vào vận hành mà không có giấy tờ G1, hậu quả pháp lý nào có thể xảy ra theo mục 5.2.1?",
      "options": [
        "Chuẩn bị sai hồ sơ, nộp sai cơ quan; vận hành G1 khi thiếu Giấy phép có thể bị phạt 150-170 triệu đồng đối với tổ chức và thiếu Quyết định phát hành bị phạt 70-100 triệu đồng (khoản 4, 5 Điều 98 Nghị định 174/2026/NĐ-CP)",
        "Sở sẽ tự động chuyển đổi Giấy chứng nhận G2 thành Giấy phép G1 mà không xử phạt doanh nghiệp",
        "Doanh nghiệp chỉ bị nhắc nhở bằng văn bản vì đã có thiện chí nộp hồ sơ tại Sở địa phương",
        "Doanh nghiệp bị phạt hành chính cố định 20 triệu đồng nhưng vẫn được tiếp tục vận hành trò chơi trong khi chờ bổ sung hồ sơ"
      ],
      "answer": 0,
      "explanation": "Ví dụ mục 5.2.1 phân tích rõ: phân loại nhầm Rồng Lửa Arena (G1) thành G2 dẫn đến sai hồ sơ, sai cơ quan tiếp nhận; vận hành G1 khi thiếu Giấy phép có thể bị phạt 150-170 triệu đồng đối với tổ chức, thiếu Quyết định phát hành bị phạt 70-100 triệu đồng (khoản 4, 5 Điều 98 Nghị định 174/2026/NĐ-CP).",
      "term": "Rủi ro phân loại sai nhóm game"
    },
    {
      "id": "c5-75",
      "chapter": 5,
      "section": "5.2.2 Bốn nhóm game theo Điều 37",
      "difficulty": "van-dung",
      "question": "Theo hai lưu ý quan trọng tại mục 5.2.2 về phân loại bốn nhóm game theo Điều 37 Nghị định 147/2024/NĐ-CP, nhận định nào sau đây là CHÍNH XÁC?",
      "options": [
        "Bất kỳ trò chơi nào có tính năng đăng nhập tài khoản hoặc đồng bộ dữ liệu lên máy chủ đều mặc định được xếp vào nhóm G1",
        "Trò chơi nhóm G1 chỉ cần xin Giấy chứng nhận ở Sở địa phương và không phải trải qua bước thẩm định nội dung, kịch bản",
        "Trò chơi có đăng nhập, bảng xếp hạng hay đồng bộ dữ liệu không đương nhiên là G1 mà phải xét luồng tương tác thực tế; riêng G1 bị quản lý chặt nhất, nộp cấp Bộ, được thẩm định nội dung kịch bản và có thể lấy ý kiến Hội đồng tư vấn thẩm định trò chơi điện tử G1 (Điều 55)",
        "Hội đồng tư vấn thẩm định trò chơi điện tử theo Điều 55 là cơ quan duy nhất cấp Giấy xác nhận thông báo phát hành cho các trò chơi G2, G3, G4"
      ],
      "answer": 2,
      "explanation": "Mục 5.2.2 nhấn mạnh hai lưu ý: (1) game có đăng nhập, bảng xếp hạng hay đồng bộ dữ liệu không đương nhiên là G1, yếu tố then chốt của G1 là nhiều người chơi tương tác đồng thời qua máy chủ doanh nghiệp; (2) G1 bị quản lý chặt nhất, nộp cấp Bộ, thẩm định nội dung kịch bản, có thể lấy ý kiến Hội đồng tư vấn thẩm định trò chơi điện tử G1 (Điều 55) và mỗi game cần Quyết định phát hành riêng.",
      "term": "Hội đồng tư vấn thẩm định G1"
    },
    {
      "id": "c5-76",
      "chapter": 5,
      "section": "5.2.3 Xếp nhóm bằng hai câu hỏi",
      "difficulty": "van-dung",
      "question": "Khi áp dụng cây quyết định gồm hai tầng câu hỏi tại mục 5.2.3 để phân loại một trò chơi điện tử trên mạng, kết quả nhóm G2 tương ứng với tổ hợp câu trả lời nào sau đây?",
      "options": [
        "Tầng 1 (Tương tác với máy chủ doanh nghiệp): Không; Tầng 2 (Nhiều người chơi tương tác với nhau): Có",
        "Tầng 1 (Tương tác với máy chủ doanh nghiệp): Có; Tầng 2 (Nhiều người chơi tương tác đồng thời qua máy chủ): Có",
        "Tầng 1 (Tương tác với máy chủ doanh nghiệp): Không; Tầng 2 (Nhiều người chơi tương tác với nhau): Không",
        "Tầng 1 (Tương tác với máy chủ doanh nghiệp): Có; Tầng 2 (Nhiều người chơi tương tác đồng thời qua máy chủ): Không"
      ],
      "answer": 3,
      "explanation": "Theo cây quyết định hai tầng câu hỏi tại mục 5.2.3: nếu người chơi CÓ tương tác với hệ thống máy chủ trò chơi của doanh nghiệp nhưng KHÔNG có sự tương tác đồng thời giữa nhiều người chơi với nhau qua máy chủ đó, trò chơi thuộc nhóm G2.",
      "term": "Cây quyết định phân loại G1-G4"
    },
    {
      "id": "c5-77",
      "chapter": 5,
      "section": "5.2.4 Vì sao máy chủ quyết định mức quản lý và các ca khó",
      "difficulty": "van-dung",
      "question": "Theo mục 5.2.4, khi một doanh nghiệp đang cung cấp trò chơi thuộc nhóm G2, G3 hoặc G4 và bổ sung tính năng làm thay đổi loại hình trò chơi trong phạm vi nhóm G2, G3, G4 (ví dụ từ G4 chuyển sang G2), doanh nghiệp phải thực hiện thủ tục nào?",
      "options": [
        "Làm thủ tục sửa đổi Giấy chứng nhận (điểm c khoản 1 Điều 51) và thông báo bổ sung thông tin cho trò chơi (điểm c khoản 3 Điều 52)",
        "Phải xin cấp mới Giấy phép G1 và Quyết định phát hành tại Bộ Văn hóa, Thể thao và Du lịch",
        "Không cần làm bất kỳ thủ tục sửa đổi hay thông báo nào vì cả G4 và G2 đều do Sở địa phương quản lý",
        "Phải ngừng phát hành vĩnh viễn phiên bản cũ và thành lập pháp nhân mới để đăng ký lại trò chơi"
      ],
      "answer": 0,
      "explanation": "Mục 5.2.4 quy định: với G2, G3, G4, khi thay đổi loại hình trò chơi đang cung cấp, doanh nghiệp phải làm thủ tục sửa đổi Giấy chứng nhận (điểm c khoản 1 Điều 51) và thông báo bổ sung thông tin cho game (điểm c khoản 3 Điều 52). Chỉ khi chuyển từ G2-G4 sang G1 mới cần Giấy phép G1 và Quyết định phát hành.",
      "term": "Sửa đổi Giấy chứng nhận khi đổi loại hình G2-G4"
    },
    {
      "id": "c5-78",
      "chapter": 5,
      "section": "5.2.4 Vì sao máy chủ quyết định mức quản lý và các ca khó",
      "difficulty": "tinh-huong",
      "question": "Một trò chơi xếp hình G2 (chơi một mình, lưu tiến trình trên máy chủ) dự định cập nhật thêm bảng xếp hạng trực tuyến để người chơi so sánh điểm số với nhau, nhưng không có chế độ thi đấu trực tiếp. Đồng thời, studio băn khoăn nguyên tắc xếp nhóm nếu một trò chơi có nhiều chế độ chơi khác nhau. Nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Bảng xếp hạng trực tuyến tự động biến trò chơi thành G1; với game nhiều chế độ thì xếp theo chế độ có số lượng người chơi ít nhất",
        "Trò chơi vẫn thường là G2 vì người chơi chưa tương tác trực tiếp với nhau; còn với game có nhiều chế độ chơi, nguyên tắc thận trọng là xếp theo tính năng có mức quản lý cao nhất",
        "Trò chơi chuyển sang nhóm G3 vì điểm số được hiển thị cho nhiều người xem; với game nhiều chế độ thì doanh nghiệp tự chọn nhóm có thủ tục đơn giản nhất",
        "Trò chơi chuyển về nhóm G4 vì người chơi vẫn chơi một mình; nguyên tắc xếp nhóm chỉ dựa vào chế độ chơi mặc định lúc mở game"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.2.4, game G2 thêm bảng xếp hạng trực tuyến thường vẫn là G2 vì người chơi chưa tương tác trực tiếp với nhau. Trong tình huống game có nhiều chế độ (như chơi với máy và chơi với người lạ qua máy chủ), nguyên tắc thận trọng là xếp theo tính năng có mức quản lý cao nhất.",
      "term": "Nguyên tắc thận trọng khi xếp nhóm"
    },
    {
      "id": "c5-79",
      "chapter": 5,
      "section": "5.2.5 Phân loại theo độ tuổi: Điều 38",
      "difficulty": "co-ban",
      "question": "Theo khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP được phân tích tại mục 5.2.5, yêu cầu nội dung nào sau đây áp dụng bắt buộc cho TẤT CẢ các mức phân loại độ tuổi, kể cả mức cao nhất là 18+?",
      "options": [
        "Không được có bất kỳ hoạt động đối kháng, chiến đấu nào dưới mọi hình thức",
        "Chỉ được sử dụng đồ họa mô phỏng dạng hoạt hình và không được có vũ khí cận cảnh",
        "Không được có hoạt động, hình ảnh, âm thanh, ngôn ngữ, lời thoại khiêu dâm và phải đáp ứng các điều cấm về nội dung, kịch bản tại điểm b khoản 1 Điều 43",
        "Không được có âm thanh va chạm của vũ khí và không được có nhân vật mô phỏng người thật"
      ],
      "answer": 2,
      "explanation": "Mục 5.2.5 nhấn mạnh: tất cả các mức phân loại độ tuổi, kể cả 18+, đều không được có hoạt động, hình ảnh, âm thanh, ngôn ngữ, lời thoại khiêu dâm; đồng thời mọi game đều phải đáp ứng các điều cấm về nội dung, kịch bản tại điểm b khoản 1 Điều 43.",
      "term": "Giới hạn nội dung chung cho mọi mức tuổi"
    },
    {
      "id": "c5-80",
      "chapter": 5,
      "section": "5.2.5 Phân loại theo độ tuổi: Điều 38",
      "difficulty": "van-dung",
      "question": "Đối chiếu bảng tiêu chí nội dung theo khoản 1 Điều 38 Nghị định 147/2024/NĐ-CP tại mục 5.2.5, điểm khác biệt chính xác giữa mức phân loại độ tuổi 18+ và mức 16+ là gì?",
      "options": [
        "Mức 18+ cho phép nội dung khiêu dâm có kiểm soát, còn mức 16+ cấm hoàn toàn nội dung khiêu dâm",
        "Mức 18+ chỉ áp dụng cho game G1 trực tuyến, còn mức 16+ áp dụng cho game G2, G3, G4",
        "Mức 16+ không được có bất kỳ hoạt động đối kháng nào, còn mức 18+ được có đối kháng nhưng chỉ bằng nhân vật hoạt họa",
        "Chỉ mức 18+ được sử dụng hình ảnh vũ khí cận cảnh và nhân vật mô phỏng người thật trong đối kháng, chiến đấu; còn mức 16+ không quay cận cảnh gây chú ý đến bộ phận nhạy cảm và với trò chơi đối kháng thì không có hình ảnh, hoạt động thể hiện tính chất bạo lực"
      ],
      "answer": 3,
      "explanation": "Theo bảng mục 5.2.5: chỉ 18+ được dùng hình ảnh vũ khí cận cảnh và nhân vật mô phỏng người thật trong hoạt động đối kháng, chiến đấu; 16+ không khiêu dâm, không quay cận cảnh gây chú ý đến bộ phận nhạy cảm trên cơ thể người và với trò chơi đối kháng thì không có hình ảnh, hoạt động thể hiện tính chất bạo lực.",
      "term": "Phân biệt mức tuổi 18+ và 16+"
    },
    {
      "id": "c5-81",
      "chapter": 5,
      "section": "5.2.5 Phân loại theo độ tuổi: Điều 38",
      "difficulty": "co-ban",
      "question": "Theo Điều 38 Nghị định 147/2024/NĐ-CP (mục 5.2.5), doanh nghiệp phải thực hiện đầy đủ các bước và yêu cầu hiển thị nào đối với kết quả phân loại độ tuổi?",
      "options": [
        "Tự phân loại theo tiêu chí khoản 1; thể hiện kết quả trong hồ sơ đề nghị cấp phép (là một nội dung được thẩm định); hiển thị liên tục trong màn hình thiết bị trò chơi và trong các nội dung quảng cáo với biểu tượng dễ nhận biết",
        "Chờ cơ quan quản lý tự chơi thử và gán nhãn trước khi nộp hồ sơ; chỉ cần hiển thị nhãn tuổi một lần duy nhất ở màn hình đăng ký tài khoản",
        "Tự phân loại theo tiêu chí của Google Play và Apple; không cần thể hiện trong hồ sơ cấp phép tại Việt Nam và không bắt buộc gắn nhãn trên quảng cáo",
        "Chỉ cần hiển thị kết quả phân loại độ tuổi ở phần điều khoản sử dụng cuối trang web, không cần hiển thị liên tục trên màn hình trò chơi"
      ],
      "answer": 0,
      "explanation": "Mục 5.2.5 nêu rõ ba nghĩa vụ: (1) tự phân loại theo tiêu chí khoản 1 Điều 38; (2) thể hiện kết quả trong hồ sơ đề nghị cấp phép để được thẩm định; (3) hiển thị liên tục trong màn hình thiết bị trò chơi và trong các nội dung quảng cáo (vị trí do doanh nghiệp chọn, biểu tượng có kích thước, màu sắc dễ nhận biết).",
      "term": "Hiển thị liên tục nhãn độ tuổi"
    },
    {
      "id": "c5-82",
      "chapter": 5,
      "section": "5.2 Ghi nhớ",
      "difficulty": "van-dung",
      "question": "Theo phần Ghi nhớ mục 5.2, nếu doanh nghiệp phân loại độ tuổi không phù hợp với nội dung trò chơi, lộ trình xử lý của cơ quan quản lý diễn ra như thế nào?",
      "options": [
        "Lập tức thu hồi Giấy phép kinh doanh của doanh nghiệp ngay trong ngày phát hiện mà không cần thông báo sửa chữa",
        "Yêu cầu doanh nghiệp sửa đổi trong thời hạn 15 ngày; nếu không thực hiện thì yêu cầu ngừng phát hành, rồi thu hồi giấy tờ",
        "Gia hạn tự động 90 ngày để doanh nghiệp chỉnh sửa lại kịch bản và chỉ áp dụng phạt cảnh cáo nếu quá hạn",
        "Yêu cầu Google Play và App Store tự động đổi nhãn lên 18+ mà không can thiệp vào giấy phép của doanh nghiệp"
      ],
      "answer": 1,
      "explanation": "Phần Ghi nhớ mục 5.2 nêu rõ: phân loại độ tuổi không phù hợp bị yêu cầu sửa trong 15 ngày, sau đó là ngừng phát hành, rồi thu hồi.",
      "term": "Xử lý phân loại độ tuổi không phù hợp"
    },
    {
      "id": "c5-83",
      "chapter": 5,
      "section": "5.2.8 Thực hành phân loại",
      "difficulty": "tinh-huong",
      "question": "Xét Thẻ thực hành 3 tại mục 5.2.8: Một trò chơi đối kháng hai người kết nối trực tiếp với nhau không qua máy chủ của doanh nghiệp, sử dụng nhân vật mô phỏng người thật và hình ảnh vũ khí cận cảnh. Kết luận phân loại đúng và điều kiện nếu muốn hạ xuống mức 16+ là gì?",
      "options": [
        "Thuộc nhóm G1, mức tuổi 16+; muốn xuống 12+ chỉ cần giảm âm thanh va chạm của vũ khí",
        "Thuộc nhóm G4, mức tuổi 12+; muốn lên 16+ phải bổ sung chế độ ghép trận qua máy chủ",
        "Thuộc nhóm G3, mức tuổi 18+; muốn đưa về mức 16+ phải bỏ các hình ảnh, hoạt động bạo lực (và không dùng vũ khí cận cảnh với nhân vật mô phỏng người thật)",
        "Thuộc nhóm G2, mức tuổi 18+; muốn đưa về mức 16+ chỉ cần tắt tính năng trò chuyện giữa hai người chơi"
      ],
      "answer": 2,
      "explanation": "Thẻ 3 mục 5.2.8 kết luận: hai người chơi tương tác trực tiếp không qua máy chủ doanh nghiệp là G3; nhân vật mô phỏng người thật và vũ khí cận cảnh là 18+; muốn ở mức 16+ phải bỏ hình ảnh, hoạt động bạo lực.",
      "term": "Thực hành phân loại G3 và 18+"
    },
    {
      "id": "c5-84",
      "chapter": 5,
      "section": "5.2.8 Thực hành phân loại",
      "difficulty": "tinh-huong",
      "question": "Đối chiếu Thẻ thực hành 2 và Thẻ thực hành 6 tại mục 5.2.8: (A) Game xếp hình cho bé chơi một mình, đăng nhập để lưu tiến trình trên máy chủ, nhân vật hoạt hình, không bạo lực; (B) Game bắn súng sinh tồn nhiều người qua máy chủ, đồ họa chân thực, có máu, cận cảnh vũ khí. Cặp phân loại (nhóm G, mức tuổi) đúng lần lượt cho (A) và (B) là gì?",
      "options": [
        "(A) G4, 00+ và (B) G1, 16+",
        "(A) G1, 00+ và (B) G1, 18+",
        "(A) G2, 12+ và (B) G3, 18+",
        "(A) G2, 00+ và (B) G1, 18+"
      ],
      "answer": 3,
      "explanation": "Theo mục 5.2.8: Thẻ 2 (xếp hình chơi một mình, đăng nhập lưu tiến trình trên máy chủ, hoạt hình, không bạo lực) là G2 và 00+; Thẻ 6 (bắn súng sinh tồn nhiều người, đồ họa chân thực, có máu, cận cảnh vũ khí) là G1 và 18+.",
      "term": "Thực hành phân loại hai trục"
    },
    {
      "id": "c5-85",
      "chapter": 5,
      "section": "5.2.7 & 5.2.8 Quyết định thiết kế và mức tuổi",
      "difficulty": "tinh-huong",
      "question": "Sau khi được cấp Quyết định phát hành cho một trò chơi G1 với mức phân loại độ tuổi 12+, doanh nghiệp quyết định nâng mức tuổi của trò chơi lên 16+ để phù hợp với thay đổi thiết kế và thống nhất với nhãn hiển thị trên App Store Việt Nam. Theo mở rộng thẻ 1 mục 5.2.8, doanh nghiệp phải thực hiện yêu cầu pháp lý nào?",
      "options": [
        "Làm thủ tục sửa đổi Quyết định phát hành theo điểm b khoản 1 Điều 46 Nghị định 147/2024/NĐ-CP vì thay đổi kết quả phân loại độ tuổi thuộc trường hợp phải sửa đổi, rồi ghi thống nhất cùng một kết quả ở mọi nơi",
        "Chỉ cần tự cập nhật lại biểu tượng 16+ trong bản cập nhật ứng dụng trên App Store mà không cần báo cáo cơ quan cấp phép",
        "Giữ nguyên mức 12+ trong Quyết định phát hành và để mức 16+ trên App Store vì hai hệ thống này hoàn toàn không cần thống nhất",
        "Xin hủy Quyết định phát hành cũ và chuyển trò chơi sang thủ tục thông báo G2 tại Sở địa phương"
      ],
      "answer": 0,
      "explanation": "Phần mở rộng cho thẻ 1 mục 5.2.8 nêu rõ: thay đổi kết quả phân loại độ tuổi là trường hợp phải sửa đổi Quyết định phát hành theo điểm b khoản 1 Điều 46 Nghị định 147/2024/NĐ-CP, sau đó ghi cùng một kết quả thống nhất ở mọi nơi.",
      "term": "Sửa đổi Quyết định phát hành khi đổi mức tuổi"
    },
    {
      "id": "c5-86",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "co-ban",
      "question": "Theo bảng các văn bản pháp luật chính tại mục 5.3.1.a, mối liên hệ giữa Nghị định 147/2024/NĐ-CP với Luật An ninh mạng 2018 và Luật An ninh mạng 2025 (116/2025/QH15, hiệu lực 01/7/2026) trong thẩm định nội dung, kịch bản trò chơi là gì?",
      "options": [
        "Nghị định 147/2024/NĐ-CP không dẫn chiếu Luật An ninh mạng mà chỉ áp dụng tiêu chuẩn cộng đồng của kho ứng dụng",
        "Nghị định 147/2024/NĐ-CP dẫn chiếu Điều 8 Luật An ninh mạng 2018 (các hành vi bị nghiêm cấm) làm chuẩn thẩm định nội dung, kịch bản; trong Luật An ninh mạng 2025, các hành vi bị nghiêm cấm nằm ở Điều 7",
        "Luật An ninh mạng 2025 đã bãi bỏ hoàn toàn Nghị định 147/2024/NĐ-CP và chuyển thẩm quyền cấp phép game về Bộ Công an",
        "Nghị định 147/2024/NĐ-CP dẫn chiếu Điều 24 Luật An ninh mạng 2018 về bảo vệ dữ liệu trẻ em, còn Luật An ninh mạng 2025 không còn quy định hành vi bị nghiêm cấm"
      ],
      "answer": 1,
      "explanation": "Bảng mục 5.3.1.a ghi rõ: Nghị định 147 dẫn chiếu Điều 8 Luật An ninh mạng 2018 (24/2018/QH14) về các hành vi bị nghiêm cấm làm chuẩn thẩm định nội dung, kịch bản; trong Luật An ninh mạng 2025 (116/2025/QH15, ban hành 10/12/2025, hiệu lực 01/7/2026), các hành vi bị nghiêm cấm nằm ở Điều 7.",
      "term": "Chuẩn thẩm định theo Luật An ninh mạng"
    },
    {
      "id": "c5-87",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "co-ban",
      "question": "Theo bảng các văn bản pháp luật tại mục 5.3.1.a, mốc hiệu lực của Nghị định 147/2024/NĐ-CP và phạm vi điều chỉnh của Nghị định 121/2021/NĐ-CP được nêu như thế nào?",
      "options": [
        "Nghị định 147/2024/NĐ-CP có hiệu lực từ 01/01/2026; Nghị định 121/2021/NĐ-CP quy định xử phạt vi phạm hành chính về trò chơi điện tử trên mạng",
        "Nghị định 147/2024/NĐ-CP có hiệu lực từ 08/4/2026 thay thế Nghị định 13/2023/NĐ-CP; Nghị định 121/2021/NĐ-CP quản lý các kho ứng dụng nước ngoài",
        "Nghị định 147/2024/NĐ-CP có hiệu lực từ 25/12/2024 thay thế Nghị định 72/2013/NĐ-CP và các văn bản sửa đổi; Nghị định 121/2021/NĐ-CP điều chỉnh kinh doanh trò chơi điện tử có thưởng dành cho người nước ngoài và nằm ngoài phạm vi Chương 5",
        "Nghị định 147/2024/NĐ-CP chỉ điều chỉnh trò chơi G1, còn Nghị định 121/2021/NĐ-CP điều chỉnh toàn bộ trò chơi G2, G3, G4"
      ],
      "answer": 2,
      "explanation": "Bảng mục 5.3.1.a nêu rõ: Nghị định 147/2024/NĐ-CP ban hành 09/11/2024, hiệu lực 25/12/2024, thay thế Nghị định 72/2013/NĐ-CP và các văn bản sửa đổi; còn Nghị định 121/2021/NĐ-CP về kinh doanh trò chơi điện tử có thưởng dành cho người nước ngoài là lĩnh vực có điều kiện riêng, nằm ngoài phạm vi chương.",
      "term": "Nghị định 147/2024/NĐ-CP và Nghị định 121/2021/NĐ-CP"
    },
    {
      "id": "c5-88",
      "chapter": 5,
      "section": "5.3.1 Khung pháp lý và cơ quan quản lý",
      "difficulty": "van-dung",
      "question": "Theo mục 5.3.1.b về việc sắp xếp tổ chức từ ngày 01/10/2026 theo Quyết định 2559/QĐ-BVHTTDL, Cục Thông tin điện tử và Chuyển đổi số trực thuộc Bộ Văn hóa, Thể thao và Du lịch tiếp nhận chức năng, nhiệm vụ từ những đơn vị nào?",
      "options": [
        "Tiếp nhận chức năng, nhiệm vụ của Cục Phát thanh, truyền hình và thông tin điện tử (trừ phần báo chí chuyển cho Cục Báo chí) và Trung tâm Chuyển đổi số văn hóa, thể thao và du lịch",
        "Tiếp nhận toàn bộ chức năng của Cục Báo chí, Cục Xuất bản và Sở Thông tin và Truyền thông các tỉnh",
        "Chỉ tiếp nhận mảng chuyển đổi số du lịch, còn trò chơi điện tử trên mạng vẫn giữ nguyên tại Cục Phát thanh, truyền hình và thông tin điện tử trực thuộc Bộ Khoa học và Công nghệ",
        "Tiếp nhận chức năng quản lý trò chơi điện tử có thưởng cho người nước ngoài từ Bộ Tài chính"
      ],
      "answer": 0,
      "explanation": "Mục 5.3.1.b nêu rõ: từ 01/10/2026 theo Quyết định 2559/QĐ-BVHTTDL, Cục Thông tin điện tử và Chuyển đổi số tiếp nhận chức năng, nhiệm vụ của Cục Phát thanh, truyền hình và thông tin điện tử (trừ phần báo chí chuyển cho Cục Báo chí) và Trung tâm Chuyển đổi số văn hóa, thể thao và du lịch, với phạm vi quản lý gồm trang thông tin điện tử, mạng xã hội, trò chơi điện tử trên mạng và dịch vụ nội dung thông tin trên mạng.",
      "term": "Cục Thông tin điện tử và Chuyển đổi số"
    },
    {
      "id": "c5-89",
      "chapter": 5,
      "section": "5.3.2.a Tư cách pháp lý",
      "difficulty": "van-dung",
      "question": "Theo điểm a, b khoản 1 Điều 39 và Điều 48 Nghị định 147/2024/NĐ-CP (mục 5.3.2.a), một doanh nghiệp thành lập tại Việt Nam muốn đủ điều kiện tư cách pháp lý để cung cấp dịch vụ trò chơi điện tử trên mạng phải đáp ứng bộ điều kiện nào sau đây?",
      "options": [
        "Chỉ cần là hộ kinh doanh cá thể có tài khoản ngân hàng tại Việt Nam và trang mạng xã hội giới thiệu trò chơi",
        "Có ngành nghề cung cấp dịch vụ trò chơi điện tử trên mạng đã được đăng tải trên Cổng thông tin quốc gia về đăng ký doanh nghiệp, trụ sở chính có địa chỉ và số điện thoại rõ ràng, liên hệ được, và đã đăng ký tên miền dùng để cung cấp dịch vụ",
        "Có vốn điều lệ tối thiểu 50 tỷ đồng và sở hữu toàn bộ bản quyền mã nguồn trò chơi do kỹ sư Việt Nam tự viết",
        "Có trụ sở tại nước ngoài kèm đại lý bán thẻ game tại Việt Nam, không bắt buộc đăng ký ngành nghề trên Cổng thông tin quốc gia về đăng ký doanh nghiệp"
      ],
      "answer": 1,
      "explanation": "Mục 5.3.2.a (điểm a, b khoản 1 Điều 39 và Điều 48) quy định: doanh nghiệp phải thành lập theo pháp luật Việt Nam, có ngành nghề cung cấp dịch vụ trò chơi điện tử trên mạng đã được đăng tải trên Cổng thông tin quốc gia về đăng ký doanh nghiệp, trụ sở chính với địa chỉ và số điện thoại rõ ràng, liên hệ được, và đã đăng ký tên miền dùng để cung cấp dịch vụ.",
      "term": "Điều kiện tư cách pháp lý doanh nghiệp game"
    },
    {
      "id": "c5-90",
      "chapter": 5,
      "section": "5.3.2.b Quản lý thông tin người chơi",
      "difficulty": "tinh-huong",
      "question": "Một học sinh 14 tuổi sử dụng số điện thoại di động của chính mình và khai đúng ngày sinh để đăng ký tài khoản chơi một trò chơi điện tử trên mạng tại Việt Nam. Căn cứ khoản 1 Điều 56, điểm đ khoản 1 Điều 39 và điểm đ khoản 1 Điều 48 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), hệ thống quản lý tài khoản của doanh nghiệp phải tuân thủ nguyên tắc nào?",
      "options": [
        "Cho phép tài khoản hoạt động bình thường vì học sinh đã cung cấp đúng họ tên, ngày sinh và xác thực bằng số điện thoại di động tại Việt Nam",
        "Cho phép tài khoản vào chơi thử trong 30 ngày đầu mà không cần xác thực số điện thoại di động tại Việt Nam",
        "Chỉ yêu cầu học sinh đánh dấu vào ô xác nhận đã đủ 16 tuổi trên giao diện đăng ký mà không cần sự tham gia của phụ huynh",
        "Không để trẻ dưới 16 tuổi tự đứng tên đăng ký; người dưới 16 tuổi phải do cha, mẹ hoặc người giám hộ đăng ký tài khoản bằng thông tin của chính cha, mẹ, người giám hộ và chịu trách nhiệm giám sát, quản lý thời gian chơi, nội dung trò chơi của trẻ"
      ],
      "answer": 3,
      "explanation": "Theo khoản 1 Điều 56 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), đối với người dưới 16 tuổi, cha, mẹ hoặc người giám hộ phải đăng ký tài khoản bằng thông tin của chính cha, mẹ, người giám hộ và có trách nhiệm giám sát, quản lý thời gian chơi, nội dung trò chơi của trẻ; đồng thời chỉ tài khoản đã xác thực bằng số điện thoại di động tại Việt Nam mới được tham gia chơi.",
      "term": "Đăng ký tài khoản cho người dưới 16 tuổi"
    },
    {
      "id": "c5-91",
      "chapter": 5,
      "section": "5.3.2.b Quản lý thông tin người chơi",
      "difficulty": "co-ban",
      "question": "Theo khoản 2 Điều 56 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), ngoài nghĩa vụ lưu trữ thông tin, doanh nghiệp cung cấp dịch vụ trò chơi điện tử phải bảo đảm quyền nào của người chơi và trách nhiệm kết nối cơ sở dữ liệu nào?",
      "options": [
        "Bảo đảm người chơi có quyền quyết định cho phép hay không cho phép dùng thông tin của mình để quảng bá, truyền thông hoặc cung cấp cho bên khác; kết nối với cơ sở dữ liệu quốc gia về dân cư hoặc cơ sở dữ liệu hộ tịch điện tử khi có yêu cầu",
        "Được tự động dùng thông tin đăng ký của người chơi để gửi quảng cáo của đối tác miễn là có nút hủy đăng ký; chỉ cần kết nối với cơ sở dữ liệu của nhà mạng di động",
        "Chỉ cần xin phép người chơi khi cung cấp dữ liệu cho doanh nghiệp nước ngoài; việc kết nối cơ sở dữ liệu quốc gia về dân cư chỉ áp dụng cho game có yếu tố thanh toán",
        "Bảo đảm người chơi có thể xóa tài khoản ngay lập tức không cần lưu trữ 06 tháng; không bắt buộc kết nối cơ sở dữ liệu hộ tịch điện tử nếu đã xác thực bằng mã OTP"
      ],
      "answer": 0,
      "explanation": "Theo khoản 2 Điều 56 Nghị định 147/2024/NĐ-CP (mục 5.3.2.b), doanh nghiệp phải bảo đảm người chơi có quyền quyết định cho phép hay không cho phép dùng thông tin của mình cho mục đích quảng bá, truyền thông hoặc cung cấp cho tổ chức, cá nhân khác, đồng thời triển khai hệ thống kết nối với cơ sở dữ liệu quốc gia về dân cư hoặc cơ sở dữ liệu hộ tịch điện tử theo yêu cầu của cơ quan có thẩm quyền để xác thực thông tin người chơi.",
      "term": "Quản lý thông tin người chơi"
    },
    {
      "id": "c5-92",
      "chapter": 5,
      "section": "5.3.2.b Quản lý thông tin người chơi",
      "difficulty": "co-ban",
      "question": "Theo điểm đ khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP và khoản 1 Điều 101 Nghị định 174/2026/NĐ-CP (mục 5.3.2.b), doanh nghiệp phải làm gì khi hết thời hạn lưu trữ thông tin người chơi và người chơi đăng ký sai thông tin cá nhân khi chơi game G1 bị xử phạt thế nào?",
      "options": [
        "Doanh nghiệp tiếp tục lưu ẩn danh vô thời hạn; người chơi bị phạt tiền từ 600.000 đến 1.000.000 đồng",
        "Doanh nghiệp phải xóa thông tin người chơi sau khi hết thời hạn lưu trữ; người chơi đăng ký không đúng thông tin cá nhân khi chơi game G1 bị phạt cảnh cáo",
        "Doanh nghiệp chuyển dữ liệu sang cơ quan quản lý lưu hộ; người chơi bị phạt tiền từ 2 đến 3 triệu đồng",
        "Doanh nghiệp chỉ cần khóa tài khoản mà không phải xóa dữ liệu; người chơi bị đình chỉ quyền truy cập game trong 03 tháng"
      ],
      "answer": 1,
      "explanation": "Theo điểm đ khoản 1 Điều 39 Nghị định 147/2024/NĐ-CP, sau khi hết thời hạn lưu trữ (06 tháng sau khi người chơi ngừng sử dụng dịch vụ), doanh nghiệp phải xóa thông tin người chơi. Theo khoản 1 Điều 101 Nghị định 174/2026/NĐ-CP, người chơi đăng ký không đúng thông tin cá nhân khi chơi game G1 bị phạt cảnh cáo.",
      "term": "Xóa thông tin người chơi và xử phạt đăng ký sai"
    },
    {
      "id": "c5-93",
      "chapter": 5,
      "section": "5.3.2.d Vật phẩm ảo, đơn vị ảo, điểm thưởng và thẻ game",
      "difficulty": "co-ban",
      "question": "Theo khoản 3 và khoản 4 Điều 57 Nghị định 147/2024/NĐ-CP (mục 5.3.2.d), quy định nào sau đây là CHÍNH XÁC về khuyến mại và quy đổi vật phẩm ảo, đơn vị ảo, điểm thưởng?",
      "options": [
        "Được gắn chương trình khuyến mại trúng thưởng tiền mặt vào giao diện game nếu tổng giá trị giải thưởng dưới 100 triệu đồng",
        "Không được quy đổi vật phẩm ảo ra tiền mặt, nhưng được phép quy đổi ngược lại thành thẻ trả trước di động hoặc thẻ quà tặng có giá trị bên ngoài game",
        "Không được gắn chương trình khuyến mại có thưởng bằng tiền hoặc hiện vật thật bên ngoài trò chơi vào giao diện, tính năng game; không được quy đổi ngược thành tiền, thẻ trả trước di động, thẻ ngân hàng, thẻ mua hàng, thẻ game, thẻ quà tặng hoặc hiện vật có giá trị giao dịch bên ngoài",
        "Vật phẩm ảo và đơn vị ảo bị cấm quy đổi ra tiền, nhưng điểm thưởng đạt được trong quá trình chơi được phép quy đổi thành thẻ ngân hàng nếu doanh nghiệp báo cáo trước"
      ],
      "answer": 2,
      "explanation": "Khoản 3 Điều 57 cấm gắn chương trình khuyến mại có thưởng bằng tiền hoặc hiện vật thật bên ngoài trò chơi vào giao diện, tính năng game. Khoản 4 Điều 57 cấm quy đổi ngược vật phẩm ảo, đơn vị ảo, điểm thưởng thành tiền, thẻ trả trước di động, thẻ ngân hàng, thẻ mua hàng, thẻ game, thẻ quà tặng hoặc hiện vật có giá trị giao dịch bên ngoài trò chơi.",
      "term": "Điều 57 Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c5-94",
      "chapter": 5,
      "section": "5.3.2.g Công khai thông tin, quảng cáo và ngừng dịch vụ",
      "difficulty": "co-ban",
      "question": "Theo khoản 4, 9, 10 và 11 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g), ngoài công khai thông tin và quảng cáo đúng quy định, doanh nghiệp phát hành trò chơi còn có nhóm nghĩa vụ vận hành nào sau đây?",
      "options": [
        "Chỉ cần tiếp nhận khiếu nại giữa người chơi với doanh nghiệp, không cần giải quyết tranh chấp giữa người chơi với nhau",
        "Chỉ phải báo cáo định kỳ hằng năm mà không phải báo cáo đột xuất khi cơ quan quản lý yêu cầu",
        "Được miễn phí thẩm định đối với các trò chơi phát hành miễn phí trên kho ứng dụng di động",
        "Có bộ phận tiếp nhận và giải quyết khiếu nại, tranh chấp (giữa người chơi với doanh nghiệp và giữa người chơi với nhau), nộp phí thẩm định, báo cáo định kỳ và đột xuất, chịu thanh tra kiểm tra"
      ],
      "answer": 3,
      "explanation": "Theo khoản 4, 9, 10, 11 Điều 54 Nghị định 147/2024/NĐ-CP (mục 5.3.2.g), doanh nghiệp phải có bộ phận tiếp nhận và giải quyết khiếu nại, tranh chấp giữa người chơi với doanh nghiệp và giữa người chơi với nhau; nộp phí thẩm định; báo cáo định kỳ, đột xuất; và chịu thanh tra, kiểm tra.",
      "term": "Nghĩa vụ vận hành theo Điều 54"
    },
    {
      "id": "c5-95",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "co-ban",
      "question": "Theo khoản 3 Điều 4 Nghị định 174/2026/NĐ-CP (mục 5.3.3), nguyên tắc áp dụng mức phạt tiền giữa tổ chức và cá nhân có cùng hành vi vi phạm được quy định như thế nào?",
      "options": [
        "Mức phạt tiền ghi trong Nghị định áp dụng cho tổ chức; cá nhân có cùng hành vi bị phạt bằng 1/2 mức của tổ chức (trừ Điều 101 về người chơi)",
        "Mức phạt tiền ghi trong Nghị định áp dụng cho cá nhân; tổ chức có cùng hành vi bị phạt gấp 3 lần mức của cá nhân",
        "Mức phạt tiền ghi trong Nghị định áp dụng ngang nhau cho cả cá nhân và tổ chức đối với mọi điều khoản về trò chơi điện tử",
        "Cá nhân vi phạm lần đầu chỉ bị phạt cảnh cáo, không áp dụng tỷ lệ phạt tiền so với tổ chức"
      ],
      "answer": 0,
      "explanation": "Mục 5.3.3 nêu rõ theo khoản 3 Điều 4 Nghị định 174/2026/NĐ-CP: mức phạt tiền ghi trong Nghị định áp dụng cho tổ chức; cá nhân có cùng hành vi bị phạt bằng 1/2 mức của tổ chức, ngoại trừ Điều 101 quy định trực tiếp về người chơi.",
      "term": "Nguyên tắc phạt tiền cá nhân và tổ chức"
    },
    {
      "id": "c5-96",
      "chapter": 5,
      "section": "5.3.3 Chế tài theo Nghị định 174/2026/NĐ-CP",
      "difficulty": "co-ban",
      "question": "Theo Điều 98 và Điều 99 Nghị định 174/2026/NĐ-CP (mục 5.3.3), ngoài phạt tiền, hành vi cung cấp trò chơi thiếu giấy tờ hoặc không có máy chủ tại Việt Nam còn có thể bị áp dụng biện pháp bổ sung và khắc phục hậu quả nào?",
      "options": [
        "Chỉ buộc xin lỗi công khai trên trang thông tin điện tử của doanh nghiệp trong 30 ngày",
        "Buộc nộp lại số lợi bất hợp pháp và buộc thu hồi tên miền, ứng dụng khi cung cấp game thiếu giấy tờ; đình chỉ hoạt động phát hành game vi phạm từ 01 đến 03 tháng nếu không có máy chủ tại Việt Nam",
        "Tước vĩnh viễn giấy chứng nhận đăng ký doanh nghiệp ngay ở lần vi phạm đầu tiên",
        "Buộc chuyển giao toàn bộ mã nguồn trò chơi cho cơ quan quản lý nhà nước để lưu trữ"
      ],
      "answer": 1,
      "explanation": "Theo Điều 98 và Điều 99 Nghị định 174/2026/NĐ-CP (mục 5.3.3), vi phạm cung cấp game thiếu giấy tờ có thể bị tịch thu tang vật/phương tiện (khoản 4, 5), buộc nộp lại số lợi bất hợp pháp và buộc thu hồi tên miền, ứng dụng; hành vi không có máy chủ tại Việt Nam còn bị đình chỉ hoạt động phát hành game vi phạm từ 01 đến 03 tháng.",
      "term": "Hình thức xử phạt bổ sung và biện pháp khắc phục hậu quả"
    },
    {
      "id": "c5-97",
      "chapter": 5,
      "section": "5.3.4 Đình chỉ, thu hồi và biện pháp ngăn chặn",
      "difficulty": "co-ban",
      "question": "Theo khoản 3, 4 Điều 39 và khoản 3, 4 Điều 48 Nghị định 147/2024/NĐ-CP (mục 5.3.4), Giấy phép G1 hoặc Giấy chứng nhận G2-G4 hết hiệu lực trong những trường hợp nào và doanh nghiệp phải làm gì nếu muốn hoạt động lại?",
      "options": [
        "Hết hiệu lực khi doanh nghiệp thay đổi người đại diện theo pháp luật; chỉ cần gửi thông báo cập nhật là dùng tiếp",
        "Hết hiệu lực khi doanh nghiệp tạm dừng một tựa game; chỉ cần nộp hồ sơ gia hạn trong 05 ngày làm việc",
        "Hết hiệu lực khi doanh nghiệp giải thể, phá sản hoặc bị thu hồi; khi đó phải làm thủ tục cấp mới",
        "Hết hiệu lực khi doanh nghiệp chuyển sang phân phối trên kho ứng dụng mới; chỉ cần làm thủ tục cấp lại theo Mẫu số 33"
      ],
      "answer": 2,
      "explanation": "Theo khoản 3, 4 Điều 39 và khoản 3, 4 Điều 48 Nghị định 147/2024/NĐ-CP (mục 5.3.4), Giấy phép G1 và Giấy chứng nhận hết hiệu lực khi doanh nghiệp giải thể, phá sản hoặc bị thu hồi; khi đó muốn hoạt động phải làm thủ tục cấp mới.",
      "term": "Hết hiệu lực Giấy phép và Giấy chứng nhận"
    },
    {
      "id": "c5-98",
      "chapter": 5,
      "section": "5.4.2 Thủ tục cho game G1",
      "difficulty": "co-ban",
      "question": "Theo Điều 40, 41 và 42 Nghị định 147/2024/NĐ-CP (mục 5.4.2.a), phát biểu nào sau đây ĐÚNG về mẫu đơn và hình thức nộp hồ sơ cấp Giấy phép cung cấp dịch vụ trò chơi điện tử G1?",
      "options": [
        "Chỉ được nộp trực tiếp bản giấy bằng 03 bộ hồ sơ theo Mẫu số 34 và Mẫu số 35",
        "Nộp 02 bộ hồ sơ qua bưu chính theo Mẫu số 38, không cần ký số nếu nộp trực tuyến",
        "Nộp 01 bộ hồ sơ theo Mẫu số 29 và bắt buộc kèm bản sao công chứng giấy chứng nhận đăng ký doanh nghiệp",
        "Nộp 01 bộ hồ sơ (Đơn theo Mẫu số 29 và Đề án cung cấp dịch vụ) trực tiếp, qua bưu chính hoặc trực tuyến có ký số; Giấy phép cấp theo Mẫu số 30"
      ],
      "answer": 3,
      "explanation": "Theo Điều 40 và Điều 41 (mục 5.4.2.a), doanh nghiệp nộp 01 bộ hồ sơ trực tiếp, qua bưu chính hoặc trực tuyến (hồ sơ điện tử phải ký số), gồm Đơn theo Mẫu số 29 và Đề án cung cấp dịch vụ (bản sao giấy chứng nhận đăng ký doanh nghiệp đã bị Nghị định 116/2026/NĐ-CP bãi bỏ); cơ quan cấp Giấy phép theo Mẫu số 30.",
      "term": "Hồ sơ cấp Giấy phép G1"
    },
    {
      "id": "c5-99",
      "chapter": 5,
      "section": "5.4.3 Thủ tục cho game G2, G3, G4",
      "difficulty": "co-ban",
      "question": "Theo Điều 49, 50, 51 và 52 Nghị định 147/2024/NĐ-CP (mục 5.4.3), quy định nào sau đây là CHÍNH XÁC về gia hạn Giấy chứng nhận G2-G4 và mẫu tờ khai thông báo phát hành từng game G2-G4?",
      "options": [
        "Gia hạn Giấy chứng nhận nộp chậm nhất 15 ngày trước khi hết hạn, được gia hạn 01 lần tối đa 02 năm; hồ sơ xin Giấy xác nhận từng game gồm tờ khai theo Mẫu số 43 và được cấp theo Mẫu số 44",
        "Gia hạn Giấy chứng nhận nộp chậm nhất 30 ngày trước khi hết hạn, được gia hạn tối đa 02 lần mỗi lần 05 năm; tờ khai theo Mẫu số 34",
        "Gia hạn Giấy chứng nhận nộp chậm nhất 60 ngày trước khi hết hạn, không giới hạn số lần; hồ sơ từng game phải nộp tại cấp Bộ theo Mẫu số 38",
        "Giấy chứng nhận G2-G4 không được gia hạn mà phải xin cấp mới hoàn toàn; tờ khai từng game nộp theo Mẫu số 29"
      ],
      "answer": 0,
      "explanation": "Theo Điều 51 và Điều 52 (mục 5.4.3), Giấy chứng nhận G2-G4 được gia hạn bằng cách nộp hồ sơ chậm nhất 15 ngày trước khi hết hạn, chỉ gia hạn 01 lần tối đa 02 năm; hồ sơ xin Giấy xác nhận thông báo phát hành từng game G2-G4 là tờ khai theo Mẫu số 43 và Sở cấp Giấy xác nhận theo Mẫu số 44.",
      "term": "Thủ tục gia hạn và thông báo phát hành G2-G4"
    },
    {
      "id": "c5-100",
      "chapter": 5,
      "section": "Thuật ngữ (Chương 5)",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 5 (khoản 34 và khoản 36 Điều 3 Nghị định 147/2024/NĐ-CP), phát biểu nào sau đây định nghĩa đúng về dịch vụ trò chơi điện tử trên mạng và điểm cung cấp dịch vụ trò chơi điện tử công cộng?",
      "options": [
        "Dịch vụ trò chơi điện tử trên mạng là hoạt động lập trình mã nguồn game; điểm cung cấp dịch vụ công cộng là kho ứng dụng trực tuyến",
        "Dịch vụ trò chơi điện tử trên mạng là việc cung cấp cho người chơi khả năng truy nhập mạng và chơi game qua hệ thống thiết bị và phần mềm trò chơi được sử dụng hợp pháp; điểm cung cấp dịch vụ công cộng là địa điểm tổ chức, cá nhân cung cấp cho người chơi khả năng truy nhập và chơi game",
        "Dịch vụ trò chơi điện tử trên mạng chỉ bao gồm các trò chơi G1 có thu phí; điểm cung cấp dịch vụ công cộng chỉ là các đấu trường thể thao điện tử chuyên nghiệp",
        "Dịch vụ trò chơi điện tử trên mạng là dịch vụ cho thuê máy chủ đặt tại Việt Nam; điểm cung cấp dịch vụ công cộng là đại lý bán thẻ game vật lý"
      ],
      "answer": 1,
      "explanation": "Trong bảng Thuật ngữ Chương 5: Dịch vụ trò chơi điện tử trên mạng (khoản 34 Điều 3) là việc cung cấp cho người chơi khả năng truy nhập mạng và chơi game qua hệ thống thiết bị và phần mềm trò chơi được sử dụng hợp pháp; Điểm cung cấp dịch vụ trò chơi điện tử công cộng (khoản 36 Điều 3) là địa điểm tổ chức, cá nhân cung cấp cho người chơi khả năng truy nhập và chơi game.",
      "term": "Dịch vụ trò chơi điện tử trên mạng và Điểm trò chơi công cộng"
    },
    {
      "id": "c5-101",
      "chapter": 5,
      "section": "Thuật ngữ (Chương 5)",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ Chương 5, hai khái niệm \"Đoạn mã liên kết cấp phép\" (License embed code) và \"Hộp vật phẩm ngẫu nhiên\" (Loot box) được giải thích ngắn gọn như thế nào?",
      "options": [
        "Đoạn mã liên kết cấp phép là khóa mã hóa bảo vệ dữ liệu người chơi; hộp vật phẩm ngẫu nhiên là phần thưởng miễn phí khi điểm danh hằng ngày",
        "Đoạn mã liên kết cấp phép là mã nguồn mở để kết nối thanh toán nội địa; hộp vật phẩm ngẫu nhiên bị cấm tuyệt đối trên mọi nền tảng di động",
        "Đoạn mã liên kết cấp phép là mã do cơ quan cấp phép gửi, gắn vào mô tả trên kho và website để liên kết tới số liệu cấp phép; hộp vật phẩm ngẫu nhiên là cơ chế mua để nhận vật phẩm ngẫu nhiên mà Google Play và Apple yêu cầu công bố tỷ lệ trước khi mua",
        "Đoạn mã liên kết cấp phép là mã định danh của nhà phát triển trên App Store; hộp vật phẩm ngẫu nhiên là tính năng trao đổi vật phẩm giữa người chơi"
      ],
      "answer": 2,
      "explanation": "Theo bảng Thuật ngữ Chương 5: Đoạn mã liên kết cấp phép (License embed code) là mã do cơ quan cấp phép gửi, gắn vào mô tả trên kho và website để liên kết tới số liệu cấp phép; Hộp vật phẩm ngẫu nhiên (Loot box) là cơ chế mua để nhận vật phẩm ngẫu nhiên, được Google Play và Apple yêu cầu công bố tỷ lệ trước khi mua.",
      "term": "Đoạn mã liên kết cấp phép và Hộp vật phẩm ngẫu nhiên"
    },
    {
      "id": "c5-102",
      "chapter": 5,
      "section": "Thuật ngữ (Chương 5)",
      "difficulty": "co-ban",
      "question": "Theo bảng Thuật ngữ và Tóm tắt Chương 5, \"Liên minh xếp hạng độ tuổi quốc tế\" (IARC) là gì và được nền tảng nào sử dụng?",
      "options": [
        "Là hội đồng thẩm định kịch bản game G1 của Bộ Văn hóa, Thể thao và Du lịch Việt Nam",
        "Là tổ chức phát hành chứng chỉ an toàn thông tin cho các hệ thống máy chủ game đặt tại Việt Nam",
        "Là bộ tiêu chuẩn phân loại độ tuổi riêng của Apple áp dụng tại Việt Nam từ ngày 18/6/2026",
        "Là hệ thống bảng câu hỏi cấp nhãn độ tuổi của nhiều cơ quan xếp hạng cùng lúc, được Google Play sử dụng"
      ],
      "answer": 3,
      "explanation": "Bảng Thuật ngữ và Tóm tắt Chương 5 giải thích: Liên minh xếp hạng độ tuổi quốc tế (International Age Rating Coalition - IARC) là hệ thống bảng câu hỏi cấp nhãn tuổi của nhiều cơ quan xếp hạng cùng lúc và được Google Play sử dụng (Việt Nam theo thang chung 3+ đến 18+).",
      "term": "Liên minh xếp hạng độ tuổi quốc tế (IARC)"
    },
    {
      "id": "c5-103",
      "chapter": 5,
      "section": "5.3.2.c Bảo vệ người chơi nhỏ tuổi",
      "difficulty": "van-dung",
      "question": "Dựa trên quy định và ví dụ tại mục 5.3.2.c về quản lý thời gian chơi của người dưới 18 tuổi, đâu là hạn chế của cơ chế hiện hành và những vị trí nào bắt buộc phải hiển thị khuyến cáo sức khỏe?",
      "options": [
        "Giới hạn 180 phút/ngày tính theo từng doanh nghiệp nên người chơi vẫn có thể sang chơi game của doanh nghiệp khác; khuyến cáo sức khỏe phải hiển thị tại vị trí dễ nhận biết ở diễn đàn của trò chơi (nếu có) và trên màn hình thiết bị 30 phút/lần",
        "Giới hạn 180 phút/ngày chỉ áp dụng từ 08h00 đến 22h00 nên ban đêm không bị chặn; khuyến cáo sức khỏe chỉ cần hiển thị một lần ở màn hình đăng nhập",
        "Giới hạn 60 phút mỗi game không áp dụng cho ngày cuối tuần; khuyến cáo sức khỏe chỉ bắt buộc trên trang thông tin điện tử của doanh nghiệp",
        "Giới hạn 180 phút/ngày đã được liên thông toàn quốc giữa mọi doanh nghiệp; khuyến cáo sức khỏe chỉ hiển thị khi người chơi đạt mốc 120 phút"
      ],
      "answer": 0,
      "explanation": "Ví dụ mục 5.3.2.c chỉ rõ hạn chế của cơ chế hiện hành là giới hạn 180 phút/ngày tính theo từng doanh nghiệp nên học sinh vẫn có thể chơi game của doanh nghiệp khác. Theo điểm g khoản 1 Điều 39, khuyến cáo \"Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe\" phải hiển thị tại vị trí dễ nhận biết ở diễn đàn của trò chơi (nếu có) và trên màn hình thiết bị 30 phút/lần.",
      "term": "Hạn chế cơ chế giới hạn giờ chơi và khuyến cáo sức khỏe"
    },
    {
      "id": "c5-104",
      "chapter": 5,
      "section": "5.3.2.f Kỹ thuật, an toàn thông tin và dữ liệu",
      "difficulty": "van-dung",
      "question": "Khi rà soát nghĩa vụ kỹ thuật và an toàn thông tin tại mục 5.3.2.f sau khi Nghị định 116/2026/NĐ-CP có hiệu lực, nhận định nào sau đây phân biệt ĐÚNG giữa nghĩa vụ pháp lý bắt buộc còn hiệu lực và yêu cầu đã được bãi bỏ khỏi điều kiện cấp phép?",
      "options": [
        "Phương án bảo đảm an toàn thông tin mạng (điểm k) đã bị bãi bỏ, còn phương án dự phòng thiết bị và sao lưu dữ liệu (điểm l) vẫn là điều kiện cấp phép bắt buộc",
        "Hệ thống quản lý nội dung trao đổi trong game/diễn đàn và nghĩa vụ cung cấp thông tin người chơi khi có yêu cầu bằng văn bản phục vụ điều tra vẫn bắt buộc; riêng điểm l về phương án dự phòng thiết bị, kết nối và sao lưu dữ liệu đã bị bãi bỏ khỏi điều kiện cấp phép riêng nhưng vẫn là thực hành kỹ thuật nên làm",
        "Cả nghĩa vụ quản lý nội dung trao đổi lẫn nghĩa vụ tuân thủ Luật Bảo vệ dữ liệu cá nhân 2025 đều đã bị bãi bỏ để đơn giản hóa thủ tục cho doanh nghiệp",
        "Nghị định 116/2026/NĐ-CP bãi bỏ nghĩa vụ bảo mật thông tin người chơi nhưng bắt buộc mọi game phải sao lưu dữ liệu mỗi giờ một lần"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.3.2.f, doanh nghiệp vẫn phải có phương án bảo đảm an toàn thông tin (điểm k), hệ thống quản lý nội dung trao đổi (điểm h, khoản 7 Điều 54) và cung cấp thông tin người chơi khi có yêu cầu bằng văn bản phục vụ điều tra (khoản 12 Điều 54). Riêng điểm l về phương án dự phòng thiết bị, kết nối và sao lưu dữ liệu đã bị bãi bỏ bởi khoản 8 Điều 26 Nghị định 116/2026/NĐ-CP, nay là thực hành kỹ thuật nên làm chứ không còn là điều kiện cấp phép riêng.",
      "term": "Nghĩa vụ kỹ thuật sau Nghị định 116/2026/NĐ-CP"
    },
    {
      "id": "c5-105",
      "chapter": 5,
      "section": "5.3.2.d & 5.3.3 Xử phạt về vật phẩm ảo",
      "difficulty": "van-dung",
      "question": "Theo Nghị định 174/2026/NĐ-CP được trích dẫn tại mục 5.3.2.d và 5.3.3, mức phạt tiền tăng dần theo chủ thể và mức độ vi phạm đối với vật phẩm ảo, đơn vị ảo, điểm thưởng nào sau đây là CHÍNH XÁC?",
      "options": [
        "Người chơi mua bán bị phạt 600.000-1.000.000 đồng; doanh nghiệp cho phép người chơi mua bán bị phạt 10-20 triệu đồng; doanh nghiệp quy đổi ra tiền bị phạt 60-80 triệu đồng",
        "Người chơi mua bán bị phạt cảnh cáo; doanh nghiệp cho phép người chơi mua bán bị phạt 40-60 triệu đồng; doanh nghiệp quy đổi ra tiền bị phạt 150-170 triệu đồng",
        "Người chơi mua bán bị phạt 2-3 triệu đồng; doanh nghiệp cho phép mua bán giữa người chơi bị phạt 60-80 triệu đồng; doanh nghiệp quy đổi vật phẩm ảo ra tiền hoặc hiện vật có giá trị bị phạt 170-200 triệu đồng",
        "Người chơi mua bán bị phạt 3-5 triệu đồng; doanh nghiệp cho phép người chơi mua bán bị phạt 100-120 triệu đồng; doanh nghiệp quy đổi ra tiền bị phạt 150-170 triệu đồng"
      ],
      "answer": 2,
      "explanation": "Mục 5.3.2.d nêu rõ từ 01/7/2026 theo Nghị định 174/2026/NĐ-CP: người chơi mua bán vật phẩm ảo, đơn vị ảo hoặc điểm thưởng bị phạt 2-3 triệu đồng (điểm b khoản 3 Điều 101); doanh nghiệp cho phép mua bán giữa người chơi bị phạt 60-80 triệu đồng; doanh nghiệp quy đổi vật phẩm ảo ra tiền hoặc hiện vật có giá trị bị phạt 170-200 triệu đồng (Điều 99).",
      "term": "Khung xử phạt vi phạm vật phẩm ảo"
    },
    {
      "id": "c5-106",
      "chapter": 5,
      "section": "5.3.5 Xu hướng siết chặt quản lý",
      "difficulty": "van-dung",
      "question": "Theo thông tin báo chí về Dự thảo sửa đổi Nghị định 147/2024/NĐ-CP (lấy ý kiến tháng 7/2026) tại mục 5.3.5, ngoài đề xuất giới hạn 60 phút/ngày cho người dưới 16 tuổi, tổ hợp đề xuất và tình trạng pháp lý nào sau đây là ĐÚNG?",
      "options": [
        "Cảnh báo sức khỏe hiển thị tối thiểu 30 giây với mọi loại game; trẻ dưới 18 tuổi không được vào điểm trò chơi công cộng sau 20 giờ; đã chính thức có hiệu lực từ 01/10/2026",
        "Cảnh báo sức khỏe hiển thị 60 phút/lần; bỏ yêu cầu cha mẹ đăng ký tài khoản cho trẻ dưới 16 tuổi; đã được ban hành kèm Nghị định 174/2026/NĐ-CP",
        "Cảnh báo sức khỏe hiển thị tối thiểu 15 giây với G1 và 10 giây với G2; cấm toàn bộ điểm trò chơi công cộng phục vụ học sinh; dự thảo đã có hiệu lực từ tháng 12/2026",
        "Cảnh báo sức khỏe hiển thị 30 phút/lần với thời lượng tối thiểu (10 giây với G1, 15 giây với G2); trẻ dưới 16 tuổi không được vào điểm trò chơi công cộng sau 21 giờ; ưu đãi cho game Việt có nội dung giáo dục, văn hóa, lịch sử; đến tháng 12/2026 mọi nội dung mới chỉ là đề xuất"
      ],
      "answer": 3,
      "explanation": "Mục 5.3.5 ghi nhận các đề xuất trong dự thảo tháng 7/2026: cảnh báo sức khỏe hiển thị 30 phút/lần với thời lượng tối thiểu 10 giây (G1) và 15 giây (G2), trẻ dưới 16 tuổi không được vào điểm trò chơi công cộng sau 21 giờ, ưu đãi game Việt có nội dung giáo dục/quảng bá văn hóa/lịch sử; và nhấn mạnh đến thời điểm biên soạn (12/2026) chưa có thông tin dự thảo đã được ban hành, mọi nội dung chỉ là đề xuất.",
      "term": "Dự thảo sửa đổi Nghị định 147/2024/NĐ-CP"
    },
    {
      "id": "c5-107",
      "chapter": 5,
      "section": "5.3.6 Từ nghĩa vụ pháp lý đến thiết kế hệ thống",
      "difficulty": "van-dung",
      "question": "Theo bảng phân tích điểm yếu an toàn trong các chức năng tuân thủ pháp luật tại mục 5.3.6, hai rủi ro nào tương ứng chính xác với chức năng \"trang tra cứu lịch sử thanh toán\" và \"lịch lưu giữ, sao lưu dữ liệu\"?",
      "options": [
        "Trang tra cứu giao dịch dễ lộ dữ liệu thanh toán nếu kiểm soát truy cập kém (IDOR); bản sao lưu chứa dữ liệu cá nhân thường ít được bảo vệ bằng hệ thống chính và dễ bị bỏ sót không xóa theo lịch xóa 06 tháng",
        "Trang tra cứu giao dịch chủ yếu bị tấn công SIM swap; bản sao lưu chỉ gặp rủi ro khi người chơi đổi giờ hệ thống trên máy khách",
        "Trang tra cứu giao dịch dễ bị né bộ lọc bằng ký tự biến thể; bản sao lưu chỉ chịu rủi ro nhân bản vật phẩm ảo",
        "Trang tra cứu giao dịch bị lệch nhãn tuổi trên kho ứng dụng; bản sao lưu không thuộc phạm vi cần bảo vệ an toàn thông tin"
      ],
      "answer": 0,
      "explanation": "Bảng mục 5.3.6 phân tích rõ: chức năng tra cứu lịch sử thanh toán có điểm yếu lộ dữ liệu thanh toán nếu kiểm soát truy cập kém (IDOR); còn chức năng lưu trữ và sao lưu có rủi ro xóa sớm hơn yêu cầu hoặc giữ lâu hơn chính sách riêng tư, bản sao lưu không được xóa theo lịch và bản sao lưu chứa dữ liệu cá nhân nhưng ít được bảo vệ bằng hệ thống chính.",
      "term": "IDOR và bảo mật bản sao lưu dữ liệu"
    },
    {
      "id": "c5-108",
      "chapter": 5,
      "section": "5.3.6 Từ nghĩa vụ pháp lý đến thiết kế hệ thống",
      "difficulty": "van-dung",
      "question": "Theo lời khuyên thiết kế hệ thống ở cuối mục 5.3.6, đội kỹ thuật nên tiếp cận các quy định pháp luật như thế nào để phần mềm thích ứng tốt khi quy định thay đổi liên tục?",
      "options": [
        "Viết cứng các ngưỡng giờ chơi (như 60 phút, 180 phút) vào mã nguồn máy khách để giảm tải cho máy chủ và tránh cấu hình nhầm",
        "Đọc quy định như bản yêu cầu sản phẩm, biến mỗi nghĩa vụ thành chức năng hệ thống có đánh giá cách bị lách, và thiết kế linh hoạt bằng tham số cấu hình (ví dụ ngưỡng giờ chơi) thay vì viết cứng trong mã",
        "Chờ đến khi mọi dự thảo sửa đổi được ban hành chính thức rồi mới bắt đầu thiết kế kiến trúc tài khoản và bộ đếm giờ chơi",
        "Xây dựng cơ sở dữ liệu tài khoản tách biệt hoàn toàn cho từng tựa game của cùng một công ty để đơn giản hóa việc bảo trì"
      ],
      "answer": 1,
      "explanation": "Cuối mục 5.3.6 khuyên người học đọc quy định như một bản yêu cầu sản phẩm: kỹ sư biến câu chữ thành chức năng, người làm an toàn game hỏi chức năng đó bị lách thế nào; và vì quy định thay đổi liên tục, phần mềm phải đủ linh hoạt (ví dụ ngưỡng giờ chơi là tham số cấu hình, không viết cứng trong mã) cùng hệ thống tài khoản dùng chung giữa các game của doanh nghiệp.",
      "term": "Thiết kế hệ thống linh hoạt theo tuân thủ"
    },
    {
      "id": "c5-109",
      "chapter": 5,
      "section": "5.4.2.b Quyết định phát hành cho từng game G1",
      "difficulty": "van-dung",
      "question": "Theo Điều 43, 45 và 46 Nghị định 147/2024/NĐ-CP (đã sửa đổi bởi Nghị định 116/2026/NĐ-CP tại mục 5.4.2.b), phát biểu nào sau đây là ĐÚNG về thẩm định kịch bản, thời hạn và việc kéo dài thời hạn Quyết định phát hành game G1?",
      "options": [
        "Cơ quan quản lý bắt buộc tự thẩm định nội bộ, không có Hội đồng tư vấn; Quyết định phát hành luôn có thời hạn cố định 10 năm",
        "Thời hạn Quyết định phát hành luôn là 05 năm bất kể thỏa thuận bản quyền với đối tác chỉ còn 02 năm; khi hết hạn không được kéo dài",
        "Cơ quan có thể lấy ý kiến Hội đồng tư vấn thẩm định trò chơi điện tử G1 (Điều 55); Quyết định có thời hạn theo văn bản thỏa thuận phát hành nhưng tối đa 05 năm; theo Nghị định 116/2026/NĐ-CP, việc kéo dài thời hạn thực hiện qua thủ tục sửa đổi, bổ sung theo Điều 46",
        "Hội đồng tư vấn thẩm định chỉ áp dụng cho game G2-G4; việc kéo dài thời hạn Quyết định phát hành G1 thực hiện bằng thủ tục cấp lại theo Mẫu số 33"
      ],
      "answer": 2,
      "explanation": "Theo mục 5.4.2.b: khi thẩm định nội dung, kịch bản G1 trong 20 ngày, cơ quan có thể lấy ý kiến Hội đồng tư vấn thẩm định trò chơi điện tử G1 theo Điều 55; Quyết định phát hành có thời hạn theo văn bản thỏa thuận phát hành nhưng tối đa 05 năm (khoản 2 Điều 43); theo sửa đổi của Nghị định 116/2026/NĐ-CP, việc kéo dài thời hạn thực hiện qua thủ tục sửa đổi, bổ sung theo Điều 46.",
      "term": "Hội đồng tư vấn thẩm định G1 và thời hạn Quyết định phát hành"
    },
    {
      "id": "c5-110",
      "chapter": 5,
      "section": "5.4.2 Thủ tục cho game G1",
      "difficulty": "van-dung",
      "question": "Theo Điều 42 và Điều 46 Nghị định 147/2024/NĐ-CP (mục 5.4.2), doanh nghiệp G1 phải gửi hồ sơ sửa đổi Giấy phép trong thời hạn bao lâu khi thay đổi địa chỉ đặt máy chủ hoặc người đại diện theo pháp luật, và phải sửa đổi Quyết định phát hành khi thay đổi yếu tố nào?",
      "options": [
        "Gửi hồ sơ sửa đổi Giấy phép trong 30 ngày theo Mẫu số 32; chỉ cần sửa đổi Quyết định phát hành khi đổi trụ sở công ty",
        "Gửi hồ sơ sửa đổi Giấy phép trong 15 ngày làm việc theo Mẫu số 40; không cần sửa đổi Quyết định phát hành khi đổi tên trò chơi",
        "Gửi hồ sơ sửa đổi Giấy phép trong 05 ngày theo Mẫu số 29; cơ quan giải quyết trong 20 ngày",
        "Gửi hồ sơ sửa đổi Giấy phép trong 10 ngày kể từ ngày có thay đổi (tên doanh nghiệp, người đại diện theo pháp luật, địa chỉ trụ sở chính hoặc địa chỉ đặt máy chủ) theo Mẫu số 31, xử lý trong 05 ngày làm việc; và làm thủ tục sửa đổi Quyết định phát hành khi thay đổi tên trò chơi, nguồn gốc trò chơi"
      ],
      "answer": 3,
      "explanation": "Theo mục 5.4.2.a (Điều 42), trong 10 ngày kể từ ngày có thay đổi về tên doanh nghiệp, người đại diện theo pháp luật, địa chỉ trụ sở chính hoặc địa chỉ đặt máy chủ, doanh nghiệp phải gửi hồ sơ sửa đổi Giấy phép (Mẫu số 31), xử lý trong 05 ngày làm việc. Theo mục 5.4.2.b (Điều 46), doanh nghiệp phải sửa đổi, bổ sung Quyết định phát hành khi thay đổi tên trò chơi, nguồn gốc trò chơi (và các trường hợp thuộc Điều 46).",
      "term": "Sửa đổi Giấy phép G1 và Quyết định phát hành"
    },
    {
      "id": "c5-111",
      "chapter": 5,
      "section": "5.4.4 Sau khi có giấy tờ",
      "difficulty": "van-dung",
      "question": "Theo mục 5.4.4, sau khi được cấp giấy tờ phát hành, doanh nghiệp cần đặt thông tin cấp phép ở vị trí nào trên App Store theo thông báo của Apple ngày 4/2/2025, và cần hiểu đúng giới hạn nào khi tra cứu trên cổng game.gov.vn?",
      "options": [
        "Đặt số giấy tờ, ngày cấp và đoạn mã liên kết trong phần mô tả của bản địa hóa tiếng Việt trên App Store; kết quả tra cứu trên game.gov.vn hữu ích để kiểm tra sơ bộ nhưng không thay thế việc rà soát toàn bộ hồ sơ pháp lý",
        "Đặt thông tin cấp phép trong mục Chính sách quyền riêng tư tiếng Anh của App Store; kết quả trên game.gov.vn thay thế hoàn toàn hồ sơ pháp lý gốc khi kiểm tra đối tác",
        "Chỉ cần gửi số giấy tờ qua email cho Apple mà không hiển thị công khai; cổng game.gov.vn chỉ dùng nội bộ cho cơ quan quản lý, người dân không tra cứu được",
        "Chỉ cần gắn đoạn mã liên kết trên website công ty, không cần đưa lên App Store; cổng game.gov.vn chỉ lưu danh sách game G2-G4"
      ],
      "answer": 0,
      "explanation": "Mục 5.4.4 nêu rõ: trên App Store, số giấy tờ, ngày cấp và đoạn mã liên kết phải đặt trong phần mô tả của bản địa hóa tiếng Việt theo thông báo của Apple ngày 4/2/2025; còn kết quả tra cứu trên cổng thông tin game.gov.vn hữu ích để kiểm tra sơ bộ một game (của mình hoặc đối tác) nhưng không thay thế việc rà soát toàn bộ hồ sơ pháp lý.",
      "term": "Hiển thị cấp phép trên App Store và tra cứu game.gov.vn"
    },
    {
      "id": "c5-112",
      "chapter": 5,
      "section": "5.4.4 & 5.4.6 Sai lầm thường gặp",
      "difficulty": "van-dung",
      "question": "Đối chiếu bảng 5.4.6 (Sai lầm thường gặp) và mục 5.4.4, cặp biện pháp phòng ngừa và bảo đảm quyền lợi người chơi nào sau đây là ĐÚNG đối với hai rủi ro: cập nhật vật phẩm mới và ngừng dịch vụ trò chơi?",
      "options": [
        "Cập nhật vật phẩm mới trước rồi gửi báo cáo tổng hợp cuối năm; khi ngừng dịch vụ thì khóa máy chủ ngay để tránh người chơi nạp thêm tiền",
        "Đưa bước sửa đổi hồ sơ vào quy trình phát hành trước khi thêm vật phẩm, đơn vị ảo mới để tránh phạt khởi tạo sai kịch bản; khi ngừng dịch vụ cần thông báo 90 ngày, báo cáo 15 ngày và có phương án bảo đảm quyền lợi người chơi như quy đổi giá trị nạp còn lại sang game khác của doanh nghiệp hoặc hoàn tiền",
        "Chỉ cần xin sửa đổi hồ sơ nếu vật phẩm mới có giá trên 500.000 đồng; khi ngừng dịch vụ chỉ cần thông báo trên fanpage trước 15 ngày và không cần hoàn tiền",
        "Đưa vật phẩm mới vào nhóm điểm thưởng để miễn sửa đổi hồ sơ; khi ngừng dịch vụ chuyển giao trực tiếp tài khoản người chơi sang một công ty khác mà không cần thông báo"
      ],
      "answer": 1,
      "explanation": "Theo bảng 5.4.6 và mục 5.4.4: thêm vật phẩm, đơn vị ảo trong bản cập nhật mà không sửa đổi hồ sơ sẽ bị phạt về khởi tạo vật phẩm sai kịch bản, nên phải đưa bước sửa đổi hồ sơ vào quy trình phát hành; khi ngừng dịch vụ phải thông báo 90 ngày, báo cáo 15 ngày và có phương án bảo đảm quyền lợi người chơi (ví dụ quy đổi giá trị nạp còn lại sang game khác của doanh nghiệp, hoặc hoàn tiền).",
      "term": "Phòng ngừa sai lầm cập nhật vật phẩm và ngừng dịch vụ"
    },
    {
      "id": "c5-113",
      "chapter": 5,
      "section": "5.3.2.b, 5.3.5 & 5.3.6 Xác thực tài khoản trẻ em",
      "difficulty": "tinh-huong",
      "question": "Một học sinh 14 tuổi muốn tạo tài khoản chơi Rồng Lửa Arena bằng số điện thoại riêng của em nhưng bị chặn. Đồng thời, đội vận hành phát hiện hàng trăm tài khoản khai ngày sinh người lớn nhưng lại dùng chung một số điện thoại không chính chủ và chỉ hoạt động đúng khung giờ tan học. Theo mục 5.3.2.b, 5.3.5 và 5.3.6, nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Hệ thống chặn học sinh 14 tuổi là sai vì trẻ từ đủ 12 tuổi trở lên được tự đăng ký bằng số điện thoại cá nhân; còn việc nhiều tài khoản dùng chung một số điện thoại là hoàn toàn bình thường",
        "Học sinh 14 tuổi chỉ cần tải ảnh thẻ học sinh lên là được tự đăng ký; đội vận hành không cần quan tâm đến khung giờ đăng nhập bất thường của tài khoản người lớn",
        "Tài khoản của học sinh 14 tuổi bắt buộc phải do cha hoặc mẹ đăng ký bằng thông tin và số điện thoại của cha mẹ; hiện tượng nhiều tài khoản trên một số điện thoại không chính chủ và hành vi chơi đúng khung giờ tan học là dấu hiệu điển hình của việc lách xác thực tuổi cần kết hợp biện pháp kỹ thuật phát hiện bất thường và đối chiếu cơ sở dữ liệu khi được yêu cầu",
        "Doanh nghiệp chỉ cần tắt chức năng xác thực OTP với người chơi dưới 16 tuổi để tránh tình trạng dùng số điện thoại không chính chủ"
      ],
      "answer": 2,
      "explanation": "Ví dụ mục 5.3.2.b nêu rõ học sinh 14 tuổi chỉ chơi được khi tài khoản do cha hoặc mẹ đăng ký bằng thông tin và số điện thoại của cha mẹ. Mục 5.3.5 và 5.3.6 chỉ ra các điểm yếu lách luật phổ biến gồm số điện thoại không chính chủ, nhiều tài khoản trên một số, khai sai ngày sinh, mượn tài khoản người lớn; cần phòng ngừa bằng xác thực, đối chiếu CSDL dân cư khi được yêu cầu và phát hiện hành vi bất thường (như tài khoản \"người lớn\" chơi đúng khung giờ tan học).",
      "term": "Lách xác thực tuổi và tài khoản trẻ dưới 16 tuổi"
    },
    {
      "id": "c5-114",
      "chapter": 5,
      "section": "5.3.2.d & 5.3.6 Giao dịch ngầm vật phẩm ảo",
      "difficulty": "tinh-huong",
      "question": "Để tuân thủ khoản 5 Điều 57 Nghị định 147/2024/NĐ-CP, một studio G1 không xây dựng chợ giao dịch vật phẩm giữa người chơi, nhưng lại mở tính năng \"tặng quà không giới hạn\" và chế độ đấu tùy chọn có cược vật phẩm. Sau 2 tháng, xuất hiện đường dây mua bán vật phẩm bằng tiền thật thông qua tặng quà và cố ý thua trận, kèm lỗi nhân bản vật phẩm. Theo mục 5.3.2.d và 5.3.6, đánh giá nào là CHÍNH XÁC nhất?",
      "options": [
        "Studio hoàn toàn vô can về pháp lý vì không mở tính năng chợ giao dịch chính thức và giao dịch tiền thật diễn ra bên ngoài trò chơi",
        "Lỗi nhân bản vật phẩm chỉ là lỗi cân bằng game thuần túy, không ảnh hưởng đến nghĩa vụ tuân thủ pháp luật về vật phẩm ảo",
        "Studio chỉ cần thêm dòng miễn trừ trách nhiệm trong điều khoản sử dụng là đủ để tiếp tục giữ nguyên tính năng tặng quà không giới hạn",
        "Đây là điểm yếu giao dịch ngầm điển hình (qua \"tặng quà\", thua cố ý) và lỗ hổng nhân bản vật phẩm đã được cảnh báo ở mục 5.3.6; studio phải có nhật ký tạo, bán, chuyển vật phẩm có kiểm soát, đối chiếu hồ sơ và vá lỗ hổng, nếu để tồn tại mua bán giữa người chơi doanh nghiệp có nguy cơ bị phạt 60-80 triệu đồng"
      ],
      "answer": 3,
      "explanation": "Bảng mục 5.3.6 cảnh báo trực tiếp các điểm yếu của nghĩa vụ quản lý vật phẩm ảo gồm: giao dịch ngầm qua \"tặng quà\", thua cố ý và lỗ hổng nhân bản vật phẩm; đòi hỏi danh mục vật phẩm có kiểm soát phiên bản, nhật ký tạo/bán/chuyển và đối chiếu hồ sơ. Theo mục 5.3.2.d, doanh nghiệp cho phép mua bán giữa người chơi bị phạt 60-80 triệu đồng theo Điều 99 Nghị định 174/2026/NĐ-CP.",
      "term": "Giao dịch ngầm vật phẩm ảo và lỗ hổng nhân bản"
    },
    {
      "id": "c5-115",
      "chapter": 5,
      "section": "5.3.4 Đình chỉ, thu hồi và biện pháp ngăn chặn",
      "difficulty": "tinh-huong",
      "question": "Công ty X bị cơ quan quản lý gửi văn bản yêu cầu khắc phục việc không đáp ứng điều kiện cấp phép trong thời hạn 30 ngày. Sau khi hết 30 ngày, Công ty X tiếp tục không khắc phục thêm 16 ngày nữa; đến khi cơ quan yêu cầu dừng phát hành trò chơi vi phạm thì đại diện công ty cắt mọi liên lạc trong 36 giờ. Theo Điều 47 và Điều 53 Nghị định 147/2024/NĐ-CP (mục 5.3.4), chuỗi biện pháp nào sẽ được áp dụng?",
      "options": [
        "Bị đình chỉ 03 tháng do sau 15 ngày kể từ hết thời hạn khắc phục vẫn không khắc phục; bị áp dụng biện pháp kỹ thuật ngăn chặn do không liên hệ được trong 24 giờ và không dừng phát hành theo yêu cầu; nếu hết thời gian đình chỉ vẫn không khắc phục sẽ bị thu hồi giấy tờ",
        "Chỉ bị phạt tiền cảnh cáo do chưa vi phạm Điều 8 Luật An ninh mạng; không thể áp dụng biện pháp kỹ thuật ngăn chặn nếu chưa hết 03 tháng đình chỉ",
        "Bị thu hồi ngay Giấy phép trong vòng 24 giờ mà không qua bước đình chỉ 03 tháng và không cần áp dụng biện pháp kỹ thuật ngăn chặn",
        "Được tự động gia hạn thêm 30 ngày khắc phục lần hai vì chưa quá 12 tháng kể từ ngày giấy phép có hiệu lực"
      ],
      "answer": 0,
      "explanation": "Theo mục 5.3.4 (Điều 47, Điều 53): (1) đình chỉ 03 tháng khi không đáp ứng điều kiện cấp phép và sau 15 ngày kể từ hết thời hạn khắc phục bằng văn bản vẫn không khắc phục (ở đây là 16 ngày); (2) áp dụng biện pháp kỹ thuật ngăn chặn khi không dừng phát hành game vi phạm theo yêu cầu hoặc không liên hệ được trong 24 giờ (ở đây là 36 giờ); (3) thu hồi giấy tờ nếu hết thời gian đình chỉ mà không khắc phục.",
      "term": "Chuỗi biện pháp đình chỉ, ngăn chặn và thu hồi"
    },
    {
      "id": "c5-116",
      "chapter": 5,
      "section": "5.3.4 & 5.4.2 Thu hồi giấy tờ và tính không chuyển nhượng",
      "difficulty": "tinh-huong",
      "question": "Doanh nghiệp M được cấp Giấy phép G1 và Quyết định phát hành game A, nhưng sau 13 tháng kể từ ngày có hiệu lực vẫn không triển khai cung cấp dịch vụ và không báo cáo. Sau đó, Doanh nghiệp M sáp nhập với một công ty khác tạo ra pháp nhân mới N và muốn chuyển nhượng lại Giấy phép G1 sang cho N sử dụng. Theo mục 5.3.4 và 5.4.2.a, kết luận pháp lý nào là ĐÚNG?",
      "options": [
        "Giấy phép G1 của M vẫn còn hiệu lực vì thời hạn tối đa là 10 năm; pháp nhân mới N chỉ cần nộp Mẫu số 31 sửa đổi tên doanh nghiệp trong 10 ngày",
        "Giấy tờ của M thuộc diện bị thu hồi do sau 12 tháng kể từ ngày có hiệu lực không triển khai cung cấp dịch vụ và không báo cáo; hơn nữa Giấy phép G1 không được chuyển nhượng, nên pháp nhân mới N bắt buộc phải xin cấp mới Giấy phép",
        "Chỉ Quyết định phát hành game A bị thu hồi sau 12 tháng, còn Giấy phép G1 vẫn được chuyển nhượng hợp pháp sang pháp nhân mới N",
        "Pháp nhân mới N được kế thừa Giấy phép G1 của M trong tối đa 02 năm nếu nộp đơn gia hạn theo Mẫu số 32 trước 30 ngày"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.3.4, Giấy phép/Quyết định phát hành bị thu hồi nếu sau 12 tháng kể từ ngày có hiệu lực mà không triển khai cung cấp dịch vụ và không báo cáo (ở đây là 13 tháng). Đồng thời, theo mục 5.4.2.a, Giấy phép G1 không được chuyển nhượng: doanh nghiệp nhận chuyển nhượng, sáp nhập hoặc thay đổi chủ sở hữu theo hình thức tạo pháp nhân mới phải xin cấp mới.",
      "term": "Thu hồi sau 12 tháng không triển khai và cấm chuyển nhượng"
    },
    {
      "id": "c5-117",
      "chapter": 5,
      "section": "5.3.6 & 5.4.6 Điểm yếu bộ đếm giờ máy khách và lọc nội dung",
      "difficulty": "tinh-huong",
      "question": "Để kịp tiến độ ra mắt game G1, đội kỹ thuật đặt bộ đếm giới hạn 60 phút/game ngay trên ứng dụng máy khách (client) và dùng bộ lọc chat chỉ chặn danh sách từ khóa cố định. Sau khi vận hành, người chơi dưới 18 tuổi chỉnh lùi đồng hồ thiết bị để chơi xuyên đêm, còn nhiều tài khoản viết lái và dùng ký tự biến thể để lăng mạ nhau. Theo mục 5.3.6 và 5.4.6, nhận định nào là ĐÚNG?",
      "options": [
        "Doanh nghiệp đã hoàn thành nghĩa vụ pháp lý vì có cài bộ đếm giờ và bộ lọc từ khóa; lỗi hoàn toàn thuộc về người chơi cố tình can thiệp thiết bị",
        "Chỉ cần mã hóa đồng hồ trên máy khách và không cho tắt ứng dụng là đủ tuân thủ giới hạn 180 phút/ngày cho mọi game của công ty",
        "Đặt bộ đếm giờ chỉ ở máy khách dễ bị sửa (đổi giờ hệ thống, can thiệp bộ nhớ) khiến doanh nghiệp vi phạm nghĩa vụ giới hạn giờ chơi; cần chuyển bộ đếm lên máy chủ cộng dồn mọi game của doanh nghiệp, đặt lại lúc 00h00, đồng thời kết hợp bộ lọc từ khóa với nút báo cáo, chặn người dùng và đội kiểm duyệt để chống né lọc bằng ký tự biến thể, viết lái",
        "Để chống viết lái và ký tự biến thể, pháp luật bắt buộc mọi game G1 phải tắt hoàn toàn tính năng trò chuyện giữa người chơi"
      ],
      "answer": 2,
      "explanation": "Bảng mục 5.3.6 và 5.4.6 chỉ rõ: bộ đếm giờ chỉ đặt ở máy khách rất dễ bị lách bằng đổi giờ hệ thống hoặc can thiệp bộ nhớ, dẫn đến doanh nghiệp vi phạm nghĩa vụ giới hạn giờ chơi; phải xây dựng bộ đếm phía máy chủ theo từng tài khoản, cộng dồn mọi game của cùng doanh nghiệp và đặt lại lúc 00h00. Với quản lý nội dung trao đổi, ngoài bộ lọc từ khóa (dễ bị né bằng ký tự biến thể, viết lái, hình ảnh), cần có nút báo cáo, chặn người dùng và đội kiểm duyệt.",
      "term": "Bộ đếm giờ phía máy chủ và quản lý nội dung trao đổi"
    },
    {
      "id": "c5-118",
      "chapter": 5,
      "section": "5.4.1, 5.4.2 & 5.4.3 Thời hạn giải quyết và gia hạn",
      "difficulty": "tinh-huong",
      "question": "Vào thứ Năm ngày 02/4, Công ty Z nộp hồ sơ hợp lệ xin cấp mới Giấy phép G1 (Điều 41), còn Công ty W nộp hồ sơ sửa đổi địa chỉ đặt máy chủ trên Giấy phép G1 (Điều 42). Cùng ngày, Công ty W phát hiện Giấy chứng nhận G2-G4 của mình chỉ còn 10 ngày nữa là hết hạn nên mới chuẩn bị nộp hồ sơ gia hạn (Điều 51). Căn cứ mục 5.4.1, 5.4.2 và 5.4.3, nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Cả hồ sơ của Z và W đều tính theo ngày làm việc (không tính thứ Bảy, Chủ nhật); Công ty W vẫn kịp hạn nộp gia hạn Giấy chứng nhận G2-G4 vì còn 10 ngày",
        "Hồ sơ cấp mới của Z tính 20 ngày làm việc; hồ sơ sửa đổi của W tính 05 ngày dương lịch; Giấy chứng nhận G2-G4 chỉ cần nộp gia hạn trước 05 ngày",
        "Hồ sơ cấp mới của Z giải quyết trong 15 ngày; hồ sơ sửa đổi của W giải quyết trong 10 ngày làm việc; Công ty W có thể gia hạn Giấy chứng nhận G2-G4 thêm 05 năm",
        "Hồ sơ cấp mới Giấy phép G1 của Z tính 20 ngày theo lịch (bao gồm cuối tuần), còn hồ sơ sửa đổi của W tính 05 ngày làm việc (không tính thứ Bảy, Chủ nhật, ngày lễ); riêng hồ sơ gia hạn Giấy chứng nhận G2-G4 của W đã trễ mốc bắt buộc là chậm nhất 15 ngày trước khi hết hạn"
      ],
      "answer": 3,
      "explanation": "Mục 5.4.1 lưu ý cách tính thời hạn dễ nhầm: thủ tục cấp mới ghi bằng \"ngày\" (20 ngày theo Điều 41), còn thủ tục sửa đổi, gia hạn ghi bằng \"ngày làm việc\" (05 ngày làm việc theo Điều 42, không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ). Theo mục 5.4.3 (Điều 51), gia hạn Giấy chứng nhận G2-G4 phải nộp chậm nhất 15 ngày trước khi hết hạn, nên còn 10 ngày là đã quá hạn nộp gia hạn.",
      "term": "Cách tính ngày so với ngày làm việc và mốc gia hạn"
    },
    {
      "id": "c5-119",
      "chapter": 5,
      "section": "5.4.2.b & 5.4.6 Sai lầm xếp nhầm nhóm và hợp pháp hóa lãnh sự",
      "difficulty": "tinh-huong",
      "question": "Một studio chuẩn bị phát hành trò chơi đấu tổ đội 3 đấu 3 qua máy chủ của doanh nghiệp nhưng tự xếp vào nhóm G2 để nộp hồ sơ tại Sở cho nhanh, đồng thời nộp kèm hợp đồng bản quyền ký với đối tác Nhật Bản chỉ mới dịch tiếng Việt nội bộ mà chưa hợp pháp hóa lãnh sự. Theo mục 5.4.2.b và bảng 5.4.6, hai sai lầm này dẫn đến hệ quả gì?",
      "options": [
        "Xếp nhầm G1 thành G2 dẫn tới nộp sai cơ quan, sai loại giấy tờ và nếu vận hành G1 thiếu giấy phép có thể bị phạt tới 150-170 triệu đồng; hợp đồng với đối tác nước ngoài chưa hợp pháp hóa lãnh sự và dịch có chứng thực khiến hồ sơ không hợp lệ",
        "Sở sẽ tự động chuyển hồ sơ lên cấp Bộ và bỏ qua lỗi hợp pháp hóa lãnh sự nếu đối tác Nhật Bản có thư xác nhận qua email",
        "Studio chỉ bị phạt 10-20 triệu đồng về lỗi hành chính và vẫn được phát hành bản thử công khai trong lúc chờ hợp pháp hóa lãnh sự",
        "Trò chơi 3 đấu 3 dưới 10 người cùng trận được phép xếp nhóm G2; chỉ hợp đồng từ đối tác ngoài châu Á mới phải hợp pháp hóa lãnh sự"
      ],
      "answer": 0,
      "explanation": "Game đấu tổ đội 3v3 qua máy chủ thuộc nhóm G1. Theo bảng 5.4.6, xếp nhầm G1 thành G2 dẫn tới nộp sai cơ quan (Sở thay vì cấp Bộ), sai loại giấy tờ, và vận hành G1 thiếu giấy phép bị phạt tới 150-170 triệu đồng. Theo mục 5.4.2.b (Điều 44) và bảng 5.4.6, văn bản thỏa thuận với đối tác ở nước ngoài bắt buộc phải được hợp pháp hóa lãnh sự và dịch sang tiếng Việt có chứng thực, nếu thiếu thì hồ sơ không hợp lệ.",
      "term": "Xếp nhầm nhóm G1-G2 và hợp pháp hóa lãnh sự"
    },
    {
      "id": "c5-120",
      "chapter": 5,
      "section": "5.3.2.b, 5.3.6 & 5.4.4 Ngừng dịch vụ và vòng đời dữ liệu người chơi",
      "difficulty": "tinh-huong",
      "question": "Công ty K quyết định ngừng cung cấp dịch vụ một trò chơi G1 do thua lỗ. Công ty thông báo trên trang thông tin điện tử trước 90 ngày, báo cáo bằng văn bản với cơ quan cấp phép trước 15 ngày và đề xuất quy đổi giá trị nạp còn lại sang một game khác của Công ty K. Tuy nhiên, đúng ngày đóng máy chủ, đội kỹ thuật xóa ngay toàn bộ dữ liệu tài khoản trên máy chủ chính nhưng vẫn giữ nguyên các bản sao lưu chứa dữ liệu cá nhân người chơi trên máy chủ dự phòng vô thời hạn. Theo mục 5.3.2.b, 5.3.6 và 5.4.4, nhận định nào là ĐÚNG?",
      "options": [
        "Công ty K đã tuân thủ trọn vẹn mọi quy định vì đã thông báo đủ 90 ngày, báo cáo đủ 15 ngày và xóa ngay dữ liệu trên máy chủ chính để bảo vệ quyền riêng tư",
        "Quy trình thông báo ngừng dịch vụ và bảo đảm quyền lợi người chơi của Công ty K là phù hợp, nhưng đội kỹ thuật vi phạm cả hai chiều về vòng đời dữ liệu: xóa sớm hơn thời hạn bắt buộc lưu 06 tháng sau khi ngừng dịch vụ trên hệ thống chính, đồng thời bỏ sót bản sao lưu không xóa theo lịch làm tăng rủi ro lộ dữ liệu cá nhân",
        "Công ty K sai ở phương án quy đổi giá trị nạp sang game khác của cùng doanh nghiệp, còn việc xóa ngay dữ liệu máy chủ chính và giữ bản sao lưu vô thời hạn là đúng chuẩn an toàn game",
        "Công ty K không cần báo cáo trước 15 ngày với cơ quan cấp phép khi ngừng dịch vụ do thua lỗ, và pháp luật yêu cầu giữ bản sao lưu dữ liệu cá nhân vĩnh viễn"
      ],
      "answer": 1,
      "explanation": "Theo mục 5.3.2.g và 5.4.4, việc thông báo trước 90 ngày, báo cáo trước 15 ngày và quy đổi giá trị nạp còn lại sang game khác của doanh nghiệp là đúng hướng ngừng dịch vụ có trật tự. Tuy nhiên, theo mục 5.3.2.b và bảng 5.3.6, doanh nghiệp phải lưu trữ thông tin người chơi trong 06 tháng sau khi ngừng sử dụng dịch vụ rồi mới xóa, đồng thời phải xóa cả bản sao lưu theo lịch (tránh lỗi xóa sớm hơn yêu cầu trên hệ thống chính và giữ bản sao lưu ít được bảo vệ lâu hơn mức quy định).",
      "term": "Ngừng dịch vụ có trật tự và lịch xóa dữ liệu 06 tháng"
    }
  ]
};
