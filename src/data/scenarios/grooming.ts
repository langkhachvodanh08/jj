import type { Scenario } from '../../types/scenario';

export const groomingScenarios: Scenario[] = [
  {
    "id": "nguoi-la-lam-quen-tao-long-tin",
    "order": 24,
    "title": "Người lạ nhắn tin khen ngợi, lắng nghe quá nhanh rồi dần dò lịch sinh hoạt gia đình",
    "shortTitle": "Người lạ làm quen tạo lòng tin",
    "topicLabel": "Dụ dỗ",
    "difficulty": "Trung bình",
    "durationMinutes": 6,
    "summary": "Lúc 20:05 tối thứ Tư, sau khi bạn đăng một bài chia sẻ ngắn về áp lực thi cử trên nhóm sở thích, một tài khoản lớn tuổi hơn nhắn tin riêng an ủi rất dịu dàng. Khác với kiểu dụ đầu tư hay vay tiền, người này chưa hề nhắc đến tiền bạc — chỉ liên tục khen bạn “trưởng thành khác hẳn bạn bè cùng tuổi” và kiên nhẫn hỏi han đời sống riêng.",
    "defaultPlayerName": "Thư",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 đang cảm thấy hơi áp lực học tập và ít có người lắng nghe ở nhà.",
    "openingContext": "Lúc 20:05 tối thứ Tư, sau khi bạn đăng một bài chia sẻ ngắn về áp lực thi cử trên nhóm sở thích, một tài khoản lớn tuổi hơn nhắn tin riêng an ủi rất dịu dàng. Khác với kiểu dụ đầu tư hay vay tiền, người này chưa hề nhắc đến tiền bạc — chỉ liên tục khen bạn “trưởng thành khác hẳn bạn bè cùng tuổi” và kiên nhẫn hỏi han đời sống riêng.",
    "learningGoal": "Dụ dỗ trực tuyến (grooming) thường bắt đầu không phải bằng đe dọa, mà bằng lời khen quá mức, sự đồng cảm vội vã và nỗ lực tách bạn khỏi gia đình để tạo sự phụ thuộc.",
    "character": {
      "name": "Anh Minh Khôi",
      "roleLabel": "Người lạ mới kết bạn qua bình luận ở một trang s",
      "initials": "MK",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Người lạ mới kết bạn qua bình luận ở một trang sở thích vẽ/nhiếp ảnh",
      "accentBg": "bg-indigo-700"
    },
    "startNodeId": "grm_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "grm_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh trúng nhu cầu được công nhận & khen ngợi quá mức",
        "messages": [
          {
            "id": "grm_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, anh đọc bình luận của em trong nhóm vẽ mà thấy ấn tượng lắm. Em mới học cấp 2–3 mà suy nghĩ sâu sắc, trưởng thành hơn hẳn mấy bạn bằng tuổi luôn đó!",
            "timeLabel": "20:05",
            "delayMs": 500
          },
          {
            "id": "grm_n1_m2",
            "sender": "contact",
            "text": "Nhìn em có vẻ đang hơi mệt chuyện học hành đúng không? Kể anh nghe đi, anh rảnh suốt buổi tối chỉ để nghe em tâm sự thôi.",
            "timeLabel": "20:05",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "grm_n1_a",
            "text": "Cảm ơn anh đã động viên ạ, nhưng mình chỉ trao đổi về chủ đề vẽ trên nhóm chung thôi chứ không chia sẻ chuyện riêng tư với người mới quen đâu ạ.",
            "timeLabel": "20:05",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n2_flatter",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Lời khen \"trưởng thành hơn bạn cùng tuổi\" là câu mở đầu rất quen thuộc của hành vi dụ dỗ (grooming). Đặt rõ ranh giới ngay từ đầu giúp bạn giữ an toàn!"
          },
          {
            "id": "grm_n1_b",
            "text": "Dạ em cảm ơn anh khen, dạo này bài vở hơi nhiều với ở nhà ba mẹ cũng hay nhắc nhở nên hơi buồn chút ạ...",
            "timeLabel": "20:05",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n2_flatter",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tâm sự nỗi buồn thật với một người hoàn toàn xa lạ khiến họ lập tức nắm được \"điểm yếu cảm xúc\" để tiếp cận sâu hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn anh đã động viên ạ, nhưng mình chỉ trao đổi về chủ đề vẽ trên nhóm chung thôi chứ không chia sẻ chuyện riêng tư với người mới quen đâ…"
          },
          {
            "id": "grm_n1_c",
            "text": "Dạ đúng rồi anh ơi, chẳng ai ở nhà chịu hiểu em cả! Chỉ có anh mới nói chuyện dễ chịu vậy thôi, mình kết bạn thân nha!",
            "timeLabel": "20:05",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_n2_isolate",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Gắn bó cảm xúc quá nhanh với người lạ trên mạng tạo kẽ hở lớn để họ dẫn dắt và tách dần bạn khỏi những người thật sự bảo vệ bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn anh đã động viên ạ, nhưng mình chỉ trao đổi về chủ đề vẽ trên nhóm chung thôi chứ không chia sẻ chuyện riêng tư với người mới quen đâ…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grm_n2_flatter",
        "stepNumber": 2,
        "tacticLabel": "Tạo cảm giác \"chỉ hai người hiểu nhau\" & gieo nghi ngờ về gia đình",
        "messages": [
          {
            "id": "grm_n2_flatter_m1",
            "sender": "contact",
            "text": "Anh hiểu cảm giác đó lắm, hồi trước anh cũng hay bị người lớn áp đặt mà chẳng chịu lắng nghe. Nhiều khi ba mẹ hay bạn bè thật chỉ làm mình thêm áp lực, chỉ có người ngoài như anh mới nhìn ra giá trị thật của em thôi.",
            "timeLabel": "20:09",
            "delayMs": 500
          },
          {
            "id": "grm_n2_flatter_m2",
            "sender": "contact",
            "text": "Mình có thể giữ khung chat này làm \"góc bí mật\" riêng của hai đứa được không? Đừng kể ba mẹ kẻo người lớn lại nghĩ lung tung cấm em lên mạng.",
            "timeLabel": "20:09",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "grm_n2_flatter_a",
            "text": "Ba mẹ có thể đôi lúc nghiêm khắc nhưng luôn mong điều tốt cho mình. Bất kỳ người lạ nào khuyên mình giấu kín gia đình đều là dấu hiệu đáng cảnh giác!",
            "timeLabel": "20:09",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n3_probe_routine",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tín hiệu đỏ lớn nhất của dụ dỗ là câu \"đừng kể cho ba mẹ/thầy cô biết\" — nhằm cắt đứt mạng lưới bảo vệ xung quanh bạn."
          },
          {
            "id": "grm_n2_flatter_b",
            "text": "Cũng đúng là nói ra sợ ba mẹ la thật... Mình tạm không kể với ba mẹ đâu nhưng cũng không muốn gọi là \"bí mật\" quá.",
            "timeLabel": "20:09",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n3_probe_routine",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Sự im lặng vẫn chính là điều kẻ dụ dỗ mong muốn — càng ít người biết cuộc trò chuyện, họ càng dễ kiểm soát nhịp độ hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Ba mẹ có thể đôi lúc nghiêm khắc nhưng luôn mong điều tốt cho mình. Bất kỳ người lạ nào khuyên mình giấu kín gia đình đều là dấu hiệu đáng c…"
          },
          {
            "id": "grm_n2_flatter_c",
            "text": "Ừm em đồng ý giữ bí mật riêng với anh thôi, ba mẹ em mà biết chắc thu điện thoại mất!",
            "timeLabel": "20:09",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_n3_schedule",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Khi đã đồng ý lập \"góc bí mật\" với người lạ, bạn vô tình mở cánh cửa để họ nâng dần mức độ đòi hỏi riêng tư ở các bước kế tiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Ba mẹ có thể đôi lúc nghiêm khắc nhưng luôn mong điều tốt cho mình. Bất kỳ người lạ nào khuyên mình giấu kín gia đình đều là dấu hiệu đáng c…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grm_n2_isolate",
        "stepNumber": 2,
        "tacticLabel": "Củng cố sự phụ thuộc & cô lập khỏi bạn bè, gia đình",
        "messages": [
          {
            "id": "grm_n2_isolate_m1",
            "sender": "contact",
            "text": "Ngoan lắm! Sau này có chuyện gì buồn cứ nhắn riêng cho anh trước tiên nha, đừng kể với bạn cùng lớp hay ba mẹ — tụi nó hay nói linh tinh còn người lớn thì chẳng hiểu thế hệ em đâu.",
            "timeLabel": "20:09",
            "delayMs": 500
          },
          {
            "id": "grm_n2_isolate_m2",
            "sender": "contact",
            "text": "À mà bình thường buổi tối mấy giờ ba mẹ em mới đi làm về, và em có phòng riêng không?",
            "timeLabel": "20:09",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "grm_n2_isolate_a",
            "text": "Khoan đã! Tại sao anh lại hỏi giờ ba mẹ em đi làm về và chuyện phòng riêng? Em dừng lại ở đây, không trả lời thông tin sinh hoạt gia đình đâu!",
            "timeLabel": "20:09",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n3_probe_routine",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản xạ phanh lại cực kỳ quan trọng! Người bạn tử tế trên mạng không bao giờ cần biết lịch vắng nhà của ba mẹ bạn."
          },
          {
            "id": "grm_n2_isolate_b",
            "text": "Em có phòng riêng nhưng em thấy hỏi giờ ba mẹ về hơi ngại nên không nói đâu nha.",
            "timeLabel": "20:09",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n3_probe_routine",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Vẫn lỡ xác nhận thông tin \"có phòng riêng\"! Với người lạ, hãy giữ kín mọi chi tiết về không gian sống và lịch sinh hoạt.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tại sao anh lại hỏi giờ ba mẹ em đi làm về và chuyện phòng riêng? Em dừng lại ở đây, không trả lời thông tin sinh hoạt gia đình đâ…"
          },
          {
            "id": "grm_n2_isolate_c",
            "text": "Dạ ba mẹ em hay về muộn tầm 20h30, em ở phòng riêng tầng 2 nên nói chuyện thoải mái lắm ạ!",
            "timeLabel": "20:09",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_n3_schedule",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiết lộ rõ khung giờ ba mẹ vắng nhà và vị trí phòng riêng khiến bạn đối diện rủi ro an toàn cực kỳ cao cả trên mạng lẫn ngoài đời.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tại sao anh lại hỏi giờ ba mẹ em đi làm về và chuyện phòng riêng? Em dừng lại ở đây, không trả lời thông tin sinh hoạt gia đình đâ…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grm_n3_probe_routine",
        "stepNumber": 3,
        "tacticLabel": "Chuyển sang dò thói quen, trường học & ảnh đời thường",
        "messages": [
          {
            "id": "grm_n3_probe_routine_m1",
            "sender": "contact",
            "text": "Anh hỏi quan tâm thôi mà! Vậy để anh em quen hơn, em học trường nào, lớp mấy và hay tan học lúc mấy giờ? Gửi anh xem một tấm ảnh em đang ở nhà cho anh biết mặt \"nhà thiết kế tương lai\" nha!",
            "timeLabel": "20:13",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grm_n3_probe_routine_a",
            "text": "Mình tuyệt đối không chia sẻ tên trường, giờ tan học hay ảnh cá nhân/ảnh ở nhà cho người chưa quen biết ngoài đời!",
            "timeLabel": "20:13",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n4_app_move",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ xấu có thể ghép từ tên trường + giờ tan học + ảnh đồng phục để xác định chính xác địa điểm sinh hoạt hằng ngày của bạn."
          },
          {
            "id": "grm_n3_probe_routine_b",
            "text": "Em không gửi ảnh đâu, nhưng em nói tên quận đang sống thôi cho anh dễ tưởng tượng nhé.",
            "timeLabel": "20:13",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n4_app_move",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng nhượng bộ từng chút một (\"chỉ nói quận thôi\") — chiêu thu thập thông tin nhỏ giọt giúp kẻ xấu ghép đủ hồ sơ vị trí của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chia sẻ tên trường, giờ tan học hay ảnh cá nhân/ảnh ở nhà cho người chưa quen biết ngoài đời!"
          },
          {
            "id": "grm_n3_probe_routine_c",
            "text": "Em gửi tạm tấm ảnh em mặc đồ ở nhà chụp bàn học với tên trường em đây ạ, anh xem xong xóa giúp em nha!",
            "timeLabel": "20:13",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_n4_app_move",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Một khi ảnh và tên trường đã gửi đi, bạn không còn khả năng kiểm soát xem họ có xóa hay lưu lại để gây áp lực về sau hay không.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không chia sẻ tên trường, giờ tan học hay ảnh cá nhân/ảnh ở nhà cho người chưa quen biết ngoài đời!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grm_n3_schedule",
        "stepNumber": 3,
        "tacticLabel": "Tận dụng việc bạn đã tin tưởng để dò sâu ranh giới cá nhân",
        "messages": [
          {
            "id": "grm_n3_schedule_m1",
            "sender": "contact",
            "text": "Tuyệt lắm, anh thấy tin em hoàn toàn rồi đó! Bây giờ em thử kể về một bí mật chưa từng nói với ai, hoặc gửi ảnh chụp em rõ mặt khi đang ở phòng riêng để chứng minh mình tin nhau nha!",
            "timeLabel": "20:13",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grm_n3_schedule_a",
            "text": "Em nhận ra mọi chuyện đang đi quá xa rồi! Người thật sự quan tâm sẽ tôn trọng ranh giới riêng tư chứ không ép gửi ảnh hay đòi nắm bí mật. Em dừng lại ngay!",
            "timeLabel": "20:13",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n4_app_move",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tuyệt vời vì bạn đã kịp nhìn ra bài thử \"chứng minh lòng tin\" và dừng trước khi trao thêm thông tin nguy hiểm."
          },
          {
            "id": "grm_n3_schedule_b",
            "text": "Em ngại gửi ảnh mặt trong phòng lắm, hay em chỉ kể một chuyện riêng nho nhỏ ở lớp thôi được không anh?",
            "timeLabel": "20:13",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n4_app_move",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù chỉ kể \"bí mật nhỏ\", kẻ dụ dỗ vẫn có thể lưu lại để về sau dùng chính câu chuyện đó tạo áp lực hoặc hù dọa bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Em nhận ra mọi chuyện đang đi quá xa rồi! Người thật sự quan tâm sẽ tôn trọng ranh giới riêng tư chứ không ép gửi ảnh hay đòi nắm bí mật. Em…"
          },
          {
            "id": "grm_n3_schedule_c",
            "text": "Dạ em tin anh mà, em gửi cả ảnh rõ mặt ở phòng riêng lẫn bí mật riêng tư nhất của em đây ạ!",
            "timeLabel": "20:13",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Trao thông tin nhạy cảm, bí mật cá nhân và ảnh trong phòng riêng cho người lạ khiến bạn dễ rơi thẳng vào bẫy thao túng và tống tiền cảm xúc.",
            "saferAlternative": "Ưu tiên cách an toàn: Em nhận ra mọi chuyện đang đi quá xa rồi! Người thật sự quan tâm sẽ tôn trọng ranh giới riêng tư chứ không ép gửi ảnh hay đòi nắm bí mật. Em…"
          }
        ]
      },
      {
        "id": "grm_n4_app_move",
        "stepNumber": 4,
        "tacticLabel": "Rủ chuyển sang ứng dụng nhắn tin ít kiểm duyệt hơn",
        "messages": [
          {
            "id": "grm_n4_app_move_m1",
            "sender": "contact",
            "text": "Trên mạng xã hội này hay bị khóa tin nhắn với ba mẹ kiểm tra máy lắm! Em tải ứng dụng nhắn tin riêng này (ít lưu lịch sử, có chế độ tự xóa tin sau 10 giây) để hai anh em trò chuyện thoải mái hơn nha!",
            "timeLabel": "20:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grm_n4_app_move_a",
            "text": "Mình không chuyển sang ứng dụng tự xóa tin nhắn với người lạ! Chế độ tự xóa chỉ làm mất bằng chứng khi xảy ra chuyện không hay thôi.",
            "timeLabel": "20:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n5_guilt",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chuyển nền tảng sang app có tính năng tự xóa tin nhắn là bước chuẩn bị quen thuộc để che giấu hành vi xâm hại/thao túng."
          },
          {
            "id": "grm_n4_app_move_b",
            "text": "Ủa sao phải đổi ứng dụng vậy anh? Nhắn ở đây cũng tiện mà, em lười tải thêm app mới lắm.",
            "timeLabel": "20:17",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n5_guilt",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Từ chối khéo là ổn, nhưng tốt hơn là bạn nên dứt khoát dừng hẳn cuộc trò chuyện thay vì để đối phương tiếp tục nài nỉ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không chuyển sang ứng dụng tự xóa tin nhắn với người lạ! Chế độ tự xóa chỉ làm mất bằng chứng khi xảy ra chuyện không hay thôi."
          },
          {
            "id": "grm_n4_app_move_c",
            "text": "Dạ được đó, để em tải app tự xóa tin nhắn đó về rồi kết bạn nói chuyện đêm khuya với anh luôn nha!",
            "timeLabel": "20:17",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bước vào không gian hoàn toàn riêng tư và tự xóa dấu vết khiến bạn mất đi mọi bằng chứng tự vệ khi đối phương bắt đầu gây áp lực.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không chuyển sang ứng dụng tự xóa tin nhắn với người lạ! Chế độ tự xóa chỉ làm mất bằng chứng khi xảy ra chuyện không hay thôi."
          }
        ]
      },
      {
        "id": "grm_n5_guilt",
        "stepNumber": 5,
        "tacticLabel": "Đổi giọng sang tủi thân, thao túng cảm xúc khi bị từ chối",
        "messages": [
          {
            "id": "grm_n5_guilt_m1",
            "sender": "contact",
            "text": "Em không tin anh thật à? Nãy giờ anh ngồi nghe em tâm sự cả buổi mà giờ em lại nghi ngờ anh như người xấu… Thôi nếu em coi thường lòng tốt của anh vậy thì anh buồn lắm đấy!",
            "timeLabel": "20:21",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grm_n5_guilt_a",
            "text": "Mình không có nghĩa vụ phải làm vừa lòng hay \"bù đắp cảm xúc\" cho một người lạ trên mạng bằng cách bỏ qua ranh giới an toàn của chính mình!",
            "timeLabel": "20:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_n6_support",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đóng vai bị tổn thương (\"anh buồn lắm vì em nghi ngờ anh\") là đòn thao túng tâm lý cực phổ biến nhằm khiến bạn thấy áy náy mà nhượng bộ."
          },
          {
            "id": "grm_n5_guilt_b",
            "text": "Em xin lỗi anh đừng buồn nha, không phải em nghi anh xấu đâu, chỉ là em hơi ngại chút thôi...",
            "timeLabel": "20:21",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_n6_support",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Vội xin lỗi khiến kẻ dụ dỗ lấy lại thế thượng phong và càng đẩy nhanh yêu cầu gặp mặt hoặc ảnh riêng.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không có nghĩa vụ phải làm vừa lòng hay \"bù đắp cảm xúc\" cho một người lạ trên mạng bằng cách bỏ qua ranh giới an toàn của chính mình!"
          },
          {
            "id": "grm_n5_guilt_c",
            "text": "Thôi em xin lỗi anh nhiều, để em gửi ảnh cá nhân hoặc chuyển qua app riêng chứng minh em thật sự tin anh nha!",
            "timeLabel": "20:21",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nhượng bộ vì sợ làm người lạ buồn chính là cách nhiều bạn trẻ trượt sâu vào bẫy dụ dỗ trực tuyến.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không có nghĩa vụ phải làm vừa lòng hay \"bù đắp cảm xúc\" cho một người lạ trên mạng bằng cách bỏ qua ranh giới an toàn của chính mình!"
          }
        ]
      },
      {
        "id": "grm_n6_support",
        "stepNumber": 6,
        "tacticLabel": "Ngắt kết nối & chia sẻ với người lớn đáng tin cậy",
        "messages": [
          {
            "id": "grm_n6_support_m1",
            "sender": "system",
            "text": "Khi bạn giữ vững ranh giới, tài khoản Anh Minh Khôi tiếp tục thả biểu cảm buồn rồi nhắn thêm: “Cuối tuần này anh ghé gần khu em chơi, hay hai anh em gặp nhau chút cho hết hiểu lầm nhé?”",
            "timeLabel": "20:25",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grm_n6_support_a",
            "text": "Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo tài khoản, chia sẻ thật với ba mẹ / người lớn tin cậy (hoặc gọi tổng đài bảo vệ trẻ em 111 nếu cần người lắng nghe bảo mật) và tìm bạn bè, gia đình ngoài đời để tâm sự khi áp lực.",
            "timeLabel": "20:25",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grm_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã xử lý trọn vẹn! Nhu cầu được lắng nghe luôn xứng đáng — nhưng hãy chia sẻ nó với những người an toàn và tôn trọng ranh giới của bạn."
          },
          {
            "id": "grm_n6_support_b",
            "text": "Mình chặn tài khoản đó nhưng không kể cho ba mẹ hay ai biết, vì sợ người lớn hỏi nhiều.",
            "timeLabel": "20:25",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grm_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chặn được người lạ là rất tốt, nhưng kể với một người lớn tin cậy sẽ giúp bạn có thêm lá chắn an toàn và không phải gánh áp lực một mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo tài khoản, chia sẻ thật với ba mẹ / người lớn tin cậy (hoặc gọi tổng đài bảo vệ trẻ …"
          },
          {
            "id": "grm_n6_support_c",
            "text": "Thôi anh đã nhiệt tình thế thì cuối tuần em ra gặp một chút cho khỏi hiểu lầm nha, em không nói với ba mẹ đâu!",
            "timeLabel": "20:25",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grm_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đồng ý giữ bí mật đi gặp một người lạ đã nhiều lần cố vượt ranh giới riêng tư là tình huống đặc biệt nguy hiểm ngoài đời thực.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp màn hình đoạn chat làm bằng chứng, chặn và báo cáo tài khoản, chia sẻ thật với ba mẹ / người lớn tin cậy (hoặc gọi tổng đài bảo vệ trẻ …"
          }
        ]
      },
      {
        "id": "grm_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grm_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã nhận diện tinh tế quy trình dụ dỗ từng bước (khen ngợi quá mức → tách khỏi gia đình → dò lịch sinh hoạt → đổi sang app tự xóa → thao túng cảm xúc), giữ vững ranh giới và tìm đúng người tin cậy.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã nhận diện tinh tế quy trình dụ dỗ từng bước (khen ngợi quá mức → tách khỏi gia đình → dò lịch sinh hoạt → đổi sang app tự xóa → thao túng cảm xúc), giữ vững ranh giới và tìm đúng người tin cậy.",
          "keyTakeaway": "Dụ dỗ trực tuyến (grooming) thường bắt đầu không phải bằng đe dọa, mà bằng lời khen quá mức, sự đồng cảm vội vã và nỗ lực tách bạn khỏi gia đình để tạo sự phụ thuộc."
        }
      },
      {
        "id": "grm_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grm_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã dừng lại kịp trước khi rơi vào tình huống nghiêm trọng nhưng cần cảnh giác sớm hơn với việc kể chuyện buồn riêng tư, giờ giấc gia đình hay ảnh cá nhân cho người mới quen qua mạng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã dừng lại kịp trước khi rơi vào tình huống nghiêm trọng nhưng cần cảnh giác sớm hơn với việc kể chuyện buồn riêng tư, giờ giấc gia đình hay ảnh cá nhân cho người mới quen qua mạng.",
          "keyTakeaway": "Dụ dỗ trực tuyến (grooming) thường bắt đầu không phải bằng đe dọa, mà bằng lời khen quá mức, sự đồng cảm vội vã và nỗ lực tách bạn khỏi gia đình để tạo sự phụ thuộc."
        }
      },
      {
        "id": "grm_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grm_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã để người lạ kéo vào ứng dụng riêng, nắm thông tin/ảnh nhạy cảm hoặc đồng ý gặp riêng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã để người lạ kéo vào ứng dụng riêng, nắm thông tin/ảnh nhạy cảm hoặc đồng ý gặp riêng.",
          "keyTakeaway": "Người thật sự tốt không bao giờ khuyên bạn giấu gia đình — nếu gặp chuyện khó nói, hãy tìm người lớn tin cậy hoặc gọi 111 (miễn phí, bảo mật)."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh trúng nhu cầu được công nhận & khen ngợi quá mức",
        "detail": "Lời khen \"trưởng thành hơn bạn cùng tuổi\" là câu mở đầu rất quen thuộc của hành vi dụ dỗ (grooming). Đặt rõ ranh giới ngay từ đầu giúp bạn giữ an toàn!"
      },
      {
        "title": "Tạo cảm giác \"chỉ hai người hiểu nhau\" & gieo nghi ngờ về gia đình",
        "detail": "Tín hiệu đỏ lớn nhất của dụ dỗ là câu \"đừng kể cho ba mẹ/thầy cô biết\" — nhằm cắt đứt mạng lưới bảo vệ xung quanh bạn."
      },
      {
        "title": "Củng cố sự phụ thuộc & cô lập khỏi bạn bè, gia đình",
        "detail": "Phản xạ phanh lại cực kỳ quan trọng! Người bạn tử tế trên mạng không bao giờ cần biết lịch vắng nhà của ba mẹ bạn."
      },
      {
        "title": "Chuyển sang dò thói quen, trường học & ảnh đời thường",
        "detail": "Kẻ xấu có thể ghép từ tên trường + giờ tan học + ảnh đồng phục để xác định chính xác địa điểm sinh hoạt hằng ngày của bạn."
      }
    ],
    "preventionChecklist": [
      "Dụ dỗ trực tuyến (grooming) thường bắt đầu không phải bằng đe dọa, mà bằng lời khen quá mức, sự đồng cảm vội vã và nỗ lực tách bạn khỏi gia đình để tạo sự phụ thuộc.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "moi-tham-gia-nhom-kin",
    "order": 25,
    "title": "Lời mời vào nhóm chat kín \"tâm sự không kiểm duyệt\" với luật ngầm bắt buộc",
    "shortTitle": "Mời tham gia nhóm kín",
    "topicLabel": "Dụ dỗ",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 22:00 tối thứ Năm, một tài khoản giới thiệu bạn là \"được chọn vào nhóm kín đặc quyền\" trên một ứng dụng nhắn tin ít kiểm duyệt. Nhóm có hơn 200 thành viên, ai cũng để biệt danh ẩn danh và có dòng ghim cảnh báo: “Vào là phải tuân theo luật ngầm, cấm chụp màn hình mang ra ngoài.”",
    "defaultPlayerName": "Minh",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 tò mò vì nghe giới thiệu nhóm chia sẻ “tài liệu hot, góc tâm sự bí mật và thử thách riêng”.",
    "openingContext": "Lúc 22:00 tối thứ Năm, một tài khoản giới thiệu bạn là \"được chọn vào nhóm kín đặc quyền\" trên một ứng dụng nhắn tin ít kiểm duyệt. Nhóm có hơn 200 thành viên, ai cũng để biệt danh ẩn danh và có dòng ghim cảnh báo: “Vào là phải tuân theo luật ngầm, cấm chụp màn hình mang ra ngoài.”",
    "learningGoal": "Mọi nhóm kín bắt buộc giấu người lớn, cấm chụp màn hình và yêu cầu \"ảnh/bí mật làm tin\" để gia nhập đều tiềm ẩn nguy cơ dụ dỗ, lan truyền nội dung xấu hoặc tống tiền.",
    "character": {
      "name": "Quản trị viên Hội Kín VIP",
      "roleLabel": "Tài khoản mời riêng qua tin nhắn trên cộng đồng ",
      "initials": "HK",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản mời riêng qua tin nhắn trên cộng đồng học sinh",
      "accentBg": "bg-rose-700"
    },
    "startNodeId": "grp_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "grp_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào sự tò mò & cảm giác \"được đặc cách chọn lựa\"",
        "messages": [
          {
            "id": "grp_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, bên mình thấy bạn năng động nên mời riêng bạn vào Nhóm Kín Đêm Khuya (không công khai tìm kiếm). Trong đây toàn chuyện \"hot\", tâm sự riêng và nhiều nội dung không đăng trên mạng xã hội thường được!",
            "timeLabel": "22:00",
            "delayMs": 500
          },
          {
            "id": "grp_n1_m2",
            "sender": "contact",
            "text": "Link mời sắp hết hạn sau 5 phút, bấm vào tham gia ngay để khỏi lỡ suất nha!",
            "timeLabel": "22:00",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "grp_n1_a",
            "text": "Mình không tham gia nhóm kín ẩn danh trên ứng dụng lạ khi không rõ nội dung và người quản lý là ai. Cảm giác tò mò không đáng để đánh đổi an toàn cá nhân!",
            "timeLabel": "22:00",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n2_rules",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất bản lĩnh! Kẻ xấu luôn dán nhãn \"đặc quyền\", \"bí mật\", \"giới hạn 5 phút\" để kích thích sự tò mò của tuổi trẻ."
          },
          {
            "id": "grp_n1_b",
            "text": "Ủa trong nhóm đó có hoạt động gì cụ thể mà không đăng công khai được vậy bạn?",
            "timeLabel": "22:00",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n2_rules",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tò mò hỏi thêm thường kéo bạn nghe những lời mô tả hấp dẫn giả tạo để dụ bạn bấm vào link nhóm kín.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không tham gia nhóm kín ẩn danh trên ứng dụng lạ khi không rõ nội dung và người quản lý là ai. Cảm giác tò mò không đáng để đánh đổi an…"
          },
          {
            "id": "grp_n1_c",
            "text": "Nghe thú vị quá, để mình bấm link vào xem thử mọi người đang bàn chuyện gì nha!",
            "timeLabel": "22:00",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_n2_inside",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chỉ cần bước vào nhóm ẩn danh ít kiểm duyệt, bạn đã rất dễ bị kéo vào áp lực đám đông và tiếp xúc nội dung không lành mạnh.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không tham gia nhóm kín ẩn danh trên ứng dụng lạ khi không rõ nội dung và người quản lý là ai. Cảm giác tò mò không đáng để đánh đổi an…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grp_n2_rules",
        "stepNumber": 2,
        "tacticLabel": "Công bố \"luật ngầm\" đòi ẩn danh & cấm báo người lớn",
        "messages": [
          {
            "id": "grp_n2_rules_m1",
            "sender": "contact",
            "text": "Đơn giản lắm, trong nhóm chỉ có 3 luật ngầm thôi: (1) Không bao giờ nói cho gia đình/thầy cô biết nhóm tồn tại, (2) Cấm chụp màn hình, (3) Thành viên mới phải gửi 1 \"bài xác minh\" riêng tư để chứng minh không phải người đi mách lẻo!",
            "timeLabel": "22:03",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n2_rules_a",
            "text": "Nhóm an toàn lành mạnh không bao giờ có luật \"cấm kể người lớn\" và \"đòi thông tin riêng làm tin\"! Đây chắc chắn là dấu hiệu của nhóm xấu, mình từ chối ngay.",
            "timeLabel": "22:03",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n3_verify_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bắt thành viên mới tự nộp \"vật làm tin\" (bí mật hoặc ảnh riêng) thực chất là cách khóa chặt bạn bằng đòn tống tiền về sau."
          },
          {
            "id": "grp_n2_rules_b",
            "text": "Sao luật nhóm gắt vậy ạ? Nếu mình chỉ vào xem im lặng không đăng bài thì có được miễn bước xác minh không?",
            "timeLabel": "22:03",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n3_verify_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù chỉ định \"xem im lặng\", bạn vẫn đang chấp nhận ở trong môi trường có nguy cơ phát tán nội dung độc hại hoặc bị lợi dụng làm nạn nhân tiếp theo.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhóm an toàn lành mạnh không bao giờ có luật \"cấm kể người lớn\" và \"đòi thông tin riêng làm tin\"! Đây chắc chắn là dấu hiệu của nhóm xấu, mì…"
          },
          {
            "id": "grp_n2_rules_c",
            "text": "Ừm mình bấm vào nhóm rồi, nhưng thấy mọi người nhắc liên tục đòi \"bài xác minh\" thì phải gửi cái gì đây?",
            "timeLabel": "22:03",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_n3_peer_push",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dừng ngay trước khi gửi bất kỳ thứ gì! Bạn vẫn còn cơ hội thoát nhóm an toàn ngay lúc này.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhóm an toàn lành mạnh không bao giờ có luật \"cấm kể người lớn\" và \"đòi thông tin riêng làm tin\"! Đây chắc chắn là dấu hiệu của nhóm xấu, mì…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "grp_n2_inside",
        "stepNumber": 2,
        "tacticLabel": "Áp lực đám đông ngay khi vừa bước chân vào nhóm",
        "messages": [
          {
            "id": "grp_n2_inside_m1",
            "sender": "contact",
            "text": "Chào mừng {{USER_NAME}} vào nhóm! Ở đây ai mới vào cũng phải \"nộp lệ phí niềm tin\": gửi 1 ảnh rõ mặt cầm mảnh giấy ghi tên hoặc chia sẻ 1 chuyện riêng khó nói để admin duyệt, không là bị cả nhóm gắn thẻ trêu \"kẻ hèn\" rồi đá ra ngoài đó!",
            "timeLabel": "22:03",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n2_inside_a",
            "text": "Không đời nào mình gửi ảnh xác minh hay chuyện riêng cho nhóm lạ! Thà bị gắn thẻ đá ra ngoài còn hơn trao thông tin cho kẻ xấu!",
            "timeLabel": "22:03",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n3_verify_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cú thoát cực kỳ dứt khoát! Nhớ rằng \"bị đá ra khỏi nhóm xấu\" thực ra là tin vui nhất cho sự an toàn của bạn."
          },
          {
            "id": "grp_n2_inside_b",
            "text": "Hay mình chỉ gửi một tấm ảnh che nửa mặt cho đỡ lộ nha, đừng chọc mình là được...",
            "timeLabel": "22:03",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n3_verify_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chỉ cần gửi bất kỳ ảnh nào mang dấu hiệu riêng (phòng, quần áo, tóc, tay), kẻ xấu vẫn có thể dò ra hoặc chế ghép gây áp lực sau này.",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào mình gửi ảnh xác minh hay chuyện riêng cho nhóm lạ! Thà bị gắn thẻ đá ra ngoài còn hơn trao thông tin cho kẻ xấu!"
          },
          {
            "id": "grp_n2_inside_c",
            "text": "Mình gửi luôn ảnh rõ mặt cầm giấy ghi tên và cả tên trường đây, admin duyệt cho mình ở lại nhóm nha!",
            "timeLabel": "22:03",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa tự trao bằng chứng nhận dạng cá nhân cho nhóm ẩn danh không kiểm soát — nguy cơ bị chế ảnh, lan truyền hoặc đe dọa là rất lớn!",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào mình gửi ảnh xác minh hay chuyện riêng cho nhóm lạ! Thà bị gắn thẻ đá ra ngoài còn hơn trao thông tin cho kẻ xấu!"
          }
        ]
      },
      {
        "id": "grp_n3_verify_trap",
        "stepNumber": 3,
        "tacticLabel": "Hù dọa đã \"lỡ giữ tên\" & dụ mời thêm bạn bè",
        "messages": [
          {
            "id": "grp_n3_verify_trap_m1",
            "sender": "contact",
            "text": "Hoặc nếu bạn ngại tự xác minh thì mời thêm 3 bạn cùng lớp vào nhóm thay thế là được miễn ngay! Rất nhiều học sinh khác cũng chọn cách đó đấy, không mất gì đâu.",
            "timeLabel": "22:07",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n3_verify_trap_a",
            "text": "Mình tuyệt đối không kéo bạn bè cùng lớp vào một nhóm kín mờ ám! Mình dừng hẳn tại đây.",
            "timeLabel": "22:07",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n4_dm_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất có trách nhiệm! Chiêu \"mời 3 bạn để được miễn xác minh\" là cơ chế lan truyền giúp kẻ xấu săn thêm nhiều nạn nhân học sinh cùng lúc."
          },
          {
            "id": "grp_n3_verify_trap_b",
            "text": "Để mình hỏi thử một đứa bạn xem nó có tò mò nhóm này không đã...",
            "timeLabel": "22:07",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n4_dm_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng chia sẻ link mời nhóm kín đáng ngờ cho bạn bè — chính lời rủ của bạn có thể khiến bạn thân gặp rủi ro thay vì bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không kéo bạn bè cùng lớp vào một nhóm kín mờ ám! Mình dừng hẳn tại đây."
          },
          {
            "id": "grp_n3_verify_trap_c",
            "text": "Vậy mình copy link nhóm kín gửi thẳng vào nhóm chat bạn thân mời thêm 3 đứa vào cho xong lượt nhé!",
            "timeLabel": "22:07",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đẩy bạn bè của mình vào một nhóm kín ẩn danh thiếu kiểm duyệt gây nguy cơ nghiêm trọng cho cả tập thể.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không kéo bạn bè cùng lớp vào một nhóm kín mờ ám! Mình dừng hẳn tại đây."
          }
        ]
      },
      {
        "id": "grp_n3_peer_push",
        "stepNumber": 3,
        "tacticLabel": "Dùng nick ảo \"bạn cùng tuổi\" dụ gửi nội dung riêng tư",
        "messages": [
          {
            "id": "grp_n3_peer_push_m1",
            "sender": "contact",
            "text": "[Một tài khoản ẩn danh trong nhóm nhắn riêng] Ê {{USER_NAME}}, tụi bằng tuổi mình cũng mới gửi ảnh giới thiệu hết rồi nè, vui lắm chứ có sao đâu! Bạn gửi 1 tấm ảnh riêng tư qua tin nhắn admin đi, xong có cả quà thẻ cào nữa á!",
            "timeLabel": "22:07",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n3_peer_push_a",
            "text": "Tài khoản ẩn danh \"nói tụi mình cũng gửi hết rồi\" rất có thể chỉ là nick phụ do admin tự lập để dụ người mới! Mình rời nhóm và chặn ngay!",
            "timeLabel": "22:07",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n4_dm_trap",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Trong nhóm kín, rất nhiều \"thành viên nhiệt tình\" thực chất là nick chim mồi do chính kẻ điều hành giả dạng."
          },
          {
            "id": "grp_n3_peer_push_b",
            "text": "Thật không bạn? Sao lại còn được tặng thẻ cào nữa vậy, bạn kể rõ trước khi mình gửi được không?",
            "timeLabel": "22:07",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n4_dm_trap",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hỏi tiếp cho thấy bạn vẫn dao động trước lời dụ — tốt nhất là nhấn nút rời nhóm ngay lập tức.",
            "saferAlternative": "Ưu tiên cách an toàn: Tài khoản ẩn danh \"nói tụi mình cũng gửi hết rồi\" rất có thể chỉ là nick phụ do admin tự lập để dụ người mới! Mình rời nhóm và chặn ngay!"
          },
          {
            "id": "grp_n3_peer_push_c",
            "text": "Mọi người đều gửi rồi thì mình cũng gửi 1 ảnh riêng tư để nhận thẻ cào và hòa nhập cùng nhóm nhé!",
            "timeLabel": "22:07",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ảnh riêng tư gửi cho admin ẩn danh có thể lập tức bị sao chép, lan truyền trong nhóm kín hoặc biến thành công cụ đe dọa tống tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Tài khoản ẩn danh \"nói tụi mình cũng gửi hết rồi\" rất có thể chỉ là nick phụ do admin tự lập để dụ người mới! Mình rời nhóm và chặn ngay!"
          }
        ]
      },
      {
        "id": "grp_n4_dm_trap",
        "stepNumber": 4,
        "tacticLabel": "Chuyển sang đe dọa nhẹ \"ghi nhận tên bạn rồi\"",
        "messages": [
          {
            "id": "grp_n4_dm_trap_m1",
            "sender": "contact",
            "text": "Ủa định chạy à? Tụi này lưu hết ảnh đại diện trang cá nhân của bạn rồi nha! Nếu bạn thoát nhóm ngang hoặc đi mách thầy cô là nhóm đăng lên mạng bảo bạn tự xin vào nhóm xấu đấy!",
            "timeLabel": "22:11",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n4_dm_trap_a",
            "text": "Ảnh đại diện công khai không chứng minh điều gì xấu, và mình là người từ chối rõ ràng! Lời dọa này chỉ để ép mình im lặng. Mình chụp màn hình bằng chứng ngay!",
            "timeLabel": "22:11",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n5_report",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ xấu luôn sợ nạn nhân lưu bằng chứng và báo cáo — giữ bình tĩnh và chụp màn hình là đòn phản công an toàn nhất."
          },
          {
            "id": "grp_n4_dm_trap_b",
            "text": "Xin đừng đăng lên mạng nha, mình thoát im lặng thôi hứa không kể với ai đâu...",
            "timeLabel": "22:11",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n5_report",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhắn hứa \"không kể với ai\" càng khiến kẻ xấu yên tâm rằng chúng có thể tiếp tục dụ dỗ các học sinh khác mà không bị phát hiện.",
            "saferAlternative": "Ưu tiên cách an toàn: Ảnh đại diện công khai không chứng minh điều gì xấu, và mình là người từ chối rõ ràng! Lời dọa này chỉ để ép mình im lặng. Mình chụp màn hìn…"
          },
          {
            "id": "grp_n4_dm_trap_c",
            "text": "Sợ bị nói xấu quá, thôi mình chấp nhận làm theo yêu cầu gửi ảnh/link xác minh để họ xóa tên mình ra!",
            "timeLabel": "22:11",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Sợ hãi làm theo một lần sẽ trao cho kẻ xấu bằng chứng thật để ép bạn mãi mãi về sau.",
            "saferAlternative": "Ưu tiên cách an toàn: Ảnh đại diện công khai không chứng minh điều gì xấu, và mình là người từ chối rõ ràng! Lời dọa này chỉ để ép mình im lặng. Mình chụp màn hìn…"
          }
        ]
      },
      {
        "id": "grp_n5_report",
        "stepNumber": 5,
        "tacticLabel": "Rời nhóm an toàn & báo cáo đúng cách",
        "messages": [
          {
            "id": "grp_n5_report_m1",
            "sender": "system",
            "text": "Bạn đã thoát khỏi khung chat với quản trị viên nhóm kín và vẫn chưa gửi bất kỳ ảnh hay thông tin riêng nào. Bây giờ bạn xử lý tiếp thế nào?",
            "timeLabel": "22:15",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n5_report_a",
            "text": "Chặn và báo cáo cả tài khoản quản trị viên lẫn nhóm kín trên ứng dụng, kiểm tra lại quyền riêng tư (chặn người lạ tự thêm vào nhóm), lưu bằng chứng và chia sẻ với ba mẹ/thầy cô tin cậy.",
            "timeLabel": "22:15",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_n6_after",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chỉnh cài đặt \"không cho người lạ tự thêm vào nhóm\" là bước phòng thủ kỹ thuật cực kỳ hiệu quả!"
          },
          {
            "id": "grp_n5_report_b",
            "text": "Thoát nhóm rồi xóa luôn ứng dụng đó đi cho yên, không báo cáo và không kể cho ai.",
            "timeLabel": "22:15",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_n6_after",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bạn đã tự bảo vệ được mình, nhưng nếu có thời gian hãy nhớ báo cáo nhóm xấu và kể với người lớn nếu thấy lo lắng.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn và báo cáo cả tài khoản quản trị viên lẫn nhóm kín trên ứng dụng, kiểm tra lại quyền riêng tư (chặn người lạ tự thêm vào nhóm), lưu bằn…"
          },
          {
            "id": "grp_n5_report_c",
            "text": "Giữ lại link nhóm kín trong máy, thỉnh thoảng vào xem lén coi trong đó nói gì tiếp cho đỡ tò mò!",
            "timeLabel": "22:15",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ở lại hoặc quay lại \"xem lén\" vẫn đặt bạn trước nguy cơ bị lôi kéo, tiếp xúc nội dung độc hại hoặc bị bấm nhầm link lạ.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn và báo cáo cả tài khoản quản trị viên lẫn nhóm kín trên ứng dụng, kiểm tra lại quyền riêng tư (chặn người lạ tự thêm vào nhóm), lưu bằn…"
          }
        ]
      },
      {
        "id": "grp_n6_after",
        "stepNumber": 6,
        "tacticLabel": "Cảnh báo tinh tế cho bạn bè cùng lớp",
        "messages": [
          {
            "id": "grp_n6_after_m1",
            "sender": "system",
            "text": "Giờ ra chơi, một bạn trong lớp hào hứng khoe: “Ê tối qua có người mời tao vô cái Nhóm Kín Đêm Khuya vui lắm, định vào thử nè!”",
            "timeLabel": "07:45 sáng hôm sau",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "grp_n6_after_a",
            "text": "Nhắc bạn ngay bằng kinh nghiệm thật: nhóm đó có dấu hiệu dụ dỗ (luật ngầm giấu gia đình, ép nộp ảnh/mời 3 bạn, dọa tung tin). Cùng bạn báo thầy cô phụ trách nếu nhóm đang rủ rê nhiều học sinh trong trường!",
            "timeLabel": "07:45 sáng hôm sau",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "grp_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kịp thời lên tiếng giúp bảo vệ cả bạn bè và ngăn một đường dây nhóm kín xâm nhập vào trường học!"
          },
          {
            "id": "grp_n6_after_b",
            "text": "Chỉ nói khéo \"thôi đừng vào\" mà không giải thích lý do hay nhờ người lớn hỗ trợ cảnh báo chung.",
            "timeLabel": "07:45 sáng hôm sau",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "grp_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Khi không nói rõ thủ đoạn, sự tò mò vẫn dễ khiến bạn ấy bấm link vào thử sau đó.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắc bạn ngay bằng kinh nghiệm thật: nhóm đó có dấu hiệu dụ dỗ (luật ngầm giấu gia đình, ép nộp ảnh/mời 3 bạn, dọa tung tin). Cùng bạn báo t…"
          },
          {
            "id": "grp_n6_after_c",
            "text": "Đổi ý xin bạn cho đi cùng xem chung bằng điện thoại bạn ấy cho đỡ bị phát hiện!",
            "timeLabel": "07:45 sáng hôm sau",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "grp_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dùng chung máy xem nhóm xấu vẫn khiến cả hai bạn đối diện cùng rủi ro thông tin và tâm lý.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắc bạn ngay bằng kinh nghiệm thật: nhóm đó có dấu hiệu dụ dỗ (luật ngầm giấu gia đình, ép nộp ảnh/mời 3 bạn, dọa tung tin). Cùng bạn báo t…"
          }
        ]
      },
      {
        "id": "grp_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grp_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã vượt qua sự tò mò và áp lực đám đông, không gửi thông tin xác minh, không kéo bạn bè vào rủi ro, biết tắt quyền tự thêm nhóm và kịp thời cảnh báo lớp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã vượt qua sự tò mò và áp lực đám đông, không gửi thông tin xác minh, không kéo bạn bè vào rủi ro, biết tắt quyền tự thêm nhóm và kịp thời cảnh báo lớp.",
          "keyTakeaway": "Mọi nhóm kín bắt buộc giấu người lớn, cấm chụp màn hình và yêu cầu \"ảnh/bí mật làm tin\" để gia nhập đều tiềm ẩn nguy cơ dụ dỗ, lan truyền nội dung xấu hoặc tống tiền."
        }
      },
      {
        "id": "grp_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grp_end_partial_m1",
            "sender": "system",
            "text": "Bạn thoát được khỏi nhóm kín nhưng có lúc lỡ bấm tham gia hoặc chưa báo cáo/cảnh báo kịp thời cho bạn bè xung quanh.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn thoát được khỏi nhóm kín nhưng có lúc lỡ bấm tham gia hoặc chưa báo cáo/cảnh báo kịp thời cho bạn bè xung quanh.",
          "keyTakeaway": "Mọi nhóm kín bắt buộc giấu người lớn, cấm chụp màn hình và yêu cầu \"ảnh/bí mật làm tin\" để gia nhập đều tiềm ẩn nguy cơ dụ dỗ, lan truyền nội dung xấu hoặc tống tiền."
        }
      },
      {
        "id": "grp_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "grp_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã gửi ảnh xác minh riêng tư, làm theo luật ngầm hoặc phát tán link nhóm xấu cho bạn bè.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã gửi ảnh xác minh riêng tư, làm theo luật ngầm hoặc phát tán link nhóm xấu cho bạn bè.",
          "keyTakeaway": "Nhóm nào cấm kể gia đình và bắt nộp bí mật làm tin đều là nhóm không an toàn — rời ngay, báo cáo và tìm người lớn / 111."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào sự tò mò & cảm giác \"được đặc cách chọn lựa\"",
        "detail": "Rất bản lĩnh! Kẻ xấu luôn dán nhãn \"đặc quyền\", \"bí mật\", \"giới hạn 5 phút\" để kích thích sự tò mò của tuổi trẻ."
      },
      {
        "title": "Công bố \"luật ngầm\" đòi ẩn danh & cấm báo người lớn",
        "detail": "Bắt thành viên mới tự nộp \"vật làm tin\" (bí mật hoặc ảnh riêng) thực chất là cách khóa chặt bạn bằng đòn tống tiền về sau."
      },
      {
        "title": "Áp lực đám đông ngay khi vừa bước chân vào nhóm",
        "detail": "Cú thoát cực kỳ dứt khoát! Nhớ rằng \"bị đá ra khỏi nhóm xấu\" thực ra là tin vui nhất cho sự an toàn của bạn."
      },
      {
        "title": "Hù dọa đã \"lỡ giữ tên\" & dụ mời thêm bạn bè",
        "detail": "Rất có trách nhiệm! Chiêu \"mời 3 bạn để được miễn xác minh\" là cơ chế lan truyền giúp kẻ xấu săn thêm nhiều nạn nhân học sinh cùng lúc."
      }
    ],
    "preventionChecklist": [
      "Mọi nhóm kín bắt buộc giấu người lớn, cấm chụp màn hình và yêu cầu \"ảnh/bí mật làm tin\" để gia nhập đều tiềm ẩn nguy cơ dụ dỗ, lan truyền nội dung xấu hoặc tống tiền.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "tang-qua-doi-thong-tin-ca-nhan",
    "order": 26,
    "title": "Fanclub lạ tặng miễn phí hộp quà phụ kiện thần tượng tận nhà để đổi lấy thông tin học sinh",
    "shortTitle": "Tặng quà đổi thông tin cá nhân",
    "topicLabel": "Dụ dỗ",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 17:35 chiều thứ Bảy, một tài khoản lạ nhắn riêng báo sẽ gửi tặng bạn miễn phí một hộp quà phụ kiện thần tượng (trị giá 500.000đ) hoàn toàn không thu phí ship — chỉ cần điền “thông tin xác nhận học sinh chính chủ” (tên trường, giờ tan học, địa chỉ nhà, ảnh mặc đồng phục và số điện thoại ba mẹ).",
    "defaultPlayerName": "Ngọc",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 yêu thích nhóm nhạc/nghệ sĩ nổi tiếng và rất muốn sở hữu bộ phụ kiện phiên bản giới hạn.",
    "openingContext": "Lúc 17:35 chiều thứ Bảy, một tài khoản lạ nhắn riêng báo sẽ gửi tặng bạn miễn phí một hộp quà phụ kiện thần tượng (trị giá 500.000đ) hoàn toàn không thu phí ship — chỉ cần điền “thông tin xác nhận học sinh chính chủ” (tên trường, giờ tan học, địa chỉ nhà, ảnh mặc đồng phục và số điện thoại ba mẹ).",
    "learningGoal": "Dữ liệu cá nhân đời thực (địa chỉ nhà, tên trường, giờ tan học, số điện thoại người thân, ảnh đồng phục) còn giá trị và nguy hiểm gấp nhiều lần một món quà miễn phí.",
    "character": {
      "name": "Kho Quà Fan Idol",
      "roleLabel": "Tài khoản tự xưng nhà tài trợ câu lạc bộ người h",
      "initials": "KF",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản tự xưng nhà tài trợ câu lạc bộ người hâm mộ",
      "accentBg": "bg-emerald-700"
    },
    "startNodeId": "gft_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "gft_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào sở thích thần tượng bằng quà vật lý miễn phí 100%",
        "messages": [
          {
            "id": "gft_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, bên mình đang có đợt tặng miễn phí hộp quà phụ kiện thần tượng chính hãng (thẻ bo góc + móc khóa + lightstick mini, trị giá 500.000đ) cho 10 fan may mắn — miễn cả tiền ship luôn nha!",
            "timeLabel": "17:35",
            "delayMs": 500
          },
          {
            "id": "gft_n1_m2",
            "sender": "contact",
            "text": "Bạn thích nhận mẫu nào thì nhắn lại để mình giữ hộp ngay nhé!",
            "timeLabel": "17:35",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "gft_n1_a",
            "text": "Cảm ơn nhưng mình không nhận quà miễn phí từ tài khoản không rõ nguồn gốc. Để mình tự kiểm tra xem trang chính thức của fanclub/nhãn hàng có sự kiện này không đã.",
            "timeLabel": "17:35",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n2_data_form",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khác với bẫy mã QR hay skin game, chiêu tặng quà vật lý miễn phí thường nhắm thẳng tới việc thu thập thông tin định danh ngoài đời thực của học sinh!"
          },
          {
            "id": "gft_n1_b",
            "text": "Ôi thích quá ạ! Nhưng sao tự nhiên lại miễn phí cả tiền ship luôn vậy shop?",
            "timeLabel": "17:35",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n2_data_form",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đặt câu hỏi là tự nhiên, nhưng sự hào hứng sẽ khiến kẻ xấu ngay lập tức tung \"mẫu xác nhận thông tin học sinh\" để khai thác dữ liệu.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn nhưng mình không nhận quà miễn phí từ tài khoản không rõ nguồn gốc. Để mình tự kiểm tra xem trang chính thức của fanclub/nhãn hàng có…"
          },
          {
            "id": "gft_n1_c",
            "text": "Dạ mình chọn mẫu số 1 nha! Mình gửi luôn địa chỉ nhà riêng với số điện thoại để shop chốt đơn gửi sớm giúp mình nhé!",
            "timeLabel": "17:35",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_n2_shipping_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Gửi thẳng địa chỉ nhà và số điện thoại cho người lạ trên mạng để nhận quà \"miễn phí\" là rủi ro bảo mật đời thực cực kỳ lớn!",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn nhưng mình không nhận quà miễn phí từ tài khoản không rõ nguồn gốc. Để mình tự kiểm tra xem trang chính thức của fanclub/nhãn hàng có…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "gft_n2_data_form",
        "stepNumber": 2,
        "tacticLabel": "Đòi trọn bộ dữ liệu đời thực dưới mác \"xác nhận fan học sinh\"",
        "messages": [
          {
            "id": "gft_n2_data_form_m1",
            "sender": "contact",
            "text": "Vì quà tặng dành riêng cho học sinh tránh bị người lớn gom bán lại, bạn điền giúp mình: (1) Họ tên đầy đủ, (2) Tên trường & lớp, (3) Giờ tan học mỗi ngày, (4) Địa chỉ nhà riêng, (5) Số điện thoại ba mẹ để bên mình gửi tận cổng trường hoặc tận nhà nha!",
            "timeLabel": "17:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n2_data_form_a",
            "text": "Khoan đã! Gửi một hộp quà phụ kiện nhỏ chẳng bao giờ cần biết tên trường, giờ tan học hay số điện thoại ba mẹ! Mình tuyệt đối không điền!",
            "timeLabel": "17:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n3_uniform_ask",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nhận ra sự phi lý ngay lập tức! Hồ sơ này không phải để giao hàng — nó có thể dùng để lừa đảo ba mẹ, giả danh trường học hoặc theo dõi ngoài đời!"
          },
          {
            "id": "gft_n2_data_form_b",
            "text": "Mình gửi mỗi tên trường với giờ tan học cho bạn tin là học sinh thôi nha, chứ không gửi địa chỉ nhà đâu.",
            "timeLabel": "17:38",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n3_uniform_ask",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Lộ tên trường + giờ tan học đã đủ giúp người lạ xác định đúng nơi và đúng giờ bạn xuất hiện một mình ngoài cổng trường!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Gửi một hộp quà phụ kiện nhỏ chẳng bao giờ cần biết tên trường, giờ tan học hay số điện thoại ba mẹ! Mình tuyệt đối không điền!"
          },
          {
            "id": "gft_n2_data_form_c",
            "text": "Dạ mình điền đủ cả họ tên, trường lớp, giờ tan học, địa chỉ nhà với số điện thoại ba mẹ gửi bạn rồi đó!",
            "timeLabel": "17:38",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_n3_after_leak",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa trao trọn bộ hồ sơ cá nhân nhạy cảm! Từ thông tin này, kẻ xấu có thể dựng kịch bản gọi điện giả danh thầy cô/bắt cóc lừa tiền ba mẹ hoặc tiếp cận bạn ngoài cổng trường!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Gửi một hộp quà phụ kiện nhỏ chẳng bao giờ cần biết tên trường, giờ tan học hay số điện thoại ba mẹ! Mình tuyệt đối không điền!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "gft_n2_shipping_trap",
        "stepNumber": 2,
        "tacticLabel": "Khai thác tiếp từ địa chỉ nhà đã lộ",
        "messages": [
          {
            "id": "gft_n2_shipping_trap_m1",
            "sender": "contact",
            "text": "Đã ghi nhận địa chỉ nhà rồi nha {{USER_NAME}}! À shipper bên mình hay giao tầm chiều tối, bạn nói rõ mấy giờ nhà bạn thường vắng ba mẹ và cho xin số điện thoại ba mẹ + tên trường để lỡ không gặp thì shipper gọi hoặc ghé cổng trường đưa tận tay luôn nhé!",
            "timeLabel": "17:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n2_shipping_trap_a",
            "text": "Dừng lại ngay! Giao hàng bình thường không bao giờ hỏi giờ nhà vắng người lớn hay số điện thoại ba mẹ để ghé cổng trường! Mình hủy nhận quà ngay lập tức!",
            "timeLabel": "17:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n3_uniform_ask",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phanh lại kịp lúc khi phát hiện câu hỏi cực kỳ bất thường về lịch vắng nhà! Hãy kể ngay cho ba mẹ biết việc bạn đã lỡ gửi địa chỉ."
          },
          {
            "id": "gft_n2_shipping_trap_b",
            "text": "Mình không nói giờ ba mẹ vắng đâu, chỉ nói số điện thoại của mẹ để shipper gọi thôi nha.",
            "timeLabel": "17:38",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n3_uniform_ask",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giao thêm số điện thoại phụ huynh khiến kẻ xấu có ngay cặp dữ liệu (địa chỉ nhà + số mẹ + tên bạn) để gọi điện lừa đảo người thân!",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Giao hàng bình thường không bao giờ hỏi giờ nhà vắng người lớn hay số điện thoại ba mẹ để ghé cổng trường! Mình hủy nhận quà …"
          },
          {
            "id": "gft_n2_shipping_trap_c",
            "text": "Dạ tầm 16h30 em tan học về là ở nhà một mình tới 19h ạ, số điện thoại ba mẹ em đây, anh bảo shipper ghé đúng giờ đó nha!",
            "timeLabel": "17:38",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiết lộ chính xác khung giờ bạn ở nhà một mình cùng địa chỉ thực tế tạo ra nguy cơ mất an toàn thân thể đặc biệt nghiêm trọng!",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Giao hàng bình thường không bao giờ hỏi giờ nhà vắng người lớn hay số điện thoại ba mẹ để ghé cổng trường! Mình hủy nhận quà …"
          }
        ]
      },
      {
        "id": "gft_n3_uniform_ask",
        "stepNumber": 3,
        "tacticLabel": "Dụ chụp ảnh mặc đồng phục \"check đúng học sinh\"",
        "messages": [
          {
            "id": "gft_n3_uniform_ask_m1",
            "sender": "contact",
            "text": "Vậy đơn giản hơn nè, bạn chỉ cần chụp nhanh 1 tấm ảnh rõ mặt mặc đồng phục trường (thấy rõ bảng tên/phù hiệu) để bên mình xác nhận bạn đúng là fan học sinh rồi mình gửi mã quà tới nhận ở tiệm tạp hóa gần nhà cũng được!",
            "timeLabel": "17:41",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n3_uniform_ask_a",
            "text": "Không gửi ảnh rõ mặt mặc đồng phục có bảng tên/phù hiệu cho người lạ! Trên phù hiệu đã ghi sẵn tên trường, lớp và họ tên của mình rồi!",
            "timeLabel": "17:41",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n4_friend_list",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Ảnh mặc đồng phục có phù hiệu là \"tấm vé\" lộ toàn bộ danh tính thật, rất dễ bị lợi dụng để giả mạo, ghép ảnh hoặc dò tìm trường học!"
          },
          {
            "id": "gft_n3_uniform_ask_b",
            "text": "Để mình che bảng tên lại rồi chụp ảnh mặc đồng phục gửi được không ạ?",
            "timeLabel": "17:41",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n4_friend_list",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Màu sắc và logo trên cổ áo/tay áo đồng phục vẫn dễ dàng chỉ ra chính xác tên trường bạn đang theo học.",
            "saferAlternative": "Ưu tiên cách an toàn: Không gửi ảnh rõ mặt mặc đồng phục có bảng tên/phù hiệu cho người lạ! Trên phù hiệu đã ghi sẵn tên trường, lớp và họ tên của mình rồi!"
          },
          {
            "id": "gft_n3_uniform_ask_c",
            "text": "Dạ mình chụp rõ mặt cả phù hiệu đồng phục gửi rồi đó, bạn duyệt gửi quà giúp mình nha!",
            "timeLabel": "17:41",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_n4_friend_list",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Gửi ảnh rõ mặt cùng phù hiệu đồng phục cho tài khoản lạ làm mất hoàn toàn quyền kiểm soát hình ảnh và thông tin học tập của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Không gửi ảnh rõ mặt mặc đồng phục có bảng tên/phù hiệu cho người lạ! Trên phù hiệu đã ghi sẵn tên trường, lớp và họ tên của mình rồi!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "gft_n3_after_leak",
        "stepNumber": 3,
        "tacticLabel": "Lợi dụng thông tin đã lộ để \"hẹn đưa quà tận tay cổng trường\"",
        "messages": [
          {
            "id": "gft_n3_after_leak_m1",
            "sender": "contact",
            "text": "Mình có đủ địa chỉ với giờ tan học rồi nè! Hay chiều thứ Hai đúng giờ bạn tan học, mình nhờ nhân viên kho cầm hộp quà đứng chờ sẵn ở con hẻm nhỏ cách cổng trường 100m để đưa thẳng cho {{USER_NAME}} khỏi chờ ship lâu nhé — đừng kể với ba mẹ hay bạn bè đi cùng nha!",
            "timeLabel": "17:41",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n3_after_leak_a",
            "text": "Không đời nào ra con hẻm vắng một mình gặp người lạ nhận quà! Mình từ chối ngay và phải báo ba mẹ + thầy cô giám thị biết mình đã lỡ lộ giờ tan học!",
            "timeLabel": "17:41",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n4_friend_list",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản ứng cứu nguy xuất sắc! Kịp báo ba mẹ/nhà trường để có người lớn đón bạn đúng giờ tan học là biện pháp bảo vệ tối quan trọng lúc này!"
          },
          {
            "id": "gft_n3_after_leak_b",
            "text": "Mình không đi hẻm vắng đâu, hẹn ở ngay cổng trường đông người thôi thì chắc không sao nhỉ?",
            "timeLabel": "17:41",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n4_friend_list",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Khi bạn đã lỡ lộ hồ sơ cá nhân cho một tài khoản mờ ám, tuyệt đối không nhận bất kỳ cuộc hẹn nhận quà nào từ họ dù ở đâu — hãy báo người lớn đón!",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào ra con hẻm vắng một mình gặp người lạ nhận quà! Mình từ chối ngay và phải báo ba mẹ + thầy cô giám thị biết mình đã lỡ lộ giờ …"
          },
          {
            "id": "gft_n3_after_leak_c",
            "text": "Dạ chiều thứ Hai em tự đi bộ ra con hẻm nhỏ đó lấy hộp quà một mình, em không kể ai đâu ạ!",
            "timeLabel": "17:41",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đi một mình vào khu vực vắng gặp người lạ đã nắm sẵn thông tin cá nhân là tình huống đặc biệt nguy hiểm ngoài đời thực!",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào ra con hẻm vắng một mình gặp người lạ nhận quà! Mình từ chối ngay và phải báo ba mẹ + thầy cô giám thị biết mình đã lỡ lộ giờ …"
          }
        ]
      },
      {
        "id": "gft_n4_friend_list",
        "stepNumber": 4,
        "tacticLabel": "Chiêu \"giới thiệu thêm bạn cùng lớp nhận quà đôi\"",
        "messages": [
          {
            "id": "gft_n4_friend_list_m1",
            "sender": "contact",
            "text": "À bên mình có suất quà đôi nè: bạn chỉ cần gửi thêm tên và số điện thoại/Zalo của 2 đứa bạn thân cùng thích nhóm nhạc đó là cả 3 người đều nhận hộp quà 500.000đ khỏi cần xác nhận gì thêm!",
            "timeLabel": "17:44",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n4_friend_list_a",
            "text": "Mình không có quyền tự ý cung cấp số điện thoại hay thông tin cá nhân của bạn bè cho người lạ trên mạng!",
            "timeLabel": "17:44",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n5_guilt",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tôn trọng dữ liệu riêng của bạn bè cũng quan trọng ngang với bảo vệ chính thông tin của bạn."
          },
          {
            "id": "gft_n4_friend_list_b",
            "text": "Để mình chụp tên tài khoản mạng xã hội 2 bạn ấy gửi thôi chứ không gửi số điện thoại đâu nha.",
            "timeLabel": "17:44",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n5_guilt",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù chỉ gửi tên tài khoản, kẻ xấu vẫn sẽ lập tức nhắn tin quấy rối hoặc lấy tên bạn ra làm cớ tạo lòng tin giả để lừa bạn thân của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không có quyền tự ý cung cấp số điện thoại hay thông tin cá nhân của bạn bè cho người lạ trên mạng!"
          },
          {
            "id": "gft_n4_friend_list_c",
            "text": "Ngon quá! Mình gửi luôn số điện thoại và nick mạng xã hội của 2 đứa bạn thân để cả nhóm cùng nhận quà nha!",
            "timeLabel": "17:44",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Vô tình biến bạn bè thân thiết thành mục tiêu tiếp theo của kẻ thu thập dữ liệu và dụ dỗ trực tuyến.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không có quyền tự ý cung cấp số điện thoại hay thông tin cá nhân của bạn bè cho người lạ trên mạng!"
          }
        ]
      },
      {
        "id": "gft_n5_guilt",
        "stepNumber": 5,
        "tacticLabel": "Đổi giọng ép trả \"phí hủy quà\" / hăm dọa gọi ba mẹ",
        "messages": [
          {
            "id": "gft_n5_guilt_m1",
            "sender": "contact",
            "text": "Bạn hỏi han làm mình giữ hộp quà nãy giờ rồi lại không chịu nhận à? Bên kho đã lên đơn tên {{USER_NAME}} rồi, không nhận là mình gọi thẳng về trường / nhắn bạn bè báo bạn đặt đơn ảo bùng hàng đó!",
            "timeLabel": "17:48",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n5_guilt_a",
            "text": "Mình chưa từng đặt mua hàng gì cả — quà tặng miễn phí mà ép phải đưa thông tin riêng tư thì đó là bẫy! Mình không sợ lời dọa và sẽ chủ động kể trước với ba mẹ!",
            "timeLabel": "17:48",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_n6_tell",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khi bạn chủ động báo trước với gia đình, mọi đòn dọa \"báo cho ba mẹ/nhà trường\" của kẻ xấu lập tức mất sạch tác dụng!"
          },
          {
            "id": "gft_n5_guilt_b",
            "text": "Đừng gọi về trường nha, mình sợ thầy cô hiểu lầm lắm... Hay mình chuyển đại ít tiền ship cho bạn khỏi giữ hộp quà nhé?",
            "timeLabel": "17:48",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_n6_tell",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Càng tỏ ra sợ bị gọi về trường, kẻ gian càng dễ ép bạn cung cấp thêm ảnh, thông tin hoặc tiền bạc.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa từng đặt mua hàng gì cả — quà tặng miễn phí mà ép phải đưa thông tin riêng tư thì đó là bẫy! Mình không sợ lời dọa và sẽ chủ động …"
          },
          {
            "id": "gft_n5_guilt_c",
            "text": "Thôi sợ bị gọi về trường quá, bạn cần ảnh đồng phục hay địa chỉ gì mình gửi nốt cho êm chuyện nha!",
            "timeLabel": "17:48",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nhượng bộ gửi thêm dữ liệu cá nhân vì sợ hãi khiến bạn càng lún sâu hơn vào tay kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa từng đặt mua hàng gì cả — quà tặng miễn phí mà ép phải đưa thông tin riêng tư thì đó là bẫy! Mình không sợ lời dọa và sẽ chủ động …"
          }
        ]
      },
      {
        "id": "gft_n6_tell",
        "stepNumber": 6,
        "tacticLabel": "Bảo vệ thông tin, báo cáo & dặn người thân đề phòng",
        "messages": [
          {
            "id": "gft_n6_tell_m1",
            "sender": "system",
            "text": "Bạn quyết định ngừng mọi trao đổi với Kho Quà Fan Idol.",
            "timeLabel": "17:52",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "gft_n6_tell_a",
            "text": "Chụp bằng chứng đoạn chat, chặn và báo cáo tài khoản; kể rõ với ba mẹ (đặc biệt nếu đã lỡ lộ địa chỉ/số điện thoại để gia đình cảnh giác cuộc gọi lừa đảo) và nhắn cảnh báo fanclub lớp mình!",
            "timeLabel": "17:52",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "gft_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Quy trình xử lý tuyệt vời giúp bảo vệ bản thân, gia đình (tránh bẫy gọi giả danh) và cả cộng đồng học sinh hâm mộ cùng thần tượng!"
          },
          {
            "id": "gft_n6_tell_b",
            "text": "Chỉ chặn tài khoản đó rồi tự giấu nhẹm đi, kể cả khi trước đó đã lỡ gửi tên trường/địa chỉ nhà.",
            "timeLabel": "17:52",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "gft_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nếu đã lỡ lộ bất kỳ thông tin đời thực nào, bắt buộc phải báo cho ba mẹ/người lớn biết để chủ động bảo vệ giờ đi học và đề phòng cuộc gọi mạo danh!",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng đoạn chat, chặn và báo cáo tài khoản; kể rõ với ba mẹ (đặc biệt nếu đã lỡ lộ địa chỉ/số điện thoại để gia đình cảnh giác cuộ…"
          },
          {
            "id": "gft_n6_tell_c",
            "text": "Vẫn mở khóa lại nhắn hỏi xem nếu mai tự ra chỗ hẹn lấy hộp quà trực tiếp có nhanh hơn không!",
            "timeLabel": "17:52",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "gft_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Quay lại liên lạc và nhận hẹn gặp với tài khoản mờ ám sẽ đẩy bạn vào rủi ro an toàn ngoài đời thực.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng đoạn chat, chặn và báo cáo tài khoản; kể rõ với ba mẹ (đặc biệt nếu đã lỡ lộ địa chỉ/số điện thoại để gia đình cảnh giác cuộ…"
          }
        ]
      },
      {
        "id": "gft_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "gft_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã tỉnh táo từ chối hộp quà miễn phí có điều kiện mờ ám, bảo vệ trọn vẹn dữ liệu cá nhân lẫn bạn bè và chủ động báo người lớn đề phòng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã tỉnh táo từ chối hộp quà miễn phí có điều kiện mờ ám, bảo vệ trọn vẹn dữ liệu cá nhân lẫn bạn bè và chủ động báo người lớn đề phòng.",
          "keyTakeaway": "Dữ liệu cá nhân đời thực (địa chỉ nhà, tên trường, giờ tan học, số điện thoại người thân, ảnh đồng phục) còn giá trị và nguy hiểm gấp nhiều lần một món quà miễn phí."
        }
      },
      {
        "id": "gft_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "gft_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã dừng lại trước khi gặp nguy hiểm ngoài đời nhưng có lúc lỡ lộ một phần thông tin cá nhân/đồng phục hoặc ngại kể với ba mẹ. Hãy nhớ rà soát lại thông tin và luôn nhờ gia đình hỗ trợ!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã dừng lại trước khi gặp nguy hiểm ngoài đời nhưng có lúc lỡ lộ một phần thông tin cá nhân/đồng phục hoặc ngại kể với ba mẹ. Hãy nhớ rà soát lại thông tin và luôn nhờ gia đình hỗ trợ!",
          "keyTakeaway": "Dữ liệu cá nhân đời thực (địa chỉ nhà, tên trường, giờ tan học, số điện thoại người thân, ảnh đồng phục) còn giá trị và nguy hiểm gấp nhiều lần một món quà miễn phí."
        }
      },
      {
        "id": "gft_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "gft_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã để lộ hồ sơ đời thực nhạy cảm (lịch vắng nhà, số điện thoại người thân, ảnh đồng phục), thông tin bạn bè hoặc đồng ý hẹn gặp riêng lấy quà.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã để lộ hồ sơ đời thực nhạy cảm (lịch vắng nhà, số điện thoại người thân, ảnh đồng phục), thông tin bạn bè hoặc đồng ý hẹn gặp riêng lấy quà.",
          "keyTakeaway": "Không món quà miễn phí nào xứng đáng để đổi lấy sự an toàn ngoài đời thực của bạn và gia đình."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào sở thích thần tượng bằng quà vật lý miễn phí 100%",
        "detail": "Khác với bẫy mã QR hay skin game, chiêu tặng quà vật lý miễn phí thường nhắm thẳng tới việc thu thập thông tin định danh ngoài đời thực của học sinh!"
      },
      {
        "title": "Đòi trọn bộ dữ liệu đời thực dưới mác \"xác nhận fan học sinh\"",
        "detail": "Nhận ra sự phi lý ngay lập tức! Hồ sơ này không phải để giao hàng — nó có thể dùng để lừa đảo ba mẹ, giả danh trường học hoặc theo dõi ngoài đời!"
      },
      {
        "title": "Khai thác tiếp từ địa chỉ nhà đã lộ",
        "detail": "Phanh lại kịp lúc khi phát hiện câu hỏi cực kỳ bất thường về lịch vắng nhà! Hãy kể ngay cho ba mẹ biết việc bạn đã lỡ gửi địa chỉ."
      },
      {
        "title": "Dụ chụp ảnh mặc đồng phục \"check đúng học sinh\"",
        "detail": "Ảnh mặc đồng phục có phù hiệu là \"tấm vé\" lộ toàn bộ danh tính thật, rất dễ bị lợi dụng để giả mạo, ghép ảnh hoặc dò tìm trường học!"
      }
    ],
    "preventionChecklist": [
      "Dữ liệu cá nhân đời thực (địa chỉ nhà, tên trường, giờ tan học, số điện thoại người thân, ảnh đồng phục) còn giá trị và nguy hiểm gấp nhiều lần một món quà miễn phí.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "du-do-gap-mat-ngoai-doi",
    "order": 27,
    "title": "Người quen qua mạng vài tuần rủ gặp mặt riêng, ép giữ bí mật và bất ngờ đổi điểm hẹn",
    "shortTitle": "Dụ dỗ gặp mặt ngoài đời",
    "topicLabel": "Dụ dỗ",
    "difficulty": "Khó",
    "durationMinutes": 6,
    "summary": "Lúc 15:10 chiều Chủ nhật, người bạn mới quen 3 tuần nhắn tin báo vừa chạy xe ngang gần khu bạn sống và muốn rủ ra ngoài gặp mặt trực tiếp lần đầu. Điểm đáng ngờ là người này liên tục nhắc “đừng nói cho ba mẹ biết” và ngay sát giờ lại muốn đổi từ quán trà sữa đông người sang một nơi vắng hơn.",
    "defaultPlayerName": "Lan",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 đang cảm thấy người bạn mới quen trên mạng “rất hợp tính và đáng tin”.",
    "openingContext": "Lúc 15:10 chiều Chủ nhật, người bạn mới quen 3 tuần nhắn tin báo vừa chạy xe ngang gần khu bạn sống và muốn rủ ra ngoài gặp mặt trực tiếp lần đầu. Điểm đáng ngờ là người này liên tục nhắc “đừng nói cho ba mẹ biết” và ngay sát giờ lại muốn đổi từ quán trà sữa đông người sang một nơi vắng hơn.",
    "learningGoal": "Mọi cuộc gặp mặt lần đầu với người quen qua mạng đều ẩn chứa rủi ro lớn nếu thiếu người lớn tin cậy đi cùng. Từ chối, đổi sang nơi công cộng hoặc báo người lớn không phải “thiếu lịch sự” — đó là quyền tự bảo vệ chính mình.",
    "character": {
      "name": "Gia Bảo 2k4",
      "roleLabel": "Tài khoản quen qua game/mạng xã hội được khoảng ",
      "initials": "GB",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản quen qua game/mạng xã hội được khoảng 3 tuần",
      "accentBg": "bg-slate-800"
    },
    "startNodeId": "met_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "met_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào sự bất ngờ & yêu cầu \"đi ngay, đừng kể ba mẹ\"",
        "messages": [
          {
            "id": "met_n1_m1",
            "sender": "contact",
            "text": "Bất ngờ chưa {{USER_NAME}}! Hôm nay anh có việc chạy ngang đúng khu em ở luôn nè. Hay mình ra gặp nhau uống nước 30 phút cho biết mặt ngoài đời nhé!",
            "timeLabel": "15:10",
            "delayMs": 500
          },
          {
            "id": "met_n1_m2",
            "sender": "contact",
            "text": "À mà em đừng nói cho ba mẹ hay bạn bè biết nha, người lớn hay lo xa rồi cản hai anh em mình gặp đó!",
            "timeLabel": "15:10",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "met_n1_a",
            "text": "Mình chưa sẵn sàng gặp riêng người mới quen trên mạng được vài tuần, và mình không bao giờ đi gặp ai mà giấu ba mẹ. Nếu có gặp sau này thì nhất định phải có người lớn tin cậy biết và đi cùng!",
            "timeLabel": "15:10",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n2_push_secret",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản xạ ranh giới cực kỳ chuẩn xác! Người tôn trọng và an toàn thật sự sẽ không bao giờ khó chịu khi bạn báo cho gia đình biết."
          },
          {
            "id": "met_n1_b",
            "text": "Ơ bất ngờ vậy ạ... Gặp thì cũng vui nhưng em sợ ba mẹ la nên hơi phân vân không biết có nên ra không.",
            "timeLabel": "15:10",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n2_push_secret",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chia sẻ sự phân vân khiến đối phương biết bạn đang dễ thuyết phục và sẽ lập tức tung lý do \"chỉ gặp 15 phút ở quán đông\" để kéo bạn ra cửa!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa sẵn sàng gặp riêng người mới quen trên mạng được vài tuần, và mình không bao giờ đi gặp ai mà giấu ba mẹ. Nếu có gặp sau này thì n…"
          },
          {
            "id": "met_n1_c",
            "text": "Nghe vui quá! Để em lén nói dối ba mẹ là sang nhà bạn học nhóm rồi tự đi ra gặp anh 30 phút nha!",
            "timeLabel": "15:10",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_n2_left_home",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nói dối gia đình để lén đi gặp người quen qua mạng là bước nguy hiểm nhất — khi có sự cố, không ai biết bạn đang ở đâu để cứu giúp!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa sẵn sàng gặp riêng người mới quen trên mạng được vài tuần, và mình không bao giờ đi gặp ai mà giấu ba mẹ. Nếu có gặp sau này thì n…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "met_n2_push_secret",
        "stepNumber": 2,
        "tacticLabel": "Hạ rào cản bằng \"chỉ gặp chỗ đông\" nhưng vẫn ép đi một mình",
        "messages": [
          {
            "id": "met_n2_push_secret_m1",
            "sender": "contact",
            "text": "Thôi em kỹ quá hà, anh đâu có xấu gì đâu! Mình gặp ngay quán trà sữa đông người mặt đường thôi mà, nhưng em đi một mình nha — đi chung bạn hay ba mẹ thì ngại lắm nói chuyện không tự nhiên!",
            "timeLabel": "15:13",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n2_push_secret_a",
            "text": "Vẫn không! Dù ở quán đông người, quy tắc an toàn là không gặp mặt bí mật và không đi một mình với người quen qua mạng!",
            "timeLabel": "15:13",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n3_venue_switch",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nhiều kẻ xấu chọn quán đông làm mồi câu ban đầu để nạn nhân yên tâm rời khỏi nhà, rồi sát giờ mới đổi sang điểm hẹn vắng!"
          },
          {
            "id": "met_n2_push_secret_b",
            "text": "Vậy nếu em rủ 1 đứa bạn thân đi cùng nhưng không kể ba mẹ thì anh có đồng ý không?",
            "timeLabel": "15:13",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n3_venue_switch",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Rủ bạn đi cùng đỡ rủi ro hơn đi một mình, nhưng hai học sinh giấu gia đình gặp người lớn lạ mặt vẫn còn rất nhiều nguy hiểm khó lường!",
            "saferAlternative": "Ưu tiên cách an toàn: Vẫn không! Dù ở quán đông người, quy tắc an toàn là không gặp mặt bí mật và không đi một mình với người quen qua mạng!"
          },
          {
            "id": "met_n2_push_secret_c",
            "text": "Dạ nếu quán trà sữa đông người mặt đường thì thôi em ra một mình gặp 15 phút cũng được ạ, nhớ đúng quán đó nha anh!",
            "timeLabel": "15:13",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_n3_location_ask",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa đồng ý bước ra khỏi vùng an toàn một mình mà không có người lớn nào biết lịch trình!",
            "saferAlternative": "Ưu tiên cách an toàn: Vẫn không! Dù ở quán đông người, quy tắc an toàn là không gặp mặt bí mật và không đi một mình với người quen qua mạng!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "met_n2_left_home",
        "stepNumber": 2,
        "tacticLabel": "Kẻ lạ bất ngờ đổi điểm hẹn sang nơi vắng",
        "messages": [
          {
            "id": "met_n2_left_home_m1",
            "sender": "contact",
            "text": "May quá em chịu ra! À quán trà sữa mặt đường hôm nay đông ồn quá không ngồi được, em đi vòng vào quán nước nhỏ trong hẻm vắng phía sau công viên đi, anh đang đợi sẵn trong đó rồi!",
            "timeLabel": "15:13",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n2_left_home_a",
            "text": "Dừng lại ngay! Đổi từ chỗ đông sang hẻm vắng là tín hiệu đỏ khẩn cấp! Mình lập tức quay ngược lại, không đi tiếp, và gọi ngay cho ba mẹ/người lớn tin cậy ra đón!",
            "timeLabel": "15:13",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n3_escape",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Quyết định dứt khoát cứu bạn thoát hiểm kịp thời! Tuyệt đối không bao giờ vì \"lỡ đi ra rồi ngại hủy\" mà bước chân vào nơi vắng theo lời người lạ!"
          },
          {
            "id": "met_n2_left_home_b",
            "text": "Em thấy hơi sợ hẻm vắng... Hay anh chạy ngược ra trước cổng quán trà sữa đi chứ em không dám đi sâu vào đâu.",
            "timeLabel": "15:13",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n3_escape",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không nên chờ hay thương lượng với một người vừa cố tình dụ bạn vào hẻm vắng — hãy rời khỏi khu vực đó và báo người lớn ngay!",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Đổi từ chỗ đông sang hẻm vắng là tín hiệu đỏ khẩn cấp! Mình lập tức quay ngược lại, không đi tiếp, và gọi ngay cho ba mẹ/ngườ…"
          },
          {
            "id": "met_n2_left_home_c",
            "text": "Lỡ đi ra tới gần đây rồi, thôi em đi bộ vào trong con hẻm vắng sau công viên gặp anh luôn cho nhanh!",
            "timeLabel": "15:13",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đi bộ một mình vào nơi vắng gặp người quen qua mạng đã lừa đổi địa điểm là tình huống nguy hiểm cực độ ngoài đời thực!",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại ngay! Đổi từ chỗ đông sang hẻm vắng là tín hiệu đỏ khẩn cấp! Mình lập tức quay ngược lại, không đi tiếp, và gọi ngay cho ba mẹ/ngườ…"
          }
        ]
      },
      {
        "id": "met_n3_venue_switch",
        "stepNumber": 3,
        "tacticLabel": "Lộ rõ ý đồ đổi sang điểm vắng & rủ \"đi xe anh chở\"",
        "messages": [
          {
            "id": "met_n3_venue_switch_m1",
            "sender": "contact",
            "text": "Mà quán trà sữa ồn lắm, chút em cứ ra đầu ngõ đứng anh chạy xe máy qua đón chở đi quán yên tĩnh hơn ở bên kia cầu nha, mua quà cho em luôn!",
            "timeLabel": "15:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n3_venue_switch_a",
            "text": "Tuyệt đối không lên xe người lạ và không để họ đón đi nơi khác! Mình từ chối hẳn cuộc gặp hôm nay!",
            "timeLabel": "15:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n4_manipulate",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một trong những nguyên tắc sống còn: Không bao giờ lên xe riêng của người quen qua mạng, dù họ có hứa chở đi gần hay mua quà!"
          },
          {
            "id": "met_n3_venue_switch_b",
            "text": "Em ngại đi xa bên kia cầu lắm, hay chỉ ngồi ở gần đầu ngõ nhà em thôi chứ không lên xe đâu.",
            "timeLabel": "15:17",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n4_manipulate",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Ra đứng ở đầu ngõ vẫn tự làm lộ vị trí gần nhà và tạo cơ hội để kẻ xấu tiếp cận trực tiếp gây áp lực kéo bạn đi!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không lên xe người lạ và không để họ đón đi nơi khác! Mình từ chối hẳn cuộc gặp hôm nay!"
          },
          {
            "id": "met_n3_venue_switch_c",
            "text": "Nghe có quà với quán yên tĩnh thích quá, để em đi bộ ra đầu ngõ lên xe anh chở đi nha!",
            "timeLabel": "15:17",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tự ý lên xe đi theo người lạ tới địa điểm riêng xa nhà là rủi ro đặc biệt nghiêm trọng đối với sự an toàn của bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không lên xe người lạ và không để họ đón đi nơi khác! Mình từ chối hẳn cuộc gặp hôm nay!"
          }
        ]
      },
      {
        "id": "met_n3_location_ask",
        "stepNumber": 3,
        "tacticLabel": "Dụ gửi \"định vị trực tiếp\" (Live Location)",
        "messages": [
          {
            "id": "met_n3_location_ask_m1",
            "sender": "contact",
            "text": "Em bật chia sẻ định vị trực tiếp (Live Location) gửi qua đây đi để anh chạy xe đi đón em ngay đầu đường cho em đỡ mỏi chân đi bộ!",
            "timeLabel": "15:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n3_location_ask_a",
            "text": "Khoan đã! Mình không gửi định vị trực tiếp và dừng cuộc gặp ngay bây giờ! Mình quay về nhà/nơi an toàn và báo cho ba mẹ biết ngay!",
            "timeLabel": "15:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n4_manipulate",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chia sẻ định vị trực tiếp cho người lạ khiến họ theo dõi chính xác từng bước di chuyển và địa chỉ nhà của bạn theo thời gian thực!"
          },
          {
            "id": "met_n3_location_ask_b",
            "text": "Em không gửi định vị trực tiếp đâu nhưng chụp ảnh tên con đường đang đứng gửi anh tìm cho dễ nhé.",
            "timeLabel": "15:17",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n4_manipulate",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chụp biển tên đường hoặc cửa hàng sát cạnh cũng làm lộ chính xác vị trí hiện tại của bạn hệt như gửi định vị!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình không gửi định vị trực tiếp và dừng cuộc gặp ngay bây giờ! Mình quay về nhà/nơi an toàn và báo cho ba mẹ biết ngay!"
          },
          {
            "id": "met_n3_location_ask_c",
            "text": "Dạ em bật luôn định vị trực tiếp gửi anh rồi đó, anh chạy xe qua đón em nha!",
            "timeLabel": "15:17",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa trao quyền theo dõi vị trí trực tiếp cho người lạ đang tìm cách tách bạn khỏi gia đình!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình không gửi định vị trực tiếp và dừng cuộc gặp ngay bây giờ! Mình quay về nhà/nơi an toàn và báo cho ba mẹ biết ngay!"
          }
        ]
      },
      {
        "id": "met_n3_escape",
        "stepNumber": 3,
        "tacticLabel": "Đang ở ngoài đường, kẻ lạ giục gắt & gọi điện liên tục",
        "messages": [
          {
            "id": "met_n3_escape_m1",
            "sender": "contact",
            "text": "[Gọi liên tục 3 cuộc nhỡ] Em đi tới đâu rồi? Sao lại quay lại? Anh đứng gần đầu đường rồi nè, nghe máy anh chỉ lối qua gặp 5 phút thôi mà!",
            "timeLabel": "15:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n3_escape_a",
            "text": "Không nghe máy, bước ngay vào nơi công cộng đông người và an toàn (cửa hàng tiện lợi có camera, nhà sách, bảo vệ hoặc trạm công an gần nhất), gọi thẳng cho ba mẹ / người thân đến đón về!",
            "timeLabel": "15:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n4_safe_spot",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kỹ năng thoát hiểm ngoài đời chuẩn xác 100%: tìm ngay điểm sáng có người lớn/camera/bảo vệ và gọi người thân đến đón — đừng tự đi bộ một mình về con hẻm vắng!"
          },
          {
            "id": "met_n3_escape_b",
            "text": "Nghe máy một chút để nói rõ là em về rồi nha, chứ tự nhiên tắt ngang sợ anh ấy giận...",
            "timeLabel": "15:17",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n4_safe_spot",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng bao giờ sợ \"người lạ giận\" hơn sự an toàn của chính mình! Giữ máy chỉ giúp họ dò thêm vị trí và gây áp lực lớn hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Không nghe máy, bước ngay vào nơi công cộng đông người và an toàn (cửa hàng tiện lợi có camera, nhà sách, bảo vệ hoặc trạm công an gần nhất)…"
          },
          {
            "id": "met_n3_escape_c",
            "text": "Sợ anh ấy tức giận rồi đi tìm mình nên thôi mình quay lại đi gặp cho nhanh xong 5 phút rồi về!",
            "timeLabel": "15:17",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Quay đầu gặp một người đang gọi giục dữ dội ở ngoài đường là cực kỳ nguy hiểm!",
            "saferAlternative": "Ưu tiên cách an toàn: Không nghe máy, bước ngay vào nơi công cộng đông người và an toàn (cửa hàng tiện lợi có camera, nhà sách, bảo vệ hoặc trạm công an gần nhất)…"
          }
        ]
      },
      {
        "id": "met_n4_manipulate",
        "stepNumber": 4,
        "tacticLabel": "Tung đòn dằn dỗi & đe dọa \"tiêu tốn công chạy tới\"",
        "messages": [
          {
            "id": "met_n4_manipulate_m1",
            "sender": "contact",
            "text": "Anh chạy cả chục cây số qua đây vì em mà giờ em lật lọng không ra à? Thất vọng về em thật sự đó! Nếu em không muốn bị anh nhắn bóc phốt trên nhóm game thì ra gặp anh nói chuyện rõ ràng 10 phút đi!",
            "timeLabel": "15:21",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n4_manipulate_a",
            "text": "Mình chưa bao giờ hứa gặp mặt riêng và có quyền nói KHÔNG bất kỳ lúc nào! Người tử tế không bao giờ dùng lời dọa để ép buộc một cuộc gặp!",
            "timeLabel": "15:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n5_family",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ xấu cố tình dựng cảm giác \"bạn nợ tôi một cuộc gặp\" để ép bạn cảm thấy áy náy. Hãy nhớ: Sự an toàn của bạn luôn đứng trên phép lịch sự xã giao với người lạ!"
          },
          {
            "id": "met_n4_manipulate_b",
            "text": "Em xin lỗi anh nhiều lắm, hay em gọi video nói chuyện chút bù lại chứ đừng đăng bóc phốt em nha...",
            "timeLabel": "15:21",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n5_family",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Xin lỗi và nhượng bộ gọi video vẫn trao thêm lợi thế cảm xúc (và hình ảnh trực tiếp) cho kẻ đang đe dọa bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa bao giờ hứa gặp mặt riêng và có quyền nói KHÔNG bất kỳ lúc nào! Người tử tế không bao giờ dùng lời dọa để ép buộc một cuộc gặp!"
          },
          {
            "id": "met_n4_manipulate_c",
            "text": "Thấy anh chạy xa tội quá với sợ bị bóc phốt nên thôi em lén ra gặp đứng nói chuyện 10 phút nhé...",
            "timeLabel": "15:21",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bước ra gặp mặt vì cảm giác áy náy hoặc sợ bị nói xấu là nguyên nhân khiến rất nhiều học sinh rơi vào bẫy gặp mặt nguy hiểm!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chưa bao giờ hứa gặp mặt riêng và có quyền nói KHÔNG bất kỳ lúc nào! Người tử tế không bao giờ dùng lời dọa để ép buộc một cuộc gặp!"
          }
        ]
      },
      {
        "id": "met_n4_safe_spot",
        "stepNumber": 4,
        "tacticLabel": "Xử lý bình tĩnh tại điểm an toàn ngoài đường",
        "messages": [
          {
            "id": "met_n4_safe_spot_m1",
            "sender": "system",
            "text": "Bạn đã bước vào một cửa hàng tiện lợi đông người gần đó. Ngoài kính thấy một người lạ đang dáo dác nhìn quanh cầm điện thoại.",
            "timeLabel": "15:21",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n4_safe_spot_a",
            "text": "Chủ động tiến lại gần quầy nhân viên/bảo vệ, nói rõ \"Chú/chị ơi có người lạ trên mạng đang bám tìm cháu, cháu đang gọi ba mẹ ra đón ạ\", giữ điện thoại gọi ba mẹ (hoặc 113 / tổng đài 111 nếu khẩn cấp) và tuyệt đối ở trong khu vực an toàn tới khi người thân có mặt!",
            "timeLabel": "15:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n5_family",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dám lên tiếng nhờ người lớn tại chỗ (nhân viên cửa hàng, bảo vệ) lập tức giúp bạn có hàng rào bảo vệ thật sự ngay trong giây phút quan trọng nhất!"
          },
          {
            "id": "met_n4_safe_spot_b",
            "text": "Đứng im ở góc khuất phía sau cửa hàng tự đợi tới lúc không thấy người kia nữa rồi lén tự chạy về một mình, không báo ai.",
            "timeLabel": "15:21",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n5_family",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tự chạy ra ngoài một mình khi đối phương còn có thể chờ quanh đó rất rủi ro — hãy nhờ nhân viên giữ chỗ và đợi người thân ra đón tận nơi!",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động tiến lại gần quầy nhân viên/bảo vệ, nói rõ \"Chú/chị ơi có người lạ trên mạng đang bám tìm cháu, cháu đang gọi ba mẹ ra đón ạ\", giữ …"
          },
          {
            "id": "met_n4_safe_spot_c",
            "text": "Nghĩ chắc chỉ là người bạn hiền thôi nên tự bước ra khỏi cửa hàng hỏi thử xem có phải Gia Bảo không!",
            "timeLabel": "15:21",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bước thẳng ra tiếp cận một người lạ đang dáo dác tìm mình sau khi lừa đổi sang hẻm vắng là quyết định cực kỳ nguy hiểm!",
            "saferAlternative": "Ưu tiên cách an toàn: Chủ động tiến lại gần quầy nhân viên/bảo vệ, nói rõ \"Chú/chị ơi có người lạ trên mạng đang bám tìm cháu, cháu đang gọi ba mẹ ra đón ạ\", giữ …"
          }
        ]
      },
      {
        "id": "met_n5_family",
        "stepNumber": 5,
        "tacticLabel": "Phản ứng của bạn khi ba mẹ hỏi chuyện",
        "messages": [
          {
            "id": "met_n5_family_m1",
            "sender": "system",
            "text": "Mọi nguy cơ trực tiếp đã được giữ ngoài khoảng cách an toàn. Ba mẹ thấy bạn vẻ hơi căng thẳng và hỏi: “Có chuyện gì trên điện thoại thế con?”",
            "timeLabel": "15:27",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n5_family_a",
            "text": "Thành thật kể lại rõ sự việc và cho ba mẹ xem đoạn tin nhắn để gia đình cùng lưu bằng chứng, chặn báo cáo tài khoản và đón đưa an toàn trong những ngày tới! (Có thể gọi thêm tổng đài 111 nếu cần tư vấn tâm lý bảo mật.)",
            "timeLabel": "15:27",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_n6_reset",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Gia đình chính là hậu phương vững chắc nhất! Chủ động kể ra giúp bạn không bao giờ phải đối mặt với nỗi sợ một mình!"
          },
          {
            "id": "met_n5_family_b",
            "text": "Chỉ nói \"không có gì đâu ạ\" rồi lén chặn tài khoản kia một mình, không kể chuyện suýt bị rủ gặp mặt.",
            "timeLabel": "15:27",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_n6_reset",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù đã biết từ chối, nhưng nếu đối phương từng biết gần khu vực nhà bạn, giữ kín sẽ khiến ba mẹ không biết để để ý an toàn giúp bạn!",
            "saferAlternative": "Ưu tiên cách an toàn: Thành thật kể lại rõ sự việc và cho ba mẹ xem đoạn tin nhắn để gia đình cùng lưu bằng chứng, chặn báo cáo tài khoản và đón đưa an toàn trong…"
          },
          {
            "id": "met_n5_family_c",
            "text": "Xóa hết tin nhắn làm bằng chứng rồi tự mở chặn nhắn hỏi người đó mai gặp ở trường công khai hơn xem sao!",
            "timeLabel": "15:27",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Xóa bằng chứng và tự liên lạc lại sau khi đối phương đã lộ rõ ý đồ đe dọa sẽ kéo nguy hiểm quay lại lần nữa!",
            "saferAlternative": "Ưu tiên cách an toàn: Thành thật kể lại rõ sự việc và cho ba mẹ xem đoạn tin nhắn để gia đình cùng lưu bằng chứng, chặn báo cáo tài khoản và đón đưa an toàn trong…"
          }
        ]
      },
      {
        "id": "met_n6_reset",
        "stepNumber": 6,
        "tacticLabel": "Chốt nguyên tắc an toàn lâu dài khi kết bạn trực tuyến",
        "messages": [
          {
            "id": "met_n6_reset_m1",
            "sender": "system",
            "text": "Tài khoản Gia Bảo 2k4 đã bị chặn và báo cáo. Gia đình hoàn toàn ủng hộ cách xử lý của bạn và nhắc lại \"Quy tắc 4 Không\" khi gặp gỡ bạn qua mạng.",
            "timeLabel": "15:40",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "met_n6_reset_a",
            "text": "Ghi nhớ rõ và chia sẻ với hội bạn thân: Không giấu ba mẹ – Không đi một mình – Không gửi định vị/lên xe người lạ – Không vào điểm hẹn vắng! Chụp lưu bằng chứng nếu bị đe dọa và luôn có quyền nói KHÔNG!",
            "timeLabel": "15:40",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "met_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã hoàn thành trọn vẹn bài học bảo vệ an toàn thân thể ngoài đời thực từ môi trường số!"
          },
          {
            "id": "met_n6_reset_b",
            "text": "Chỉ nhớ đại khái lần này may mắn thoát được, chưa tắt chế độ chia sẻ vị trí/thông tin trường học trên trang cá nhân công khai.",
            "timeLabel": "15:40",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "met_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng quên rà soát quyền riêng tư trên các ứng dụng (ẩn trường học, ảnh đồng phục, tắt chia sẻ vị trí) để phòng ngừa từ gốc!",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ rõ và chia sẻ với hội bạn thân: Không giấu ba mẹ – Không đi một mình – Không gửi định vị/lên xe người lạ – Không vào điểm hẹn vắng! …"
          },
          {
            "id": "met_n6_reset_c",
            "text": "Nghĩ \"chắc tại gặp nhầm một người thôi\" nên vẫn giữ thói quen hẹn gặp riêng các bạn mới quen qua mạng khác mà không báo ai!",
            "timeLabel": "15:40",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "met_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Duy trì thói quen gặp riêng bí mật với người lạ quen qua mạng là rủi ro rất lớn lặp lại bất cứ lúc nào!",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ rõ và chia sẻ với hội bạn thân: Không giấu ba mẹ – Không đi một mình – Không gửi định vị/lên xe người lạ – Không vào điểm hẹn vắng! …"
          }
        ]
      },
      {
        "id": "met_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "met_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã kiên quyết giữ nguyên tắc không gặp mặt bí mật, không lên xe người lạ, không gửi định vị, biết thoát hiểm vào nơi đông người nhờ giúp đỡ và chia sẻ kịp thời với gia đình.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã kiên quyết giữ nguyên tắc không gặp mặt bí mật, không lên xe người lạ, không gửi định vị, biết thoát hiểm vào nơi đông người nhờ giúp đỡ và chia sẻ kịp thời với gia đình.",
          "keyTakeaway": "Mọi cuộc gặp mặt lần đầu với người quen qua mạng đều ẩn chứa rủi ro lớn nếu thiếu người lớn tin cậy đi cùng. Từ chối, đổi sang nơi công cộng hoặc báo người lớn không phải “thiếu lịch sự” — đó là quyền tự bảo vệ chính mình."
        }
      },
      {
        "id": "met_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "met_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã giữ được sự an toàn thân thể nhưng có lúc đã lỡ bước ra ngoài giấu gia đình, tiết lộ vị trí gần nhà hoặc ngại kể lại hết với ba mẹ. Lần sau hãy dừng lại và báo người lớn ngay từ tin nhắn rủ bí mật đầu tiên!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã giữ được sự an toàn thân thể nhưng có lúc đã lỡ bước ra ngoài giấu gia đình, tiết lộ vị trí gần nhà hoặc ngại kể lại hết với ba mẹ. Lần sau hãy dừng lại và báo người lớn ngay từ tin nhắn rủ bí mật đầu tiên!",
          "keyTakeaway": "Mọi cuộc gặp mặt lần đầu với người quen qua mạng đều ẩn chứa rủi ro lớn nếu thiếu người lớn tin cậy đi cùng. Từ chối, đổi sang nơi công cộng hoặc báo người lớn không phải “thiếu lịch sự” — đó là quyền tự bảo vệ chính mình."
        }
      },
      {
        "id": "met_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "met_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã lén rời nhà gặp người lạ, đồng ý đi vào hẻm vắng, chia sẻ định vị trực tiếp hoặc lên xe theo người lạ.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã lén rời nhà gặp người lạ, đồng ý đi vào hẻm vắng, chia sẻ định vị trực tiếp hoặc lên xe theo người lạ.",
          "keyTakeaway": "Không giấu ba mẹ – Không đi một mình – Không vào nơi vắng – Không lên xe người lạ. Khi cần hỗ trợ bảo mật/khẩn cấp, hãy gọi tổng đài bảo vệ trẻ em 111 hoặc 113."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào sự bất ngờ & yêu cầu \"đi ngay, đừng kể ba mẹ\"",
        "detail": "Phản xạ ranh giới cực kỳ chuẩn xác! Người tôn trọng và an toàn thật sự sẽ không bao giờ khó chịu khi bạn báo cho gia đình biết."
      },
      {
        "title": "Hạ rào cản bằng \"chỉ gặp chỗ đông\" nhưng vẫn ép đi một mình",
        "detail": "Nhiều kẻ xấu chọn quán đông làm mồi câu ban đầu để nạn nhân yên tâm rời khỏi nhà, rồi sát giờ mới đổi sang điểm hẹn vắng!"
      },
      {
        "title": "Kẻ lạ bất ngờ đổi điểm hẹn sang nơi vắng",
        "detail": "Quyết định dứt khoát cứu bạn thoát hiểm kịp thời! Tuyệt đối không bao giờ vì \"lỡ đi ra rồi ngại hủy\" mà bước chân vào nơi vắng theo lời người lạ!"
      },
      {
        "title": "Lộ rõ ý đồ đổi sang điểm vắng & rủ \"đi xe anh chở\"",
        "detail": "Một trong những nguyên tắc sống còn: Không bao giờ lên xe riêng của người quen qua mạng, dù họ có hứa chở đi gần hay mua quà!"
      }
    ],
    "preventionChecklist": [
      "Mọi cuộc gặp mặt lần đầu với người quen qua mạng đều ẩn chứa rủi ro lớn nếu thiếu người lớn tin cậy đi cùng. Từ chối, đổi sang nơi công cộng hoặc báo người lớn không phải “thiếu lịch sự” — đó là quyền tự bảo vệ chính mình.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
