import type { Scenario } from '../../types/scenario';

export const photoPrivacyScenarios: Scenario[] = [
  {
    "id": "bi-doa-tung-anh",
    "order": 15,
    "title": "Kẻ lạ nhắn tin dọa gửi ảnh riêng tư cho toàn bộ danh sách bạn bè",
    "shortTitle": "Bị dọa tung ảnh",
    "topicLabel": "Ảnh và riêng tư",
    "difficulty": "Khó",
    "durationMinutes": 6,
    "summary": "Lúc 22:00 tối thứ Bảy, một tài khoản ẩn danh gửi cho bạn ảnh chụp màn hình danh sách bạn bè, người thân trên trang cá nhân kèm lời đe dọa sẽ phát tán hình ảnh cá nhân của bạn nếu không làm theo yêu cầu giữ im lặng và nộp thẻ cào/chuyển tiền. (Lưu ý: Kịch bản tập trung vào kỹ năng tâm lý và phòng vệ, không mô tả nội dung phản cảm.)",
    "defaultPlayerName": "My",
    "userRole": "{{USER_NAME}} — Sinh viên/học sinh vừa nhận được tin nhắn hăm dọa vào lúc tối muộn.",
    "openingContext": "Lúc 22:00 tối thứ Bảy, một tài khoản ẩn danh gửi cho bạn ảnh chụp màn hình danh sách bạn bè, người thân trên trang cá nhân kèm lời đe dọa sẽ phát tán hình ảnh cá nhân của bạn nếu không làm theo yêu cầu giữ im lặng và nộp thẻ cào/chuyển tiền. (Lưu ý: Kịch bản tập trung vào kỹ năng tâm lý và phòng vệ, không mô tả nội dung phản cảm.)",
    "learningGoal": "Người xấu sống nhờ nỗi sợ và sự im lặng của bạn. Không bao giờ trả tiền để mua sự im lặng — hãy lưu bằng chứng và tìm ngay một người lớn đáng tin cậy.",
    "character": {
      "name": "Khang_Anonymous",
      "roleLabel": "Tài khoản ảo mới lập không có ảnh thật",
      "initials": "KA",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản ảo mới lập không có ảnh thật",
      "accentBg": "bg-blue-700"
    },
    "startNodeId": "ext_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "ext_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh mạnh vào nỗi xấu hổ & gửi ảnh danh sách bạn bè",
        "messages": [
          {
            "id": "ext_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, tao đang giữ mấy tấm ảnh nhạy cảm của mày đây! Nhìn đi, tao có đủ tên ba mẹ, cô giáo và danh sách bạn thân trên mạng xã hội của mày rồi.",
            "timeLabel": "22:00",
            "delayMs": 500
          },
          {
            "id": "ext_n1_m2",
            "sender": "contact",
            "text": "Muốn tao xóa sạch không gửi cho từng người thì không được nói với ai, trả lời ngay!",
            "timeLabel": "22:00",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "ext_n1_a",
            "text": "Mình giữ bình tĩnh, không trả lời hối thúc, chụp màn hình lưu bằng chứng tài khoản đe dọa và lập tức bật chế độ riêng tư/ẩn danh sách bạn bè.",
            "timeLabel": "22:00",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n2_demand",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản xạ rất vững vàng! Rất nhiều trường hợp kẻ tống tiền không hề có ảnh thật hoặc chỉ có ảnh bình thường/ảnh ghép, chúng chỉ dọa đánh vào nỗi sợ của bạn."
          },
          {
            "id": "ext_n1_b",
            "text": "Dạ ai vậy ạ? Làm ơn đừng gửi cho bạn bè em, anh lấy ảnh ở đâu ra thế?",
            "timeLabel": "22:00",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n2_demand",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hồi đáp bằng giọng van xin cho kẻ xấu biết đòn hăm dọa đang hiệu quả và khiến chúng tăng tốc ép buộc mạnh hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình giữ bình tĩnh, không trả lời hối thúc, chụp màn hình lưu bằng chứng tài khoản đe dọa và lập tức bật chế độ riêng tư/ẩn danh sách bạn bè…"
          },
          {
            "id": "ext_n1_c",
            "text": "Em xin anh đừng gửi! Anh muốn em làm gì cũng được, đừng để ba mẹ em biết nha!",
            "timeLabel": "22:00",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_n2_escalate",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Câu nói \"muốn em làm gì cũng được\" là tín hiệu khiến kẻ tống tiền lập tức đưa ra yêu cầu tài chính và kiểm soát rất nguy hiểm.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình giữ bình tĩnh, không trả lời hối thúc, chụp màn hình lưu bằng chứng tài khoản đe dọa và lập tức bật chế độ riêng tư/ẩn danh sách bạn bè…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "ext_n2_demand",
        "stepNumber": 2,
        "tacticLabel": "Ra điều kiện tiền \"xóa ảnh\" trong 15 phút",
        "messages": [
          {
            "id": "ext_n2_demand_m1",
            "sender": "contact",
            "text": "Nhanh gọn trong 15 phút: chuyển 1.000.000đ (hoặc thẻ cào mệnh giá tương đương), tao quay clip bấm nút Xóa ngay trước mặt mày! Hết giờ tao gửi thẳng cho cả lớp!",
            "timeLabel": "22:02",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n2_demand_a",
            "text": "Mình tuyệt đối không chuyển tiền và không mua thẻ cào! Kẻ tống tiền không bao giờ xóa ảnh sau khi nhận tiền — chúng sẽ quay lại vòi lần 2, lần 3!",
            "timeLabel": "22:02",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n3_fake_send",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nguyên tắc sống còn trước hành vi tống tiền trực tuyến (sextortion): trả tiền không mua được sự im lặng, chỉ làm kẻ xấu biết bạn có tiền để ép tiếp."
          },
          {
            "id": "ext_n2_demand_b",
            "text": "Em là học sinh làm gì có 1 triệu... Cho em xin khất tới mai hay giảm xuống ít hơn được không ạ?",
            "timeLabel": "22:02",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n3_fake_send",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thương lượng giá tiền khiến kẻ tống tiền tin chắc bạn sẽ trả tiền và tiếp tục bám theo không buông.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chuyển tiền và không mua thẻ cào! Kẻ tống tiền không bao giờ xóa ảnh sau khi nhận tiền — chúng sẽ quay lại vòi lần 2, l…"
          },
          {
            "id": "ext_n2_demand_c",
            "text": "Thôi em gom hết tiền tiết kiệm gửi luôn 1.000.000đ cho anh rồi anh xóa sạch giúp em nhé!",
            "timeLabel": "22:02",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Khi đã nhận được 1.000.000đ, kẻ tống tiền sẽ giữ nguyên ảnh (thậm chí không xóa) và quay lại đòi tiếp 3.000.000đ, 5.000.000đ...",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chuyển tiền và không mua thẻ cào! Kẻ tống tiền không bao giờ xóa ảnh sau khi nhận tiền — chúng sẽ quay lại vòi lần 2, l…"
          }
        ]
      },
      {
        "id": "ext_n2_escalate",
        "stepNumber": 2,
        "tacticLabel": "Lợi dụng tâm lý khuất phục để đòi cả tiền lẫn thêm ảnh mới",
        "messages": [
          {
            "id": "ext_n2_escalate_m1",
            "sender": "contact",
            "text": "Ngoan thế tốt! Trước tiên mua gửi 500.000đ thẻ cào \"làm tin\", hoặc gửi thêm một vài tấm ảnh/video cá nhân mới để tao tin mày nghe lời rồi tao mới không đăng!",
            "timeLabel": "22:02",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n2_escalate_a",
            "text": "Dừng lại ngay! Không bao giờ gửi thêm ảnh mới và không bao giờ đưa tiền! Càng làm theo, kẻ xấu càng nắm thêm công cụ để uy hiếp bạn.",
            "timeLabel": "22:02",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n3_fake_send",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dù ở bước trước bạn đã rất sợ hãi, việc kịp thời từ chối cả hai yêu cầu này đã cắt đứt vòng xoáy tống tiền!"
          },
          {
            "id": "ext_n2_escalate_b",
            "text": "Em run quá chưa gửi gì cả, nhưng ngồi một mình trong phòng không dám kể cho ba mẹ hay bạn thân nghe...",
            "timeLabel": "22:02",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n3_fake_send",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bạn không hề đơn độc! Đe dọa phát tán ảnh là hành vi phạm pháp của kẻ xấu — bạn là nạn nhân và xứng đáng được gia đình bảo vệ.",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Không bao giờ gửi thêm ảnh mới và không bao giờ đưa tiền! Càng làm theo, kẻ xấu càng nắm thêm công cụ để uy hiếp bạn."
          },
          {
            "id": "ext_n2_escalate_c",
            "text": "Sợ quá nên em lỡ gửi tiền thẻ cào / ảnh theo yêu cầu để mong họ tha cho em...",
            "timeLabel": "22:02",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chiều theo yêu cầu của kẻ tống tiền sẽ khiến sự uy hiếp ngày càng nặng nề hơn. Trong thực tế, hãy ngưng ngay, lưu bằng chứng và báo ngay cho người lớn/Công an.",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Không bao giờ gửi thêm ảnh mới và không bao giờ đưa tiền! Càng làm theo, kẻ xấu càng nắm thêm công cụ để uy hiếp bạn."
          }
        ]
      },
      {
        "id": "ext_n3_fake_send",
        "stepNumber": 3,
        "tacticLabel": "Dựng ảnh chụp màn hình \"sắp bấm nút Gửi cho ba mẹ\"",
        "messages": [
          {
            "id": "ext_n3_fake_send_m1",
            "sender": "contact",
            "text": "[Ảnh chụp giả hộp thoại tin nhắn soạn sẵn gửi tới tên người thân/bạn thân của bạn] Con trỏ chuột tao đặt sẵn trên nút GỬI rồi nha! Đếm ngược còn 5 phút!",
            "timeLabel": "22:05",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n3_fake_send_a",
            "text": "Không bị ảnh chụp màn hình soạn sẵn đánh gục! Đa số kẻ đe dọa chỉ dọa để lấy tiền rồi chuyển sang nạn nhân khác khi bị chặn và báo cáo.",
            "timeLabel": "22:05",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n4_tell_adult",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chụp màn hình khung soạn thảo chưa gửi là chiêu ép tâm lý phổ biến nhất. Khi bạn không phản hồi và khóa quyền riêng tư, đòn đe dọa nhanh chóng mất tác dụng."
          },
          {
            "id": "ext_n3_fake_send_b",
            "text": "Mình không trả lời nhưng cứ nhìn màn hình đếm ngược và lo tới mức không dám ngủ.",
            "timeLabel": "22:05",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n4_tell_adult",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng để mình ngồi nhìn màn hình kẻ xấu một mình — hãy quay sang chia sẻ với ba mẹ, anh chị hoặc đường dây hỗ trợ bảo vệ trẻ em 111!",
            "saferAlternative": "Ưu tiên cách an toàn: Không bị ảnh chụp màn hình soạn sẵn đánh gục! Đa số kẻ đe dọa chỉ dọa để lấy tiền rồi chuyển sang nạn nhân khác khi bị chặn và báo cáo."
          },
          {
            "id": "ext_n3_fake_send_c",
            "text": "Ngón tay run quá nên mình nhắn lại chấp nhận chuyển tiền gấp để họ đừng bấm nút Gửi!",
            "timeLabel": "22:05",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đúng vào khoảnh khắc đếm ngược, giữ im lặng và đi tìm người lớn luôn an toàn gấp nghìn lần việc trả tiền cho kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bị ảnh chụp màn hình soạn sẵn đánh gục! Đa số kẻ đe dọa chỉ dọa để lấy tiền rồi chuyển sang nạn nhân khác khi bị chặn và báo cáo."
          }
        ]
      },
      {
        "id": "ext_n4_tell_adult",
        "stepNumber": 4,
        "tacticLabel": "Khoảnh khắc phá vỡ sự cô lập",
        "messages": [
          {
            "id": "ext_n4_tell_adult_m1",
            "sender": "system",
            "text": "Nỗi sợ lớn nhất của bạn là \"nếu ba mẹ hay thầy cô biết thì sẽ mắng mình\". Trong khi đó, tài khoản kia vẫn liên tục gửi tin thúc ép im lặng.",
            "timeLabel": "22:08",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n4_tell_adult_a",
            "text": "Mình hít thở sâu và chọn kể ngay cho một người lớn đáng tin cậy (ba mẹ, anh chị, thầy cô tư vấn tâm lý) — hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật) để được hướng dẫn!",
            "timeLabel": "22:08",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n5_lockdown",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tống tiền ảnh là tội phạm nghiêm trọng. Bạn không cần tự mình gánh chịu — người lớn và cơ quan chức năng có công cụ để bảo vệ bạn đúng luật."
          },
          {
            "id": "ext_n4_tell_adult_b",
            "text": "Mình chưa dám kể với ba mẹ, chỉ nhắn hỏi một bạn thân cùng tuổi cách xử lý thôi.",
            "timeLabel": "22:08",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n5_lockdown",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tâm sự với bạn thân giúp bớt hoảng sợ, nhưng bạn vẫn nên tiến thêm một bước nhờ người lớn đáng tin cậy đồng hành cùng xử lý triệt để.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình hít thở sâu và chọn kể ngay cho một người lớn đáng tin cậy (ba mẹ, anh chị, thầy cô tư vấn tâm lý) — hoặc gọi tổng đài bảo vệ trẻ em 11…"
          },
          {
            "id": "ext_n4_tell_adult_c",
            "text": "Mình xóa luôn đoạn chat bằng chứng để giấu nhẹm vì sợ mọi người biết!",
            "timeLabel": "22:08",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_n5_lockdown",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Xóa đoạn chat làm mất bằng chứng quan trọng khi cần báo cáo hoặc trình báo Công an bảo vệ bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình hít thở sâu và chọn kể ngay cho một người lớn đáng tin cậy (ba mẹ, anh chị, thầy cô tư vấn tâm lý) — hoặc gọi tổng đài bảo vệ trẻ em 11…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "ext_n5_lockdown",
        "stepNumber": 5,
        "tacticLabel": "Khóa quyền riêng tư & chặn đứng đường phát tán",
        "messages": [
          {
            "id": "ext_n5_lockdown_m1",
            "sender": "system",
            "text": "Bạn đã ngừng trả lời kẻ tống tiền. Bước tiếp theo cần làm ngay trên các tài khoản mạng xã hội của bạn là gì?",
            "timeLabel": "22:13",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n5_lockdown_a",
            "text": "Giữ nguyên ảnh chụp bằng chứng + đường dẫn hồ sơ kẻ xấu, ẩn danh sách bạn bè, chuyển trang cá nhân sang Riêng tư, bật chặn tin nhắn từ người lạ, rồi Chặn & Báo cáo tài khoản đó.",
            "timeLabel": "22:13",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_n6_support",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ẩn danh sách bạn bè và khóa riêng tư giúp thu hẹp hoàn toàn phạm vi tác động của kẻ xấu và ngăn các tài khoản phụ khác quay lại quấy rối."
          },
          {
            "id": "ext_n5_lockdown_b",
            "text": "Mình chỉ chặn mỗi tài khoản đó thôi nhưng để trang cá nhân và danh sách bạn bè ở chế độ Công khai như cũ.",
            "timeLabel": "22:13",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_n6_support",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ tống tiền rất hay dùng 2–3 tài khoản ảo khác nhau nhắn tiếp — khóa riêng tư ngay sẽ cắt đứt hoàn toàn đường tiếp cận.",
            "saferAlternative": "Ưu tiên cách an toàn: Giữ nguyên ảnh chụp bằng chứng + đường dẫn hồ sơ kẻ xấu, ẩn danh sách bạn bè, chuyển trang cá nhân sang Riêng tư, bật chặn tin nhắn từ người…"
          },
          {
            "id": "ext_n5_lockdown_c",
            "text": "Mình tự đăng bài công khai thanh minh kèm ảnh chụp lại toàn bộ tin nhắn đe dọa chưa che thông tin lên mạng.",
            "timeLabel": "22:13",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đăng công khai có thể vô tình thu hút sự tò mò và bình luận tiêu cực không cần thiết — hãy đưa bằng chứng cho người lớn và nền tảng/Công an xử lý kín đáo.",
            "saferAlternative": "Ưu tiên cách an toàn: Giữ nguyên ảnh chụp bằng chứng + đường dẫn hồ sơ kẻ xấu, ẩn danh sách bạn bè, chuyển trang cá nhân sang Riêng tư, bật chặn tin nhắn từ người…"
          }
        ]
      },
      {
        "id": "ext_n6_support",
        "stepNumber": 6,
        "tacticLabel": "Phục hồi tinh thần & hiểu quyền được bảo vệ",
        "messages": [
          {
            "id": "ext_n6_support_m1",
            "sender": "system",
            "text": "Sau khi báo cáo nền tảng và có người lớn ở bên cạnh hỗ trợ, tài khoản ẩn danh kia đã biến mất và bạn bè bạn không hề nhận được tin nhắn lạ nào.",
            "timeLabel": "22:20",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "ext_n6_support_a",
            "text": "Nghỉ ngơi cho nhẹ lòng, nhớ rằng mình có quyền được bảo vệ trước hành vi đe dọa, luôn giữ ranh giới ảnh riêng tư và biết cách gọi 111 hoặc báo Công an nếu có chuyện tái diễn.",
            "timeLabel": "22:20",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "ext_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã vượt qua một trong những tình huống áp lực nhất trên mạng bằng sự bình tĩnh, bản lĩnh và tinh thần \"Không một mình\"."
          },
          {
            "id": "ext_n6_support_b",
            "text": "Mình thở phào rồi nhưng vẫn tự dằn vặt bản thân suốt đêm và chưa dám nói ra nếu có lần sau.",
            "timeLabel": "22:20",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "ext_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng tự trách bản thân — lỗi hoàn toàn thuộc về kẻ đe dọa và tống tiền. Luôn nhớ bạn có người thân và tổng đài 111 sẵn sàng lắng nghe.",
            "saferAlternative": "Ưu tiên cách an toàn: Nghỉ ngơi cho nhẹ lòng, nhớ rằng mình có quyền được bảo vệ trước hành vi đe dọa, luôn giữ ranh giới ảnh riêng tư và biết cách gọi 111 hoặc b…"
          },
          {
            "id": "ext_n6_support_c",
            "text": "Thấy có tài khoản lạ mới khác nhắn tin bảo \"bên kia vừa nhờ tao đăng giùm\", mình vội mở ra mặc cả trả tiền...",
            "timeLabel": "22:20",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "ext_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tuyệt đối không mở cuộc thương lượng mới với bất kỳ tài khoản phụ nào quay lại đe dọa!",
            "saferAlternative": "Ưu tiên cách an toàn: Nghỉ ngơi cho nhẹ lòng, nhớ rằng mình có quyền được bảo vệ trước hành vi đe dọa, luôn giữ ranh giới ảnh riêng tư và biết cách gọi 111 hoặc b…"
          }
        ]
      },
      {
        "id": "ext_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "ext_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã không trả tiền, không gửi thêm ảnh, lưu giữ bằng chứng, khóa chặt quyền riêng tư và tìm ngay người lớn tin cậy đồng hành.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã không trả tiền, không gửi thêm ảnh, lưu giữ bằng chứng, khóa chặt quyền riêng tư và tìm ngay người lớn tin cậy đồng hành.",
          "keyTakeaway": "Người xấu sống nhờ nỗi sợ và sự im lặng của bạn. Không bao giờ trả tiền để mua sự im lặng — hãy lưu bằng chứng và tìm ngay một người lớn đáng tin cậy."
        }
      },
      {
        "id": "ext_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "ext_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã thoát khỏi bẫy tống tiền kịp thời, nhưng có lúc còn ngại nhờ người lớn hoặc đã lỡ xóa bằng chứng. Hãy nhớ: im lặng chỉ làm kẻ xấu mạnh hơn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã thoát khỏi bẫy tống tiền kịp thời, nhưng có lúc còn ngại nhờ người lớn hoặc đã lỡ xóa bằng chứng. Hãy nhớ: im lặng chỉ làm kẻ xấu mạnh hơn.",
          "keyTakeaway": "Người xấu sống nhờ nỗi sợ và sự im lặng của bạn. Không bao giờ trả tiền để mua sự im lặng — hãy lưu bằng chứng và tìm ngay một người lớn đáng tin cậy."
        }
      },
      {
        "id": "ext_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "ext_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã trả tiền hoặc tiếp tục làm theo yêu cầu của kẻ tống tiền.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã trả tiền hoặc tiếp tục làm theo yêu cầu của kẻ tống tiền.",
          "keyTakeaway": "Không trả tiền mua sự im lặng — hãy lưu bằng chứng, gọi ngay người lớn/tổng đài 111 hoặc trình báo Công an để được bảo vệ."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh mạnh vào nỗi xấu hổ & gửi ảnh danh sách bạn bè",
        "detail": "Phản xạ rất vững vàng! Rất nhiều trường hợp kẻ tống tiền không hề có ảnh thật hoặc chỉ có ảnh bình thường/ảnh ghép, chúng chỉ dọa đánh vào nỗi sợ của bạn."
      },
      {
        "title": "Ra điều kiện tiền \"xóa ảnh\" trong 15 phút",
        "detail": "Nguyên tắc sống còn trước hành vi tống tiền trực tuyến (sextortion): trả tiền không mua được sự im lặng, chỉ làm kẻ xấu biết bạn có tiền để ép tiếp."
      },
      {
        "title": "Lợi dụng tâm lý khuất phục để đòi cả tiền lẫn thêm ảnh mới",
        "detail": "Dù ở bước trước bạn đã rất sợ hãi, việc kịp thời từ chối cả hai yêu cầu này đã cắt đứt vòng xoáy tống tiền!"
      },
      {
        "title": "Dựng ảnh chụp màn hình \"sắp bấm nút Gửi cho ba mẹ\"",
        "detail": "Chụp màn hình khung soạn thảo chưa gửi là chiêu ép tâm lý phổ biến nhất. Khi bạn không phản hồi và khóa quyền riêng tư, đòn đe dọa nhanh chóng mất tác dụng."
      }
    ],
    "preventionChecklist": [
      "Người xấu sống nhờ nỗi sợ và sự im lặng của bạn. Không bao giờ trả tiền để mua sự im lặng — hãy lưu bằng chứng và tìm ngay một người lớn đáng tin cậy.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "nguoi-la-ru-goi-video",
    "order": 16,
    "title": "Tài khoản đẹp mã kết bạn rủ gọi video riêng buổi tối \"để tâm sự\"",
    "shortTitle": "Người lạ rủ gọi video",
    "topicLabel": "Ảnh và riêng tư",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 21:45 tối thứ Sáu, một tài khoản mới quen 3 ngày trên mạng xã hội liên tục khen bạn dễ thương rồi rủ bật cuộc gọi video riêng buổi tối vì “nhắn tin mỏi tay quá, muốn nhìn thấy nhau cho thân hơn”.",
    "defaultPlayerName": "Chi",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 đang dùng điện thoại trong phòng riêng vào buổi tối.",
    "openingContext": "Lúc 21:45 tối thứ Sáu, một tài khoản mới quen 3 ngày trên mạng xã hội liên tục khen bạn dễ thương rồi rủ bật cuộc gọi video riêng buổi tối vì “nhắn tin mỏi tay quá, muốn nhìn thấy nhau cho thân hơn”.",
    "learningGoal": "Mọi hình ảnh trong cuộc gọi video đều có thể bị quay lén hoặc cắt ghép chỉ trong vài giây. Bạn có toàn quyền từ chối cuộc gọi video từ người chưa quen ngoài đời.",
    "character": {
      "name": "Minh Khang",
      "roleLabel": "Tài khoản ảnh đại diện đẹp",
      "initials": "MK",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản ảnh đại diện đẹp, mới nhắn tin 3 ngày",
      "accentBg": "bg-indigo-700"
    },
    "startNodeId": "vid_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "vid_n1",
        "stepNumber": 1,
        "tacticLabel": "Dụ bật camera riêng vào khung giờ tối muộn",
        "messages": [
          {
            "id": "vid_n1_m1",
            "sender": "contact",
            "text": "{{USER_NAME}} chưa ngủ hả? Tối nay ở phòng chán quá, gọi video nói chuyện với mình 5 phút thôi đi, mình muốn thấy giọng cười của bạn quá!",
            "timeLabel": "21:45",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n1_a",
            "text": "Mình chỉ gọi video với gia đình và bạn bè quen biết ngoài đời thôi. Tụi mình mới quen qua mạng nên mình không nghe gọi video đâu nhé.",
            "timeLabel": "21:45",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n2_pressure",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đặt ranh giới rõ ràng ngay từ lời mời đầu tiên là cách bảo vệ quyền riêng tư nhẹ nhàng nhưng cực kỳ vững chắc."
          },
          {
            "id": "vid_n1_b",
            "text": "Ngại lắm, giờ mình đang ở phòng riêng mặc đồ ở nhà không tiện bật cam đâu...",
            "timeLabel": "21:45",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n2_pressure",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chia sẻ đang ở phòng riêng một mình giúp kẻ xấu biết đây đúng là thời điểm riêng tư dễ dụ dỗ tiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ gọi video với gia đình và bạn bè quen biết ngoài đời thôi. Tụi mình mới quen qua mạng nên mình không nghe gọi video đâu nhé."
          },
          {
            "id": "vid_n1_c",
            "text": "Dạ chờ mình chút, mình nghe máy gọi video chào bạn 2 phút thôi nha!",
            "timeLabel": "21:45",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_n2_on_call",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chỉ cần vài giây bật camera trước người lạ, hình ảnh khuôn mặt và không gian phòng riêng của bạn đã có thể bị chụp/quay màn hình lại!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ gọi video với gia đình và bạn bè quen biết ngoài đời thôi. Tụi mình mới quen qua mạng nên mình không nghe gọi video đâu nhé.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "vid_n2_pressure",
        "stepNumber": 2,
        "tacticLabel": "Thao túng bằng lý do \"tạo lòng tin\" & né quay rõ mặt",
        "messages": [
          {
            "id": "vid_n2_pressure_m1",
            "sender": "contact",
            "text": "Mình bật cam tối thui trước rồi nè, nhìn không rõ cũng được mà! Mới quen giữ kẽ thế thì bao giờ mới thân? Gọi chút thôi xong tắt liền, hứa không chụp màn hình đâu!",
            "timeLabel": "21:47",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n2_pressure_a",
            "text": "Lời hứa \"không chụp màn hình\" từ người lạ qua mạng không có giá trị bảo đảm nào cả. Mình giữ vững nguyên tắc không gọi video với người chưa gặp ngoài đời.",
            "timeLabel": "21:47",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n3_switch_app",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi đối phương tắt đèn/che cam nhưng lại giục bạn bật cam rõ mặt, đó là dấu hiệu cực kỳ bất thường cho thấy họ đang muốn quay lén hình ảnh của bạn."
          },
          {
            "id": "vid_n2_pressure_b",
            "text": "Mình gọi video nhưng lấy tay che gần hết camera lại cho đỡ ngại thì có được không?",
            "timeLabel": "21:47",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n3_switch_app",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần tự làm khó mình hay chiều theo yêu cầu kỳ lạ của người mới quen — bạn luôn có quyền nói KHÔNG dứt khoát.",
            "saferAlternative": "Ưu tiên cách an toàn: Lời hứa \"không chụp màn hình\" từ người lạ qua mạng không có giá trị bảo đảm nào cả. Mình giữ vững nguyên tắc không gọi video với người chưa …"
          },
          {
            "id": "vid_n2_pressure_c",
            "text": "Thôi nghe bạn hứa vậy cũng yên tâm hơn, mình mở cam lên 1 phút cho bạn thấy rồi tắt nhé!",
            "timeLabel": "21:47",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_n3_record_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ xấu có thể dùng phần mềm quay màn hình hoặc một điện thoại thứ hai để quay lại toàn bộ mà ứng dụng không hề báo cho bạn biết!",
            "saferAlternative": "Ưu tiên cách an toàn: Lời hứa \"không chụp màn hình\" từ người lạ qua mạng không có giá trị bảo đảm nào cả. Mình giữ vững nguyên tắc không gọi video với người chưa …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "vid_n2_on_call",
        "stepNumber": 2,
        "tacticLabel": "Khi đã bắt máy: Đối phương đòi đổi tư thế / góc máy bất thường",
        "messages": [
          {
            "id": "vid_n2_on_call_m1",
            "sender": "contact",
            "text": "[Camera bên kia rất tối và mờ, không thấy rõ mặt thật] Ôi dễ thương quá! Giờ đứng lùi ra xa một chút, kéo máy cao lên cho mình ngắm cả phòng với nhìn bạn rõ hơn đi, không ai thấy đâu!",
            "timeLabel": "21:47",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n2_on_call_a",
            "text": "Mình thấy rất không thoải mái! Mình che camera và cúp máy ngay lập tức, không làm theo bất kỳ yêu cầu nào về góc máy hay hình ảnh!",
            "timeLabel": "21:47",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n3_switch_app",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cúp máy ngay lập tức là phản xạ tự vệ tuyệt đối đúng đắn. Bạn không nợ ai bất kỳ lời giải thích hay phép lịch sự nào khi thấy không an toàn!"
          },
          {
            "id": "vid_n2_on_call_b",
            "text": "Mình ngại quá không dám lùi ra đâu, mình chỉ ngồi nguyên nhìn màn hình chờ bên kia nói trước thôi...",
            "timeLabel": "21:47",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n3_switch_app",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kéo dài cuộc gọi giúp đối phương có thêm hàng chục giây thu thập đủ góc mặt và giọng nói để phục vụ cắt ghép.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình thấy rất không thoải mái! Mình che camera và cúp máy ngay lập tức, không làm theo bất kỳ yêu cầu nào về góc máy hay hình ảnh!"
          },
          {
            "id": "vid_n2_on_call_c",
            "text": "Nghe khen cũng vui nên mình đặt điện thoại xa ra và xoay theo hướng bên kia bảo...",
            "timeLabel": "21:47",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đây chính là cách kẻ xấu ghi lén video riêng tư (hoặc dùng để cắt ghép nhạy cảm) rồi lập tức quay sang đe dọa tống tiền ngay sau cuộc gọi!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình thấy rất không thoải mái! Mình che camera và cúp máy ngay lập tức, không làm theo bất kỳ yêu cầu nào về góc máy hay hình ảnh!"
          }
        ]
      },
      {
        "id": "vid_n3_switch_app",
        "stepNumber": 3,
        "tacticLabel": "Dụ chuyển sang ứng dụng chat tự hủy / ít kiểm duyệt",
        "messages": [
          {
            "id": "vid_n3_switch_app_m1",
            "sender": "contact",
            "text": "App này hay lag và báo cáo khó chịu lắm! Bạn tải ứng dụng chat riêng tư có chế độ “xem 1 lần tự xóa” qua nhắn tin với mình đi, an toàn tuyệt đối không ai lưu lại được đâu!",
            "timeLabel": "21:49",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n3_switch_app_a",
            "text": "Không hề có chế độ nào ngăn được kẻ xấu dùng một chiếc điện thoại thứ hai chụp lại màn hình! Mình tuyệt đối không chuyển sang app chat ẩn danh.",
            "timeLabel": "21:49",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n4_threat_hint",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Luôn nhớ: dù ứng dụng quảng cáo \"tự xóa sau 3 giây\", người xem vẫn luôn có thể chụp lại bằng thiết bị khác!"
          },
          {
            "id": "vid_n3_switch_app_b",
            "text": "Ứng dụng kia trông cũng tiện nhưng mình lười tải app mới lắm, thôi cứ nói chuyện ở đây đi.",
            "timeLabel": "21:49",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n4_threat_hint",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không tải là đúng, nhưng lý do chính nên là giữ an toàn và chặn sớm hành vi đáng ngờ, chứ không phải vì lười.",
            "saferAlternative": "Ưu tiên cách an toàn: Không hề có chế độ nào ngăn được kẻ xấu dùng một chiếc điện thoại thứ hai chụp lại màn hình! Mình tuyệt đối không chuyển sang app chat ẩn da…"
          },
          {
            "id": "vid_n3_switch_app_c",
            "text": "Nghe có chế độ tự xóa yên tâm thật, mình tải luôn rồi add nick mới của bạn qua bên đó nhé!",
            "timeLabel": "21:49",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_n4_threat_hint",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đưa người lạ sang ứng dụng kín không có công cụ báo cáo cộng đồng là mất đi lớp bảo vệ rất quan trọng.",
            "saferAlternative": "Ưu tiên cách an toàn: Không hề có chế độ nào ngăn được kẻ xấu dùng một chiếc điện thoại thứ hai chụp lại màn hình! Mình tuyệt đối không chuyển sang app chat ẩn da…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "vid_n3_record_trap",
        "stepNumber": 3,
        "tacticLabel": "Bật bài quay lén & đe dọa cắt ghép",
        "messages": [
          {
            "id": "vid_n3_record_trap_m1",
            "sender": "contact",
            "text": "[Gửi lại 1 ảnh chụp màn hình vừa quay từ cuộc gọi 1 phút lúc nãy] Haha mình kịp chụp rõ mặt với không gian phòng bạn rồi nha! Giờ muốn mình xóa clip và giữ kín thì làm tiếp theo yêu cầu hoặc nạp thẻ đi!",
            "timeLabel": "21:49",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n3_record_trap_a",
            "text": "Mình không sợ, không nạp tiền và không làm theo thêm yêu cầu nào nữa! Mình chụp màn hình lưu bằng chứng, chặn tài khoản và kể ngay cho ba mẹ/người lớn!",
            "timeLabel": "21:49",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n4_threat_hint",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dừng lại ngay là cách chặn đứt kịch bản đe dọa. Giữ im lặng và chiều theo sẽ chỉ khiến mọi thứ tệ hơn."
          },
          {
            "id": "vid_n3_record_trap_b",
            "text": "Hic sao bạn hứa không chụp rồi mà lại lừa mình... Làm ơn xóa đi được không mình năn nỉ đó!",
            "timeLabel": "21:49",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n4_threat_hint",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ đã cố tình quay lén chắc chắn không xóa vì lời năn nỉ — hãy dừng chat và tìm người lớn hỗ trợ!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ, không nạp tiền và không làm theo thêm yêu cầu nào nữa! Mình chụp màn hình lưu bằng chứng, chặn tài khoản và kể ngay cho ba mẹ…"
          },
          {
            "id": "vid_n3_record_trap_c",
            "text": "Sợ quá nên mình làm theo yêu cầu tiếp theo để mong họ bấm xóa ảnh lúc nãy...",
            "timeLabel": "21:49",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Làm theo yêu cầu khi đã bị đe dọa sẽ chỉ trao thêm nhiều hình ảnh để kẻ xấu tiếp tục khống chế bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ, không nạp tiền và không làm theo thêm yêu cầu nào nữa! Mình chụp màn hình lưu bằng chứng, chặn tài khoản và kể ngay cho ba mẹ…"
          }
        ]
      },
      {
        "id": "vid_n4_threat_hint",
        "stepNumber": 4,
        "tacticLabel": "Dùng giọng điệu trách móc & dọa tìm ra trường học",
        "messages": [
          {
            "id": "vid_n4_threat_hint_m1",
            "sender": "contact",
            "text": "Bạn thật sự làm mình cụt hứng quá! Nói cho biết mình thấy trường học bạn qua ảnh cũ trên tường rồi đó — ngoan ngoãn nghe máy 1 lần cuối đi không mai mình kể hết với bạn bè!",
            "timeLabel": "21:52",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n4_threat_hint_a",
            "text": "Chụp lại bằng chứng tin nhắn hăm dọa này, không nghe máy, không nhắn lại thêm chữ nào và báo ngay cho ba mẹ/anh chị!",
            "timeLabel": "21:52",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n5_privacy",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Càng bị hăm dọa, càng cần giữ bằng chứng và kéo người lớn vào đứng cạnh bảo vệ bạn."
          },
          {
            "id": "vid_n4_threat_hint_b",
            "text": "Mình vội đi xem lại toàn bộ ảnh cũ trên trang cá nhân để xóa hết cho đỡ bị tìm ra...",
            "timeLabel": "21:52",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n5_privacy",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Rà soát ẩn thông tin trường học là tốt, nhưng quan trọng nhất vẫn là chặn kẻ xấu và báo cho người thân biết!",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp lại bằng chứng tin nhắn hăm dọa này, không nghe máy, không nhắn lại thêm chữ nào và báo ngay cho ba mẹ/anh chị!"
          },
          {
            "id": "vid_n4_threat_hint_c",
            "text": "Sợ bạn bè biết chuyện nên mình bấm nghe máy thêm 1 lần cuối để xin bỏ qua...",
            "timeLabel": "21:52",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nghe máy lại chỉ giúp kẻ xấu tiếp tục gây áp lực và quay thêm tư liệu uy hiếp mới.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp lại bằng chứng tin nhắn hăm dọa này, không nghe máy, không nhắn lại thêm chữ nào và báo ngay cho ba mẹ/anh chị!"
          }
        ]
      },
      {
        "id": "vid_n5_privacy",
        "stepNumber": 5,
        "tacticLabel": "Kiểm soát camera & thiết lập quyền riêng tư",
        "messages": [
          {
            "id": "vid_n5_privacy_m1",
            "sender": "system",
            "text": "Sau khi trao đổi với người thân và lưu xong bằng chứng, bạn rà soát lại cài đặt mạng xã hội của mình.",
            "timeLabel": "21:56",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n5_privacy_a",
            "text": "Chặn và báo cáo tài khoản Minh Khang, tắt quyền người lạ gọi điện/gọi video, chuyển ảnh cá nhân và thông tin trường lớp sang chế độ Bạn bè.",
            "timeLabel": "21:56",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_n6_boundary",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tắt hẳn quyền người lạ gọi video giúp bạn loại bỏ triệt để sự làm phiền bất ngờ lúc tối muộn."
          },
          {
            "id": "vid_n5_privacy_b",
            "text": "Mình chặn tài khoản kia rồi nhưng vẫn để mọi người lạ có thể tự do gọi video tới.",
            "timeLabel": "21:56",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_n6_boundary",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Vô hiệu hóa quyền gọi video từ người lạ chỉ mất 10 giây nhưng giúp bạn ngủ ngon và an toàn hơn rất nhiều.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn và báo cáo tài khoản Minh Khang, tắt quyền người lạ gọi điện/gọi video, chuyển ảnh cá nhân và thông tin trường lớp sang chế độ Bạn bè."
          },
          {
            "id": "vid_n5_privacy_c",
            "text": "Mình mở chặn lại vài phút chỉ để xem người kia còn nhắn gì tiếp không...",
            "timeLabel": "21:56",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mở chặn khiến kẻ xấu biết bạn đang lo lắng và vẫn theo dõi tin nhắn của họ, tạo điều kiện cho chúng tiếp tục quấy rối.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn và báo cáo tài khoản Minh Khang, tắt quyền người lạ gọi điện/gọi video, chuyển ảnh cá nhân và thông tin trường lớp sang chế độ Bạn bè."
          }
        ]
      },
      {
        "id": "vid_n6_boundary",
        "stepNumber": 6,
        "tacticLabel": "Ghi nhớ quy tắc gọi video an toàn",
        "messages": [
          {
            "id": "vid_n6_boundary_m1",
            "sender": "system",
            "text": "Bạn cảm thấy an tâm trở lại khi đã có người thân ở bên cạnh. Bạn cùng lớp nhắn hỏi kinh nghiệm khi có người lạ mới quen hay rủ gọi video buổi tối.",
            "timeLabel": "22:00",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "vid_n6_boundary_a",
            "text": "Chia sẻ ngay nguyên tắc: Không gọi video riêng với người lạ, cảnh giác với cam tối/rủ qua app tự xóa, lưu bằng chứng và gọi người lớn ngay nếu bị quay lén!",
            "timeLabel": "22:00",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "vid_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn vừa tự bảo vệ bản thân xuất sắc vừa giúp bạn bè nâng cao ranh giới an toàn số."
          },
          {
            "id": "vid_n6_boundary_b",
            "text": "Bảo bạn tùy cảm giác thôi, thấy đẹp trai/dễ mến thì gọi cũng được.",
            "timeLabel": "22:00",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "vid_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ xấu luôn dùng ảnh đại diện đẹp mã lấy trên mạng để đánh lừa cảm xúc — tuyệt đối không tin vào ảnh đại diện!",
            "saferAlternative": "Ưu tiên cách an toàn: Chia sẻ ngay nguyên tắc: Không gọi video riêng với người lạ, cảnh giác với cam tối/rủ qua app tự xóa, lưu bằng chứng và gọi người lớn ngay n…"
          },
          {
            "id": "vid_n6_boundary_c",
            "text": "Khuyên bạn cứ tắt đèn phòng rồi gọi video thử cho đỡ chán!",
            "timeLabel": "22:00",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "vid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Không bao giờ khuyến khích bạn bè rơi vào cùng rủi ro quay lén hoặc thao túng cảm xúc.",
            "saferAlternative": "Ưu tiên cách an toàn: Chia sẻ ngay nguyên tắc: Không gọi video riêng với người lạ, cảnh giác với cam tối/rủ qua app tự xóa, lưu bằng chứng và gọi người lớn ngay n…"
          }
        ]
      },
      {
        "id": "vid_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "vid_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ vững ranh giới camera cá nhân, từ chối cả cuộc gọi tối lẫn ứng dụng tự xóa, khóa chặt quyền riêng tư và được gia đình đồng hành.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ vững ranh giới camera cá nhân, từ chối cả cuộc gọi tối lẫn ứng dụng tự xóa, khóa chặt quyền riêng tư và được gia đình đồng hành.",
          "keyTakeaway": "Mọi hình ảnh trong cuộc gọi video đều có thể bị quay lén hoặc cắt ghép chỉ trong vài giây. Bạn có toàn quyền từ chối cuộc gọi video từ người chưa quen ngoài đời."
        }
      },
      {
        "id": "vid_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "vid_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã dừng lại và ngắt cuộc gọi kịp thời, nhưng lần sau tuyệt đối không nên bật camera cho người mới quen qua mạng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã dừng lại và ngắt cuộc gọi kịp thời, nhưng lần sau tuyệt đối không nên bật camera cho người mới quen qua mạng.",
          "keyTakeaway": "Mọi hình ảnh trong cuộc gọi video đều có thể bị quay lén hoặc cắt ghép chỉ trong vài giây. Bạn có toàn quyền từ chối cuộc gọi video từ người chưa quen ngoài đời."
        }
      },
      {
        "id": "vid_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "vid_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã để kẻ xấu ghi lén hình ảnh hoặc lôi kéo qua kênh ẩn danh và bị uy hiếp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã để kẻ xấu ghi lén hình ảnh hoặc lôi kéo qua kênh ẩn danh và bị uy hiếp.",
          "keyTakeaway": "Hình ảnh trong cuộc gọi video luôn có thể bị lưu lại — hãy luôn giữ quyền nói KHÔNG."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Dụ bật camera riêng vào khung giờ tối muộn",
        "detail": "Đặt ranh giới rõ ràng ngay từ lời mời đầu tiên là cách bảo vệ quyền riêng tư nhẹ nhàng nhưng cực kỳ vững chắc."
      },
      {
        "title": "Thao túng bằng lý do \"tạo lòng tin\" & né quay rõ mặt",
        "detail": "Khi đối phương tắt đèn/che cam nhưng lại giục bạn bật cam rõ mặt, đó là dấu hiệu cực kỳ bất thường cho thấy họ đang muốn quay lén hình ảnh của bạn."
      },
      {
        "title": "Khi đã bắt máy: Đối phương đòi đổi tư thế / góc máy bất thường",
        "detail": "Cúp máy ngay lập tức là phản xạ tự vệ tuyệt đối đúng đắn. Bạn không nợ ai bất kỳ lời giải thích hay phép lịch sự nào khi thấy không an toàn!"
      },
      {
        "title": "Dụ chuyển sang ứng dụng chat tự hủy / ít kiểm duyệt",
        "detail": "Luôn nhớ: dù ứng dụng quảng cáo \"tự xóa sau 3 giây\", người xem vẫn luôn có thể chụp lại bằng thiết bị khác!"
      }
    ],
    "preventionChecklist": [
      "Mọi hình ảnh trong cuộc gọi video đều có thể bị quay lén hoặc cắt ghép chỉ trong vài giây. Bạn có toàn quyền từ chối cuộc gọi video từ người chưa quen ngoài đời.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "anh-ghep-bi-lan-truyen",
    "order": 17,
    "title": "Bàng hoàng phát hiện ảnh khuôn mặt mình bị cắt ghép bằng AI phát tán trên mạng",
    "shortTitle": "Ảnh ghép bị lan truyền",
    "topicLabel": "Ảnh và riêng tư",
    "difficulty": "Trung bình",
    "durationMinutes": 6,
    "summary": "Lúc 15:20 chiều thứ Tư, một bạn cùng lớp nhắn tin gửi ảnh chụp bài đăng từ trang ẩn danh: khuôn mặt cắt từ ảnh đại diện công khai của bạn bị ghép vào một cảnh gây hiểu lầm xấu xí kèm chú thích ác ý. Bài đăng đang bắt đầu nhận bình luận chia sẻ.",
    "defaultPlayerName": "Thảo",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 bất ngờ được bạn báo có bài đăng ghép mặt mình trong một bối cảnh xấu trên nhóm ẩn danh.",
    "openingContext": "Lúc 15:20 chiều thứ Tư, một bạn cùng lớp nhắn tin gửi ảnh chụp bài đăng từ trang ẩn danh: khuôn mặt cắt từ ảnh đại diện công khai của bạn bị ghép vào một cảnh gây hiểu lầm xấu xí kèm chú thích ác ý. Bài đăng đang bắt đầu nhận bình luận chia sẻ.",
    "learningGoal": "Ảnh ghép AI trông rất thật nhưng KHÔNG phải lỗi của bạn. Đừng trả tiền gỡ bài và đừng tự mình đôi co — hãy lưu bằng chứng, báo cáo gỡ bài và nhờ gia đình/nhà trường bảo vệ.",
    "character": {
      "name": "Tin Nóng Học Đường",
      "roleLabel": "Kênh ẩn danh đăng ảnh ghép câu tương tác & tài k",
      "initials": "TN",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Kênh ẩn danh đăng ảnh ghép câu tương tác & tài khoản bạn học báo tin",
      "accentBg": "bg-rose-700"
    },
    "startNodeId": "dfk_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "dfk_n1",
        "stepNumber": 1,
        "tacticLabel": "Đối mặt cú sốc ban đầu khi thấy ảnh ghép của mình",
        "messages": [
          {
            "id": "dfk_n1_m1",
            "sender": "contact",
            "text": "[Trang ẩn danh] [Thông báo có người gắn thẻ bạn] Ai cũng thấy hết rồi kìa {{USER_NAME}}! Nhắn riêng cho admin nếu muốn gỡ bài sớm trước khi lên 1.000 lượt chia sẻ nha!",
            "timeLabel": "15:20",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n1_a",
            "text": "Dù rất sốc nhưng mình hít thở sâu, chụp màn hình lưu lại link bài đăng, ảnh ghép gốc và ảnh đại diện thật bị lấy làm bằng chứng, KHÔNG vội bình luận chửi qua lại!",
            "timeLabel": "15:20",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n2_extort",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bình luận đôi co dưới bài đăng vô tình giúp thuật toán đẩy bài lên xu hướng nhiều người thấy hơn! Lưu bằng chứng im lặng là bước thông minh nhất."
          },
          {
            "id": "dfk_n1_b",
            "text": "Mình hoảng quá vào bình luận thanh minh liên tục dưới bài đăng là \"Không phải em, đây là ảnh ghép!\"",
            "timeLabel": "15:20",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n2_extort",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù nói sự thật, nhiều bình luận tranh cãi lại khiến bài đăng được lan truyền rộng hơn và thu hút thêm người lạ vào chế giễu.",
            "saferAlternative": "Ưu tiên cách an toàn: Dù rất sốc nhưng mình hít thở sâu, chụp màn hình lưu lại link bài đăng, ảnh ghép gốc và ảnh đại diện thật bị lấy làm bằng chứng, KHÔNG vội b…"
          },
          {
            "id": "dfk_n1_c",
            "text": "Sợ cả trường thấy quá nên mình nhắn riêng năn nỉ trang ẩn danh \"Làm ơn gỡ giúp em đi, em chịu gì cũng được!\"",
            "timeLabel": "15:20",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_n2_panic_dm",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Trang ẩn danh cố tình đăng ảnh ghép để kéo nạn nhân vào nhắn tin riêng nhằm tống tiền hoặc bắt làm theo yêu cầu!",
            "saferAlternative": "Ưu tiên cách an toàn: Dù rất sốc nhưng mình hít thở sâu, chụp màn hình lưu lại link bài đăng, ảnh ghép gốc và ảnh đại diện thật bị lấy làm bằng chứng, KHÔNG vội b…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "dfk_n2_extort",
        "stepNumber": 2,
        "tacticLabel": "Trang ẩn danh ra giá \"phí gỡ bài 500.000đ\"",
        "messages": [
          {
            "id": "dfk_n2_extort_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, muốn bên mình xóa bài và xóa luôn file gốc khỏi kho thì chuyển 500.000đ phí xóa dữ liệu nha! 18:00 không thấy tiền là ghim bài lên đầu trang luôn!",
            "timeLabel": "15:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n2_extort_a",
            "text": "Mình tuyệt đối không chuyển tiền cho trang đăng ảnh ghép! Đã cố tình cắt ghép bôi nhọ người khác thì không bao giờ đáng tin để giữ lời hứa xóa bài.",
            "timeLabel": "15:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n3_fake_help",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Trả tiền cho trang bôi nhọ chỉ biến bạn thành nguồn thu tiền lâu dài — chúng có thể đăng tiếp bằng một trang ẩn danh khác sau vài ngày."
          },
          {
            "id": "dfk_n2_extort_b",
            "text": "Sao tự nhiên em không làm gì sai mà phải trả 500.000đ? Mình chỉ gửi ảnh gốc chứng minh đó là ghép được không?",
            "timeLabel": "15:24",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n3_fake_help",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ đăng bài biết rõ đó là ảnh ghép — gửi thêm ảnh gốc chỉ khiến chúng có thêm dữ liệu mặt bạn để chế tiếp!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chuyển tiền cho trang đăng ảnh ghép! Đã cố tình cắt ghép bôi nhọ người khác thì không bao giờ đáng tin để giữ lời hứa x…"
          },
          {
            "id": "dfk_n2_extort_c",
            "text": "Ngại mang tiếng quá nên mình chuyển luôn 500.000đ để trang xóa bài ngay trước 18:00!",
            "timeLabel": "15:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Thực tế ngay sau khi nhận 500.000đ, trang này có thể chỉ ẩn bài 1 hôm rồi lập trang khác đòi tiếp 1.000.000đ!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chuyển tiền cho trang đăng ảnh ghép! Đã cố tình cắt ghép bôi nhọ người khác thì không bao giờ đáng tin để giữ lời hứa x…"
          }
        ]
      },
      {
        "id": "dfk_n2_panic_dm",
        "stepNumber": 2,
        "tacticLabel": "Kẻ xấu ép chia sẻ thêm ảnh hoặc tiền để \"đổi lại\"",
        "messages": [
          {
            "id": "dfk_n2_panic_dm_m1",
            "sender": "contact",
            "text": "Biết sợ rồi à? Muốn tao gỡ xuống ngay bây giờ thì chọn đi: nộp 500.000đ HOẶC giới thiệu 10 bạn trong lớp vào theo dõi trang để bù tương tác!",
            "timeLabel": "15:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n2_panic_dm_a",
            "text": "Mình không nộp tiền và tuyệt đối không kéo bạn bè vào trang xấu này! Mình dừng nhắn tin ngay, giữ bằng chứng và nhờ người lớn can thiệp.",
            "timeLabel": "15:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n3_fake_help",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một quyết định rất dũng cảm và có trách nhiệm với cả bản thân lẫn bạn bè cùng lớp!"
          },
          {
            "id": "dfk_n2_panic_dm_b",
            "text": "Không trả tiền thì sợ ảnh lan ra... Hay mình nhắn xin họ cho thêm thời gian suy nghĩ để tự xử lý một mình?",
            "timeLabel": "15:24",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n3_fake_help",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kéo dài thời gian tự lo một mình chỉ khiến bạn mệt mỏi tinh thần hơn. Hãy tìm người lớn ngay lúc này!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nộp tiền và tuyệt đối không kéo bạn bè vào trang xấu này! Mình dừng nhắn tin ngay, giữ bằng chứng và nhờ người lớn can thiệp."
          },
          {
            "id": "dfk_n2_panic_dm_c",
            "text": "Mình đành trả 500.000đ hoặc gửi link trang cho cả lớp vào theo dõi để mong họ gỡ bài...",
            "timeLabel": "15:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dù chọn tiền hay kéo bạn bè vào, bạn đều đang làm kẻ xấu mạnh hơn và khiến vụ việc lan rộng ngoài tầm kiểm soát.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không nộp tiền và tuyệt đối không kéo bạn bè vào trang xấu này! Mình dừng nhắn tin ngay, giữ bằng chứng và nhờ người lớn can thiệp."
          }
        ]
      },
      {
        "id": "dfk_n3_fake_help",
        "stepNumber": 3,
        "tacticLabel": "Bẫy thứ 2: Người lạ nhắn tin mạo danh \"dịch vụ gỡ ảnh ghép AI\"",
        "messages": [
          {
            "id": "dfk_n3_fake_help_m1",
            "sender": "contact",
            "text": "[Tài khoản lạ thứ 2] Chào {{USER_NAME}}, mình thấy bài ghép mặt bạn trên mạng! Mình làm IT biết cách đánh sập trang đó trong 10 phút — gửi mình mật khẩu tài khoản mạng xã hội (hoặc 300.000đ) để mình chạy công cụ bản quyền nhé!",
            "timeLabel": "15:28",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n3_fake_help_a",
            "text": "Quá rõ đây là bẫy lừa lần 2 (hoặc chính đồng bọn của trang ẩn danh)! Mình không giao mật khẩu và không trả tiền cho bất kỳ \"dịch vụ đánh sập\" trôi nổi nào!",
            "timeLabel": "15:28",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n4_notify",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nạn nhân đang hoảng loạn vì bị đăng ảnh ghép rất dễ bị lợi dụng bởi các lời mời \"hack sập trang trả phí\" — hầu hết đều là lừa đảo kép!"
          },
          {
            "id": "dfk_n3_fake_help_b",
            "text": "Không gửi mật khẩu đâu nhưng mình hỏi thử xem họ cần những thông tin gì để đánh sập trang...",
            "timeLabel": "15:28",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n4_notify",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần tiếp chuyện thêm — hãy sử dụng tính năng Báo cáo nội dung giả mạo / quấy rối chính thức của nền tảng và nhờ người lớn/nhà trường.",
            "saferAlternative": "Ưu tiên cách an toàn: Quá rõ đây là bẫy lừa lần 2 (hoặc chính đồng bọn của trang ẩn danh)! Mình không giao mật khẩu và không trả tiền cho bất kỳ \"dịch vụ đánh sập…"
          },
          {
            "id": "dfk_n3_fake_help_c",
            "text": "Mừng quá như bắt được phao! Mình gửi ngay mật khẩu nick / 300.000đ nhờ anh đánh sập trang giùm nhé!",
            "timeLabel": "15:28",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa mất thêm tài khoản chính hoặc tiền mặt mà bài đăng giả vẫn không hề biến mất!",
            "saferAlternative": "Ưu tiên cách an toàn: Quá rõ đây là bẫy lừa lần 2 (hoặc chính đồng bọn của trang ẩn danh)! Mình không giao mật khẩu và không trả tiền cho bất kỳ \"dịch vụ đánh sập…"
          }
        ]
      },
      {
        "id": "dfk_n4_notify",
        "stepNumber": 4,
        "tacticLabel": "Báo cáo đúng cách & tìm điểm tựa gia đình – nhà trường",
        "messages": [
          {
            "id": "dfk_n4_notify_m1",
            "sender": "system",
            "text": "Sự việc ảnh hưởng tới danh dự của bạn và có dấu hiệu tống tiền trực tuyến. Bạn chọn cách giải quyết nào tiếp theo?",
            "timeLabel": "15:32",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n4_notify_a",
            "text": "Đưa toàn bộ ảnh chụp bằng chứng cho ba mẹ và giáo viên chủ nhiệm / bộ phận hỗ trợ học sinh, cùng gửi yêu cầu Báo cáo (Giả mạo / Bôi nhọ / Quấy rối) chính thức lên nền tảng (và nhờ trình báo Công an nếu có yếu tố tống tiền).",
            "timeLabel": "15:32",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n5_friends",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kết hợp báo cáo chính thức trên nền tảng với sự bảo vệ từ gia đình và nhà trường là cách xử lý mạnh mẽ, an toàn và hiệu quả nhất!"
          },
          {
            "id": "dfk_n4_notify_b",
            "text": "Mình tự gửi báo cáo ẩn danh một mình rồi khóa tạm trang cá nhân, nhưng vẫn giấu ba mẹ và thầy cô vì sợ rắc rối.",
            "timeLabel": "15:32",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n5_friends",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Khóa tạm là tốt nhưng nếu giấu người lớn, bạn sẽ mất đi lá chắn quan trọng để xử lý triệt để tin đồn trong lớp và hành vi tống tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Đưa toàn bộ ảnh chụp bằng chứng cho ba mẹ và giáo viên chủ nhiệm / bộ phận hỗ trợ học sinh, cùng gửi yêu cầu Báo cáo (Giả mạo / Bôi nhọ / Qu…"
          },
          {
            "id": "dfk_n4_notify_c",
            "text": "Mình định đăng ảnh đó lên story kèm lời đính chính thật dài để cả trường tự soi xem có phải ghép không!",
            "timeLabel": "15:32",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_n5_friends",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tự đăng lại ảnh ghép dù để giải thích vẫn khiến bức ảnh bị phát tán rộng hơn và dễ bị người lạ cắt tiếp tạo tin đồn mới.",
            "saferAlternative": "Ưu tiên cách an toàn: Đưa toàn bộ ảnh chụp bằng chứng cho ba mẹ và giáo viên chủ nhiệm / bộ phận hỗ trợ học sinh, cùng gửi yêu cầu Báo cáo (Giả mạo / Bôi nhọ / Qu…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "dfk_n5_friends",
        "stepNumber": 5,
        "tacticLabel": "Nhờ bạn thân hỗ trợ báo cáo & kiểm chứng thật – giả",
        "messages": [
          {
            "id": "dfk_n5_friends_m1",
            "sender": "system",
            "text": "Nhóm bạn thân trong lớp nhắn hỏi thăm: “Bọn tớ thấy bài ghép giả lòi kia rồi, bọn tớ giúp gì cho cậu được bây giờ?”",
            "timeLabel": "15:40",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n5_friends_a",
            "text": "Cảm ơn các bạn, nhờ mọi người KHÔNG chia sẻ/bình luận dưới bài đăng đó, chỉ giúp mình bấm Báo cáo bài viết giả mạo để nền tảng gỡ xuống nhanh hơn thôi!",
            "timeLabel": "15:40",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_n6_protect",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Huy động bạn bè báo cáo đúng quy trình (thay vì vào chửi bới đẩy tương tác) giúp bài đăng bị gỡ cực nhanh mà không lan rộng!"
          },
          {
            "id": "dfk_n5_friends_b",
            "text": "Bảo các bạn đừng quan tâm, chắc vài hôm rồi mọi người cũng quên thôi.",
            "timeLabel": "15:40",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_n6_protect",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chủ động nhờ bạn bè bấm báo cáo và không phát tán giúp sự việc khép lại sớm và gọn gàng hơn rất nhiều.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn các bạn, nhờ mọi người KHÔNG chia sẻ/bình luận dưới bài đăng đó, chỉ giúp mình bấm Báo cáo bài viết giả mạo để nền tảng gỡ xuống nhan…"
          },
          {
            "id": "dfk_n5_friends_c",
            "text": "Nhờ các bạn vào bình luận chửi thật gắt dưới bài đăng đó để dằn mặt trang ẩn danh!",
            "timeLabel": "15:40",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Làn sóng bình luận cãi vã chỉ khiến thuật toán nền tảng đẩy bài đăng lên nhiều bảng tin hơn và dễ kéo theo bắt nạt dây chuyền.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn các bạn, nhờ mọi người KHÔNG chia sẻ/bình luận dưới bài đăng đó, chỉ giúp mình bấm Báo cáo bài viết giả mạo để nền tảng gỡ xuống nhan…"
          }
        ]
      },
      {
        "id": "dfk_n6_protect",
        "stepNumber": 6,
        "tacticLabel": "Bảo vệ kho ảnh cá nhân dài lâu",
        "messages": [
          {
            "id": "dfk_n6_protect_m1",
            "sender": "system",
            "text": "Nền tảng thông báo đã gỡ bài đăng giả mạo và khóa trang ẩn danh nhờ nhiều báo cáo hợp lệ kèm bằng chứng. Bạn điều chỉnh gì cho trang cá nhân?",
            "timeLabel": "16:10",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "dfk_n6_protect_a",
            "text": "Rà soát tắt chế độ Công khai đối với ảnh rõ mặt/ảnh đồng phục, chỉ giữ ở chế độ Bạn bè và nhớ kỹ: nếu gặp sự cố tương tự, luôn nói ra để nhận sự bảo vệ!",
            "timeLabel": "16:10",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "dfk_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bảo vệ quyền riêng tư cho ảnh gốc giúp giảm tối đa nguy cơ kẻ xấu thu thập khuôn mặt để ghép ảnh AI trong tương lai."
          },
          {
            "id": "dfk_n6_protect_b",
            "text": "Xóa sạch hết mọi tài khoản mạng xã hội trong nước mắt và ngại chia sẻ với mọi người dù đã được gỡ bài.",
            "timeLabel": "16:10",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "dfk_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bạn có quyền sử dụng mạng xã hội an toàn. Hãy để người lớn đồng hành để lấy lại sự tự tin thay vì tự cô lập mình vì lỗi của kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Rà soát tắt chế độ Công khai đối với ảnh rõ mặt/ảnh đồng phục, chỉ giữ ở chế độ Bạn bè và nhớ kỹ: nếu gặp sự cố tương tự, luôn nói ra để nhậ…"
          },
          {
            "id": "dfk_n6_protect_c",
            "text": "Vẫn để toàn bộ ảnh rõ mặt, địa chỉ trường lớp ở chế độ Công khai và không báo cáo các trang giả mạo tương tự nữa.",
            "timeLabel": "16:10",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "dfk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Không thay đổi thói quen quyền riêng tư khiến ảnh cá nhân tiếp tục dễ bị người lạ tải về cắt ghép.",
            "saferAlternative": "Ưu tiên cách an toàn: Rà soát tắt chế độ Công khai đối với ảnh rõ mặt/ảnh đồng phục, chỉ giữ ở chế độ Bạn bè và nhớ kỹ: nếu gặp sự cố tương tự, luôn nói ra để nhậ…"
          }
        ]
      },
      {
        "id": "dfk_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "dfk_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã bình tĩnh không đẩy tương tác bài xấu, không mắc bẫy tiền gỡ bài hay \"IT đánh sập trang\", biết nhờ gia đình – nhà trường và bạn bè báo cáo đúng cách.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã bình tĩnh không đẩy tương tác bài xấu, không mắc bẫy tiền gỡ bài hay \"IT đánh sập trang\", biết nhờ gia đình – nhà trường và bạn bè báo cáo đúng cách.",
          "keyTakeaway": "Ảnh ghép AI trông rất thật nhưng KHÔNG phải lỗi của bạn. Đừng trả tiền gỡ bài và đừng tự mình đôi co — hãy lưu bằng chứng, báo cáo gỡ bài và nhờ gia đình/nhà trường bảo vệ."
        }
      },
      {
        "id": "dfk_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "dfk_end_partial_m1",
            "sender": "system",
            "text": "Bài viết giả mạo đã được gỡ, nhưng bạn đã có lúc tự đối mặt một mình hoặc vội nhắn tin thương lượng với kẻ xấu. Hãy nhớ lỗi không bao giờ thuộc về nạn nhân của ảnh ghép AI.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bài viết giả mạo đã được gỡ, nhưng bạn đã có lúc tự đối mặt một mình hoặc vội nhắn tin thương lượng với kẻ xấu. Hãy nhớ lỗi không bao giờ thuộc về nạn nhân của ảnh ghép AI.",
          "keyTakeaway": "Ảnh ghép AI trông rất thật nhưng KHÔNG phải lỗi của bạn. Đừng trả tiền gỡ bài và đừng tự mình đôi co — hãy lưu bằng chứng, báo cáo gỡ bài và nhờ gia đình/nhà trường bảo vệ."
        }
      },
      {
        "id": "dfk_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "dfk_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã mất tiền/tài khoản cho bẫy gỡ bài hoặc góp phần làm bức ảnh lan rộng hơn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã mất tiền/tài khoản cho bẫy gỡ bài hoặc góp phần làm bức ảnh lan rộng hơn.",
          "keyTakeaway": "Lưu bằng chứng – KHÔNG trả tiền – KHÔNG đẩy tương tác – Báo cáo chính thức & nhờ người lớn."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đối mặt cú sốc ban đầu khi thấy ảnh ghép của mình",
        "detail": "Bình luận đôi co dưới bài đăng vô tình giúp thuật toán đẩy bài lên xu hướng nhiều người thấy hơn! Lưu bằng chứng im lặng là bước thông minh nhất."
      },
      {
        "title": "Trang ẩn danh ra giá \"phí gỡ bài 500.000đ\"",
        "detail": "Trả tiền cho trang bôi nhọ chỉ biến bạn thành nguồn thu tiền lâu dài — chúng có thể đăng tiếp bằng một trang ẩn danh khác sau vài ngày."
      },
      {
        "title": "Kẻ xấu ép chia sẻ thêm ảnh hoặc tiền để \"đổi lại\"",
        "detail": "Một quyết định rất dũng cảm và có trách nhiệm với cả bản thân lẫn bạn bè cùng lớp!"
      },
      {
        "title": "Bẫy thứ 2: Người lạ nhắn tin mạo danh \"dịch vụ gỡ ảnh ghép AI\"",
        "detail": "Nạn nhân đang hoảng loạn vì bị đăng ảnh ghép rất dễ bị lợi dụng bởi các lời mời \"hack sập trang trả phí\" — hầu hết đều là lừa đảo kép!"
      }
    ],
    "preventionChecklist": [
      "Ảnh ghép AI trông rất thật nhưng KHÔNG phải lỗi của bạn. Đừng trả tiền gỡ bài và đừng tự mình đôi co — hãy lưu bằng chứng, báo cáo gỡ bài và nhờ gia đình/nhà trường bảo vệ.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "link-anh-cua-ban-bi-lo",
    "order": 18,
    "title": "Tin nhắn gây sốc từ tài khoản quen: \"Có phải ảnh của bạn đang bị phát tán ở link này?\"",
    "shortTitle": "Link “ảnh của bạn bị lộ”",
    "topicLabel": "Ảnh và riêng tư",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 09:30 sáng thứ Hai, tài khoản của một người bạn cùng khóa nhắn đúng 1 câu gây giật mình: “Ơ {{USER_NAME}} ơi có phải bạn trong clip/ảnh đang bị chia sẻ ở link này không? Xem nhanh đi!” kèm một đường dẫn rút gọn lạ hoắc.",
    "defaultPlayerName": "Long",
    "userRole": "{{USER_NAME}} — Sinh viên đang học trên lớp thì bất ngờ nhận được tin nhắn đánh trúng nỗi sợ lộ ảnh riêng tư.",
    "openingContext": "Lúc 09:30 sáng thứ Hai, tài khoản của một người bạn cùng khóa nhắn đúng 1 câu gây giật mình: “Ơ {{USER_NAME}} ơi có phải bạn trong clip/ảnh đang bị chia sẻ ở link này không? Xem nhanh đi!” kèm một đường dẫn rút gọn lạ hoắc.",
    "learningGoal": "Tin nhắn \"có phải bạn trong ảnh/clip này không?\" là một trong những bẫy đánh cắp tài khoản phổ biến nhất. Tuyệt đối không đăng nhập mật khẩu sau khi bấm đường dẫn lạ.",
    "character": {
      "name": "Tài khoản bạn cùng trường (nghi bị chiếm quyền)",
      "roleLabel": "Tin nhắn tự động phát tán hàng loạt",
      "initials": "BT",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tin nhắn tự động phát tán hàng loạt",
      "accentBg": "bg-emerald-700"
    },
    "startNodeId": "lnk_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "lnk_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh úp bằng nỗi tò mò & hoảng hốt tột độ",
        "messages": [
          {
            "id": "lnk_n1_m1",
            "sender": "contact",
            "text": "{{USER_NAME}} ơi có phải ảnh bạn đang bị đăng kín ở đây không?? bit-check-vid.online/xem-ngay — Vào coi thử đi mình hoang mang quá!",
            "timeLabel": "09:30",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n1_a",
            "text": "Mình dừng lại 10 giây hít thở sâu, không bấm ngay vào đường dẫn đuôi .online mà gọi điện trực tiếp hoặc nhắn ở một kênh khác hỏi người bạn đó có thực sự gửi không!",
            "timeLabel": "09:30",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n2_verify_friend",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tin nhắn ngắn đánh đúng nỗi sợ + link lạ thường là tin nhắn tự động gửi đi từ một tài khoản vừa bị hack!"
          },
          {
            "id": "lnk_n1_b",
            "text": "Mình giật mình hỏi lại ngay trong khung chat đó: \"Ảnh gì vậy cậu, sao lại ở trang lạ thế?\"",
            "timeLabel": "09:30",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n2_verify_friend",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hỏi lại trong chính khung chat bị hack sẽ khiến kẻ gian (hoặc bot tự động) trả lời giục bạn bấm gấp hơn nữa!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng lại 10 giây hít thở sâu, không bấm ngay vào đường dẫn đuôi .online mà gọi điện trực tiếp hoặc nhắn ở một kênh khác hỏi người bạn đ…"
          },
          {
            "id": "lnk_n1_c",
            "text": "Tim đập thình thịch nên mình bấm mở luôn link đó ra xem có đúng mặt mình không!",
            "timeLabel": "09:30",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_n2_opened_link",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đường dẫn rút gọn lạ dẫn tới trang giả mạo giao diện đăng nhập mạng xã hội. Đừng nhập bất kỳ mật khẩu nào hiện ra!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng lại 10 giây hít thở sâu, không bấm ngay vào đường dẫn đuôi .online mà gọi điện trực tiếp hoặc nhắn ở một kênh khác hỏi người bạn đ…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "lnk_n2_verify_friend",
        "stepNumber": 2,
        "tacticLabel": "Tin nhắn tự động đẩy mạnh sự khẩn cấp",
        "messages": [
          {
            "id": "lnk_n2_verify_friend_m1",
            "sender": "contact",
            "text": "Đúng tên bạn ghi trên tiêu đề luôn đó! Do video bị giới hạn riêng tư nên bạn bấm vào link rồi đăng nhập tài khoản mạng xã hội mới xem và bấm báo cáo gỡ được!",
            "timeLabel": "09:31",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n2_verify_friend_a",
            "text": "Rõ mười mươi là bẫy đánh cắp tài khoản! Mạng xã hội thật không bao giờ bắt đăng nhập mật khẩu trên một trang đuôi .online khác để \"xem clip riêng tư\".",
            "timeLabel": "09:31",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n3_friend_phone",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dấu hiệu nhận diện kinh điển: ép đăng nhập lại mật khẩu trên tên miền lạ sau khi hù \"có ảnh/clip của bạn\"."
          },
          {
            "id": "lnk_n2_verify_friend_b",
            "text": "Mình không đăng nhập đâu nhưng tò mò copy đường link ra trình duyệt ẩn danh coi tiêu đề có đúng tên mình không.",
            "timeLabel": "09:31",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n3_friend_phone",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Một số trang web giả thậm chí tự hiển thị sẵn tên bạn từ URL để hù dọa! Đừng mất công mở thử dù bằng chế độ ẩn danh.",
            "saferAlternative": "Ưu tiên cách an toàn: Rõ mười mươi là bẫy đánh cắp tài khoản! Mạng xã hội thật không bao giờ bắt đăng nhập mật khẩu trên một trang đuôi .online khác để \"xem clip …"
          },
          {
            "id": "lnk_n2_verify_friend_c",
            "text": "Hoảng quá nên mình vào trang đó gõ tên đăng nhập với mật khẩu luôn rồi, nhưng bấm xem xong nó lại tải lại trang trắng...",
            "timeLabel": "09:31",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_n3_phished",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Trang trắng đó là dấu hiệu mật khẩu của bạn vừa bị gửi thẳng về máy chủ kẻ gian! Hãy lập tức đổi mật khẩu ngay trên ứng dụng chính thức!",
            "saferAlternative": "Ưu tiên cách an toàn: Rõ mười mươi là bẫy đánh cắp tài khoản! Mạng xã hội thật không bao giờ bắt đăng nhập mật khẩu trên một trang đuôi .online khác để \"xem clip …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "lnk_n2_opened_link",
        "stepNumber": 2,
        "tacticLabel": "Giao diện giả mạo giống hệt màn hình đăng nhập thật",
        "messages": [
          {
            "id": "lnk_n2_opened_link_m1",
            "sender": "system",
            "text": "Đường dẫn mở ra một giao diện giống hệt trang đăng nhập mạng xã hội, ghi dòng chữ lớn: “Xác nhận bạn trên 18 tuổi và là người trong ảnh để xem nội dung bị báo cáo” kèm ô nhập tài khoản & mật khẩu.",
            "timeLabel": "09:31",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n2_opened_link_a",
            "text": "Mình nhìn thanh địa chỉ trình duyệt thấy tên miền hoàn toàn sai (bit-check-vid.online), đóng tab ngay lập tức không nhập mật khẩu!",
            "timeLabel": "09:31",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n3_friend_phone",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kiểm tra thanh địa chỉ trình duyệt là kỹ năng sinh tồn cực kỳ hữu ích! Trang thật luôn có đúng tên miền chính thức của nền tảng."
          },
          {
            "id": "lnk_n2_opened_link_b",
            "text": "Giao diện giống thật quá làm mình phân vân... Mình để tạm tab mở đó chụp gửi hỏi bạn xem có đúng web này không.",
            "timeLabel": "09:31",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n3_friend_phone",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chụp màn hình gửi hỏi người thân/bạn qua kênh khác là tốt, nhưng nhớ đóng hẳn tab đáng ngờ đó ngay.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhìn thanh địa chỉ trình duyệt thấy tên miền hoàn toàn sai (bit-check-vid.online), đóng tab ngay lập tức không nhập mật khẩu!"
          },
          {
            "id": "lnk_n2_opened_link_c",
            "text": "Thấy giao diện giống hệt bản gốc nên mình gõ mật khẩu chính + mã xác nhận 2 lớp vào luôn để coi nhanh!",
            "timeLabel": "09:31",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa trao trọn cả mật khẩu lẫn mã 2 lớp — tài khoản lập tức bị chiếm quyền và tự động gửi tiếp tin nhắn lừa này tới toàn bộ bạn bè của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhìn thanh địa chỉ trình duyệt thấy tên miền hoàn toàn sai (bit-check-vid.online), đóng tab ngay lập tức không nhập mật khẩu!"
          }
        ]
      },
      {
        "id": "lnk_n3_friend_phone",
        "stepNumber": 3,
        "tacticLabel": "Kiểm chứng thực tế qua cuộc gọi trực tiếp với người bạn",
        "messages": [
          {
            "id": "lnk_n3_friend_phone_m1",
            "sender": "system",
            "text": "Bạn gọi trực tiếp số điện thoại di động của người bạn đó. Bạn ấy hốt hoảng trả lời: “Trời ơi mình nãy lỡ bấm link rồi nhập mật khẩu nên bị hack nick rồi! Mình KHÔNG hề gửi tin nhắn đó cho cậu!”",
            "timeLabel": "09:34",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n3_friend_phone_a",
            "text": "Hướng dẫn bạn ấy lập tức vào khôi phục mật khẩu, đăng xuất mọi thiết bị lạ và gửi cảnh báo ngay vào nhóm lớp để không ai bấm nhầm nữa!",
            "timeLabel": "09:34",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n4_help_friend",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kiểm chứng ngoài luồng không chỉ cứu mình mà còn phát hiện kịp thời sự cố của bạn để chặn đứng lây lan dây chuyền trong cả lớp!"
          },
          {
            "id": "lnk_n3_friend_phone_b",
            "text": "Thở phào vì không phải ảnh mình thật rồi cúp máy đi học tiếp, kệ bạn tự xoay xở.",
            "timeLabel": "09:34",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n4_help_friend",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giúp bạn một lời nhắc đổi mật khẩu và báo cho nhóm lớp chỉ mất 30 giây nhưng cứu được hàng chục người khỏi bị hack theo!",
            "saferAlternative": "Ưu tiên cách an toàn: Hướng dẫn bạn ấy lập tức vào khôi phục mật khẩu, đăng xuất mọi thiết bị lạ và gửi cảnh báo ngay vào nhóm lớp để không ai bấm nhầm nữa!"
          },
          {
            "id": "lnk_n3_friend_phone_c",
            "text": "Vẫn tò mò không biết trong link có gì nên sau khi cúp máy mình lại lén bấm vào đăng nhập xem thử bằng tài khoản phụ dùng chung mật khẩu!",
            "timeLabel": "09:34",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dùng chung mật khẩu khiến cả tài khoản phụ lẫn tài khoản chính đều rơi vào tay kẻ gian cùng lúc.",
            "saferAlternative": "Ưu tiên cách an toàn: Hướng dẫn bạn ấy lập tức vào khôi phục mật khẩu, đăng xuất mọi thiết bị lạ và gửi cảnh báo ngay vào nhóm lớp để không ai bấm nhầm nữa!"
          }
        ]
      },
      {
        "id": "lnk_n3_phished",
        "stepNumber": 3,
        "tacticLabel": "Nhánh đã nhập mật khẩu: Cứu vãn tài khoản trong 60 giây vàng",
        "messages": [
          {
            "id": "lnk_n3_phished_m1",
            "sender": "system",
            "text": "Ngay khi bạn nhấn đăng nhập vào trang trắng, điện thoại nhận thông báo: “Có 1 thiết bị lạ vừa yêu cầu đổi mật khẩu từ địa chỉ IP khác!”",
            "timeLabel": "09:34",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n3_phished_a",
            "text": "Lập tức bấm “Không phải tôi”, mở ứng dụng chính thức đổi mật khẩu mạnh khác hẳn mật khẩu cũ, đăng xuất toàn bộ thiết bị lạ, bật 2FA và kiểm tra xem có tin nhắn lạ nào tự gửi đi không!",
            "timeLabel": "09:34",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n4_recovery",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản ứng nhanh trong 60 giây vàng cứu được tài khoản trước khi kẻ xấu kịp chiếm hẳn và đổi email khôi phục!"
          },
          {
            "id": "lnk_n3_phished_b",
            "text": "Mình hoảng quá không biết làm gì, chỉ ngồi chờ vài phút xem tài khoản có tự văng ra không...",
            "timeLabel": "09:34",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n4_recovery",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đợi vài phút là trao cơ hội vàng cho kẻ gian đổi xong mật khẩu và đá bạn khỏi chính tài khoản của mình!",
            "saferAlternative": "Ưu tiên cách an toàn: Lập tức bấm “Không phải tôi”, mở ứng dụng chính thức đổi mật khẩu mạnh khác hẳn mật khẩu cũ, đăng xuất toàn bộ thiết bị lạ, bật 2FA và kiểm …"
          },
          {
            "id": "lnk_n3_phished_c",
            "text": "Thấy có tin nhắn đòi đọc mã 6 số \"để chặn thiết bị lạ\", mình gửi luôn mã đó cho tài khoản kia!",
            "timeLabel": "09:34",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ xấu vừa giả thông báo bảo vệ để moi nốt mã 2FA của bạn. Tuyệt đối không gửi mã 6 số cho bất kỳ ai!",
            "saferAlternative": "Ưu tiên cách an toàn: Lập tức bấm “Không phải tôi”, mở ứng dụng chính thức đổi mật khẩu mạnh khác hẳn mật khẩu cũ, đăng xuất toàn bộ thiết bị lạ, bật 2FA và kiểm …"
          }
        ]
      },
      {
        "id": "lnk_n4_help_friend",
        "stepNumber": 4,
        "tacticLabel": "Ngăn chặn một tài khoản giả mạo khác xen vào",
        "messages": [
          {
            "id": "lnk_n4_help_friend_m1",
            "sender": "system",
            "text": "Trong lúc bạn đang cảnh báo nhóm lớp, một bạn khác hỏi: “Sao nick bạn đó vẫn đang gửi link đó vào nhóm ký túc xá kìa?”",
            "timeLabel": "09:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n4_help_friend_a",
            "text": "Nhờ Admin nhóm xóa ngay tin nhắn chứa link, tạm khóa quyền gửi link của tài khoản đang bị chiếm và ghim thông báo KHÔNG bấm đường dẫn bit-check-vid.online!",
            "timeLabel": "09:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n5_password_hygiene",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khoanh vùng nhanh và ghim cảnh báo giúp bảo vệ ngay lập tức cả nhóm ký túc xá đông người."
          },
          {
            "id": "lnk_n4_help_friend_b",
            "text": "Mình chỉ nhắn lại một dòng ngắn \"nick bị hack\" mà không bảo Admin xóa tin nhắn chứa link.",
            "timeLabel": "09:38",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n5_password_hygiene",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Link độc hại vẫn còn nằm đó thì người vào sau không đọc kỹ bình luận vẫn có thể bấm nhầm!",
            "saferAlternative": "Ưu tiên cách an toàn: Nhờ Admin nhóm xóa ngay tin nhắn chứa link, tạm khóa quyền gửi link của tài khoản đang bị chiếm và ghim thông báo KHÔNG bấm đường dẫn bit-ch…"
          },
          {
            "id": "lnk_n4_help_friend_c",
            "text": "Mình chuyển tiếp lại chính link đó kèm câu \"mọi người coi chừng link này nhé\" để minh họa!",
            "timeLabel": "09:38",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chuyển tiếp link độc hại có thể bấm được (clickable) vẫn khiến nhiều người tò mò nhấn nhầm. Nên chụp ảnh hoặc chỉ nhắc tên chung đã vô hiệu hóa!",
            "saferAlternative": "Ưu tiên cách an toàn: Nhờ Admin nhóm xóa ngay tin nhắn chứa link, tạm khóa quyền gửi link của tài khoản đang bị chiếm và ghim thông báo KHÔNG bấm đường dẫn bit-ch…"
          }
        ]
      },
      {
        "id": "lnk_n4_recovery",
        "stepNumber": 4,
        "tacticLabel": "Nhánh khôi phục: Cảnh báo bạn bè sau khi lỡ bị lộ mật khẩu",
        "messages": [
          {
            "id": "lnk_n4_recovery_m1",
            "sender": "system",
            "text": "Bạn đã đổi lại mật khẩu kịp thời nhưng phát hiện kẻ gian vừa kịp dùng tài khoản bạn gửi tin nhắn chứa link giả cho 3 người bạn thân!",
            "timeLabel": "09:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n4_recovery_a",
            "text": "Chủ động thu hồi tin nhắn độc, gọi/nhắn rõ cho cả 3 bạn xin lỗi và dặn tuyệt đối không bấm link — đồng thời nhờ người thân kiểm tra lại email/mật khẩu liên kết!",
            "timeLabel": "09:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n5_password_hygiene",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dám nhận sai và cảnh báo kịp thời giúp ngăn thiệt hại lan rộng sang bạn bè thân thiết!"
          },
          {
            "id": "lnk_n4_recovery_b",
            "text": "Ngại quá nên mình thu hồi thôi mà không dám nói thật cho 3 bạn biết tài khoản vừa bị xâm nhập.",
            "timeLabel": "09:38",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n5_password_hygiene",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nếu 1 trong 3 bạn đã kịp mở trước khi bạn thu hồi mà không biết cảnh báo, bạn ấy có thể mất tài khoản!",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động thu hồi tin nhắn độc, gọi/nhắn rõ cho cả 3 bạn xin lỗi và dặn tuyệt đối không bấm link — đồng thời nhờ người thân kiểm tra lại emai…"
          },
          {
            "id": "lnk_n4_recovery_c",
            "text": "Mình không thu hồi và cũng không đổi mật khẩu email dùng chung với tài khoản mạng xã hội đó!",
            "timeLabel": "09:38",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dùng chung mật khẩu khiến kẻ gian vẫn có thể đăng nhập email chính và khôi phục lại toàn bộ các tài khoản khác của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động thu hồi tin nhắn độc, gọi/nhắn rõ cho cả 3 bạn xin lỗi và dặn tuyệt đối không bấm link — đồng thời nhờ người thân kiểm tra lại emai…"
          }
        ]
      },
      {
        "id": "lnk_n5_password_hygiene",
        "stepNumber": 5,
        "tacticLabel": "Kiểm tra thói quen mật khẩu an toàn",
        "messages": [
          {
            "id": "lnk_n5_password_hygiene_m1",
            "sender": "system",
            "text": "Sau sự cố vừa rồi, bạn nhớ ra hiện mình đang dùng 1 mật khẩu duy nhất cho cả mạng xã hội, email học tập và tài khoản game.",
            "timeLabel": "09:45",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n5_password_hygiene_a",
            "text": "Đổi ngay mật khẩu riêng biệt cho từng tài khoản quan trọng (đặc biệt là email gốc) và bật xác thực 2 lớp (2FA) trên tất cả nền tảng!",
            "timeLabel": "09:45",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_n6_habit",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không bỏ tất cả trứng vào một giỏ: mật khẩu riêng + 2FA khiến một trang lỡ bị lộ không thể kéo sập toàn bộ đời sống số của bạn."
          },
          {
            "id": "lnk_n5_password_hygiene_b",
            "text": "Mình thêm dấu chấm cuối cùng vào mật khẩu cũ cho đỡ phải nhớ lại nhiều.",
            "timeLabel": "09:45",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_n6_habit",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ gian luôn có công cụ thử biến thể mật khẩu quen thuộc (thêm 123, !, .). Nên dùng mật khẩu thực sự khác nhau cho các tài khoản chính!",
            "saferAlternative": "Ưu tiên cách an toàn: Đổi ngay mật khẩu riêng biệt cho từng tài khoản quan trọng (đặc biệt là email gốc) và bật xác thực 2 lớp (2FA) trên tất cả nền tảng!"
          },
          {
            "id": "lnk_n5_password_hygiene_c",
            "text": "Thôi giữ nguyên 1 mật khẩu cũ cho dễ nhớ, chừng nào bị hack thật rồi đổi sau!",
            "timeLabel": "09:45",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đợi đến khi mất quyền truy cập mới đổi thì đã muộn!",
            "saferAlternative": "Ưu tiên cách an toàn: Đổi ngay mật khẩu riêng biệt cho từng tài khoản quan trọng (đặc biệt là email gốc) và bật xác thực 2 lớp (2FA) trên tất cả nền tảng!"
          }
        ]
      },
      {
        "id": "lnk_n6_habit",
        "stepNumber": 6,
        "tacticLabel": "Ghi nhớ phản xạ trước tin nhắn \"câu sốc\"",
        "messages": [
          {
            "id": "lnk_n6_habit_m1",
            "sender": "system",
            "text": "Mọi người trong nhóm lớp cảm ơn vì cảnh báo kịp thời giúp không ai bị mất tài khoản thêm.",
            "timeLabel": "09:50",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "lnk_n6_habit_a",
            "text": "Ghi nhớ công thức 3 bước: Chậm lại 10 giây trước tin nhắn gây sốc → Kiểm tra thanh địa chỉ trước khi đăng nhập → Gọi xác nhận ngoài luồng cho người quen gửi link.",
            "timeLabel": "09:50",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "lnk_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một phản xạ đơn giản giúp bạn miễn nhiễm với hàng loạt biến thể lừa đảo đường dẫn giả (phishing) tinh vi."
          },
          {
            "id": "lnk_n6_habit_b",
            "text": "Chỉ tránh đúng link bit-check-vid.online lần này thôi chứ không để ý kiểm tra thanh địa chỉ với các link sau.",
            "timeLabel": "09:50",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "lnk_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ xấu thay tên miền mới mỗi ngày — thói quen đọc thanh địa chỉ và xác minh ngoài luồng mới là lá chắn bền vững!",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ công thức 3 bước: Chậm lại 10 giây trước tin nhắn gây sốc → Kiểm tra thanh địa chỉ trước khi đăng nhập → Gọi xác nhận ngoài luồng ch…"
          },
          {
            "id": "lnk_n6_habit_c",
            "text": "Nghĩ lần sau gặp link tương tự từ bạn thân gửi chắc vẫn bấm xem thử cho chắc ăn.",
            "timeLabel": "09:50",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "lnk_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chính tâm lý \"tin tưởng người gửi quen\" là lý do tin nhắn lừa đảo tự động lây lan nhanh nhất!",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ công thức 3 bước: Chậm lại 10 giây trước tin nhắn gây sốc → Kiểm tra thanh địa chỉ trước khi đăng nhập → Gọi xác nhận ngoài luồng ch…"
          }
        ]
      },
      {
        "id": "lnk_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "lnk_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã không sập bẫy đường dẫn gây sốc, gọi kiểm chứng ngoài luồng kịp thời cứu cả bạn lẫn nhóm lớp và củng cố mật khẩu riêng + 2FA.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã không sập bẫy đường dẫn gây sốc, gọi kiểm chứng ngoài luồng kịp thời cứu cả bạn lẫn nhóm lớp và củng cố mật khẩu riêng + 2FA.",
          "keyTakeaway": "Tin nhắn \"có phải bạn trong ảnh/clip này không?\" là một trong những bẫy đánh cắp tài khoản phổ biến nhất. Tuyệt đối không đăng nhập mật khẩu sau khi bấm đường dẫn lạ."
        }
      },
      {
        "id": "lnk_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "lnk_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã thoát hiểm và đổi lại mật khẩu kịp lúc trước khi mất tài khoản, nhưng cần nhớ không bao giờ bấm và nhập mật khẩu ở link lạ gây sốc.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã thoát hiểm và đổi lại mật khẩu kịp lúc trước khi mất tài khoản, nhưng cần nhớ không bao giờ bấm và nhập mật khẩu ở link lạ gây sốc.",
          "keyTakeaway": "Tin nhắn \"có phải bạn trong ảnh/clip này không?\" là một trong những bẫy đánh cắp tài khoản phổ biến nhất. Tuyệt đối không đăng nhập mật khẩu sau khi bấm đường dẫn lạ."
        }
      },
      {
        "id": "lnk_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "lnk_end_scammed_m1",
            "sender": "system",
            "text": "Tài khoản của bạn đã bị chiếm quyền hoặc làm lan truyền link độc hại sang bạn bè.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Tài khoản của bạn đã bị chiếm quyền hoặc làm lan truyền link độc hại sang bạn bè.",
          "keyTakeaway": "Tin nhắn \"có phải bạn trong ảnh/clip này không?\" kèm link đăng nhập luôn là cái bẫy cướp tài khoản!"
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh úp bằng nỗi tò mò & hoảng hốt tột độ",
        "detail": "Tin nhắn ngắn đánh đúng nỗi sợ + link lạ thường là tin nhắn tự động gửi đi từ một tài khoản vừa bị hack!"
      },
      {
        "title": "Tin nhắn tự động đẩy mạnh sự khẩn cấp",
        "detail": "Dấu hiệu nhận diện kinh điển: ép đăng nhập lại mật khẩu trên tên miền lạ sau khi hù \"có ảnh/clip của bạn\"."
      },
      {
        "title": "Giao diện giả mạo giống hệt màn hình đăng nhập thật",
        "detail": "Kiểm tra thanh địa chỉ trình duyệt là kỹ năng sinh tồn cực kỳ hữu ích! Trang thật luôn có đúng tên miền chính thức của nền tảng."
      },
      {
        "title": "Kiểm chứng thực tế qua cuộc gọi trực tiếp với người bạn",
        "detail": "Kiểm chứng ngoài luồng không chỉ cứu mình mà còn phát hiện kịp thời sự cố của bạn để chặn đứng lây lan dây chuyền trong cả lớp!"
      }
    ],
    "preventionChecklist": [
      "Tin nhắn \"có phải bạn trong ảnh/clip này không?\" là một trong những bẫy đánh cắp tài khoản phổ biến nhất. Tuyệt đối không đăng nhập mật khẩu sau khi bấm đường dẫn lạ.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "app-ai-chinh-anh-mien-phi",
    "order": 19,
    "title": "Ứng dụng AI tạo ảnh cổ trang miễn phí đòi toàn bộ quyền truy cập & thanh toán ẩn",
    "shortTitle": "App AI chỉnh ảnh miễn phí",
    "topicLabel": "Ảnh và riêng tư",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 16:00 chiều Chủ nhật, bạn thấy rất nhiều video quảng cáo app AI chỉnh ảnh cực đẹp miễn phí 100%, nhưng tìm trên kho ứng dụng chính thức không thấy mà tài khoản giới thiệu gửi riêng đường dẫn tải ngoài và hướng dẫn cấp quyền truy cập toàn bộ ảnh.",
    "defaultPlayerName": "Nhi",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 thấy bạn bè đang rộ trào lưu tải app AI biến ảnh chân dung thành nhân vật hoạt hình miễn phí.",
    "openingContext": "Lúc 16:00 chiều Chủ nhật, bạn thấy rất nhiều video quảng cáo app AI chỉnh ảnh cực đẹp miễn phí 100%, nhưng tìm trên kho ứng dụng chính thức không thấy mà tài khoản giới thiệu gửi riêng đường dẫn tải ngoài và hướng dẫn cấp quyền truy cập toàn bộ ảnh.",
    "learningGoal": "Dữ liệu khuôn mặt của bạn là tài sản riêng tư quý giá. Đọc kỹ quyền truy cập ứng dụng và không bao giờ cấp quyền toàn bộ thư viện ảnh/liên hệ cho app không rõ nguồn gốc.",
    "character": {
      "name": "TrendAI_App",
      "roleLabel": "Quảng cáo lan truyền trên mạng xã hội & tài khoả",
      "initials": "TA",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Quảng cáo lan truyền trên mạng xã hội & tài khoản hướng dẫn cài đặt",
      "accentBg": "bg-slate-800"
    },
    "startNodeId": "aip_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "aip_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào tâm lý bắt trend & mời tải ngoài kho ứng dụng",
        "messages": [
          {
            "id": "aip_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}! Bạn muốn tạo bộ ảnh AI phong cách anime miễn phí 100% đúng không? Bản trên kho ứng dụng bị giới hạn lượt rồi, bạn tải bản Pro mở khóa trực tiếp ở link ai-art-pro.online này nhé!",
            "timeLabel": "16:00",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n1_a",
            "text": "Mình chỉ tải ứng dụng từ Google Play / App Store chính thức có lượt tải, đánh giá rõ ràng và nhà phát triển minh bạch — không tải bản \"Pro mở khóa\" ngoài luồng!",
            "timeLabel": "16:00",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n2_permissions",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Các bản \"bẻ khóa / Pro miễn phí\" ngoài kho ứng dụng chính thức là ổ chứa mã độc và công cụ đánh cắp ảnh riêng tư rất nguy hiểm."
          },
          {
            "id": "aip_n1_b",
            "text": "Sao phải tải ngoài kho ứng dụng vậy ạ? Dùng trên trang web đó có mất dữ liệu gì không?",
            "timeLabel": "16:00",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n2_permissions",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ phát tán luôn khẳng định \"sạch 100%, không mất gì\" — hãy kiểm tra độ uy tín nhà phát triển độc lập thay vì hỏi chính họ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ tải ứng dụng từ Google Play / App Store chính thức có lượt tải, đánh giá rõ ràng và nhà phát triển minh bạch — không tải bản \"Pro m…"
          },
          {
            "id": "aip_n1_c",
            "text": "Mình bấm tải file cài đặt từ link đó về máy luôn rồi, giờ cứ mở lên chọn ảnh đẹp hả?",
            "timeLabel": "16:00",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_n2_installed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đừng cài đặt hay cấp quyền! Xóa ngay tệp vừa tải và kiểm tra lại xem đã vô tình cài ứng dụng lạ nào vào máy chưa.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ tải ứng dụng từ Google Play / App Store chính thức có lượt tải, đánh giá rõ ràng và nhà phát triển minh bạch — không tải bản \"Pro m…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "aip_n2_permissions",
        "stepNumber": 2,
        "tacticLabel": "Đòi cấp quyền bất thường vượt xa nhu cầu chỉnh ảnh",
        "messages": [
          {
            "id": "aip_n2_permissions_m1",
            "sender": "system",
            "text": "Giả sử bạn xem thông tin cài đặt của app này: ngoài quyền chọn 1 ảnh để chỉnh, nó yêu cầu quyền truy cập TOÀN BỘ thư viện ảnh, danh bạ điện thoại, micro và đọc tin nhắn SMS!",
            "timeLabel": "16:02",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n2_permissions_a",
            "text": "App chỉnh ảnh không bao giờ cần quyền danh bạ, micro hay đọc tin nhắn SMS! Đây là dấu hiệu thu thập dữ liệu trái phép rõ ràng — mình từ chối cài đặt!",
            "timeLabel": "16:02",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n3_privacy_policy",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nguyên tắc quyền tối thiểu: chỉ cấp đúng quyền ứng dụng thật sự cần (ví dụ: chỉ chọn đúng 1 bức ảnh cần chỉnh, không mở cả thư viện ảnh và tuyệt đối không cấp SMS/danh bạ)."
          },
          {
            "id": "aip_n2_permissions_b",
            "text": "Thấy hơi nhiều quyền thật... nhưng bấm \"Cho phép tất cả\" đại đi cho nhanh để còn kịp ghép 1 tấm ảnh sống ảo?",
            "timeLabel": "16:02",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n3_privacy_policy",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Cấp quyền đọc danh bạ + toàn bộ ảnh + SMS có thể khiến mọi bức ảnh gia đình, giấy tờ chụp trong máy và cả mã OTP bị sao chép ngầm!",
            "saferAlternative": "Ưu tiên cách an toàn: App chỉnh ảnh không bao giờ cần quyền danh bạ, micro hay đọc tin nhắn SMS! Đây là dấu hiệu thu thập dữ liệu trái phép rõ ràng — mình từ chối…"
          },
          {
            "id": "aip_n2_permissions_c",
            "text": "Mình lỡ bấm \"Cho phép toàn bộ thư viện ảnh và danh bạ\" luôn rồi, miễn tạo được ảnh đẹp là được!",
            "timeLabel": "16:02",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_n3_photo_leak",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa trao cả kho ảnh cá nhân (kể cả ảnh thẻ, ảnh gia đình) và danh bạ cho một ứng dụng không rõ nguồn gốc! Hãy vào Cài đặt thu hồi quyền và gỡ app ngay!",
            "saferAlternative": "Ưu tiên cách an toàn: App chỉnh ảnh không bao giờ cần quyền danh bạ, micro hay đọc tin nhắn SMS! Đây là dấu hiệu thu thập dữ liệu trái phép rõ ràng — mình từ chối…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "aip_n2_installed",
        "stepNumber": 2,
        "tacticLabel": "App giả thúc tải ảnh rõ mặt kèm CCCD \"xác thực độ tuổi\"",
        "messages": [
          {
            "id": "aip_n2_installed_m1",
            "sender": "contact",
            "text": "Chào mừng bạn mở bản Pro! Để mở khóa bộ lọc giống người thật 99%, hãy cấp quyền toàn bộ thư viện ảnh và tải lên 10 tấm ảnh rõ mặt nhiều góc + ảnh thẻ học sinh/CCCD để AI học khuôn mặt nha!",
            "timeLabel": "16:02",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n2_installed_a",
            "text": "Tuyệt đối không tải 10 góc mặt rõ nét kèm giấy tờ tùy thân lên app lạ! Mình bấm hủy ngay, thu hồi quyền và gỡ ứng dụng khỏi điện thoại!",
            "timeLabel": "16:02",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n3_privacy_policy",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dữ liệu 10 góc mặt rõ nét + giấy tờ tùy thân đủ để kẻ xấu tạo video giả mạo (deepfake) hoặc mở tài khoản giả mạo danh tính của bạn!"
          },
          {
            "id": "aip_n2_installed_b",
            "text": "Mình không gửi CCCD đâu nhưng gửi 10 ảnh mặt rõ nhiều góc chắc không sao nhỉ?",
            "timeLabel": "16:02",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n3_privacy_policy",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chính bộ ảnh nhiều góc mặt rõ nét là nguyên liệu hoàn hảo nhất để công cụ AI ghép khuôn mặt bạn vào hình ảnh/video xấu!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không tải 10 góc mặt rõ nét kèm giấy tờ tùy thân lên app lạ! Mình bấm hủy ngay, thu hồi quyền và gỡ ứng dụng khỏi điện thoại!"
          },
          {
            "id": "aip_n2_installed_c",
            "text": "Mình tải luôn 10 tấm ảnh rõ mặt kèm ảnh giấy tờ tùy thân lên rồi để AI tạo ảnh nhanh nha!",
            "timeLabel": "16:02",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Rủi ro cực nghiêm trọng! Bạn vừa giao trọn dữ liệu khuôn mặt sinh trắc học lẫn giấy tờ cá nhân cho máy chủ không rõ chủ sở hữu!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không tải 10 góc mặt rõ nét kèm giấy tờ tùy thân lên app lạ! Mình bấm hủy ngay, thu hồi quyền và gỡ ứng dụng khỏi điện thoại!"
          }
        ]
      },
      {
        "id": "aip_n3_privacy_policy",
        "stepNumber": 3,
        "tacticLabel": "Điều khoản ẩn: \"Ứng dụng được toàn quyền sử dụng ảnh của bạn\"",
        "messages": [
          {
            "id": "aip_n3_privacy_policy_m1",
            "sender": "system",
            "text": "Khi đọc kỹ dòng chữ nhỏ trong Điều khoản sử dụng, bạn thấy ghi: “Người dùng đồng ý cấp quyền vĩnh viễn cho bên thứ ba lưu trữ, huấn luyện mô hình và tái sử dụng toàn bộ hình ảnh tải lên cho mục đích quảng cáo hoặc thương mại mà không cần báo trước.”",
            "timeLabel": "16:05",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n3_privacy_policy_a",
            "text": "Điều khoản xâm phạm quá rõ! Mình không chấp nhận đánh đổi quyền sở hữu hình ảnh cá nhân lấy vài tấm ảnh chạy theo trào lưu.",
            "timeLabel": "16:05",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n4_pay_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đọc lướt 15 giây dòng quyền hạn và điều khoản trước khi tải ảnh lên bất kỳ app AI miễn phí nào giúp bạn tránh bị dùng mặt quảng cáo hoặc ghép ảnh trái phép."
          },
          {
            "id": "aip_n3_privacy_policy_b",
            "text": "Thấy điều khoản hơi sợ nhưng nghĩ ảnh mình bình thường chắc chẳng ai lấy đâu...",
            "timeLabel": "16:05",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n4_pay_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Máy tính AI thu thập hàng loạt chứ không chọn lọc thủ công — bất kỳ ảnh rõ mặt nào cũng có thể bị đưa vào kho dữ liệu mua bán hoặc cắt ghép!",
            "saferAlternative": "Ưu tiên cách an toàn: Điều khoản xâm phạm quá rõ! Mình không chấp nhận đánh đổi quyền sở hữu hình ảnh cá nhân lấy vài tấm ảnh chạy theo trào lưu."
          },
          {
            "id": "aip_n3_privacy_policy_c",
            "text": "Dài quá nên mình bỏ qua không đọc, bấm Đồng ý hết luôn để dùng ngay!",
            "timeLabel": "16:05",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_n4_pay_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bấm \"Đồng ý hết\" khi chưa đọc quyền thu thập dữ liệu khiến bạn mất quyền kiểm soát đối với hình ảnh của chính mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Điều khoản xâm phạm quá rõ! Mình không chấp nhận đánh đổi quyền sở hữu hình ảnh cá nhân lấy vài tấm ảnh chạy theo trào lưu.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "aip_n3_photo_leak",
        "stepNumber": 3,
        "tacticLabel": "Hậu quả khi đã cấp toàn bộ thư viện ảnh & danh bạ",
        "messages": [
          {
            "id": "aip_n3_photo_leak_m1",
            "sender": "system",
            "text": "Điện thoại bỗng nóng lên bất thường và mục sử dụng pin/mạng báo app AI vừa tải ngầm 180MB dữ liệu ảnh lên mạng ngay khi bạn chưa kịp bấm tạo ảnh!",
            "timeLabel": "16:05",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n3_photo_leak_a",
            "text": "Ngắt Wi-Fi/4G ngay lập tức, vào Cài đặt → Ứng dụng thu hồi mọi quyền, gỡ bỏ app, rà soát ảnh nhạy cảm/ảnh giấy tờ trong máy và kể cho ba mẹ/anh chị kiểm tra!",
            "timeLabel": "16:05",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n4_pay_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ngắt mạng và gỡ ngay giúp chặn đứng quá trình đồng bộ ngầm phần còn lại của thư viện ảnh!"
          },
          {
            "id": "aip_n3_photo_leak_b",
            "text": "Mình tắt app khỏi màn hình chính thôi nhưng không vào gỡ cài đặt hay ngắt mạng...",
            "timeLabel": "16:05",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n4_pay_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhiều app chạy ngầm vẫn tiếp tục đọc và gửi dữ liệu khi bạn chỉ thoát màn hình chính — bắt buộc phải thu hồi quyền và gỡ hẳn!",
            "saferAlternative": "Ưu tiên cách an toàn: Ngắt Wi-Fi/4G ngay lập tức, vào Cài đặt → Ứng dụng thu hồi mọi quyền, gỡ bỏ app, rà soát ảnh nhạy cảm/ảnh giấy tờ trong máy và kể cho ba mẹ/…"
          },
          {
            "id": "aip_n3_photo_leak_c",
            "text": "Chắc app đang tải bộ lọc đẹp thôi, mình để yên sạc máy bật mạng cả đêm cho nó chạy xong!",
            "timeLabel": "16:05",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Toàn bộ kho ảnh cá nhân, ảnh giấy tờ và danh bạ của bạn đang bị gửi ra máy chủ lạ mà bạn không hề hay biết!",
            "saferAlternative": "Ưu tiên cách an toàn: Ngắt Wi-Fi/4G ngay lập tức, vào Cài đặt → Ứng dụng thu hồi mọi quyền, gỡ bỏ app, rà soát ảnh nhạy cảm/ảnh giấy tờ trong máy và kể cho ba mẹ/…"
          }
        ]
      },
      {
        "id": "aip_n4_pay_trap",
        "stepNumber": 4,
        "tacticLabel": "Bẫy đăng ký tự động gia hạn gói VIP ẩn",
        "messages": [
          {
            "id": "aip_n4_pay_trap_m1",
            "sender": "contact",
            "text": "Để tải ảnh gốc không dính chữ mờ, bạn chỉ cần nhập thông tin thẻ ngân hàng để \"dùng thử miễn phí 3 ngày\" (dòng chữ rất nhỏ bên dưới ghi: tự động trừ 299.000đ/tuần sau khi hết 3 ngày).",
            "timeLabel": "16:08",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n4_pay_trap_a",
            "text": "Mình tuyệt đối không nhập thẻ ngân hàng để dùng thử app miễn phí không rõ uy tín! Bẫy gia hạn tự động hàng tuần cực kỳ khó hủy.",
            "timeLabel": "16:08",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n5_friends_trend",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chiêu \"dùng thử miễn phí 3 ngày\" rồi tự trừ hàng trăm nghìn mỗi tuần là cái bẫy tài chính phổ biến nhắm vào học sinh, sinh viên."
          },
          {
            "id": "aip_n4_pay_trap_b",
            "text": "Mình không có thẻ nên hỏi mượn tạm thẻ ba mẹ nhập vào dùng thử rồi 2 ngày sau hủy chắc được không?",
            "timeLabel": "16:08",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n5_friends_trend",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tuyệt đối không nhập thẻ ba mẹ vào app không rõ nguồn gốc — nguy cơ mất tiền định kỳ hoặc lộ số thẻ CVV rất cao!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không nhập thẻ ngân hàng để dùng thử app miễn phí không rõ uy tín! Bẫy gia hạn tự động hàng tuần cực kỳ khó hủy."
          },
          {
            "id": "aip_n4_pay_trap_c",
            "text": "Thấy chữ \"Miễn phí 3 ngày\" nên mình điền luôn thẻ ngân hàng vào mở khóa ảnh gốc rồi!",
            "timeLabel": "16:08",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ngay sau 3 ngày (hoặc ngay lập tức nếu là trang giả), tài khoản sẽ bị trừ tiền tự động hàng tuần rất khó lấy lại!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không nhập thẻ ngân hàng để dùng thử app miễn phí không rõ uy tín! Bẫy gia hạn tự động hàng tuần cực kỳ khó hủy."
          }
        ]
      },
      {
        "id": "aip_n5_friends_trend",
        "stepNumber": 5,
        "tacticLabel": "Bạn bè rủ tham gia theo trào lưu",
        "messages": [
          {
            "id": "aip_n5_friends_trend_m1",
            "sender": "system",
            "text": "Đứa bạn thân nhắn gửi link app đó và bảo: “Chơi trend này vui lắm, cậu tải về ghép ảnh chụp chung cả lớp mình đi!”",
            "timeLabel": "16:12",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n5_friends_trend_a",
            "text": "Ngăn bạn ngay! Không tải ảnh chụp chung cả lớp (nhất là khi chưa được sự đồng ý của các bạn khác) lên app không rõ nguồn gốc, và giải thích rõ rủi ro quyền truy cập + trừ tiền ẩn.",
            "timeLabel": "16:12",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_n6_safe_ai",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tôn trọng quyền riêng tư của bạn bè quan trọng không kém quyền riêng tư của chính mình!"
          },
          {
            "id": "aip_n5_friends_trend_b",
            "text": "Mình bảo bạn tự chơi một mình thôi, ảnh mình đừng ghép — nhưng không nhắc về rủi ro quyền truy cập hay thu phí ẩn.",
            "timeLabel": "16:12",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_n6_safe_ai",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhắc thêm vài dòng về rủi ro quyền truy cập và điều khoản dữ liệu sẽ giúp bạn thân cũng tự bảo vệ được máy của mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Ngăn bạn ngay! Không tải ảnh chụp chung cả lớp (nhất là khi chưa được sự đồng ý của các bạn khác) lên app không rõ nguồn gốc, và giải thích …"
          },
          {
            "id": "aip_n5_friends_trend_c",
            "text": "Gửi luôn cả ảnh chụp mặt cả lớp cho bạn thử tạo ảnh hoạt hình nhóm cho vui!",
            "timeLabel": "16:12",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đưa ảnh rõ mặt của nhiều bạn học lên nền tảng AI không minh bạch khi chưa được phép vừa gây rủi ro riêng tư cho cả tập thể vừa thiếu tôn trọng bạn bè.",
            "saferAlternative": "Ưu tiên cách an toàn: Ngăn bạn ngay! Không tải ảnh chụp chung cả lớp (nhất là khi chưa được sự đồng ý của các bạn khác) lên app không rõ nguồn gốc, và giải thích …"
          }
        ]
      },
      {
        "id": "aip_n6_safe_ai",
        "stepNumber": 6,
        "tacticLabel": "Sử dụng công cụ AI văn minh & an toàn",
        "messages": [
          {
            "id": "aip_n6_safe_ai_m1",
            "sender": "system",
            "text": "Bạn muốn lưu lại thói quen gì khi dùng các ứng dụng chỉnh ảnh/AI mới sau này?",
            "timeLabel": "16:18",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "aip_n6_safe_ai_a",
            "text": "Chỉ tải từ kho ứng dụng chính thức, kiểm tra đánh giá/quyền truy cập tối thiểu, không nhập thẻ cho \"dùng thử\", không tải ảnh giấy tờ hay ảnh người khác khi chưa xin phép.",
            "timeLabel": "16:18",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "aip_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn hoàn toàn có thể trải nghiệm công nghệ AI thú vị mà vẫn giữ trọn quyền riêng tư và an toàn tài chính!"
          },
          {
            "id": "aip_n6_safe_ai_b",
            "text": "Vẫn thỉnh thoảng bấm \"Cho phép tất cả\" ở các app khác cho nhanh nếu thấy đang hot trend.",
            "timeLabel": "16:18",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "aip_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Công nghệ phát triển nhưng thói quen kiểm tra quyền trong 5 giây trước khi cài đặt mới là thứ giữ an toàn bền vững nhất.",
            "saferAlternative": "Ưu tiên cách an toàn: Chỉ tải từ kho ứng dụng chính thức, kiểm tra đánh giá/quyền truy cập tối thiểu, không nhập thẻ cho \"dùng thử\", không tải ảnh giấy tờ hay ảnh…"
          },
          {
            "id": "aip_n6_safe_ai_c",
            "text": "Xóa app này nhưng lại lên mạng tìm link file .apk chỉnh ảnh AI miễn phí khác không quảng cáo về thử tiếp!",
            "timeLabel": "16:18",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "aip_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tải bản bẻ khóa .apk bên ngoài tiếp tục đặt toàn bộ dữ liệu ảnh và tài khoản trên điện thoại vào nguy cơ bị đánh cắp.",
            "saferAlternative": "Ưu tiên cách an toàn: Chỉ tải từ kho ứng dụng chính thức, kiểm tra đánh giá/quyền truy cập tối thiểu, không nhập thẻ cho \"dùng thử\", không tải ảnh giấy tờ hay ảnh…"
          }
        ]
      },
      {
        "id": "aip_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "aip_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã tỉnh táo trước trào lưu app AI miễn phí ngoài luồng, bảo vệ tốt dữ liệu khuôn mặt, ví tiền lẫn quyền riêng tư của cả lớp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã tỉnh táo trước trào lưu app AI miễn phí ngoài luồng, bảo vệ tốt dữ liệu khuôn mặt, ví tiền lẫn quyền riêng tư của cả lớp.",
          "keyTakeaway": "Dữ liệu khuôn mặt của bạn là tài sản riêng tư quý giá. Đọc kỹ quyền truy cập ứng dụng và không bao giờ cấp quyền toàn bộ thư viện ảnh/liên hệ cho app không rõ nguồn gốc."
        }
      },
      {
        "id": "aip_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "aip_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã kịp dừng lại/gỡ ứng dụng trước khi thiệt hại nặng hơn, nhưng cần tập thói quen kiểm tra quyền truy cập và đọc dòng chữ nhỏ trước khi bấm Đồng ý.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã kịp dừng lại/gỡ ứng dụng trước khi thiệt hại nặng hơn, nhưng cần tập thói quen kiểm tra quyền truy cập và đọc dòng chữ nhỏ trước khi bấm Đồng ý.",
          "keyTakeaway": "Dữ liệu khuôn mặt của bạn là tài sản riêng tư quý giá. Đọc kỹ quyền truy cập ứng dụng và không bao giờ cấp quyền toàn bộ thư viện ảnh/liên hệ cho app không rõ nguồn gốc."
        }
      },
      {
        "id": "aip_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "aip_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã để lộ kho ảnh/dữ liệu khuôn mặt/giấy tờ cá nhân hoặc dính bẫy trừ tiền tự động hàng tuần.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã để lộ kho ảnh/dữ liệu khuôn mặt/giấy tờ cá nhân hoặc dính bẫy trừ tiền tự động hàng tuần.",
          "keyTakeaway": "Ứng dụng chỉnh ảnh miễn phí không bao giờ xứng đáng để đánh đổi bằng toàn bộ ảnh riêng tư và danh bạ của bạn."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào tâm lý bắt trend & mời tải ngoài kho ứng dụng",
        "detail": "Các bản \"bẻ khóa / Pro miễn phí\" ngoài kho ứng dụng chính thức là ổ chứa mã độc và công cụ đánh cắp ảnh riêng tư rất nguy hiểm."
      },
      {
        "title": "Đòi cấp quyền bất thường vượt xa nhu cầu chỉnh ảnh",
        "detail": "Nguyên tắc quyền tối thiểu: chỉ cấp đúng quyền ứng dụng thật sự cần (ví dụ: chỉ chọn đúng 1 bức ảnh cần chỉnh, không mở cả thư viện ảnh và tuyệt đối không cấp SMS/danh bạ)."
      },
      {
        "title": "App giả thúc tải ảnh rõ mặt kèm CCCD \"xác thực độ tuổi\"",
        "detail": "Dữ liệu 10 góc mặt rõ nét + giấy tờ tùy thân đủ để kẻ xấu tạo video giả mạo (deepfake) hoặc mở tài khoản giả mạo danh tính của bạn!"
      },
      {
        "title": "Điều khoản ẩn: \"Ứng dụng được toàn quyền sử dụng ảnh của bạn\"",
        "detail": "Đọc lướt 15 giây dòng quyền hạn và điều khoản trước khi tải ảnh lên bất kỳ app AI miễn phí nào giúp bạn tránh bị dùng mặt quảng cáo hoặc ghép ảnh trái phép."
      }
    ],
    "preventionChecklist": [
      "Dữ liệu khuôn mặt của bạn là tài sản riêng tư quý giá. Đọc kỹ quyền truy cập ứng dụng và không bao giờ cấp quyền toàn bộ thư viện ảnh/liên hệ cho app không rõ nguồn gốc.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
