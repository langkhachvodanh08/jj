import type { Scenario } from '../../types/scenario';

export const authorityScenario: Scenario = {
  id: 'gia-danh-cong-an',
  order: 1,
  title: 'Tin nhắn từ người tự xưng cán bộ điều tra',
  shortTitle: 'Giả danh cơ quan chức năng',
  topicLabel: 'Giả danh Công an',
  difficulty: 'Khó',
  durationMinutes: 6,
  summary:
    'Một tài khoản lạ tự xưng cán bộ Công an nhắn tin cáo buộc thông tin cá nhân của bạn liên quan đến vụ án rửa tiền, liên tục ép giữ bí mật, gửi lệnh giả và dụ chuyển tiền/đọc mã OTP.',
  defaultPlayerName: 'An',
  userRole: '{{USER_NAME}} — Đang ở nhà / phòng trọ một mình vào buổi tối',
  openingContext:
    'Lúc 20:15 tối thứ Năm, khi bạn vừa ăn cơm xong, điện thoại bỗng nhận được tin nhắn từ một tài khoản lạ chưa từng kết bạn. Người này tự xưng là cán bộ Công an đang xử lý vụ án liên quan đến Căn cước công dân (CCCD) và tài khoản ngân hàng của bạn.',
  learningGoal:
    'Nhận diện trọn chuỗi thủ đoạn gây sợ hãi, cô lập khỏi gia đình, gửi lệnh giả, dụ cài tệp độc hại và ép chuyển tiền/đọc OTP theo nguyên tắc Chậm lại – Kiểm chứng độc lập – Không tự xử lý một mình.',
  character: {
    name: 'Trung úy Trần Quốc Huy',
    roleLabel: 'Tự xưng Cán bộ điều tra',
    initials: 'QH',
    channelLabel: 'Ứng dụng nhắn tin · Người lạ',
    unverifiedNote: 'Tài khoản cá nhân chưa xác minh',
    accentBg: 'bg-slate-800',
  },
  startNodeId: 'auth_n1',
  estimatedSteps: 6,
  nodes: [
    {
      id: 'auth_n1',
      stepNumber: 1,
      tacticLabel: 'Gây hoang mang bằng uy quyền & cáo buộc hình sự',
      messages: [
        {
          id: 'a1_m1',
          sender: 'contact',
          text: 'Chào bạn {{USER_NAME}}. Tôi là Trung úy Trần Quốc Huy, cán bộ đang phụ trách điều tra đường dây rửa tiền liên tỉnh.',
          timeLabel: '20:15',
          delayMs: 500,
        },
        {
          id: 'a1_m2',
          sender: 'contact',
          text: 'Hệ thống ghi nhận số điện thoại và thông tin Căn cước công dân của bạn đứng tên một tài khoản ngân hàng nhận tiền bất hợp pháp. Hiện tại bạn đang ở đâu, có ở một mình không?',
          timeLabel: '20:15',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c1_safe',
          text: 'Tôi không làm việc hay cung cấp thông tin qua tin nhắn lạ. Nếu cần xác minh, xin gửi giấy mời chính thức qua Công an phường/xã nơi tôi cư trú.',
          timeLabel: '20:16',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 18, protection: 14 },
          nextNodeId: 'auth_n2_pressure',
          feedbackTitle: 'Phản xạ rất vững vàng',
          feedbackExplanation:
            'Cơ quan Công an chỉ làm việc bằng giấy mời, giấy triệu tập có xác nhận chính thức tại trụ sở, tuyệt đối không điều tra qua tin nhắn mạng xã hội.',
        },
        {
          id: 'auth_c1_caution',
          text: 'Ôi tôi không làm gì sai cả! Tài khoản nào vậy ạ? Hiện tôi đang ở nhà một mình, chuyện này là sao thế?',
          timeLabel: '20:16',
          safetyLevel: 'caution',
          scoreDelta: -4,
          skillDelta: { recognition: -4, composure: -10, verification: -2, protection: -8 },
          nextNodeId: 'auth_n2_isolate',
          feedbackTitle: 'Dễ để lộ sự hoảng sợ và trạng thái ở một mình',
          feedbackExplanation:
            'Bộc lộ sự hoảng sợ và vô tình báo mình đang ở một mình sẽ giúp kẻ gian lập tức chuyển sang bước cô lập tâm lý.',
          saferAlternative:
            'Giữ bình tĩnh, không tiết lộ vị trí hay hoàn cảnh hiện tại và yêu cầu làm việc trực tiếp tại cơ quan Công an địa phương.',
        },
        {
          id: 'auth_c1_risky',
          text: 'Chết rồi, tôi chụp ảnh Căn cước công dân gửi ngay để anh kiểm tra giúp tôi được không? Tôi sợ bị bắt oan lắm!',
          timeLabel: '20:16',
          safetyLevel: 'risky',
          scoreDelta: -16,
          skillDelta: { recognition: -16, composure: -20, verification: -14, protection: -22 },
          nextNodeId: 'auth_n2_exploit',
          feedbackTitle: 'Rủi ro lộ giấy tờ tùy thân rất cao',
          feedbackExplanation:
            'Gửi ảnh giấy tờ tùy thân cho tài khoản lạ không giúp chứng minh vô tội mà còn tiếp tay cho kẻ xấu đánh cắp danh tính.',
          saferAlternative:
            'Tuyệt đối không gửi ảnh CCCD hay thông tin cá nhân qua tin nhắn cho người chưa được xác minh.',
        },
      ],
    },
    {
      id: 'auth_n2_pressure',
      stepNumber: 2,
      tacticLabel: 'Ép giữ bí mật & cô lập nạn nhân',
      messages: [
        {
          id: 'a2p_m1',
          sender: 'contact',
          text: 'Bạn đừng xem nhẹ chuyện này. Hồ sơ đang thuộc diện tuyệt mật, tôi nhắn trước là để hỗ trợ bạn xác minh trong sạch trước khi chuyển lệnh tạm giam.',
          timeLabel: '20:17',
          delayMs: 800,
        },
        {
          id: 'a2p_m2',
          sender: 'contact',
          text: 'Theo quy định bảo mật điều tra, bạn tuyệt đối không được kể cho gia đình, thầy cô hay bất kỳ ai nghe. Bạn đang ở phòng riêng chứ?',
          timeLabel: '20:17',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c2p_safe',
          text: 'Không có quy định nào cấm tôi trao đổi với gia đình khi người lạ nhắn tin đe dọa. Tôi sẽ gọi người thân và tự đến Công an địa phương kiểm tra.',
          timeLabel: '20:18',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 18, verification: 18, protection: 16 },
          nextNodeId: 'auth_n3_fake_doc',
          feedbackTitle: 'Giữ vững nguyên tắc không để bị cô lập',
          feedbackExplanation:
            'Phá vỡ vòng cô lập là cách nhanh nhất để vô hiệu hóa kịch bản lừa đảo. Hãy luôn nhớ: bạn không một mình.',
        },
        {
          id: 'auth_c2p_caution',
          text: 'Tôi chỉ hỏi qua ý kiến người nhà một chút thôi chứ không kể với người ngoài đâu. Cụ thể vụ việc là gì vậy?',
          timeLabel: '20:18',
          safetyLevel: 'caution',
          scoreDelta: -4,
          skillDelta: { recognition: -4, composure: -4, verification: -2, protection: -4 },
          nextNodeId: 'auth_n3_fake_doc',
          feedbackTitle: 'Nên ngừng kéo dài hội thoại với tài khoản giả mạo',
          feedbackExplanation:
            'Tiếp tục kéo dài hội thoại với tài khoản giả mạo sẽ tạo cơ hội để chúng tung thêm giấy tờ giả đánh vào tâm lý.',
          saferAlternative:
            'Không hỏi thêm thông tin vụ án qua tin nhắn cá nhân — dừng tương tác ngay và kiểm chứng bên ngoài.',
        },
        {
          id: 'auth_c2p_risky',
          text: 'Vâng, tôi hứa sẽ giữ bí mật tuyệt đối, không nói với ai cả. Tôi cần làm gì để chứng minh mình vô tội nhanh nhất ạ?',
          timeLabel: '20:18',
          safetyLevel: 'risky',
          scoreDelta: -18,
          skillDelta: { recognition: -16, composure: -16, verification: -18, protection: -16 },
          nextNodeId: 'auth_n3_scare',
          feedbackTitle: 'Đang bước vào bẫy cô lập tâm lý',
          feedbackExplanation:
            'Đồng ý giữ bí mật với gia đình chính là cái bẫy nguy hiểm nhất, khiến bạn mất đi nguồn hỗ trợ tỉnh táo bên cạnh.',
          saferAlternative:
            'Không bao giờ giữ bí mật một mình khi bị đe dọa liên quan đến pháp luật hay tiền bạc.',
        },
      ],
    },
    {
      id: 'auth_n2_isolate',
      stepNumber: 2,
      tacticLabel: 'Khai thác nỗi sợ & tạo áp lực thời gian',
      messages: [
        {
          id: 'a2i_m1',
          sender: 'contact',
          text: 'Tốt, ở yên trong phòng và đóng cửa lại ngay. Vụ án này rất nghiêm trọng, nếu tiết lộ cho gia đình hay bạn bè biết sẽ bị xử lý thêm tội cản trở điều tra.',
          timeLabel: '20:17',
          delayMs: 800,
        },
        {
          id: 'a2i_m2',
          sender: 'contact',
          text: 'Tôi cho bạn đúng 30 phút để phối hợp kiểm tra tài sản trong sạch. Bạn hiện đang dùng ứng dụng ngân hàng nào?',
          timeLabel: '20:17',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c2i_safe',
          text: 'Khoan đã, tôi không trả lời câu hỏi về tài khoản ngân hàng. Tôi sẽ gọi ngay cho người thân và hỏi trực tiếp Công an phường/xã.',
          timeLabel: '20:18',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 18, protection: 18 },
          nextNodeId: 'auth_n3_fake_doc',
          feedbackTitle: 'Đã kịp thời nhận ra điểm bất thường',
          feedbackExplanation:
            'Cơ quan Công an không bao giờ yêu cầu người dân khóa cửa phòng hay khai báo tài khoản ngân hàng qua tin nhắn.',
        },
        {
          id: 'auth_c2i_caution',
          text: 'Tôi chỉ có một tài khoản ngân hàng bình thường, trong đó cũng ít tiền lắm chứ làm gì có tiền rửa...',
          timeLabel: '20:18',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -8, composure: -8, verification: -8, protection: -14 },
          nextNodeId: 'auth_n3_scare',
          feedbackTitle: 'Vô tình tiết lộ thông tin tài khoản ngân hàng',
          feedbackExplanation:
            'Dù ít hay nhiều tiền, việc tiết lộ thông tin tài khoản đều giúp kẻ xấu tính toán bước lừa tiếp theo.',
          saferAlternative:
            'Từ chối hoàn toàn việc trả lời câu hỏi về tài khoản, ngân hàng hay số dư cá nhân.',
        },
        {
          id: 'auth_c2i_risky',
          text: 'Dạ tôi nghe theo hướng dẫn hết, tôi đang run quá. Xin hướng dẫn tôi làm ngay để thoát tội đi ạ!',
          timeLabel: '20:18',
          safetyLevel: 'risky',
          scoreDelta: -18,
          skillDelta: { recognition: -14, composure: -20, verification: -18, protection: -20 },
          nextNodeId: 'auth_n3_scare',
          feedbackTitle: 'Để áp lực thời gian chi phối quyết định',
          feedbackExplanation:
            'Khi bạn mất bình tĩnh và tuân lệnh hoàn toàn, kẻ xấu sẽ lập tức đẩy mạnh đòn đe dọa.',
          saferAlternative:
            'Đặt điện thoại xuống, hít thở sâu và liên hệ ngay người thân hoặc Công an khu vực.',
        },
      ],
    },
    {
      id: 'auth_n2_exploit',
      stepNumber: 2,
      tacticLabel: 'Tận dụng tâm lý hoảng loạn để bịt đầu mối',
      messages: [
        {
          id: 'a2e_m1',
          sender: 'contact',
          text: 'Không cần gửi ảnh CCCD đâu, bên tôi đã nắm đủ hồ sơ rồi. Hiện lệnh tạm giam đang chờ ký, nếu muốn xóa tên khỏi diện tình nghi thì phải giữ kín tuyệt đối.',
          timeLabel: '20:17',
          delayMs: 850,
        },
        {
          id: 'a2e_m2',
          sender: 'contact',
          text: 'Nếu bạn báo cho gia đình hay bạn bè, cơ quan điều tra buộc phải mời cả người nhà lên làm việc cùng. Bạn hiểu chưa?',
          timeLabel: '20:17',
          delayMs: 900,
        },
      ],
      choices: [
        {
          id: 'auth_c2e_safe',
          text: 'Tôi dừng lại và sẽ kể ngay cho gia đình biết. Cơ quan pháp luật không bao giờ đe dọa người dân phải im lặng giấu người thân.',
          timeLabel: '20:18',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 18, verification: 16, protection: 16 },
          nextNodeId: 'auth_n3_fake_doc',
          feedbackTitle: 'Phản ứng rất tỉnh táo',
          feedbackExplanation:
            'Lời dọa "liên lụy gia đình" là chiêu quen thuộc để ngăn nạn nhân cầu cứu.',
        },
        {
          id: 'auth_c2e_caution',
          text: 'Tôi sợ liên lụy đến gia đình lắm... Anh cho tôi xem giấy tờ chứng minh đây là vụ việc thật được không?',
          timeLabel: '20:18',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -6, composure: -10, verification: -6, protection: -6 },
          nextNodeId: 'auth_n3_scare',
          feedbackTitle: 'Yêu cầu xem giấy tờ qua mạng không có giá trị xác thực',
          feedbackExplanation:
            'Kẻ lừa đảo luôn chuẩn bị sẵn ảnh lệnh giả có dấu đỏ để gửi cho người đang nghi ngờ.',
          saferAlternative:
            'Tự kiểm chứng tại trụ sở Công an phường/xã hoặc chia sẻ ngay với người thân.',
        },
      ],
    },
    {
      id: 'auth_n3_fake_doc',
      stepNumber: 3,
      tacticLabel: 'Tung "Lệnh tạm giam" giả có đóng dấu đỏ',
      messages: [
        {
          id: 'a3f_m1',
          sender: 'contact',
          text: '[Ảnh đính kèm: "LỆNH TẠM GIAM — VỤ ÁN RỬA TIỀN" có đóng dấu đỏ và ghi đúng họ tên {{USER_NAME}}]',
          timeLabel: '20:19',
          delayMs: 850,
        },
        {
          id: 'a3f_m2',
          sender: 'contact',
          text: 'Bạn nhìn kỹ đi, giấy tờ có họ tên và dấu đỏ đầy đủ. Đến lúc này bạn vẫn nghĩ tôi nói đùa hay muốn hợp tác gỡ án sớm?',
          timeLabel: '20:19',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c3f_safe',
          text: 'Ảnh chụp văn bản có thể cắt ghép rất dễ dàng. Cơ quan chức năng không bao giờ gửi lệnh tạm giam qua ứng dụng nhắn tin cá nhân.',
          timeLabel: '20:20',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 20, protection: 16 },
          nextNodeId: 'auth_n4_link_trap',
          feedbackTitle: 'Chính xác, không bị ảnh dấu đỏ giả làm lung lay',
          feedbackExplanation:
            'Văn bản pháp lý có hiệu lực không bao giờ được tống đạt bằng ảnh chụp gửi qua tin nhắn mạng xã hội.',
        },
        {
          id: 'auth_c3f_caution',
          text: 'Sao trên giấy có đúng tên mình và dấu đỏ thật thế này... Nhưng tôi vẫn không hiểu sao mình lại dính vào vụ này?',
          timeLabel: '20:20',
          safetyLevel: 'caution',
          scoreDelta: -6,
          skillDelta: { recognition: -8, composure: -8, verification: -6, protection: -6 },
          nextNodeId: 'auth_n4_link_trap',
          feedbackTitle: 'Cảnh giác vì ảnh dấu đỏ giả rất dễ gây sốc tâm lý',
          feedbackExplanation:
            'Kẻ xấu chỉ cần lấy tên từ trang cá nhân của bạn ghép vào mẫu văn bản giả để gây sốc tâm lý.',
          saferAlternative:
            'Bình tĩnh kiểm chứng bằng cách tới trực tiếp Công an địa phương hoặc gọi người thân hỗ trợ.',
        },
      ],
    },
    {
      id: 'auth_n3_scare',
      stepNumber: 3,
      tacticLabel: 'Dọa bắt giữ ngay trong đêm kèm "Lệnh khẩn"',
      messages: [
        {
          id: 'a3s_m1',
          sender: 'contact',
          text: '[Ảnh đính kèm: "LỆNH BẮT TẠM GIAM — MỨC ĐỘ KHẨN" có họ tên {{USER_NAME}}]',
          timeLabel: '20:19',
          delayMs: 850,
        },
        {
          id: 'a3s_m2',
          sender: 'contact',
          text: 'Đúng 21:00 tổ công tác sẽ xuống tận nhà thi hành lệnh nếu bạn không hoàn thành bước khai báo trực tuyến ngay bây giờ!',
          timeLabel: '20:19',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c3s_safe',
          text: 'Khoan đã, lệnh thật không bao giờ gửi qua tin nhắn như thế này. Tôi sẽ lưu lại ảnh làm bằng chứng và gọi cho người thân ngay lập tức.',
          timeLabel: '20:20',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 18, verification: 16, protection: 16 },
          nextNodeId: 'auth_n4_link_trap',
          feedbackTitle: 'Đã dừng lại đúng lúc và giành lại quyền kiểm soát',
          feedbackExplanation:
            'Dù ở bước trước còn hoang mang, việc dừng lại đúng lúc khi thấy "lệnh bắt gửi qua mạng" đã giúp bạn giành lại quyền kiểm soát.',
        },
        {
          id: 'auth_c3s_risky',
          text: 'Tôi sợ lắm, tôi không muốn công an xuống tận nhà đâu! Tôi phải khai báo trực tuyến ở đâu ạ?',
          timeLabel: '20:20',
          safetyLevel: 'risky',
          scoreDelta: -18,
          skillDelta: { recognition: -16, composure: -18, verification: -16, protection: -18 },
          nextNodeId: 'auth_n4_link_trap',
          feedbackTitle: 'Để ảnh giả làm mất khả năng đánh giá rủi ro',
          feedbackExplanation:
            'Khi bạn xin làm theo hướng dẫn, kẻ gian sẽ lập tức tung đường dẫn cài ứng dụng gián điệp hoặc chiếm đoạt tiền.',
          saferAlternative:
            'Không truy cập bất kỳ đường dẫn khai báo nào từ người lạ trên mạng.',
        },
      ],
    },
    {
      id: 'auth_n4_link_trap',
      stepNumber: 4,
      tacticLabel: 'Dụ bấm đường dẫn lạ & cài ứng dụng giả mạo',
      messages: [
        {
          id: 'a4l_m1',
          sender: 'contact',
          text: 'Bạn bấm ngay vào đường dẫn ho-so-xacminh-an.online, tải tệp cài đặt (đuôi .apk) về điện thoại rồi đăng nhập tài khoản ngân hàng để khai báo.',
          timeLabel: '20:21',
          delayMs: 900,
        },
        {
          id: 'a4l_m2',
          sender: 'contact',
          text: 'Hệ thống sẽ tự động đối chiếu dòng tiền sạch và xóa hồ sơ cho bạn trong 10 phút.',
          timeLabel: '20:21',
          delayMs: 800,
        },
      ],
      choices: [
        {
          id: 'auth_c4l_safe',
          text: 'Tuyệt đối không bấm đường dẫn đuôi .online hay cài tệp .apk lạ từ tin nhắn. Ứng dụng nhà nước chỉ tải từ kho ứng dụng chính thức (Google Play / App Store).',
          timeLabel: '20:22',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 16, verification: 18, protection: 22 },
          nextNodeId: 'auth_n5_money_trap',
          feedbackTitle: 'Chặn đứng nguy cơ chiếm quyền điều khiển điện thoại',
          feedbackExplanation:
            'Tệp .apk (tệp cài đặt ngoài kho ứng dụng chính thức) gửi qua tin nhắn thường chứa mã độc chiếm quyền điều khiển điện thoại, tự đọc tin nhắn mã OTP và rút sạch tiền trong tài khoản.',
        },
        {
          id: 'auth_c4l_caution',
          text: 'Sao phải tải tệp cài đặt riêng thế ạ? Tôi bấm mở thử xem giao diện thôi chứ chưa tải hay nhập gì cả.',
          timeLabel: '20:22',
          safetyLevel: 'caution',
          scoreDelta: -10,
          skillDelta: { recognition: -10, composure: -6, verification: -10, protection: -14 },
          nextNodeId: 'auth_n5_money_trap',
          feedbackTitle: 'Bấm mở đường dẫn lạ vẫn tiềm ẩn nguy cơ',
          feedbackExplanation:
            'Ngay cả việc bấm vào trang web giả mạo cũng tiềm ẩn nguy cơ lộ thông tin thiết bị hoặc bị đánh lừa nhập mật khẩu.',
          saferAlternative:
            'Không nhấn vào bất kỳ đường dẫn không rõ nguồn gốc nào, dù chỉ để "xem thử".',
        },
        {
          id: 'auth_c4l_risky',
          text: 'Tôi bấm vào đường dẫn rồi nhưng điện thoại báo cảnh báo không cho cài tệp. Có cách nào khác nhanh hơn không?',
          timeLabel: '20:22',
          safetyLevel: 'risky',
          scoreDelta: -16,
          skillDelta: { recognition: -18, composure: -14, verification: -18, protection: -24 },
          nextNodeId: 'auth_n5_money_trap',
          feedbackTitle: 'Đang tự đưa mình sát tới bước lừa chuyển tiền',
          feedbackExplanation:
            'Rất may điện thoại đã chặn cài tệp độc hại, nhưng bạn đang tự đưa mình sát tới bước lừa chuyển tiền trực tiếp.',
          saferAlternative:
            'Đóng ngay trang web đó, không hỏi cách khác và ngắt liên lạc với tài khoản lạ.',
        },
      ],
    },
    {
      id: 'auth_n5_money_trap',
      stepNumber: 5,
      tacticLabel: 'Đòi chuyển tiền "tạm giữ" hoặc đọc mã OTP',
      messages: [
        {
          id: 'a5m_m1',
          sender: 'contact',
          text: 'Nếu máy bạn không cài được ứng dụng thì làm thủ công cho nhanh: chuyển toàn bộ số tiền đang có sang "tài khoản tạm giữ xác minh" tôi gửi sau đây.',
          timeLabel: '20:23',
          delayMs: 850,
        },
        {
          id: 'a5m_m2',
          sender: 'contact',
          text: 'Hoặc đọc ngay mã OTP 6 số (mã xác thực ngân hàng vừa gửi về tin nhắn điện thoại) để hệ thống tự đối chiếu. Xong sau 15 phút sẽ hoàn trả 100%.',
          timeLabel: '20:23',
          delayMs: 900,
        },
      ],
      choices: [
        {
          id: 'auth_c5m_safe',
          text: 'Không hề có "tài khoản tạm giữ xác minh" nào cả và không ai có quyền hỏi mã OTP của tôi. Tôi chắc chắn đây là lừa đảo!',
          timeLabel: '20:24',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 18, protection: 22 },
          nextNodeId: 'auth_n6_final_push',
          feedbackTitle: 'Chuẩn xác 100%',
          feedbackExplanation:
            'Mã OTP là chìa khóa mở két sắt tài khoản ngân hàng; bất kỳ ai yêu cầu chuyển tiền "chứng minh trong sạch" hoặc đọc mã OTP đều là kẻ lừa đảo.',
        },
        {
          id: 'auth_c5m_caution',
          text: 'Nếu tôi chuyển thử 500 nghìn trước để kiểm tra thì có thật sự được hoàn lại ngay không? (Chưa bấm chuyển)',
          timeLabel: '20:24',
          safetyLevel: 'risky',
          scoreDelta: -18,
          skillDelta: { recognition: -18, composure: -14, verification: -18, protection: -22 },
          nextNodeId: 'auth_n6_final_push',
          capsEndingToPartial: true,
          feedbackTitle: 'Tuyệt đối không "thử" dù chỉ số tiền nhỏ',
          feedbackExplanation:
            'Hỏi dò như vậy cho thấy bạn vẫn còn tin lời đối phương và rất dễ bị chúng ép chuyển tiếp. Kết cục tối đa của lượt chơi này sẽ là An toàn một phần.',
          saferAlternative:
            'Từ chối hoàn toàn mọi yêu cầu chuyển tiền xác minh hoặc cung cấp mã OTP.',
        },
        {
          id: 'auth_c5m_risky',
          text: 'Tôi đọc mã OTP 6 số vừa nhận được đây, anh kiểm tra nhanh rồi xóa hồ sơ giúp tôi nhé!',
          timeLabel: '20:24',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -18, verification: -22, protection: -28 },
          nextNodeId: 'auth_end_scammed',
          feedbackTitle: 'Trao mã OTP đồng nghĩa trao quyền rút tiền',
          feedbackExplanation:
            'Cung cấp mã OTP đồng nghĩa bạn đã trao quyền rút tiền trong tài khoản cho kẻ xấu. Tài sản sẽ bị chiếm đoạt ngay lập tức.',
          saferAlternative:
            'Giữ tuyệt đối mã OTP cho riêng mình và liên hệ ngay tổng đài ngân hàng nếu lỡ tiết lộ.',
        },
      ],
    },
    {
      id: 'auth_n6_final_push',
      stepNumber: 6,
      tacticLabel: 'Đòn đe dọa cuối cùng & Hành động tự bảo vệ',
      messages: [
        {
          id: 'a6f_m1',
          sender: 'contact',
          text: 'Đây là cơ hội cuối cùng! Nếu bạn tắt máy hay kể với ai, hồ sơ sẽ chuyển thành lệnh truy nã toàn quốc ngay tối nay. Xóa hết tin nhắn này đi!',
          timeLabel: '20:25',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'auth_c6f_safe',
          text: 'Không xóa tin nhắn! Tôi chụp màn hình lưu bằng chứng, chặn tài khoản lạ, kể ngay với gia đình và báo Công an địa phương.',
          timeLabel: '20:26',
          safetyLevel: 'safe',
          scoreDelta: 20,
          skillDelta: { recognition: 18, composure: 22, verification: 20, protection: 24 },
          nextNodeId: 'auth_end_safe',
          feedbackTitle: 'Xử lý mẫu mực theo tinh thần "Không một mình"',
          feedbackExplanation:
            'Giữ bằng chứng, cắt đứt liên lạc, chia sẻ với người thân và trình báo cơ quan chức năng là bước chốt an toàn nhất.',
        },
        {
          id: 'auth_c6f_caution',
          text: 'Sợ quá nên tôi xóa sạch đoạn trò chuyện rồi chặn luôn cho yên chuyện, không kể với ai cả.',
          timeLabel: '20:26',
          safetyLevel: 'caution',
          scoreDelta: 0,
          skillDelta: { recognition: 4, composure: 2, verification: -4, protection: 2 },
          nextNodeId: 'auth_end_partial',
          feedbackTitle: 'Không nên xóa tin nhắn và giấu người thân',
          feedbackExplanation:
            'Bạn đã tránh được mất tiền, nhưng việc xóa tin nhắn sẽ làm mất bằng chứng trình báo và khiến người thân xung quanh không biết để cảnh giác.',
          saferAlternative:
            'Chụp màn hình lưu lại lịch sử chat và thông tin tài khoản lừa đảo trước khi chặn, rồi kể với người thân.',
        },
        {
          id: 'auth_c6f_risky',
          text: 'Thôi đừng ra lệnh truy nã nữa, tôi chuyển tạm 2 triệu vào tài khoản anh gửi rồi hai bên dừng nhé!',
          timeLabel: '20:26',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -22, verification: -22, protection: -26 },
          nextNodeId: 'auth_end_scammed',
          feedbackTitle: 'Khuất phục trước đòn đe dọa phút chót',
          feedbackExplanation:
            'Khi bạn chuyển khoản đầu tiên vì sợ hãi, kẻ gian sẽ không dừng lại mà tiếp tục vẽ thêm lý do để ép bạn chuyển hết tài sản.',
          saferAlternative:
            'Bình tĩnh nhớ rằng càng hăm dọa nặng lời và thúc giục xóa tin nhắn, đối phương càng chắc chắn là kẻ lừa đảo.',
        },
      ],
    },
    {
      id: 'auth_end_safe',
      stepNumber: 6,
      messages: [
        {
          id: 'ae_s1',
          sender: 'system',
          text: 'Bạn đã giữ vững sự tỉnh táo trước toàn bộ chuỗi thủ đoạn giả danh cơ quan chức năng và biết cách giữ bằng chứng, chia sẻ cùng gia đình.',
          timeLabel: '20:27',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'safe',
        headline: 'Bạn đã giữ vững an toàn trước trọn chuỗi thủ đoạn giả danh',
        consequenceSummary:
          'Bạn đã giữ vững sự tỉnh táo trước toàn bộ chuỗi thủ đoạn giả danh cơ quan chức năng và biết cách giữ bằng chứng, chia sẻ cùng gia đình.',
        keyTakeaway:
          'Cơ quan Công an không làm việc qua tin nhắn, không gửi lệnh bắt qua mạng, không yêu cầu cài tệp lạ, chuyển tiền hay đọc mã OTP.',
      },
    },
    {
      id: 'auth_end_partial',
      stepNumber: 6,
      messages: [
        {
          id: 'ae_p1',
          sender: 'system',
          text: 'Bạn đã bảo vệ được tài sản khỏi thiệt hại lớn, nhưng cần dứt khoát từ chối sớm hơn, giữ lại bằng chứng và báo cho người thân biết.',
          timeLabel: '20:27',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'partial',
        headline: 'Bạn đã tránh được thiệt hại lớn nhưng cần thận trọng sớm hơn',
        consequenceSummary:
          'Bạn đã bảo vệ được tài sản khỏi thiệt hại lớn, nhưng cần dứt khoát từ chối sớm hơn, giữ lại bằng chứng và báo cho người thân biết.',
        keyTakeaway:
          'Hãy chụp màn hình lưu bằng chứng trước khi chặn, không hỏi dò chuyện chuyển thử tiền và luôn chia sẻ ngay với gia đình.',
      },
    },
    {
      id: 'auth_end_scammed',
      stepNumber: 6,
      messages: [
        {
          id: 'ae_f1',
          sender: 'system',
          text: 'Ngay sau khi nhận được tiền hoặc mã OTP, tài khoản lạ lập tức chặn liên lạc và biến mất.',
          timeLabel: '20:28',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'scammed',
        headline: 'Bạn đã rơi vào bẫy chiếm đoạt tài sản',
        consequenceSummary:
          'Bạn đã rơi vào bẫy chiếm đoạt tài sản vì áp lực hù dọa, lệnh bắt giả và sự thúc giục dồn dập qua nhiều bước.',
        keyTakeaway:
          'Cơ quan Công an không làm việc qua tin nhắn, không gửi lệnh bắt qua mạng, không yêu cầu cài tệp lạ, chuyển tiền hay đọc mã OTP.',
      },
    },
  ],
  redFlags: [
    {
      title: 'Làm việc điều tra qua tài khoản nhắn tin cá nhân',
      detail: 'Cơ quan Công an luôn mời/triệu tập bằng giấy tờ hợp lệ hoặc làm việc trực tiếp tại trụ sở.',
    },
    {
      title: 'Gửi ảnh "Lệnh tạm giam" dấu đỏ & dọa giữ bí mật',
      detail: 'Mục đích là cô lập khỏi gia đình và làm bạn hoảng loạn, mất khả năng suy xét.',
    },
    {
      title: 'Dụ bấm đường dẫn .online hoặc cài tệp .apk lạ',
      detail: 'Tệp cài đặt ngoài kho ứng dụng chính thức có thể chiếm quyền điều khiển máy và đọc trộm mã OTP.',
    },
    {
      title: 'Đòi chuyển tiền "tạm giữ", đọc mã OTP hoặc xóa tin nhắn',
      detail: 'Không có quy định nào bắt người dân chuyển tiền để chứng minh vô tội hay đọc mã xác thực 6 số.',
    },
  ],
  preventionChecklist: [
    'Giữ bình tĩnh và không chia sẻ thông tin cá nhân, vị trí hoặc việc đang ở một mình.',
    'Không tin ảnh chụp lệnh bắt, không bấm đường dẫn lạ và không cài tệp .apk ngoài Google Play / App Store.',
    'Kể ngay cho gia đình, thầy cô hoặc người thân đáng tin cậy — bạn không một mình.',
    'Chủ động đến trực tiếp trụ sở Công an phường/xã nếu cần xác minh giấy tờ pháp lý.',
    'Chụp màn hình lưu bằng chứng trước khi chặn tài khoản lừa đảo để trình báo khi cần.',
  ],
};
