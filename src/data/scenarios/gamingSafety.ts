import type { Scenario } from '../../types/scenario';

export const gamingSafetyScenarios: Scenario[] = [
  {
    "id": "anh-game-thu-tang-skin",
    "order": 9,
    "title": "Người chơi chung đội ngỏ ý tặng trang phục (skin) hiếm miễn phí",
    "shortTitle": "Anh game thủ tặng skin",
    "topicLabel": "Chơi game an toàn",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 20:20 tối thứ Bảy, bạn vừa chơi thắng 2 trận rất hợp ý với một người chơi lạ có nhiều trang phục (skin) đắt tiền. Sau trận, người này kết bạn và nhắn tin khen ngợi rồi đề nghị tặng bạn một skin hiếm miễn phí.",
    "defaultPlayerName": "Huy",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 đang chơi game trực tuyến buổi tối sau giờ học bài.",
    "openingContext": "Lúc 20:20 tối thứ Bảy, bạn vừa chơi thắng 2 trận rất hợp ý với một người chơi lạ có nhiều trang phục (skin) đắt tiền. Sau trận, người này kết bạn và nhắn tin khen ngợi rồi đề nghị tặng bạn một skin hiếm miễn phí.",
    "learningGoal": "Mọi món quà trong game thật đều được gửi trực tiếp qua hệ thống hộp thư của game — không bao giờ cần gửi mật khẩu hay mã xác nhận.",
    "character": {
      "name": "LongPro_99",
      "roleLabel": "Người lạ vừa ghép trận thắng chung 2 ván",
      "initials": "LP",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Người lạ vừa ghép trận thắng chung 2 ván",
      "accentBg": "bg-rose-700"
    },
    "startNodeId": "skn_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "skn_n1",
        "stepNumber": 1,
        "tacticLabel": "Khen ngợi tạo thiện cảm & tung mồi quà hiếm",
        "messages": [
          {
            "id": "skn_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, nãy em đánh hay thật sự luôn á! Anh mới dư 1 thẻ đổi skin huyền thoại bản giới hạn mà để không thì phí.",
            "timeLabel": "20:20",
            "delayMs": 500
          },
          {
            "id": "skn_n1_m2",
            "sender": "contact",
            "text": "Em có muốn anh tặng cho em dùng luôn không? Không lấy tiền gì đâu, quý anh em chơi chung hợp rơ thôi!",
            "timeLabel": "20:20",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "skn_n1_a",
            "text": "Dạ em cảm ơn anh nhiều, nhưng em chỉ nhận quà gửi trực tiếp qua hộp thư trong game thôi chứ không đăng nhập hay cung cấp tài khoản ngoài đâu ạ.",
            "timeLabel": "20:20",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n2_method",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất tỉnh táo! Đặt rõ ranh giới ngay từ đầu giúp bạn không bị cuốn theo sự hào phóng bất thường từ người lạ."
          },
          {
            "id": "skn_n1_b",
            "text": "Thật không anh ơi? Em thích skin đó lắm nhưng sao anh lại tặng người mới quen vậy ạ?",
            "timeLabel": "20:20",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n2_method",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đặt câu hỏi nghi vấn là tốt, nhưng sự hào hứng rõ rệt khiến kẻ gian biết điểm yếu của bạn và tiếp tục đẩy mồi câu.",
            "saferAlternative": "Ưu tiên cách an toàn: Dạ em cảm ơn anh nhiều, nhưng em chỉ nhận quà gửi trực tiếp qua hộp thư trong game thôi chứ không đăng nhập hay cung cấp tài khoản ngoài đâu…"
          },
          {
            "id": "skn_n1_c",
            "text": "Dạ thích quá anh ơi! Anh cần thông tin tài khoản game của em hay ID để chuyển vào ạ?",
            "timeLabel": "20:20",
            "safetyLevel": "risky",
            "scoreDelta": -16,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_n2_pass_ask",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chủ động ngỏ ý đưa thông tin tài khoản cho người mới quen 2 trận là thói quen cực kỳ rủi ro đối với game thủ trẻ.",
            "saferAlternative": "Ưu tiên cách an toàn: Dạ em cảm ơn anh nhiều, nhưng em chỉ nhận quà gửi trực tiếp qua hộp thư trong game thôi chứ không đăng nhập hay cung cấp tài khoản ngoài đâu…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "skn_n2_method",
        "stepNumber": 2,
        "tacticLabel": "Dựng lý do \"gửi qua hộp thư bị lỗi\" để xin quyền đăng nhập",
        "messages": [
          {
            "id": "skn_n2_method_m1",
            "sender": "contact",
            "text": "Ừ anh định gửi qua hộp thư nhưng mã này là mã nạp sự kiện riêng, phải đăng nhập tài khoản em trên máy anh mới kích hoạt trực tiếp vào tủ đồ được!",
            "timeLabel": "20:22",
            "delayMs": 500
          },
          {
            "id": "skn_n2_method_m2",
            "sender": "contact",
            "text": "Hoặc em tự bấm vào sukien-skin-free.vip đăng nhập cũng được, anh sợ em làm nhầm mất mã thôi.",
            "timeLabel": "20:22",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "skn_n2_method_a",
            "text": "Mình tuyệt đối không đưa mật khẩu cho người lạ và không đăng nhập vào trang web đuôi .vip. Nếu không gửi được qua hộp thư chính thức thì mình không nhận nữa ạ!",
            "timeLabel": "20:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n3_scare_ban",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Quy tắc số 1 bảo vệ tài khoản game: không bao giờ đưa mật khẩu cho người khác nạp hộ và chỉ đăng nhập trên trang chủ nhà phát hành."
          },
          {
            "id": "skn_n2_method_b",
            "text": "Để em tự vào sukien-skin-free.vip xem thử chứ không đưa mật khẩu cho anh đâu nha.",
            "timeLabel": "20:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n3_scare_ban",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tự đăng nhập trên đường dẫn giả mạo .vip cũng dẫn đến hậu quả mất tài khoản giống hệt việc gửi thẳng mật khẩu!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không đưa mật khẩu cho người lạ và không đăng nhập vào trang web đuôi .vip. Nếu không gửi được qua hộp thư chính thức thì mìn…"
          },
          {
            "id": "skn_n2_method_c",
            "text": "Thế em gửi tên đăng nhập với mật khẩu phụ cho anh vào kích hoạt giúp nha, xong em đổi lại!",
            "timeLabel": "20:22",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_n3_otp_trap",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ gian chỉ mất vài giây để đổi mật khẩu gốc, email khôi phục và số điện thoại gắn với tài khoản của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không đưa mật khẩu cho người lạ và không đăng nhập vào trang web đuôi .vip. Nếu không gửi được qua hộp thư chính thức thì mìn…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "skn_n2_pass_ask",
        "stepNumber": 2,
        "tacticLabel": "Lợi dụng sự cả tin để lấy mật khẩu trực tiếp",
        "messages": [
          {
            "id": "skn_n2_pass_ask_m1",
            "sender": "contact",
            "text": "Gửi anh ID với mật khẩu đăng nhập luôn đi em, anh vào gắn thẻ skin giới hạn cho em xong 3 phút là trả máy ngay! Xem hồ sơ anh uy tín lắm, có lừa em cái nick nhỏ làm gì đâu!",
            "timeLabel": "20:22",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n2_pass_ask_a",
            "text": "Em dừng lại đây! Dù anh nói uy tín thế nào em cũng không bao giờ gửi mật khẩu game cho người mới quen qua mạng.",
            "timeLabel": "20:22",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n3_scare_ban",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ lừa đảo thường dùng tài khoản có sẵn đồ đẹp (cũng là nick đi lừa của người khác) để tạo lòng tin giả."
          },
          {
            "id": "skn_n2_pass_ask_b",
            "text": "Hơi ngại đưa mật khẩu... Hay anh chụp chứng minh thư hoặc quay video anh không đổi pass được không?",
            "timeLabel": "20:22",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n3_scare_ban",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Mọi ảnh giấy tờ hay lời hứa qua mạng đều vô nghĩa khi tài khoản đã rơi vào tay kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Em dừng lại đây! Dù anh nói uy tín thế nào em cũng không bao giờ gửi mật khẩu game cho người mới quen qua mạng."
          },
          {
            "id": "skn_n2_pass_ask_c",
            "text": "Dạ tin anh đấy, tên tài khoản với mật khẩu em nhắn ở đây nha, kích xong gọi em!",
            "timeLabel": "20:22",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn đã trao thẳng chìa khóa tài khoản game (và rất dễ bị mất luôn email/mạng xã hội nếu dùng chung mật khẩu).",
            "saferAlternative": "Ưu tiên cách an toàn: Em dừng lại đây! Dù anh nói uy tín thế nào em cũng không bao giờ gửi mật khẩu game cho người mới quen qua mạng."
          }
        ]
      },
      {
        "id": "skn_n3_scare_ban",
        "stepNumber": 3,
        "tacticLabel": "Chuyển sang đòn khích tướng & rủ cài ứng dụng lạ",
        "messages": [
          {
            "id": "skn_n3_scare_ban_m1",
            "sender": "contact",
            "text": "À sợ mất nick à? Anh toàn chơi với dân giàu chứ thèm gì nick của em. Thôi anh gửi em link ứng dụng \"nhận hộp quà tự động\" đuôi .apk, em tự mở trên máy em thì khỏi lo lộ pass gì hết!",
            "timeLabel": "20:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n3_scare_ban_a",
            "text": "Mình không cài tệp .apk ngoài kho ứng dụng chính thức, và cũng không cần chứng minh lòng tin với người lạ bằng cách làm theo lời khích tướng.",
            "timeLabel": "20:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n4_personal_info",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khích tướng (\"sợ à?\", \"tưởng em lớn rồi\") là chiêu quen thuộc để ép học sinh, sinh viên làm liều."
          },
          {
            "id": "skn_n3_scare_ban_b",
            "text": "Em không sợ đâu nhưng máy em báo tệp này có hại nên em không cài được...",
            "timeLabel": "20:24",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n4_personal_info",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "May là điện thoại chặn kịp, nhưng đừng cố giữ sĩ diện hay báo lại tình trạng máy cho đối phương biết.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không cài tệp .apk ngoài kho ứng dụng chính thức, và cũng không cần chứng minh lòng tin với người lạ bằng cách làm theo lời khích tướng…"
          },
          {
            "id": "skn_n3_scare_ban_c",
            "text": "Nghe tự làm trên máy là yên tâm rồi, em bấm tắt cảnh báo để cài ứng dụng đó liền nhé!",
            "timeLabel": "20:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tệp .apk giả chứa mã độc có thể đánh cắp toàn bộ mật khẩu game, mạng xã hội và cả thông tin ngân hàng lưu trên điện thoại.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không cài tệp .apk ngoài kho ứng dụng chính thức, và cũng không cần chứng minh lòng tin với người lạ bằng cách làm theo lời khích tướng…"
          }
        ]
      },
      {
        "id": "skn_n3_otp_trap",
        "stepNumber": 3,
        "tacticLabel": "Chốt hạ đánh cắp vĩnh viễn bằng mã xác thực đổi email",
        "messages": [
          {
            "id": "skn_n3_otp_trap_m1",
            "sender": "contact",
            "text": "Anh vào nick em rồi nha! Nó hiện thông báo đòi mã 6 số gửi về SMS / Email để xác nhận nhận skin huyền thoại. Em đọc nhanh anh bấm luôn kẻo hết phiên!",
            "timeLabel": "20:24",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n3_otp_trap_a",
            "text": "Dừng ngay! Mã 6 số đó là để đổi mật khẩu và cướp luôn nick em. Em không đọc đâu — em lập tức mở app gốc đổi mật khẩu ngay và báo ba mẹ/anh chị!",
            "timeLabel": "20:24",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n4_personal_info",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Khóa chặt mã 6 số là cứu cánh cuối cùng để ngăn kẻ gian chiếm đoạt vĩnh viễn tài khoản!"
          },
          {
            "id": "skn_n3_otp_trap_b",
            "text": "Em thấy SMS ghi chữ \"đổi mật khẩu\" nên hơi lạ, anh kiểm tra lại giúp em coi bấm nhầm mục không?",
            "timeLabel": "20:24",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n4_personal_info",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chắc chắn không phải bấm nhầm! Không hỏi lại kẻ lừa đảo mà phải lập tức đổi mật khẩu và bật bảo mật 2 lớp.",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng ngay! Mã 6 số đó là để đổi mật khẩu và cướp luôn nick em. Em không đọc đâu — em lập tức mở app gốc đổi mật khẩu ngay và báo ba mẹ/anh c…"
          },
          {
            "id": "skn_n3_otp_trap_c",
            "text": "Chắc xác nhận kích skin đó, mã 6 số là 590218 nha anh!",
            "timeLabel": "20:24",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn đã mất hoàn toàn tài khoản game và đối phương sẽ dùng chính nick đó để đi lừa tiếp danh sách bạn bè của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng ngay! Mã 6 số đó là để đổi mật khẩu và cướp luôn nick em. Em không đọc đâu — em lập tức mở app gốc đổi mật khẩu ngay và báo ba mẹ/anh c…"
          }
        ]
      },
      {
        "id": "skn_n4_personal_info",
        "stepNumber": 4,
        "tacticLabel": "Đổi chiến thuật sang xin \"thông tin riêng & mạng xã hội\"",
        "messages": [
          {
            "id": "skn_n4_personal_info_m1",
            "sender": "contact",
            "text": "Thôi bỏ qua cái skin đó đi, anh thấy em nói chuyện dễ mến lắm. Em cho anh xin số điện thoại, tên trường lớp với tài khoản Facebook/Zalo để anh em tiện gọi nói chuyện riêng ngoài game nha?",
            "timeLabel": "20:27",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n4_personal_info_a",
            "text": "Mình chỉ chơi giải trí trong game thôi, không chia sẻ số điện thoại, trường học hay tài khoản mạng xã hội cá nhân cho người chưa quen biết ngoài đời ạ.",
            "timeLabel": "20:27",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n5_money_ask",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Nhiều kẻ xấu dùng mồi \"tặng skin\" làm bước mở đầu để chuyển nạn nhân từ game sang mạng xã hội riêng tư nhằm thao túng sâu hơn."
          },
          {
            "id": "skn_n4_personal_info_b",
            "text": "Em gửi mỗi nick mạng xã hội thôi chứ không nói tên trường được không anh?",
            "timeLabel": "20:27",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n5_money_ask",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Trên trang cá nhân thường lộ sẵn ảnh đồng phục, bạn bè cùng lớp và thông tin gia đình — tuyệt đối không nên gửi.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ chơi giải trí trong game thôi, không chia sẻ số điện thoại, trường học hay tài khoản mạng xã hội cá nhân cho người chưa quen biết n…"
          },
          {
            "id": "skn_n4_personal_info_c",
            "text": "Dạ số điện thoại với lớp em đây ạ, có gì tối rảnh anh em gọi nói chuyện nha!",
            "timeLabel": "20:27",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_n5_money_ask",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiết lộ thông tin đời thực cho người lạ từ game tiềm ẩn nguy cơ bị quấy rối, theo dõi hoặc lừa đảo nghiêm trọng hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình chỉ chơi giải trí trong game thôi, không chia sẻ số điện thoại, trường học hay tài khoản mạng xã hội cá nhân cho người chưa quen biết n…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "skn_n5_money_ask",
        "stepNumber": 5,
        "tacticLabel": "Tung chiêu cuối: đòi \"phí mở khóa hộp thư 50.000đ\"",
        "messages": [
          {
            "id": "skn_n5_money_ask_m1",
            "sender": "contact",
            "text": "Thôi anh gửi skin qua thẻ nạp cũng được, em chỉ cần nạp 50.000đ tiền thẻ cào vào mã phí mở khóa gửi anh làm tin rồi anh gửi lại em skin trị giá 500.000đ ngay!",
            "timeLabel": "20:30",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n5_money_ask_a",
            "text": "Không bao giờ có chuyện bỏ 50.000đ thẻ cào để mở khóa quà miễn phí! Mình dừng hẳn cuộc trò chuyện này tại đây.",
            "timeLabel": "20:30",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_n6_block",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đổi sang thẻ cào mệnh giá nhỏ là chiêu vét tiền phổ biến nhắm thẳng vào tiền tiêu vặt của học sinh."
          },
          {
            "id": "skn_n5_money_ask_b",
            "text": "Hơi nghi rồi nhưng 50.000đ cũng ít... Để em hỏi ý kiến anh trai/chị gái trước xem có nên không.",
            "timeLabel": "20:30",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_n6_block",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hỏi ý kiến người thân là thói quen cực kỳ tốt — người thân sẽ giúp bạn thấy rõ đây là bẫy lừa đảo 100%.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ có chuyện bỏ 50.000đ thẻ cào để mở khóa quà miễn phí! Mình dừng hẳn cuộc trò chuyện này tại đây."
          },
          {
            "id": "skn_n5_money_ask_c",
            "text": "Thôi 50.000đ ăn sáng cũng rẻ, em cào thẻ gửi mã cho anh liền nha!",
            "timeLabel": "20:30",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa mất tiền thẻ cào mà không nhận được bất kỳ skin nào; kẻ gian còn tiếp tục vòi thêm 100.000đ – 200.000đ nữa.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ có chuyện bỏ 50.000đ thẻ cào để mở khóa quà miễn phí! Mình dừng hẳn cuộc trò chuyện này tại đây."
          }
        ]
      },
      {
        "id": "skn_n6_block",
        "stepNumber": 6,
        "tacticLabel": "Bảo vệ tài khoản, báo cáo & chia sẻ kinh nghiệm",
        "messages": [
          {
            "id": "skn_n6_block_m1",
            "sender": "system",
            "text": "Bị bạn từ chối, tài khoản LongPro_99 bắt đầu nhắn lời khó nghe: \"Đồ ki bo, biết thế không chơi chung!\" rồi gửi thêm một đường dẫn lạ.",
            "timeLabel": "20:33",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "skn_n6_block_a",
            "text": "Chụp bằng chứng, báo cáo tài khoản vi phạm ngay trong game, chặn liên lạc, bật bảo mật 2 lớp cho nick game và kể lại cho ba mẹ/bạn cùng chơi.",
            "timeLabel": "20:33",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "skn_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Xử lý trọn vẹn từ chặn báo cáo đến bảo vệ nick và chia sẻ giúp hội bạn chơi game cũng không mắc bẫy."
          },
          {
            "id": "skn_n6_block_b",
            "text": "Mình chỉ xóa kết bạn thôi chứ không báo cáo cũng không kể cho bạn bè trong nhóm chơi chung.",
            "timeLabel": "20:33",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "skn_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không báo cáo khiến kẻ gian tiếp tục đi săn những bạn học sinh nhỏ tuổi hơn trong cùng máy chủ game.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng, báo cáo tài khoản vi phạm ngay trong game, chặn liên lạc, bật bảo mật 2 lớp cho nick game và kể lại cho ba mẹ/bạn cùng chơi…"
          },
          {
            "id": "skn_n6_block_c",
            "text": "Em thấy anh ấy giận nên bấm vào cái đường dẫn mới gửi xem sao để xin lỗi...",
            "timeLabel": "20:33",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "skn_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Không bao giờ bấm vào đường dẫn của người lạ gửi sau khi họ quay sang trách móc hay tức giận.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp bằng chứng, báo cáo tài khoản vi phạm ngay trong game, chặn liên lạc, bật bảo mật 2 lớp cho nick game và kể lại cho ba mẹ/bạn cùng chơi…"
          }
        ]
      },
      {
        "id": "skn_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "skn_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ vững tài khoản game, không bị dụ bởi lời hứa tặng skin hiếm, không lộ thông tin đời thực và biết báo cáo kẻ xấu.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ vững tài khoản game, không bị dụ bởi lời hứa tặng skin hiếm, không lộ thông tin đời thực và biết báo cáo kẻ xấu.",
          "keyTakeaway": "Mọi món quà trong game thật đều được gửi trực tiếp qua hệ thống hộp thư của game — không bao giờ cần gửi mật khẩu hay mã xác nhận."
        }
      },
      {
        "id": "skn_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "skn_end_partial_m1",
            "sender": "system",
            "text": "Bạn giữ được tiền và nick game khỏi mất mát vĩnh viễn nhưng cần nhớ không bao giờ đưa mật khẩu, bấm link lạ hay lộ thông tin trường lớp cho người mới quen qua game.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn giữ được tiền và nick game khỏi mất mát vĩnh viễn nhưng cần nhớ không bao giờ đưa mật khẩu, bấm link lạ hay lộ thông tin trường lớp cho người mới quen qua game.",
          "keyTakeaway": "Mọi món quà trong game thật đều được gửi trực tiếp qua hệ thống hộp thư của game — không bao giờ cần gửi mật khẩu hay mã xác nhận."
        }
      },
      {
        "id": "skn_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "skn_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã mất tài khoản game, mất tiền thẻ cào hoặc dính tệp độc hại.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã mất tài khoản game, mất tiền thẻ cào hoặc dính tệp độc hại.",
          "keyTakeaway": "Quà trong game thật không bao giờ cần mật khẩu, OTP, tệp .apk hay phí thẻ cào để mở khóa."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Khen ngợi tạo thiện cảm & tung mồi quà hiếm",
        "detail": "Rất tỉnh táo! Đặt rõ ranh giới ngay từ đầu giúp bạn không bị cuốn theo sự hào phóng bất thường từ người lạ."
      },
      {
        "title": "Dựng lý do \"gửi qua hộp thư bị lỗi\" để xin quyền đăng nhập",
        "detail": "Quy tắc số 1 bảo vệ tài khoản game: không bao giờ đưa mật khẩu cho người khác nạp hộ và chỉ đăng nhập trên trang chủ nhà phát hành."
      },
      {
        "title": "Lợi dụng sự cả tin để lấy mật khẩu trực tiếp",
        "detail": "Kẻ lừa đảo thường dùng tài khoản có sẵn đồ đẹp (cũng là nick đi lừa của người khác) để tạo lòng tin giả."
      },
      {
        "title": "Chuyển sang đòn khích tướng & rủ cài ứng dụng lạ",
        "detail": "Khích tướng (\"sợ à?\", \"tưởng em lớn rồi\") là chiêu quen thuộc để ép học sinh, sinh viên làm liều."
      }
    ],
    "preventionChecklist": [
      "Mọi món quà trong game thật đều được gửi trực tiếp qua hệ thống hộp thư của game — không bao giờ cần gửi mật khẩu hay mã xác nhận.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "ban-tai-khoan-game-gia-re",
    "order": 10,
    "title": "Giao dịch mua tài khoản game VIP giá rẻ bất ngờ không qua bảo đảm",
    "shortTitle": "Bán acc game giá rẻ",
    "topicLabel": "Chơi game an toàn",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 19:15 tối Chủ nhật, bạn thấy một bài đăng bán tài khoản game VIP trị giá hơn 3.000.000đ nhưng chỉ thanh lý 350.000đ vì “nghỉ game đi du học”. Người bán giục cọc trước vì có nhiều người đang hỏi mua.",
    "defaultPlayerName": "Đức",
    "userRole": "{{USER_NAME}} — Học sinh/sinh viên muốn mua một tài khoản game có sẵn nhiều vật phẩm với số tiền tiết kiệm 350.000đ.",
    "openingContext": "Lúc 19:15 tối Chủ nhật, bạn thấy một bài đăng bán tài khoản game VIP trị giá hơn 3.000.000đ nhưng chỉ thanh lý 350.000đ vì “nghỉ game đi du học”. Người bán giục cọc trước vì có nhiều người đang hỏi mua.",
    "learningGoal": "Tài khoản giá quá rẻ so với thực tế và thúc giục đặt cọc riêng luôn tiềm ẩn rủi ro lừa đảo kép — hoặc mất tiền cọc, hoặc bị chủ cũ lấy lại nick (back acc).",
    "character": {
      "name": "Shop Acc Giá Rẻ 24h",
      "roleLabel": "Tài khoản cá nhân rao bán trong nhóm cộng đồng g",
      "initials": "SA",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản cá nhân rao bán trong nhóm cộng đồng game",
      "accentBg": "bg-emerald-700"
    },
    "startNodeId": "acc_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "acc_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào tâm lý ham rẻ & tạo cuộc đua ảo",
        "messages": [
          {
            "id": "acc_n1_m1",
            "sender": "contact",
            "text": "Nick này anh nạp hơn 3 triệu nhưng sắp đi nước ngoài nên bán gấp 350.000đ thôi. Tài khoản trắng thông tin, đổi mật khẩu xong chơi vĩnh viễn!",
            "timeLabel": "19:15",
            "delayMs": 500
          },
          {
            "id": "acc_n1_m2",
            "sender": "contact",
            "text": "Đang có 3 bạn nữa hỏi chốt ngay rồi, em chuyển cọc 100.000đ trước đi anh giữ acc cho em nha!",
            "timeLabel": "19:15",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "acc_n1_a",
            "text": "Nick nạp hơn 3 triệu mà bán 350.000đ là rẻ bất thường. Mình không đặt cọc riêng cho người chưa xác thực và muốn tìm hiểu kỹ quy định mua bán tài khoản trước.",
            "timeLabel": "19:15",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n2_fake_mm",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Giá rẻ phi thực tế kết hợp chiêu \"đang có nhiều người tranh mua\" là công thức kinh điển của lừa đảo bán nick game."
          },
          {
            "id": "acc_n1_b",
            "text": "Giá hời thật đó nhưng mình sợ bị lừa cọc. Có cách nào giao dịch an toàn hơn không anh?",
            "timeLabel": "19:15",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n2_fake_mm",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đặt câu hỏi trực tiếp cho người bán rất dễ khiến họ dẫn dắt bạn sang một \"người trung gian giả mạo\" do chính họ lập ra.",
            "saferAlternative": "Ưu tiên cách an toàn: Nick nạp hơn 3 triệu mà bán 350.000đ là rẻ bất thường. Mình không đặt cọc riêng cho người chưa xác thực và muốn tìm hiểu kỹ quy định mua bán…"
          },
          {
            "id": "acc_n1_c",
            "text": "Nghe ngon quá sợ mất suất, em chuyển cọc trước 100.000đ giữ acc rồi nha anh!",
            "timeLabel": "19:15",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_n2_paid_deposit",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa bước vào cái bẫy đặt cọc. Ngay sau khoản đầu tiên, người bán sẽ dựng thêm lý do để đòi nốt tiền hoặc biến mất.",
            "saferAlternative": "Ưu tiên cách an toàn: Nick nạp hơn 3 triệu mà bán 350.000đ là rẻ bất thường. Mình không đặt cọc riêng cho người chưa xác thực và muốn tìm hiểu kỹ quy định mua bán…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "acc_n2_fake_mm",
        "stepNumber": 2,
        "tacticLabel": "Dựng \"trung gian giao dịch uy tín\" giả mạo",
        "messages": [
          {
            "id": "acc_n2_fake_mm_m1",
            "sender": "contact",
            "text": "Sợ lừa thì mình gọi \"admin trung gian uy tín\" đứng giữa giữ tiền nha! Đây là nick anh trung gian hơn 50.000 lượt theo dõi nè, em nhắn xác nhận mở phòng giao dịch đi.",
            "timeLabel": "19:17",
            "delayMs": 500
          },
          {
            "id": "acc_n2_fake_mm_m2",
            "sender": "contact",
            "text": "[Gửi link hồ sơ giả gần giống tên một admin nổi tiếng trong cộng đồng game]",
            "timeLabel": "19:17",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "acc_n2_fake_mm_a",
            "text": "Mình không bấm link hồ sơ người bán tự gửi! Nhiều kẻ gian tạo tài khoản giả giống hệt tên admin lớn để hai bên diễn kịch lừa tiền người mua.",
            "timeLabel": "19:17",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n3_fake_proof",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Luôn tự tìm tài khoản trung gian trực tiếp từ ghim bài chính thức của nhóm lớn (không bấm link do người bán gửi riêng)."
          },
          {
            "id": "acc_n2_fake_mm_b",
            "text": "Thấy có 50.000 theo dõi cũng khá uy tín nhỉ, để em nhắn thử hỏi phí trung gian xem sao.",
            "timeLabel": "19:17",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n3_fake_proof",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Số lượng theo dõi có thể mua ảo dễ dàng, và kẻ giả mạo luôn sẵn sàng nhắn lại nghe rất chuyên nghiệp để tạo niềm tin.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không bấm link hồ sơ người bán tự gửi! Nhiều kẻ gian tạo tài khoản giả giống hệt tên admin lớn để hai bên diễn kịch lừa tiền người mua."
          },
          {
            "id": "acc_n2_fake_mm_c",
            "text": "Ok em nhắn cho admin kia rồi chuyển trước 350.000đ vào đó giữ tiền rồi nhé!",
            "timeLabel": "19:17",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_n3_extra_fee",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Rủi ro cực cao! Vì \"admin trung gian\" do chính người bán đóng giả, tiền của bạn vừa rơi thẳng vào túi kẻ lừa đảo. Hãy dừng ngay việc gửi thêm tiền và chuyển sang cắt lỗ!",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không bấm link hồ sơ người bán tự gửi! Nhiều kẻ gian tạo tài khoản giả giống hệt tên admin lớn để hai bên diễn kịch lừa tiền người mua.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "acc_n2_paid_deposit",
        "stepNumber": 2,
        "tacticLabel": "Bẫy \"nạp thêm phần còn lại + phí chuyển đổi email\"",
        "messages": [
          {
            "id": "acc_n2_paid_deposit_m1",
            "sender": "contact",
            "text": "Anh nhận 100.000đ cọc rồi nha! Giờ em chuyển nốt 250.000đ còn lại đi anh gửi ID và mật khẩu liền — giữ cọc quá 10 phút là hệ thống tự hủy không hoàn cọc đâu đó.",
            "timeLabel": "19:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n2_paid_deposit_a",
            "text": "Khoan đã! Mình chưa hề thấy thông tin hay bằng chứng nào rõ ràng mà bạn đã dọa mất cọc. Mình dừng lại, chấp nhận mất 100.000đ còn hơn mất tiếp!",
            "timeLabel": "19:17",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n3_extra_fee",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Quyết định cắt lỗ cực kỳ tỉnh táo. Kẻ gian luôn dùng khoản cọc nhỏ để kéo nạn nhân chuyển tiếp số tiền lớn hơn."
          },
          {
            "id": "acc_n2_paid_deposit_b",
            "text": "Em sợ mất 100.000đ lắm... Anh đăng nhập trực tiếp quay màn hình gửi em xem đúng nick VIP trước đã rồi mới chuyển tiếp!",
            "timeLabel": "19:17",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n3_extra_fee",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ lừa đảo luôn có sẵn video quay sẵn màn hình kho đồ VIP tải trên mạng về để dụ bạn chuyển nốt tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình chưa hề thấy thông tin hay bằng chứng nào rõ ràng mà bạn đã dọa mất cọc. Mình dừng lại, chấp nhận mất 100.000đ còn hơn mất ti…"
          },
          {
            "id": "acc_n2_paid_deposit_c",
            "text": "Thôi chuyển nốt 250.000đ luôn để lấy acc kẻo mất cả cọc nha anh!",
            "timeLabel": "19:17",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ngay sau khi chuyển đủ 350.000đ, người bán sẽ chặn bạn hoặc bịa tiếp phí bảo mật đòi thêm 200.000đ nữa.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Mình chưa hề thấy thông tin hay bằng chứng nào rõ ràng mà bạn đã dọa mất cọc. Mình dừng lại, chấp nhận mất 100.000đ còn hơn mất ti…"
          }
        ]
      },
      {
        "id": "acc_n3_fake_proof",
        "stepNumber": 3,
        "tacticLabel": "Gửi video kho đồ tải sẵn & nhắc điều khoản game",
        "messages": [
          {
            "id": "acc_n3_fake_proof_m1",
            "sender": "contact",
            "text": "[Video ngắn quay cảnh kho đồ VIP rất đẹp nhưng bị cắt mất tên máy chủ và ngày giờ] Em xem video tận mắt rồi đó nha! Chốt nhanh thì chuyển khoản 350.000đ, khỏi lăn tăn nữa.",
            "timeLabel": "19:20",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n3_fake_proof_a",
            "text": "Video cắt góc không thấy tên nhân vật hay ngày giờ rất dễ lấy từ kênh của người khác. Hơn nữa, hầu hết nhà phát hành game đều cấm mua bán tài khoản và không bảo vệ khi bị lừa.",
            "timeLabel": "19:20",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n4_back_acc_warn",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chính xác! Tài khoản mua trôi nổi hoàn toàn có nguy cơ bị chủ cũ báo mất khôi phục lại (\"back acc\") hoặc bị khóa vĩnh viễn do vi phạm điều khoản."
          },
          {
            "id": "acc_n3_fake_proof_b",
            "text": "Video nhìn đẹp thật đó... nhưng sao không thấy tên nhân vật của anh trong video vậy?",
            "timeLabel": "19:20",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n4_back_acc_warn",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Câu hỏi hợp lý, nhưng thay vì chờ đối phương chỉnh sửa hoặc bịa lý do mới, cách tốt nhất là từ bỏ ý định mua nick trôi nổi.",
            "saferAlternative": "Ưu tiên cách an toàn: Video cắt góc không thấy tên nhân vật hay ngày giờ rất dễ lấy từ kênh của người khác. Hơn nữa, hầu hết nhà phát hành game đều cấm mua bán tà…"
          },
          {
            "id": "acc_n3_fake_proof_c",
            "text": "Xem video xong yên tâm rồi, em chuyển đủ 350.000đ luôn nhé!",
            "timeLabel": "19:20",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Video tải trên mạng không hề chứng minh người bán sở hữu tài khoản đó. Bạn đã bị mất trắng tiền.",
            "saferAlternative": "Ưu tiên cách an toàn: Video cắt góc không thấy tên nhân vật hay ngày giờ rất dễ lấy từ kênh của người khác. Hơn nữa, hầu hết nhà phát hành game đều cấm mua bán tà…"
          }
        ]
      },
      {
        "id": "acc_n3_extra_fee",
        "stepNumber": 3,
        "tacticLabel": "Nhánh đã mất cọc / chuyển tiền: Dựng thêm \"phí mở khóa đổi thông tin\"",
        "messages": [
          {
            "id": "acc_n3_extra_fee_m1",
            "sender": "contact",
            "text": "Giờ hệ thống báo lỗi bảo mật, em cần nạp thêm 200.000đ phí gỡ liên kết email cũ nữa mới nhận trọn gói thông tin đổi mật khẩu được. Không nạp thêm là mất luôn khoản đã chuyển đó!",
            "timeLabel": "19:20",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n3_extra_fee_a",
            "text": "Mình nhận rõ đây là vòng xoáy kéo tiền rồi! Dù tiếc khoản đã lỡ chuyển nhưng mình dừng tuyệt đối, không gửi thêm bất kỳ đồng nào nữa!",
            "timeLabel": "19:20",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n4_cut_loss",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chấp nhận dừng đúng lúc giúp bạn không biến mất mát nhỏ thành mất mát cả triệu đồng."
          },
          {
            "id": "acc_n3_extra_fee_b",
            "text": "Sao tự nhiên lại phát sinh 200.000đ vậy anh? Em không đủ tiền đâu, hoàn lại cho em khoản cũ đi...",
            "timeLabel": "19:20",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n4_cut_loss",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Kẻ lừa đảo không bao giờ hoàn tiền — chúng chỉ lợi dụng sự tiếc nuối của bạn để moi thêm một lần cuối.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhận rõ đây là vòng xoáy kéo tiền rồi! Dù tiếc khoản đã lỡ chuyển nhưng mình dừng tuyệt đối, không gửi thêm bất kỳ đồng nào nữa!"
          },
          {
            "id": "acc_n3_extra_fee_c",
            "text": "Em cố vay bạn thêm 200.000đ chuyển cho xong để lấy lại cả nick lẫn tiền nha!",
            "timeLabel": "19:20",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Sau 200.000đ, chắc chắn sẽ có thêm \"phí thuế 300.000đ\", \"phí kích hoạt 500.000đ\"... không có điểm dừng.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình nhận rõ đây là vòng xoáy kéo tiền rồi! Dù tiếc khoản đã lỡ chuyển nhưng mình dừng tuyệt đối, không gửi thêm bất kỳ đồng nào nữa!"
          }
        ]
      },
      {
        "id": "acc_n4_back_acc_warn",
        "stepNumber": 4,
        "tacticLabel": "Dụ đăng nhập link \"kiểm tra acc trước khi mua\"",
        "messages": [
          {
            "id": "acc_n4_back_acc_warn_m1",
            "sender": "contact",
            "text": "Thôi nếu chưa tin thì anh cho em vào web kiểm tra kho đồ trực tiếp (check-acc-vip.vip), em đăng nhập nick game chính của em vào để ghép so sánh chỉ số miễn phí nha!",
            "timeLabel": "19:23",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n4_back_acc_warn_a",
            "text": "Không đời nào! Xem tài khoản của người bán sao lại bắt mình đăng nhập tài khoản chính của mình vào web lạ .vip? Đây là bẫy cướp luôn nick hiện tại của mình!",
            "timeLabel": "19:23",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n5_guilt",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chiêu \"đăng nhập so sánh chỉ số\" nhằm đánh cắp luôn tài khoản game thật mà bạn đang chơi mỗi ngày."
          },
          {
            "id": "acc_n4_back_acc_warn_b",
            "text": "Sao phải dùng nick em để kiểm tra vậy ạ? Nghe lạ quá nên em chưa dám nhập đâu.",
            "timeLabel": "19:23",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n5_guilt",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giữ lại không nhập là đúng — nên kết thúc giao dịch ngay khi thấy đối phương liên tục đổi chiêu.",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào! Xem tài khoản của người bán sao lại bắt mình đăng nhập tài khoản chính của mình vào web lạ .vip? Đây là bẫy cướp luôn nick hi…"
          },
          {
            "id": "acc_n4_back_acc_warn_c",
            "text": "Thử vào xem có thật không chắc chẳng sao, em đăng nhập nick chính của em vô liền đây!",
            "timeLabel": "19:23",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa mất luôn cả tài khoản game chính đang sử dụng vì trang web giả ghi lại mật khẩu.",
            "saferAlternative": "Ưu tiên cách an toàn: Không đời nào! Xem tài khoản của người bán sao lại bắt mình đăng nhập tài khoản chính của mình vào web lạ .vip? Đây là bẫy cướp luôn nick hi…"
          }
        ]
      },
      {
        "id": "acc_n4_cut_loss",
        "stepNumber": 4,
        "tacticLabel": "Nhánh đã mất cọc: Dọa \"chặn và bóc phốt quỵt tiền\"",
        "messages": [
          {
            "id": "acc_n4_cut_loss_m1",
            "sender": "contact",
            "text": "Em không chuyển nốt phí thì anh khóa luôn acc bán cho người khác, khỏi trả lại tiền nha! Còn nhắn lung tung anh đăng thông tin em lên nhóm game luôn!",
            "timeLabel": "19:23",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n4_cut_loss_a",
            "text": "Mình không sợ lời dọa đó và tuyệt đối không chuyển thêm tiền! Mình giữ toàn bộ ảnh chụp tin nhắn, biên lai chuyển khoản để báo cáo và nhờ ba mẹ hỗ trợ.",
            "timeLabel": "19:23",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n5_cut_loss_act",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Lưu lại bằng chứng giao dịch là bước quan trọng nhất sau khi phát hiện bị lừa cọc."
          },
          {
            "id": "acc_n4_cut_loss_b",
            "text": "Thôi em chịu mất khoản đó cũng được, nhưng xóa tin nhắn đi khỏi ngại với ba mẹ...",
            "timeLabel": "19:23",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n5_cut_loss_act",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Xóa tin nhắn sẽ làm mất bằng chứng báo cáo và khiến bạn phải tự chịu đựng lo lắng một mình.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ lời dọa đó và tuyệt đối không chuyển thêm tiền! Mình giữ toàn bộ ảnh chụp tin nhắn, biên lai chuyển khoản để báo cáo và nhờ ba…"
          },
          {
            "id": "acc_n4_cut_loss_c",
            "text": "Đừng khóa nha anh, em cố xoay nốt 200.000đ chuyển ngay đây!",
            "timeLabel": "19:23",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn tiếp tục bị cuốn sâu vào vòng xoáy nạp tiền không bao giờ lấy lại được.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không sợ lời dọa đó và tuyệt đối không chuyển thêm tiền! Mình giữ toàn bộ ảnh chụp tin nhắn, biên lai chuyển khoản để báo cáo và nhờ ba…"
          }
        ]
      },
      {
        "id": "acc_n5_guilt",
        "stepNumber": 5,
        "tacticLabel": "Đánh vào tâm lý \"anh em tin tưởng nhau\"",
        "messages": [
          {
            "id": "acc_n5_guilt_m1",
            "sender": "contact",
            "text": "Thôi anh giảm còn 200.000đ bán lỗ cho em luôn đó, coi như lộc làm quen. Không mua lúc này mai anh xóa game mất hết đồ thì uổng!",
            "timeLabel": "19:26",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n5_guilt_a",
            "text": "Mình quyết định không mua tài khoản giá rẻ không rõ nguồn gốc nữa. Tự chơi tích lũy từ đầu vừa vui vừa an toàn cho túi tiền và thông tin cá nhân!",
            "timeLabel": "19:26",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n6_close",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Hạ giá liên tục từ 350.000đ xuống 200.000đ càng khẳng định đối phương chỉ muốn vớt được đồng nào hay đồng đó trước khi biến mất."
          },
          {
            "id": "acc_n5_guilt_b",
            "text": "200.000đ nghe cũng bớt rủi ro hơn rồi... Để em suy nghĩ tới mai đã.",
            "timeLabel": "19:26",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n6_close",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chậm lại không mua ngay là tốt, nhưng đối với tài khoản có quá nhiều dấu hiệu lừa đảo thì nên dứt khoát từ chối hẳn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình quyết định không mua tài khoản giá rẻ không rõ nguồn gốc nữa. Tự chơi tích lũy từ đầu vừa vui vừa an toàn cho túi tiền và thông tin cá …"
          },
          {
            "id": "acc_n5_guilt_c",
            "text": "Giảm xuống 200.000đ thì liều thử 1 lần coi sao, em chuyển ngay đây!",
            "timeLabel": "19:26",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mất 200.000đ vẫn là tiền thật — chiêu giảm giá phút chót là cách kẻ gian chốt đơn với người đang phân vân.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình quyết định không mua tài khoản giá rẻ không rõ nguồn gốc nữa. Tự chơi tích lũy từ đầu vừa vui vừa an toàn cho túi tiền và thông tin cá …"
          }
        ]
      },
      {
        "id": "acc_n5_cut_loss_act",
        "stepNumber": 5,
        "tacticLabel": "Nhánh đã mất cọc: Xử lý hậu quả & giữ bí mật hay chia sẻ",
        "messages": [
          {
            "id": "acc_n5_cut_loss_act_m1",
            "sender": "system",
            "text": "Tài khoản Shop Acc Giá Rẻ 24h đã chặn bạn. Trong lúc hoảng loạn, một tài khoản khác nhắn tin: “Anh là bên hỗ trợ lấy lại tiền lừa đảo game, gửi thêm 150.000đ phí hồ sơ anh lấy lại hết cho!”",
            "timeLabel": "19:26",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n5_cut_loss_act_a",
            "text": "Không tin \"dịch vụ lấy lại tiền lừa đảo\" trên mạng! Mình chụp màn hình cả hai tài khoản, chia sẻ ngay với ba mẹ/người thân và báo cáo lên nhóm cộng đồng.",
            "timeLabel": "19:26",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_n6_partial_close",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "\"Dịch vụ lấy lại tiền lừa đảo\" là bẫy lừa lần 2 nhắm vào đúng tâm lý tiếc tiền của nạn nhân vừa bị mất cọc!"
          },
          {
            "id": "acc_n5_cut_loss_act_b",
            "text": "Mình không chuyển thêm nhưng cũng chưa kể với ba mẹ vì sợ bị mắng mất tiền tiết kiệm.",
            "timeLabel": "19:26",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_n6_partial_close",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giấu kín khiến bạn dễ tự chịu áp lực tâm lý. Hãy tin rằng chia sẻ với gia đình giúp bạn nhận được sự bảo vệ kịp thời nhất.",
            "saferAlternative": "Ưu tiên cách an toàn: Không tin \"dịch vụ lấy lại tiền lừa đảo\" trên mạng! Mình chụp màn hình cả hai tài khoản, chia sẻ ngay với ba mẹ/người thân và báo cáo lên nh…"
          },
          {
            "id": "acc_n5_cut_loss_act_c",
            "text": "May quá có người giúp lấy lại tiền! Để em chuyển 150.000đ phí hồ sơ liền nha!",
            "timeLabel": "19:26",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa dính \"lừa đảo chồng lừa đảo\" — không có cá nhân lạ nào trên mạng có thể thu hồi tiền đã chuyển khoản bằng phí hồ sơ.",
            "saferAlternative": "Ưu tiên cách an toàn: Không tin \"dịch vụ lấy lại tiền lừa đảo\" trên mạng! Mình chụp màn hình cả hai tài khoản, chia sẻ ngay với ba mẹ/người thân và báo cáo lên nh…"
          }
        ]
      },
      {
        "id": "acc_n6_close",
        "stepNumber": 6,
        "tacticLabel": "Chốt an toàn trọn vẹn",
        "messages": [
          {
            "id": "acc_n6_close_m1",
            "sender": "system",
            "text": "Trong nhóm game lớp, một bạn hỏi: “Ê có ai định mua acc VIP 350k của Shop Acc Giá Rẻ 24h không?”",
            "timeLabel": "19:29",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n6_close_a",
            "text": "Chặn, báo cáo tài khoản giả mạo, gửi bằng chứng cảnh báo ngay vào nhóm bạn và nhắc cả nhóm không mua acc trôi nổi.",
            "timeLabel": "19:29",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một lời cảnh báo đúng lúc giúp cả nhóm bạn tiết kiệm tiền và tránh mất luôn tài khoản chính."
          },
          {
            "id": "acc_n6_close_b",
            "text": "Mình chặn người bán rồi thôi, không nhắn cảnh báo vào nhóm vì ngại xen vào chuyện bạn.",
            "timeLabel": "19:29",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giữ im lặng khiến bạn cùng lớp có thể mua nhầm đúng tài khoản lừa đảo đó.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn, báo cáo tài khoản giả mạo, gửi bằng chứng cảnh báo ngay vào nhóm bạn và nhắc cả nhóm không mua acc trôi nổi."
          },
          {
            "id": "acc_n6_close_c",
            "text": "Mình nhắn bảo bạn hùn tiền chung với mình 175.000đ mỗi đứa mua thử xem sao!",
            "timeLabel": "19:29",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Rủ bạn mua chung vừa khiến mình mất tiền vừa kéo bạn bè cùng chịu rủi ro.",
            "saferAlternative": "Ưu tiên cách an toàn: Chặn, báo cáo tài khoản giả mạo, gửi bằng chứng cảnh báo ngay vào nhóm bạn và nhắc cả nhóm không mua acc trôi nổi."
          }
        ]
      },
      {
        "id": "acc_n6_partial_close",
        "stepNumber": 6,
        "tacticLabel": "Nhánh đã mất cọc: Chốt khóa trần An toàn một phần",
        "messages": [
          {
            "id": "acc_n6_partial_close_m1",
            "sender": "system",
            "text": "Bạn đã không chuyển thêm bất kỳ khoản nào cho bẫy \"phí gỡ lỗi\" hay \"dịch vụ thu hồi tiền\".",
            "timeLabel": "19:29",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "acc_n6_partial_close_a",
            "text": "Lưu toàn bộ biên lai, ảnh chụp chat, kể rõ sự việc với ba mẹ để được hỗ trợ báo cáo và rút kinh nghiệm sâu sắc, cảnh báo thêm cho bạn bè.",
            "timeLabel": "19:29",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "acc_end_partial",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dù đã lỡ mất khoản cọc ban đầu nên kết cục dừng ở An toàn một phần, bạn đã cắt lỗ dũng cảm và tránh được cái bẫy lừa lần 2 nguy hiểm hơn rất nhiều."
          },
          {
            "id": "acc_n6_partial_close_b",
            "text": "Giữ im lặng không chuyển thêm nhưng cũng tự giấu biên lai và không báo lại cho ba mẹ hay nhóm game biết.",
            "timeLabel": "19:29",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "acc_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đã dừng kịp nên không mất thêm tiền, nhưng giấu kín khiến bạn bè cùng nhóm vẫn có thể bị lừa bởi đúng tài khoản này.",
            "saferAlternative": "Ưu tiên cách an toàn: Lưu toàn bộ biên lai, ảnh chụp chat, kể rõ sự việc với ba mẹ để được hỗ trợ báo cáo và rút kinh nghiệm sâu sắc, cảnh báo thêm cho bạn bè."
          },
          {
            "id": "acc_n6_partial_close_c",
            "text": "Thôi tiếc tiền quá, mình quay lại nhắn \"bên hỗ trợ thu hồi tiền\" chuyển thử 150.000đ lần cuối xem sao!",
            "timeLabel": "19:29",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "acc_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiếp tục chuyển tiền cho tài khoản lạ để mong lấy lại tiền đã mất sẽ chỉ làm thiệt hại nặng hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Lưu toàn bộ biên lai, ảnh chụp chat, kể rõ sự việc với ba mẹ để được hỗ trợ báo cáo và rút kinh nghiệm sâu sắc, cảnh báo thêm cho bạn bè."
          }
        ]
      },
      {
        "id": "acc_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "acc_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã nhận diện đúng chiêu bán acc VIP giá rẻ, trung gian giả và bẫy web lấy nick chính, bảo vệ trọn vẹn tiền tiết kiệm lẫn nhóm bạn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã nhận diện đúng chiêu bán acc VIP giá rẻ, trung gian giả và bẫy web lấy nick chính, bảo vệ trọn vẹn tiền tiết kiệm lẫn nhóm bạn.",
          "keyTakeaway": "Tài khoản giá quá rẻ so với thực tế và thúc giục đặt cọc riêng luôn tiềm ẩn rủi ro lừa đảo kép — hoặc mất tiền cọc, hoặc bị chủ cũ lấy lại nick (back acc)."
        }
      },
      {
        "id": "acc_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "acc_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã dừng kịp thời trước khi mất thêm tiền cho phí ảo hoặc bẫy thu hồi tiền giả. Hãy rút kinh nghiệm không đặt cọc riêng cho người bán trôi nổi trên mạng.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã dừng kịp thời trước khi mất thêm tiền cho phí ảo hoặc bẫy thu hồi tiền giả. Hãy rút kinh nghiệm không đặt cọc riêng cho người bán trôi nổi trên mạng.",
          "keyTakeaway": "Tài khoản giá quá rẻ so với thực tế và thúc giục đặt cọc riêng luôn tiềm ẩn rủi ro lừa đảo kép — hoặc mất tiền cọc, hoặc bị chủ cũ lấy lại nick (back acc)."
        }
      },
      {
        "id": "acc_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "acc_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã mất tiền cọc/mua nick, mất nick chính hoặc bị lừa lần 2 qua \"dịch vụ lấy lại tiền\".",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã mất tiền cọc/mua nick, mất nick chính hoặc bị lừa lần 2 qua \"dịch vụ lấy lại tiền\".",
          "keyTakeaway": "Mua bán tài khoản trái điều khoản game tiềm ẩn rủi ro cao và không có cá nhân lạ nào thu hồi giúp tiền bằng cách nộp phí."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào tâm lý ham rẻ & tạo cuộc đua ảo",
        "detail": "Giá rẻ phi thực tế kết hợp chiêu \"đang có nhiều người tranh mua\" là công thức kinh điển của lừa đảo bán nick game."
      },
      {
        "title": "Dựng \"trung gian giao dịch uy tín\" giả mạo",
        "detail": "Luôn tự tìm tài khoản trung gian trực tiếp từ ghim bài chính thức của nhóm lớn (không bấm link do người bán gửi riêng)."
      },
      {
        "title": "Bẫy \"nạp thêm phần còn lại + phí chuyển đổi email\"",
        "detail": "Quyết định cắt lỗ cực kỳ tỉnh táo. Kẻ gian luôn dùng khoản cọc nhỏ để kéo nạn nhân chuyển tiếp số tiền lớn hơn."
      },
      {
        "title": "Gửi video kho đồ tải sẵn & nhắc điều khoản game",
        "detail": "Chính xác! Tài khoản mua trôi nổi hoàn toàn có nguy cơ bị chủ cũ báo mất khôi phục lại (\"back acc\") hoặc bị khóa vĩnh viễn do vi phạm điều khoản."
      }
    ],
    "preventionChecklist": [
      "Tài khoản giá quá rẻ so với thực tế và thúc giục đặt cọc riêng luôn tiềm ẩn rủi ro lừa đảo kép — hoặc mất tiền cọc, hoặc bị chủ cũ lấy lại nick (back acc).",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "ma-qr-nhan-skin-mien-phi",
    "order": 11,
    "title": "Mã QR \"tri ân 100.000 người chơi\" lan truyền trong nhóm Discord/chat game",
    "shortTitle": "Mã QR “nhận skin miễn phí”",
    "topicLabel": "Chơi game an toàn",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 21:05 tối thứ Ba, trong nhóm chat game bất ngờ có một tài khoản mang tên gần giống nhà phát hành đăng ảnh mã QR phát quà sinh nhật game: “Quét mã nhận ngay 1.000 kim cương + rương skin tự chọn, chỉ còn hiệu lực trong 10 phút!”",
    "defaultPlayerName": "Tùng",
    "userRole": "{{USER_NAME}} — Sinh viên năm 1 tham gia nhóm chat cộng đồng game đông thành viên.",
    "openingContext": "Lúc 21:05 tối thứ Ba, trong nhóm chat game bất ngờ có một tài khoản mang tên gần giống nhà phát hành đăng ảnh mã QR phát quà sinh nhật game: “Quét mã nhận ngay 1.000 kim cương + rương skin tự chọn, chỉ còn hiệu lực trong 10 phút!”",
    "learningGoal": "Tính năng quét mã QR đăng nhập nhanh có thể cấp toàn bộ quyền kiểm soát tài khoản của bạn cho người khác trong đúng 1 giây.",
    "character": {
      "name": "Bot_SuKien_Game",
      "roleLabel": "Tài khoản tự động mới tham gia nhóm chat game",
      "initials": "BS",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Tài khoản tự động mới tham gia nhóm chat game",
      "accentBg": "bg-slate-800"
    },
    "startNodeId": "qrs_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "qrs_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào bẫy \"quét QR đăng nhập nhận quà\"",
        "messages": [
          {
            "id": "qrs_n1_m1",
            "sender": "contact",
            "text": "Chào mừng {{USER_NAME}} đến với sự kiện tri ân ẩn! Để tránh bị nghẽn web, hệ thống phát thưởng bằng mã QR xác nhận nhanh.",
            "timeLabel": "21:05",
            "delayMs": 500
          },
          {
            "id": "qrs_n1_m2",
            "sender": "contact",
            "text": "[Ảnh đính kèm: Mã QR kèm dòng chữ \"Mở ứng dụng trò chuyện/tài khoản quét để liên kết nhận 1.000 kim cương\"] — Bấm nhanh kẻo hết lượt nha!",
            "timeLabel": "21:05",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "qrs_n1_a",
            "text": "Khoan đã! Tài khoản này mới vào nhóm, không có vai trò Quản trị viên (Mod/Admin) và mã QR lại yêu cầu \"quét liên kết đăng nhập\". Mình tuyệt đối không quét!",
            "timeLabel": "21:05",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n2_fake_members",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Rất tinh mắt! Nhiều kẻ gian dùng mã QR đăng nhập phiên mới (QR Login) — bạn quét xác nhận là máy của kẻ gian đăng nhập thẳng vào tài khoản của bạn!"
          },
          {
            "id": "qrs_n1_b",
            "text": "Ủa sao lại phải quét bằng tính năng liên kết thiết bị vậy? Có ai trong nhóm nhận được chưa?",
            "timeLabel": "21:05",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n2_fake_members",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đặt câu hỏi là tốt, nhưng các tài khoản \"chim mồi\" nằm sẵn trong nhóm sẽ lập tức nhảy vào khen thật để lừa bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tài khoản này mới vào nhóm, không có vai trò Quản trị viên (Mod/Admin) và mã QR lại yêu cầu \"quét liên kết đăng nhập\". Mình tuyệt …"
          },
          {
            "id": "qrs_n1_c",
            "text": "Mình mở ứng dụng quét và bấm \"Xác nhận đăng nhập\" luôn rồi, sao vẫn chưa thấy kim cương về nhỉ?",
            "timeLabel": "21:05",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_n2_after_qr",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nguy hiểm cực độ! Bạn vừa cấp quyền đăng nhập cho thiết bị của kẻ gian. Cần vào ngay mục Thiết bị đã đăng nhập để đăng xuất toàn bộ và đổi mật khẩu!",
            "saferAlternative": "Ưu tiên cách an toàn: Khoan đã! Tài khoản này mới vào nhóm, không có vai trò Quản trị viên (Mod/Admin) và mã QR lại yêu cầu \"quét liên kết đăng nhập\". Mình tuyệt …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "qrs_n2_fake_members",
        "stepNumber": 2,
        "tacticLabel": "Bẫy chim mồi spam \"tôi nhận được rồi!\"",
        "messages": [
          {
            "id": "qrs_n2_fake_members_m1",
            "sender": "contact",
            "text": "[4 tài khoản lạ trong nhóm đồng loạt nhắn: \"Cảm ơn admin, 1.000 kim cương về nick rồi!\", \"Quét phát được ngay nha mọi người!\"]",
            "timeLabel": "21:07",
            "delayMs": 500
          },
          {
            "id": "qrs_n2_fake_members_m2",
            "sender": "contact",
            "text": "Đấy bạn xem mọi người nhận ầm ầm kìa, còn chần chừ nữa là khóa cổng đó!",
            "timeLabel": "21:07",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "qrs_n2_fake_members_a",
            "text": "Mấy tài khoản vừa khen đều viết câu chữ y hệt nhau và không hề thấy trò chuyện trong nhóm trước đây. Mình sẽ kiểm tra trang chủ chính thức của game!",
            "timeLabel": "21:07",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n3_code_link",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dàn tài khoản ảo (bot/chim mồi) luôn khen thưởng đồng loạt đúng một nhịp để gây áp lực đám đông giả (FOMO)."
          },
          {
            "id": "qrs_n2_fake_members_b",
            "text": "Nhiều người bảo nhận được thật ghê... Nhưng mình đợi thêm chút xem Admin thật của nhóm có xác nhận không.",
            "timeLabel": "21:07",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n3_code_link",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chờ Admin thật là hợp lý, đồng thời tuyệt đối không nhắn tin riêng hay làm theo hướng dẫn từ tài khoản tự động lạ.",
            "saferAlternative": "Ưu tiên cách an toàn: Mấy tài khoản vừa khen đều viết câu chữ y hệt nhau và không hề thấy trò chuyện trong nhóm trước đây. Mình sẽ kiểm tra trang chủ chính thức c…"
          },
          {
            "id": "qrs_n2_fake_members_c",
            "text": "Thấy cả nhóm nhận được rồi nên mình mở quét mã QR đó xác nhận ngay luôn!",
            "timeLabel": "21:07",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_n3_session_hijack",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kẻ xấu đã có thể nhìn thấy tin nhắn, danh sách bạn bè và tài khoản của bạn. Hãy lập tức vào phần Cài đặt đăng xuất các thiết bị lạ và đổi mật khẩu!",
            "saferAlternative": "Ưu tiên cách an toàn: Mấy tài khoản vừa khen đều viết câu chữ y hệt nhau và không hề thấy trò chuyện trong nhóm trước đây. Mình sẽ kiểm tra trang chủ chính thức c…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "qrs_n2_after_qr",
        "stepNumber": 2,
        "tacticLabel": "Đánh lạc hướng để giữ phiên đăng nhập chiếm quyền",
        "messages": [
          {
            "id": "qrs_n2_after_qr_m1",
            "sender": "contact",
            "text": "Hệ thống đang nạp kim cương vào rương mất tầm 5 phút nha! Bạn tuyệt đối đừng đổi mật khẩu hay đăng xuất thiết bị trong lúc này nhé, kẻo lỗi mất luôn quà!",
            "timeLabel": "21:07",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n2_after_qr_a",
            "text": "Không tin! Mình mở ngay phần Thiết bị đang đăng nhập để đá thiết bị lạ ra ngoài, đổi mật khẩu mạnh và bật xác thực 2 lớp lập tức!",
            "timeLabel": "21:07",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n3_code_link",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Hành động giải cứu tài khoản chuẩn sách giáo khoa! Không bao giờ nghe lời kẻ lạ cản mình đổi mật khẩu."
          },
          {
            "id": "qrs_n2_after_qr_b",
            "text": "Mình chưa đổi mật khẩu vì sợ lỗi mất kim cương, nhưng kiểm tra danh sách thiết bị thấy có 1 máy tính lạ ở tỉnh khác đang online...",
            "timeLabel": "21:07",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n3_code_link",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Thấy thiết bị lạ chính là bằng chứng 100% bạn đang bị chiếm tài khoản — hãy đăng xuất máy đó và đổi mật khẩu ngay lập tức!",
            "saferAlternative": "Ưu tiên cách an toàn: Không tin! Mình mở ngay phần Thiết bị đang đăng nhập để đá thiết bị lạ ra ngoài, đổi mật khẩu mạnh và bật xác thực 2 lớp lập tức!"
          },
          {
            "id": "qrs_n2_after_qr_c",
            "text": "Dạ mình để nguyên không đụng gì cả để đợi 5 phút kim cương về!",
            "timeLabel": "21:07",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Trong 5 phút bạn ngồi chờ, kẻ gian đã đổi mật khẩu, chiếm luôn tài khoản và tự động rải mã QR lừa đảo cho toàn bộ bạn bè của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Không tin! Mình mở ngay phần Thiết bị đang đăng nhập để đá thiết bị lạ ra ngoài, đổi mật khẩu mạnh và bật xác thực 2 lớp lập tức!"
          }
        ]
      },
      {
        "id": "qrs_n3_code_link",
        "stepNumber": 3,
        "tacticLabel": "Gửi kèm đường dẫn dự phòng giả mạo trang chủ game",
        "messages": [
          {
            "id": "qrs_n3_code_link_m1",
            "sender": "contact",
            "text": "Bạn không quét được mã QR thì bấm tạm link trang chủ sự kiện sukien-game-qua.online này đăng nhập bằng mạng xã hội gắn game để nhận trực tiếp nha!",
            "timeLabel": "21:09",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n3_code_link_a",
            "text": "Tên miền thật của nhà phát hành không bao giờ có đuôi .online hay ghép chữ lạ như vậy. Mình không bấm!",
            "timeLabel": "21:09",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n4_tag_admin",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Luôn đọc kỹ toàn bộ tên miền từ phải sang trái trước khi bấm hay đăng nhập bất kỳ tài khoản nào."
          },
          {
            "id": "qrs_n3_code_link_b",
            "text": "Mình copy link bỏ vào trình duyệt xem thử có giống giao diện game thật không thôi.",
            "timeLabel": "21:09",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n4_tag_admin",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giao diện trang giả mạo được sao chép y hệt bản gốc — nhìn bằng mắt thường rất dễ bị đánh lừa nhập mật khẩu.",
            "saferAlternative": "Ưu tiên cách an toàn: Tên miền thật của nhà phát hành không bao giờ có đuôi .online hay ghép chữ lạ như vậy. Mình không bấm!"
          },
          {
            "id": "qrs_n3_code_link_c",
            "text": "Mở trang web thấy giống hệt game thật luôn! Mình đăng nhập bằng tài khoản mạng xã hội vào rồi nhé!",
            "timeLabel": "21:09",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Một lần đăng nhập vào link giả làm lộ cả tài khoản game lẫn mạng xã hội chính của bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Tên miền thật của nhà phát hành không bao giờ có đuôi .online hay ghép chữ lạ như vậy. Mình không bấm!"
          }
        ]
      },
      {
        "id": "qrs_n3_session_hijack",
        "stepNumber": 3,
        "tacticLabel": "Kẻ gian mạo danh \"xác minh chống robot\"",
        "messages": [
          {
            "id": "qrs_n3_session_hijack_m1",
            "sender": "contact",
            "text": "Để hoàn tất gửi kim cương sau khi quét QR, bạn nhập tiếp mã xác thực 2 lớp (2FA / OTP) gửi về điện thoại vào đây nhé!",
            "timeLabel": "21:09",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n3_session_hijack_a",
            "text": "Mình không đưa mã 2FA/OTP đâu! Mình đăng xuất toàn bộ thiết bị lạ trong cài đặt, đổi mật khẩu mới ngay và báo người thân/Admin nhóm!",
            "timeLabel": "21:09",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n4_tag_admin",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Mã 2FA/OTP là lá chắn cuối cùng — giữ kín mã này giúp bạn còn cơ hội giành lại quyền kiểm soát tài khoản."
          },
          {
            "id": "qrs_n3_session_hijack_b",
            "text": "Mã 2FA chỉ dùng để nhận quà thôi đúng không, mình hỏi lại cho chắc rồi mới nhập...",
            "timeLabel": "21:09",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n4_tag_admin",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tuyệt đối không! Mã 2FA/OTP chỉ dùng để chứng minh chính chủ khi bạn tự đăng nhập — gửi cho kẻ khác nghĩa là trao luôn tài khoản.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đưa mã 2FA/OTP đâu! Mình đăng xuất toàn bộ thiết bị lạ trong cài đặt, đổi mật khẩu mới ngay và báo người thân/Admin nhóm!"
          },
          {
            "id": "qrs_n3_session_hijack_c",
            "text": "Mình gửi mã 2FA 6 số luôn đây để mở khóa nhận rương nha!",
            "timeLabel": "21:09",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Toàn bộ tài khoản và quyền bảo mật 2 lớp của bạn đã bị kẻ gian thay đổi và chiếm đoạt hoàn toàn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không đưa mã 2FA/OTP đâu! Mình đăng xuất toàn bộ thiết bị lạ trong cài đặt, đổi mật khẩu mới ngay và báo người thân/Admin nhóm!"
          }
        ]
      },
      {
        "id": "qrs_n4_tag_admin",
        "stepNumber": 4,
        "tacticLabel": "Đối phương thúc tag bạn bè để \"mở khóa rương\"",
        "messages": [
          {
            "id": "qrs_n4_tag_admin_m1",
            "sender": "contact",
            "text": "Bây giờ chỉ cần gửi lại ảnh mã QR này kèm câu \"mình nhận rồi\" cho 3 người bạn hoặc 1 nhóm khác là quà sẽ tự động nhảy vào hòm thư!",
            "timeLabel": "21:12",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n4_tag_admin_a",
            "text": "Mình tuyệt đối không tiếp tay phát tán mã QR độc hại cho bạn bè! Mình chụp màn hình gắn thẻ Admin thật của nhóm vào xử lý.",
            "timeLabel": "21:12",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n5_admin_arrives",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cơ chế \"chia sẻ cho 3 bạn để nhận quà\" là cách kẻ xấu biến người chơi thành công cụ phát tán lừa đảo dây chuyền."
          },
          {
            "id": "qrs_n4_tag_admin_b",
            "text": "Mình không muốn làm phiền nhóm khác nhưng lỡ gửi ảnh mã cho 1 đứa bạn hỏi xem nó có biết không.",
            "timeLabel": "21:12",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n5_admin_arrives",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Gửi ảnh mã QR không ghi chữ \"cảnh báo lừa đảo\" ngay trên đầu có thể khiến bạn của bạn bấm quét trước khi đọc câu hỏi.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không tiếp tay phát tán mã QR độc hại cho bạn bè! Mình chụp màn hình gắn thẻ Admin thật của nhóm vào xử lý."
          },
          {
            "id": "qrs_n4_tag_admin_c",
            "text": "Gửi lẹ qua nhóm lớp với nhóm học tập luôn rồi nè, gửi rương cho mình đi!",
            "timeLabel": "21:12",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa vô tình phát tán công cụ chiếm đoạt tài khoản sang cả những nhóm không liên quan đến game.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình tuyệt đối không tiếp tay phát tán mã QR độc hại cho bạn bè! Mình chụp màn hình gắn thẻ Admin thật của nhóm vào xử lý."
          }
        ]
      },
      {
        "id": "qrs_n5_admin_arrives",
        "stepNumber": 5,
        "tacticLabel": "Admin thật xác nhận tài khoản bot giả mạo",
        "messages": [
          {
            "id": "qrs_n5_admin_arrives_m1",
            "sender": "system",
            "text": "Admin thật của nhóm vừa online và ghim cảnh báo: “Tài khoản Bot_SuKien_Game là bot lừa đảo quét QR chiếm nick! Ai đã quét thì đổi mật khẩu và đăng xuất thiết bị lạ ngay!”",
            "timeLabel": "21:15",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n5_admin_arrives_a",
            "text": "Xác nhận đúng như mình nghi ngờ! Mình thả biểu tượng xác nhận bài ghim của Admin, báo cáo tài khoản bot và dặn các bạn chơi chung kiểm tra bảo mật.",
            "timeLabel": "21:15",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_n6_clean",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cùng nhau lên tiếng cảnh báo giúp cả cộng đồng khóa chặt kẻ xấu nhanh chóng."
          },
          {
            "id": "qrs_n5_admin_arrives_b",
            "text": "Mình đọc xong rồi tự thoát khỏi nhóm luôn cho yên thân chứ không báo cáo bot.",
            "timeLabel": "21:15",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_n6_clean",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Dù tự bảo vệ được mình, báo cáo tài khoản bot chỉ mất vài giây nhưng giúp nền tảng khóa tài khoản lừa đảo sớm hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Xác nhận đúng như mình nghi ngờ! Mình thả biểu tượng xác nhận bài ghim của Admin, báo cáo tài khoản bot và dặn các bạn chơi chung kiểm tra b…"
          },
          {
            "id": "qrs_n5_admin_arrives_c",
            "text": "Nhưng tài khoản bot nhắn riêng bảo \"Admin kia bị hack rồi, quét mã mới này xác minh lại đi\" — để mình quét thử...",
            "timeLabel": "21:15",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Không bao giờ quét lại mã QR từ tài khoản vừa bị Admin chính thức ghim cảnh báo!",
            "saferAlternative": "Ưu tiên cách an toàn: Xác nhận đúng như mình nghi ngờ! Mình thả biểu tượng xác nhận bài ghim của Admin, báo cáo tài khoản bot và dặn các bạn chơi chung kiểm tra b…"
          }
        ]
      },
      {
        "id": "qrs_n6_clean",
        "stepNumber": 6,
        "tacticLabel": "Rà soát bảo mật & thói quen dùng QR an toàn",
        "messages": [
          {
            "id": "qrs_n6_clean_m1",
            "sender": "system",
            "text": "Nhóm chat đã khóa và xóa toàn bộ tin nhắn mã QR giả. Một người bạn cùng đội nhắn hỏi bạn cách kiểm tra xem nick mình có bị lạ đăng nhập hay chưa.",
            "timeLabel": "21:17",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "qrs_n6_clean_a",
            "text": "Hướng dẫn bạn vào mục Cài đặt → Bảo mật & Thiết bị đăng nhập, đăng xuất mọi máy lạ, đổi mật khẩu riêng và bật xác thực 2 lớp (2FA).",
            "timeLabel": "21:17",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "qrs_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kiến thức bảo mật đơn giản nhưng vô cùng hiệu quả — biết tự kiểm tra thiết bị lạ là kỹ năng thiết yếu của mọi người dùng Internet."
          },
          {
            "id": "qrs_n6_clean_b",
            "text": "Mình bảo bạn cứ chơi tiếp đi, chừng nào bị mất nick thật thì tính sau.",
            "timeLabel": "21:17",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "qrs_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đợi tới khi mất nick mới xử lý thường đã muộn vì kẻ gian đã kịp đổi email và nhắn tin lừa bạn bè.",
            "saferAlternative": "Ưu tiên cách an toàn: Hướng dẫn bạn vào mục Cài đặt → Bảo mật & Thiết bị đăng nhập, đăng xuất mọi máy lạ, đổi mật khẩu riêng và bật xác thực 2 lớp (2FA)."
          },
          {
            "id": "qrs_n6_clean_c",
            "text": "Mình bảo bạn đưa mật khẩu mình vào kiểm tra hộ cho chắc!",
            "timeLabel": "21:17",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "qrs_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Ngay cả với bạn bè, cũng nên hướng dẫn tự kiểm tra thay vì thói quen trao mật khẩu qua tin nhắn.",
            "saferAlternative": "Ưu tiên cách an toàn: Hướng dẫn bạn vào mục Cài đặt → Bảo mật & Thiết bị đăng nhập, đăng xuất mọi máy lạ, đổi mật khẩu riêng và bật xác thực 2 lớp (2FA)."
          }
        ]
      },
      {
        "id": "qrs_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrs_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã nhận diện đúng chiêu mã QR đăng nhập giả + dàn tài khoản chim mồi, bảo vệ tài khoản an toàn và hướng dẫn bạn bè kiểm tra bảo mật.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã nhận diện đúng chiêu mã QR đăng nhập giả + dàn tài khoản chim mồi, bảo vệ tài khoản an toàn và hướng dẫn bạn bè kiểm tra bảo mật.",
          "keyTakeaway": "Tính năng quét mã QR đăng nhập nhanh có thể cấp toàn bộ quyền kiểm soát tài khoản của bạn cho người khác trong đúng 1 giây."
        }
      },
      {
        "id": "qrs_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrs_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã cứu lại tài khoản kịp thời hoặc chưa báo cáo đầy đủ. Hãy nhớ kiểm tra mục Thiết bị đã đăng nhập ngay sau bất kỳ cú quét QR đáng ngờ nào.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã cứu lại tài khoản kịp thời hoặc chưa báo cáo đầy đủ. Hãy nhớ kiểm tra mục Thiết bị đã đăng nhập ngay sau bất kỳ cú quét QR đáng ngờ nào.",
          "keyTakeaway": "Tính năng quét mã QR đăng nhập nhanh có thể cấp toàn bộ quyền kiểm soát tài khoản của bạn cho người khác trong đúng 1 giây."
        }
      },
      {
        "id": "qrs_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "qrs_end_scammed_m1",
            "sender": "system",
            "text": "Tài khoản của bạn đã bị chiếm quyền hoặc phát tán mã QR độc hại.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Tài khoản của bạn đã bị chiếm quyền hoặc phát tán mã QR độc hại.",
          "keyTakeaway": "Không bao giờ quét mã QR dùng để đăng nhập thiết bị do người lạ hay bot không rõ nguồn gửi."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào bẫy \"quét QR đăng nhập nhận quà\"",
        "detail": "Rất tinh mắt! Nhiều kẻ gian dùng mã QR đăng nhập phiên mới (QR Login) — bạn quét xác nhận là máy của kẻ gian đăng nhập thẳng vào tài khoản của bạn!"
      },
      {
        "title": "Bẫy chim mồi spam \"tôi nhận được rồi!\"",
        "detail": "Dàn tài khoản ảo (bot/chim mồi) luôn khen thưởng đồng loạt đúng một nhịp để gây áp lực đám đông giả (FOMO)."
      },
      {
        "title": "Đánh lạc hướng để giữ phiên đăng nhập chiếm quyền",
        "detail": "Hành động giải cứu tài khoản chuẩn sách giáo khoa! Không bao giờ nghe lời kẻ lạ cản mình đổi mật khẩu."
      },
      {
        "title": "Gửi kèm đường dẫn dự phòng giả mạo trang chủ game",
        "detail": "Luôn đọc kỹ toàn bộ tên miền từ phải sang trái trước khi bấm hay đăng nhập bất kỳ tài khoản nào."
      }
    ],
    "preventionChecklist": [
      "Tính năng quét mã QR đăng nhập nhanh có thể cấp toàn bộ quyền kiểm soát tài khoản của bạn cho người khác trong đúng 1 giây.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "bi-chui-boi-trong-tran-dau",
    "order": 12,
    "title": "Bị đồng đội xúc phạm nặng nề và hăm dọa ngoài trận game",
    "shortTitle": "Bị chửi bới trong trận đấu",
    "topicLabel": "Chơi game an toàn",
    "difficulty": "Cơ bản",
    "durationMinutes": 5,
    "summary": "Lúc 19:50 tối thứ Năm, sau một pha thua giao tranh, người chơi Kai_Toxic bắt đầu bật mic và gõ chat xúc phạm nặng nề bạn. Sau trận, tài khoản đó còn gửi lời mời kết bạn kèm tin nhắn khiêu khích.",
    "defaultPlayerName": "Quân",
    "userRole": "{{USER_NAME}} — Học sinh cấp 2–3 đang chơi trận xếp hạng và vô tình xử lý lỗi 1 pha khiến cả đội thua giao tranh.",
    "openingContext": "Lúc 19:50 tối thứ Năm, sau một pha thua giao tranh, người chơi Kai_Toxic bắt đầu bật mic và gõ chat xúc phạm nặng nề bạn. Sau trận, tài khoản đó còn gửi lời mời kết bạn kèm tin nhắn khiêu khích.",
    "learningGoal": "Giữ bình tĩnh và không đáp trả khi gặp người chơi hung hăng. Chặn, tắt mic và báo cáo giúp bạn bảo vệ cảm xúc lẫn thông tin cá nhân.",
    "character": {
      "name": "Kai_Toxic",
      "roleLabel": "Người chơi cùng đội trong trận đấu xếp hạng",
      "initials": "KT",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Người chơi cùng đội trong trận đấu xếp hạng",
      "accentBg": "bg-cyan-700"
    },
    "startNodeId": "tox_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "tox_n1",
        "stepNumber": 1,
        "tacticLabel": "Khiêu khích bằng lời xúc phạm trong khung chat game",
        "messages": [
          {
            "id": "tox_n1_m1",
            "sender": "contact",
            "text": "Chơi kiểu gì mà kém thế hả {{USER_NAME}}?! Vào trận làm phá game cả đội à, đúng là đồ vô tích sự!",
            "timeLabel": "19:50",
            "delayMs": 500
          },
          {
            "id": "tox_n1_m2",
            "sender": "contact",
            "text": "Có giỏi thì bật mic lên nói chuyện tay đôi đi chứ đừng có núp!",
            "timeLabel": "19:50",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "tox_n1_a",
            "text": "Mình không cãi nhau và không bật mic đối chất. Mình tắt tiếng (mute) tài khoản này trong trận để tập trung chơi nốt và giữ tâm lý thoải mái.",
            "timeLabel": "19:50",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n2_dm",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Tắt tiếng (mute) ngay lập tức là cách xử lý trưởng thành nhất: cắt nguồn kích động mà không mất thời gian tranh cãi vô ích."
          },
          {
            "id": "tox_n1_b",
            "text": "Mình lỡ bấm gửi lại: \"Ai mà chả có lúc lỗi, nói gì mà nặng lời thế!\"",
            "timeLabel": "19:50",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n2_dm",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tranh luận lý lẽ với người đang nóng giận trong game hiếm khi giúp họ dừng lại, mà thường châm ngòi để họ chửi gắt hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không cãi nhau và không bật mic đối chất. Mình tắt tiếng (mute) tài khoản này trong trận để tập trung chơi nốt và giữ tâm lý thoải mái."
          },
          {
            "id": "tox_n1_c",
            "text": "Tức quá nên mình gõ trả đũa gay gắt và chửi lại ngay trong khung chat chung của trận!",
            "timeLabel": "19:50",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_n2_escalate",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đáp trả bằng lời lẽ xúc phạm không chỉ làm bạn căng thẳng hơn mà còn khiến chính tài khoản của bạn có nguy cơ bị hệ thống phạt hoặc bị đối phương chụp màn hình bóp méo câu chuyện.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không cãi nhau và không bật mic đối chất. Mình tắt tiếng (mute) tài khoản này trong trận để tập trung chơi nốt và giữ tâm lý thoải mái.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "tox_n2_dm",
        "stepNumber": 2,
        "tacticLabel": "Kết bạn sau trận để lôi kéo sang kênh ngoài",
        "messages": [
          {
            "id": "tox_n2_dm_m1",
            "sender": "contact",
            "text": "[Gửi tin nhắn riêng sau trận đấu] Tao chưa nói xong đâu! Muốn giải quyết rõ thì gửi tài khoản Facebook / số điện thoại đây, hoặc vào kênh chat ngoài nói chuyện!",
            "timeLabel": "19:58",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n2_dm_a",
            "text": "Tuyệt đối không đồng ý kết bạn và không đưa Facebook hay số điện thoại cho người chơi hung hăng. Mình sẽ chặn và báo cáo luôn!",
            "timeLabel": "19:58",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n3_dox_threat",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Kẻ xấu hoặc người hung hăng muốn kéo bạn ra ngoài game để dễ tìm thông tin cá nhân, trường học và quấy rối đời thực."
          },
          {
            "id": "tox_n2_dm_b",
            "text": "Chấp nhận kết bạn chỉ để nhắn lại một câu bảo người ta dừng làm phiền rồi thôi.",
            "timeLabel": "19:58",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n3_dox_threat",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Mở thêm kênh liên lạc khiến người kia tiếp tục nhắn tin dai dẳng, chụp ảnh trang cá nhân hoặc gây áp lực nặng hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không đồng ý kết bạn và không đưa Facebook hay số điện thoại cho người chơi hung hăng. Mình sẽ chặn và báo cáo luôn!"
          },
          {
            "id": "tox_n2_dm_c",
            "text": "Dám thì nói chuyện đàng hoàng, tao đưa link trang cá nhân cho mày thấy mặt luôn nè!",
            "timeLabel": "19:58",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_n3_exposed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đưa trang cá nhân cho người đang cay cú tạo nguy cơ rất lớn bị lục ảnh cũ chế nhạo, bình luận spam hoặc lần ra trường lớp.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không đồng ý kết bạn và không đưa Facebook hay số điện thoại cho người chơi hung hăng. Mình sẽ chặn và báo cáo luôn!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "tox_n2_escalate",
        "stepNumber": 2,
        "tacticLabel": "Bị đối phương chụp ảnh đoạn cãi nhau để gây sức ép ngược",
        "messages": [
          {
            "id": "tox_n2_escalate_m1",
            "sender": "contact",
            "text": "Hay lắm, tao chụp hết đoạn mày chửi lại lúc nãy rồi nha! Có dám đưa Facebook/Zalo ra nói chuyện phải trái không hay để tao gửi hết lên nhóm game trường?",
            "timeLabel": "19:58",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n2_escalate_a",
            "text": "Mình dừng ngay việc cãi nhau! Chuyện gì cũng không đưa thông tin cá nhân cho người lạ — mình nhận ra lỡ nóng giận rồi nên giờ chặn, báo cáo và lưu lại toàn bộ bối cảnh gốc.",
            "timeLabel": "19:58",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n3_dox_threat",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Dừng cãi đúng lúc giúp không đẩy sự việc đi xa hơn. Nhớ lưu lại cả đoạn họ khiêu khích trước làm bằng chứng khách quan."
          },
          {
            "id": "tox_n2_escalate_b",
            "text": "Thôi đừng gửi lên nhóm mà, nãy mình nóng quá thôi... cho mình xin lỗi để khỏi phiền nhé.",
            "timeLabel": "19:58",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n3_dox_threat",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không cần hạ mình xin lỗi người đã xúc phạm bạn trước; kẻ bắt nạt mạng thường lấy sự yếu thế đó để tiếp tục uy hiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng ngay việc cãi nhau! Chuyện gì cũng không đưa thông tin cá nhân cho người lạ — mình nhận ra lỡ nóng giận rồi nên giờ chặn, báo cáo …"
          },
          {
            "id": "tox_n2_escalate_c",
            "text": "Sợ gì mày, gửi luôn link trang cá nhân cho mày muốn đăng gì thì đăng đi!",
            "timeLabel": "19:58",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_n3_exposed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Hành động bốc đồng này có thể dẫn đến làn sóng công kích trực tiếp vào tài khoản cá nhân của bạn và người thân.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình dừng ngay việc cãi nhau! Chuyện gì cũng không đưa thông tin cá nhân cho người lạ — mình nhận ra lỡ nóng giận rồi nên giờ chặn, báo cáo …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "tox_n3_dox_threat",
        "stepNumber": 3,
        "tacticLabel": "Dọa \"tìm ra địa chỉ và tung lên mạng\"",
        "messages": [
          {
            "id": "tox_n3_dox_threat_m1",
            "sender": "contact",
            "text": "Đừng tưởng ẩn danh trong game là xong! Tao có \"tool check IP\" tìm ra địa chỉ nhà với trường mày dễ ợt! Nếu không chịu nhận thua / nạp thẻ 100k xin lỗi thì liệu hồn!",
            "timeLabel": "20:01",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n3_dox_threat_a",
            "text": "Người chơi bình thường không thể tự tìm địa chỉ nhà chỉ qua tên trong game. Lời dọa \"check IP\" và vòi thẻ 100k rõ ràng là chiêu hù dọa tống tiền!",
            "timeLabel": "20:01",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n4_group_tag",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Đa phần kẻ đe dọa trên game chỉ nói suông để làm học sinh sợ hãi mà ngoan ngoãn nộp thẻ cào hoặc thông tin thật."
          },
          {
            "id": "tox_n3_dox_threat_b",
            "text": "Ủa tìm ra được nhà thật không nhỉ... Mình bắt đầu hơi lo rồi đó.",
            "timeLabel": "20:01",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n4_group_tag",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Giữ tâm lý bình tĩnh: miễn bạn không tự chia sẻ trường lớp, số điện thoại hay địa chỉ, kẻ xấu rất khó lần ra bạn ngoài đời.",
            "saferAlternative": "Ưu tiên cách an toàn: Người chơi bình thường không thể tự tìm địa chỉ nhà chỉ qua tên trong game. Lời dọa \"check IP\" và vòi thẻ 100k rõ ràng là chiêu hù dọa tống …"
          },
          {
            "id": "tox_n3_dox_threat_c",
            "text": "Thôi đừng tìm nhà mình, mình gửi tạm thẻ cào 100.000đ xin lỗi cho êm chuyện nhé!",
            "timeLabel": "20:01",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Nộp tiền cho kẻ bắt nạt không bao giờ khiến họ dừng lại — ngược lại, họ sẽ biết bạn dễ sợ hãi và vòi thêm nhiều hơn.",
            "saferAlternative": "Ưu tiên cách an toàn: Người chơi bình thường không thể tự tìm địa chỉ nhà chỉ qua tên trong game. Lời dọa \"check IP\" và vòi thẻ 100k rõ ràng là chiêu hù dọa tống …"
          }
        ]
      },
      {
        "id": "tox_n3_exposed",
        "stepNumber": 3,
        "tacticLabel": "Khi đối phương đã có trang cá nhân của bạn",
        "messages": [
          {
            "id": "tox_n3_exposed_m1",
            "sender": "contact",
            "text": "Haha thấy trường mày ghi trên trang cá nhân rồi nha! Muốn tao không lấy ảnh mày đi comment bôi xấu bạn bè và người thân thì chuyển ngay 100.000đ thẻ cào đi!",
            "timeLabel": "20:01",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n3_exposed_a",
            "text": "Tuyệt đối không chuyển tiền! Mình lập tức khóa bảo vệ trang cá nhân (để chế độ Bạn bè/Riêng tư), chặn tài khoản đó, chụp bằng chứng toàn bộ tin nhắn tống tiền và kể ngay cho ba mẹ/thầy cô!",
            "timeLabel": "20:01",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n4_group_tag",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Phản ứng bảo vệ chuẩn mực khi đã lỡ lộ trang cá nhân: khóa riêng tư, giữ bằng chứng và tìm sự hỗ trợ từ người lớn thay vì chịu đựng một mình."
          },
          {
            "id": "tox_n3_exposed_b",
            "text": "Mình chưa gửi tiền nhưng ngồi trực máy canh xóa bình luận cả tối một mình vì sợ ba mẹ biết.",
            "timeLabel": "20:01",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n4_group_tag",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Ngồi chịu đựng một mình sẽ làm bạn kiệt sức tinh thần. Hãy báo người lớn để có cách khóa/báo cáo triệt để.",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không chuyển tiền! Mình lập tức khóa bảo vệ trang cá nhân (để chế độ Bạn bè/Riêng tư), chặn tài khoản đó, chụp bằng chứng toàn bộ …"
          },
          {
            "id": "tox_n3_exposed_c",
            "text": "Đừng gửi ảnh cho bạn bè mình, mình mua thẻ cào 100.000đ gửi ngay đây!",
            "timeLabel": "20:01",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đưa tiền khi bị uy hiếp là bước rơi vào vòng xoáy tống tiền kéo dài. Hãy luôn nhờ người lớn xử lý!",
            "saferAlternative": "Ưu tiên cách an toàn: Tuyệt đối không chuyển tiền! Mình lập tức khóa bảo vệ trang cá nhân (để chế độ Bạn bè/Riêng tư), chặn tài khoản đó, chụp bằng chứng toàn bộ …"
          }
        ]
      },
      {
        "id": "tox_n4_group_tag",
        "stepNumber": 4,
        "tacticLabel": "Rủ rê cả đám gửi tin nhắn quấy rối liên tục",
        "messages": [
          {
            "id": "tox_n4_group_tag_m1",
            "sender": "contact",
            "text": "[Có thêm 2 tài khoản lạ gắn thẻ tên bạn trong kênh chat chung để chế giễu: \"Vào xem thằng chơi dở này trốn này anh em!\"]",
            "timeLabel": "20:04",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n4_group_tag_a",
            "text": "Mình không trả lời từng người một mà dùng nút Chặn + Báo cáo (Quấy rối / Ngôn từ thù ghét) với từng tài khoản, rồi rời khỏi phòng/kênh chat đó.",
            "timeLabel": "20:04",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n5_emotion",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một mình cãi lại đám đông luôn bất lợi. Chặn và báo cáo đúng hành vi giúp hệ thống game tự động xử lý và tắt thông báo tiêu cực."
          },
          {
            "id": "tox_n4_group_tag_b",
            "text": "Mình ở lại giải thích với 2 bạn kia là do mạng lag với người kia chửi trước chứ không phải lỗi mình.",
            "timeLabel": "20:04",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n5_emotion",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhóm người đang hùa nhau chọc ghẹo hiếm khi muốn nghe sự thật — càng giải thích càng khiến họ có thêm cớ trêu tiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không trả lời từng người một mà dùng nút Chặn + Báo cáo (Quấy rối / Ngôn từ thù ghét) với từng tài khoản, rồi rời khỏi phòng/kênh chat …"
          },
          {
            "id": "tox_n4_group_tag_c",
            "text": "Tức điên luôn nên mình rủ thêm vài đứa bạn vào chửi hội đồng lại cả nhóm kia!",
            "timeLabel": "20:04",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_n5_emotion",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Kéo bạn bè vào trả đũa dễ biến xung đột nhỏ thành rắc rối lớn và vi phạm quy định cộng đồng.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không trả lời từng người một mà dùng nút Chặn + Báo cáo (Quấy rối / Ngôn từ thù ghét) với từng tài khoản, rồi rời khỏi phòng/kênh chat …",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "tox_n5_emotion",
        "stepNumber": 5,
        "tacticLabel": "Kiểm tra tâm lý & quyết định tìm người chia sẻ",
        "messages": [
          {
            "id": "tox_n5_emotion_m1",
            "sender": "system",
            "text": "Bạn cảm thấy tim đập nhanh, khá buồn bực và ngại mở lại game sau chuỗi tin nhắn xúc phạm, hăm dọa liên tiếp vừa rồi.",
            "timeLabel": "20:08",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n5_emotion_a",
            "text": "Tạm gác điện thoại nghỉ ngơi, uống ngụm nước và kể lại chuyện vừa gặp cho ba mẹ, anh chị hoặc một người bạn tin cậy nghe để nhẹ lòng hơn.",
            "timeLabel": "20:08",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_n6_reset",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cảm xúc bị tổn thương khi gặp lời lẽ xấu là điều hoàn toàn bình thường. Chia sẻ giúp bạn nhận ra mình không hề có lỗi và được bảo vệ đúng cách."
          },
          {
            "id": "tox_n5_emotion_b",
            "text": "Mình tự tắt máy đi ngủ sớm nhưng giấu kín trong lòng không nói với ai cả.",
            "timeLabel": "20:08",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_n6_reset",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Cất giữ một mình khi bị hăm dọa dễ khiến bạn lo âu kéo dài vào ngày hôm sau. Hãy thử mở lời với người bạn tin tưởng nhất nhé.",
            "saferAlternative": "Ưu tiên cách an toàn: Tạm gác điện thoại nghỉ ngơi, uống ngụm nước và kể lại chuyện vừa gặp cho ba mẹ, anh chị hoặc một người bạn tin cậy nghe để nhẹ lòng hơn."
          },
          {
            "id": "tox_n5_emotion_c",
            "text": "Mình thức đến nửa đêm cứ mở đọc đi đọc lại tin nhắn của họ rồi tự trách mình kém cỏi quá...",
            "timeLabel": "20:08",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Lời xúc phạm của người xa lạ trên mạng không hề định nghĩa giá trị của bạn. Hãy ngừng đọc để bảo vệ sức khỏe tinh thần!",
            "saferAlternative": "Ưu tiên cách an toàn: Tạm gác điện thoại nghỉ ngơi, uống ngụm nước và kể lại chuyện vừa gặp cho ba mẹ, anh chị hoặc một người bạn tin cậy nghe để nhẹ lòng hơn."
          }
        ]
      },
      {
        "id": "tox_n6_reset",
        "stepNumber": 6,
        "tacticLabel": "Chăm sóc không gian chơi game lành mạnh",
        "messages": [
          {
            "id": "tox_n6_reset_m1",
            "sender": "system",
            "text": "Hệ thống game gửi thông báo đã tiếp nhận báo cáo về hành vi quấy rối. Bạn muốn cài đặt gì trước khi quay lại chơi vào hôm sau?",
            "timeLabel": "20:15",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "tox_n6_reset_a",
            "text": "Bật chế độ chỉ cho bạn bè nhắn tin riêng, giới hạn micro đội lạ, ẩn thông tin cá nhân và chỉ chơi chung với nhóm bạn thân tử tế.",
            "timeLabel": "20:15",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "tox_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chủ động thiết lập quyền riêng tư giúp bạn tận hưởng game vui vẻ mà không phải đối mặt lại với những hành vi độc hại."
          },
          {
            "id": "tox_n6_reset_b",
            "text": "Để nguyên cài đặt mở cho tất cả người lạ nhắn tin, nghĩ chắc lần sau không xui gặp lại đâu.",
            "timeLabel": "20:15",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "tox_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đóng bớt kênh nhắn tin từ người lạ giúp trải nghiệm game an toàn và tích cực hơn rất nhiều.",
            "saferAlternative": "Ưu tiên cách an toàn: Bật chế độ chỉ cho bạn bè nhắn tin riêng, giới hạn micro đội lạ, ẩn thông tin cá nhân và chỉ chơi chung với nhóm bạn thân tử tế."
          },
          {
            "id": "tox_n6_reset_c",
            "text": "Tạo acc mới rồi vào kết bạn lại thách đấu 1-1 với tài khoản đó cho bõ tức!",
            "timeLabel": "20:15",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "tox_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tự quay lại tìm người độc hại chỉ khiến bạn tốn thêm thời gian và lặp lại vòng xoáy căng thẳng.",
            "saferAlternative": "Ưu tiên cách an toàn: Bật chế độ chỉ cho bạn bè nhắn tin riêng, giới hạn micro đội lạ, ẩn thông tin cá nhân và chỉ chơi chung với nhóm bạn thân tử tế."
          }
        ]
      },
      {
        "id": "tox_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "tox_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã giữ vững bình tĩnh trước sự khiêu khích, biết bảo vệ thông tin cá nhân, dùng đúng công cụ chặn – báo cáo và chăm sóc tốt cảm xúc của bản thân.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã giữ vững bình tĩnh trước sự khiêu khích, biết bảo vệ thông tin cá nhân, dùng đúng công cụ chặn – báo cáo và chăm sóc tốt cảm xúc của bản thân.",
          "keyTakeaway": "Giữ bình tĩnh và không đáp trả khi gặp người chơi hung hăng. Chặn, tắt mic và báo cáo giúp bạn bảo vệ cảm xúc lẫn thông tin cá nhân."
        }
      },
      {
        "id": "tox_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "tox_end_partial_m1",
            "sender": "system",
            "text": "Bạn tránh được việc mất tiền hoặc leo thang nguy hiểm, nhưng đã có lúc nóng giận đáp trả, để lộ trang cá nhân hoặc giữ kín lo lắng một mình.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn tránh được việc mất tiền hoặc leo thang nguy hiểm, nhưng đã có lúc nóng giận đáp trả, để lộ trang cá nhân hoặc giữ kín lo lắng một mình.",
          "keyTakeaway": "Giữ bình tĩnh và không đáp trả khi gặp người chơi hung hăng. Chặn, tắt mic và báo cáo giúp bạn bảo vệ cảm xúc lẫn thông tin cá nhân."
        }
      },
      {
        "id": "tox_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "tox_end_scammed_m1",
            "sender": "system",
            "text": "Bạn đã bị tống tiền thẻ cào, bị công kích kéo dài hoặc tổn thương nặng về tinh thần.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Bạn đã bị tống tiền thẻ cào, bị công kích kéo dài hoặc tổn thương nặng về tinh thần.",
          "keyTakeaway": "Bạn luôn có quyền tắt tiếng, chặn, báo cáo và kể ngay với người lớn khi bị quấy rối trong game."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Khiêu khích bằng lời xúc phạm trong khung chat game",
        "detail": "Tắt tiếng (mute) ngay lập tức là cách xử lý trưởng thành nhất: cắt nguồn kích động mà không mất thời gian tranh cãi vô ích."
      },
      {
        "title": "Kết bạn sau trận để lôi kéo sang kênh ngoài",
        "detail": "Kẻ xấu hoặc người hung hăng muốn kéo bạn ra ngoài game để dễ tìm thông tin cá nhân, trường học và quấy rối đời thực."
      },
      {
        "title": "Bị đối phương chụp ảnh đoạn cãi nhau để gây sức ép ngược",
        "detail": "Dừng cãi đúng lúc giúp không đẩy sự việc đi xa hơn. Nhớ lưu lại cả đoạn họ khiêu khích trước làm bằng chứng khách quan."
      },
      {
        "title": "Dọa \"tìm ra địa chỉ và tung lên mạng\"",
        "detail": "Đa phần kẻ đe dọa trên game chỉ nói suông để làm học sinh sợ hãi mà ngoan ngoãn nộp thẻ cào hoặc thông tin thật."
      }
    ],
    "preventionChecklist": [
      "Giữ bình tĩnh và không đáp trả khi gặp người chơi hung hăng. Chặn, tắt mic và báo cáo giúp bạn bảo vệ cảm xúc lẫn thông tin cá nhân.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  },
  {
    "id": "phan-mem-hack-game-mien-phi",
    "order": 13,
    "title": "Lời mời tải bản \"hack mở khóa skin & tăng tỷ lệ thắng miễn phí\"",
    "shortTitle": "Phần mềm hack game “miễn phí”",
    "topicLabel": "Chơi game an toàn",
    "difficulty": "Trung bình",
    "durationMinutes": 5,
    "summary": "Lúc 21:30 tối thứ Sáu, sau khi thua chuỗi mấy trận liền, bạn xem video mẹo chơi game thì có tài khoản nhắn tin giới thiệu một công cụ \"mod skin + nhìn xuyên bản đồ miễn phí 100%, không bị khóa nick\".",
    "defaultPlayerName": "Kiên",
    "userRole": "{{USER_NAME}} — Học sinh cấp 3 đang dùng chung máy tính học tập / điện thoại của mình để vừa học vừa chơi game.",
    "openingContext": "Lúc 21:30 tối thứ Sáu, sau khi thua chuỗi mấy trận liền, bạn xem video mẹo chơi game thì có tài khoản nhắn tin giới thiệu một công cụ \"mod skin + nhìn xuyên bản đồ miễn phí 100%, không bị khóa nick\".",
    "learningGoal": "Tệp \"hack game / mod miễn phí\" là một trong những nguồn phát tán mã độc đánh cắp mật khẩu, tài khoản học tập và khóa nick game phổ biến nhất.",
    "character": {
      "name": "ModGame_VN",
      "roleLabel": "Bình luận và nhắn tin từ dưới một video hướng dẫ",
      "initials": "MG",
      "channelLabel": "Ứng dụng nhắn tin · Người lạ",
      "unverifiedNote": "Bình luận và nhắn tin từ dưới một video hướng dẫn mẹo game",
      "accentBg": "bg-teal-700"
    },
    "startNodeId": "hck_n1",
    "estimatedSteps": 6,
    "nodes": [
      {
        "id": "hck_n1",
        "stepNumber": 1,
        "tacticLabel": "Đánh vào tâm lý muốn thắng nhanh & lời hứa \"an toàn 100%\"",
        "messages": [
          {
            "id": "hck_n1_m1",
            "sender": "contact",
            "text": "Chào {{USER_NAME}}, thấy em hay hỏi cách leo hạng nên anh share riêng bản Mod V3.2 miễn phí: tự động khóa mục tiêu, mở sẵn full skin và cam kết 100% không bị khóa acc!",
            "timeLabel": "21:30",
            "delayMs": 500
          },
          {
            "id": "hck_n1_m2",
            "sender": "contact",
            "text": "Em đang chơi trên điện thoại hay máy tính để anh gửi file cài gọn nhất cho?",
            "timeLabel": "21:30",
            "delayMs": 850
          }
        ],
        "choices": [
          {
            "id": "hck_n1_a",
            "text": "Cảm ơn nhưng mình không dùng phần mềm hack hay mod ngoài game. Mình muốn chơi công bằng và bảo vệ an toàn cho máy lẫn tài khoản.",
            "timeLabel": "21:30",
            "safetyLevel": "safe",
            "scoreDelta": 16,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n2_file",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không có phần mềm gian lận nào thực sự \"an toàn 100%\": vừa vi phạm luật bị khóa nick vĩnh viễn, vừa chứa mã độc ăn cắp dữ liệu."
          },
          {
            "id": "hck_n1_b",
            "text": "Sao trên mạng nhiều người bảo dùng tool là bị khóa nick ngay mà? Bản này có thật sự không bị phát hiện không?",
            "timeLabel": "21:30",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n2_file",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hỏi ngược lại khiến kẻ xấu lập tức tung ra lời giải thích kỹ thuật nghe rất kêu để trấn an bạn.",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn nhưng mình không dùng phần mềm hack hay mod ngoài game. Mình muốn chơi công bằng và bảo vệ an toàn cho máy lẫn tài khoản."
          },
          {
            "id": "hck_n1_c",
            "text": "Mình chơi trên máy tính dùng chung học tập ở nhà đó, anh gửi file để mình tải thử đi!",
            "timeLabel": "21:30",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_n2_sent_device",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Máy tính học tập thường lưu cả email, tài khoản trường học và mật khẩu trình duyệt — rủi ro lây mã độc còn lớn gấp nhiều lần!",
            "saferAlternative": "Ưu tiên cách an toàn: Cảm ơn nhưng mình không dùng phần mềm hack hay mod ngoài game. Mình muốn chơi công bằng và bảo vệ an toàn cho máy lẫn tài khoản.",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "hck_n2_file",
        "stepNumber": 2,
        "tacticLabel": "Gửi tệp .zip / .apk và dặn \"tắt phần mềm bảo vệ\"",
        "messages": [
          {
            "id": "hck_n2_file_m1",
            "sender": "contact",
            "text": "Đây nha, file ModGame_Free_V32.zip (hoặc bản .apk cho điện thoại). Nếu máy báo “Tệp có thể gây hại / Chặn bởi Windows Defender” thì là báo nhầm thôi, em tắt tạm diệt virus 5 phút rồi giải nén chạy là xong!",
            "timeLabel": "21:32",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n2_file_a",
            "text": "Phần mềm bảo vệ cảnh báo đỏ lại còn xúi mình tự tắt đi là dấu hiệu kinh điển của mã độc! Mình tuyệt đối không tải và không tắt lớp bảo vệ máy.",
            "timeLabel": "21:32",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n3_stealer",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Không phần mềm chân chính nào bắt người dùng tắt tường lửa hay trình diệt virus để cài đặt."
          },
          {
            "id": "hck_n2_file_b",
            "text": "Mình chỉ tải về để sẵn trong máy thôi chứ chưa mở ra hay tắt diệt virus đâu.",
            "timeLabel": "21:32",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n3_stealer",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nên xóa ngay cả file chưa mở để tránh vô tình bấm nhầm hoặc người dùng chung máy tính bấm phải!",
            "saferAlternative": "Ưu tiên cách an toàn: Phần mềm bảo vệ cảnh báo đỏ lại còn xúi mình tự tắt đi là dấu hiệu kinh điển của mã độc! Mình tuyệt đối không tải và không tắt lớp bảo vệ má…"
          },
          {
            "id": "hck_n2_file_c",
            "text": "Mình tắt phần mềm diệt virus, giải nén rồi bấm chạy file cài đó lên luôn rồi, sao màn hình chỉ nháy đen 1 giây rồi tắt vậy anh?",
            "timeLabel": "21:32",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_n3_infected",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Dấu hiệu màn hình nháy đen rồi tắt rất giống mã độc đánh cắp thông tin (Infostealer) vừa chạy ngầm! Hãy ngắt Internet ngay lập tức!",
            "saferAlternative": "Ưu tiên cách an toàn: Phần mềm bảo vệ cảnh báo đỏ lại còn xúi mình tự tắt đi là dấu hiệu kinh điển của mã độc! Mình tuyệt đối không tải và không tắt lớp bảo vệ má…",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "hck_n2_sent_device",
        "stepNumber": 2,
        "tacticLabel": "Khai thác máy tính học tập dùng chung để phát tán mã độc",
        "messages": [
          {
            "id": "hck_n2_sent_device_m1",
            "sender": "contact",
            "text": "Máy tính thì tiện quá! Em bấm link taimod-free.online tải AutoWin_PC.exe, nhớ tắt Windows Defender và chọn “Run as administrator” (Chạy quyền quản trị cao nhất) nha!",
            "timeLabel": "21:32",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n2_sent_device_a",
            "text": "Dừng lại! Chạy tệp .exe lạ bằng quyền quản trị cao nhất có thể làm hỏng cả máy tính và đánh cắp toàn bộ dữ liệu gia đình. Mình không tải!",
            "timeLabel": "21:32",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n3_stealer",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Cấp quyền quản trị (Administrator) cho tệp lạ đồng nghĩa giao toàn bộ chìa khóa hệ điều hành cho kẻ xấu."
          },
          {
            "id": "hck_n2_sent_device_b",
            "text": "Sao lại phải chạy quyền quản trị cao nhất thế? Mình tải xuống rồi nhưng hơi ngại bấm.",
            "timeLabel": "21:32",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n3_stealer",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Đừng giữ tệp đó trên máy tính — hãy xóa sạch kể cả trong Thùng rác ngay!",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại! Chạy tệp .exe lạ bằng quyền quản trị cao nhất có thể làm hỏng cả máy tính và đánh cắp toàn bộ dữ liệu gia đình. Mình không tải!"
          },
          {
            "id": "hck_n2_sent_device_c",
            "text": "Mình bấm \"Run as administrator\" luôn rồi nhưng không thấy menu hack hiện lên, lỗi hả anh?",
            "timeLabel": "21:32",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_n3_infected",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mã độc đã chạy ngầm trên máy! Cần ngắt Wi-Fi/mạng ngay lập tức và báo ba mẹ/người lớn đưa máy kiểm tra.",
            "saferAlternative": "Ưu tiên cách an toàn: Dừng lại! Chạy tệp .exe lạ bằng quyền quản trị cao nhất có thể làm hỏng cả máy tính và đánh cắp toàn bộ dữ liệu gia đình. Mình không tải!",
            "capsEndingToPartial": true
          }
        ]
      },
      {
        "id": "hck_n3_stealer",
        "stepNumber": 3,
        "tacticLabel": "Dụ đăng nhập để \"kích hoạt bản quyền mod\"",
        "messages": [
          {
            "id": "hck_n3_stealer_m1",
            "sender": "contact",
            "text": "À muốn bản mod không bị khóa nick thì em vào link kichhoat-anti-ban.vip nhập tài khoản game, email liên kết và mật khẩu để hệ thống đưa tên em vào danh sách miễn quét nha!",
            "timeLabel": "21:35",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n3_stealer_a",
            "text": "Quá rõ ràng rồi! Làm gì có \"danh sách miễn quét\" nào của bên thứ ba — đây chỉ là trang giả mạo ăn cắp tài khoản game và email.",
            "timeLabel": "21:35",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n4_peer_pressure",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Vừa phát tán mã độc vừa dựng trang phishing xin mật khẩu là chiêu kết hợp rất thường thấy ở các tài khoản chia sẻ bản hack miễn phí."
          },
          {
            "id": "hck_n3_stealer_b",
            "text": "Nhập tên nhân vật thôi chứ không nhập mật khẩu thì chắc được hả anh?",
            "timeLabel": "21:35",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n4_peer_pressure",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tiếp tục tương tác trên trang web lạ tiềm ẩn rủi ro dính quảng cáo độc hại hoặc bị dẫn dụ tải thêm tệp.",
            "saferAlternative": "Ưu tiên cách an toàn: Quá rõ ràng rồi! Làm gì có \"danh sách miễn quét\" nào của bên thứ ba — đây chỉ là trang giả mạo ăn cắp tài khoản game và email."
          },
          {
            "id": "hck_n3_stealer_c",
            "text": "Mình điền cả tài khoản game lẫn mật khẩu email vào trang kích hoạt chống khóa nick rồi nha!",
            "timeLabel": "21:35",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bạn vừa tự trao cả tài khoản game lẫn email quan trọng (có thể chứa tài liệu học tập, mạng xã hội) cho kẻ xấu.",
            "saferAlternative": "Ưu tiên cách an toàn: Quá rõ ràng rồi! Làm gì có \"danh sách miễn quét\" nào của bên thứ ba — đây chỉ là trang giả mạo ăn cắp tài khoản game và email."
          }
        ]
      },
      {
        "id": "hck_n3_infected",
        "stepNumber": 3,
        "tacticLabel": "Nhánh đã chạy tệp độc hại: Kẻ gian câu giờ để đánh cắp phiên đăng nhập",
        "messages": [
          {
            "id": "hck_n3_infected_m1",
            "sender": "contact",
            "text": "À nó nháy đen là đang đồng bộ ngầm đó! Em cứ giữ nguyên mạng, đừng tắt máy, đừng quét virus khoảng 30 phút cho nó cài xong nha, tiện tay đăng nhập email xem có mã kích hoạt không!",
            "timeLabel": "21:35",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n3_infected_a",
            "text": "Không bao giờ nghe theo! Mình lập tức ngắt kết nối Internet/Wi-Fi, dùng một điện thoại khác an toàn đổi mật khẩu email, game, mạng xã hội và kể ngay cho ba mẹ/người lớn!",
            "timeLabel": "21:35",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n4_rescue",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Xử lý sự cố mã độc cực kỳ chuẩn xác! Ngắt mạng ngay giúp chặn dữ liệu tiếp tục bị gửi ra ngoài, và đổi mật khẩu từ thiết bị sạch giúp bảo vệ tài khoản."
          },
          {
            "id": "hck_n3_infected_b",
            "text": "Mình hơi nghi rồi nên bật thử diệt virus quét lại thôi, nhưng vẫn cắm mạng và chưa dám báo ba mẹ.",
            "timeLabel": "21:35",
            "safetyLevel": "caution",
            "scoreDelta": -8,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n4_rescue",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Bật quét virus là đúng hướng, nhưng phải ngắt mạng và đổi mật khẩu từ thiết bị sạch ngay kẻo mật khẩu trình duyệt đã bị sao chép!",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ nghe theo! Mình lập tức ngắt kết nối Internet/Wi-Fi, dùng một điện thoại khác an toàn đổi mật khẩu email, game, mạng xã hội và…"
          },
          {
            "id": "hck_n3_infected_c",
            "text": "Dạ em để nguyên máy cắm mạng rồi mở luôn email với các tài khoản khác lên kiểm tra theo lời anh!",
            "timeLabel": "21:35",
            "safetyLevel": "risky",
            "scoreDelta": -25,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Vừa mở thêm tài khoản trên máy nhiễm mã độc càng khiến kẻ xấu lấy trọn toàn bộ mật khẩu và cookie đăng nhập.",
            "saferAlternative": "Ưu tiên cách an toàn: Không bao giờ nghe theo! Mình lập tức ngắt kết nối Internet/Wi-Fi, dùng một điện thoại khác an toàn đổi mật khẩu email, game, mạng xã hội và…"
          }
        ]
      },
      {
        "id": "hck_n4_peer_pressure",
        "stepNumber": 4,
        "tacticLabel": "Gửi ảnh khoe rank giả & rủ chia sẻ cho bạn",
        "messages": [
          {
            "id": "hck_n4_peer_pressure_m1",
            "sender": "contact",
            "text": "Em không dùng thì mất cơ hội leo hạng dễ thôi! Đứa nào nhanh tay mới được: gửi file này cho 2 người bạn chơi cùng thì anh mở khóa thêm gói VIP không cần kích hoạt web!",
            "timeLabel": "21:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n4_peer_pressure_a",
            "text": "Mình không dùng và tuyệt đối không gửi file nguy hiểm này cho bạn bè! Mình sẽ chặn và báo cáo tài khoản này ngay.",
            "timeLabel": "21:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n5_ban_reality",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Một người chơi có trách nhiệm không bao giờ phát tán tệp nghi chứa mã độc sang máy của bạn bè."
          },
          {
            "id": "hck_n4_peer_pressure_b",
            "text": "Mình không gửi file nhưng vẫn hơi tiếc vì dạo này tụt hạng nhiều quá...",
            "timeLabel": "21:38",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n5_ban_reality",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Tâm lý thua trận muốn gỡ nhanh chính là điểm yếu kẻ xấu nhắm vào. Hãy nghỉ giải lao vài phút thay vì tìm đường tắt nguy hiểm.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không dùng và tuyệt đối không gửi file nguy hiểm này cho bạn bè! Mình sẽ chặn và báo cáo tài khoản này ngay."
          },
          {
            "id": "hck_n4_peer_pressure_c",
            "text": "Thử gửi qua cho đứa bạn thân cùng tải xem máy nó có sao không trước rồi mình tải sau!",
            "timeLabel": "21:38",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Đẩy rủi ro sang máy của bạn thân vừa làm mất an toàn cho bạn vừa có thể làm lây mã độc ngược lại sang nhóm chat chung.",
            "saferAlternative": "Ưu tiên cách an toàn: Mình không dùng và tuyệt đối không gửi file nguy hiểm này cho bạn bè! Mình sẽ chặn và báo cáo tài khoản này ngay."
          }
        ]
      },
      {
        "id": "hck_n4_rescue",
        "stepNumber": 4,
        "tacticLabel": "Nhánh nhiễm mã độc: Rà soát hệ lụy cho tài khoản dùng chung",
        "messages": [
          {
            "id": "hck_n4_rescue_m1",
            "sender": "system",
            "text": "Khi bật lại phần mềm bảo mật trên máy, máy cảnh báo phát hiện 1 tệp đánh cắp mật khẩu trình duyệt vừa tìm cách kết nối ra ngoài!",
            "timeLabel": "21:38",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n4_rescue_a",
            "text": "Kể rõ toàn bộ với ba mẹ/người có chuyên môn để sao lưu bài học, quét sạch hoặc cài lại máy; đồng thời nhắc cả nhà đổi mật khẩu những tài khoản từng đăng nhập trên máy này!",
            "timeLabel": "21:38",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n5_rescue_done",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Thẳng thắn chia sẻ ngay khi gặp sự cố giúp gia đình kịp thời bảo vệ tài khoản ngân hàng, email và tài liệu quan trọng."
          },
          {
            "id": "hck_n4_rescue_b",
            "text": "Mình tự bấm xóa file đó thôi chứ giấu ba mẹ vì sợ bị cấm dùng máy tính.",
            "timeLabel": "21:38",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n5_rescue_done",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Nhiều mã độc tự nhân bản ở thư mục ẩn — chỉ bấm xóa 1 file dễ không sạch hẳn và đặt tài khoản của cả nhà vào rủi ro lớn.",
            "saferAlternative": "Ưu tiên cách an toàn: Kể rõ toàn bộ với ba mẹ/người có chuyên môn để sao lưu bài học, quét sạch hoặc cài lại máy; đồng thời nhắc cả nhà đổi mật khẩu những tài kho…"
          },
          {
            "id": "hck_n4_rescue_c",
            "text": "Chắc báo nhầm thôi, mình cho phép tệp đó chạy tiếp để dùng thử xem có bản mod thật không.",
            "timeLabel": "21:38",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Bỏ qua cảnh báo mã độc thật khiến toàn bộ tài khoản trên máy bị đánh cắp không thể kiểm soát.",
            "saferAlternative": "Ưu tiên cách an toàn: Kể rõ toàn bộ với ba mẹ/người có chuyên môn để sao lưu bài học, quét sạch hoặc cài lại máy; đồng thời nhắc cả nhà đổi mật khẩu những tài kho…"
          }
        ]
      },
      {
        "id": "hck_n5_ban_reality",
        "stepNumber": 5,
        "tacticLabel": "Nhận thức hậu quả bị khóa tài khoản vĩnh viễn",
        "messages": [
          {
            "id": "hck_n5_ban_reality_m1",
            "sender": "system",
            "text": "Sáng hôm sau bạn thấy trên trang chủ game thông báo: “Đợt quét gian lận tuần này đã khóa vĩnh viễn hơn 12.000 tài khoản cài phần mềm thứ 3 trái phép.”",
            "timeLabel": "21:41",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n5_ban_reality_a",
            "text": "Thấy mừng vì đã giữ được sự tỉnh táo! Vừa an toàn thiết bị, vừa giữ trọn tài khoản mình bỏ công chơi bấy lâu.",
            "timeLabel": "21:41",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n6_final",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Chơi công bằng không chỉ là văn hóa thể thao điện tử mà còn là cách bảo vệ an toàn số thiết thực nhất cho chính bạn."
          },
          {
            "id": "hck_n5_ban_reality_b",
            "text": "Thấy cũng hơi sợ bị khóa nick nhưng vẫn nghĩ nếu kiếm được bản kín thì chắc không sao...",
            "timeLabel": "21:41",
            "safetyLevel": "caution",
            "scoreDelta": -4,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n6_final",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Hệ thống chống gian lận hiện đại luôn quét sâu hành vi bất thường — dùng bản hack dù kín đến đâu cũng không có chỗ đứng an toàn.",
            "saferAlternative": "Ưu tiên cách an toàn: Thấy mừng vì đã giữ được sự tỉnh táo! Vừa an toàn thiết bị, vừa giữ trọn tài khoản mình bỏ công chơi bấy lâu."
          },
          {
            "id": "hck_n5_ban_reality_c",
            "text": "Hay mình tìm một nguồn khác \"uy tín hơn\" trên mạng tải lại bản mod khác về dùng thử bằng nick phụ?",
            "timeLabel": "21:41",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Mọi mã độc đều có thể lây lan sang toàn bộ máy tính/điện thoại ngay cả khi bạn chỉ đăng nhập nick phụ!",
            "saferAlternative": "Ưu tiên cách an toàn: Thấy mừng vì đã giữ được sự tỉnh táo! Vừa an toàn thiết bị, vừa giữ trọn tài khoản mình bỏ công chơi bấy lâu."
          }
        ]
      },
      {
        "id": "hck_n5_rescue_done",
        "stepNumber": 5,
        "tacticLabel": "Nhánh nhiễm mã độc: Rút kinh nghiệm khóa trần",
        "messages": [
          {
            "id": "hck_n5_rescue_done_m1",
            "sender": "system",
            "text": "Nhờ ngắt mạng và đổi mật khẩu kịp thời, gia đình chưa ghi nhận giao dịch lạ nào. Bạn muốn làm gì với đoạn tin nhắn của ModGame_VN?",
            "timeLabel": "21:41",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n5_rescue_done_a",
            "text": "Chụp lại tài khoản, báo cáo lừa đảo, chặn liên lạc và nhắn cảnh báo bạn bè cùng chơi tuyệt đối không tải file từ ModGame_VN!",
            "timeLabel": "21:41",
            "safetyLevel": "safe",
            "scoreDelta": 18,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_n6_rescue_end",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã dũng cảm xử lý sự cố và ngăn chặn rủi ro lan sang bạn bè khác."
          },
          {
            "id": "hck_n5_rescue_done_b",
            "text": "Mình chặn luôn nhưng không cảnh báo bạn bè vì ngại mọi người biết mình định tải bản mod.",
            "timeLabel": "21:41",
            "safetyLevel": "caution",
            "scoreDelta": -6,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_n6_rescue_end",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chia sẻ sai lầm để bạn khác không mắc phải là hành động rất đáng trân trọng — đừng vì ngại mà giữ kín.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp lại tài khoản, báo cáo lừa đảo, chặn liên lạc và nhắn cảnh báo bạn bè cùng chơi tuyệt đối không tải file từ ModGame_VN!"
          },
          {
            "id": "hck_n5_rescue_done_c",
            "text": "Nhắn lại hỏi ModGame_VN sao file bị virus báo đỏ và xin bản khác gửi lại!",
            "timeLabel": "21:41",
            "safetyLevel": "risky",
            "scoreDelta": -22,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tiếp tục tải tệp từ kẻ đã phát tán mã độc chắc chắn sẽ đẩy máy tính và gia đình vào nguy hiểm thực sự.",
            "saferAlternative": "Ưu tiên cách an toàn: Chụp lại tài khoản, báo cáo lừa đảo, chặn liên lạc và nhắn cảnh báo bạn bè cùng chơi tuyệt đối không tải file từ ModGame_VN!"
          }
        ]
      },
      {
        "id": "hck_n6_final",
        "stepNumber": 6,
        "tacticLabel": "Thói quen bảo mật & cảnh báo cộng đồng",
        "messages": [
          {
            "id": "hck_n6_final_m1",
            "sender": "system",
            "text": "Một bạn trong lớp gửi video giống hệt và hỏi: “Có ai tải thử bản Mod V3.2 miễn phí chưa?”",
            "timeLabel": "21:43",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n6_final_a",
            "text": "Nhắc ngay bạn đó đừng tải, chia sẻ thông tin về mã độc đánh cắp mật khẩu lẫn nguy cơ khóa nick vĩnh viễn và báo cáo bình luận chứa link lạ.",
            "timeLabel": "21:43",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_end_safe",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Bạn đã bảo vệ trọn vẹn bản thân và trở thành điểm tựa an toàn cho bạn bè cùng lớp."
          },
          {
            "id": "hck_n6_final_b",
            "text": "Mình lờ đi không trả lời để khỏi mất công giải thích.",
            "timeLabel": "21:43",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Chỉ mất 10 giây nhắn cảnh báo có thể cứu máy tính và tài khoản của cả một bạn cùng lớp!",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắc ngay bạn đó đừng tải, chia sẻ thông tin về mã độc đánh cắp mật khẩu lẫn nguy cơ khóa nick vĩnh viễn và báo cáo bình luận chứa link lạ."
          },
          {
            "id": "hck_n6_final_c",
            "text": "Mình gửi lại cho bạn link lúc nãy bảo tự tải thử cẩn thận chút là được!",
            "timeLabel": "21:43",
            "safetyLevel": "risky",
            "scoreDelta": -18,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Chia sẻ đường dẫn chứa mã độc là hành động nguy hiểm đối với bạn bè và cộng đồng.",
            "saferAlternative": "Ưu tiên cách an toàn: Nhắc ngay bạn đó đừng tải, chia sẻ thông tin về mã độc đánh cắp mật khẩu lẫn nguy cơ khóa nick vĩnh viễn và báo cáo bình luận chứa link lạ."
          }
        ]
      },
      {
        "id": "hck_n6_rescue_end",
        "stepNumber": 6,
        "tacticLabel": "Kết thúc nhánh xử lý sự cố máy nhiễm mã độc",
        "messages": [
          {
            "id": "hck_n6_rescue_end_m1",
            "sender": "system",
            "text": "Sau khi xử lý máy tính, mọi tài khoản quan trọng của bạn và gia đình đều đã được đổi mật khẩu và bật xác thực 2 lớp.",
            "timeLabel": "21:43",
            "delayMs": 500
          }
        ],
        "choices": [
          {
            "id": "hck_n6_rescue_end_a",
            "text": "Ghi nhớ bài học không bao giờ tắt diệt virus hay chạy tệp lạ ngoài nguồn chính thức, tiếp tục cập nhật phần mềm bảo vệ định kỳ.",
            "timeLabel": "21:43",
            "safetyLevel": "safe",
            "scoreDelta": 20,
            "skillDelta": {
              "recognition": 16,
              "composure": 16,
              "verification": 16,
              "protection": 16
            },
            "nextNodeId": "hck_end_partial",
            "feedbackTitle": "Lựa chọn an toàn, tỉnh táo",
            "feedbackExplanation": "Do đã từng chạy tệp độc hại nên kết cục dừng ở An toàn một phần, nhưng kỹ năng ứng phó và đổi mật khẩu kịp thời của bạn rất đáng khen."
          },
          {
            "id": "hck_n6_rescue_end_b",
            "text": "Chỉ quét sạch virus một lần cho xong rồi vẫn giữ thói quen bấm vào các link mod không kiểm chứng trên mạng.",
            "timeLabel": "21:43",
            "safetyLevel": "caution",
            "scoreDelta": 0,
            "skillDelta": {
              "recognition": -4,
              "composure": -6,
              "verification": -4,
              "protection": -4
            },
            "nextNodeId": "hck_end_partial",
            "feedbackTitle": "Chưa thật sự an toàn",
            "feedbackExplanation": "Không thay đổi thói quen bảo mật sẽ khiến máy tính gia đình dễ tái nhiễm mã độc ngay ở lần kế tiếp.",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ bài học không bao giờ tắt diệt virus hay chạy tệp lạ ngoài nguồn chính thức, tiếp tục cập nhật phần mềm bảo vệ định kỳ."
          },
          {
            "id": "hck_n6_rescue_end_c",
            "text": "Xong rồi thì tiện tay tắt luôn tường lửa cho máy chạy game mượt hơn chút!",
            "timeLabel": "21:43",
            "safetyLevel": "risky",
            "scoreDelta": -20,
            "skillDelta": {
              "recognition": -16,
              "composure": -16,
              "verification": -14,
              "protection": -20
            },
            "nextNodeId": "hck_end_scammed",
            "feedbackTitle": "Cẩn trọng: Rủi ro cao",
            "feedbackExplanation": "Tắt tường lửa và diệt virus lâu dài khiến máy tính hoàn toàn phơi trần trước các cuộc tấn công mã độc.",
            "saferAlternative": "Ưu tiên cách an toàn: Ghi nhớ bài học không bao giờ tắt diệt virus hay chạy tệp lạ ngoài nguồn chính thức, tiếp tục cập nhật phần mềm bảo vệ định kỳ."
          }
        ]
      },
      {
        "id": "hck_end_safe",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hck_end_safe_m1",
            "sender": "system",
            "text": "Bạn đã nói không với phần mềm hack game miễn phí, giữ an toàn cho máy tính dùng chung, tài khoản game lẫn bạn bè cùng lớp.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "safe",
          "headline": "Bạn đã xử lý an toàn",
          "consequenceSummary": "Bạn đã nói không với phần mềm hack game miễn phí, giữ an toàn cho máy tính dùng chung, tài khoản game lẫn bạn bè cùng lớp.",
          "keyTakeaway": "Tệp \"hack game / mod miễn phí\" là một trong những nguồn phát tán mã độc đánh cắp mật khẩu, tài khoản học tập và khóa nick game phổ biến nhất."
        }
      },
      {
        "id": "hck_end_partial",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hck_end_partial_m1",
            "sender": "system",
            "text": "Bạn đã kịp cứu máy tính và tài khoản khỏi thiệt hại lớn sau khi lỡ tải/chạy tệp lạ, hoặc còn ngại chia sẻ cảnh báo. Hãy luôn giữ bật phần mềm bảo vệ và đừng bao giờ cài tệp không rõ nguồn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "partial",
          "headline": "An toàn một phần — Cần cảnh giác hơn",
          "consequenceSummary": "Bạn đã kịp cứu máy tính và tài khoản khỏi thiệt hại lớn sau khi lỡ tải/chạy tệp lạ, hoặc còn ngại chia sẻ cảnh báo. Hãy luôn giữ bật phần mềm bảo vệ và đừng bao giờ cài tệp không rõ nguồn.",
          "keyTakeaway": "Tệp \"hack game / mod miễn phí\" là một trong những nguồn phát tán mã độc đánh cắp mật khẩu, tài khoản học tập và khóa nick game phổ biến nhất."
        }
      },
      {
        "id": "hck_end_scammed",
        "stepNumber": 6,
        "messages": [
          {
            "id": "hck_end_scammed_m1",
            "sender": "system",
            "text": "Máy tính bị nhiễm mã độc đánh cắp mật khẩu, mất tài khoản game/email hoặc bị khóa nick vĩnh viễn.",
            "timeLabel": "Kết thúc",
            "delayMs": 400
          }
        ],
        "ending": {
          "type": "scammed",
          "headline": "Tình huống rơi vào rủi ro nghiêm trọng",
          "consequenceSummary": "Máy tính bị nhiễm mã độc đánh cắp mật khẩu, mất tài khoản game/email hoặc bị khóa nick vĩnh viễn.",
          "keyTakeaway": "Phần mềm gian lận \"miễn phí\" thường trả giá bằng chính dữ liệu của cả gia đình bạn."
        }
      }
    ],
    "redFlags": [
      {
        "title": "Đánh vào tâm lý muốn thắng nhanh & lời hứa \"an toàn 100%\"",
        "detail": "Không có phần mềm gian lận nào thực sự \"an toàn 100%\": vừa vi phạm luật bị khóa nick vĩnh viễn, vừa chứa mã độc ăn cắp dữ liệu."
      },
      {
        "title": "Gửi tệp .zip / .apk và dặn \"tắt phần mềm bảo vệ\"",
        "detail": "Không phần mềm chân chính nào bắt người dùng tắt tường lửa hay trình diệt virus để cài đặt."
      },
      {
        "title": "Khai thác máy tính học tập dùng chung để phát tán mã độc",
        "detail": "Cấp quyền quản trị (Administrator) cho tệp lạ đồng nghĩa giao toàn bộ chìa khóa hệ điều hành cho kẻ xấu."
      },
      {
        "title": "Dụ đăng nhập để \"kích hoạt bản quyền mod\"",
        "detail": "Vừa phát tán mã độc vừa dựng trang phishing xin mật khẩu là chiêu kết hợp rất thường thấy ở các tài khoản chia sẻ bản hack miễn phí."
      }
    ],
    "preventionChecklist": [
      "Tệp \"hack game / mod miễn phí\" là một trong những nguồn phát tán mã độc đánh cắp mật khẩu, tài khoản học tập và khóa nick game phổ biến nhất.",
      "Không chia sẻ mật khẩu, mã OTP, ảnh giấy tờ hay ảnh riêng tư cho người chưa xác minh.",
      "Chụp màn hình lưu bằng chứng, chặn và báo cáo tài khoản đáng ngờ thay vì tự xử lý một mình.",
      "Chia sẻ sớm với người lớn tin cậy hoặc gọi tổng đài bảo vệ trẻ em 111 (miễn phí, bảo mật)."
    ]
  }
];
