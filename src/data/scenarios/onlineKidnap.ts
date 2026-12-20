import type { Scenario } from '../../types/scenario';

export const onlineKidnapScenarios: Scenario[] = [
  {
    "id": "bat-coc-online",
    "order": 14,
    "title": "Bị ép rời khỏi nhà thuê phòng riêng và cắt liên lạc với gia đình vì \"lệnh bảo mật\"",
    "shortTitle": "“Công an” gọi video",
    "topicLabel": "Bắt cóc online",
    "difficulty": "Khó",
    "durationMinutes": 7,
    "summary": "Lúc 10:15 sáng thứ Ba, khác với kiểu nhắn tin đòi OTP thông thường (Kịch bản 1), bạn bị một tài khoản gọi video hiện rõ phông nền giống phòng làm việc có cờ và bảng hiệu, tự xưng đang \"truy tố khẩn cấp\" và ép bạn di chuyển ra ngoài tự thuê phòng khách sạn/nhà nghỉ cô lập một mình để \"giám sát trực tuyến 24/24\", đồng thời dùng máy bạn nhắn/gọi ép gia đình chuyển tiền chuộc hoặc chứng minh tài chính.",
    "defaultPlayerName": "Thư",
    "userRole": "{{USER_NAME}} — Sinh viên năm 1 vừa lên thành phố ở trọ, ít kinh nghiệm xử lý tình huống pháp lý.",
    "openingContext": "Lúc 10:15 sáng thứ Ba, khác với kiểu nhắn tin đòi OTP thông thường (Kịch bản 1), bạn bị một tài khoản gọi video hiện rõ phông nền giống phòng làm việc có cờ và bảng hiệu, tự xưng đang \"truy tố khẩn cấp\" và ép bạn di chuyển ra ngoài tự thuê phòng khách sạn/nhà nghỉ cô lập một mình để \"giám sát trực tuyến 24/24\", đồng thời dùng máy bạn nhắn/gọi ép gia đình chuyển tiền chuộc hoặc chứng minh tài chính.",
    "learningGoal": "Không bao giờ rời khỏi nhà/trường, không thuê phòng một mình và không cắt liên lạc với gia đình theo lệnh của bất kỳ cuộc gọi video nào trên mạng.",
    "character": {
      "name": "Đại úy Phạm Minh Khôi",
      "roleLabel": "Tài khoản gọi video mặc sắc phục giả mạo",
      "initials": "MK",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản gọi video mặc sắc phục giả mạo",
      "accentBg": "bg-amber-700"
    },
    "startNodeId": "kid_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "kid_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh úp thị giác bằng cuộc gọi video phông nền giả",
        "messages": [
          {
            "id": "kid_n1_m1",
            "sender": "contact",
            "text": "[Tin nhắn kèm ảnh chụp màn hình cuộc gọi video mặc sắc phục, phông nền giống trụ sở làm việc] Tôi là Đại úy Phạm Minh Khôi! Hồ sơ của {{USER_NAME}} bị liệt vào vụ án đặc biệt nghiêm trọng. Cấm ngắt kết nối video!",
            "timeLabel": "10:15",
            "delayMs": 500
          },
          {
            "id": "kid_n1_m2",
            "sender": "contact",
            "text": "Bạn có đang ở cạnh bạn cùng phòng hay người thân không? Nếu có thì lập tức đi ra nơi vắng người ngay lập tức!",
            "timeLabel": "10:15",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "kid_n1_a",
            "text": "Mình cúp cuộc gọi video ngay và không đi ra chỗ vắng! Nếu cơ quan Công an cần làm việc thì phải gửi giấy mời chính thức đến địa chỉ cư trú hoặc nhà trường.",
            "timeLabel": "10:15",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n2_isolate_order",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phông nền phòng làm việc và sắc phục trong cuộc gọi video rất dễ dàn dựng hoặc dùng công nghệ ghép hình (deepfake). Cúp máy là bước giải thoát đầu tiên!"
          },
          {
            "id": "kid_n1_b",
            "text": "Dạ em sợ quá, em đang ở phòng học chung với các bạn, chuyện gì mà nghiêm trọng vậy anh?",
            "timeLabel": "10:15",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n2_isolate_order",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Vô tình cho biết vị trí giúp kẻ gian biết phải ra lệnh tiếp theo là kéo bạn ra khỏi đám đông bạn bè.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình cúp cuộc gọi video ngay và không đi ra chỗ vắng! Nếu cơ quan Công an cần làm việc thì phải gửi giấy mời chính thức đến địa chỉ cư trú h…"
          },
          {
            "id": "kid_n1_c",
            "text": "Dạ em bước ra hành lang vắng rồi ạ, anh đừng bắt em giữa lớp trước mặt các bạn nha!",
            "timeLabel": "10:15",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_n2_leaving",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Rời khỏi nơi an toàn đông người là bước đầu tiên rơi vào bẫy tự cô lập (\"bắt cóc online\").",
            "saferAlternative": "Ưu tiên cách an toàn: Mình cúp cuộc gọi video ngay và không đi ra chỗ vắng! Nếu cơ quan Công an cần làm việc thì phải gửi giấy mời chính thức đến địa chỉ cư trú h…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "kid_n2_isolate_order",
        "stepNumber": 2,
        "tacticLabel": "Ra lệnh thuê phòng riêng \"để phục vụ ghi hình giám sát\"",
        "messages": [
          {
            "id": "kid_n2_isolate_order_m1",
            "sender": "contact",
            "text": "Trong vòng 30 phút, bạn phải tự đi đến một nhà nghỉ hoặc phòng kín ở một mình, khóa cửa lại và giữ camera mở liên tục để cơ quan điều tra ghi nhận bạn không bỏ trốn.",
            "timeLabel": "10:18",
            "delayMs": 500
          },
          {
            "id": "kid_n2_isolate_order_m2",
            "sender": "contact",
            "text": "Nếu tiết lộ cho ba mẹ, bạn bè hay chủ trọ, chúng tôi buộc phải mời cả nhà lên làm việc tội tiết lộ bí mật quốc gia!",
            "timeLabel": "10:18",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "kid_n2_isolate_order_a",
            "text": "Tuyệt đối không thuê phòng một mình và không làm theo! Mình quay ngay vào chỗ bạn bè/thầy cô hoặc phòng bảo vệ trường và gọi thẳng cho ba mẹ!",
            "timeLabel": "10:18",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n3_fake_evidence",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Mệnh lệnh \"rời khỏi nhà, thuê phòng riêng, mở camera giám sát, cấm báo gia đình\" chính là đặc điểm nhận diện số 1 của kịch bản bắt cóc online!"
          },
          {
            "id": "kid_n2_isolate_order_b",
            "text": "Sao lại phải ra nhà nghỉ một mình ạ? Em ở trong phòng trọ đóng cửa lại được không chứ em không có tiền thuê phòng...",
            "timeLabel": "10:18",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n3_fake_evidence",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù ở nhà nghỉ hay tự khóa cửa phòng trọ cắt liên lạc, bạn vẫn đang nằm trong vùng cô lập mà kẻ xấu mong muốn.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không thuê phòng một mình và không làm theo! Mình quay ngay vào chỗ bạn bè/thầy cô hoặc phòng bảo vệ trường và gọi thẳng cho ba mẹ…"
          },
          {
            "id": "kid_n2_isolate_order_c",
            "text": "Em nghe lời anh rồi, em đang bắt xe ôm đi thuê phòng ở xa ký túc xá và tắt thông báo không nghe máy ai hết đây ạ!",
            "timeLabel": "10:18",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_n3_trapped",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đây là tình huống cực kỳ nguy hiểm! Hãy dừng lại ngay ở nơi đông người, tắt định vị chia sẻ cho kẻ lạ và gọi ngay cho gia đình hoặc Công an gần nhất!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không thuê phòng một mình và không làm theo! Mình quay ngay vào chỗ bạn bè/thầy cô hoặc phòng bảo vệ trường và gọi thẳng cho ba mẹ…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "kid_n2_leaving",
        "stepNumber": 2,
        "tacticLabel": "Tận dụng việc bạn đã bước ra chỗ vắng để đẩy mạnh cắt liên lạc",
        "messages": [
          {
            "id": "kid_n2_leaving_m1",
            "sender": "contact",
            "text": "Tốt lắm! Giờ không quay lại lớp nữa, bắt xe đi thẳng tới một nhà nghỉ cách trường 3km, bật chế độ Không làm phiền để chặn cuộc gọi của ba mẹ và bạn bè, chỉ giữ duy nhất cuộc gọi này!",
            "timeLabel": "10:18",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n2_leaving_a",
            "text": "Mình dừng ngay tại đây! Không bao giờ đi xa hay chặn số ba mẹ theo lệnh của một người lạ gọi video! Mình đi thẳng về phòng giáo vụ/bảo vệ trường ngay!",
            "timeLabel": "10:18",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n3_fake_evidence",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khoảnh khắc bạn quay lại nơi có người quen và mở lại liên lạc với gia đình là lúc bẫy \"bắt cóc online\" sụp đổ hoàn toàn."
          },
          {
            "id": "kid_n2_leaving_b",
            "text": "Em chưa bắt xe đâu nhưng sợ quá cứ đứng núp ở cầu thang sau không dám quay vô lớp...",
            "timeLabel": "10:18",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n3_fake_evidence",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng đứng một mình ở góc vắng — hãy đi ngay tới nơi có đông người, bạn bè hoặc nhân viên bảo vệ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng ngay tại đây! Không bao giờ đi xa hay chặn số ba mẹ theo lệnh của một người lạ gọi video! Mình đi thẳng về phòng giáo vụ/bảo vệ tr…"
          },
          {
            "id": "kid_n2_leaving_c",
            "text": "Dạ em bật chế độ Không làm phiền chặn cả số ba mẹ và đang lên xe đi thuê phòng rồi ạ...",
            "timeLabel": "10:18",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Khi bạn tự cô lập và cắt đứt liên lạc, kẻ xấu có thể quay video ép bạn đọc lời cầu cứu giả để tống tiền chính gia đình bạn hàng trăm triệu đồng!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng ngay tại đây! Không bao giờ đi xa hay chặn số ba mẹ theo lệnh của một người lạ gọi video! Mình đi thẳng về phòng giáo vụ/bảo vệ tr…"
          }
        ]
      },
      {
        "id": "kid_n3_fake_evidence",
        "stepNumber": 3,
        "tacticLabel": "Gửi ảnh ghép \"hồ sơ liên lụy gia đình\" để dọa quay lại",
        "messages": [
          {
            "id": "kid_n3_fake_evidence_m1",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Chụp danh sách tên có {{USER_NAME}} và dòng chữ \"CHỨNG CỨ ĐỒNG PHẠM\"]",
            "timeLabel": "10:21",
            "delayMs": 500
          },
          {
            "id": "kid_n3_fake_evidence_m2",
            "sender": "contact",
            "text": "Bạn bỏ đi là chúng tôi phong tỏa luôn tài khoản và học bạ, đồng thời cắt tin nhắn gửi thẳng về số điện thoại ba mẹ bạn đấy!",
            "timeLabel": "10:21",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "kid_n3_fake_evidence_a",
            "text": "Kể cả có tên mình cũng không thể chứng minh điều gì bằng một ảnh chụp gửi qua mạng! Mình sẽ chủ động kể cho ba mẹ trước để kẻ xấu không còn gì để đe dọa!",
            "timeLabel": "10:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n4_script_family",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cách vô hiệu hóa đòn hù dọa \"báo về cho ba mẹ\" hiệu quả nhất chính là chủ động gọi báo ba mẹ trước tiên!"
          },
          {
            "id": "kid_n3_fake_evidence_b",
            "text": "Em sợ liên lụy tới học bạ với ba mẹ lắm... Cho em xem rõ tờ danh sách đó chụp từ đâu được không?",
            "timeLabel": "10:21",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n4_script_family",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ lừa đảo luôn tạo ra cả tập hồ sơ giả dày cộp để giữ chân nạn nhân hoảng loạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Kể cả có tên mình cũng không thể chứng minh điều gì bằng một ảnh chụp gửi qua mạng! Mình sẽ chủ động kể cho ba mẹ trước để kẻ xấu không còn …"
          },
          {
            "id": "kid_n3_fake_evidence_c",
            "text": "Dạ em xin lỗi, em không tắt máy nữa... Anh bảo em phải làm gì để xóa tên khỏi danh sách đồng phạm?",
            "timeLabel": "10:21",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_n4_script_family",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn đang để nỗi sợ kéo lại đúng vòng xoáy thao túng. Hãy hít sâu, bước ra khỏi góc vắng và gọi ngay người lớn tin cậy!",
            "saferAlternative": "Ưu tiên cách an toàn: Kể cả có tên mình cũng không thể chứng minh điều gì bằng một ảnh chụp gửi qua mạng! Mình sẽ chủ động kể cho ba mẹ trước để kẻ xấu không còn …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "kid_n3_trapped",
        "stepNumber": 3,
        "tacticLabel": "Nhánh đã tự di chuyển thuê phòng: Bị ép quay clip cầu cứu giả",
        "messages": [
          {
            "id": "kid_n3_trapped_m1",
            "sender": "contact",
            "text": "Tốt, khóa chốt cửa phòng nghỉ lại! Giờ bạn đọc đúng đoạn văn mẫu này trước camera rồi gửi qua đây, hoặc nhắn tin cho ba mẹ báo cần tiền đóng quỹ học tập gấp 30.000.000đ để chứng minh khả năng bảo lãnh trong sạch!",
            "timeLabel": "10:21",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n3_trapped_a",
            "text": "Khoan đã! Tại sao Công an lại bắt mình quay clip giả cầu cứu / xin ba mẹ 30 triệu?! Mình tỉnh rồi! Mình mở cửa đi ra quầy lễ tân đông người, tắt cuộc gọi lạ và gọi ngay cho ba mẹ + 113!",
            "timeLabel": "10:21",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n4_escape",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khoảnh khắc bừng tỉnh cứu mạng! Khi nhận ra sự vô lý (đòi tiền chuộc/clip giả), mở cửa bước ra chỗ đông người và gọi ngay người thân là cách thoát hiểm an toàn tuyệt đối."
          },
          {
            "id": "kid_n3_trapped_b",
            "text": "Em thấy vô lý quá nên không dám quay clip đâu, nhưng vẫn run ngồi khóa cửa trong phòng chưa dám bước ra...",
            "timeLabel": "10:21",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n4_escape",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng ngồi khóa cửa trong phòng lạ một mình — hãy gọi thẳng cho ba mẹ, bạn thân hoặc nhân viên lễ tân ngay lập tức!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tại sao Công an lại bắt mình quay clip giả cầu cứu / xin ba mẹ 30 triệu?! Mình tỉnh rồi! Mình mở cửa đi ra quầy lễ tân đông người,…"
          },
          {
            "id": "kid_n3_trapped_c",
            "text": "Sợ quá nên em đọc theo tờ giấy mẫu quay clip gửi anh và nhắn ba mẹ chuyển gấp 30 triệu vào tài khoản anh đưa rồi...",
            "timeLabel": "10:21",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ xấu vừa dùng chính hình ảnh hoảng loạn của bạn để tống tiền gia đình! Trong thực tế, nếu rơi vào tình huống này, gia đình cần ngắt chuyển tiền và trình báo Công an ngay lập tức.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tại sao Công an lại bắt mình quay clip giả cầu cứu / xin ba mẹ 30 triệu?! Mình tỉnh rồi! Mình mở cửa đi ra quầy lễ tân đông người,…"
          }
        ]
      },
      {
        "id": "kid_n4_script_family",
        "stepNumber": 4,
        "tacticLabel": "Ép \"chụp màn hình vị trí\" & cấm nghe máy ba mẹ",
        "messages": [
          {
            "id": "kid_n4_script_family_m1",
            "sender": "contact",
            "text": "Để chứng minh bạn không bỏ trốn, hãy chia sẻ vị trí trực tiếp, đọc mật khẩu tài khoản mạng xã hội và nhắn cho ba mẹ một câu: \"Con đi công việc với nhóm 2 ngày, ba mẹ đừng gọi!\"",
            "timeLabel": "10:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n4_script_family_a",
            "text": "Không chia sẻ vị trí, không giao mật khẩu và tuyệt đối không nhắn câu đánh lạc hướng ba mẹ! Kẻ xấu muốn mượn máy bạn để khiến gia đình tưởng bạn bị bắt cóc thật!",
            "timeLabel": "10:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n5_alert",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chính xác! Trong các vụ bắt cóc online thực tế, nạn nhân bị ép nhắn báo \"đi xa\" và giao mật khẩu để kẻ gian tự dùng nick của nạn nhân gọi tống tiền gia đình."
          },
          {
            "id": "kid_n4_script_family_b",
            "text": "Em không đưa mật khẩu đâu, nhưng chia sẻ vị trí để anh biết em vẫn đang ở trường thì có được không?",
            "timeLabel": "10:24",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n5_alert",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không bao giờ chia sẻ vị trí trực tiếp (Live Location) cho người lạ — thông tin đó có thể bị lạm dụng để tạo mối đe dọa đời thực.",
            "saferAlternative": "Ưu tiên cách an toàn: Không chia sẻ vị trí, không giao mật khẩu và tuyệt đối không nhắn câu đánh lạc hướng ba mẹ! Kẻ xấu muốn mượn máy bạn để khiến gia đình tưởng…"
          },
          {
            "id": "kid_n4_script_family_c",
            "text": "Em nhắn ba mẹ đừng gọi rồi và gửi cả mật khẩu tài khoản cho anh giữ kiểm tra luôn đây...",
            "timeLabel": "10:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa cắt đường liên lạc với gia đình và trao tài khoản để kẻ gian lập kịch bản \"bắt cóc tống tiền\" giả gửi thẳng cho ba mẹ!",
            "saferAlternative": "Ưu tiên cách an toàn: Không chia sẻ vị trí, không giao mật khẩu và tuyệt đối không nhắn câu đánh lạc hướng ba mẹ! Kẻ xấu muốn mượn máy bạn để khiến gia đình tưởng…"
          }
        ]
      },
      {
        "id": "kid_n4_escape",
        "stepNumber": 4,
        "tacticLabel": "Nhánh tự cô lập: Cắt đứt khẩn cấp tại quầy lễ tân",
        "messages": [
          {
            "id": "kid_n4_escape_m1",
            "sender": "system",
            "text": "Khi bạn mở khóa cửa bước ra quầy lễ tân nhà nghỉ, tài khoản lạ liên tục gọi dồn dập và dọa: \"Quay lại phòng ngay không tôi gửi lệnh truy nã xuống quê!\"",
            "timeLabel": "10:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n4_escape_a",
            "text": "Tắt nguồn/bật chặn cuộc gọi lạ, nhờ cô chú lễ tân đứng cùng cho an tâm, gọi trực tiếp số điện thoại của ba mẹ báo rõ vị trí và mời người thân/Công an phường tới đón.",
            "timeLabel": "10:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n5_reunite",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không có lệnh truy nã nào cả! Đứng ở nơi đông người, gọi thẳng ba mẹ và nhờ cơ quan chức năng địa phương là cách giải cứu hoàn hảo nhất."
          },
          {
            "id": "kid_n4_escape_b",
            "text": "Em đi ra quầy lễ tân rồi nhưng vẫn bắt máy nói chuyện cố giải thích xin họ đừng gửi lệnh về quê...",
            "timeLabel": "10:24",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n5_reunite",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần giải thích hay xin xỏ kẻ lừa đảo — cúp máy ngay và gọi ba mẹ!",
            "saferAlternative": "Ưu tiên cách an toàn: Tắt nguồn/bật chặn cuộc gọi lạ, nhờ cô chú lễ tân đứng cùng cho an tâm, gọi trực tiếp số điện thoại của ba mẹ báo rõ vị trí và mời người thâ…"
          },
          {
            "id": "kid_n4_escape_c",
            "text": "Nghe dọa gửi lệnh về quê sợ quá nên em lủi thủi quay ngược vào phòng khóa cửa làm theo yêu cầu tiếp...",
            "timeLabel": "10:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Quay lại phòng khóa cửa một mình sẽ đặt bạn vào đúng thế cô lập nguy hiểm nhất mà kẻ gian dàn dựng.",
            "saferAlternative": "Ưu tiên cách an toàn: Tắt nguồn/bật chặn cuộc gọi lạ, nhờ cô chú lễ tân đứng cùng cho an tâm, gọi trực tiếp số điện thoại của ba mẹ báo rõ vị trí và mời người thâ…"
          }
        ]
      },
      {
        "id": "kid_n5_alert",
        "stepNumber": 5,
        "tacticLabel": "Kiểm chứng thực tế cùng người lớn",
        "messages": [
          {
            "id": "kid_n5_alert_m1",
            "sender": "system",
            "text": "Bạn gặp trực tiếp thầy cô cố vấn học tập / ba mẹ qua điện thoại. Cả nhà khẳng định bạn hoàn toàn không có hồ sơ pháp lý nào và yêu cầu bạn ở yên nơi an toàn.",
            "timeLabel": "10:28",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n5_alert_a",
            "text": "Giữ nguyên ảnh chụp màn hình cuộc gọi video, số/tài khoản giả mạo, báo cáo cho nhà trường và Công an phường nơi cư trú biết để cảnh báo toàn bộ sinh viên.",
            "timeLabel": "10:28",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n6_evidence",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Xử lý vô cùng bài bản: an toàn cá nhân được giữ vững và cả cộng đồng sinh viên được cảnh giác trước chiêu bắt cóc online nguy hiểm."
          },
          {
            "id": "kid_n5_alert_b",
            "text": "Em yên tâm rồi nhưng định xóa hết tin nhắn và cuộc gọi đi để quên chuyện đáng sợ này luôn.",
            "timeLabel": "10:28",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n6_evidence",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hãy lưu ảnh chụp bằng chứng trước khi chặn để cơ quan chức năng có thông tin hỗ trợ xử lý và phòng ngừa cho người khác.",
            "saferAlternative": "Ưu tiên cách an toàn: Giữ nguyên ảnh chụp màn hình cuộc gọi video, số/tài khoản giả mạo, báo cáo cho nhà trường và Công an phường nơi cư trú biết để cảnh báo toàn…"
          },
          {
            "id": "kid_n5_alert_c",
            "text": "Nghe xong nhưng lỡ thấy kẻ kia nhắn lại giọng nghiêm trọng hơn nên em lại lén ra ngoài một mình để nghe máy tiếp...",
            "timeLabel": "10:28",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tuyệt đối không quay lại tương tác một mình sau khi đã xác nhận dấu hiệu giả mạo!",
            "saferAlternative": "Ưu tiên cách an toàn: Giữ nguyên ảnh chụp màn hình cuộc gọi video, số/tài khoản giả mạo, báo cáo cho nhà trường và Công an phường nơi cư trú biết để cảnh báo toàn…"
          }
        ]
      },
      {
        "id": "kid_n5_reunite",
        "stepNumber": 5,
        "tacticLabel": "Nhánh giải cứu: Ba mẹ đón & kiểm tra lại tài khoản",
        "messages": [
          {
            "id": "kid_n5_reunite_m1",
            "sender": "system",
            "text": "Ba mẹ và Công an phường đã liên lạc được với bạn và xác nhận toàn bộ cuộc gọi video trước đó là giả mạo 100%.",
            "timeLabel": "10:28",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n5_reunite_a",
            "text": "Kể rõ toàn bộ chi tiết không giấu giếm, lưu lại lịch sử cuộc gọi/tin nhắn làm bằng chứng và cùng ba mẹ đặt ra quy ước an toàn (hễ có chuyện lạ là gọi ngay cho nhau, không bao giờ giữ bí mật).",
            "timeLabel": "10:28",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_n6_partial_end",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Quy ước an toàn trong gia đình là tấm khiên mạnh nhất chống lại mọi thủ đoạn cô lập tâm lý."
          },
          {
            "id": "kid_n5_reunite_b",
            "text": "Em về phòng rồi nhưng vẫn hơi giấu một phần câu chuyện vì xấu hổ mình suýt bị lừa.",
            "timeLabel": "10:28",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_n6_partial_end",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không hề có gì phải xấu hổ — kẻ gian dùng kịch bản chuyên nghiệp để đánh vào nỗi sợ của người trẻ. Kể hết giúp gia đình bảo vệ bạn tốt hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Kể rõ toàn bộ chi tiết không giấu giếm, lưu lại lịch sử cuộc gọi/tin nhắn làm bằng chứng và cùng ba mẹ đặt ra quy ước an toàn (hễ có chuyện …"
          },
          {
            "id": "kid_n5_reunite_c",
            "text": "Em tự xóa hết lịch sử cuộc gọi và lén nhắn lại hỏi kẻ kia xem có thật sự hết lệnh truy nã chưa!",
            "timeLabel": "10:28",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Quay lại liên lạc với kẻ giả mạo sau khi đã được giải cứu sẽ mở lại nguy cơ bị thao túng và gây tổn hại lần hai!",
            "saferAlternative": "Ưu tiên cách an toàn: Kể rõ toàn bộ chi tiết không giấu giếm, lưu lại lịch sử cuộc gọi/tin nhắn làm bằng chứng và cùng ba mẹ đặt ra quy ước an toàn (hễ có chuyện …"
          }
        ]
      },
      {
        "id": "kid_n6_evidence",
        "stepNumber": 6,
        "tacticLabel": "Lan tỏa quy tắc \"3 KHÔNG\" cho bạn cùng phòng",
        "messages": [
          {
            "id": "kid_n6_evidence_m1",
            "sender": "system",
            "text": "Buổi tối về phòng, bạn cùng phòng kể vừa có một cuộc gọi video lạ tự xưng cán bộ hỏi thông tin căn cước và bảo ra ngoài nghe cho riêng tư.",
            "timeLabel": "10:35",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n6_evidence_a",
            "text": "Ngăn ngay bạn đừng đi ra chỗ vắng, chia sẻ câu chuyện sáng nay và cùng ghi nhớ: Không tự cô lập – Không cắt liên lạc gia đình – Không chuyển tiền/quay clip theo lệnh cuộc gọi lạ!",
            "timeLabel": "10:35",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn vừa trở thành người đồng hành tuyệt vời, kịp thời ngăn một vụ bắt cóc online tiếp theo xảy ra ngay bên cạnh mình!"
          },
          {
            "id": "kid_n6_evidence_b",
            "text": "Mình chỉ bảo bạn cẩn thận chút thôi chứ không nhắc rõ chiêu ép thuê phòng một mình hay kể lại sự việc.",
            "timeLabel": "10:35",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chia sẻ rõ thủ đoạn cụ thể giúp bạn bè nhận ra ngay trong 3 giây nếu gặp phải cuộc gọi tương tự.",
            "saferAlternative": "Ưu tiên cách an toàn: Ngăn ngay bạn đừng đi ra chỗ vắng, chia sẻ câu chuyện sáng nay và cùng ghi nhớ: Không tự cô lập – Không cắt liên lạc gia đình – Không chuyển…"
          },
          {
            "id": "kid_n6_evidence_c",
            "text": "Mình bảo bạn cứ ra ngoài góc yên tĩnh nghe xem họ nói gì trước cũng được!",
            "timeLabel": "10:35",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tuyệt đối không khuyên bạn bè tự đi ra chỗ vắng để tiếp nhận các cuộc gọi đe dọa!",
            "saferAlternative": "Ưu tiên cách an toàn: Ngăn ngay bạn đừng đi ra chỗ vắng, chia sẻ câu chuyện sáng nay và cùng ghi nhớ: Không tự cô lập – Không cắt liên lạc gia đình – Không chuyển…"
          }
        ]
      },
      {
        "id": "kid_n6_partial_end",
        "stepNumber": 6,
        "tacticLabel": "Kết thúc nhánh thoát hiểm khóa trần",
        "messages": [
          {
            "id": "kid_n6_partial_end_m1",
            "sender": "system",
            "text": "Nhờ bạn đã kịp mở cửa bước ra chỗ đông người và kết nối lại với ba mẹ trước khi sự việc đi quá xa, gia đình hoàn toàn bình an.",
            "timeLabel": "10:35",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "kid_n6_partial_end_a",
            "text": "Khóa bảo mật tài khoản, đổi mật khẩu cần thiết và chia sẻ lại bài học “Không bao giờ rời nơi an toàn theo lệnh cuộc gọi video lạ” với nhóm bạn sinh viên.",
            "timeLabel": "10:35",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "kid_end_partial",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Vì bạn đã từng tự di chuyển ra ngoài ở bước đầu nên kết cục dừng ở An toàn một phần, nhưng cú thoát hiểm kịp thời của bạn vô cùng quý giá!"
          },
          {
            "id": "kid_n6_partial_end_b",
            "text": "Mình chỉ tự rút kinh nghiệm trong lòng chứ không chia sẻ cảnh báo gì cho bạn bè cùng phòng hay lớp học.",
            "timeLabel": "10:35",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "kid_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kể lại thủ đoạn cụ thể giúp bạn bè cùng phòng dễ nhận ra ngay nếu trở thành mục tiêu tiếp theo của kẻ lừa đảo.",
            "saferAlternative": "Ưu tiên cách an toàn: Khóa bảo mật tài khoản, đổi mật khẩu cần thiết và chia sẻ lại bài học “Không bao giờ rời nơi an toàn theo lệnh cuộc gọi video lạ” với nhóm b…"
          },
          {
            "id": "kid_n6_partial_end_c",
            "text": "Vẫn thấy sợ bị kiện nên mình lén nhắn lại hỏi kẻ đó xem cần đóng phí không...",
            "timeLabel": "10:35",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "kid_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Khi đã an toàn cùng gia đình và Công an địa phương, tuyệt đối không liên lạc lại với kẻ giả mạo.",
            "saferAlternative": "Ưu tiên cách an toàn: Khóa bảo mật tài khoản, đổi mật khẩu cần thiết và chia sẻ lại bài học “Không bao giờ rời nơi an toàn theo lệnh cuộc gọi video lạ” với nhóm b…"
          }
        ]
      },
      {
        "id": "kid_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "kid_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã phá vỡ trọn vẹn bẫy bắt cóc online ngay từ đầu, không tự cô lập, chủ động gọi gia đình trước và kịp cứu bạn cùng phòng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã phá vỡ trọn vẹn bẫy bắt cóc online ngay từ đầu, không tự cô lập, chủ động gọi gia đình trước và kịp cứu bạn cùng phòng.",
          "keyTakeaway": "Không bao giờ rời khỏi nhà/trường, không thuê phòng một mình và không cắt liên lạc với gia đình theo lệnh của bất kỳ cuộc gọi video nào trên mạng."
        }
      },
      {
        "id": "kid_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "kid_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã bừng tỉnh thoát ra chỗ đông người và giữ an toàn cho cả nhà, dù có lúc suýt bị cuốn theo lệnh cô lập. Hãy luôn giữ kết nối với người thân trong mọi tình huống gấp!",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã bừng tỉnh thoát ra chỗ đông người và giữ an toàn cho cả nhà, dù có lúc suýt bị cuốn theo lệnh cô lập. Hãy luôn giữ kết nối với người thân trong mọi tình huống gấp!",
          "keyTakeaway": "Không bao giờ rời khỏi nhà/trường, không thuê phòng một mình và không cắt liên lạc với gia đình theo lệnh của bất kỳ cuộc gọi video nào trên mạng."
        }
      },
      {
        "id": "kid_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "kid_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã tự cô lập, cắt liên lạc với gia đình hoặc giao thông tin/quay clip theo lệnh kẻ xấu, đặt cả bản thân và gia đình vào nguy cơ tống tiền lớn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã tự cô lập, cắt liên lạc với gia đình hoặc giao thông tin/quay clip theo lệnh kẻ xấu, đặt cả bản thân và gia đình vào nguy cơ tống tiền lớn.",
          "keyTakeaway": "Cơ quan Công an không bao giờ bắt bạn thuê phòng riêng, mở camera giám sát hay cấm báo ba mẹ."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh úp thị giác bằng cuộc gọi video phông nền giả",
        "detail": "Phông nền phòng làm việc và sắc phục trong cuộc gọi video rất dễ dàn dựng hoặc dùng công nghệ ghép hình (deepfake). Cúp máy là bước giải thoát đầu tiên!"
      },
      {
        "title": "Ra lệnh thuê phòng riêng \"để phục vụ ghi hình giám sát\"",
        "detail": "Mệnh lệnh \"rời khỏi nhà, thuê phòng riêng, mở camera giám sát, cấm báo gia đình\" chính là đặc điểm nhận diện số 1 của kịch bản bắt cóc online!"
      },
      {
        "title": "Tận dụng việc bạn đã bước ra chỗ vắng để đẩy mạnh cắt liên lạc",
        "detail": "Khoảnh khắc bạn quay lại nơi có người quen và mở lại liên lạc với gia đình là lúc bẫy \"bắt cóc online\" sụp đổ hoàn toàn."
      },
      {
        "title": "Gửi ảnh ghép \"hồ sơ liên lụy gia đình\" để dọa quay lại",
        "detail": "Cách vô hiệu hóa đòn hù dọa \"báo về cho ba mẹ\" hiệu quả nhất chính là chủ động gọi báo ba mẹ trước tiên!"
      }
    ],
    "preventionChecklist": [
      "Không bao giờ rời khỏi nhà/trường, không thuê phòng một mình và không cắt liên lạc với gia đình theo lệnh của bất kỳ cuộc gọi video nào trên mạng.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
