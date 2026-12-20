import type { Scenario } from '../../types/scenario';

export const romanceScenario: Scenario = {
  id: 'lua-dao-tinh-cam',
  order: 4,
  title: 'Người bạn mới quen qua mạng và lời đề nghị bất ngờ',
  shortTitle: 'Lừa đảo tình cảm',
  topicLabel: 'Kết bạn trực tuyến & Dụ dỗ tài chính',
  difficulty: 'Trung bình',
  durationMinutes: 6,
  summary:
    'Người mới quen 3 tuần qua mạng luôn nhắn tin ngọt ngào nhưng né gọi video, sau đó dụ đóng phí thông quan nhận quà hoặc đầu tư lãi cao và yêu cầu giấu kín gia đình.',
  defaultPlayerName: 'Linh',
  userRole: '{{USER_NAME}} — Đang trò chuyện đều đặn mỗi ngày với một người bạn mới quen trên mạng xã hội',
  openingContext:
    'Bạn quen tài khoản “Hoàng Nam” khoảng 3 tuần trước. Người này luôn nhắn tin hỏi thăm dịu dàng mỗi tối, tự giới thiệu đang làm kỹ sư ở nước ngoài, nhưng luôn né tránh gọi video thấy mặt trực tiếp.',
  learningGoal:
    'Nhận diện trọn chuỗi xây dựng tình cảm giả, né xác minh mặt thật, biên nhận/lịch sử rút lãi giả, cô lập khỏi gia đình và giữ vững ranh giới tài chính.',
  character: {
    name: 'Hoàng Nam',
    roleLabel: 'Người mới quen qua mạng (3 tuần)',
    initials: 'HN',
    channelLabel: 'Ứng dụng nhắn tin · Làm quen',
    unverifiedNote: 'Người mới quen qua mạng, chưa từng gặp mặt thực tế',
    accentBg: 'bg-indigo-700',
  },
  startNodeId: 'rom_n1',
  estimatedSteps: 6,
  nodes: [
    {
      id: 'rom_n1',
      stepNumber: 1,
      tacticLabel: 'Tạo sự gắn bó cảm xúc & né xác minh danh tính',
      messages: [
        {
          id: 'm1_1',
          sender: 'contact',
          text: 'Chào {{USER_NAME}}, hôm nay một ngày của bạn thế nào, có mệt không? Ở bên này làm việc xa nhà áp lực nhưng cứ trò chuyện với bạn là thấy nhẹ lòng hẳn.',
          timeLabel: '21:10',
          delayMs: 500,
        },
        {
          id: 'm1_2',
          sender: 'contact',
          text: 'Mình có chuẩn bị một món quà nhỏ gửi từ nước ngoài về tặng bạn. À mà dự án công ty bảo mật cao nên chắc vài tháng nữa mình mới gọi video hay về gặp mặt được nhé.',
          timeLabel: '21:11',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c1_safe',
          text: 'Mình quý sự hỏi thăm của bạn, nhưng khi chưa từng gặp hay xác thực ngoài đời thì mình không nhận quà và không gửi địa chỉ nhà riêng đâu.',
          timeLabel: '21:12',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 18, protection: 16 },
          nextNodeId: 'rom_n2_investment',
          feedbackTitle: 'Giữ ranh giới cá nhân rất rõ ràng',
          feedbackExplanation:
            'Giữ ranh giới rõ ràng về thông tin cá nhân và quà tặng khi chỉ mới quen qua mạng là lớp phòng vệ quan trọng.',
        },
        {
          id: 'rom_c1_caution',
          text: 'Chu đáo quá, bạn gửi quà gì thế? Mà sao công ty gì lại không cho gọi video chào nhau lấy 1–2 phút vậy?',
          timeLabel: '21:12',
          safetyLevel: 'caution',
          scoreDelta: -4,
          skillDelta: { recognition: -2, composure: -4, verification: 0, protection: -6 },
          nextNodeId: 'rom_n2_gift',
          feedbackTitle: 'Tò mò về món quà mở cửa cho bẫy "phí hải quan"',
          feedbackExplanation:
            'Bạn đã nhận ra điểm bất thường khi đối phương né gọi video, nhưng việc tò mò về món quà vẫn mở cửa cho bẫy "phí hải quan".',
          saferAlternative:
            'Không vội trao địa chỉ hay nhận quà giá trị từ người chỉ mới quen qua màn hình.',
        },
        {
          id: 'rom_c1_risky',
          text: 'Cảm ơn bạn nhiều lắm! Để mình nhắn luôn địa chỉ nhà và số điện thoại cho bạn gửi quà cho tiện nhé.',
          timeLabel: '21:12',
          safetyLevel: 'risky',
          scoreDelta: -16,
          skillDelta: { recognition: -16, composure: -14, verification: -16, protection: -20 },
          nextNodeId: 'rom_n2_gift',
          feedbackTitle: 'Chia sẻ quá sớm địa chỉ nhà và số điện thoại',
          feedbackExplanation:
            'Cung cấp địa chỉ nhà và số điện thoại cho người lạ chưa từng xác thực danh tính sẽ giúp kẻ gian dễ dàng dàn dựng cuộc gọi giả danh nhân viên giao hàng/hải quan.',
          saferAlternative:
            'Không cung cấp địa chỉ nhà, căn cước hay thông tin tài chính cho người lạ trên mạng.',
        },
      ],
    },
    {
      id: 'rom_n2_gift',
      stepNumber: 2,
      tacticLabel: 'Bẫy "phí thông quan / bảo hiểm quà tặng"',
      messages: [
        {
          id: 'm2g_1',
          sender: 'contact',
          text: '{{USER_NAME}} ơi, bên vận chuyển vừa báo kiện quà mình gửi về bị giữ lại ở sân bay vì bên trong có chiếc đồng hồ và ít tiền mặt gửi tặng bạn.',
          timeLabel: '21:16',
          delayMs: 850,
        },
        {
          id: 'm2g_2',
          sender: 'contact',
          text: 'Mình ở xa không đóng phí được, bạn tạm chuyển giúp mình 6.000.000đ tiền phí thông quan cho nhân viên họ nhắn nhé. Nhận quà xong lấy luôn phần đó nhé!',
          timeLabel: '21:16',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c2g_safe',
          text: 'Mình không chuyển bất kỳ khoản tiền nào cho món quà không rõ nguồn gốc. Nếu đúng là bạn gửi thì bạn tự liên hệ đơn vị vận chuyển xử lý.',
          timeLabel: '21:17',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 16, protection: 18 },
          nextNodeId: 'rom_n3_proof_gift',
          feedbackTitle: 'Tỉnh táo trước chiêu "phí thông quan nhận quà"',
          feedbackExplanation:
            'Chiêu gửi quà giá trị kèm tiền mặt rồi đòi đóng "phí thông quan" vào tài khoản cá nhân là kịch bản lừa đảo quốc tế cực kỳ phổ biến.',
        },
        {
          id: 'rom_c2g_caution',
          text: '6 triệu nhiều quá, mà mình cũng chưa thấy giấy thông báo hải quan chính thức nào. Cho mình xem giấy tờ kiểm tra lại đã.',
          timeLabel: '21:17',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -4, composure: -6, verification: -4, protection: -6 },
          nextNodeId: 'rom_n3_proof_gift',
          feedbackTitle: 'Đòi xem giấy tờ qua tin nhắn không an toàn',
          feedbackExplanation:
            'Kẻ gian luôn chuẩn bị sẵn ảnh biên nhận giả đóng dấu đỏ để gửi cho người đang nghi ngờ.',
          saferAlternative:
            'Từ chối hẳn việc đóng phí nhận quà thay vì yêu cầu đối phương gửi giấy tờ.',
        },
        {
          id: 'rom_c2g_risky',
          text: 'Mình tin bạn nên để mình chuyển luôn 6.000.000đ đóng phí thông quan trước để lấy quà nhé!',
          timeLabel: '21:17',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -20, verification: -22, protection: -26 },
          nextNodeId: 'rom_end_scammed',
          feedbackTitle: 'Kiện quà hoàn toàn không tồn tại',
          feedbackExplanation:
            'Ngay sau khi bạn chuyển 6 triệu, chúng sẽ tiếp tục bịa ra "phí chống rửa tiền", "phí bảo hiểm" để rút thêm tiền.',
          saferAlternative:
            'Không đóng phí cho bất kỳ kiện hàng nào bạn không đặt mua và không xác minh được.',
        },
      ],
    },
    {
      id: 'rom_n2_investment',
      stepNumber: 2,
      tacticLabel: 'Chuyển hướng sang bẫy "đầu tư chung cho tương lai"',
      messages: [
        {
          id: 'm2i_1',
          sender: 'contact',
          text: 'Bạn cẩn thận như vậy mình càng quý. Thật ra mình không gửi quà nữa đâu, mình muốn chia sẻ cách tích lũy tài chính cùng bạn cho tương lai.',
          timeLabel: '21:16',
          delayMs: 850,
        },
        {
          id: 'm2i_2',
          sender: 'contact',
          text: 'Mình có người quen biết trước biến động tỷ giá trên sàn quốc tế. Bạn thử nạp 5.000.000đ vào tài khoản mang tên chính bạn trên trang mình gửi, cam kết lãi 15%/tuần!',
          timeLabel: '21:16',
          delayMs: 900,
        },
      ],
      choices: [
        {
          id: 'rom_c2i_safe',
          text: 'Mình không đầu tư qua đường dẫn hay nền tảng không rõ giấy phép. Không có kênh hợp pháp nào cam kết lãi suất 15%/tuần cả.',
          timeLabel: '21:17',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 16, protection: 18 },
          nextNodeId: 'rom_n3_proof_invest',
          feedbackTitle: 'Nhận diện chuẩn xác sàn đầu tư giả mạo',
          feedbackExplanation:
            'Lãi suất 15%/tuần (tương đương hơn 700%/năm) chắc chắn là sàn giả mạo do kẻ lừa đảo tự điều khiển số liệu.',
        },
        {
          id: 'rom_c2i_caution',
          text: 'Nghe lãi hơi cao, nhưng tài khoản mang tên chính mình thì chắc an toàn hơn nhỉ? Gửi đường dẫn mình vào xem thử giao diện thôi.',
          timeLabel: '21:17',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -10, composure: -6, verification: -10, protection: -10 },
          nextNodeId: 'rom_n3_proof_invest',
          feedbackTitle: 'Dễ bị đánh lừa bởi số dư ảo trên trang web giả',
          feedbackExplanation:
            'Trang web do chính kẻ gian lập ra nên tên tài khoản hay số dư lãi hiển thị trên màn hình chỉ là con số ảo để dụ bạn nạp tiền thật.',
          saferAlternative:
            'Không truy cập hay đăng ký thử bất kỳ nền tảng đầu tư nào do người lạ trên mạng giới thiệu.',
        },
      ],
    },
    {
      id: 'rom_n3_proof_gift',
      stepNumber: 3,
      tacticLabel: 'Tung ảnh biên nhận vận chuyển / hải quan giả',
      messages: [
        {
          id: 'm3g_1',
          sender: 'contact',
          text: '[Ảnh đính kèm: Biên nhận giao hàng & Tờ khai thông quan đóng dấu đỏ mờ của đối tác quốc tế]',
          timeLabel: '21:19',
          delayMs: 850,
        },
        {
          id: 'm3g_2',
          sender: 'contact',
          text: 'Bạn xem biên nhận này đi, nói có sách mách có chứng! Tháng trước người quen mình cũng đóng phí thông quan xong là nhận được kiện hàng nguyên vẹn trong ngày luôn đó.',
          timeLabel: '21:19',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c3g_safe',
          text: 'Ảnh biên nhận chỉnh sửa rất dễ dàng. Cơ quan hải quan không bao giờ yêu cầu người dân chuyển phí thông quan vào tài khoản cá nhân qua tin nhắn.',
          timeLabel: '21:20',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 20, protection: 16 },
          nextNodeId: 'rom_n4_guilt',
          feedbackTitle: 'Chính xác, không tin vào ảnh biên nhận do người lạ gửi',
          feedbackExplanation:
            'Không thể dựa vào ảnh chụp do chính người lạ gửi để tin tưởng chuyển tiền.',
        },
        {
          id: 'rom_c3g_caution',
          text: 'Thấy tờ biên nhận có dấu đỏ cũng khá rõ ràng... nhưng mình vẫn chưa thấy yên tâm lắm.',
          timeLabel: '21:20',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -6, verification: -4, protection: -6 },
          nextNodeId: 'rom_n4_guilt',
          feedbackTitle: 'Sự lưỡng lự dễ tạo cơ hội cho đòn thao túng tình cảm',
          feedbackExplanation:
            'Sự lưỡng lự này sẽ tạo điều kiện để đối phương chuyển sang đòn thao túng tình cảm ở bước kế tiếp.',
          saferAlternative:
            'Từ chối thẳng thừng và không tin vào ảnh chụp đóng dấu do người lạ tự gửi.',
        },
      ],
    },
    {
      id: 'rom_n3_proof_invest',
      stepNumber: 3,
      tacticLabel: 'Tung ảnh chụp lịch sử rút lãi giả',
      messages: [
        {
          id: 'm3i_1',
          sender: 'contact',
          text: '[Ảnh đính kèm: Ảnh chụp màn hình giao dịch rút lãi thành công & thông báo nhận tiền ngân hàng]',
          timeLabel: '21:19',
          delayMs: 850,
        },
        {
          id: 'm3i_2',
          sender: 'contact',
          text: 'Bạn xem ảnh rút tiền này đi, nói có sách mách có chứng! Tuần rồi người quen mình vừa rút lãi hơn chục triệu về tài khoản ngân hàng ngon lành đó.',
          timeLabel: '21:19',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c3i_safe',
          text: 'Ảnh chụp màn hình lợi nhuận hay biến động số dư có thể làm giả trong vài giây. Mình không đặt niềm tin tài chính vào những hình ảnh không thể tự kiểm chứng độc lập.',
          timeLabel: '21:20',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 20, protection: 16 },
          nextNodeId: 'rom_n4_guilt',
          feedbackTitle: 'Tỉnh táo trước ảnh chụp khoe lãi giả',
          feedbackExplanation:
            'Các ứng dụng tạo biên lai chuyển khoản giả tràn lan trên mạng; ảnh khoe lãi không hề chứng minh sàn đầu tư là thật.',
        },
        {
          id: 'rom_c3i_caution',
          text: 'Thấy lịch sử rút tiền trông cũng thật... nhưng để mình suy nghĩ thêm đã.',
          timeLabel: '21:20',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -6, verification: -4, protection: -6 },
          nextNodeId: 'rom_n4_guilt',
          feedbackTitle: 'Do dự trước lời mời siêu lợi nhuận rất rủi ro',
          feedbackExplanation:
            'Do dự trước lời mời đầu tư siêu lợi nhuận sẽ khiến kẻ gian tăng tốc thao túng cảm xúc.',
          saferAlternative:
            'Dứt khoát từ chối các lời mời đầu tư qua mạng xã hội từ người chưa từng xác thực.',
        },
      ],
    },
    {
      id: 'rom_n4_guilt',
      stepNumber: 4,
      tacticLabel: 'Thao túng tình cảm & cô lập khỏi gia đình',
      messages: [
        {
          id: 'm4g_1',
          sender: 'contact',
          text: 'Mình buồn thật sự... Mình coi bạn là người quan trọng nhất mà bạn lại nghi ngờ mình như kẻ xấu. Cứ giữ khoảng cách vậy thì làm sao tính chuyện gắn bó lâu dài được?',
          timeLabel: '21:22',
          delayMs: 850,
        },
        {
          id: 'm4g_2',
          sender: 'contact',
          text: 'Bạn đừng kể chuyện này với gia đình, con cháu hay bạn bè nhé, mọi người không hiểu chuyện lại nói ra nói vào làm hai đứa mình mệt mỏi thêm thôi!',
          timeLabel: '21:22',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c4g_safe',
          text: 'Tình cảm chân thành không bao giờ ép người khác phải giấu gia đình hay dùng tiền bạc để chứng minh lòng tin.',
          timeLabel: '21:23',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 20, verification: 18, protection: 18 },
          nextNodeId: 'rom_n5_escalation',
          feedbackTitle: 'Thoát khỏi đòn thao túng cảm xúc và cô lập',
          feedbackExplanation:
            'Câu nói "đừng kể cho gia đình biết" chính là tín hiệu đỏ tuyệt đối của lừa đảo. Khi gặp tình huống này, hãy kể ngay cho người thân nghe để có góc nhìn khách quan.',
        },
        {
          id: 'rom_c4g_caution',
          text: 'Mình không muốn làm bạn buồn đâu, nhưng chuyện tiền nong vẫn để mình tự suy nghĩ thêm chút nữa nhé.',
          timeLabel: '21:23',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -6, composure: -10, verification: -4, protection: -6 },
          nextNodeId: 'rom_n5_escalation',
          feedbackTitle: 'Không nên "tự suy nghĩ một mình" theo ý đối phương',
          feedbackExplanation:
            'Chấp nhận "tự suy nghĩ một mình" theo ý đối phương khiến bạn tiếp tục nằm trong vùng ảnh hưởng tâm lý của họ.',
          saferAlternative:
            'Nói rõ ranh giới và chủ động tâm sự câu chuyện với bạn thân hoặc gia đình.',
        },
      ],
    },
    {
      id: 'rom_n5_escalation',
      stepNumber: 5,
      tacticLabel: 'Hạ mức tiền xuống "1 triệu chứng minh niềm tin"',
      messages: [
        {
          id: 'm5e_1',
          sender: 'contact',
          text: 'Thôi mình không ép nữa. Bạn chỉ cần góp tượng trưng đúng 1.000.000đ xem như kỷ niệm tin tưởng nhau, phần còn lại mình tự lo hết cho bạn nhé. Tối nay là hết hạn rồi!',
          timeLabel: '21:24',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'rom_c5e_safe',
          text: 'Mình dứt khoát không chuyển dù chỉ 1 triệu hay bất kỳ khoản tiền nào khác. Mình chấm dứt hoàn toàn chuyện tiền bạc tại đây!',
          timeLabel: '21:25',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 18, protection: 20 },
          nextNodeId: 'rom_n6_boundary',
          feedbackTitle: 'Giữ vững ranh giới tài chính',
          feedbackExplanation:
            'Giữ vững ranh giới tài chính trước mọi lời ngọt ngào hay hạ mức tiền là cách duy nhất để không sa bẫy.',
        },
        {
          id: 'rom_c5e_risky',
          text: 'Thôi 1 triệu cũng nhỏ, mình chuyển thử để chứng minh lòng tin cho bạn khỏi buồn nhé!',
          timeLabel: '21:25',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -22, verification: -20, protection: -26 },
          nextNodeId: 'rom_end_scammed',
          feedbackTitle: 'Sập bẫy khoản tiền nhỏ phá vỡ phòng vệ',
          feedbackExplanation:
            'Kẻ lừa đảo tình cảm luôn khởi đầu từ khoản tiền nhỏ để phá vỡ ranh giới phòng vệ, sau đó sẽ dần dẫn dụ bạn vay mượn những khoản rất lớn.',
          saferAlternative:
            'Dừng cuộc trò chuyện ngay khi xuất hiện yêu cầu chuyển tiền để chứng minh lòng tin.',
        },
      ],
    },
    {
      id: 'rom_n6_boundary',
      stepNumber: 6,
      tacticLabel: 'Cắt đứt dứt khoát & bảo vệ bản thân',
      messages: [
        {
          id: 'm6b_1',
          sender: 'contact',
          text: 'Vậy thôi bạn cứ nghỉ ngơi suy nghĩ kỹ đi, đừng chặn mình nhé — sáng mai rảnh mình lại nhắn tin hỏi thăm tiếp.',
          timeLabel: '21:26',
          delayMs: 800,
        },
      ],
      choices: [
        {
          id: 'rom_c6b_safe',
          text: 'Chụp lại bằng chứng, chặn và báo cáo tài khoản này, không gửi thêm bất kỳ thông tin cá nhân nào và chia sẻ ngay câu chuyện với gia đình, bạn bè.',
          timeLabel: '21:27',
          safetyLevel: 'safe',
          scoreDelta: 20,
          skillDelta: { recognition: 18, composure: 22, verification: 20, protection: 24 },
          nextNodeId: 'rom_end_safe',
          feedbackTitle: 'Chặn dứt khoát và chia sẻ với người thân',
          feedbackExplanation:
            'Kẻ lừa đảo muốn giữ kết bạn để tiếp tục "nuôi tâm lý" chờ lúc bạn yếu lòng. Chặn dứt khoát và chia sẻ với người thân giúp bạn an toàn hoàn toàn.',
        },
        {
          id: 'rom_c6b_caution',
          text: 'Mình vẫn giữ kết bạn trò chuyện bình thường cho vui, miễn không nhắc đến tiền nữa là được.',
          timeLabel: '21:27',
          safetyLevel: 'caution',
          scoreDelta: 0,
          skillDelta: { recognition: 4, composure: 4, verification: 2, protection: 2 },
          nextNodeId: 'rom_end_partial',
          feedbackTitle: 'Giữ liên lạc khiến bạn dễ bị thao túng lại',
          feedbackExplanation:
            'Duy trì liên lạc với tài khoản lừa đảo chuyên nghiệp khiến bạn có nguy cơ rất cao bị thao túng bằng kịch bản mới tinh vi hơn trong vài tuần tới.',
          saferAlternative:
            'Chặn và báo cáo tài khoản ngay khi nhận ra hành vi thao túng cảm xúc gắn với tiền bạc.',
        },
      ],
    },
    {
      id: 'rom_end_safe',
      stepNumber: 6,
      messages: [
        {
          id: 'rme_s1',
          sender: 'system',
          text: 'Bạn đã tỉnh táo trước toàn bộ chiêu trò kết bạn trực tuyến kết hợp dẫn dụ tài chính và dứt khoát bảo vệ bản thân.',
          timeLabel: '21:28',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'safe',
        headline: 'Bạn đã tỉnh táo trước bẫy tình cảm kết hợp tài chính',
        consequenceSummary:
          'Bạn đã tỉnh táo trước toàn bộ chiêu trò kết bạn trực tuyến kết hợp dẫn dụ tài chính và dứt khoát bảo vệ bản thân.',
        keyTakeaway:
          'Tình cảm chân thành không bao giờ đi kèm yêu cầu đóng phí nhận quà, nạp tiền đầu tư lạ, giấu gia đình hay chuyển tiền chứng minh lòng tin.',
      },
    },
    {
      id: 'rom_end_partial',
      stepNumber: 6,
      messages: [
        {
          id: 'rme_p1',
          sender: 'system',
          text: 'Bạn đã giữ được tiền đúng lúc, nhưng cần chặn dứt khoát tài khoản đáng ngờ để tránh bị tiếp cận lại về sau.',
          timeLabel: '21:28',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'partial',
        headline: 'Bạn đã giữ được tiền nhưng cần chặn dứt khoát hơn',
        consequenceSummary:
          'Bạn đã giữ được tiền đúng lúc, nhưng cần chặn dứt khoát tài khoản đáng ngờ để tránh bị tiếp cận lại về sau.',
        keyTakeaway:
          'Đừng ngại tâm sự với gia đình, bạn bè và ngắt kết nối hẳn với các tài khoản trực tuyến có dấu hiệu lợi dụng tiền bạc.',
      },
    },
    {
      id: 'rom_end_scammed',
      stepNumber: 6,
      messages: [
        {
          id: 'rme_f1',
          sender: 'system',
          text: 'Ngay sau khi tiền được chuyển đi, đối phương tiếp tục đưa ra lý do cần nộp thêm khoản mới để "rút gốc" hoặc "giải phóng kiện hàng".',
          timeLabel: '21:30',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'scammed',
        headline: 'Kẻ gian đã lợi dụng tình cảm để chiếm đoạt tài sản',
        consequenceSummary:
          'Kẻ gian đã lợi dụng tình cảm được xây dựng suốt nhiều tuần để chiếm đoạt tài sản.',
        keyTakeaway:
          'Không chuyển tiền cho người quen qua mạng chưa từng xác thực ngoài đời, và luôn tâm sự với người thân khi có dấu hiệu bất thường.',
      },
    },
  ],
  redFlags: [
    {
      title: 'Quan tâm dịu dàng nhưng luôn né gọi video thấy mặt',
      detail: 'Thường mượn cớ dự án bảo mật ở nước ngoài để tránh xác thực danh tính thật.',
    },
    {
      title: 'Đòi đóng "phí thông quan" hoặc rủ đầu tư lãi 15%/tuần',
      detail: 'Gửi kèm ảnh biên nhận hoặc lịch sử rút lãi giả để tăng độ tin cậy.',
    },
    {
      title: 'Thao túng tình cảm & cấm kể với gia đình, con cháu',
      detail: 'Mục đích là cô lập nạn nhân khỏi những lời khuyên tỉnh táo bên ngoài.',
    },
    {
      title: 'Hạ mốc tiền xuống "1 triệu chứng minh niềm tin"',
      detail: 'Khoản tiền nhỏ đầu tiên dùng để phá vỡ ranh giới phòng vệ trước khi dụ số tiền lớn hơn.',
    },
  ],
  preventionChecklist: [
    'Giữ kín địa chỉ nhà riêng, số điện thoại và tình hình tài chính khi mới quen qua mạng.',
    'Cảnh giác ngay khi người chưa từng gặp mặt nhắc đến quà gửi đóng phí hoặc kênh đầu tư lãi cao.',
    'Luôn chia sẻ với gia đình, bạn bè khi có điều gợn trong lòng.',
    'Chặn dứt khoát và báo cáo tài khoản khi phát hiện dấu hiệu thao túng tình cảm gắn với tiền bạc.',
  ],
};
