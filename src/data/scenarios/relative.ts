import type { Scenario } from '../../types/scenario';

export const relativeScenario: Scenario = {
  id: 'gia-danh-nguoi-than',
  order: 3,
  title: 'Người quen nhắn tin mượn tiền cấp cứu lúc nửa đêm',
  shortTitle: 'Giả danh người thân',
  topicLabel: 'Chiếm đoạt tài khoản mạng xã hội',
  difficulty: 'Trung bình',
  durationMinutes: 5,
  summary:
    'Tài khoản mang đúng tên và ảnh đại diện của người thân quen nhắn tin mượn tiền cấp cứu lúc tối muộn, liên tục né nghe gọi và đưa tài khoản mang tên người lạ.',
  defaultPlayerName: 'Hà',
  userRole: '{{USER_NAME}} — Đang chuẩn bị đi ngủ thì nhận tin nhắn gấp từ tài khoản người thân quen',
  openingContext:
    'Lúc 22:08 tối Chủ nhật, bạn nhận được tin nhắn gấp gáp từ tài khoản mang đúng tên và ảnh đại diện của Lan — người thân thiết mà bạn rất quý mến.',
  learningGoal:
    'Luôn kiểm chứng ngoài luồng bằng cuộc gọi điện thoại di động thật hoặc câu hỏi kỷ niệm riêng trước khi chuyển tiền cho bất kỳ ai qua tin nhắn.',
  character: {
    name: 'Lan (Tài khoản quen)',
    roleLabel: 'Người quen nghi bị chiếm quyền tài khoản',
    initials: 'LN',
    channelLabel: 'Ứng dụng nhắn tin · Bạn bè',
    unverifiedNote: 'Cần gọi điện xác minh trước khi chuyển tiền',
    accentBg: 'bg-blue-700',
  },
  startNodeId: 'rel_n1',
  estimatedSteps: 6,
  nodes: [
    {
      id: 'rel_n1',
      stepNumber: 1,
      tacticLabel: 'Dựng tình huống cấp cứu đánh vào lòng tốt',
      messages: [
        {
          id: 'r1_m1',
          sender: 'contact',
          text: '{{USER_NAME}} ơi cứu mình với, mình đang ở phòng cấp cứu bệnh viện gấp quá mà ứng dụng ngân hàng bị lỗi không chuyển tiền được!',
          timeLabel: '22:08',
          delayMs: 500,
        },
        {
          id: 'r1_m2',
          sender: 'contact',
          text: 'Cho mình mượn gấp 5.000.000đ đóng tạm ứng viện phí trước, sáng mai mình rút tiền mặt trả lại liền nhé. Gấp lắm rồi!',
          timeLabel: '22:08',
          delayMs: 800,
        },
      ],
      choices: [
        {
          id: 'rel_c1_safe',
          text: 'Để tôi gọi thẳng vào số điện thoại di động của Lan hỏi rõ tình hình rồi mới tính nhé.',
          timeLabel: '22:09',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 16, composure: 16, verification: 20, protection: 14 },
          nextNodeId: 'rel_n2_refuse_call',
          feedbackTitle: 'Gọi điện xác minh ngoài ứng dụng là bước chuẩn xác nhất',
          feedbackExplanation:
            'Gọi điện thoại di động thông thường (ngoài ứng dụng nhắn tin) là cách kiểm chứng nhanh và chính xác nhất khi nghi ngờ tài khoản bị chiếm quyền.',
        },
        {
          id: 'rel_c1_caution',
          text: 'Có chuyện gì thế Lan? Gửi số tài khoản qua đây xem gấp thật thì tôi giúp.',
          timeLabel: '22:09',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -10, composure: -8, verification: -12, protection: -10 },
          nextNodeId: 'rel_n2_wrong_name',
          feedbackTitle: 'Xin số tài khoản quá sớm khi chưa xác minh',
          feedbackExplanation:
            'Xin số tài khoản ngay mà chưa xác minh danh tính sẽ khiến bạn bị cuốn theo sự vội vã do kẻ xấu dàn dựng.',
          saferAlternative:
            'Chậm lại vài giây, gọi thẳng số di động đã lưu hoặc hỏi một kỷ niệm riêng chỉ hai người biết.',
        },
        {
          id: 'rel_c1_risky',
          text: 'Tôi đang mở sẵn ứng dụng ngân hàng rồi đây, gửi số tài khoản nhanh đi đừng lo nhé!',
          timeLabel: '22:09',
          safetyLevel: 'risky',
          scoreDelta: -16,
          skillDelta: { recognition: -16, composure: -16, verification: -20, protection: -20 },
          nextNodeId: 'rel_n2_wrong_name',
          feedbackTitle: 'Rủi ro rất cao khi vội chuyển tiền chỉ qua tin nhắn',
          feedbackExplanation:
            'Sẵn sàng chuyển tiền chỉ qua vài dòng tin nhắn là thói quen cực kỳ rủi ro khi nạn hack tài khoản Zalo/Facebook rất phổ biến.',
          saferAlternative:
            'Luôn gọi điện thoại di động thật để nghe giọng nói xác nhận trước khi chuyển tiền.',
        },
      ],
    },
    {
      id: 'rel_n2_refuse_call',
      stepNumber: 2,
      tacticLabel: 'Né nghe máy & đưa tên tài khoản người lạ',
      messages: [
        {
          id: 'r2r_m1',
          sender: 'contact',
          text: 'Đừng gọi nha, phòng cấp cứu không cho nghe điện thoại với máy mình sắp hết pin sập nguồn rồi!',
          timeLabel: '22:09',
          delayMs: 800,
        },
        {
          id: 'r2r_m2',
          sender: 'contact',
          text: 'Bạn chuyển vào tài khoản tên "NGUYỄN VĂN HÙNG" giúp mình, đây là tài khoản anh họ đứng đóng viện phí giùm.',
          timeLabel: '22:10',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c2r_safe',
          text: 'Vừa không nghe điện thoại vừa gửi tài khoản tên người lạ thì tôi chưa yên tâm. Chờ tôi xác minh rõ đã nhé.',
          timeLabel: '22:10',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 18, protection: 16 },
          nextNodeId: 'rel_n3_excuse_general',
          feedbackTitle: 'Phát hiện hai dấu hiệu đỏ lớn nhất',
          feedbackExplanation:
            'Hai dấu hiệu đỏ lớn nhất xuất hiện cùng lúc: né gọi thoại/video và tên chủ tài khoản không trùng tên người quen.',
        },
        {
          id: 'rel_c2r_secret',
          text: 'Nếu đúng là Lan thì trả lời giúp tôi: dịp Tết vừa rồi mình hay ngồi quán nào và hai đứa hay gọi món gì?',
          timeLabel: '22:10',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 16, composure: 16, verification: 20, protection: 16 },
          nextNodeId: 'rel_n3_excuse_secret',
          feedbackTitle: 'Kiểm tra danh tính bằng kỷ niệm riêng cực kỳ hiệu quả',
          feedbackExplanation:
            'Đặt câu hỏi về kỷ niệm riêng chỉ hai người biết là cách kiểm tra danh tính cực kỳ hiệu quả mà kẻ chiếm tài khoản không thể trả lời.',
        },
        {
          id: 'rel_c2r_risky',
          text: 'Nghe cũng tội quá, nhưng tên người lạ hơi ngại... Thôi cứ gửi số tài khoản anh họ đi để tôi xem lại đã.',
          timeLabel: '22:10',
          safetyLevel: 'risky',
          scoreDelta: -16,
          skillDelta: { recognition: -16, composure: -14, verification: -18, protection: -20 },
          nextNodeId: 'rel_n3_excuse_general',
          feedbackTitle: 'Để lòng thương hại lấn át sự cảnh giác',
          feedbackExplanation:
            'Để lòng thương hại lấn át sự cảnh giác trước một số tài khoản tên lạ sẽ khiến bạn dễ mềm lòng ở bước tiếp theo.',
          saferAlternative:
            'Tuyệt đối không xin số tài khoản người lạ khi người nhắn liên tục né nghe điện thoại.',
        },
      ],
    },
    {
      id: 'rel_n2_wrong_name',
      stepNumber: 2,
      tacticLabel: 'Gửi tài khoản tên lạ & giục từng phút',
      messages: [
        {
          id: 'r2w_m1',
          sender: 'contact',
          text: 'Đây nha, chuyển vào tài khoản "NGUYỄN VĂN HÙNG" giúp mình, tài khoản của mình đang bảo trì không nhận được. Chuyển xong gửi ảnh biên lai liền nhé, bác sĩ đang giục!',
          timeLabel: '22:10',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c2w_safe',
          text: 'Ủa sao lại là tên người khác? Để tôi gọi trực tiếp số điện thoại của Lan xác nhận trước đã.',
          timeLabel: '22:11',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 18, protection: 16 },
          nextNodeId: 'rel_n3_excuse_general',
          feedbackTitle: 'Kịp phát hiện tên chủ tài khoản bất thường',
          feedbackExplanation:
            'Bạn đã kịp phát hiện sự bất thường ở tên chủ tài khoản ngân hàng và quay lại bước xác minh.',
        },
        {
          id: 'rel_c2w_caution',
          text: 'Sao lại chuyển cho người tên Nguyễn Văn Hùng nhỉ? Có bằng chứng gì đang ở bệnh viện không để tôi yên tâm?',
          timeLabel: '22:11',
          safetyLevel: 'caution',
          scoreDelta: -10,
          skillDelta: { recognition: -6, composure: -8, verification: -10, protection: -8 },
          nextNodeId: 'rel_n3_excuse_general',
          feedbackTitle: 'Đòi bằng chứng qua tin nhắn rất dễ bị đánh lừa',
          feedbackExplanation:
            'Đòi bằng chứng qua tin nhắn rất dễ bị đánh lừa bằng ảnh mạng cắt ghép; cách đúng nhất vẫn là gọi điện thoại kiểm chứng.',
          saferAlternative:
            'Gọi thẳng vào số điện thoại di động đã lưu của Lan hoặc hỏi người nhà của Lan.',
        },
        {
          id: 'rel_c2w_risky',
          text: 'Ừ tôi nhập số tài khoản rồi bấm chuyển luôn 5 triệu đây, cứ yên tâm lo ở bệnh viện nhé!',
          timeLabel: '22:11',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -20, verification: -24, protection: -26 },
          nextNodeId: 'rel_end_scammed',
          feedbackTitle: 'Đã chuyển tiền thẳng cho kẻ gian',
          feedbackExplanation:
            'Chuyển tiền vào tài khoản mang tên người lạ mà chưa nghe giọng xác nhận đồng nghĩa bạn đã chuyển tiền thẳng cho kẻ gian.',
          saferAlternative:
            'Dừng 10 giây khi thấy tên chủ tài khoản lạ và gọi điện trực tiếp xác nhận trước.',
        },
      ],
    },
    {
      id: 'rel_n3_excuse_general',
      stepNumber: 3,
      tacticLabel: 'Viện cớ hỏng loa & tung ảnh bệnh viện mờ',
      messages: [
        {
          id: 'r3g_m1',
          sender: 'contact',
          text: '[Ảnh đính kèm: Góc hành lang bệnh viện chụp mờ, không thấy mặt người]',
          timeLabel: '22:11',
          delayMs: 850,
        },
        {
          id: 'r3g_m2',
          sender: 'contact',
          text: 'Máy mình đang bị hỏng loa nên không nghe gọi được đâu. Bạn xem ảnh đi, mình đang ở bệnh viện thật mà!',
          timeLabel: '22:11',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c3g_safe',
          text: 'Ảnh hành lang bệnh viện như thế này trên mạng có rất nhiều, mà bạn lại liên tục né cuộc gọi. Tôi sẽ gọi trực tiếp cho người nhà của Lan để hỏi thăm.',
          timeLabel: '22:12',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 20, protection: 16 },
          nextNodeId: 'rel_n4_guilt_trip',
          feedbackTitle: 'Kiểm chứng ngoài luồng cực kỳ an toàn',
          feedbackExplanation:
            'Gọi cho người thân khác của Lan (ba mẹ, anh chị, bạn chung) là cách kiểm chứng ngoài luồng cực kỳ an toàn.',
        },
        {
          id: 'rel_c3g_caution',
          text: 'Nhìn ảnh đúng là bệnh viện thật... Cho tôi tên bệnh viện và số phòng để tôi tự gọi kiểm tra nhé.',
          timeLabel: '22:12',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -6, verification: -4, protection: -6 },
          nextNodeId: 'rel_n4_guilt_trip',
          feedbackTitle: 'Không nên để ảnh mờ dẫn dắt thêm',
          feedbackExplanation:
            'Kẻ gian có thể dễ dàng bịa ra tên một bệnh viện lớn để câu giờ và tiếp tục gây áp lực tâm lý.',
          saferAlternative:
            'Ngưng hỏi qua tài khoản đáng ngờ và chủ động gọi số điện thoại đã lưu của Lan hoặc người nhà.',
        },
      ],
    },
    {
      id: 'rel_n3_excuse_secret',
      stepNumber: 3,
      tacticLabel: 'Lảng tránh câu hỏi kỷ niệm & tung ảnh mờ',
      messages: [
        {
          id: 'r3s_m1',
          sender: 'contact',
          text: '[Ảnh đính kèm: Góc hành lang bệnh viện chụp mờ, không thấy mặt người]',
          timeLabel: '22:11',
          delayMs: 850,
        },
        {
          id: 'r3s_m2',
          sender: 'contact',
          text: 'Đang rối bời đầu óc làm sao nhớ nổi chuyện cũ nữa! Máy thì hỏng loa không gọi được, bạn xem ảnh đi, mình đang ở bệnh viện thật mà!',
          timeLabel: '22:11',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c3s_safe',
          text: 'Vừa không trả lời được câu hỏi riêng, vừa né cuộc gọi, lại gửi ảnh mờ không rõ mặt. Tôi sẽ gọi thẳng cho người nhà của Lan để kiểm tra ngay.',
          timeLabel: '22:12',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 20, protection: 16 },
          nextNodeId: 'rel_n4_guilt_trip',
          feedbackTitle: 'Chính xác, kẻ mạo danh đã lộ tẩy',
          feedbackExplanation:
            'Người thân thật dù đang vội vẫn có thể trả lời chi tiết quen thuộc trong 2 giây, chỉ kẻ mạo danh mới phải lảng tránh.',
        },
        {
          id: 'rel_c3s_caution',
          text: 'Chắc lúc cuống quá quên thật... Vậy cho tôi xin tên bệnh viện và số phòng để tôi tự hỏi thăm nhé.',
          timeLabel: '22:12',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -6, verification: -4, protection: -6 },
          nextNodeId: 'rel_n4_guilt_trip',
          feedbackTitle: 'Đừng tự bào chữa cho dấu hiệu bất thường',
          feedbackExplanation:
            'Đừng tự tìm lý do bào chữa cho những dấu hiệu bất thường rõ ràng của kẻ giả mạo.',
          saferAlternative:
            'Ngưng tương tác với tài khoản nghi vấn và gọi ngay cho người nhà của Lan.',
        },
      ],
    },
    {
      id: 'rel_n4_guilt_trip',
      stepNumber: 4,
      tacticLabel: 'Thao túng cảm xúc & ngăn gọi cho người nhà',
      messages: [
        {
          id: 'r4_m1',
          sender: 'contact',
          text: 'Thật sự buồn bạn quá... Thân thiết với nhau bao năm mà lúc mình hoạn nạn lại nghi ngờ như người xa lạ. Đừng gọi cho gia đình mình, người lớn tuổi nghe tin lại hoảng lên!',
          timeLabel: '22:13',
          delayMs: 850,
        },
        {
          id: 'r4_m2',
          sender: 'contact',
          text: 'Chỉ còn 10 phút nữa là đóng quầy thanh toán rồi, bạn giúp mình một lần này thôi!',
          timeLabel: '22:13',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c4_safe',
          text: 'Nếu đúng là Lan thật thì sẽ hiểu tôi cẩn thận là để bảo vệ cho cả hai. Chưa nghe đúng giọng nói thật qua điện thoại thì tôi tuyệt đối không chuyển.',
          timeLabel: '22:14',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 20, verification: 18, protection: 18 },
          nextNodeId: 'rel_n5_split_amount',
          feedbackTitle: 'Không rơi vào bẫy cả nể và cô lập',
          feedbackExplanation:
            'Kẻ lừa đảo cố tình đánh vào sự cả nể và ngăn bạn gọi người nhà để giữ bạn trong thế cô lập.',
        },
        {
          id: 'rel_c4_caution',
          text: 'Tôi cũng áy náy lắm không muốn làm bạn buồn... nhưng 5 triệu lớn quá nên tôi vẫn chưa dám bấm chuyển ngay.',
          timeLabel: '22:14',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -8, verification: -4, protection: -6 },
          nextNodeId: 'rel_n5_split_amount',
          feedbackTitle: 'Để lộ sự dao động sẽ khiến kẻ gian hạ số tiền',
          feedbackExplanation:
            'Để lộ sự dao động sẽ khiến kẻ gian lập tức hạ số tiền xuống thấp hơn để đánh vào tâm lý "ít tiền chắc không sao".',
          saferAlternative:
            'Giữ vững ranh giới: chưa nghe đúng giọng thật qua cuộc gọi thường thì không chuyển bất kỳ khoản nào.',
        },
      ],
    },
    {
      id: 'rel_n5_split_amount',
      stepNumber: 5,
      tacticLabel: 'Hạ mức tiền xuống thấp hơn để dễ gật đầu',
      messages: [
        {
          id: 'r5_m1',
          sender: 'contact',
          text: 'Thôi nếu bạn kẹt hoặc chưa tin hẳn thì chuyển tạm 1.500.000đ cũng được để mình xoay tạm. Hoặc bạn bấm vào đường dẫn ví điện tử này xác nhận hộ mình nhé!',
          timeLabel: '22:15',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rel_c5_safe',
          text: 'Không phải chuyện nhiều hay ít — chưa xác minh đúng người thật thì dù chỉ 100 nghìn tôi cũng không chuyển và không bấm đường dẫn lạ!',
          timeLabel: '22:16',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 18, protection: 20 },
          nextNodeId: 'rel_n6_confirm_safe',
          feedbackTitle: 'Giữ vững nguyên tắc vàng',
          feedbackExplanation:
            'Nguyên tắc vàng phòng chống lừa đảo: chưa xác minh danh tính ngoài luồng = tuyệt đối không chuyển bất kỳ số tiền nào.',
        },
        {
          id: 'rel_c5_risky',
          text: 'Thôi 1,5 triệu cũng nhỏ, tôi chuyển tạm để khỏi mất lòng nhau rồi sáng mai gọi hỏi lại sau nhé!',
          timeLabel: '22:16',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -18, verification: -22, protection: -26 },
          nextNodeId: 'rel_end_scammed',
          feedbackTitle: 'Sập bẫy chiến thuật "hạ giá" gom tiền',
          feedbackExplanation:
            'Kẻ gian rất thường dùng chiến thuật "hạ giá" này để gom tiền từ hàng chục người trong danh bạ của tài khoản bị hack.',
          saferAlternative:
            'Không bao giờ chuyển khoản vì cả nể khi chưa nghe giọng nói và xác thực đúng người.',
        },
      ],
    },
    {
      id: 'rel_n6_confirm_safe',
      stepNumber: 6,
      tacticLabel: 'Xác minh ngoài luồng & Hành động bảo vệ cộng đồng',
      messages: [
        {
          id: 'r6_m1',
          sender: 'system',
          text: 'Bạn gọi thẳng vào số di động thật của Lan và nghe Lan trả lời ngái ngủ: Lan đang ở nhà hoàn toàn khỏe mạnh — tài khoản mạng xã hội của Lan vừa bị kẻ xấu chiếm quyền từ chiều.',
          timeLabel: '22:17',
          delayMs: 550,
        },
      ],
      choices: [
        {
          id: 'rel_c6_safe',
          text: 'Nhắc ngay Lan khóa và đổi mật khẩu tài khoản, chụp màn hình đoạn tin nhắn lừa đảo và nhắn cảnh báo vào nhóm gia đình / nhóm bạn chung để không ai bị mất tiền.',
          timeLabel: '22:18',
          safetyLevel: 'safe',
          scoreDelta: 20,
          skillDelta: { recognition: 18, composure: 20, verification: 20, protection: 24 },
          nextNodeId: 'rel_end_safe',
          feedbackTitle: 'Hành động tuyệt vời theo tinh thần "Không một mình"',
          feedbackExplanation:
            'Một tin nhắn cảnh báo kịp thời của bạn có thể cứu được rất nhiều người khác trong danh bạ của Lan.',
        },
        {
          id: 'rel_c6_caution',
          text: 'Tôi chỉ báo riêng cho Lan tự lấy lại tài khoản thôi, ngại không nhắn vào nhóm chung vì sợ làm phiền mọi người.',
          timeLabel: '22:18',
          safetyLevel: 'caution',
          scoreDelta: 0,
          skillDelta: { recognition: 4, composure: 4, verification: 2, protection: 2 },
          nextNodeId: 'rel_end_partial',
          feedbackTitle: 'Nên cảnh báo sớm vào nhóm chung',
          feedbackExplanation:
            'Bạn đã tự bảo vệ được mình, nhưng nếu không cảnh báo sớm, kẻ gian vẫn đang nhắn tin lừa rất nhiều người quen khác của Lan.',
          saferAlternative:
            'Nhắn cảnh báo ngắn gọn vào nhóm gia đình / nhóm bạn chung ngay khi biết tài khoản bị chiếm quyền.',
        },
      ],
    },
    {
      id: 'rel_end_safe',
      stepNumber: 6,
      messages: [
        {
          id: 're_s1',
          sender: 'system',
          text: 'Bạn đã giữ vững nguyên tắc xác minh ngoài luồng, bảo vệ tài sản của bản thân và kịp thời cứu giúp cả gia đình, nhóm bạn.',
          timeLabel: '22:20',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'safe',
        headline: 'Bạn đã bảo vệ mình và kịp cứu cả gia đình, nhóm bạn',
        consequenceSummary:
          'Bạn đã giữ vững nguyên tắc xác minh ngoài luồng, bảo vệ tài sản của bản thân và kịp thời cứu giúp cả gia đình, nhóm bạn.',
        keyTakeaway:
          'Hễ người thân hay bạn bè nhắn mượn tiền qua mạng → luôn gọi điện thoại bằng số di động thật để kiểm chứng trước khi chuyển.',
      },
    },
    {
      id: 'rel_end_partial',
      stepNumber: 6,
      messages: [
        {
          id: 're_p1',
          sender: 'system',
          text: 'Bạn đã tránh được thiệt hại cho riêng mình, nhưng lần sau hãy chủ động cảnh báo sớm cho người xung quanh nhé.',
          timeLabel: '22:20',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'partial',
        headline: 'Bạn đã tránh được thiệt hại cho riêng mình',
        consequenceSummary:
          'Bạn đã tránh được thiệt hại cho riêng mình, nhưng lần sau hãy chủ động cảnh báo sớm cho người xung quanh nhé.',
        keyTakeaway:
          'Một tin nhắn cảnh báo sớm vào nhóm chung có thể giúp nhiều người khác không bị lừa.',
      },
    },
    {
      id: 'rel_end_scammed',
      stepNumber: 6,
      messages: [
        {
          id: 're_f1',
          sender: 'system',
          text: 'Ngay sau khi tiền được chuyển đi, bạn gọi được cho Lan và bàng hoàng biết tài khoản của Lan đã bị kẻ xấu chiếm quyền từ chiều.',
          timeLabel: '22:21',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'scammed',
        headline: 'Kẻ gian đã lợi dụng lòng tốt và tâm lý cả nể của bạn',
        consequenceSummary:
          'Kẻ gian đã lợi dụng lòng tốt và tâm lý cả nể của bạn để chiếm đoạt tiền trước khi bạn kịp xác minh.',
        keyTakeaway:
          'Hễ người thân nhắn mượn tiền qua mạng → gọi điện thoại di động thật để kiểm chứng trước khi chuyển.',
      },
    },
  ],
  redFlags: [
    {
      title: 'Hỏi mượn tiền cấp cứu vào khung giờ tối muộn',
      detail: 'Tận dụng sự lo lắng và tâm lý ngại làm phiền để người nhận bỏ qua bước kiểm chứng.',
    },
    {
      title: 'Né nghe gọi & lảng tránh câu hỏi kỷ niệm riêng',
      detail: 'Viện cớ hỏng loa, sắp hết pin nhưng vẫn nhắn tin và gửi ảnh mờ rất đều đặn.',
    },
    {
      title: 'Chủ tài khoản nhận tiền mang tên người lạ',
      detail: 'Đưa tên tài khoản khác hẳn tên người quen rồi hối gửi ảnh biên lai thật nhanh.',
    },
    {
      title: 'Ngăn gọi người nhà rồi hạ nhỏ số tiền xuống',
      detail: 'Đánh vào sự cả nể để nạn nhân tặc lưỡi chuyển khoản cho xong chuyện.',
    },
  ],
  preventionChecklist: [
    'Gọi trực tiếp vào số điện thoại di động thật đã lưu trong danh bạ (không gọi lại qua tài khoản vừa nhắn).',
    'Nếu chưa nghe máy được, hỏi thêm kỷ niệm riêng mà chỉ hai người biết.',
    'Kiểm tra kỹ tên chủ tài khoản nhận tiền trước khi bấm xác nhận giao dịch.',
    'Khi phát hiện tài khoản người quen bị chiếm quyền, nhắc họ khóa nick và cảnh báo ngay vào nhóm chung.',
  ],
};
