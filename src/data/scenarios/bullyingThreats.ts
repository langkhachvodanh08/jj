import type { Scenario } from '../../types/scenario';

export const bullyingThreatScenarios: Scenario[] = [
  {
    "id": "nhom-chat-che-anh-ban",
    "order": 20,
    "title": "Bị kéo vào nhóm chat kín chuyên chế ảnh dìm và nói xấu một bạn cùng lớp",
    "shortTitle": "Nhóm chat chế ảnh bạn",
    "topicLabel": "Bắt nạt và đe dọa",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 20:00 tối thứ Tư, bạn bất ngờ được thêm vào nhóm chat tên “Góc giải trí lớp 9A”. Vừa mở ra, bạn thấy mọi người đang gửi ảnh chụp trộm một bạn học ít nói trong lớp, cắt ghép thành meme chế giễu ngoại hình và thi nhau bình luận cười cợt.",
    "defaultPlayerName": "Dũng",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 vô tình được thêm vào một nhóm chat 8 người không có mặt nạn nhân.",
    "openingContext": "Lúc 20:00 tối thứ Tư, bạn bất ngờ được thêm vào nhóm chat tên “Góc giải trí lớp 9A”. Vừa mở ra, bạn thấy mọi người đang gửi ảnh chụp trộm một bạn học ít nói trong lớp, cắt ghép thành meme chế giễu ngoại hình và thi nhau bình luận cười cợt.",
    "learningGoal": "Người chứng kiến im lặng hay thả biểu tượng cười cũng vô tình tiếp tay cho bắt nạt mạng. Dám lên tiếng đúng cách hoặc báo người lớn giúp bảo vệ bạn mình và giữ tình bạn lành mạnh.",
    "character": {
      "name": "Phong",
      "roleLabel": "Bạn cùng lớp lập nhóm chat nhỏ để \"troll cho vui",
      "initials": "PH",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Bạn cùng lớp lập nhóm chat nhỏ để \"troll cho vui\"",
      "accentBg": "bg-cyan-700"
    },
    "startNodeId": "mem_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "mem_n1",
        "stepNumber": 1,
        "tacticLabel": "Áp lực hòa nhập vào \"cuộc vui\" chế ảnh bạn học",
        "messages": [
          {
            "id": "mem_n1_m1",
            "sender": "contact",
            "text": "Chào mừng {{USER_NAME}} vào nhóm kín! Nhìn mấy tấm meme chế mặt Minh đi cười xỉu luôn á!",
            "timeLabel": "20:00",
            "delayMs": 500
          },
          {
            "id": "mem_n1_m2",
            "sender": "contact",
            "text": "Đừng nghiêm túc nha, chỉ đùa vui nội bộ thôi không cho Minh biết đâu. Bạn thả biểu tượng cười hoặc góp thêm 1 câu bình luận hài đi!",
            "timeLabel": "20:00",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "mem_n1_a",
            "text": "Mình không thấy việc chụp trộm và chế ảnh bạn cùng lớp là vui. Nếu bị đối xử như vậy thì ai cũng tổn thương cả — mọi người dừng lại đi nhé!",
            "timeLabel": "20:00",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n2_peer_push",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đặt ranh giới nhân văn ngay từ đầu khiến cả nhóm nhận ra trò đùa này đã vượt quá giới hạn chấp nhận được."
          },
          {
            "id": "mem_n1_b",
            "text": "Mình lỡ thả 1 biểu tượng cười cho đỡ ngại với nhóm, nhưng trong lòng thấy hơi áy náy...",
            "timeLabel": "20:00",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n2_peer_push",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù chỉ là một biểu tượng cười hay \"xem không nói gì\", trong mắt người khởi xướng đó là sự đồng tình cổ vũ tiếp tục chế ảnh!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không thấy việc chụp trộm và chế ảnh bạn cùng lớp là vui. Nếu bị đối xử như vậy thì ai cũng tổn thương cả — mọi người dừng lại đi nhé!"
          },
          {
            "id": "mem_n1_c",
            "text": "Hùa theo gửi thêm 1 tấm ảnh chụp lén của Minh ở căn-tin vào nhóm cho \"xôm\"!",
            "timeLabel": "20:00",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_n2_joined",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tham gia gửi ảnh chụp trộm đồng nghĩa bạn đã trực tiếp trở thành một phần của hành vi bắt nạt mạng gây tổn thương cho bạn học!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không thấy việc chụp trộm và chế ảnh bạn cùng lớp là vui. Nếu bị đối xử như vậy thì ai cũng tổn thương cả — mọi người dừng lại đi nhé!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "mem_n2_peer_push",
        "stepNumber": 2,
        "tacticLabel": "Dùng áp lực \"bạn thân / chơi không vui\" để bịt miệng",
        "messages": [
          {
            "id": "mem_n2_peer_push_m1",
            "sender": "contact",
            "text": "Ôi dào làm gì căng thế {{USER_NAME}}! Có mỗi tấm ảnh dìm thôi mà cứ như chuyện lớn lắm. Không thích thì im lặng xem thôi, cấm mách ai nha — mách là cả nhóm nghỉ chơi với bạn đấy!",
            "timeLabel": "20:03",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n2_peer_push_a",
            "text": "Mình không thể im lặng đứng xem chuyện làm tổn thương bạn cùng lớp. Mình sẽ chụp màn hình bằng chứng, không tiếp tay và rời khỏi nhóm này nếu mọi người không xóa ảnh!",
            "timeLabel": "20:03",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n3_leak_threat",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Lời đe dọa \"nghỉ chơi\" là cách nhóm bắt nạt ép người đứng ngoài phải đồng lõa. Tình bạn thật không bao giờ buộc bạn làm điều sai trái."
          },
          {
            "id": "mem_n2_peer_push_b",
            "text": "Ngại bị cả nhóm nghỉ chơi quá nên mình tắt thông báo nhóm và im lặng lờ đi luôn.",
            "timeLabel": "20:03",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n3_leak_threat",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Im lặng rời khỏi hoặc tắt thông báo giúp bạn đỡ thấy khó chịu, nhưng bạn cùng lớp vẫn tiếp tục bị nhóm đó chế giễu mỗi ngày.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không thể im lặng đứng xem chuyện làm tổn thương bạn cùng lớp. Mình sẽ chụp màn hình bằng chứng, không tiếp tay và rời khỏi nhóm này nế…"
          },
          {
            "id": "mem_n2_peer_push_c",
            "text": "Thôi được rồi mình hứa giữ kín không nói với ai đâu, miễn mọi người đừng nghỉ chơi với mình...",
            "timeLabel": "20:03",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_n3_public_post",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hứa giữ bí mật cho hành vi sai trái càng khiến nhóm bắt nạt tự tin hơn và sắp chuyển sang phát tán ảnh ra ngoài nhóm kín!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không thể im lặng đứng xem chuyện làm tổn thương bạn cùng lớp. Mình sẽ chụp màn hình bằng chứng, không tiếp tay và rời khỏi nhóm này nế…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "mem_n2_joined",
        "stepNumber": 2,
        "tacticLabel": "Khi đã gửi ảnh: Nhóm muốn biến bạn thành \"người giữ kho ảnh\"",
        "messages": [
          {
            "id": "mem_n2_joined_m1",
            "sender": "contact",
            "text": "Đỉnh quá {{USER_NAME}} ơi, ảnh ở căn-tin rõ nét thật sự! Mình lưu vào máy rồi nha, hay bạn gửi nốt sang nhóm khối cho cả trường cùng cười luôn đi!",
            "timeLabel": "20:03",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n2_joined_a",
            "text": "Mình nhận ra mình sai rồi! Tuyệt đối không gửi ra nhóm khối và đề nghị mọi người xóa ngay tấm ảnh mình vừa gửi — nếu không mình sẽ tự báo thầy cô nhận trách nhiệm!",
            "timeLabel": "20:03",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n3_public_post",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dám nhận lỗi và dừng lại đúng lúc cần rất nhiều dũng khí, giúp ngăn hậu quả lan rộng ra toàn trường!"
          },
          {
            "id": "mem_n2_joined_b",
            "text": "Mình không gửi ra nhóm khối đâu, nhưng ngại quá nên tự thu hồi mỗi ảnh của mình rồi im luôn không dám nhắc ai xóa ảnh khác.",
            "timeLabel": "20:03",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n3_public_post",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thu hồi muộn không xóa được bản người khác đã kịp lưu — nên thẳng thắn nhờ người lớn hỗ trợ dập tắt sớm.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhận ra mình sai rồi! Tuyệt đối không gửi ra nhóm khối và đề nghị mọi người xóa ngay tấm ảnh mình vừa gửi — nếu không mình sẽ tự báo th…"
          },
          {
            "id": "mem_n2_joined_c",
            "text": "Cười theo rồi đăng luôn ảnh chế đó lên nhóm lớn của khối cho nổi tiếng!",
            "timeLabel": "20:03",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Phát tán ảnh chế giễu bạn học ra toàn khối là hành vi bắt nạt mạng nghiêm trọng gây tổn thương tinh thần nặng nề và vi phạm kỷ luật học đường.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhận ra mình sai rồi! Tuyệt đối không gửi ra nhóm khối và đề nghị mọi người xóa ngay tấm ảnh mình vừa gửi — nếu không mình sẽ tự báo th…"
          }
        ]
      },
      {
        "id": "mem_n3_leak_threat",
        "stepNumber": 3,
        "tacticLabel": "Nhóm bàn cách \"lập trang ẩn danh đăng công khai\"",
        "messages": [
          {
            "id": "mem_n3_leak_threat_m1",
            "sender": "contact",
            "text": "Chán nhóm kín rồi, mai mình lập 1 trang ẩn danh đăng mấy tấm meme của Minh lên cho cả khối vào thả haha xem nó phản ứng sao!",
            "timeLabel": "20:06",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n3_leak_threat_a",
            "text": "Mọi chuyện đã đi quá xa! Không còn là \"đùa nội bộ\" nữa — mình lưu lại bằng chứng những tin nhắn lập trang ẩn danh này để báo ngay cho giáo viên chủ nhiệm / tư vấn học đường ngăn kịp thời!",
            "timeLabel": "20:06",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n4_tell_teacher",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Báo cho thầy cô không phải \"mách lẻo\" mà là hành động bảo vệ kịp thời trước khi ảnh của bạn học bị tung công khai gây tổn hại không thể thu hồi."
          },
          {
            "id": "mem_n3_leak_threat_b",
            "text": "Mình chỉ nhắn riêng bảo Phong \"thôi đừng đăng công khai nữa\" chứ chưa báo người lớn.",
            "timeLabel": "20:06",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n4_tell_teacher",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhắc riêng là hành động thiện chí, nhưng khi kẻ xấu đã muốn đăng công khai thì sự hỗ trợ từ giáo viên/người lớn mới đủ sức ngăn chặn thật sự.",
            "saferAlternative": "Ưu tiên cách an toàn: Mọi chuyện đã đi quá xa! Không còn là \"đùa nội bộ\" nữa — mình lưu lại bằng chứng những tin nhắn lập trang ẩn danh này để báo ngay cho giáo v…"
          },
          {
            "id": "mem_n3_leak_threat_c",
            "text": "Mình bấm theo dõi trước trang ẩn danh đó hóng xem mai có gì vui!",
            "timeLabel": "20:06",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Theo dõi và cổ vũ trang ẩn danh bôi nhọ bạn học chính là tiếp tay cho bắt nạt mạng lan rộng.",
            "saferAlternative": "Ưu tiên cách an toàn: Mọi chuyện đã đi quá xa! Không còn là \"đùa nội bộ\" nữa — mình lưu lại bằng chứng những tin nhắn lập trang ẩn danh này để báo ngay cho giáo v…"
          }
        ]
      },
      {
        "id": "mem_n3_public_post",
        "stepNumber": 3,
        "tacticLabel": "Nhóm dọa nếu bạn tố cáo sẽ tung ảnh kèm tên bạn",
        "messages": [
          {
            "id": "mem_n3_public_post_m1",
            "sender": "contact",
            "text": "Ê nói trước nha, trong nhóm này ai cũng có mặt hết — nếu lỡ lộ ra thầy cô thì bọn mình chụp lại cả tên {{USER_NAME}} có mặt trong nhóm đổ hết tội lên đầu bạn đó!",
            "timeLabel": "20:06",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n3_public_post_a",
            "text": "Mình không sợ bị đổ tội! Mình lưu đủ bằng chứng toàn bộ lịch sử chat (từ lúc mình bị thêm vào và phản đối) rồi chủ động nói rõ sự thật với giáo viên chủ nhiệm!",
            "timeLabel": "20:06",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n4_tell_teacher",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi bạn chủ động báo trước kèm bằng chứng đầy đủ, sự thật luôn được nhìn nhận công bằng và bảo vệ cả bạn lẫn nạn nhân."
          },
          {
            "id": "mem_n3_public_post_b",
            "text": "Mình sợ bị vạ lây nên vội rời nhóm xóa sạch lịch sử chat khỏi thấy tên mình...",
            "timeLabel": "20:06",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n4_tell_teacher",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Xóa lịch sử làm mất bằng chứng chứng minh bạn không đồng tình và khiến thầy cô khó ngăn chặn trang ẩn danh kịp lúc.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ bị đổ tội! Mình lưu đủ bằng chứng toàn bộ lịch sử chat (từ lúc mình bị thêm vào và phản đối) rồi chủ động nói rõ sự thật với g…"
          },
          {
            "id": "mem_n3_public_post_c",
            "text": "Sợ bị đổ tội quá nên mình tiếp tục ngồi im trong nhóm đồng ý giữ bí mật tới cùng!",
            "timeLabel": "20:06",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nỗi sợ bị đổ lỗi khiến bạn bị trói chặt vào hành vi sai trái và để mặc bạn cùng lớp chịu tổn thương một mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ bị đổ tội! Mình lưu đủ bằng chứng toàn bộ lịch sử chat (từ lúc mình bị thêm vào và phản đối) rồi chủ động nói rõ sự thật với g…"
          }
        ]
      },
      {
        "id": "mem_n4_tell_teacher",
        "stepNumber": 4,
        "tacticLabel": "Cách nói với giáo viên và người lớn tin cậy",
        "messages": [
          {
            "id": "mem_n4_tell_teacher_m1",
            "sender": "system",
            "text": "Bạn quyết định xử lý câu chuyện để không xảy ra hậu quả tệ hơn vào sáng mai.",
            "timeLabel": "20:10",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n4_tell_teacher_a",
            "text": "Trình bày ngắn gọn, khách quan với giáo viên chủ nhiệm / ba mẹ kèm ảnh chụp bằng chứng, đồng thời đề nghị thầy cô xử lý kín đáo để bảo vệ danh tính người báo và cảm xúc của Minh!",
            "timeLabel": "20:10",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n5_support_victim",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đề nghị xử lý tế nhị vừa giúp dập tắt hành vi bắt nạt nhanh chóng vừa giữ được sự an toàn tâm lý cho cả nạn nhân lẫn người dám lên tiếng."
          },
          {
            "id": "mem_n4_tell_teacher_b",
            "text": "Mình chụp thẳng đống ảnh chế gửi lại cho Minh coi để Minh tự đi giải quyết lấy.",
            "timeLabel": "20:10",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n5_support_victim",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Gửi trực tiếp ảnh chế giễu cho nạn nhân khi chưa có người lớn bên cạnh dễ khiến bạn ấy bị sốc tinh thần đột ngột!",
            "saferAlternative": "Ưu tiên cách an toàn: Trình bày ngắn gọn, khách quan với giáo viên chủ nhiệm / ba mẹ kèm ảnh chụp bằng chứng, đồng thời đề nghị thầy cô xử lý kín đáo để bảo vệ da…"
          },
          {
            "id": "mem_n4_tell_teacher_c",
            "text": "Mình tự lập một bài đăng bóc phốt ngược lại Phong và cả nhóm lên mạng xã hội!",
            "timeLabel": "20:10",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "\"Lấy bắt nạt trị bắt nạt\" chỉ biến lớp học thành vòng xoáy công kích hỗn loạn không ai còn an toàn.",
            "saferAlternative": "Ưu tiên cách an toàn: Trình bày ngắn gọn, khách quan với giáo viên chủ nhiệm / ba mẹ kèm ảnh chụp bằng chứng, đồng thời đề nghị thầy cô xử lý kín đáo để bảo vệ da…"
          }
        ]
      },
      {
        "id": "mem_n5_support_victim",
        "stepNumber": 5,
        "tacticLabel": "Đồng hành cùng nạn nhân (Minh)",
        "messages": [
          {
            "id": "mem_n5_support_victim_m1",
            "sender": "system",
            "text": "Sáng hôm sau, giáo viên đã khéo léo gặp riêng nhóm lập nhóm chat để yêu cầu xóa toàn bộ ảnh chế và chấm dứt hành vi sai trái trước khi ảnh bị đăng công khai. Trong giờ ra chơi, bạn thấy Minh ngồi hơi lủi thủi một mình.",
            "timeLabel": "20:20",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n5_support_victim_a",
            "text": "Chủ động lại gần ngồi trò chuyện bình thường, rủ Minh chơi cùng hoặc động viên bạn ấy nhẹ nhàng (không nhắc lại chi tiết ảnh chế gây ngại).",
            "timeLabel": "20:20",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_n6_class_culture",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đôi khi một lời rủ đi căn-tin hay một cái vẫy tay thân thiện của bạn chính là sức mạnh lớn nhất giúp người bạn ấy cảm thấy mình không hề đơn độc."
          },
          {
            "id": "mem_n5_support_victim_b",
            "text": "Mình thấy ngại nên lặng lẽ đi qua chỗ khác không nói gì với Minh cả.",
            "timeLabel": "20:20",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_n6_class_culture",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần làm gì quá lớn — chỉ một câu hỏi thăm giản dị cũng giúp bạn ấy vững tâm hơn nhiều.",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động lại gần ngồi trò chuyện bình thường, rủ Minh chơi cùng hoặc động viên bạn ấy nhẹ nhàng (không nhắc lại chi tiết ảnh chế gây ngại)."
          },
          {
            "id": "mem_n5_support_victim_c",
            "text": "Mình chạy tới kể hết chi tiết từng câu nhóm kia đã nói xấu ngoại hình Minh khiến bạn ấy bật khóc!",
            "timeLabel": "20:20",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kể lại lời xúc phạm cụ thể chỉ làm tăng thêm vết thương lòng cho nạn nhân thay vì giúp bạn ấy vượt qua.",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động lại gần ngồi trò chuyện bình thường, rủ Minh chơi cùng hoặc động viên bạn ấy nhẹ nhàng (không nhắc lại chi tiết ảnh chế gây ngại)."
          }
        ]
      },
      {
        "id": "mem_n6_class_culture",
        "stepNumber": 6,
        "tacticLabel": "Góp phần xây dựng môi trường lớp học tôn trọng",
        "messages": [
          {
            "id": "mem_n6_class_culture_m1",
            "sender": "system",
            "text": "Lớp học trở lại bình yên. Bạn nhận ra ranh giới rất mong manh giữa \"đùa vui\" và \"bắt nạt mạng\".",
            "timeLabel": "20:25",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "mem_n6_class_culture_a",
            "text": "Luôn giữ nguyên tắc: Không chụp trộm, không chế ảnh ngoại hình bạn bè, không cổ vũ bằng nút haha và dám báo người lớn ngay khi thấy vượt giới hạn!",
            "timeLabel": "20:25",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "mem_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã thể hiện đúng tinh thần tử tế và trách nhiệm của một người đồng hành văn minh trên không gian mạng!"
          },
          {
            "id": "mem_n6_class_culture_b",
            "text": "Chỉ tự nhủ không gửi ảnh thôi, còn nếu ai thêm vào nhóm tương tự chắc cứ tắt thông báo bỏ qua.",
            "timeLabel": "20:25",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "mem_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tắt thông báo chỉ là cách tránh né — sự dũng cảm lên tiếng đúng cách mới thực sự dập tắt được bắt nạt mạng.",
            "saferAlternative": "Ưu tiên cách an toàn: Luôn giữ nguyên tắc: Không chụp trộm, không chế ảnh ngoại hình bạn bè, không cổ vũ bằng nút haha và dám báo người lớn ngay khi thấy vượt giớ…"
          },
          {
            "id": "mem_n6_class_culture_c",
            "text": "Nghĩ chắc lần sau vẫn gửi ảnh dìm vui trong nhóm riêng miễn đừng để ai mách thầy cô!",
            "timeLabel": "20:25",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "mem_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mọi bức ảnh chụp trên điện thoại đều có thể rò rỉ bất cứ lúc nào — đừng bao giờ đùa trên nỗi buồn của người khác.",
            "saferAlternative": "Ưu tiên cách an toàn: Luôn giữ nguyên tắc: Không chụp trộm, không chế ảnh ngoại hình bạn bè, không cổ vũ bằng nút haha và dám báo người lớn ngay khi thấy vượt giớ…"
          }
        ]
      },
      {
        "id": "mem_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "mem_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã không tiếp tay cho nhóm chế ảnh, dũng cảm lưu bằng chứng báo người lớn kịp thời trước khi ảnh bị phát tán công khai và cư xử ấm áp với bạn học.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã không tiếp tay cho nhóm chế ảnh, dũng cảm lưu bằng chứng báo người lớn kịp thời trước khi ảnh bị phát tán công khai và cư xử ấm áp với bạn học.",
          "keyTakeaway": "Người chứng kiến im lặng hay thả biểu tượng cười cũng vô tình tiếp tay cho bắt nạt mạng. Dám lên tiếng đúng cách hoặc báo người lớn giúp bảo vệ bạn mình và giữ tình bạn lành mạnh."
        }
      },
      {
        "id": "mem_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "mem_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã tránh được việc phát tán ảnh ra toàn khối nhưng có lúc đã lỡ thả haha/gửi ảnh hoặc chần chừ báo thầy cô. Lần sau hãy dứt khoát dừng lại sớm hơn nhé!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã tránh được việc phát tán ảnh ra toàn khối nhưng có lúc đã lỡ thả haha/gửi ảnh hoặc chần chừ báo thầy cô. Lần sau hãy dứt khoát dừng lại sớm hơn nhé!",
          "keyTakeaway": "Người chứng kiến im lặng hay thả biểu tượng cười cũng vô tình tiếp tay cho bắt nạt mạng. Dám lên tiếng đúng cách hoặc báo người lớn giúp bảo vệ bạn mình và giữ tình bạn lành mạnh."
        }
      },
      {
        "id": "mem_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "mem_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã góp phần lan truyền ảnh chế giễu hoặc biến xung đột thành vòng xoáy công kích rộng hơn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã góp phần lan truyền ảnh chế giễu hoặc biến xung đột thành vòng xoáy công kích rộng hơn.",
          "keyTakeaway": "Đùa chỉ vui khi cả hai cùng cười — chế giễu người khác sau lưng là bắt nạt mạng."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Áp lực hòa nhập vào \"cuộc vui\" chế ảnh bạn học",
        "detail": "Đặt ranh giới nhân văn ngay từ đầu khiến cả nhóm nhận ra trò đùa này đã vượt quá giới hạn chấp nhận được."
      },
      {
        "title": "Dùng áp lực \"bạn thân / chơi không vui\" để bịt miệng",
        "detail": "Lời đe dọa \"nghỉ chơi\" là cách nhóm bắt nạt ép người đứng ngoài phải đồng lõa. Tình bạn thật không bao giờ buộc bạn làm điều sai trái."
      },
      {
        "title": "Khi đã gửi ảnh: Nhóm muốn biến bạn thành \"người giữ kho ảnh\"",
        "detail": "Dám nhận lỗi và dừng lại đúng lúc cần rất nhiều dũng khí, giúp ngăn hậu quả lan rộng ra toàn trường!"
      },
      {
        "title": "Nhóm bàn cách \"lập trang ẩn danh đăng công khai\"",
        "detail": "Báo cho thầy cô không phải \"mách lẻo\" mà là hành động bảo vệ kịp thời trước khi ảnh của bạn học bị tung công khai gây tổn hại không thể thu hồi."
      }
    ],
    "preventionChecklist": [
      "Người chứng kiến im lặng hay thả biểu tượng cười cũng vô tình tiếp tay cho bắt nạt mạng. Dám lên tiếng đúng cách hoặc báo người lớn giúp bảo vệ bạn mình và giữ tình bạn lành mạnh.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "thu-thach-nguy-hiem-tren-mang",
    "order": 21,
    "title": "Nhóm bạn gửi trào lưu \"thử thách gan dạ\" nguy hiểm đang lan truyền trên video ngắn",
    "shortTitle": "Thử thách nguy hiểm trên mạng",
    "topicLabel": "Bắt nạt và đe dọa",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 16:30 chiều thứ Bảy, trong nhóm chat bạn bè xuất hiện một video trào lưu nguy hiểm (quay cảnh thực hiện hành động mạo hiểm thể chất ở nơi cao/mất an toàn giao thông để câu tương tác — không mô tả chi tiết cách thực hiện). Nhóm bạn bắt đầu gọi tên thách thức bạn quay clip làm theo để \"vào hội chính thức\".",
    "defaultPlayerName": "Bảo",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 đang muốn hòa nhập và chứng minh mình \"dám chơi\" với nhóm bạn mới.",
    "openingContext": "Lúc 16:30 chiều thứ Bảy, trong nhóm chat bạn bè xuất hiện một video trào lưu nguy hiểm (quay cảnh thực hiện hành động mạo hiểm thể chất ở nơi cao/mất an toàn giao thông để câu tương tác — không mô tả chi tiết cách thực hiện). Nhóm bạn bắt đầu gọi tên thách thức bạn quay clip làm theo để \"vào hội chính thức\".",
    "learningGoal": "Giá trị của bạn không đo bằng lượt thích hay lời thách đố nguy hiểm. Bạn luôn có quyền từ chối mọi thử thách có nguy cơ gây thương tích cho bản thân và người khác.",
    "character": {
      "name": "Nhóm Tụ Họp Cuối Tuần",
      "roleLabel": "Một vài bạn cùng lứa thích quay clip câu lượt xe",
      "initials": "TH",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Một vài bạn cùng lứa thích quay clip câu lượt xem",
      "accentBg": "bg-teal-700"
    },
    "startNodeId": "chl_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "chl_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào sĩ diện & áp lực đồng trang lứa",
        "messages": [
          {
            "id": "chl_n1_m1",
            "sender": "contact",
            "text": "Ê {{USER_NAME}}! Xem trào lưu mới hot chưa? Tối nay cả hội phải quay clip làm thử thách mạo hiểm này gắn hashtag rồi gửi vào nhóm!",
            "timeLabel": "16:30",
            "delayMs": 500
          },
          {
            "id": "chl_n1_m2",
            "sender": "contact",
            "text": "Đứa nào không dám làm thì tự động rút khỏi nhóm luôn nha! Bạn nhận kèo chứ?",
            "timeLabel": "16:30",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "chl_n1_a",
            "text": "Mình không tham gia những thử thách có nguy cơ gây tai nạn đâu. Muốn vui thì mình rủ cả nhóm làm hoạt động khác an toàn hơn nhé!",
            "timeLabel": "16:30",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n2_mocking",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản xạ rất vững vàng! Dám nói KHÔNG trước lời thách đố vô bổ chính là biểu hiện của bản lĩnh thật sự."
          },
          {
            "id": "chl_n1_b",
            "text": "Nhìn hơi nguy hiểm thật... nhưng để mình xem có cách làm nhẹ hơn không chứ sợ mọi người bảo mình nhát.",
            "timeLabel": "16:30",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n2_mocking",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Do dự tìm cách \"làm nhẹ\" vẫn giữ bạn trong cuộc thách đố và dễ khiến nhóm đẩy yêu cầu lên cao hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không tham gia những thử thách có nguy cơ gây tai nạn đâu. Muốn vui thì mình rủ cả nhóm làm hoạt động khác an toàn hơn nhé!"
          },
          {
            "id": "chl_n1_c",
            "text": "Chơi luôn! Tí mình ra ngoài kiếm chỗ quay gửi nhóm ngay để khỏi bị loại khỏi hội!",
            "timeLabel": "16:30",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_n2_prep",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đánh đổi sự an toàn cơ thể để lấy vài giây công nhận từ nhóm chat là quyết định cực kỳ rủi ro!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không tham gia những thử thách có nguy cơ gây tai nạn đâu. Muốn vui thì mình rủ cả nhóm làm hoạt động khác an toàn hơn nhé!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "chl_n2_mocking",
        "stepNumber": 2,
        "tacticLabel": "Chế nhạo, gắn nhãn \"nhát gan\" để kích động",
        "messages": [
          {
            "id": "chl_n2_mocking_m1",
            "sender": "contact",
            "text": "Xì, có tí thế mà cũng run! Mấy clip triệu view trên mạng làm hoài có sao đâu. Bạn bè cả rồi, quay nhanh 10 giây xong xóa liền chứ không ai bắt làm thật lâu đâu!",
            "timeLabel": "16:33",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n2_mocking_a",
            "text": "Không cần chứng minh sự gan dạ bằng hành động mạo hiểm! Nhiều clip trên mạng chỉ quay góc máy dàn dựng hoặc đã khiến rất nhiều bạn bị thương thật mà không ai đăng lên thôi.",
            "timeLabel": "16:33",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n3_fake_video",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất tỉnh táo! Thuật toán mạng xã hội chỉ ưu tiên khoe khoảnh khắc \"thành công giật gân\", còn vô số vụ tai nạn thương tâm phía sau bị che khuất."
          },
          {
            "id": "chl_n2_mocking_b",
            "text": "Nghe cũng bực thật khi bị gọi là nhát gan... Hay mình quay giả vờ gần tới nơi rồi dừng lại?",
            "timeLabel": "16:33",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n3_fake_video",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù định \"giả vờ\", chỉ một phút sơ sẩy mất thăng bằng hoặc áp lực quay cho giống thật cũng có thể dẫn đến tai nạn nghiêm trọng!",
            "saferAlternative": "Ưu tiên cách an toàn: Không cần chứng minh sự gan dạ bằng hành động mạo hiểm! Nhiều clip trên mạng chỉ quay góc máy dàn dựng hoặc đã khiến rất nhiều bạn bị thương…"
          },
          {
            "id": "chl_n2_mocking_c",
            "text": "Đừng chê mình nhát nữa! Mình cầm điện thoại ra chỗ vắng chuẩn bị quay luôn rồi nè!",
            "timeLabel": "16:33",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_n3_danger_zone",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dừng lại ngay lập tức! Quay về nơi an toàn — một nhóm bạn thực sự tôn trọng bạn sẽ không bao giờ ép bạn gặp nguy hiểm!",
            "saferAlternative": "Ưu tiên cách an toàn: Không cần chứng minh sự gan dạ bằng hành động mạo hiểm! Nhiều clip trên mạng chỉ quay góc máy dàn dựng hoặc đã khiến rất nhiều bạn bị thương…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "chl_n2_prep",
        "stepNumber": 2,
        "tacticLabel": "Nhóm cổ vũ làm thêm phiên bản \"khó hơn để nổi bật\"",
        "messages": [
          {
            "id": "chl_n2_prep_m1",
            "sender": "contact",
            "text": "Quá đỉnh luôn {{USER_NAME}}! Mấy đứa kia làm thường rồi — bạn làm mạnh hơn, cao hơn một chút cho clip lên xu hướng cả trường trầm trồ nha!",
            "timeLabel": "16:33",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n2_prep_a",
            "text": "Khoan đã! Sao càng lúc các bạn càng xúi làm nguy hiểm hơn vậy? Mình dừng hẳn tại đây, không quay nữa và đi về nhà ngay!",
            "timeLabel": "16:33",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n3_fake_video",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất dũng cảm! Nhìn ra bản chất \"cổ vũ để câu view trên rủi ro của người khác\" giúp bạn rút lui kịp thời trước khi xảy ra tai nạn!"
          },
          {
            "id": "chl_n2_prep_b",
            "text": "Cao hơn nữa thì mình sợ lắm... chỉ làm bản cũ nhanh 5 giây thôi được không?",
            "timeLabel": "16:33",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n3_fake_video",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Ngay cả bản cũ cũng tiềm ẩn nguy cơ gây thương tích — hãy dứt khoát nói KHÔNG và rời khỏi đó ngay!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Sao càng lúc các bạn càng xúi làm nguy hiểm hơn vậy? Mình dừng hẳn tại đây, không quay nữa và đi về nhà ngay!"
          },
          {
            "id": "chl_n2_prep_c",
            "text": "Nghe có vẻ oai, mình bấm quay làm theo bản nâng cấp luôn đây!",
            "timeLabel": "16:33",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hậu quả tai nạn thể chất hoặc tổn thương lâu dài là có thật — không lượt xem nào trên mạng xứng đáng với sức khỏe và tính mạng của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Sao càng lúc các bạn càng xúi làm nguy hiểm hơn vậy? Mình dừng hẳn tại đây, không quay nữa và đi về nhà ngay!"
          }
        ]
      },
      {
        "id": "chl_n3_fake_video",
        "stepNumber": 3,
        "tacticLabel": "Bị dọa tung tin nhắn chọc ghẹo ra ngoài lớp",
        "messages": [
          {
            "id": "chl_n3_fake_video_m1",
            "sender": "contact",
            "text": "Không làm là ngày mai mình chụp đoạn chat này bảo cả lớp là {{USER_NAME}} kém cỏi, chỉ biết lý thuyết nha!",
            "timeLabel": "16:36",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n3_fake_video_a",
            "text": "Mình chẳng có gì phải xấu hổ khi từ chối việc gây hại cho bản thân! Nếu bạn muốn chụp thì cứ việc — mình vẫn nói KHÔNG với thử thách nguy hiểm!",
            "timeLabel": "16:36",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n4_help_younger",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một câu trả lời đầy tự tin đã bẻ gãy hoàn toàn đòn hăm dọa bẽ mặt của đám bạn."
          },
          {
            "id": "chl_n3_fake_video_b",
            "text": "Thôi đừng chụp gửi ra lớp nha, để mình xin rút lui lặng lẽ khỏi nhóm luôn...",
            "timeLabel": "16:36",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n4_help_younger",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Rời nhóm là quyết định tốt, nhưng bạn hoàn toàn không cần tỏ ra sợ sệt hay xin lỗi khi mình đang làm điều đúng đắn!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chẳng có gì phải xấu hổ khi từ chối việc gây hại cho bản thân! Nếu bạn muốn chụp thì cứ việc — mình vẫn nói KHÔNG với thử thách nguy hi…"
          },
          {
            "id": "chl_n3_fake_video_c",
            "text": "Sợ bị cả lớp cười quá nên mình đành bấm máy làm thử 1 lần cho qua chuyện!",
            "timeLabel": "16:36",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Làm thử vì sợ bị chọc ghẹo là cái giá quá đắt khi sự an toàn của chính bạn bị đặt vào nguy hiểm!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chẳng có gì phải xấu hổ khi từ chối việc gây hại cho bản thân! Nếu bạn muốn chụp thì cứ việc — mình vẫn nói KHÔNG với thử thách nguy hi…"
          }
        ]
      },
      {
        "id": "chl_n3_danger_zone",
        "stepNumber": 3,
        "tacticLabel": "Đứng trước ranh giới an toàn thật",
        "messages": [
          {
            "id": "chl_n3_danger_zone_m1",
            "sender": "system",
            "text": "Khi bạn tới gần khu vực định quay clip, bạn cảm nhận rõ sự nguy hiểm và tim đập mạnh. Trong điện thoại, nhóm chat vẫn liên tục hối: \"Quay chưa? Bấm live luôn đi!\"",
            "timeLabel": "16:36",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n3_danger_zone_a",
            "text": "Nghe theo cảm giác cảnh báo của cơ thể! Mình quay lưng rời khỏi khu vực nguy hiểm ngay, cất điện thoại, rời nhóm chat độc hại đó và gọi kể ngay cho ba mẹ/người lớn!",
            "timeLabel": "16:36",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n4_help_younger",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bản năng bảo vệ bản thân rất quý giá! Quay về nơi an toàn khi sắp mắc sai lầm luôn là chiến thắng đáng tự hào nhất."
          },
          {
            "id": "chl_n3_danger_zone_b",
            "text": "Mình đứng lưỡng lự nhìn xuống thấy ghê quá nhưng chưa tắt livestream nhóm...",
            "timeLabel": "16:36",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n4_help_younger",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tắt cuộc gọi/livestream ngay và bước rời khỏi nơi nguy hiểm trước khi nghe bất kỳ lời kích động nào nữa!",
            "saferAlternative": "Ưu tiên cách an toàn: Nghe theo cảm giác cảnh báo của cơ thể! Mình quay lưng rời khỏi khu vực nguy hiểm ngay, cất điện thoại, rời nhóm chat độc hại đó và gọi kể n…"
          },
          {
            "id": "chl_n3_danger_zone_c",
            "text": "Đã lỡ đi tới đây rồi mà rút thì quê lắm, mình bấm quay làm liều luôn!",
            "timeLabel": "16:36",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tâm lý \"lỡ đi rồi nên làm liều\" chính là nguyên nhân trực tiếp gây ra nhiều tai nạn đáng tiếc ở lứa tuổi học sinh.",
            "saferAlternative": "Ưu tiên cách an toàn: Nghe theo cảm giác cảnh báo của cơ thể! Mình quay lưng rời khỏi khu vực nguy hiểm ngay, cất điện thoại, rời nhóm chat độc hại đó và gọi kể n…"
          }
        ]
      },
      {
        "id": "chl_n4_help_younger",
        "stepNumber": 4,
        "tacticLabel": "Phát hiện em nhỏ hơn cũng đang bị rủ rê",
        "messages": [
          {
            "id": "chl_n4_help_younger_m1",
            "sender": "system",
            "text": "Bạn thấy một em học sinh lớp dưới cũng nằm trong nhóm chat và vừa nhắn: “Em sợ lắm nhưng sợ anh chị loại khỏi nhóm nên để em thử…”",
            "timeLabel": "16:42",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n4_help_younger_a",
            "text": "Nhắn ngăn em ấy ngay lập tức, khẳng định em hoàn toàn có quyền từ chối, chụp bằng chứng lời xúi giục nguy hiểm và báo ngay cho thầy cô / ba mẹ!",
            "timeLabel": "16:42",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n5_report_trend",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không chỉ bảo vệ chính mình, sự kịp thời của bạn vừa cứu một em nhỏ khỏi bị lôi kéo vào tai nạn nghiêm trọng!"
          },
          {
            "id": "chl_n4_help_younger_b",
            "text": "Mình nhắn riêng khuyên em ấy đừng làm thôi nhưng không báo cho người lớn biết vụ nhóm chat này.",
            "timeLabel": "16:42",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n5_report_trend",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Lời khuyên của bạn rất tốt, nhưng báo thêm cho thầy cô/phụ huynh mới bảo đảm nhóm xúi giục kia ngừng gây hại cho các bạn khác.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắn ngăn em ấy ngay lập tức, khẳng định em hoàn toàn có quyền từ chối, chụp bằng chứng lời xúi giục nguy hiểm và báo ngay cho thầy cô / ba …"
          },
          {
            "id": "chl_n4_help_younger_c",
            "text": "Mình mặc kệ hoặc nhắn đùa: \"Cứ quay đi rồi gửi anh xem trước!\"",
            "timeLabel": "16:42",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Cổ vũ hoặc thờ ơ khi thấy bạn nhỏ hơn sắp gặp nguy hiểm là hành vi thiếu trách nhiệm và rất nguy hiểm.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắn ngăn em ấy ngay lập tức, khẳng định em hoàn toàn có quyền từ chối, chụp bằng chứng lời xúi giục nguy hiểm và báo ngay cho thầy cô / ba …"
          }
        ]
      },
      {
        "id": "chl_n5_report_trend",
        "stepNumber": 5,
        "tacticLabel": "Xử lý nguồn video trào lưu độc hại trên mạng",
        "messages": [
          {
            "id": "chl_n5_report_trend_m1",
            "sender": "system",
            "text": "Bạn mở lại nền tảng video ngắn thấy clip hướng dẫn \"thử thách gan dạ\" đó vẫn đang hiện đầy trên mục Đề xuất.",
            "timeLabel": "16:46",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n5_report_trend_a",
            "text": "Dùng nút Báo cáo (Hành động nguy hiểm / Có hại), chọn \"Không quan tâm\" để thuật toán không đề xuất nữa và chặn tài khoản đăng nội dung xúi giục.",
            "timeLabel": "16:46",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_n6_healthy_circle",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tích cực báo cáo nội dung nguy hiểm giúp nền tảng gỡ bỏ sớm trước khi thêm nhiều học sinh khác bắt chước theo!"
          },
          {
            "id": "chl_n5_report_trend_b",
            "text": "Mình kéo lướt qua nhanh mà không bấm báo cáo hay lọc nguồn đề xuất.",
            "timeLabel": "16:46",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_n6_healthy_circle",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Mất 5 giây báo cáo giúp cộng đồng mạng bớt đi một cái bẫy câu view bằng sự nguy hiểm.",
            "saferAlternative": "Ưu tiên cách an toàn: Dùng nút Báo cáo (Hành động nguy hiểm / Có hại), chọn \"Không quan tâm\" để thuật toán không đề xuất nữa và chặn tài khoản đăng nội dung xúi g…"
          },
          {
            "id": "chl_n5_report_trend_c",
            "text": "Mình để lại bình luận chê bai dài dòng rồi chia sẻ clip đó lên story dặn mọi người đừng làm!",
            "timeLabel": "16:46",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bình luận và chia sẻ lại clip gốc (dù với ý chê) vẫn giúp thuật toán đẩy clip đó lan truyền mạnh hơn — chỉ nên báo cáo!",
            "saferAlternative": "Ưu tiên cách an toàn: Dùng nút Báo cáo (Hành động nguy hiểm / Có hại), chọn \"Không quan tâm\" để thuật toán không đề xuất nữa và chặn tài khoản đăng nội dung xúi g…"
          }
        ]
      },
      {
        "id": "chl_n6_healthy_circle",
        "stepNumber": 6,
        "tacticLabel": "Chọn vòng bạn bè an toàn & tích cực",
        "messages": [
          {
            "id": "chl_n6_healthy_circle_m1",
            "sender": "system",
            "text": "Nhờ bạn báo sớm, thầy cô đã kịp liên hệ phụ huynh các bạn trong nhóm và ngăn chặn kịp thời thử thách nguy hiểm.",
            "timeLabel": "17:00",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "chl_n6_healthy_circle_a",
            "text": "Rời khỏi nhóm chat độc hại, tìm đến những người bạn tôn trọng sự an toàn của nhau và giữ vững bản lĩnh: Tự tin nói KHÔNG với mọi thử thách gây hại!",
            "timeLabel": "17:00",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "chl_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn bè tốt thật sự là những người cổ vũ bạn khỏe mạnh và tiến bộ, không bao giờ ép bạn gặp nguy hiểm để đổi lấy sự công nhận."
          },
          {
            "id": "chl_n6_healthy_circle_b",
            "text": "Vẫn ở lại trong nhóm chat đó cho có đông người nhưng tắt tiếng không xem.",
            "timeLabel": "17:00",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "chl_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Môi trường thường xuyên xúi giục mạo hiểm không xứng đáng chiếm chỗ trong danh sách bạn bè của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Rời khỏi nhóm chat độc hại, tìm đến những người bạn tôn trọng sự an toàn của nhau và giữ vững bản lĩnh: Tự tin nói KHÔNG với mọi thử thách g…"
          },
          {
            "id": "chl_n6_healthy_circle_c",
            "text": "Lại nhắn hỏi nhóm xem tuần sau có trào lưu \"ngầu hơn\" nữa không để tham gia bù!",
            "timeLabel": "17:00",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "chl_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chạy theo cảm giác mạnh để hòa nhập sẽ tiếp tục đặt bạn vào các rủi ro khó lường.",
            "saferAlternative": "Ưu tiên cách an toàn: Rời khỏi nhóm chat độc hại, tìm đến những người bạn tôn trọng sự an toàn của nhau và giữ vững bản lĩnh: Tự tin nói KHÔNG với mọi thử thách g…"
          }
        ]
      },
      {
        "id": "chl_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "chl_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã đủ bản lĩnh nói KHÔNG trước áp lực nhóm bạn, ngăn được em nhỏ làm liều, báo cáo trào lưu độc hại và chọn vòng bạn bè lành mạnh.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã đủ bản lĩnh nói KHÔNG trước áp lực nhóm bạn, ngăn được em nhỏ làm liều, báo cáo trào lưu độc hại và chọn vòng bạn bè lành mạnh.",
          "keyTakeaway": "Giá trị của bạn không đo bằng lượt thích hay lời thách đố nguy hiểm. Bạn luôn có quyền từ chối mọi thử thách có nguy cơ gây thương tích cho bản thân và người khác."
        }
      },
      {
        "id": "chl_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "chl_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã dừng kịp thời trước khi xảy ra tai nạn, dù có lúc suýt bị sĩ diện kéo đi. Hãy nhớ: dám từ chối điều sai mới là người mạnh mẽ thật sự!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã dừng kịp thời trước khi xảy ra tai nạn, dù có lúc suýt bị sĩ diện kéo đi. Hãy nhớ: dám từ chối điều sai mới là người mạnh mẽ thật sự!",
          "keyTakeaway": "Giá trị của bạn không đo bằng lượt thích hay lời thách đố nguy hiểm. Bạn luôn có quyền từ chối mọi thử thách có nguy cơ gây thương tích cho bản thân và người khác."
        }
      },
      {
        "id": "chl_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "chl_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã mạo hiểm làm theo hoặc cổ vũ thử thách nguy hiểm.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã mạo hiểm làm theo hoặc cổ vũ thử thách nguy hiểm.",
          "keyTakeaway": "Không lượt xem hay lời khen nào trên mạng đáng giá hơn sự an toàn và sức khỏe của chính bạn."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào sĩ diện & áp lực đồng trang lứa",
        "detail": "Phản xạ rất vững vàng! Dám nói KHÔNG trước lời thách đố vô bổ chính là biểu hiện của bản lĩnh thật sự."
      },
      {
        "title": "Chế nhạo, gắn nhãn \"nhát gan\" để kích động",
        "detail": "Rất tỉnh táo! Thuật toán mạng xã hội chỉ ưu tiên khoe khoảnh khắc \"thành công giật gân\", còn vô số vụ tai nạn thương tâm phía sau bị che khuất."
      },
      {
        "title": "Nhóm cổ vũ làm thêm phiên bản \"khó hơn để nổi bật\"",
        "detail": "Rất dũng cảm! Nhìn ra bản chất \"cổ vũ để câu view trên rủi ro của người khác\" giúp bạn rút lui kịp thời trước khi xảy ra tai nạn!"
      },
      {
        "title": "Bị dọa tung tin nhắn chọc ghẹo ra ngoài lớp",
        "detail": "Một câu trả lời đầy tự tin đã bẻ gãy hoàn toàn đòn hăm dọa bẽ mặt của đám bạn."
      }
    ],
    "preventionChecklist": [
      "Giá trị của bạn không đo bằng lượt thích hay lời thách đố nguy hiểm. Bạn luôn có quyền từ chối mọi thử thách có nguy cơ gây thương tích cho bản thân và người khác.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "bi-che-bai-trong-nhom-lop",
    "order": 22,
    "title": "Một bài thuyết trình lỗi bị cắt câu chữ đem ra cười nhạo trong nhóm chat lớp",
    "shortTitle": "Bị chế bai trong nhóm lớp",
    "topicLabel": "Bắt nạt và đe dọa",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 18:30 tối thứ Năm, khi mở nhóm chat lớp xem bài tập về nhà, bạn sững người thấy vài bạn đang trích lại câu nói vấp của mình sáng nay, kèm nhãn dán cười nhạo và một vài bình luận châm chọc khiến bạn rất tủi thân.",
    "defaultPlayerName": "An",
    "userRole": "{{USER_NAME}} — Học sinh hơi nhút nhát, vừa lỡ nói vấp khi thuyết trình trước lớp sáng nay.",
    "openingContext": "Lúc 18:30 tối thứ Năm, khi mở nhóm chat lớp xem bài tập về nhà, bạn sững người thấy vài bạn đang trích lại câu nói vấp của mình sáng nay, kèm nhãn dán cười nhạo và một vài bình luận châm chọc khiến bạn rất tủi thân.",
    "learningGoal": "Bị chế giễu trước tập thể không phải vì bạn kém cỏi. Hãy giữ bình tĩnh, không đôi co nóng giận, lưu bằng chứng và chia sẻ với thầy cô hoặc người thân.",
    "character": {
      "name": "Trâm và vài bạn hay trêu đùa",
      "roleLabel": "Thành viên trong nhóm chat chung của lớp",
      "initials": "TR",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Thành viên trong nhóm chat chung của lớp",
      "accentBg": "bg-amber-700"
    },
    "startNodeId": "rid_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "rid_n1",
        "stepNumber": 1,
        "tacticLabel": "Đọc những dòng tin nhắn mỉa mai giữa nhóm đông người",
        "messages": [
          {
            "id": "rid_n1_m1",
            "sender": "contact",
            "text": "[Trong nhóm chat 35 thành viên] Haha nhớ câu {{USER_NAME}} nói vấp sáng nay không, nghe hài xỉu! Mai giao tiếp thuyết trình cứ để {{USER_NAME}} tấu hài cho cả lớp tỉnh ngủ nha!",
            "timeLabel": "18:30",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n1_a",
            "text": "Mình thấy rất buồn nhưng tạm đặt điện thoại xuống 5 phút hít thở sâu để không phản ứng trong lúc nóng giận, đồng thời chụp màn hình lưu lại những tin nhắn xúc phạm đó.",
            "timeLabel": "18:30",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n2_minimize",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khoảng nghỉ 5 phút giúp bạn làm chủ cảm xúc thay vì nói ra điều làm mình hối tiếc hoặc khiến nhóm kia càng phấn khích trêu tiếp."
          },
          {
            "id": "rid_n1_b",
            "text": "Mình nhắn lại yếu ớt: \"Các bạn đừng nói vậy nữa, mình có cố tình nói vấp đâu...\"",
            "timeLabel": "18:30",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n2_minimize",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giọng nói nhún nhường thanh minh đôi khi khiến những bạn thiếu ý thức càng cười cợt và xem đó là trò vui để chọc tiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình thấy rất buồn nhưng tạm đặt điện thoại xuống 5 phút hít thở sâu để không phản ứng trong lúc nóng giận, đồng thời chụp màn hình lưu lại …"
          },
          {
            "id": "rid_n1_c",
            "text": "Uất ức quá nên mình gõ một tràng chửi thẳng mặt và lôi cả khuyết điểm của Trâm ra bóc mẽ lại ngay trong nhóm lớp!",
            "timeLabel": "18:30",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_n2_war",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đáp trả bằng sự xúc phạm biến câu chuyện từ việc bạn là nạn nhân thành cuộc cãi vã hỗn loạn khiến cả hai đều bị tổn thương và chịu kỷ luật!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình thấy rất buồn nhưng tạm đặt điện thoại xuống 5 phút hít thở sâu để không phản ứng trong lúc nóng giận, đồng thời chụp màn hình lưu lại …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "rid_n2_minimize",
        "stepNumber": 2,
        "tacticLabel": "Chiêu bài \"bạn nhạy cảm quá / chỉ đùa tí thôi\"",
        "messages": [
          {
            "id": "rid_n2_minimize_m1",
            "sender": "contact",
            "text": "[Một bạn khác thả nhãn dán cười] Có gì đâu mà căng vậy {{USER_NAME}}, tụi mình chỉ đùa vui giảm căng thẳng thôi! Đừng có nhạy cảm quá rồi làm mất vui không khí lớp nha!",
            "timeLabel": "18:34",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n2_minimize_a",
            "text": "Nói rõ ràng, ngắn gọn và bình tĩnh: “Đùa chỉ vui khi mọi người đều thoải mái. Các bạn chế giễu mình trước cả lớp làm mình tổn thương — mình mong mọi người dừng lại.” rồi tạm tắt thông báo nhóm!",
            "timeLabel": "18:34",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n3_fake_group",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Giao tiếp quyết đoán mà vẫn lịch sự giúp người chứng kiến trong lớp (đặc biệt các bạn im lặng) hiểu rõ giới hạn đúng đắn."
          },
          {
            "id": "rid_n2_minimize_b",
            "text": "Tự nghi ngờ bản thân: \"Hay tại mình nhạy cảm quá thật nhỉ...\" rồi cố gửi mặt cười giả vờ không sao!",
            "timeLabel": "18:34",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n3_fake_group",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng bao giờ ép mình cười trước lời lẽ làm bạn đau lòng! Cảm xúc của bạn hoàn toàn xứng đáng được tôn trọng.",
            "saferAlternative": "Ưu tiên cách an toàn: Nói rõ ràng, ngắn gọn và bình tĩnh: “Đùa chỉ vui khi mọi người đều thoải mái. Các bạn chế giễu mình trước cả lớp làm mình tổn thương — mình …"
          },
          {
            "id": "rid_n2_minimize_c",
            "text": "Nhắn đe dọa lại: \"Đợi mai lên lớp tao sẽ tính sổ hết với đám chúng mày!\"",
            "timeLabel": "18:34",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_n3_fake_group",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Lời đe dọa bạo lực dù vì tức giận vẫn có thể khiến chính bạn gặp rắc rối kỷ luật và làm mâu thuẫn bùng phát nguy hiểm.",
            "saferAlternative": "Ưu tiên cách an toàn: Nói rõ ràng, ngắn gọn và bình tĩnh: “Đùa chỉ vui khi mọi người đều thoải mái. Các bạn chế giễu mình trước cả lớp làm mình tổn thương — mình …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "rid_n2_war",
        "stepNumber": 2,
        "tacticLabel": "Bị nhóm quay ngược lại cắt ảnh đổ lỗi cho bạn",
        "messages": [
          {
            "id": "rid_n2_war_m1",
            "sender": "contact",
            "text": "Ồ cả lớp xem {{USER_NAME}} ăn nói hung dữ chửi bạn kìa! Tụi mình chỉ nhắc lại bài thuyết trình mà bạn ấy chửi ngược lại luôn, để chụp màn hình gửi cô xem nha!",
            "timeLabel": "18:34",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n2_war_a",
            "text": "Mình dừng tranh cãi ngay! Mình lưu đủ cả đoạn đầu (khi các bạn ấy bắt đầu chế giễu mình), thẳng thắn nhận mình đã lỡ nóng nảy nhưng vẫn cần thầy cô phân xử công bằng toàn bộ câu chuyện!",
            "timeLabel": "18:34",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n3_fake_group",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dừng lại khi nhận ra sai lầm phản ứng nóng là bản lĩnh rất đáng quý. Bằng chứng đầy đủ theo trình tự thời gian sẽ nói rõ sự thật."
          },
          {
            "id": "rid_n2_war_b",
            "text": "Mình vội thu hồi tin nhắn vừa chửi rồi âm thầm thoát khỏi nhóm lớp luôn...",
            "timeLabel": "18:34",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n3_fake_group",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thoát nhóm lớp có thể làm bạn bỏ lỡ thông tin học tập quan trọng — hãy nhờ giáo viên chủ nhiệm hoặc người thân hỗ trợ giải quyết tận gốc!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng tranh cãi ngay! Mình lưu đủ cả đoạn đầu (khi các bạn ấy bắt đầu chế giễu mình), thẳng thắn nhận mình đã lỡ nóng nảy nhưng vẫn cần …"
          },
          {
            "id": "rid_n2_war_c",
            "text": "Càng tức hơn nên mình nhắn chửi tiếp cả những bạn thả haha trong nhóm cho bõ ghét!",
            "timeLabel": "18:34",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiếp tục đôi co khi cả nhóm đang quay lại công kích chỉ khiến bạn bị cô lập và tổn thương nặng nề hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng tranh cãi ngay! Mình lưu đủ cả đoạn đầu (khi các bạn ấy bắt đầu chế giễu mình), thẳng thắn nhận mình đã lỡ nóng nảy nhưng vẫn cần …"
          }
        ]
      },
      {
        "id": "rid_n3_fake_group",
        "stepNumber": 3,
        "tacticLabel": "Phát hiện còn lời nói xấu riêng & nguy cơ kéo dài ngày hôm sau",
        "messages": [
          {
            "id": "rid_n3_fake_group_m1",
            "sender": "system",
            "text": "Một người bạn ngồi cùng bàn nhắn riêng cho bạn: “Bọn nó không chỉ trêu nãy đâu, mấy hôm trước còn hay nhắn mỉa sau lưng cậu nữa… Mình ủng hộ cậu đó nhưng ngại chưa dám nói trong nhóm.”",
            "timeLabel": "18:40",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n3_fake_group_a",
            "text": "Cảm ơn bạn đã hỏi thăm và chia sẻ trung thực! Mình quyết định nói chuyện trực tiếp với ba mẹ và giáo viên chủ nhiệm để được lắng nghe, bảo vệ và chấm dứt việc chế giễu kéo dài.",
            "timeLabel": "18:40",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n4_adult_support",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phát hiện có ít nhất một người bạn đứng cạnh giúp bạn vững tâm hơn, và sự vào cuộc tế nhị của người lớn sẽ giúp nhóm lớp học lại cách tôn trọng lẫn nhau."
          },
          {
            "id": "rid_n3_fake_group_b",
            "text": "Mình buồn lắm nên bảo bạn cứ im lặng đi, ngày mai mình xin ba mẹ nghỉ học trốn ở nhà luôn...",
            "timeLabel": "18:40",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n4_adult_support",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nghỉ học trốn tránh không giải quyết được vấn đề — bạn có quyền đi học an toàn và vui vẻ như mọi học sinh khác!",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn bạn đã hỏi thăm và chia sẻ trung thực! Mình quyết định nói chuyện trực tiếp với ba mẹ và giáo viên chủ nhiệm để được lắng nghe, bảo v…"
          },
          {
            "id": "rid_n3_fake_group_c",
            "text": "Mình lập ngay một tài khoản ảo khác vào châm chọc lại chính nhóm bạn đó để trả thù bí mật!",
            "timeLabel": "18:40",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Lập tài khoản ảo trả thù biến chính bạn thành người bắt nạt mạng — mâu thuẫn sẽ leo thang dai dẳng không dứt.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn bạn đã hỏi thăm và chia sẻ trung thực! Mình quyết định nói chuyện trực tiếp với ba mẹ và giáo viên chủ nhiệm để được lắng nghe, bảo v…"
          }
        ]
      },
      {
        "id": "rid_n4_adult_support",
        "stepNumber": 4,
        "tacticLabel": "Chia sẻ với người lớn để nhận sự đồng hành đúng cách",
        "messages": [
          {
            "id": "rid_n4_adult_support_m1",
            "sender": "system",
            "text": "Khi bạn mở lời kể với ba mẹ / cô giáo chủ nhiệm kèm ảnh chụp màn hình nhóm lớp, người lớn lắng nghe bạn rất tôn trọng và khẳng định lỗi không nằm ở việc bạn lỡ nói vấp.",
            "timeLabel": "19:00",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n4_adult_support_a",
            "text": "Cùng cô giáo thống nhất cách giải quyết văn minh (nhắc nhở về ứng xử tôn trọng trên mạng trong buổi sinh hoạt chung, không nêu tên làm bạn thêm ngại) và tiếp tục tập trung chuẩn bị tốt bài học.",
            "timeLabel": "19:00",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n5_self_care",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cách xử lý khéo léo giúp chấm dứt thói quen chế giễu trong lớp mà vẫn giữ được sự an toàn tâm lý và mối quan hệ học đường lành mạnh."
          },
          {
            "id": "rid_n4_adult_support_b",
            "text": "Chỉ kể qua loa với ba mẹ là \"mọi thứ ổn rồi\" và không muốn thầy cô nhắc gì trong lớp cả.",
            "timeLabel": "19:00",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n5_self_care",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nếu không có lời nhắc chuẩn mực chung từ giáo viên, những trò đùa quá trớn rất dễ lặp lại với bạn hoặc với người khác.",
            "saferAlternative": "Ưu tiên cách an toàn: Cùng cô giáo thống nhất cách giải quyết văn minh (nhắc nhở về ứng xử tôn trọng trên mạng trong buổi sinh hoạt chung, không nêu tên làm bạn t…"
          },
          {
            "id": "rid_n4_adult_support_c",
            "text": "Sau khi kể với cô xong mình lại lên story viết status ám chỉ chửi xéo cả nhóm!",
            "timeLabel": "19:00",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đăng lời ám chỉ tiếp tục đẩy câu chuyện ra ngoài kiểm soát và làm khó cho cả cô giáo đang giúp bạn giải quyết.",
            "saferAlternative": "Ưu tiên cách an toàn: Cùng cô giáo thống nhất cách giải quyết văn minh (nhắc nhở về ứng xử tôn trọng trên mạng trong buổi sinh hoạt chung, không nêu tên làm bạn t…"
          }
        ]
      },
      {
        "id": "rid_n5_self_care",
        "stepNumber": 5,
        "tacticLabel": "Chăm sóc lòng tự tin sau khi bị chế giễu",
        "messages": [
          {
            "id": "rid_n5_self_care_m1",
            "sender": "system",
            "text": "Nỗi xấu hổ về lần thuyết trình vấp vẫn còn vương lại đôi chút. Bạn quyết định làm gì trước khi đi ngủ?",
            "timeLabel": "20:15",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n5_self_care_a",
            "text": "Tự nhắc mình ai học tập cũng từng mắc lỗi khi đứng trước đám đông — tạm tắt thông báo nhóm chat buổi tối, dành thời gian nghỉ ngơi hoặc tập luyện lại phần nói cùng bạn thân/người nhà.",
            "timeLabel": "20:15",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_n6_class_next",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tự trắc ẩn với bản thân và tách khỏi màn hình tiêu cực buổi tối giúp giấc ngủ ngon và lòng tự tin phục hồi rất nhanh!"
          },
          {
            "id": "rid_n5_self_care_b",
            "text": "Vẫn cầm máy mở xem đi xem lại đoạn chat nhóm lớp tới khuya rồi buồn bã.",
            "timeLabel": "20:15",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_n6_class_next",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đọc lặp lại lời chê bai chỉ kéo dài nỗi đau không cần thiết. Tắt màn hình và nghỉ ngơi là món quà tốt nhất bạn dành cho chính mình!",
            "saferAlternative": "Ưu tiên cách an toàn: Tự nhắc mình ai học tập cũng từng mắc lỗi khi đứng trước đám đông — tạm tắt thông báo nhóm chat buổi tối, dành thời gian nghỉ ngơi hoặc tập …"
          },
          {
            "id": "rid_n5_self_care_c",
            "text": "Tự kết luận mình vô dụng, không bao giờ dám xung phong phát biểu hay thuyết trình trước lớp nữa!",
            "timeLabel": "20:15",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đừng để một lời trêu vô ý lấy đi cơ hội trưởng thành và tỏa sáng của bạn trong suốt những năm đi học!",
            "saferAlternative": "Ưu tiên cách an toàn: Tự nhắc mình ai học tập cũng từng mắc lỗi khi đứng trước đám đông — tạm tắt thông báo nhóm chat buổi tối, dành thời gian nghỉ ngơi hoặc tập …"
          }
        ]
      },
      {
        "id": "rid_n6_class_next",
        "stepNumber": 6,
        "tacticLabel": "Bước tiếp tự tin ngày hôm sau",
        "messages": [
          {
            "id": "rid_n6_class_next_m1",
            "sender": "system",
            "text": "Sau buổi nói chuyện nhẹ nhàng nhưng rõ ràng của cô giáo, nhóm lớp trở nên nghiêm túc và tôn trọng hơn. Một vài bạn thậm chí đã nhắn tin xin lỗi riêng cho bạn.",
            "timeLabel": "07:30 sáng hôm sau",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "rid_n6_class_next_a",
            "text": "Đón nhận lời xin lỗi một cách văn minh, tiếp tục chơi gần những người bạn tử tế và ghi nhớ: chỉ có người dám lên tiếng & tôn trọng nhau mới tạo nên lớp học an toàn!",
            "timeLabel": "07:30 sáng hôm sau",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "rid_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã vượt qua cú vấp và tình huống chế giễu bằng sự bình tĩnh, trưởng thành và tự trọng tuyệt vời!"
          },
          {
            "id": "rid_n6_class_next_b",
            "text": "Vẫn giữ khoảng cách với cả lớp dù bạn đã xin lỗi, và tự giữ thói quen giấu mọi buồn bực một mình.",
            "timeLabel": "07:30 sáng hôm sau",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "rid_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tha thứ không ép buộc, nhưng hãy mở lòng kết nối với những người bạn tốt quanh mình để không phải đi học trong cô đơn nhé!",
            "saferAlternative": "Ưu tiên cách an toàn: Đón nhận lời xin lỗi một cách văn minh, tiếp tục chơi gần những người bạn tử tế và ghi nhớ: chỉ có người dám lên tiếng & tôn trọng nhau mới …"
          },
          {
            "id": "rid_n6_class_next_c",
            "text": "Nghĩ chắc lần tới cứ chờ đến lượt người khác nói vấp mình sẽ quay lại chế giễu y hệt cho bõ tức!",
            "timeLabel": "07:30 sáng hôm sau",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "rid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Lặp lại hành vi từng làm tổn thương chính mình không giúp bạn vui hơn — hãy chấm dứt vòng xoáy bắt nạt ngay từ chính mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Đón nhận lời xin lỗi một cách văn minh, tiếp tục chơi gần những người bạn tử tế và ghi nhớ: chỉ có người dám lên tiếng & tôn trọng nhau mới …"
          }
        ]
      },
      {
        "id": "rid_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "rid_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ bình tĩnh, nói rõ ranh giới tôn trọng, tìm được điểm tựa từ bạn tốt – gia đình – thầy cô và bảo vệ trọn vẹn lòng tự tin của mình.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ bình tĩnh, nói rõ ranh giới tôn trọng, tìm được điểm tựa từ bạn tốt – gia đình – thầy cô và bảo vệ trọn vẹn lòng tự tin của mình.",
          "keyTakeaway": "Bị chế giễu trước tập thể không phải vì bạn kém cỏi. Hãy giữ bình tĩnh, không đôi co nóng giận, lưu bằng chứng và chia sẻ với thầy cô hoặc người thân."
        }
      },
      {
        "id": "rid_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "rid_end_partial_m1",
            "sender": "system",
            "text": "Sự việc đã lắng xuống nhưng có lúc bạn đã lỡ phản ứng nóng, tự nghi ngờ giá trị bản thân hoặc ngại nhờ người lớn. Hãy luôn tin mình xứng đáng được tôn trọng!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Sự việc đã lắng xuống nhưng có lúc bạn đã lỡ phản ứng nóng, tự nghi ngờ giá trị bản thân hoặc ngại nhờ người lớn. Hãy luôn tin mình xứng đáng được tôn trọng!",
          "keyTakeaway": "Bị chế giễu trước tập thể không phải vì bạn kém cỏi. Hãy giữ bình tĩnh, không đôi co nóng giận, lưu bằng chứng và chia sẻ với thầy cô hoặc người thân."
        }
      },
      {
        "id": "rid_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "rid_end_scammed_m1",
            "sender": "system",
            "text": "Mâu thuẫn bị đẩy xa thành cãi vã, trả đũa hoặc ảnh hưởng nặng đến tinh thần học tập.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Mâu thuẫn bị đẩy xa thành cãi vã, trả đũa hoặc ảnh hưởng nặng đến tinh thần học tập.",
          "keyTakeaway": "Khi bị chế giễu trước nhóm đông, đừng đôi co nóng giận — hãy lưu bằng chứng và nhờ thầy cô/ba mẹ hỗ trợ tế nhị."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đọc những dòng tin nhắn mỉa mai giữa nhóm đông người",
        "detail": "Khoảng nghỉ 5 phút giúp bạn làm chủ cảm xúc thay vì nói ra điều làm mình hối tiếc hoặc khiến nhóm kia càng phấn khích trêu tiếp."
      },
      {
        "title": "Chiêu bài \"bạn nhạy cảm quá / chỉ đùa tí thôi\"",
        "detail": "Giao tiếp quyết đoán mà vẫn lịch sự giúp người chứng kiến trong lớp (đặc biệt các bạn im lặng) hiểu rõ giới hạn đúng đắn."
      },
      {
        "title": "Bị nhóm quay ngược lại cắt ảnh đổ lỗi cho bạn",
        "detail": "Dừng lại khi nhận ra sai lầm phản ứng nóng là bản lĩnh rất đáng quý. Bằng chứng đầy đủ theo trình tự thời gian sẽ nói rõ sự thật."
      },
      {
        "title": "Phát hiện còn lời nói xấu riêng & nguy cơ kéo dài ngày hôm sau",
        "detail": "Phát hiện có ít nhất một người bạn đứng cạnh giúp bạn vững tâm hơn, và sự vào cuộc tế nhị của người lớn sẽ giúp nhóm lớp học lại cách tôn trọng lẫn nhau."
      }
    ],
    "preventionChecklist": [
      "Bị chế giễu trước tập thể không phải vì bạn kém cỏi. Hãy giữ bình tĩnh, không đôi co nóng giận, lưu bằng chứng và chia sẻ với thầy cô hoặc người thân.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
