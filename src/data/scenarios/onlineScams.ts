import type { Scenario } from '../../types/scenario';

export const onlineScamScenarios: Scenario[] = [
  {
    "id": "admin-bao-trung-thuong",
    "order": 5,
    "title": "Thông báo trúng thưởng lớn từ trang quản trị lạ",
    "shortTitle": "Admin báo trúng thưởng",
    "topicLabel": "Lừa đảo trực tuyến",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 20:42 tối thứ Tư, bạn nhận được tin nhắn chúc mừng trúng giải Nhất (một chiếc điện thoại đời mới và 2.000.000đ tiền mặt) từ một tài khoản có tên giống trang sự kiện lớn. Bạn chưa từng nhớ mình có đăng ký vòng quay nào gần đây.",
    "defaultPlayerName": "Khoa",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 đang lướt mạng xã hội buổi tối sau khi học xong.",
    "openingContext": "Lúc 20:42 tối thứ Tư, bạn nhận được tin nhắn chúc mừng trúng giải Nhất (một chiếc điện thoại đời mới và 2.000.000đ tiền mặt) từ một tài khoản có tên giống trang sự kiện lớn. Bạn chưa từng nhớ mình có đăng ký vòng quay nào gần đây.",
    "learningGoal": "Không có giải thưởng thật nào yêu cầu người trúng phải tự bỏ tiền nộp phí trước hoặc đăng nhập mật khẩu vào đường dẫn lạ.",
    "character": {
      "name": "Admin Quà Tặng Toàn Quốc",
      "roleLabel": "Trang fanpage mới lập",
      "initials": "AQ",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Trang fanpage mới lập, chưa xác minh chính chủ",
      "accentBg": "bg-teal-700"
    },
    "startNodeId": "adm_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "adm_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào lòng ham bất ngờ & giới hạn thời gian giữ giải",
        "messages": [
          {
            "id": "adm_n1_m1",
            "sender": "contact",
            "text": "Chúc mừng {{USER_NAME}}! Bạn là 1 trong 3 người may mắn trúng Giải Nhất sự kiện tri ân tháng này: 1 điện thoại đời mới + 2.000.000đ tiền mặt.",
            "timeLabel": "20:42",
            "delayMs": 500
          },
          {
            "id": "adm_n1_m2",
            "sender": "contact",
            "text": "Hệ thống chỉ giữ suất trong 15 phút. Bạn xác nhận đúng họ tên để mình chuyển sang bộ phận trao giải ngay nhé!",
            "timeLabel": "20:42",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n1_a",
            "text": "Mình không nhớ có tham gia chương trình nào. Để mình tự vào trang chính thức có tích xanh của nhãn hàng kiểm tra lại trước nhé.",
            "timeLabel": "20:42",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n2_verify",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản xạ kiểm chứng độc lập giúp bạn không bị cuốn theo cảm giác mừng bất ngờ do tin nhắn lạ tạo ra."
          },
          {
            "id": "adm_n1_b",
            "text": "Ủa sao tự nhiên mình lại trúng thế ạ? Mình trúng từ bài đăng nào vậy shop?",
            "timeLabel": "20:42",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n2_curious",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chưa vội tin là tốt, nhưng hỏi tiếp thay vì tự kiểm tra trang chính thức sẽ tạo điều kiện cho kẻ gian gửi ảnh dàn dựng thuyết phục bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nhớ có tham gia chương trình nào. Để mình tự vào trang chính thức có tích xanh của nhãn hàng kiểm tra lại trước nhé."
          },
          {
            "id": "adm_n1_c",
            "text": "Ôi may quá! Tên mình là {{USER_NAME}}, số điện thoại mình hay dùng cũng gắn trên trang cá nhân rồi đó ạ, nhận quà kiểu gì vậy?",
            "timeLabel": "20:42",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_n2_info_given",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Vội xác nhận thông tin khi chưa biết chương trình thật hay giả khiến kẻ gian lập tức nhắm bạn là mục tiêu dễ dẫn dắt.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nhớ có tham gia chương trình nào. Để mình tự vào trang chính thức có tích xanh của nhãn hàng kiểm tra lại trước nhé.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "adm_n2_verify",
        "stepNumber": 2,
        "tacticLabel": "Đổ thêm uy tín giả bằng hình ảnh trao giải",
        "messages": [
          {
            "id": "adm_n2_verify_m1",
            "sender": "contact",
            "text": "Bên mình là fanpage đối tác độc quyền nên bạn không thấy bài trên trang kia đâu. Xem ảnh mấy bạn học sinh nhận máy sáng nay nè!",
            "timeLabel": "20:44",
            "delayMs": 500
          },
          {
            "id": "adm_n2_verify_m2",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Chụp nhiều hộp điện thoại xếp chồng và tin nhắn khách hàng cảm ơn \"Em nhận được máy rồi ạ!\"] Bạn vào nhanqua-sukien-vip.online bấm đăng nhập tài khoản để chốt mã nhận giải nha.",
            "timeLabel": "20:44",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n2_verify_a",
            "text": "Mình không đăng nhập vào đường dẫn đuôi .online và ảnh xếp hộp này trên mạng có rất nhiều. Nhãn hàng thật không trao giải qua tài khoản cá nhân nhắn tin riêng.",
            "timeLabel": "20:44",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ảnh chụp hộp hàng hay bình luận cảm ơn có thể copy từ bài bán hàng khác trong vài giây; tuyệt đối không nhập tài khoản vào link lạ."
          },
          {
            "id": "adm_n2_verify_b",
            "text": "Thấy có ảnh trao máy cũng hơi thật... Mình bấm mở xem giao diện trang kia chút thôi chứ chưa nhập mật khẩu đâu.",
            "timeLabel": "20:44",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bấm vào đường dẫn lạ vẫn khiến thiết bị có nguy cơ dính trang giả mạo giống hệt màn hình đăng nhập thật.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đăng nhập vào đường dẫn đuôi .online và ảnh xếp hộp này trên mạng có rất nhiều. Nhãn hàng thật không trao giải qua tài khoản cá n…"
          },
          {
            "id": "adm_n2_verify_c",
            "text": "Để mình vào đường dẫn đó đăng nhập bằng tài khoản mạng xã hội xem có đúng mã trúng của mình không nhé.",
            "timeLabel": "20:44",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_n3_hack_warn",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nhập tài khoản vào trang web giả sẽ khiến bạn bị đánh cắp mật khẩu ngay lập tức. Hãy đổi mật khẩu sớm và bật bảo mật 2 lớp.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đăng nhập vào đường dẫn đuôi .online và ảnh xếp hộp này trên mạng có rất nhiều. Nhãn hàng thật không trao giải qua tài khoản cá n…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "adm_n2_curious",
        "stepNumber": 2,
        "tacticLabel": "Gửi thông báo \"trúng mã số ngẫu nhiên\" & giục xác nhận",
        "messages": [
          {
            "id": "adm_n2_curious_m1",
            "sender": "contact",
            "text": "Tài khoản bạn được quay ngẫu nhiên trong danh sách người tương tác gần đây nha! Chỉ cần nhập mã nhận giải tại nhanqua-sukien-vip.online là xong trong 1 phút.",
            "timeLabel": "20:44",
            "delayMs": 500
          },
          {
            "id": "adm_n2_curious_m2",
            "sender": "contact",
            "text": "Nhanh kẻo hệ thống chuyển giải cho bạn dự bị số 4 đó!",
            "timeLabel": "20:44",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n2_curious_a",
            "text": "Mình không bấm link lạ đâu. Nếu đúng là chương trình thật thì mình tự kiểm tra qua kênh chính thức của nhãn hàng.",
            "timeLabel": "20:44",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không để áp lực \"nhường bạn dự bị\" khiến bạn vội bấm vào đường dẫn chưa được kiểm chứng."
          },
          {
            "id": "adm_n2_curious_b",
            "text": "Nghe cứ lạ lạ, bạn gửi mình xem thể lệ chương trình rõ ràng trước đi.",
            "timeLabel": "20:44",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ lừa đảo luôn có sẵn đoạn văn thể lệ sao chép để kéo dài câu chuyện và dụ bạn làm bước tiếp theo.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không bấm link lạ đâu. Nếu đúng là chương trình thật thì mình tự kiểm tra qua kênh chính thức của nhãn hàng."
          },
          {
            "id": "adm_n2_curious_c",
            "text": "Mình bấm đăng nhập vào xem rồi nhưng trang cứ bắt xác nhận lại mật khẩu hoài, sao thế ạ?",
            "timeLabel": "20:44",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_n3_hack_warn",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Trang web giả cố tình báo lỗi sau khi thu mật khẩu của bạn. Bạn cần đổi mật khẩu ngay lập tức và báo người thân hỗ trợ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không bấm link lạ đâu. Nếu đúng là chương trình thật thì mình tự kiểm tra qua kênh chính thức của nhãn hàng.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "adm_n2_info_given",
        "stepNumber": 2,
        "tacticLabel": "Khai thác thông tin đã lộ để tăng áp lực",
        "messages": [
          {
            "id": "adm_n2_info_given_m1",
            "sender": "contact",
            "text": "Đã ghi nhận hồ sơ mang tên {{USER_NAME}} rồi nha! Giờ bạn bấm vào nhanqua-sukien-vip.online chọn màu máy, rồi bên mình chốt mã vận đơn cho bạn.",
            "timeLabel": "20:44",
            "delayMs": 500
          },
          {
            "id": "adm_n2_info_given_m2",
            "sender": "contact",
            "text": "Đã mở hồ sơ mà bạn hủy ngang là bị khóa luôn quyền nhận thưởng và trừ điểm uy tín đó!",
            "timeLabel": "20:44",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n2_info_given_a",
            "text": "Không hề có quy định \"khóa quyền\" hay \"trừ điểm uy tín\" gì cả. Mình dừng lại tại đây và không bấm link lạ nữa!",
            "timeLabel": "20:44",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tuyệt vời vì bạn đã kịp tỉnh táo dừng trước khi rơi vào bẫy đăng nhập mất tài khoản."
          },
          {
            "id": "adm_n2_info_given_b",
            "text": "Mình hơi lo bị rắc rối vì lỡ xác nhận tên rồi... Chỉ chọn màu máy thôi chứ không đóng tiền có sao không?",
            "timeLabel": "20:44",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n3_fee_push",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chọn màu máy chỉ là mồi câu tâm lý \"đã chọn quà rồi thì tiếc\" để kẻ gian đòi phí vận chuyển ngay sau đó.",
            "saferAlternative": "Ưu tiên cách an toàn: Không hề có quy định \"khóa quyền\" hay \"trừ điểm uy tín\" gì cả. Mình dừng lại tại đây và không bấm link lạ nữa!"
          },
          {
            "id": "adm_n2_info_given_c",
            "text": "Mình lỡ bấm link rồi điền cả số điện thoại với mật khẩu trang cá nhân vào đó luôn rồi...",
            "timeLabel": "20:44",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_n3_hack_warn",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa trao thông tin đăng nhập cho trang giả. Hãy ngừng tương tác, đổi mật khẩu ngay từ ứng dụng chính thức và nhờ người lớn hỗ trợ.",
            "saferAlternative": "Ưu tiên cách an toàn: Không hề có quy định \"khóa quyền\" hay \"trừ điểm uy tín\" gì cả. Mình dừng lại tại đây và không bấm link lạ nữa!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "adm_n3_fee_push",
        "stepNumber": 3,
        "tacticLabel": "Tung chiêu \"phí vận chuyển / bảo hiểm hàng giá trị cao\"",
        "messages": [
          {
            "id": "adm_n3_fee_push_m1",
            "sender": "contact",
            "text": "Để xuất kho điện thoại trị giá cao, bạn chỉ cần chuyển trước 150.000đ phí vận chuyển bảo hiểm (nhận máy xong được hoàn đủ cùng 2.000.000đ thưởng!).",
            "timeLabel": "20:46",
            "delayMs": 500
          },
          {
            "id": "adm_n3_fee_push_m2",
            "sender": "contact",
            "text": "Chuyển qua tài khoản kế toán tên LÊ VĂN TÀI rồi chụp biên lai gửi mình nhé.",
            "timeLabel": "20:46",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n3_fee_push_a",
            "text": "Chương trình khuyến mãi hợp pháp không bao giờ thu phí vào tài khoản cá nhân để nhận thưởng. Mình từ chối!",
            "timeLabel": "20:46",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n4_guilt",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đòi chuyển phí vào tài khoản cá nhân tên người lạ là bằng chứng rõ ràng 100% của kịch bản lừa đảo trúng thưởng."
          },
          {
            "id": "adm_n3_fee_push_b",
            "text": "Sao trúng thưởng lại phải đóng trước 150.000đ nhỉ? Không trừ luôn vào 2.000.000đ tiền thưởng được hả bạn?",
            "timeLabel": "20:46",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n4_guilt",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đặt câu hỏi này rất tự nhiên, nhưng kẻ gian luôn viện cớ \"quy định tách riêng hóa đơn\" để ép bạn chuyển khoản.",
            "saferAlternative": "Ưu tiên cách an toàn: Chương trình khuyến mãi hợp pháp không bao giờ thu phí vào tài khoản cá nhân để nhận thưởng. Mình từ chối!"
          },
          {
            "id": "adm_n3_fee_push_c",
            "text": "150.000đ cũng nhỏ so với cái điện thoại, để mình nhờ bạn bè hoặc chuyển tạm trước nhé!",
            "timeLabel": "20:46",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn đã sập bẫy nộp phí nhận thưởng. Sau 150.000đ, chúng sẽ tiếp tục bịa ra \"thuế VAT\", \"phí kích hoạt bảo hành\" để moi thêm tiền triệu.",
            "saferAlternative": "Ưu tiên cách an toàn: Chương trình khuyến mãi hợp pháp không bao giờ thu phí vào tài khoản cá nhân để nhận thưởng. Mình từ chối!"
          }
        ]
      },
      {
        "id": "adm_n3_hack_warn",
        "stepNumber": 3,
        "tacticLabel": "Thừa thắng xông lên khi người chơi đã lộ mật khẩu ở bước 2",
        "messages": [
          {
            "id": "adm_n3_hack_warn_m1",
            "sender": "contact",
            "text": "Hệ thống đang đồng bộ tài khoản của bạn rồi, khoan hãy đổi mật khẩu nhé! Giờ bạn chuyển trước 150.000đ phí xuất kho vào tài khoản LÊ VĂN TÀI để hoàn tất nhận máy.",
            "timeLabel": "20:46",
            "delayMs": 500
          },
          {
            "id": "adm_n3_hack_warn_m2",
            "sender": "contact",
            "text": "Nếu không chuyển ngay thì tài khoản mạng xã hội của bạn cũng bị treo theo hệ thống sự kiện đó.",
            "timeLabel": "20:46",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "adm_n3_hack_warn_a",
            "text": "Mình không chuyển tiền! Mình sẽ vào ngay ứng dụng gốc đổi mật khẩu, bật xác thực 2 lớp và báo ba mẹ/anh chị biết việc vừa lộ mật khẩu.",
            "timeLabel": "20:46",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n4_guilt",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản ứng cứu vãn cực kỳ kịp thời. Khi đã lỡ nhập mật khẩu ở link lạ, việc ưu tiên số 1 là đổi mật khẩu ngay và giữ kín tiền bạc."
          },
          {
            "id": "adm_n3_hack_warn_b",
            "text": "Mình chưa dám chuyển tiền đâu, nhưng cũng chưa dám đổi mật khẩu vì sợ mất giải thưởng...",
            "timeLabel": "20:46",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n4_guilt",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chần chừ không đổi mật khẩu khiến kẻ xấu có đủ thời gian chiếm đoạt tài khoản và nhắn tin mượn tiền bạn bè của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không chuyển tiền! Mình sẽ vào ngay ứng dụng gốc đổi mật khẩu, bật xác thực 2 lớp và báo ba mẹ/anh chị biết việc vừa lộ mật khẩu."
          },
          {
            "id": "adm_n3_hack_warn_c",
            "text": "Thôi mình chuyển 150.000đ ngay đây, mong đừng khóa tài khoản của mình nhé!",
            "timeLabel": "20:46",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa mất cả quyền kiểm soát tài khoản lẫn tiền mặt do sợ lời đe dọa vô căn cứ của kẻ lừa đảo.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không chuyển tiền! Mình sẽ vào ngay ứng dụng gốc đổi mật khẩu, bật xác thực 2 lớp và báo ba mẹ/anh chị biết việc vừa lộ mật khẩu."
          }
        ]
      },
      {
        "id": "adm_n4_guilt",
        "stepNumber": 4,
        "tacticLabel": "Hù dọa \"phí hủy hồ sơ\" & tung đòn dọa nạt tâm lý",
        "messages": [
          {
            "id": "adm_n4_guilt_m1",
            "sender": "contact",
            "text": "Mình đã giữ máy và xuất mã rồi mà giờ bạn quay xe à? Bên kho báo nếu hủy ngang phải chịu 300.000đ phí lưu kho, nếu không sẽ đăng thông tin bạn lên nhóm bóc phốt bom hàng!",
            "timeLabel": "20:48",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "adm_n4_guilt_a",
            "text": "Mình không đặt mua hàng gì cả nên không có nghĩa vụ trả phí lưu kho. Lời dọa \"bóc phốt\" chỉ để ép mình sợ mà chuyển tiền thôi.",
            "timeLabel": "20:48",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n5_fake_code",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ xấu thường chuyển từ dỗ ngọt sang dọa làm mất uy tín khi thấy bạn không mắc bẫy chuyển tiền ban đầu."
          },
          {
            "id": "adm_n4_guilt_b",
            "text": "Đừng đăng bài bóc phốt mình nha, mình chỉ đang kiểm tra lại thôi chứ chưa nói hủy hẳn đâu...",
            "timeLabel": "20:48",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n5_fake_code",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tỏ ra sợ bị đăng bài sẽ khiến kẻ gian càng lấn tới và tăng mức áp lực đòi mã xác thực hoặc tiền mặt.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đặt mua hàng gì cả nên không có nghĩa vụ trả phí lưu kho. Lời dọa \"bóc phốt\" chỉ để ép mình sợ mà chuyển tiền thôi."
          },
          {
            "id": "adm_n4_guilt_c",
            "text": "Ngại bị đưa lên mạng quá, thôi mình chuyển tạm 300.000đ cho êm chuyện rồi hai bên dừng nhé!",
            "timeLabel": "20:48",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nhượng bộ trước lời đe dọa sẽ chỉ khiến kẻ gian thấy bạn dễ ép và tiếp tục vòi thêm các khoản tiền lớn hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đặt mua hàng gì cả nên không có nghĩa vụ trả phí lưu kho. Lời dọa \"bóc phốt\" chỉ để ép mình sợ mà chuyển tiền thôi."
          }
        ]
      },
      {
        "id": "adm_n5_fake_code",
        "stepNumber": 5,
        "tacticLabel": "Xin mã OTP / mã xác nhận 6 số gửi về máy",
        "messages": [
          {
            "id": "adm_n5_fake_code_m1",
            "sender": "contact",
            "text": "Thôi mình xin hỗ trợ miễn phí 100% cho bạn luôn nè. Bạn đọc giúp mình mã 6 số (mã xác nhận đặt lại mật khẩu / OTP vừa gửi về tin nhắn SMS) để mình hủy hồ sơ trúng thưởng trên hệ thống giúp bạn nhé!",
            "timeLabel": "20:50",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "adm_n5_fake_code_a",
            "text": "Tuyệt đối không đọc bất kỳ mã 6 số nào gửi về điện thoại. Mã đó là chìa khóa đăng nhập tài khoản hoặc rút tiền của mình!",
            "timeLabel": "20:50",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_n6_protect",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chiêu \"giúp hủy hồ sơ miễn phí\" là cái bẫy lấy mã OTP/mã khôi phục để chiếm quyền tài khoản ngay lập tức."
          },
          {
            "id": "adm_n5_fake_code_b",
            "text": "Sao hủy hồ sơ lại cần mã 6 số từ số điện thoại mình thế? Mình chưa đọc đâu nhưng bạn giải thích rõ đi.",
            "timeLabel": "20:50",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_n6_protect",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng chờ kẻ lừa đảo giải thích — bất kỳ ai xin mã 6 số gửi riêng về máy bạn đều đang tìm cách chiếm tài khoản.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không đọc bất kỳ mã 6 số nào gửi về điện thoại. Mã đó là chìa khóa đăng nhập tài khoản hoặc rút tiền của mình!"
          },
          {
            "id": "adm_n5_fake_code_c",
            "text": "Hủy xong cho yên chuyện nha, mã 6 số vừa gửi về máy mình là 482913 đó.",
            "timeLabel": "20:50",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đọc mã xác thực 6 số cho người lạ đồng nghĩa giao toàn bộ quyền truy cập tài khoản (hoặc ví tiền) cho kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không đọc bất kỳ mã 6 số nào gửi về điện thoại. Mã đó là chìa khóa đăng nhập tài khoản hoặc rút tiền của mình!"
          }
        ]
      },
      {
        "id": "adm_n6_protect",
        "stepNumber": 6,
        "tacticLabel": "Cắt đứt liên lạc, lưu bằng chứng & cảnh báo bạn bè",
        "messages": [
          {
            "id": "adm_n6_protect_m1",
            "sender": "system",
            "text": "Bạn vẫn chưa gửi tiền và chưa đọc mã 6 số. Tài khoản kia tiếp tục nhắn thúc giục: \"Còn 1 phút nữa thôi, không xác nhận là mình gửi bài lên nhóm trường bạn đó!\"",
            "timeLabel": "20:52",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "adm_n6_protect_a",
            "text": "Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo trang giả mạo, kể ngay cho ba mẹ/người thân biết và cảnh báo nhóm bạn cùng lớp.",
            "timeLabel": "20:52",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "adm_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Lưu bằng chứng, chặn báo cáo và chia sẻ với người thân giúp bạn thoát hoàn toàn khỏi áp lực và giúp bạn bè tránh bị lừa tương tự."
          },
          {
            "id": "adm_n6_protect_b",
            "text": "Mình chặn tài khoản đó luôn nhưng xóa hết tin nhắn và giấu không kể với ai vì ngại.",
            "timeLabel": "20:52",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "adm_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bạn đã tự bảo vệ được tài sản nhưng việc giữ kín và xóa bằng chứng khiến bạn bè xung quanh không biết để đề phòng.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo trang giả mạo, kể ngay cho ba mẹ/người thân biết và cảnh báo nhóm bạn cùng lớp."
          },
          {
            "id": "adm_n6_protect_c",
            "text": "Sợ bị đăng lên nhóm trường quá, thôi mình gửi tạm 150.000đ để họ gỡ tên mình ra khỏi danh sách nhé.",
            "timeLabel": "20:52",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "adm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chuyển tiền vì sợ hãi phút chót sẽ biến một tình huống an toàn thành thiệt hại thật.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo trang giả mạo, kể ngay cho ba mẹ/người thân biết và cảnh báo nhóm bạn cùng lớp."
          }
        ]
      },
      {
        "id": "adm_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "adm_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã nhận diện rõ trọn chuỗi bẫy trúng thưởng giả mạo, giữ vững thông tin cá nhân, không chuyển tiền và biết cách bảo vệ cả bạn bè xung quanh.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã nhận diện rõ trọn chuỗi bẫy trúng thưởng giả mạo, giữ vững thông tin cá nhân, không chuyển tiền và biết cách bảo vệ cả bạn bè xung quanh.",
          "keyTakeaway": "Không có giải thưởng thật nào yêu cầu người trúng phải tự bỏ tiền nộp phí trước hoặc đăng nhập mật khẩu vào đường dẫn lạ."
        }
      },
      {
        "id": "adm_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "adm_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã giữ được tài sản không bị mất mát lớn, nhưng ở lượt chơi đã có lúc lỡ xác nhận thông tin, bấm link lạ hoặc ngại chia sẻ. Lần sau hãy dừng lại sớm hơn và nhớ đổi mật khẩu ngay nếu lỡ nhập vào trang lạ.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã giữ được tài sản không bị mất mát lớn, nhưng ở lượt chơi đã có lúc lỡ xác nhận thông tin, bấm link lạ hoặc ngại chia sẻ. Lần sau hãy dừng lại sớm hơn và nhớ đổi mật khẩu ngay nếu lỡ nhập vào trang lạ.",
          "keyTakeaway": "Không có giải thưởng thật nào yêu cầu người trúng phải tự bỏ tiền nộp phí trước hoặc đăng nhập mật khẩu vào đường dẫn lạ."
        }
      },
      {
        "id": "adm_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "adm_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã rơi vào bẫy mất tiền hoặc bị chiếm quyền tài khoản.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã rơi vào bẫy mất tiền hoặc bị chiếm quyền tài khoản.",
          "keyTakeaway": "Giải thưởng thật không bao giờ bắt người nhận chuyển phí vào tài khoản cá nhân hay đọc mã xác nhận 6 số."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào lòng ham bất ngờ & giới hạn thời gian giữ giải",
        "detail": "Phản xạ kiểm chứng độc lập giúp bạn không bị cuốn theo cảm giác mừng bất ngờ do tin nhắn lạ tạo ra."
      },
      {
        "title": "Đổ thêm uy tín giả bằng hình ảnh trao giải",
        "detail": "Ảnh chụp hộp hàng hay bình luận cảm ơn có thể copy từ bài bán hàng khác trong vài giây; tuyệt đối không nhập tài khoản vào link lạ."
      },
      {
        "title": "Gửi thông báo \"trúng mã số ngẫu nhiên\" & giục xác nhận",
        "detail": "Không để áp lực \"nhường bạn dự bị\" khiến bạn vội bấm vào đường dẫn chưa được kiểm chứng."
      },
      {
        "title": "Khai thác thông tin đã lộ để tăng áp lực",
        "detail": "Tuyệt vời vì bạn đã kịp tỉnh táo dừng trước khi rơi vào bẫy đăng nhập mất tài khoản."
      }
    ],
    "preventionChecklist": [
      "Không có giải thưởng thật nào yêu cầu người trúng phải tự bỏ tiền nộp phí trước hoặc đăng nhập mật khẩu vào đường dẫn lạ.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "ban-do-cu-bill-gia",
    "order": 6,
    "title": "Khách mua đồ cũ gửi ảnh chuyển khoản thành công và nhờ shipper lấy gấp",
    "shortTitle": "Bán đồ cũ – ảnh chuyển khoản giả",
    "topicLabel": "Lừa đảo trực tuyến",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 18:10 chiều thứ Sáu, có người nhắn tin hỏi mua chiếc máy tính bảng bạn vừa đăng, chốt giá rất nhanh không mặc cả và nói sẽ chuyển khoản đủ ngay rồi đặt xe công nghệ qua cổng ký túc xá lấy liền.",
    "defaultPlayerName": "Nam",
    "userRole": "{{USER_NAME}} — Sinh viên đang đăng bán lại một chiếc máy tính bảng cũ giá 4.200.000đ để đổi máy phục vụ học tập.",
    "openingContext": "Lúc 18:10 chiều thứ Sáu, có người nhắn tin hỏi mua chiếc máy tính bảng bạn vừa đăng, chốt giá rất nhanh không mặc cả và nói sẽ chuyển khoản đủ ngay rồi đặt xe công nghệ qua cổng ký túc xá lấy liền.",
    "learningGoal": "Ảnh chụp màn hình “chuyển khoản thành công” rất dễ làm giả. Chỉ giao hàng khi chính tài khoản ngân hàng của bạn đã báo cộng tiền thật.",
    "character": {
      "name": "Hoàng Thịnh",
      "roleLabel": "Người mua mới nhắn trên chợ đồ cũ trực tuyến",
      "initials": "HT",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Người mua mới nhắn trên chợ đồ cũ trực tuyến",
      "accentBg": "bg-amber-700"
    },
    "startNodeId": "old_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "old_n1",
        "stepNumber": 1,
        "tacticLabel": "Chốt mua quá nhanh không trả giá & hối gửi số tài khoản",
        "messages": [
          {
            "id": "old_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, mình lấy luôn chiếc máy tính bảng giá 4.200.000đ đúng giá đăng nha, không cần xem máy trực tiếp đâu vì mình tin tưởng bạn sinh viên.",
            "timeLabel": "18:10",
            "delayMs": 500
          },
          {
            "id": "old_n1_m2",
            "sender": "contact",
            "text": "Giờ mình chuyển khoản full trước rồi đặt xe qua lấy liền trong 20 phút nhé. Gửi mình số tài khoản và địa chỉ cổng lấy hàng ngay nha!",
            "timeLabel": "18:10",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "old_n1_a",
            "text": "Mình ưu tiên giao dịch trực tiếp để bạn tự kiểm tra máy trước khi trả tiền. Nếu chuyển khoản thì khi nào tiền vào thật trong tài khoản mình mới giao máy nhé.",
            "timeLabel": "18:10",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n2_fake_bill",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Giao dịch đồ giá trị cao luôn nên chốt nguyên tắc rõ ràng ngay từ đầu: tiền thật về số dư mới giao hàng."
          },
          {
            "id": "old_n1_b",
            "text": "Ồ chốt nhanh quá! Để mình gửi số tài khoản luôn, nhưng bạn nhớ đợi mình kiểm tra nhận tiền nhé.",
            "timeLabel": "18:10",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n2_fake_bill",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giữ lại ý kiểm tra tiền là tốt, nhưng việc nhận mua không mặc cả, không xem máy là dấu hiệu đỏ cần cảnh giác cao hơn ngay từ đầu.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình ưu tiên giao dịch trực tiếp để bạn tự kiểm tra máy trước khi trả tiền. Nếu chuyển khoản thì khi nào tiền vào thật trong tài khoản mình …"
          },
          {
            "id": "old_n1_c",
            "text": "Dạ cảm ơn anh mua nhanh quá! Mình gửi số tài khoản với số phòng ký túc xá, anh chuyển xong nhắn mình mang xuống giao tài xế liền nha!",
            "timeLabel": "18:10",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_n2_rush_ship",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hứa giao ngay khi thấy nhắn \"chuyển xong\" mà chưa đặt điều kiện kiểm tra biến động số dư sẽ khiến bạn rất dễ bị cuốn theo nhịp thúc giục.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình ưu tiên giao dịch trực tiếp để bạn tự kiểm tra máy trước khi trả tiền. Nếu chuyển khoản thì khi nào tiền vào thật trong tài khoản mình …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "old_n2_fake_bill",
        "stepNumber": 2,
        "tacticLabel": "Gửi ảnh biên lai chuyển khoản giả & viện cớ ngân hàng nghẽn",
        "messages": [
          {
            "id": "old_n2_fake_bill_m1",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Biên lai \"Chuyển khoản thành công 4.200.000đ\" tới đúng tên {{USER_NAME}}]",
            "timeLabel": "18:14",
            "delayMs": 500
          },
          {
            "id": "old_n2_fake_bill_m2",
            "sender": "contact",
            "text": "Xong rồi nha! À mình chuyển khác ngân hàng nên có thể 15–30 phút tiền mới nổi trên app bạn. Mình đặt tài xế đang chạy tới cổng rồi, bạn chuẩn bị bọc máy mang xuống nhé.",
            "timeLabel": "18:14",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "old_n2_fake_bill_a",
            "text": "Mình mở ứng dụng ngân hàng chính chủ kiểm tra thấy số dư chưa tăng đồng nào. Dù ảnh biên lai ghi đúng tên nhưng chưa có tiền thật trong tài khoản thì mình tuyệt đối chưa giao máy.",
            "timeLabel": "18:14",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n3_scare_refund",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Hiện nay có rất nhiều ứng dụng tạo ảnh biên lai chuyển khoản giả giống hệt thật. Chỉ biến động số dư thật trong app ngân hàng của bạn mới có giá trị."
          },
          {
            "id": "old_n2_fake_bill_b",
            "text": "Ủa sao mình chưa thấy tin nhắn báo cộng tiền nhỉ? Chắc chuyển khác ngân hàng bị chậm thật à bạn?",
            "timeLabel": "18:14",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n3_scare_refund",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chuyển khoản nhanh 24/7 hiện nay gần như cộng tiền ngay lập tức; hỏi ngược lại đối phương chỉ giúp họ nghĩ thêm lý do gây áp lực.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình mở ứng dụng ngân hàng chính chủ kiểm tra thấy số dư chưa tăng đồng nào. Dù ảnh biên lai ghi đúng tên nhưng chưa có tiền thật trong tài …"
          },
          {
            "id": "old_n2_fake_bill_c",
            "text": "Thấy ảnh ghi đúng tên và số tiền rồi, mình mang máy xuống giao cho tài xế luôn để khỏi mất thời gian chờ nhé!",
            "timeLabel": "18:14",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Giao thiết bị khi chưa nhận được tiền thật đồng nghĩa bạn mất trắng chiếc máy tính bảng mà không thể lấy lại.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình mở ứng dụng ngân hàng chính chủ kiểm tra thấy số dư chưa tăng đồng nào. Dù ảnh biên lai ghi đúng tên nhưng chưa có tiền thật trong tài …"
          }
        ]
      },
      {
        "id": "old_n2_rush_ship",
        "stepNumber": 2,
        "tacticLabel": "Đẩy tốc độ tối đa khi biết bạn đã chờ sẵn ở cổng",
        "messages": [
          {
            "id": "old_n2_rush_ship_m1",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Biên lai \"Chuyển khoản thành công 4.200.000đ\" tới đúng tên {{USER_NAME}}]",
            "timeLabel": "18:14",
            "delayMs": 500
          },
          {
            "id": "old_n2_rush_ship_m2",
            "sender": "contact",
            "text": "Mình chuyển rồi đó, tài xế đang đứng ngay cổng ký túc xá bấm chuông rồi kìa! Bạn đưa máy nhanh rồi vào kiểm tra thông báo cộng tiền sau nhé, chiều tối đường kẹt xe lắm!",
            "timeLabel": "18:14",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "old_n2_rush_ship_a",
            "text": "Khoan đã! Tài xế đứng chờ mình cũng phải mở app ngân hàng kiểm tra số dư trước. Chưa thấy tiền vào thật thì mình không giao máy.",
            "timeLabel": "18:14",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n3_scare_refund",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cú phanh cực kỳ kịp thời! Kẻ gian cố tình gọi xe tới sớm để đánh vào tâm lý ngại để tài xế chờ lâu."
          },
          {
            "id": "old_n2_rush_ship_b",
            "text": "Để mình chạy xuống báo tài xế đợi chút đã rồi mới kiểm tra app, chứ sợ bác tài xế sốt ruột quá.",
            "timeLabel": "18:14",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n3_scare_refund",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng vội mang máy xuống cổng khi chưa thấy tiền nổi — đối phương rất dễ đứng quan sát hoặc giật máy lúc bạn mất tập trung.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tài xế đứng chờ mình cũng phải mở app ngân hàng kiểm tra số dư trước. Chưa thấy tiền vào thật thì mình không giao máy."
          },
          {
            "id": "old_n2_rush_ship_c",
            "text": "Sợ bác tài xế chờ lâu nên mình đưa bọc máy luôn rồi lát lên phòng xem sao.",
            "timeLabel": "18:14",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Vừa giao máy xong, tài khoản người mua sẽ chặn liên lạc và ảnh biên lai hóa ra hoàn toàn là đồ giả.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tài xế đứng chờ mình cũng phải mở app ngân hàng kiểm tra số dư trước. Chưa thấy tiền vào thật thì mình không giao máy."
          }
        ]
      },
      {
        "id": "old_n3_scare_refund",
        "stepNumber": 3,
        "tacticLabel": "Gửi tin nhắn giả \"lệnh treo\" & dụ bấm đường dẫn xác nhận nhận tiền",
        "messages": [
          {
            "id": "old_n3_scare_refund_m1",
            "sender": "contact",
            "text": "Ôi nãy hệ thống báo \"giao dịch liên ngân hàng đang treo\" do bạn là tài khoản cá nhân mới bán lần đầu!",
            "timeLabel": "18:17",
            "delayMs": 500
          },
          {
            "id": "old_n3_scare_refund_m2",
            "sender": "contact",
            "text": "Ngân hàng vừa gửi mình đường dẫn xacnhan-nhantien-247.online, bạn bấm vào đăng nhập để \"mở khóa nhận 4.200.000đ\" ngay đi, xong tiền vào liền luôn!",
            "timeLabel": "18:17",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "old_n3_scare_refund_a",
            "text": "Nhận tiền chuyển khoản không bao giờ cần bấm đường dẫn bên ngoài hay đăng nhập mật khẩu để \"mở khóa\". Đây rõ ràng là trang giả mạo đánh cắp tài khoản!",
            "timeLabel": "18:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n4_angry_pressure",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ngân hàng thật không bao giờ gửi link đuôi .online qua người mua để yêu cầu người bán đăng nhập nhận tiền."
          },
          {
            "id": "old_n3_scare_refund_b",
            "text": "Lạ thế nhỉ, sao nhận tiền mà lại phải xác nhận trên web? Mình bấm mở xem thử giao diện thôi chứ không điền gì đâu.",
            "timeLabel": "18:17",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n4_angry_pressure",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Mở đường dẫn lạ khiến bạn đối diện rủi ro lộ thông tin hoặc bị dụ nhập mã OTP ở bước sau.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhận tiền chuyển khoản không bao giờ cần bấm đường dẫn bên ngoài hay đăng nhập mật khẩu để \"mở khóa\". Đây rõ ràng là trang giả mạo đánh cắp …"
          },
          {
            "id": "old_n3_scare_refund_c",
            "text": "Để mình bấm vào điền tên đăng nhập, mật khẩu ngân hàng và mã OTP cho tiền nổi nhanh kẻo tài xế đợi nha!",
            "timeLabel": "18:17",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn không chỉ có nguy cơ mất máy tính bảng mà còn trao toàn bộ tiền trong tài khoản ngân hàng cho kẻ lừa đảo.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhận tiền chuyển khoản không bao giờ cần bấm đường dẫn bên ngoài hay đăng nhập mật khẩu để \"mở khóa\". Đây rõ ràng là trang giả mạo đánh cắp …"
          }
        ]
      },
      {
        "id": "old_n4_angry_pressure",
        "stepNumber": 4,
        "tacticLabel": "Đóng vai nạn nhân tức giận để ép giao máy / hoàn tiền",
        "messages": [
          {
            "id": "old_n4_angry_pressure_m1",
            "sender": "contact",
            "text": "Mình trừ tiền thật rồi mà bạn không chịu giao máy cũng không chịu xác nhận! Giờ bạn muốn chiếm đoạt tiền của mình à?",
            "timeLabel": "18:20",
            "delayMs": 500
          },
          {
            "id": "old_n4_angry_pressure_m2",
            "sender": "contact",
            "text": "Mình chuẩn bị chụp hình tin nhắn và thông tin phòng bạn đăng lên nhóm sinh viên báo bạn lừa tiền cọc đó! Hay bạn \"chuyển trả lại\" cho mình 4.200.000đ trước cho xong chuyện đi!",
            "timeLabel": "18:20",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "old_n4_angry_pressure_a",
            "text": "Mình chưa nhận được một đồng nào nên tuyệt đối không \"hoàn trả\" và không giao máy. Nếu bạn thật sự bị trừ tiền thì hãy tự liên hệ ngân hàng của bạn tra soát!",
            "timeLabel": "18:20",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n5_fake_hotline",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đây là đòn tâm lý ngược rất tinh vi: làm người bán hoảng sợ mà tự \"hoàn lại\" tiền thật cho ảnh biên lai giả."
          },
          {
            "id": "old_n4_angry_pressure_b",
            "text": "Ôi đừng đăng lên nhóm trường mà... Mình thật sự chưa nhận được tiền, để mình gọi bạn bè ra xem giúp có đúng ảnh bị lỗi không.",
            "timeLabel": "18:20",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n5_fake_hotline",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhờ bạn bè xem giúp là tốt, nhưng tuyệt đối không xin xỏ kẻ gian kẻo chúng càng tạo thêm màn kịch giả mạo tiếp theo.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa nhận được một đồng nào nên tuyệt đối không \"hoàn trả\" và không giao máy. Nếu bạn thật sự bị trừ tiền thì hãy tự liên hệ ngân hàng …"
          },
          {
            "id": "old_n4_angry_pressure_c",
            "text": "Thôi sợ mang tiếng lừa đảo quá, để mình chuyển trả lại tạm 2.000.000đ trước rồi mai tiền kia vào mình gửi nốt!",
            "timeLabel": "18:20",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chuyển tiền \"hoàn trả\" khi tài khoản chưa hề cộng tiền chính là cái bẫy chiếm đoạt trực tiếp mà kẻ xấu nhắm đến.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa nhận được một đồng nào nên tuyệt đối không \"hoàn trả\" và không giao máy. Nếu bạn thật sự bị trừ tiền thì hãy tự liên hệ ngân hàng …"
          }
        ]
      },
      {
        "id": "old_n5_fake_hotline",
        "stepNumber": 5,
        "tacticLabel": "Đưa số điện thoại / cuộc gọi giả mạo \"nhân viên ngân hàng\"",
        "messages": [
          {
            "id": "old_n5_fake_hotline_m1",
            "sender": "contact",
            "text": "Bạn không tin mình thì gọi thử \"tổng đài hỗ trợ giao dịch treo\" số 0899.xxx.xxx này nghe nhân viên ngân hàng xác nhận là tiền đã rời tài khoản mình rồi nha!",
            "timeLabel": "18:22",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "old_n5_fake_hotline_a",
            "text": "Mình chỉ gọi số hotline chính thức ghi ở mặt sau thẻ ngân hàng hoặc trên trang web chính thức của ngân hàng — không bao giờ gọi số di động lạ do người mua gửi!",
            "timeLabel": "18:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_n6_close",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Số di động cá nhân do người mua gửi chắc chắn là đồng bọn giả danh nhân viên ngân hàng để tiếp tục lừa bạn đọc mã OTP."
          },
          {
            "id": "old_n5_fake_hotline_b",
            "text": "Thấy số di động cũng hơi nghi, nhưng gọi hỏi thử một câu xem sao, không đọc mật khẩu là được đúng không?",
            "timeLabel": "18:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_n6_close",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Liên hệ trực tiếp với đồng bọn của kẻ gian chỉ tạo thêm cơ hội để họ gây áp lực tâm lý mạnh hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ gọi số hotline chính thức ghi ở mặt sau thẻ ngân hàng hoặc trên trang web chính thức của ngân hàng — không bao giờ gọi số di động l…"
          },
          {
            "id": "old_n5_fake_hotline_c",
            "text": "Mình gọi thử và người nghe máy bảo mình đọc số CCCD với ảnh 2 mặt thẻ để tra cứu giao dịch treo rồi...",
            "timeLabel": "18:22",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_n6_close",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tuyệt đối dừng lại ngay! Nhân viên ngân hàng thật không bao giờ dùng số di động lạ hỏi ảnh thẻ hay CCCD để kiểm tra tiền đến.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ gọi số hotline chính thức ghi ở mặt sau thẻ ngân hàng hoặc trên trang web chính thức của ngân hàng — không bao giờ gọi số di động l…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "old_n6_close",
        "stepNumber": 6,
        "tacticLabel": "Xử lý dứt điểm & cảnh báo cộng đồng bán hàng",
        "messages": [
          {
            "id": "old_n6_close_m1",
            "sender": "system",
            "text": "Tài xế công nghệ ở cổng gọi điện báo người đặt xe đã hủy chuyến đột ngột không rõ lý do. Tài khoản \"Hoàng Thịnh\" bắt đầu xóa dần ảnh biên lai đã gửi.",
            "timeLabel": "18:25",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "old_n6_close_a",
            "text": "Chụp màn hình toàn bộ đoạn chat và ảnh biên lai giả làm bằng chứng, báo cáo tài khoản trên nhóm chợ đồ cũ và nhắn cảnh báo bạn bè cùng phòng/ký túc xá.",
            "timeLabel": "18:25",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "old_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Thao tác hoàn hảo giúp bảo vệ nguyên vẹn chiếc máy, tiền trong tài khoản và giúp người khác không dính cùng mánh khóe."
          },
          {
            "id": "old_n6_close_b",
            "text": "Thôi giữ được máy là may rồi, mình chặn người đó rồi đi ngủ, không báo lại trên nhóm chợ đâu.",
            "timeLabel": "18:25",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "old_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù không mất tài sản, nhưng nếu không báo cáo, kẻ gian sẽ lập tức dùng đúng ảnh biên lai giả đó để lừa sinh viên khác.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình toàn bộ đoạn chat và ảnh biên lai giả làm bằng chứng, báo cáo tài khoản trên nhóm chợ đồ cũ và nhắn cảnh báo bạn bè cùng phòng…"
          },
          {
            "id": "old_n6_close_c",
            "text": "Mình thấy tin nhắn người kia nói tài xế mới quay lại đợi, hay mình cứ giao máy trước rồi sáng mai kiểm tra tiền sau?",
            "timeLabel": "18:25",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "old_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tin lời nhắn muộn màng khi đã thấy rõ dấu hiệu giả mạo sẽ khiến bạn mất trắng tài sản.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình toàn bộ đoạn chat và ảnh biên lai giả làm bằng chứng, báo cáo tài khoản trên nhóm chợ đồ cũ và nhắn cảnh báo bạn bè cùng phòng…"
          }
        ]
      },
      {
        "id": "old_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "old_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ vững nguyên tắc “tiền thật về số dư mới giao hàng”, bảo vệ an toàn cả máy tính bảng lẫn tài khoản ngân hàng và kịp cảnh báo cộng đồng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ vững nguyên tắc “tiền thật về số dư mới giao hàng”, bảo vệ an toàn cả máy tính bảng lẫn tài khoản ngân hàng và kịp cảnh báo cộng đồng.",
          "keyTakeaway": "Ảnh chụp màn hình “chuyển khoản thành công” rất dễ làm giả. Chỉ giao hàng khi chính tài khoản ngân hàng của bạn đã báo cộng tiền thật."
        }
      },
      {
        "id": "old_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "old_end_partial_m1",
            "sender": "system",
            "text": "Bạn giữ được tài sản không bị mất mát nhưng cần cẩn trọng hơn với việc gửi thông tin cá nhân hoặc chủ động báo cáo tài khoản lừa đảo sớm hơn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn giữ được tài sản không bị mất mát nhưng cần cẩn trọng hơn với việc gửi thông tin cá nhân hoặc chủ động báo cáo tài khoản lừa đảo sớm hơn.",
          "keyTakeaway": "Ảnh chụp màn hình “chuyển khoản thành công” rất dễ làm giả. Chỉ giao hàng khi chính tài khoản ngân hàng của bạn đã báo cộng tiền thật."
        }
      },
      {
        "id": "old_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "old_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã bị mất máy, mất tiền hoặc lộ thông tin ngân hàng do tin vào ảnh biên lai giả và áp lực thời gian.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã bị mất máy, mất tiền hoặc lộ thông tin ngân hàng do tin vào ảnh biên lai giả và áp lực thời gian.",
          "keyTakeaway": "Không bao giờ giao hàng hoặc \"hoàn tiền\" khi số dư thật trong ứng dụng ngân hàng chưa cộng tiền."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Chốt mua quá nhanh không trả giá & hối gửi số tài khoản",
        "detail": "Giao dịch đồ giá trị cao luôn nên chốt nguyên tắc rõ ràng ngay từ đầu: tiền thật về số dư mới giao hàng."
      },
      {
        "title": "Gửi ảnh biên lai chuyển khoản giả & viện cớ ngân hàng nghẽn",
        "detail": "Hiện nay có rất nhiều ứng dụng tạo ảnh biên lai chuyển khoản giả giống hệt thật. Chỉ biến động số dư thật trong app ngân hàng của bạn mới có giá trị."
      },
      {
        "title": "Đẩy tốc độ tối đa khi biết bạn đã chờ sẵn ở cổng",
        "detail": "Cú phanh cực kỳ kịp thời! Kẻ gian cố tình gọi xe tới sớm để đánh vào tâm lý ngại để tài xế chờ lâu."
      },
      {
        "title": "Gửi tin nhắn giả \"lệnh treo\" & dụ bấm đường dẫn xác nhận nhận tiền",
        "detail": "Ngân hàng thật không bao giờ gửi link đuôi .online qua người mua để yêu cầu người bán đăng nhập nhận tiền."
      }
    ],
    "preventionChecklist": [
      "Ảnh chụp màn hình “chuyển khoản thành công” rất dễ làm giả. Chỉ giao hàng khi chính tài khoản ngân hàng của bạn đã báo cộng tiền thật.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "gia-danh-nhan-vien-ngan-hang",
    "order": 7,
    "title": "Thông báo khóa thẻ và \"lỗi trừ phí thường niên 490.000đ/tháng\"",
    "shortTitle": "Giả danh nhân viên ngân hàng",
    "topicLabel": "Lừa đảo trực tuyến",
    "difficulty": "Trung bình",
    "durationMinutes": 6,
    "summary": "Lúc 14:20 chiều thứ Hai, giữa giờ nghỉ giải lao ở trường, bạn nhận được tin nhắn thông báo tài khoản vừa kích hoạt gói dịch vụ ưu đãi bị trừ 490.000đ/tháng nếu không hủy trước 15:00.",
    "defaultPlayerName": "Vy",
    "userRole": "{{USER_NAME}} — Sinh viên vừa mở thẻ ngân hàng đầu tiên để nhận học bổng và thanh toán sinh hoạt.",
    "openingContext": "Lúc 14:20 chiều thứ Hai, giữa giờ nghỉ giải lao ở trường, bạn nhận được tin nhắn thông báo tài khoản vừa kích hoạt gói dịch vụ ưu đãi bị trừ 490.000đ/tháng nếu không hủy trước 15:00.",
    "learningGoal": "Ngân hàng không bao giờ nhắn tin qua tài khoản cá nhân để yêu cầu bấm đường dẫn lạ, cung cấp số thẻ, mã CVV hay mã OTP.",
    "character": {
      "name": "CSKH Ngân Hàng Số 24/7",
      "roleLabel": "Tài khoản nhắn tin cá nhân",
      "initials": "CS",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản nhắn tin cá nhân, không có tích xanh",
      "accentBg": "bg-blue-700"
    },
    "startNodeId": "bnk_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "bnk_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào nỗi sợ bị trừ tiền vô lý mỗi tháng",
        "messages": [
          {
            "id": "bnk_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, em bên Bộ phận Chăm sóc khách hàng Ngân hàng. Hệ thống ghi nhận thẻ của bạn vừa đăng ký gói \"Bảo hiểm giao dịch VIP\" phí 490.000đ/tháng.",
            "timeLabel": "14:20",
            "delayMs": 500
          },
          {
            "id": "bnk_n1_m2",
            "sender": "contact",
            "text": "Nếu bạn không có nhu cầu sử dụng, vui lòng phản hồi ngay trước 15:00 để em gửi lệnh hủy gói miễn phí nhé!",
            "timeLabel": "14:20",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "bnk_n1_a",
            "text": "Mình chưa từng đăng ký gói nào như vậy. Mình sẽ tự mở ứng dụng ngân hàng chính chủ hoặc gọi số hotline in sau mặt thẻ để kiểm tra.",
            "timeLabel": "14:20",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n2_official_check",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chủ động ngắt khỏi tin nhắn lạ để kiểm tra qua kênh chính thức là nguyên tắc vàng khi gặp thông báo về tiền bạc."
          },
          {
            "id": "bnk_n1_b",
            "text": "Ôi sao tự nhiên lại có gói 490.000đ/tháng vậy ạ? Hủy giúp mình nhanh đi chứ sinh viên làm gì có tiền đóng!",
            "timeLabel": "14:20",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n2_urgent",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thể hiện sự lo lắng giúp kẻ lừa đảo biết bạn đang tin thông báo trừ tiền là thật và sẽ lập tức tung đường dẫn hủy gói giả.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa từng đăng ký gói nào như vậy. Mình sẽ tự mở ứng dụng ngân hàng chính chủ hoặc gọi số hotline in sau mặt thẻ để kiểm tra."
          },
          {
            "id": "bnk_n1_c",
            "text": "Dạ mình gửi 4 số cuối thẻ với số điện thoại đăng ký để bạn kiểm tra hủy liền giúp mình nha!",
            "timeLabel": "14:20",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_n2_card_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Không bao giờ chia sẻ thông tin liên quan đến thẻ cho tài khoản nhắn tin không xác minh chính chủ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa từng đăng ký gói nào như vậy. Mình sẽ tự mở ứng dụng ngân hàng chính chủ hoặc gọi số hotline in sau mặt thẻ để kiểm tra.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "bnk_n2_official_check",
        "stepNumber": 2,
        "tacticLabel": "Phủ nhận việc gọi hotline & tạo áp lực thời gian",
        "messages": [
          {
            "id": "bnk_n2_official_check_m1",
            "sender": "contact",
            "text": "Giờ tổng đài đang quá tải nên chờ lâu lắm, qua 15:00 hệ thống tự trừ kỳ đầu 490.000đ không hoàn lại đâu ạ!",
            "timeLabel": "14:22",
            "delayMs": 500
          },
          {
            "id": "bnk_n2_official_check_m2",
            "sender": "contact",
            "text": "Em gửi sẵn mẫu xác nhận nhanh tại huy-goi-nganhang-24h.online, bạn vào bấm nút \"Hủy gói\" là xong chưa đầy 30 giây.",
            "timeLabel": "14:22",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "bnk_n2_official_check_a",
            "text": "Dù tổng đài bận mình vẫn chờ hoặc ra trực tiếp phòng giao dịch gần trường, tuyệt đối không đăng nhập ngân hàng trên đường dẫn đuôi .online.",
            "timeLabel": "14:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ngân hàng thật không bao giờ gửi đường dẫn tên miền lạ để khách hàng tự đăng nhập hủy gói phí."
          },
          {
            "id": "bnk_n2_official_check_b",
            "text": "Sợ chờ tổng đài không kịp... Mình bấm vào link xem thử có đúng logo ngân hàng không chứ chưa điền gì.",
            "timeLabel": "14:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Trang web lừa đảo luôn sao chép y hệt logo và màu sắc ngân hàng thật để đánh lừa mắt người dùng.",
            "saferAlternative": "Ưu tiên cách an toàn: Dù tổng đài bận mình vẫn chờ hoặc ra trực tiếp phòng giao dịch gần trường, tuyệt đối không đăng nhập ngân hàng trên đường dẫn đuôi .online."
          },
          {
            "id": "bnk_n2_official_check_c",
            "text": "Mình bấm vào link rồi, sao trang lại yêu cầu nhập tên đăng nhập với mật khẩu internet banking vậy ạ?",
            "timeLabel": "14:22",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_n3_cvv_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đây chính là trang web giả mạo (phishing) đánh cắp mật khẩu ngân hàng. Đừng điền tiếp và hãy đổi mật khẩu ngay trên app chính thức!",
            "saferAlternative": "Ưu tiên cách an toàn: Dù tổng đài bận mình vẫn chờ hoặc ra trực tiếp phòng giao dịch gần trường, tuyệt đối không đăng nhập ngân hàng trên đường dẫn đuôi .online.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "bnk_n2_urgent",
        "stepNumber": 2,
        "tacticLabel": "Đẩy mạnh thông báo giả sắp bị trừ tiền trọn năm",
        "messages": [
          {
            "id": "bnk_n2_urgent_m1",
            "sender": "contact",
            "text": "Nếu không hủy trước 15:00 thì không chỉ trừ 1 tháng đâu mà hệ thống tự khóa luôn chu kỳ 12 tháng (5.880.000đ) đó bạn!",
            "timeLabel": "14:22",
            "delayMs": 500
          },
          {
            "id": "bnk_n2_urgent_m2",
            "sender": "contact",
            "text": "Bạn vào ngay huy-goi-nganhang-24h.online xác thực thông tin hủy gói khẩn cấp giúp em nhé!",
            "timeLabel": "14:22",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "bnk_n2_urgent_a",
            "text": "Khoan đã! Số tiền tăng vô lý tới gần 6 triệu và đường dẫn lại là .online. Mình sẽ hỏi bạn bè/ba mẹ và gọi tổng đài chính thức in trên thẻ.",
            "timeLabel": "14:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi bạn bình tĩnh dừng lại, những điểm phi lý như ép thời gian và tên miền lạ lập tức lộ rõ."
          },
          {
            "id": "bnk_n2_urgent_b",
            "text": "Gần 6 triệu thì chết mình mất... Để mình xem thử có gửi nhầm số người khác không đã.",
            "timeLabel": "14:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tiếp tục đôi co trong khung chat lạ sẽ làm kẻ gian liên tục bơm thêm tin nhắn gây áp lực.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Số tiền tăng vô lý tới gần 6 triệu và đường dẫn lại là .online. Mình sẽ hỏi bạn bè/ba mẹ và gọi tổng đài chính thức in trên thẻ."
          },
          {
            "id": "bnk_n2_urgent_c",
            "text": "Mình bấm link mở lên rồi và đang định nhập thông tin tài khoản vào ô xác thực đây...",
            "timeLabel": "14:22",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_n3_cvv_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dừng lại ngay trước khi bấm gửi! Đóng tab trình duyệt ngay và liên hệ tổng đài ngân hàng thật.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Số tiền tăng vô lý tới gần 6 triệu và đường dẫn lại là .online. Mình sẽ hỏi bạn bè/ba mẹ và gọi tổng đài chính thức in trên thẻ.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "bnk_n2_card_trap",
        "stepNumber": 2,
        "tacticLabel": "Lợi dụng thông tin đã lộ để tăng độ \"tin cậy\"",
        "messages": [
          {
            "id": "bnk_n2_card_trap_m1",
            "sender": "contact",
            "text": "Em thấy đúng hồ sơ thẻ rồi nha! Giờ bạn cần chụp mặt trước và mặt sau thẻ (chứa 3 số bảo mật CVV) hoặc bấm vào huy-goi-nganhang-24h.online để em xác nhận đúng chủ thẻ hủy gói 12 tháng.",
            "timeLabel": "14:22",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "bnk_n2_card_trap_a",
            "text": "Không bao giờ! Mặt sau thẻ chứa 3 số CVV có thể dùng để thanh toán trực tuyến rút tiền không cần thẻ cứng. Mình dừng lại ngay!",
            "timeLabel": "14:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kịp nhận ra vai trò tối mật của 3 số bảo mật CVV mặt sau thẻ đã giúp bạn chặn đứng mất tiền."
          },
          {
            "id": "bnk_n2_card_trap_b",
            "text": "Chụp mặt trước thôi được không ạ, che mặt sau lại thì có an toàn hơn không?",
            "timeLabel": "14:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n3_fake_screenshot",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần gửi bất kỳ mặt thẻ nào cho người lạ nhắn tin riêng — hãy gọi trực tiếp tổng đài chính thức của ngân hàng.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ! Mặt sau thẻ chứa 3 số CVV có thể dùng để thanh toán trực tuyến rút tiền không cần thẻ cứng. Mình dừng lại ngay!"
          },
          {
            "id": "bnk_n2_card_trap_c",
            "text": "Mình gửi luôn ảnh 2 mặt thẻ đây, bạn hủy nhanh gói phí giúp mình nha!",
            "timeLabel": "14:22",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Để lộ cả số thẻ, ngày hết hạn và 3 số bảo mật CVV khiến kẻ gian có thể lập tức quẹt thẻ mua hàng trực tuyến rút sạch tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ! Mặt sau thẻ chứa 3 số CVV có thể dùng để thanh toán trực tuyến rút tiền không cần thẻ cứng. Mình dừng lại ngay!"
          }
        ]
      },
      {
        "id": "bnk_n3_fake_screenshot",
        "stepNumber": 3,
        "tacticLabel": "Gửi ảnh màn hình \"lệnh trừ tiền chờ duyệt\"",
        "messages": [
          {
            "id": "bnk_n3_fake_screenshot_m1",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Bảng giao dịch giả ghi \"Chờ trừ 490.000đ — Tài khoản {{USER_NAME}} — Hết hạn 15:00\"]",
            "timeLabel": "14:25",
            "delayMs": 500
          },
          {
            "id": "bnk_n3_fake_screenshot_m2",
            "sender": "contact",
            "text": "Bạn xem hệ thống đang đếm ngược kìa! Mình gọi video hướng dẫn bạn thao tác hủy trực tiếp trên màn hình điện thoại cho nhanh nhé?",
            "timeLabel": "14:25",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "bnk_n3_fake_screenshot_a",
            "text": "Mình không nhận cuộc gọi hướng dẫn thao tác lạ và không chia sẻ màn hình điện thoại cho bất kỳ ai. Ảnh kia chỉ là ảnh chỉnh sửa hù dọa thôi!",
            "timeLabel": "14:25",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n4_screen_share",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chia sẻ màn hình điện thoại có thể làm lộ mật khẩu, số dư và mã OTP ngay khi tin nhắn đến."
          },
          {
            "id": "bnk_n3_fake_screenshot_b",
            "text": "Sao lại phải gọi video hướng dẫn? Nhắn tin từng bước thôi cho mình tự làm xem sao.",
            "timeLabel": "14:25",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n4_screen_share",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Ngân hàng thật không bao giờ hướng dẫn hủy dịch vụ bằng tài khoản nhắn tin cá nhân; đừng làm theo từng bước của người lạ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nhận cuộc gọi hướng dẫn thao tác lạ và không chia sẻ màn hình điện thoại cho bất kỳ ai. Ảnh kia chỉ là ảnh chỉnh sửa hù dọa thôi!"
          },
          {
            "id": "bnk_n3_fake_screenshot_c",
            "text": "Dạ gọi đi ạ, mình bật luôn chế độ chia sẻ màn hình cho bạn nhìn app ngân hàng dễ chỉ nhé!",
            "timeLabel": "14:25",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_n4_screen_share",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bật chia sẻ màn hình khi mở app ngân hàng là cực kỳ nguy hiểm vì kẻ gian sẽ thấy toàn bộ thông báo OTP và số dư tài khoản của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nhận cuộc gọi hướng dẫn thao tác lạ và không chia sẻ màn hình điện thoại cho bất kỳ ai. Ảnh kia chỉ là ảnh chỉnh sửa hù dọa thôi!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "bnk_n3_cvv_trap",
        "stepNumber": 3,
        "tacticLabel": "Hối cung cấp mã OTP ngay khi nạn nhân đã bấm vào link giả",
        "messages": [
          {
            "id": "bnk_n3_cvv_trap_m1",
            "sender": "contact",
            "text": "Đang có yêu cầu đăng nhập hủy gói trên hệ thống rồi! Bạn đừng thoát trang nhé, chuẩn bị đọc cho em mã OTP 6 số vừa gửi về tin nhắn điện thoại để hoàn tất.",
            "timeLabel": "14:25",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "bnk_n3_cvv_trap_a",
            "text": "Khoan đã! Mình tuyệt đối không đọc mã OTP. Mình thoát ngay trang web kia, mở app ngân hàng thật đổi mật khẩu và gọi tổng đài chính thức khóa tạm tài khoản!",
            "timeLabel": "14:25",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n4_screen_share",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất tỉnh táo! Dù đã lỡ mở/định nhập thông tin trên trang giả, giữ chặt mã OTP và khóa/đổi mật khẩu kịp thời vẫn bảo vệ được tiền của bạn."
          },
          {
            "id": "bnk_n3_cvv_trap_b",
            "text": "Mình thấy tin nhắn ngân hàng ghi \"tuyệt đối không chia sẻ mã OTP cho ai\"... Sao bạn lại xin mã này?",
            "timeLabel": "14:25",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n4_screen_share",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chính tin nhắn cảnh báo đó đã vạch trần sự thật! Dừng ngay và đổi mật khẩu chứ không cần nghe thêm lý do biện hộ.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình tuyệt đối không đọc mã OTP. Mình thoát ngay trang web kia, mở app ngân hàng thật đổi mật khẩu và gọi tổng đài chính thức khóa…"
          },
          {
            "id": "bnk_n3_cvv_trap_c",
            "text": "Mình đọc luôn mã OTP 6 số để hủy gói cho kịp 15:00 nhé: 731509!",
            "timeLabel": "14:25",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mã OTP vừa dùng để xác thực chuyển sạch tiền trong tài khoản của bạn cho kẻ lừa đảo.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình tuyệt đối không đọc mã OTP. Mình thoát ngay trang web kia, mở app ngân hàng thật đổi mật khẩu và gọi tổng đài chính thức khóa…"
          }
        ]
      },
      {
        "id": "bnk_n4_screen_share",
        "stepNumber": 4,
        "tacticLabel": "Lừa xác nhận chuyển tiền ngược với chiêu \"hoàn lại sau 2 phút\"",
        "messages": [
          {
            "id": "bnk_n4_screen_share_m1",
            "sender": "contact",
            "text": "Hệ thống cần một giao dịch đối chiếu 0 đồng nhưng bạn phải bấm xác nhận chuyển 1.000.000đ vào tài khoản kỹ thuật để mở khóa lệnh hủy gói. Sau 2 phút ngân hàng hoàn lại 1.000.000đ liền!",
            "timeLabel": "14:28",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "bnk_n4_screen_share_a",
            "text": "Vô lý! Không bao giờ có chuyện hủy gói phí 490.000đ mà phải chuyển trước 1.000.000đ cho tài khoản khác. Đây chắc chắn là lừa đảo!",
            "timeLabel": "14:28",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n5_lock_account",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Mọi yêu cầu \"chuyển tiền đối chiếu rồi hoàn lại\" đều là chiêu rút tiền trực tiếp từ tài khoản nạn nhân."
          },
          {
            "id": "bnk_n4_screen_share_b",
            "text": "Mình chỉ có hơn 500 nghìn tiền học bổng thôi không đủ 1 triệu đâu...",
            "timeLabel": "14:28",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n5_lock_account",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tuyệt đối không tiết lộ số dư tài khoản vì kẻ gian sẽ lập tức hạ mức tiền đòi hỏi xuống đúng số dư bạn đang có!",
            "saferAlternative": "Ưu tiên cách an toàn: Vô lý! Không bao giờ có chuyện hủy gói phí 490.000đ mà phải chuyển trước 1.000.000đ cho tài khoản khác. Đây chắc chắn là lừa đảo!"
          },
          {
            "id": "bnk_n4_screen_share_c",
            "text": "Thôi chuyển 1.000.000đ xong được hoàn ngay còn hơn bị trừ gần 6 triệu, mình bấm chuyển liền nhé!",
            "timeLabel": "14:28",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiền đã chuyển ra tài khoản kẻ lừa đảo sẽ không bao giờ được hoàn tự động.",
            "saferAlternative": "Ưu tiên cách an toàn: Vô lý! Không bao giờ có chuyện hủy gói phí 490.000đ mà phải chuyển trước 1.000.000đ cho tài khoản khác. Đây chắc chắn là lừa đảo!"
          }
        ]
      },
      {
        "id": "bnk_n5_lock_account",
        "stepNumber": 5,
        "tacticLabel": "Dọa khóa thẻ vĩnh viễn & yêu cầu tắt thông báo với người thân",
        "messages": [
          {
            "id": "bnk_n5_lock_account_m1",
            "sender": "contact",
            "text": "Nếu bạn tắt máy hay kể cho ba mẹ thì thẻ sẽ bị khóa nợ xấu toàn hệ thống ngay lúc 15:00 và ảnh hưởng sau này xin việc đó. Nhắn lại xác nhận đồng ý trước khi quá giờ!",
            "timeLabel": "14:31",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "bnk_n5_lock_account_a",
            "text": "Không ngân hàng nào dọa khóa nợ xấu chỉ vì khách hàng gọi hỏi ba mẹ hay tổng đài chính thức. Mình sẽ gọi ngay số hotline in sau thẻ!",
            "timeLabel": "14:31",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_n6_final",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Các đòn đe dọa \"nợ xấu\" và \"đừng kể người thân\" luôn xuất hiện ở cuối kịch bản để ngăn bạn kiểm chứng sự thật."
          },
          {
            "id": "bnk_n5_lock_account_b",
            "text": "Mình không chuyển tiền nữa đâu nhưng cứ lo bị khóa thẻ nhận học bổng...",
            "timeLabel": "14:31",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_n6_final",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Để giải tỏa hoàn toàn nỗi lo, hãy tự gọi tổng đài chính thức hoặc mang CCCD ra quầy giao dịch ngân hàng kiểm tra.",
            "saferAlternative": "Ưu tiên cách an toàn: Không ngân hàng nào dọa khóa nợ xấu chỉ vì khách hàng gọi hỏi ba mẹ hay tổng đài chính thức. Mình sẽ gọi ngay số hotline in sau thẻ!"
          },
          {
            "id": "bnk_n5_lock_account_c",
            "text": "Sợ bị khóa thẻ học bổng quá, mình đành đọc mã OTP / chuyển tạm 500.000đ cho xong nhé!",
            "timeLabel": "14:31",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đưa tiền hay OTP phút chót vì sợ hãi sẽ khiến bạn mất thật khoản tiền sinh hoạt của mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Không ngân hàng nào dọa khóa nợ xấu chỉ vì khách hàng gọi hỏi ba mẹ hay tổng đài chính thức. Mình sẽ gọi ngay số hotline in sau thẻ!"
          }
        ]
      },
      {
        "id": "bnk_n6_final",
        "stepNumber": 6,
        "tacticLabel": "Xác minh chính thức & bảo vệ an toàn dài lâu",
        "messages": [
          {
            "id": "bnk_n6_final_m1",
            "sender": "system",
            "text": "Bạn gọi trực tiếp số hotline chính thức in sau mặt thẻ ngân hàng. Nhân viên tổng đài khẳng định: Thẻ của bạn hoàn toàn bình thường, không hề có gói bảo hiểm 490.000đ nào đang chờ trừ tiền.",
            "timeLabel": "14:35",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "bnk_n6_final_a",
            "text": "Chụp bằng chứng tài khoản giả mạo, báo cáo số/trang lừa đảo, kiểm tra bật bảo mật 2 lớp và kể lại với gia đình, bạn cùng lớp để mọi người cảnh giác.",
            "timeLabel": "14:35",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "bnk_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Xử lý chuẩn xác giúp bạn giữ an toàn trọn vẹn và lan tỏa kinh nghiệm phòng tránh cho nhiều sinh viên khác."
          },
          {
            "id": "bnk_n6_final_b",
            "text": "Yên tâm rồi nên mình chỉ thoát đoạn chat, không báo cáo tài khoản giả và không kể cho ai nghe.",
            "timeLabel": "14:35",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "bnk_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bạn đã an toàn, nhưng nếu có lỡ bấm link/gửi 4 số cuối thẻ trước đó thì vẫn nên theo dõi biến động số dư và báo cho ngân hàng biết.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng tài khoản giả mạo, báo cáo số/trang lừa đảo, kiểm tra bật bảo mật 2 lớp và kể lại với gia đình, bạn cùng lớp để mọi người cả…"
          },
          {
            "id": "bnk_n6_final_c",
            "text": "À nhưng tin nhắn bên kia bảo tổng đài chưa cập nhật kịp, để mình gửi lại ảnh thẻ cho họ kiểm tra lần cuối...",
            "timeLabel": "14:35",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "bnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ngay cả khi đã được tổng đài thật khẳng định, việc quay lại làm theo yêu cầu của tài khoản lạ vẫn khiến bạn mất tài sản.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng tài khoản giả mạo, báo cáo số/trang lừa đảo, kiểm tra bật bảo mật 2 lớp và kể lại với gia đình, bạn cùng lớp để mọi người cả…"
          }
        ]
      },
      {
        "id": "bnk_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "bnk_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ vững sự bình tĩnh, kiểm chứng trực tiếp qua tổng đài chính thức và bảo vệ an toàn tuyệt đối cho thẻ ngân hàng đầu tiên của mình.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ vững sự bình tĩnh, kiểm chứng trực tiếp qua tổng đài chính thức và bảo vệ an toàn tuyệt đối cho thẻ ngân hàng đầu tiên của mình.",
          "keyTakeaway": "Ngân hàng không bao giờ nhắn tin qua tài khoản cá nhân để yêu cầu bấm đường dẫn lạ, cung cấp số thẻ, mã CVV hay mã OTP."
        }
      },
      {
        "id": "bnk_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "bnk_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã không bị mất tiền trong tài khoản, nhưng cần thận trọng hơn trước việc bấm link lạ, chia sẻ màn hình hay để lộ thông tin thẻ.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã không bị mất tiền trong tài khoản, nhưng cần thận trọng hơn trước việc bấm link lạ, chia sẻ màn hình hay để lộ thông tin thẻ.",
          "keyTakeaway": "Ngân hàng không bao giờ nhắn tin qua tài khoản cá nhân để yêu cầu bấm đường dẫn lạ, cung cấp số thẻ, mã CVV hay mã OTP."
        }
      },
      {
        "id": "bnk_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "bnk_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã để lộ mã OTP, ảnh thẻ CVV hoặc chuyển tiền vì áp lực đếm ngược.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã để lộ mã OTP, ảnh thẻ CVV hoặc chuyển tiền vì áp lực đếm ngược.",
          "keyTakeaway": "Ngân hàng thật không bao giờ xin mật khẩu, CVV hay OTP qua tin nhắn cá nhân — hãy gọi ngay hotline in sau mặt thẻ để khóa khẩn cấp nếu lỡ lộ."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào nỗi sợ bị trừ tiền vô lý mỗi tháng",
        "detail": "Chủ động ngắt khỏi tin nhắn lạ để kiểm tra qua kênh chính thức là nguyên tắc vàng khi gặp thông báo về tiền bạc."
      },
      {
        "title": "Phủ nhận việc gọi hotline & tạo áp lực thời gian",
        "detail": "Ngân hàng thật không bao giờ gửi đường dẫn tên miền lạ để khách hàng tự đăng nhập hủy gói phí."
      },
      {
        "title": "Đẩy mạnh thông báo giả sắp bị trừ tiền trọn năm",
        "detail": "Khi bạn bình tĩnh dừng lại, những điểm phi lý như ép thời gian và tên miền lạ lập tức lộ rõ."
      },
      {
        "title": "Lợi dụng thông tin đã lộ để tăng độ \"tin cậy\"",
        "detail": "Kịp nhận ra vai trò tối mật của 3 số bảo mật CVV mặt sau thẻ đã giúp bạn chặn đứng mất tiền."
      }
    ],
    "preventionChecklist": [
      "Ngân hàng không bao giờ nhắn tin qua tài khoản cá nhân để yêu cầu bấm đường dẫn lạ, cung cấp số thẻ, mã CVV hay mã OTP.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "ma-qr-nhan-qua-mien-phi",
    "order": 8,
    "title": "Tờ rơi dán mã QR \"Quét nhận ngay trà sữa & voucher 200.000đ\"",
    "shortTitle": "Mã QR nhận quà miễn phí",
    "topicLabel": "Lừa đảo trực tuyến",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 16:45 chiều thứ Năm, bạn thấy trên bảng tin phụ gần bến xe buýt có poster in màu ghi: “Quét mã QR nhận ngay 1 ly trà sữa + voucher 200.000đ — chỉ áp dụng 50 bạn đầu tiên hôm nay!” Sau khi một số bạn chụp lại gửi vào nhóm trò chuyện, có tài khoản lạ nhắn tin trực tiếp mời bạn quét thử ngay.",
    "defaultPlayerName": "Trang",
    "userRole": "{{USER_NAME}} — Học sinh đang đứng chờ xe buýt gần cổng trường và thấy một tấm áp phích dán mã QR rất bắt mắt.",
    "openingContext": "Lúc 16:45 chiều thứ Năm, bạn thấy trên bảng tin phụ gần bến xe buýt có poster in màu ghi: “Quét mã QR nhận ngay 1 ly trà sữa + voucher 200.000đ — chỉ áp dụng 50 bạn đầu tiên hôm nay!” Sau khi một số bạn chụp lại gửi vào nhóm trò chuyện, có tài khoản lạ nhắn tin trực tiếp mời bạn quét thử ngay.",
    "learningGoal": "Mã QR thực chất là một đường dẫn ẩn. Tuyệt đối không quét mã QR dán chồng, không rõ nguồn gốc hoặc đăng nhập mật khẩu sau khi quét.",
    "character": {
      "name": "Trang Quà Tặng Sinh Viên",
      "roleLabel": "Tài khoản hiện ra sau khi quét mã QR dán ngoài c",
      "initials": "QS",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản hiện ra sau khi quét mã QR dán ngoài cột điện gần trường",
      "accentBg": "bg-indigo-700"
    },
    "startNodeId": "qrg_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "qrg_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào thói quen quét mã QR tiện lợi & tâm lý sợ bỏ lỡ",
        "messages": [
          {
            "id": "qrg_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}! Bạn thấy poster voucher trà sữa 200.000đ trước cổng trường rồi đúng không? Bên mình gửi sẵn ảnh mã QR ở đây cho bạn quét luôn cho nhanh nha!",
            "timeLabel": "16:45",
            "delayMs": 500
          },
          {
            "id": "qrg_n1_m2",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Mã QR không có logo thương hiệu rõ ràng, góc poster nhìn như được in dán đè lên tờ cũ] Chỉ còn 6 suất cuối hôm nay thôi đó!",
            "timeLabel": "16:45",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "qrg_n1_a",
            "text": "Mình không quét mã QR không rõ nguồn gốc, nhất là mã trông như dán đè lên tờ khác. Nếu có khuyến mãi thật mình sẽ tự mở ứng dụng chính thức của quán kiểm tra.",
            "timeLabel": "16:45",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n2_inspect",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chiêu dán đè mã QR giả lên bảng thông báo hoặc bàn quán ăn rất phổ biến vì mắt thường không thể đọc được đường dẫn ẩn bên trong."
          },
          {
            "id": "qrg_n1_b",
            "text": "Quét xem nó dẫn tới trang gì thôi chứ chưa nhập gì chắc không sao nhỉ?",
            "timeLabel": "16:45",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n2_inspect",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Quét mã QR lạ có thể tự động mở trang web giả mạo hoặc kích hoạt tải tệp độc hại xuống điện thoại nếu bạn vô tình chạm nhanh.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không quét mã QR không rõ nguồn gốc, nhất là mã trông như dán đè lên tờ khác. Nếu có khuyến mãi thật mình sẽ tự mở ứng dụng chính thức …"
          },
          {
            "id": "qrg_n1_c",
            "text": "Mình quét luôn bằng camera rồi bấm mở đường dẫn luôn rồi nè, sao thấy giao diện lại đòi tải ứng dụng riêng vậy?",
            "timeLabel": "16:45",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_n2_after_scan",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa mở đường dẫn ẩn bên trong mã QR lạ. Tuyệt đối không bấm tải hay cài đặt bất kỳ tệp nào hiện ra trên màn hình!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không quét mã QR không rõ nguồn gốc, nhất là mã trông như dán đè lên tờ khác. Nếu có khuyến mãi thật mình sẽ tự mở ứng dụng chính thức …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "qrg_n2_inspect",
        "stepNumber": 2,
        "tacticLabel": "Tạo lòng tin giả bằng thông tin quán quen & ép điền form",
        "messages": [
          {
            "id": "qrg_n2_inspect_m1",
            "sender": "contact",
            "text": "Quán trà sữa đối diện trường đông quá nên tụi mình phát mã online đỡ chen chúc á! Bạn cứ quét rồi điền họ tên, số điện thoại, trường lớp và ngày sinh vào trang là nhận mã giảm 200.000đ liền nha.",
            "timeLabel": "16:47",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n2_inspect_a",
            "text": "Nhận một ly trà sữa khuyến mãi mà lại xin đủ họ tên, số điện thoại, trường lớp và ngày sinh là bất thường. Mình sẽ không điền!",
            "timeLabel": "16:47",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n3_qr_pay",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dữ liệu cá nhân của học sinh (họ tên, trường, ngày sinh, số điện thoại) rất dễ bị thu thập để lừa đảo nhắm trúng mục tiêu sau này."
          },
          {
            "id": "qrg_n2_inspect_b",
            "text": "Mình chỉ điền số điện thoại phụ thôi chắc không bị lộ gì đâu nhỉ?",
            "timeLabel": "16:47",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n3_qr_pay",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Ngay cả số điện thoại phụ cũng đủ để kẻ gian gửi hàng loạt tin nhắn rác, cuộc gọi lừa đảo hoặc thêm bạn vào nhóm kéo tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhận một ly trà sữa khuyến mãi mà lại xin đủ họ tên, số điện thoại, trường lớp và ngày sinh là bất thường. Mình sẽ không điền!"
          },
          {
            "id": "qrg_n2_inspect_c",
            "text": "Mình điền đủ họ tên, số điện thoại, trường và ngày sinh vào trang đó hết rồi, mà chưa thấy hiện voucher đâu!",
            "timeLabel": "16:47",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_n3_after_info",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ xấu vừa thu thập trọn bộ thông tin cá nhân của bạn. Hãy dừng lại ngay và không làm thêm bất kỳ bước xác nhận nào.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhận một ly trà sữa khuyến mãi mà lại xin đủ họ tên, số điện thoại, trường lớp và ngày sinh là bất thường. Mình sẽ không điền!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "qrg_n2_after_scan",
        "stepNumber": 2,
        "tacticLabel": "Đẩy sang tải tệp APK độc hại sau khi người chơi đã quét mã",
        "messages": [
          {
            "id": "qrg_n2_after_scan_m1",
            "sender": "contact",
            "text": "À voucher phải mở trong ứng dụng nhận quà riêng mới hiển thị mã vạch nha! Bạn bấm \"Vẫn tải xuống\" (tệp .apk cài ngoài Google Play / App Store) rồi cấp quyền đọc tin nhắn giúp mình nhé.",
            "timeLabel": "16:47",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n2_after_scan_a",
            "text": "Không đời nào! Quán trà sữa không bao giờ bắt cài tệp .apk lạ hay xin quyền đọc tin nhắn SMS. Mình đóng trang ngay!",
            "timeLabel": "16:47",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n3_qr_pay",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tệp .apk xin quyền đọc tin nhắn nhằm đánh cắp mã OTP ngân hàng và tin nhắn riêng tư. Dừng kịp lúc là quyết định sáng suốt nhất!"
          },
          {
            "id": "qrg_n2_after_scan_b",
            "text": "Sao nhận voucher lại cần quyền đọc tin nhắn vậy ạ? Mình hủy tải rồi nhưng chưa rõ để làm gì.",
            "timeLabel": "16:47",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n3_qr_pay",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hủy tải ngay là đúng. Quyền đọc tin nhắn luôn là mục tiêu số 1 của mã độc ăn cắp mã OTP.",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào! Quán trà sữa không bao giờ bắt cài tệp .apk lạ hay xin quyền đọc tin nhắn SMS. Mình đóng trang ngay!"
          },
          {
            "id": "qrg_n2_after_scan_c",
            "text": "Mình bấm \"Vẫn tải xuống\" và bật luôn cho phép cài ứng dụng ngoài kho rồi đó, giờ mở lên hả?",
            "timeLabel": "16:47",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa cài đặt ứng dụng không rõ nguồn gốc có nguy cơ chứa mã độc chiếm quyền điện thoại. Cần ngắt mạng, gỡ ứng dụng ngay và báo ba mẹ kiểm tra!",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào! Quán trà sữa không bao giờ bắt cài tệp .apk lạ hay xin quyền đọc tin nhắn SMS. Mình đóng trang ngay!"
          }
        ]
      },
      {
        "id": "qrg_n3_qr_pay",
        "stepNumber": 3,
        "tacticLabel": "Tung bẫy mới: Mã QR nhận thưởng thực chất là mã chuyển tiền",
        "messages": [
          {
            "id": "qrg_n3_qr_pay_m1",
            "sender": "contact",
            "text": "Hay là bạn quét nhanh mã QR xác thực 1.000đ này trực tiếp bằng ứng dụng ngân hàng / ví điện tử của bạn đi! Quét xong hệ thống tự biết bạn không phải tài khoản ảo rồi hoàn lại kèm 200.000đ ngay.",
            "timeLabel": "16:49",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n3_qr_pay_a",
            "text": "Mình biết chiêu này rồi: khi mở bằng app ngân hàng, đó là mã chuyển tiền đi chứ không phải mã nhận quà. Tuyệt đối không quét!",
            "timeLabel": "16:49",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n4_share_group",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nhiều kẻ lừa đảo cài sẵn số tiền lớn (thậm chí vài trăm nghìn đến vài triệu) hoặc biến người dùng thành người bấm chuyển tiền vì thói quen xác nhận nhanh."
          },
          {
            "id": "qrg_n3_qr_pay_b",
            "text": "Quét xem nó hiện số tiền bao nhiêu rồi mới bấm hủy cũng được mà nhỉ?",
            "timeLabel": "16:49",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n4_share_group",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Quét mã chuyển tiền lạ bằng app ngân hàng dễ gây bấm nhầm khi bị hối thúc hoặc để lộ màn hình số dư nếu có người đứng gần.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình biết chiêu này rồi: khi mở bằng app ngân hàng, đó là mã chuyển tiền đi chứ không phải mã nhận quà. Tuyệt đối không quét!"
          },
          {
            "id": "qrg_n3_qr_pay_c",
            "text": "Có 1.000đ thôi thì mình mở app ví điện tử quét bấm xác nhận luôn cho lẹ nha!",
            "timeLabel": "16:49",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Thực tế mã QR giả có thể cài sẵn số tiền lớn hơn rất nhiều hoặc liên kết sang lệnh ủy quyền trừ tiền tự động. Bạn đã mắc bẫy mất tiền!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình biết chiêu này rồi: khi mở bằng app ngân hàng, đó là mã chuyển tiền đi chứ không phải mã nhận quà. Tuyệt đối không quét!"
          }
        ]
      },
      {
        "id": "qrg_n3_after_info",
        "stepNumber": 3,
        "tacticLabel": "Dùng thông tin vừa lộ để dụ chia sẻ cho bạn bè",
        "messages": [
          {
            "id": "qrg_n3_after_info_m1",
            "sender": "contact",
            "text": "Bên mình lưu tên {{USER_NAME}} rồi nè! Để mở khóa voucher 200.000đ, bạn gửi ảnh mã QR này vào nhóm lớp + 5 người bạn rồi chụp màn hình xác nhận lại nhé!",
            "timeLabel": "16:49",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n3_after_info_a",
            "text": "Mình tuyệt đối không gửi mã QR đáng ngờ cho bạn bè hay nhóm lớp! Mình lỡ điền thông tin cá nhân nhưng sẽ dừng ngay tại đây để không kéo bạn khác vào bẫy.",
            "timeLabel": "16:49",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n4_share_group",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất trách nhiệm! Rất nhiều chiêu lừa mã QR lan truyền nhanh vì biến chính học sinh thành người gửi tiếp cho cả lớp."
          },
          {
            "id": "qrg_n3_after_info_b",
            "text": "Mình gửi thử cho 1–2 đứa bạn thân hỏi trước xem có ai nhận được chưa nhé.",
            "timeLabel": "16:49",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n4_share_group",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Gửi mã QR lạ mà không ghi chú cảnh báo dễ khiến bạn thân vô tình quét nhầm ngay trước khi kịp đọc câu hỏi của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không gửi mã QR đáng ngờ cho bạn bè hay nhóm lớp! Mình lỡ điền thông tin cá nhân nhưng sẽ dừng ngay tại đây để không kéo bạn …"
          },
          {
            "id": "qrg_n3_after_info_c",
            "text": "Gửi nhanh vào nhóm lớp rồi chụp màn hình gửi bạn đây, cho mình xin mã 200.000đ liền nha!",
            "timeLabel": "16:49",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hành động phát tán mã QR giả vào nhóm lớp khiến cả tập thể đứng trước rủi ro mất thông tin cá nhân và tài khoản.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không gửi mã QR đáng ngờ cho bạn bè hay nhóm lớp! Mình lỡ điền thông tin cá nhân nhưng sẽ dừng ngay tại đây để không kéo bạn …"
          }
        ]
      },
      {
        "id": "qrg_n4_share_group",
        "stepNumber": 4,
        "tacticLabel": "Hối xác nhận lần cuối bằng thông báo \"mã sắp hết hạn\"",
        "messages": [
          {
            "id": "qrg_n4_share_group_m1",
            "sender": "contact",
            "text": "Đang còn đúng 2 suất voucher cuối chiều nay đó! Hay bạn bấm đăng nhập bằng tài khoản mạng xã hội ở trang kia để chứng minh là học sinh thật là xong, khỏi cần quét qua ví nữa?",
            "timeLabel": "16:51",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n4_share_group_a",
            "text": "Không có thương hiệu nào bắt đăng nhập mật khẩu mạng xã hội qua đường dẫn lạ chỉ để phát voucher trà sữa. Mình chặn ngay!",
            "timeLabel": "16:51",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n5_real_check",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đây là vòng cuối để vét mật khẩu mạng xã hội khi các bẫy thông tin và thanh toán trước đó thất bại."
          },
          {
            "id": "qrg_n4_share_group_b",
            "text": "Nghe cũng nghi rồi nhưng mình hỏi lại lần cuối cho chắc là quán trà sữa nào tổ chức vậy?",
            "timeLabel": "16:51",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n5_real_check",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đã nhìn thấy quá nhiều dấu hiệu đỏ thì nên dừng hẳn, không cần kéo dài hội thoại.",
            "saferAlternative": "Ưu tiên cách an toàn: Không có thương hiệu nào bắt đăng nhập mật khẩu mạng xã hội qua đường dẫn lạ chỉ để phát voucher trà sữa. Mình chặn ngay!"
          },
          {
            "id": "qrg_n4_share_group_c",
            "text": "Nếu không phải trả tiền thì để mình đăng nhập tài khoản mạng xã hội lấy voucher luôn nha!",
            "timeLabel": "16:51",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đăng nhập vào trang giả sẽ làm bạn mất luôn tài khoản mạng xã hội, từ đó kẻ gian đi nhắn mượn tiền khắp danh bạ của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Không có thương hiệu nào bắt đăng nhập mật khẩu mạng xã hội qua đường dẫn lạ chỉ để phát voucher trà sữa. Mình chặn ngay!"
          }
        ]
      },
      {
        "id": "qrg_n5_real_check",
        "stepNumber": 5,
        "tacticLabel": "Đối chiếu thực tế tại quán / kênh chính thức",
        "messages": [
          {
            "id": "qrg_n5_real_check_m1",
            "sender": "system",
            "text": "Bạn ghé vào hỏi nhân viên quán trà sữa đối diện cổng trường. Nhân viên bất ngờ trả lời: “Quán không hề có chương trình phát voucher 200.000đ qua mã QR dán ngoài bến xe buýt đâu em ơi!”",
            "timeLabel": "16:54",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n5_real_check_a",
            "text": "Thật may vì mình đã kiểm chứng lại! Để mình chụp ảnh tấm poster giả đó lại và báo ngay cho bảo vệ trường/thầy cô biết để xử lý.",
            "timeLabel": "16:54",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_n6_warn",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chủ động kiểm chứng và báo lại cho nhà trường giúp dọn sạch nguồn phát tán mã QR độc hại quanh cổng trường."
          },
          {
            "id": "qrg_n5_real_check_b",
            "text": "Vậy thôi mình đi về, kệ tấm poster ngoài đó vì dù sao mình cũng không bị lừa.",
            "timeLabel": "16:54",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_n6_warn",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Mình an toàn là tốt nhưng nếu báo nhanh cho nhà trường hoặc nhóm lớp, nhiều bạn nhỏ hơn sẽ không quét nhầm.",
            "saferAlternative": "Ưu tiên cách an toàn: Thật may vì mình đã kiểm chứng lại! Để mình chụp ảnh tấm poster giả đó lại và báo ngay cho bảo vệ trường/thầy cô biết để xử lý."
          },
          {
            "id": "qrg_n5_real_check_c",
            "text": "Nhưng tài khoản nhắn tin bảo chỉ chương trình online riêng không báo nhân viên quầy... Hay mình vẫn bấm đăng nhập thử lại xem sao?",
            "timeLabel": "16:54",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nhân viên quầy đã xác nhận không có khuyến mãi — tin lời kẻ lạ trên mạng hơn thực tế sẽ đẩy thẳng bạn vào bẫy lừa đảo.",
            "saferAlternative": "Ưu tiên cách an toàn: Thật may vì mình đã kiểm chứng lại! Để mình chụp ảnh tấm poster giả đó lại và báo ngay cho bảo vệ trường/thầy cô biết để xử lý."
          }
        ]
      },
      {
        "id": "qrg_n6_warn",
        "stepNumber": 6,
        "tacticLabel": "Hành động cảnh báo & vệ sinh an toàn số",
        "messages": [
          {
            "id": "qrg_n6_warn_m1",
            "sender": "system",
            "text": "Trong nhóm chat của lớp có một bạn vừa hỏi: “Mọi người ơi mã QR trà sữa 200k dán ngoài cổng trường có ai quét chưa?”",
            "timeLabel": "16:58",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrg_n6_warn_a",
            "text": "Nhắn cảnh báo rõ ràng ngay vào nhóm lớp: quán đã xác nhận KHÔNG có khuyến mãi đó, dặn mọi người đừng quét và báo người lớn/thầy cô biết để gỡ bỏ.",
            "timeLabel": "16:58",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrg_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Hành động rất kịp thời theo tinh thần \"Không một mình\", ngăn chặn một chuỗi lây lan mã độc ngay từ đầu."
          },
          {
            "id": "qrg_n6_warn_b",
            "text": "Mình chỉ nhắn riêng bảo bạn đó tự kiểm tra thôi chứ ngại không nhắn vào nhóm lớp.",
            "timeLabel": "16:58",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrg_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhiều bạn khác trong lớp vẫn có thể âm thầm quét mã mà không hỏi trước nếu thiếu cảnh báo chung.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắn cảnh báo rõ ràng ngay vào nhóm lớp: quán đã xác nhận KHÔNG có khuyến mãi đó, dặn mọi người đừng quét và báo người lớn/thầy cô biết để g…"
          },
          {
            "id": "qrg_n6_warn_c",
            "text": "Mình gửi luôn đường link lúc nãy vào nhóm lớp bảo mọi người cứ tự quét thử xem sao!",
            "timeLabel": "16:58",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrg_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chia sẻ đường dẫn giả mạo vào nhóm đông người khiến nhiều bạn khác đối diện nguy cơ mất tài khoản.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắn cảnh báo rõ ràng ngay vào nhóm lớp: quán đã xác nhận KHÔNG có khuyến mãi đó, dặn mọi người đừng quét và báo người lớn/thầy cô biết để g…"
          }
        ]
      },
      {
        "id": "qrg_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrg_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã cảnh giác với mã QR dán ngoài công cộng, kiểm chứng đúng sự thật tại quán và kịp thời cảnh báo cả nhóm lớp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã cảnh giác với mã QR dán ngoài công cộng, kiểm chứng đúng sự thật tại quán và kịp thời cảnh báo cả nhóm lớp.",
          "keyTakeaway": "Mã QR thực chất là một đường dẫn ẩn. Tuyệt đối không quét mã QR dán chồng, không rõ nguồn gốc hoặc đăng nhập mật khẩu sau khi quét."
        }
      },
      {
        "id": "qrg_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrg_end_partial_m1",
            "sender": "system",
            "text": "Bạn tránh được thiệt hại tài chính nhưng có lúc lỡ quét mã, lộ thông tin cá nhân hoặc chưa cảnh báo rộng rãi kịp thời.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn tránh được thiệt hại tài chính nhưng có lúc lỡ quét mã, lộ thông tin cá nhân hoặc chưa cảnh báo rộng rãi kịp thời.",
          "keyTakeaway": "Mã QR thực chất là một đường dẫn ẩn. Tuyệt đối không quét mã QR dán chồng, không rõ nguồn gốc hoặc đăng nhập mật khẩu sau khi quét."
        }
      },
      {
        "id": "qrg_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrg_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã cài tệp độc hại, đăng nhập trang giả, quét mã chuyển tiền hoặc phát tán mã QR lừa đảo cho lớp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã cài tệp độc hại, đăng nhập trang giả, quét mã chuyển tiền hoặc phát tán mã QR lừa đảo cho lớp.",
          "keyTakeaway": "Mã QR lạ có thể ẩn link giả, tệp .apk hoặc lệnh chuyển tiền — không bao giờ quét mã không rõ nguồn gốc."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào thói quen quét mã QR tiện lợi & tâm lý sợ bỏ lỡ",
        "detail": "Chiêu dán đè mã QR giả lên bảng thông báo hoặc bàn quán ăn rất phổ biến vì mắt thường không thể đọc được đường dẫn ẩn bên trong."
      },
      {
        "title": "Tạo lòng tin giả bằng thông tin quán quen & ép điền form",
        "detail": "Dữ liệu cá nhân của học sinh (họ tên, trường, ngày sinh, số điện thoại) rất dễ bị thu thập để lừa đảo nhắm trúng mục tiêu sau này."
      },
      {
        "title": "Đẩy sang tải tệp APK độc hại sau khi người chơi đã quét mã",
        "detail": "Tệp .apk xin quyền đọc tin nhắn nhằm đánh cắp mã OTP ngân hàng và tin nhắn riêng tư. Dừng kịp lúc là quyết định sáng suốt nhất!"
      },
      {
        "title": "Tung bẫy mới: Mã QR nhận thưởng thực chất là mã chuyển tiền",
        "detail": "Nhiều kẻ lừa đảo cài sẵn số tiền lớn (thậm chí vài trăm nghìn đến vài triệu) hoặc biến người dùng thành người bấm chuyển tiền vì thói quen xác nhận nhanh."
      }
    ],
    "preventionChecklist": [
      "Mã QR thực chất là một đường dẫn ẩn. Tuyệt đối không quét mã QR dán chồng, không rõ nguồn gốc hoặc đăng nhập mật khẩu sau khi quét.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
