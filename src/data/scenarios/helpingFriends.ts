import type { Scenario } from '../../types/scenario';

export const helpingFriendScenarios: Scenario[] = [
  {
    "id": "ban-than-dang-gap-chuyen",
    "order": 23,
    "title": "Bạn thân bất ngờ nhắn tin tâm sự đang bị đe dọa và dặn \"tuyệt đối đừng kể với ai\"",
    "shortTitle": "Bạn thân đang gặp chuyện",
    "topicLabel": "Giúp bạn",
    "difficulty": "Trung bình",
    "durationMinutes": 6,
    "summary": "Lúc 21:15 tối thứ Sáu, Hà Anh nhắn tin với giọng run rẩy và rời rạc: bạn ấy đang bị một người lạ quen qua mạng đe dọa tung thông tin/ảnh ghép và ép phải lén gặp hoặc đưa tiền giữ kín. Câu quan trọng nhất bạn ấy van xin: “Cậu hứa tuyệt đối đừng nói với ba mẹ hay thầy cô nhé!”",
    "defaultPlayerName": "Tâm",
    "userRole": "{{USER_NAME}} — Người bạn thân thiết nhất mà Hà Anh tin tưởng mở lời cầu cứu lúc tối muộn.",
    "openingContext": "Lúc 21:15 tối thứ Sáu, Hà Anh nhắn tin với giọng run rẩy và rời rạc: bạn ấy đang bị một người lạ quen qua mạng đe dọa tung thông tin/ảnh ghép và ép phải lén gặp hoặc đưa tiền giữ kín. Câu quan trọng nhất bạn ấy van xin: “Cậu hứa tuyệt đối đừng nói với ba mẹ hay thầy cô nhé!”",
    "learningGoal": "Giúp bạn thật sự KHÔNG phải là giữ bí mật gây nguy hiểm cho bạn. Lắng nghe không phán xét, giữ bạn an toàn và cùng bạn tìm người lớn tin cậy mới là tình bạn chân chính.",
    "character": {
      "name": "Hà Anh",
      "roleLabel": "Bạn thân cùng lớp đang vô cùng hoảng loạn",
      "initials": "HA",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Bạn thân cùng lớp đang vô cùng hoảng loạn",
      "accentBg": "bg-blue-700"
    },
    "startNodeId": "hlp_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "hlp_n1",
        "stepNumber": 1,
        "tacticLabel": "Lắng nghe ban đầu & giữ nhịp bình tĩnh cho bạn thân",
        "messages": [
          {
            "id": "hlp_n1_m1",
            "sender": "contact",
            "text": "{{USER_NAME}} ơi tớ sợ lắm… Có người lạ đang đe dọa tớ trên mạng, bắt tớ sáng mai phải làm theo lời họ không thì tung hết lên nhóm trường. Cậu thề đừng nói cho ai biết nha, kể cả ba mẹ tớ!",
            "timeLabel": "21:15",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n1_a",
            "text": "Mình luôn ở đây nghe cậu kể và cậu không phải lỗi đâu. Nhưng vì sự an toàn của cậu, mình không thể hứa giấu kín mãi nếu chuyện gây nguy hiểm — tụi mình bình tĩnh xem cụ thể chuyện gì trước nhé!",
            "timeLabel": "21:15",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n2_empathy",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản hồi tuyệt vời! Vừa cho bạn cảm giác được lắng nghe, không bị phán xét, vừa trung thực về giới hạn an toàn (không hứa bừa giữ bí mật nguy hiểm)."
          },
          {
            "id": "hlp_n1_b",
            "text": "Trời ơi ai bảo cậu cả tin thế hả? Sao tự nhiên lại để người lạ nắm thóp vậy trời?",
            "timeLabel": "21:15",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n2_empathy",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Trách móc vào lúc bạn đang hoảng loạn sẽ khiến bạn ấy sợ hãi thu mình lại và ngừng kể sự thật!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình luôn ở đây nghe cậu kể và cậu không phải lỗi đâu. Nhưng vì sự an toàn của cậu, mình không thể hứa giấu kín mãi nếu chuyện gây nguy hiểm…"
          },
          {
            "id": "hlp_n1_c",
            "text": "Ừ tớ thề sống thề chết giữ bí mật tuyệt đối cho cậu, không bao giờ nói với ba mẹ hay thầy cô đâu!",
            "timeLabel": "21:15",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_n2_secret",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hứa giữ bí mật tuyệt đối trước một mối đe dọa nghiêm trọng sẽ khóa chặt cả hai bạn trong góc tối mà không có người lớn bảo vệ!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình luôn ở đây nghe cậu kể và cậu không phải lỗi đâu. Nhưng vì sự an toàn của cậu, mình không thể hứa giấu kín mãi nếu chuyện gây nguy hiểm…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "hlp_n2_empathy",
        "stepNumber": 2,
        "tacticLabel": "Bạn xin mượn tiền hoặc nhờ đi \"xử lý giùm\"",
        "messages": [
          {
            "id": "hlp_n2_empathy_m1",
            "sender": "contact",
            "text": "Họ đòi 1.500.000đ để xóa ảnh, tớ chỉ có 500.000đ thôi… Cậu cho tớ mượn 1.000.000đ (hoặc sáng mai đi gặp riêng người đó với tớ để thương lượng xóa nha)!",
            "timeLabel": "21:18",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n2_empathy_a",
            "text": "Mình rất thương cậu nhưng trả tiền không làm kẻ xấu dừng lại và đi gặp riêng cực kỳ nguy hiểm! Mình không thể giúp theo cách đó — tụi mình phải tìm cách an toàn hơn!",
            "timeLabel": "21:18",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n3_stop_harm",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Giúp bạn đúng cách là ngăn bạn bước vào cái bẫy lớn hơn, không phải gom tiền nuôi kẻ tống tiền hay cùng đi gặp kẻ xấu!"
          },
          {
            "id": "hlp_n2_empathy_b",
            "text": "Mình chưa dám cho vay nhưng hay là cậu nhắn thử xin họ giảm còn 500.000đ xem họ có đồng ý xóa không?",
            "timeLabel": "21:18",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n3_stop_harm",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thương lượng giá cả với kẻ đe dọa chỉ khuyến khích chúng bám theo ép tiếp lần sau!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình rất thương cậu nhưng trả tiền không làm kẻ xấu dừng lại và đi gặp riêng cực kỳ nguy hiểm! Mình không thể giúp theo cách đó — tụi mình p…"
          },
          {
            "id": "hlp_n2_empathy_c",
            "text": "Thôi để tớ gom hết tiền tiết kiệm cho cậu vay 1.000.000đ chuyển cho họ, hoặc sáng mai hai đứa mình lén đi gặp họ nói chuyện luôn!",
            "timeLabel": "21:18",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Cả hai phương án đều cực kỳ nguy hiểm: tiền chuyển đi không xóa được mối đe dọa, còn hai học sinh tự đi gặp người lạ đe dọa có thể dẫn tới nguy hiểm thân thể!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình rất thương cậu nhưng trả tiền không làm kẻ xấu dừng lại và đi gặp riêng cực kỳ nguy hiểm! Mình không thể giúp theo cách đó — tụi mình p…"
          }
        ]
      },
      {
        "id": "hlp_n2_secret",
        "stepNumber": 2,
        "tacticLabel": "Khi đã lỡ hứa giữ bí mật: Bạn càng dựa hết vào một mình bạn",
        "messages": [
          {
            "id": "hlp_n2_secret_m1",
            "sender": "contact",
            "text": "May có cậu giữ bí mật! Sáng mai cậu lén đi cùng tớ tới quán vắng kia đưa tiền cho họ xóa ảnh nha, cậu thề rồi không được phá lời hứa đó!",
            "timeLabel": "21:18",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n2_secret_a",
            "text": "Mình xin lỗi vì đã hứa vội, nhưng tính mạng và sự an toàn của cậu quan trọng hơn mọi lời hứa bí mật! Mình không thể đi gặp riêng kẻ xấu — mình phải cùng cậu báo người lớn!",
            "timeLabel": "21:18",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n3_stop_harm",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dám phá một lời hứa không an toàn để bảo vệ sự an toàn của bạn thân là hành động của người bạn chân chính nhất!"
          },
          {
            "id": "hlp_n2_secret_b",
            "text": "Tớ không đi đâu, cậu cũng đừng đi nhưng vì lỡ thề rồi nên tớ không dám kể cho ai đâu...",
            "timeLabel": "21:18",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n3_stop_harm",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hai người bạn cùng tuổi giữ bí mật khi bị tống tiền sẽ không có đủ công cụ pháp lý và tâm lý để thoát khỏi kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình xin lỗi vì đã hứa vội, nhưng tính mạng và sự an toàn của cậu quan trọng hơn mọi lời hứa bí mật! Mình không thể đi gặp riêng kẻ xấu — mì…"
          },
          {
            "id": "hlp_n2_secret_c",
            "text": "Vì lỡ hứa nên sáng mai mình trốn ba mẹ lén đi cùng Hà Anh tới điểm hẹn gặp người lạ kia!",
            "timeLabel": "21:18",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hai học sinh tự tới điểm hẹn vắng gặp kẻ đe dọa là tình huống rủi ro đặc biệt nghiêm trọng ngoài đời thực!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình xin lỗi vì đã hứa vội, nhưng tính mạng và sự an toàn của cậu quan trọng hơn mọi lời hứa bí mật! Mình không thể đi gặp riêng kẻ xấu — mì…"
          }
        ]
      },
      {
        "id": "hlp_n3_stop_harm",
        "stepNumber": 3,
        "tacticLabel": "Hướng dẫn bạn bảo toàn bằng chứng & không tự nhắn trả",
        "messages": [
          {
            "id": "hlp_n3_stop_harm_m1",
            "sender": "contact",
            "text": "Họ lại vừa nhắn giục nữa rồi kìa, bảo nếu không trả lời trong 5 phút là tung ngay! Tay tớ run quá định xóa sạch đoạn chat và nhắn xin lỗi họ luôn...",
            "timeLabel": "21:21",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n3_stop_harm_a",
            "text": "Nhanh chóng nhắc Hà Anh: Khoan xóa tin nhắn! Khoan trả lời! Hãy chụp màn hình toàn bộ bằng chứng, khóa trang cá nhân sang Riêng tư và chặn liên lạc sau khi lưu xong!",
            "timeLabel": "21:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n4_bridge_adult",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi bạn thân hoảng loạn tay run, một lời hướng dẫn bình tĩnh, rõ từng bước ngắn của bạn có giá trị vô cùng lớn!"
          },
          {
            "id": "hlp_n3_stop_harm_b",
            "text": "Bảo bạn cứ tắt máy đi ngủ đại đi, mai lên lớp rồi hai đứa tính sau cũng được...",
            "timeLabel": "21:21",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n4_bridge_adult",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Việc tắt máy nghỉ ngơi tạm thời có ích, nhưng cần lưu bằng chứng trước và kết nối người lớn ngay trong tối để giải tỏa nỗi sợ cho bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Nhanh chóng nhắc Hà Anh: Khoan xóa tin nhắn! Khoan trả lời! Hãy chụp màn hình toàn bộ bằng chứng, khóa trang cá nhân sang Riêng tư và chặn l…"
          },
          {
            "id": "hlp_n3_stop_harm_c",
            "text": "Xúi bạn nhắn thẳng vào nick kẻ đó chửi lại hoặc tự xóa hết sạch tin nhắn rồi lặng im một mình!",
            "timeLabel": "21:21",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chửi lại làm kẻ xấu kích động phát tán ngay, còn xóa sạch tin nhắn làm mất hết bằng chứng để cơ quan chức năng xử lý bảo vệ bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Nhanh chóng nhắc Hà Anh: Khoan xóa tin nhắn! Khoan trả lời! Hãy chụp màn hình toàn bộ bằng chứng, khóa trang cá nhân sang Riêng tư và chặn l…"
          }
        ]
      },
      {
        "id": "hlp_n4_bridge_adult",
        "stepNumber": 4,
        "tacticLabel": "Làm \"cầu nối\" giúp bạn mở lời với người lớn tin cậy",
        "messages": [
          {
            "id": "hlp_n4_bridge_adult_m1",
            "sender": "contact",
            "text": "Tớ biết là nên báo người lớn nhưng tớ sợ ba mẹ la mắng hoặc buồn lắm… Tớ không dám tự mở lời đâu {{USER_NAME}} ơi!",
            "timeLabel": "21:25",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n4_bridge_adult_a",
            "text": "Đề nghị đồng hành cụ thể: “Nếu cậu ngại nói một mình, mình sẽ đi cùng cậu gặp cô giáo tâm lý / người thân cậu tin nhất, hoặc tụi mình cùng gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật) để nghe hướng dẫn trước!”",
            "timeLabel": "21:25",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n5_hotline",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất tinh tế và ấm áp! Giúp bạn chọn một người lớn bạn thấy an toàn nhất và đề nghị đi cùng làm giảm đi rất nhiều nỗi sợ hãi ban đầu."
          },
          {
            "id": "hlp_n4_bridge_adult_b",
            "text": "Vậy để mình tự đi kể toẹt với cả nhóm bạn thân trong lớp coi có ai nghĩ ra cách giúp cậu không!",
            "timeLabel": "21:25",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n5_hotline",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng bao giờ mang bí mật nhạy cảm của bạn kể lan cho nhóm bạn cùng tuổi — điều đó chỉ làm bạn thấy bị phản bội và tin đồn lan khắp lớp!",
            "saferAlternative": "Ưu tiên cách an toàn: Đề nghị đồng hành cụ thể: “Nếu cậu ngại nói một mình, mình sẽ đi cùng cậu gặp cô giáo tâm lý / người thân cậu tin nhất, hoặc tụi mình cùng g…"
          },
          {
            "id": "hlp_n4_bridge_adult_c",
            "text": "Thôi cậu sợ bị mắng vậy thì đừng nói với ai hết, cứ ôm chuyện này im lặng mãi đi...",
            "timeLabel": "21:25",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đẩy bạn quay lại sự im lặng cô độc khiến mối đe dọa vẫn lơ lửng và sức khỏe tinh thần của bạn ấy bị tổn hại nghiêm trọng.",
            "saferAlternative": "Ưu tiên cách an toàn: Đề nghị đồng hành cụ thể: “Nếu cậu ngại nói một mình, mình sẽ đi cùng cậu gặp cô giáo tâm lý / người thân cậu tin nhất, hoặc tụi mình cùng g…"
          }
        ]
      },
      {
        "id": "hlp_n5_hotline",
        "stepNumber": 5,
        "tacticLabel": "Bạn bộc lộ cảm giác suy sụp & tuyệt vọng nhẹ",
        "messages": [
          {
            "id": "hlp_n5_hotline_m1",
            "sender": "contact",
            "text": "Tự nhiên tớ thấy mệt mỏi quá, cảm giác như mình hỏng hết rồi không muốn đi học nữa…",
            "timeLabel": "21:30",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n5_hotline_a",
            "text": "Khẳng định chân thành: “Cậu là người bị hại, không hề hỏng gì cả! Mình luôn bên cậu. Bây giờ mình gọi luôn ba mẹ cậu / thầy cô tin cậy hoặc 111 ngay tối nay nhé — mình không để cậu ở một mình lúc này đâu!”",
            "timeLabel": "21:30",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_n6_aftercare",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi bạn thân có dấu hiệu suy sụp tinh thần mạnh, chủ động kết nối ngay với người lớn/gia đình bạn ấy (dù bạn còn e ngại) là quyết định cứu nguy quan trọng nhất!"
          },
          {
            "id": "hlp_n5_hotline_b",
            "text": "Gửi một câu động viên qua loa \"cố lên rồi sẽ ổn thôi mà\" rồi tự đi ngủ sớm.",
            "timeLabel": "21:30",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_n6_aftercare",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng bao giờ để một người bạn đang rất tuyệt vọng phải tự đối diện một mình suốt đêm mà không có người lớn hay sự quan tâm thật sự bên cạnh!",
            "saferAlternative": "Ưu tiên cách an toàn: Khẳng định chân thành: “Cậu là người bị hại, không hề hỏng gì cả! Mình luôn bên cậu. Bây giờ mình gọi luôn ba mẹ cậu / thầy cô tin cậy hoặc …"
          },
          {
            "id": "hlp_n5_hotline_c",
            "text": "Nhắn lại bảo bạn tự cố giấu hết đi cho khỏi phiền gia đình, chuyện qua rồi ngủ một giấc là hết!",
            "timeLabel": "21:30",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Phớt lờ dấu hiệu kiệt quệ tinh thần của bạn thân là vô cùng nguy hiểm. Luôn kết nối ngay với người lớn có trách nhiệm bảo vệ bạn ấy!",
            "saferAlternative": "Ưu tiên cách an toàn: Khẳng định chân thành: “Cậu là người bị hại, không hề hỏng gì cả! Mình luôn bên cậu. Bây giờ mình gọi luôn ba mẹ cậu / thầy cô tin cậy hoặc …"
          }
        ]
      },
      {
        "id": "hlp_n6_aftercare",
        "stepNumber": 6,
        "tacticLabel": "Giữ trọn lòng tin & bảo vệ sự riêng tư cho bạn",
        "messages": [
          {
            "id": "hlp_n6_aftercare_m1",
            "sender": "system",
            "text": "Nhờ bạn đi cùng kết nối nhẹ nhàng với gia đình và giáo viên, ba mẹ Hà Anh đã ôm con an ủi, lưu toàn bộ bằng chứng để báo cơ quan chức năng xử lý kẻ đe dọa. Sáng hôm sau, vài bạn trong lớp tò mò hỏi: “Sao hôm qua nghe phong thanh Hà Anh có chuyện gì trên mạng vậy?”",
            "timeLabel": "21:55",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hlp_n6_aftercare_a",
            "text": "Bảo vệ sự riêng tư cho bạn thân: nói khéo “Bạn ấy ổn rồi, mọi người đừng hỏi thêm để bạn thoải mái nhé” — và tiếp tục ở bên chơi cùng bạn như bình thường.",
            "timeLabel": "21:55",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hlp_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn không chỉ cứu bạn khỏi kẻ xấu mà còn giữ trọn danh dự và sự bình yên cho bạn thân giữa tập thể lớp!"
          },
          {
            "id": "hlp_n6_aftercare_b",
            "text": "Lỡ kể sơ sơ câu chuyện cho 1–2 bạn khác nghe vì muốn mọi người thông cảm cho Hà Anh.",
            "timeLabel": "21:55",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hlp_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù ý tốt, chuyện nhạy cảm của bạn bè không nên truyền tay nhau — hãy để chính bạn ấy quyết định ai nên biết.",
            "saferAlternative": "Ưu tiên cách an toàn: Bảo vệ sự riêng tư cho bạn thân: nói khéo “Bạn ấy ổn rồi, mọi người đừng hỏi thêm để bạn thoải mái nhé” — và tiếp tục ở bên chơi cùng bạn nh…"
          },
          {
            "id": "hlp_n6_aftercare_c",
            "text": "Kể tường tận hết chuyện Hà Anh bị đe dọa cho cả nhóm bạn nghe để giải đáp tò mò!",
            "timeLabel": "21:55",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hlp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiết lộ bí mật cá nhân của bạn thân cho cả lớp gây tổn thương sâu sắc và làm mất đi niềm tin bạn ấy gửi gắm ở bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Bảo vệ sự riêng tư cho bạn thân: nói khéo “Bạn ấy ổn rồi, mọi người đừng hỏi thêm để bạn thoải mái nhé” — và tiếp tục ở bên chơi cùng bạn nh…"
          }
        ]
      },
      {
        "id": "hlp_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hlp_end_safe_m1",
            "sender": "system",
            "text": "Bạn là một người bạn tuyệt vời: lắng nghe không trách móc, không tiếp tay giữ bí mật nguy hiểm, ngăn việc trả tiền/gặp riêng, làm cầu nối với người lớn và giữ kín danh dự cho bạn thân.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn là một người bạn tuyệt vời: lắng nghe không trách móc, không tiếp tay giữ bí mật nguy hiểm, ngăn việc trả tiền/gặp riêng, làm cầu nối với người lớn và giữ kín danh dự cho bạn thân.",
          "keyTakeaway": "Giúp bạn thật sự KHÔNG phải là giữ bí mật gây nguy hiểm cho bạn. Lắng nghe không phán xét, giữ bạn an toàn và cùng bạn tìm người lớn tin cậy mới là tình bạn chân chính."
        }
      },
      {
        "id": "hlp_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hlp_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã bảo vệ được bạn khỏi mối đe dọa lớn, nhưng có lúc đã lỡ trách móc, hứa giữ bí mật nguy hiểm hoặc sơ ý kể chuyện cho bạn khác. Hãy luôn nhớ an toàn đứng trên mọi lời hứa!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã bảo vệ được bạn khỏi mối đe dọa lớn, nhưng có lúc đã lỡ trách móc, hứa giữ bí mật nguy hiểm hoặc sơ ý kể chuyện cho bạn khác. Hãy luôn nhớ an toàn đứng trên mọi lời hứa!",
          "keyTakeaway": "Giúp bạn thật sự KHÔNG phải là giữ bí mật gây nguy hiểm cho bạn. Lắng nghe không phán xét, giữ bạn an toàn và cùng bạn tìm người lớn tin cậy mới là tình bạn chân chính."
        }
      },
      {
        "id": "hlp_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hlp_end_scammed_m1",
            "sender": "system",
            "text": "Quyết định gom tiền trả kẻ xấu, tự đi gặp riêng, bỏ mặc hoặc làm lộ chuyện riêng tư đã khiến cả hai bạn rơi vào rủi ro nghiêm trọng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Quyết định gom tiền trả kẻ xấu, tự đi gặp riêng, bỏ mặc hoặc làm lộ chuyện riêng tư đã khiến cả hai bạn rơi vào rủi ro nghiêm trọng.",
          "keyTakeaway": "Giúp bạn thật sự = Lắng nghe – Lưu bằng chứng – Kết nối người lớn / 111 – Bảo vệ riêng tư của bạn."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Lắng nghe ban đầu & giữ nhịp bình tĩnh cho bạn thân",
        "detail": "Phản hồi tuyệt vời! Vừa cho bạn cảm giác được lắng nghe, không bị phán xét, vừa trung thực về giới hạn an toàn (không hứa bừa giữ bí mật nguy hiểm)."
      },
      {
        "title": "Bạn xin mượn tiền hoặc nhờ đi \"xử lý giùm\"",
        "detail": "Giúp bạn đúng cách là ngăn bạn bước vào cái bẫy lớn hơn, không phải gom tiền nuôi kẻ tống tiền hay cùng đi gặp kẻ xấu!"
      },
      {
        "title": "Khi đã lỡ hứa giữ bí mật: Bạn càng dựa hết vào một mình bạn",
        "detail": "Dám phá một lời hứa không an toàn để bảo vệ sự an toàn của bạn thân là hành động của người bạn chân chính nhất!"
      },
      {
        "title": "Hướng dẫn bạn bảo toàn bằng chứng & không tự nhắn trả",
        "detail": "Khi bạn thân hoảng loạn tay run, một lời hướng dẫn bình tĩnh, rõ từng bước ngắn của bạn có giá trị vô cùng lớn!"
      }
    ],
    "preventionChecklist": [
      "Giúp bạn thật sự KHÔNG phải là giữ bí mật gây nguy hiểm cho bạn. Lắng nghe không phán xét, giữ bạn an toàn và cùng bạn tìm người lớn tin cậy mới là tình bạn chân chính.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
