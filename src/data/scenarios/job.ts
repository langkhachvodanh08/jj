import type { Scenario } from '../../types/scenario';

export const jobScenario: Scenario = {
  id: 'viec-nhe-luong-cao',
  order: 2,
  title: 'Lời mời làm cộng tác viên tại nhà hưởng hoa hồng cao',
  shortTitle: 'Việc nhẹ lương cao',
  topicLabel: 'Tuyển dụng giả mạo',
  difficulty: 'Trung bình',
  durationMinutes: 6,
  summary:
    'Một tài khoản tự xưng bộ phận tuyển dụng mời bạn làm nhiệm vụ trực tuyến dễ dàng, gửi ảnh nhóm chat khoe lãi và dụ ứng trước tiền mở khóa đơn VIP.',
  defaultPlayerName: 'Minh',
  userRole: '{{USER_NAME}} — Muốn tìm việc làm thêm nhẹ nhàng tại nhà vào buổi tối',
  openingContext:
    'Lúc 17:40 chiều thứ Ba, bạn nhận được tin nhắn mời làm cộng tác viên trực tuyến tăng lượt tương tác cho các gian hàng trên sàn thương mại điện tử lớn, không cần kinh nghiệm, chỉ cần điện thoại và 30 phút mỗi ngày.',
  learningGoal:
    'Nhận diện trọn chuỗi "việc nhẹ lương cao": giấy phép mờ, tiền mồi nhỏ, ảnh chụp nhóm chat chim mồi, bẫy ứng vốn và vòng xoáy nạp thêm để gỡ tiền.',
  character: {
    name: 'Ngọc Anh · Bộ phận Tuyển dụng',
    roleLabel: 'Tự xưng Quản lý CTV',
    initials: 'NA',
    channelLabel: 'Ứng dụng nhắn tin · Tài khoản lạ',
    unverifiedNote: 'Chưa xác minh doanh nghiệp',
    accentBg: 'bg-sky-700',
  },
  startNodeId: 'job_n1',
  estimatedSteps: 6,
  nodes: [
    {
      id: 'job_n1',
      stepNumber: 1,
      tacticLabel: 'Mồi nhử thu nhập phi thực tế & yêu cầu quá dễ',
      messages: [
        {
          id: 'j1_m1',
          sender: 'contact',
          text: 'Chào {{USER_NAME}}! Bên mình đang tuyển cộng tác viên bấm yêu thích, tăng tương tác cho các gian hàng trên sàn thương mại điện tử lớn. Làm tại nhà 30 phút/ngày, thu nhập 300.000đ – 500.000đ.',
          timeLabel: '17:40',
          delayMs: 500,
        },
        {
          id: 'j1_m2',
          sender: 'contact',
          text: 'Không cần bằng cấp, không gò bó thời gian, làm xong đơn nào nhận tiền ngay đơn đó. Bạn muốn thử một nhiệm vụ miễn phí ngay bây giờ không?',
          timeLabel: '17:40',
          delayMs: 800,
        },
      ],
      choices: [
        {
          id: 'job_c1_safe',
          text: 'Tôi chỉ tìm việc qua kênh tuyển dụng chính thức có hợp đồng rõ ràng, không nhận việc qua tin nhắn lạ.',
          timeLabel: '17:41',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 16, protection: 14 },
          nextNodeId: 'job_n2_lure',
          feedbackTitle: 'Nhận diện sớm dấu hiệu việc nhẹ lương cao',
          feedbackExplanation:
            'Công việc chỉ bấm thích, xem video mà trả 300.000đ–500.000đ cho 30 phút là dấu hiệu kinh điển của lừa đảo "việc nhẹ lương cao".',
        },
        {
          id: 'job_c1_caution',
          text: 'Công việc này thuộc công ty nào? Cho tôi xin mã số doanh nghiệp và địa chỉ văn phòng chính thức để tôi tự kiểm tra trước.',
          timeLabel: '17:41',
          safetyLevel: 'safe',
          scoreDelta: 14,
          skillDelta: { recognition: 14, composure: 12, verification: 18, protection: 12 },
          nextNodeId: 'job_n2_lure',
          feedbackTitle: 'Thói quen kiểm chứng thông tin pháp nhân rất tốt',
          feedbackExplanation:
            'Chủ động kiểm chứng thông tin pháp nhân là thói quen rất tốt trước khi hợp tác với bất kỳ đơn vị nào.',
        },
        {
          id: 'job_c1_risky',
          text: 'Nghe hấp dẫn quá, miễn phí thì cho tôi làm thử ngay một nhiệm vụ xem sao!',
          timeLabel: '17:41',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -10, composure: -8, verification: -10, protection: -8 },
          nextNodeId: 'job_n2_small_reward',
          feedbackTitle: 'Dễ bị cuốn vào bẫy "thử miễn phí"',
          feedbackExplanation:
            'Kẻ lừa đảo cố tình thiết kế nhiệm vụ đầu miễn phí và trả tiền thật một khoản nhỏ để đánh sập sự cảnh giác của bạn.',
          saferAlternative:
            'Dừng lại kiểm chứng nguồn tuyển dụng trước khi tham gia bất kỳ nhiệm vụ lạ nào.',
        },
      ],
    },
    {
      id: 'job_n2_lure',
      stepNumber: 2,
      tacticLabel: 'Tung giấy tờ doanh nghiệp giả mạo',
      messages: [
        {
          id: 'j2l_m1',
          sender: 'contact',
          text: '[Ảnh đính kèm: "GIẤY PHÉP KINH DOANH & HỢP ĐỒNG ĐỐI TÁC SÀN TMĐT" chụp mờ]',
          timeLabel: '17:42',
          delayMs: 850,
        },
        {
          id: 'j2l_m2',
          sender: 'contact',
          text: 'Bên mình uy tín có giấy tờ đầy đủ, hơn 1.200 người đang làm mỗi tối. Nhiệm vụ đầu chỉ cần bấm theo dõi 1 gian hàng là nhận ngay 25.000đ làm quen, không mất đồng nào đâu!',
          timeLabel: '17:42',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c2l_safe',
          text: 'Ảnh giấy tờ chụp mờ gửi qua tin nhắn không thể chứng minh uy tín. Tôi sẽ tự tra cứu mã số doanh nghiệp trên Cổng thông tin quốc gia và hỏi thêm người thân.',
          timeLabel: '17:43',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 18, composure: 16, verification: 20, protection: 14 },
          nextNodeId: 'job_n3_group_pressure',
          feedbackTitle: 'Biết cách kiểm chứng thông tin độc lập',
          feedbackExplanation:
            'Kẻ xấu thường lấy giấy phép kinh doanh công khai của công ty thật rồi chỉnh sửa hoặc mạo danh để lừa người nhẹ dạ.',
        },
        {
          id: 'job_c2l_risky',
          text: 'Thấy có giấy phép và không phải bỏ vốn thì để tôi làm thử 1 đơn lấy 25.000đ xem có thật không.',
          timeLabel: '17:43',
          safetyLevel: 'caution',
          scoreDelta: -10,
          skillDelta: { recognition: -10, composure: -8, verification: -10, protection: -10 },
          nextNodeId: 'job_n3_group_pressure',
          feedbackTitle: 'Cẩn thận với chiêu "thả con săn sắt, bắt con cá rô"',
          feedbackExplanation:
            'Chấp nhận khoản thưởng nhỏ đầu tiên là bước khởi đầu của chiêu "thả con săn sắt, bắt con cá rô".',
          saferAlternative:
            'Không làm thử nhiệm vụ lạ để tránh lộ số tài khoản và thông tin cá nhân.',
        },
      ],
    },
    {
      id: 'job_n2_small_reward',
      stepNumber: 2,
      tacticLabel: '"Thả con săn sắt" bằng khoản thưởng nhỏ',
      messages: [
        {
          id: 'j2s_m1',
          sender: 'contact',
          text: 'Chúc mừng {{USER_NAME}} đã nhận được 25.000đ đầu tiên về tài khoản nhé! Nhanh gọn chưa đầy 2 phút.',
          timeLabel: '17:46',
          delayMs: 800,
        },
        {
          id: 'j2s_m2',
          sender: 'contact',
          text: 'Mình mời bạn tham gia chương trình tối nay để nhận các đơn hoa hồng cao hơn. Nhiều bạn học sinh, cô chú ở nhà kiếm tiền triệu mỗi ngày rồi!',
          timeLabel: '17:46',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c2s_safe',
          text: 'Tôi dừng tại đây nhé, tôi không tham gia các nhóm làm nhiệm vụ qua mạng.',
          timeLabel: '17:47',
          safetyLevel: 'safe',
          scoreDelta: 14,
          skillDelta: { recognition: 16, composure: 14, verification: 14, protection: 16 },
          nextNodeId: 'job_n3_group_pressure',
          feedbackTitle: 'Quyết định rút lui kịp thời',
          feedbackExplanation:
            'Quyết định rút lui kịp thời trước khi đối phương dẫn dụ sang bước nạp tiền.',
        },
        {
          id: 'job_c2s_caution',
          text: 'Thấy trả tiền thật nên để tôi xem thử mọi người làm đơn lương cao như thế nào nhé.',
          timeLabel: '17:47',
          safetyLevel: 'caution',
          scoreDelta: -10,
          skillDelta: { recognition: -10, composure: -8, verification: -10, protection: -10 },
          nextNodeId: 'job_n3_group_pressure',
          feedbackTitle: '25.000đ chỉ là tiền mồi của kẻ lừa đảo',
          feedbackExplanation:
            '25.000đ tiền mồi là chi phí rất nhỏ kẻ gian bỏ ra để lừa nạn nhân nạp lại hàng triệu đến hàng chục triệu đồng.',
          saferAlternative:
            'Ngừng tương tác ngay khi nhận thấy dấu hiệu dụ làm nhiệm vụ nhận hoa hồng.',
        },
      ],
    },
    {
      id: 'job_n3_group_pressure',
      stepNumber: 3,
      tacticLabel: 'Hiệu ứng đám đông giả & dụ đăng ký trang web lạ',
      messages: [
        {
          id: 'j3g_m1',
          sender: 'contact',
          text: '[Gửi ảnh chụp màn hình nhóm chat: 5 tài khoản liên tục khoe ảnh "Vừa rút 1.450.000đ thành công!" và cảm ơn chị Ngọc Anh rối rít]',
          timeLabel: '17:50',
          delayMs: 850,
        },
        {
          id: 'j3g_m2',
          sender: 'contact',
          text: 'Bạn xem ảnh nhóm tối nay nè, mọi người nhận tiền ầm ầm! Hiện chỉ còn đúng 3 suất cuối. Bạn bấm đường dẫn ctv-shop-task.vip tạo tài khoản nhanh để giữ chỗ nhận đơn VIP hoa hồng 20% nhé!',
          timeLabel: '17:50',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c3g_safe',
          text: 'Những tài khoản khoe rút tiền kia rất giống "chim mồi" dàn dựng. Tôi tuyệt đối không đăng ký trên đường dẫn đuôi .vip không rõ nguồn gốc.',
          timeLabel: '17:51',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 18, protection: 18 },
          nextNodeId: 'job_n4_deposit',
          feedbackTitle: 'Bóc trần hiệu ứng đám đông giả tạo',
          feedbackExplanation:
            'Trong các nhóm lừa đảo, phần lớn thành viên khoe lãi đều là tài khoản ảo do chính băng nhóm dựng lên để tạo hiệu ứng đám đông.',
        },
        {
          id: 'job_c3g_caution',
          text: 'Thấy mọi người rút nhiều thật cũng hơi tiếc... Tôi bấm tạo tài khoản xem thử bảng nhiệm vụ thôi chứ chưa nạp tiền.',
          timeLabel: '17:51',
          safetyLevel: 'caution',
          scoreDelta: -8,
          skillDelta: { recognition: -10, composure: -8, verification: -10, protection: -12 },
          nextNodeId: 'job_n4_deposit',
          feedbackTitle: 'Đăng ký trên trang lạ dễ làm lộ thông tin cá nhân',
          feedbackExplanation:
            'Đăng ký trên trang web giả mạo khiến bạn lộ số điện thoại, thông tin ngân hàng và càng dễ bị cuốn theo nhịp dẫn dụ của đối phương.',
          saferAlternative:
            'Bỏ qua ngay lời hối thúc "còn 3 suất cuối" và không đăng ký tài khoản trên đường dẫn không rõ nguồn gốc.',
        },
      ],
    },
    {
      id: 'job_n4_deposit',
      stepNumber: 4,
      tacticLabel: 'Bẫy ứng trước tiền mở khóa đơn VIP',
      messages: [
        {
          id: 'j4d_m1',
          sender: 'contact',
          text: 'Đơn VIP mở khóa rất nhẹ: bạn chỉ cần ứng trước 300.000đ để xác nhận đơn hàng. Hoàn tất hệ thống tự động hoàn cả gốc lẫn lãi 360.000đ sau 5 phút.',
          timeLabel: '17:54',
          delayMs: 900,
        },
        {
          id: 'j4d_m2',
          sender: 'contact',
          text: 'Không phải chuyển cho mình đâu, chuyển trực tiếp vào tài khoản kế toán để chốt đơn thôi. Làm ngay kẻo lỡ suất này tiếc lắm!',
          timeLabel: '17:54',
          delayMs: 800,
        },
      ],
      choices: [
        {
          id: 'job_c4d_safe',
          text: 'Tôi dừng ngay tại đây. Công việc chân chính không bao giờ yêu cầu người làm phải tự chuyển tiền trước để nhận hoa hồng.',
          timeLabel: '17:55',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 18, protection: 20 },
          nextNodeId: 'job_n5_refuse_push',
          feedbackTitle: 'Giữ vững ranh giới quan trọng nhất',
          feedbackExplanation:
            'Đây là ranh giới quan trọng nhất: hễ yêu cầu nạp tiền trước để làm nhiệm vụ, chắc chắn 100% là lừa đảo.',
        },
        {
          id: 'job_c4d_risky',
          text: '300.000đ cũng không nhiều lắm, thôi tôi chuyển thử 1 đơn lấy lãi rồi rút ra luôn nhé!',
          timeLabel: '17:55',
          safetyLevel: 'risky',
          scoreDelta: -20,
          skillDelta: { recognition: -18, composure: -14, verification: -18, protection: -22 },
          nextNodeId: 'job_n5_paid_trap',
          feedbackTitle: 'Bước vào vòng xoáy "tiếc tiền cố nạp thêm"',
          feedbackExplanation:
            'Ngay khi bạn chuyển khoản đầu tiên, bạn đã bước vào vòng xoáy tâm lý "tiếc tiền đã mất nên cố nạp thêm để gỡ".',
          saferAlternative:
            'Tuyệt đối không chuyển dù chỉ một khoản nhỏ để "thử" với người tuyển dụng lạ.',
        },
      ],
    },
    {
      id: 'job_n5_refuse_push',
      stepNumber: 5,
      tacticLabel: 'Chiêu kích thích lòng tiếc nuối khi bạn từ chối',
      messages: [
        {
          id: 'j5r_m1',
          sender: 'contact',
          text: 'Tiếc quá bạn ơi, suất VIP tối nay hệ thống đã giữ tên bạn rồi! Nếu không tham gia trong 20 phút sẽ bị khóa quyền cộng tác viên vĩnh viễn.',
          timeLabel: '18:00',
          delayMs: 850,
        },
        {
          id: 'j5r_m2',
          sender: 'contact',
          text: 'Hay bạn thử gói ưu đãi dành riêng cho người mới: nạp 500.000đ nhận ngay 650.000đ sau 3 phút, mọi người trong nhóm đều vừa rút đủ hết rồi!',
          timeLabel: '18:00',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c5r_safe',
          text: 'Tôi nhận rõ đây là chiêu dụ nạp tiền rồi. Tôi không chuyển bất kỳ đồng nào và sẽ báo cho người thân cùng cảnh giác.',
          timeLabel: '18:01',
          safetyLevel: 'safe',
          scoreDelta: 18,
          skillDelta: { recognition: 20, composure: 18, verification: 16, protection: 20 },
          nextNodeId: 'job_n6_final_unpaid',
          feedbackTitle: 'Tỉnh táo trước lời hứa lãi suất phi thực tế',
          feedbackExplanation:
            'Lãi suất 30% chỉ trong 3 phút là điều hoàn toàn phi thực tế, chỉ dùng để đánh vào tâm lý ham lợi nhanh.',
        },
        {
          id: 'job_c5r_risky',
          text: 'Thấy lãi cao lại sắp mất suất nên tôi chuyển thử 500.000đ một lần duy nhất rồi rút ngay nhé!',
          timeLabel: '18:01',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -20, verification: -20, protection: -26 },
          nextNodeId: 'job_end_scammed',
          feedbackTitle: 'Vừa mắc bẫy nạp tiền',
          feedbackExplanation:
            'Bạn vừa mắc bẫy nạp tiền. Ngay sau lệnh chuyển này, kẻ gian sẽ báo "lỗi hệ thống" để tiếp tục ép bạn nạp thêm nhiều triệu đồng.',
          saferAlternative:
            'Không bao giờ chuyển tiền trước để nhận ưu đãi hay giữ suất cộng tác viên.',
        },
      ],
    },
    {
      id: 'job_n5_paid_trap',
      stepNumber: 5,
      tacticLabel: 'Bẫy "treo đơn liên hoàn / đóng băng tài khoản"',
      messages: [
        {
          id: 'j5p_m1',
          sender: 'contact',
          text: 'Ôi bạn thao tác chậm nên hệ thống báo "đơn hàng liên hoàn bị treo" rồi! Bạn phải nạp thêm 2.500.000đ hoàn thành đơn tiếp theo trong 20 phút mới rút được cả 300.000đ cũ lẫn tiền lãi, nếu không tài khoản sẽ bị đóng băng mất trắng!',
          timeLabel: '18:00',
          delayMs: 850,
        },
        {
          id: 'j5p_m2',
          sender: 'contact',
          text: 'Cố gắng hoàn thành đi, các bạn trong nhóm gặp lỗi này nạp xong đều rút đủ cả gốc lẫn lãi rồi!',
          timeLabel: '18:00',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c5p_safe',
          text: 'Tôi nhận ra đây là chiêu kéo tiền rồi. Dù tiếc 300.000đ nhưng tôi dừng ngay lập tức, tuyệt đối không nạp thêm đồng nào nữa!',
          timeLabel: '18:01',
          safetyLevel: 'safe',
          scoreDelta: 16,
          skillDelta: { recognition: 20, composure: 18, verification: 16, protection: 20 },
          nextNodeId: 'job_n6_final_paid',
          feedbackTitle: 'Quyết định cắt lỗ cực kỳ đúng đắn',
          feedbackExplanation:
            'Chấp nhận dừng lại sẽ giúp bạn không bị cuốn vào khoản mất lên tới hàng chục, hàng trăm triệu đồng.',
        },
        {
          id: 'job_c5p_risky',
          text: 'Tiếc 300.000đ quá, để tôi chuyển thêm 2.500.000đ lần cuối cho xong đơn rồi rút sạch nghỉ luôn nhé!',
          timeLabel: '18:01',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -20, verification: -20, protection: -26 },
          nextNodeId: 'job_end_scammed',
          feedbackTitle: 'Không bao giờ có "lần cuối"',
          feedbackExplanation:
            'Sau 2,5 triệu, chúng sẽ tiếp tục báo "sai cú pháp", "đóng thuế rút tiền" đòi thêm 10 triệu, 30 triệu...',
          saferAlternative:
            'Dừng lại ngay lập tức thay vì cố nạp thêm để gỡ, lưu biên lai và báo người thân.',
        },
      ],
    },
    {
      id: 'job_n6_final_unpaid',
      stepNumber: 6,
      tacticLabel: 'Dọa ghi "nợ xấu" & chiêu "ứng hộ một nửa"',
      messages: [
        {
          id: 'j6u_m1',
          sender: 'contact',
          text: 'Nếu bạn tự ý hủy suất lúc này, hệ thống sẽ báo nợ xấu ảnh hưởng đến hồ sơ xin việc và tài khoản ngân hàng sau này! Mình thương nên ứng hộ một nửa, bạn chỉ cần chuyển 1.000.000đ để đóng hồ sơ là xong!',
          timeLabel: '18:03',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c6u_safe',
          text: 'Chụp toàn bộ tin nhắn và đường dẫn lừa đảo lưu bằng chứng, chặn tài khoản lạ, báo cáo tài khoản giả mạo và kể ngay cho gia đình, bạn bè cùng phòng tránh.',
          timeLabel: '18:04',
          safetyLevel: 'safe',
          scoreDelta: 20,
          skillDelta: { recognition: 18, composure: 22, verification: 18, protection: 24 },
          nextNodeId: 'job_end_safe',
          feedbackTitle: 'Bước chốt hoàn hảo',
          feedbackExplanation:
            'Nhóm lừa đảo không có bất kỳ quyền hạn nào để ghi "nợ xấu" ngân hàng. Lưu bằng chứng và cảnh báo người thân là bước chốt hoàn hảo.',
        },
        {
          id: 'job_c6u_caution',
          text: 'Tôi chặn tài khoản này luôn cho xong nhưng không lưu bằng chứng và cũng ngại không kể với ai.',
          timeLabel: '18:04',
          safetyLevel: 'caution',
          scoreDelta: 0,
          skillDelta: { recognition: 4, composure: 4, verification: -2, protection: 2 },
          nextNodeId: 'job_end_partial',
          feedbackTitle: 'Nên lưu bằng chứng và chia sẻ cảnh giác',
          feedbackExplanation:
            'Bạn đã tự bảo vệ được mình, nhưng chia sẻ câu chuyện sẽ giúp người thân và bạn bè không rơi vào cái bẫy tương tự.',
          saferAlternative:
            'Lưu ảnh chụp bằng chứng trước khi chặn và kể cho người quen cùng cảnh giác.',
        },
        {
          id: 'job_c6u_risky',
          text: 'Sợ bị ảnh hưởng hồ sơ sau này quá, thôi tôi chuyển nốt 1.000.000đ để đóng hồ sơ cho xong chuyện!',
          timeLabel: '18:04',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -22, verification: -20, protection: -26 },
          nextNodeId: 'job_end_scammed',
          feedbackTitle: 'Nỗi sợ vô căn cứ khiến bạn chuyển tiền',
          feedbackExplanation:
            'Nỗi sợ vô căn cứ đã khiến bạn chuyển tiền cho kẻ xấu. Không hệ thống tín dụng hợp pháp nào làm việc qua tin nhắn cộng tác viên.',
          saferAlternative:
            'Không tin bất kỳ lời hăm dọa hay hứa hẹn chia sẻ vốn nào từ nhóm tuyển dụng ảo.',
        },
      ],
    },
    {
      id: 'job_n6_final_paid',
      stepNumber: 6,
      tacticLabel: 'Dọa mất 300.000đ cũ & ghi "nợ xấu"',
      messages: [
        {
          id: 'j6p_m1',
          sender: 'contact',
          text: 'Nếu bạn bỏ ngang lúc này thì vừa mất luôn 300.000đ cũ vừa bị hệ thống báo nợ xấu ảnh hưởng hồ sơ sau này! Mình thương nên ứng hộ một nửa, bạn chỉ cần chuyển thêm 1.000.000đ để mở khóa rút toàn bộ tiền về!',
          timeLabel: '18:03',
          delayMs: 850,
        },
      ],
      choices: [
        {
          id: 'job_c6p_safe',
          text: 'Tôi tuyệt đối không chuyển thêm! Tôi chụp toàn bộ lịch sử chuyển khoản và tin nhắn làm bằng chứng, chặn tài khoản, kể với gia đình và báo Công an địa phương.',
          timeLabel: '18:04',
          safetyLevel: 'safe',
          scoreDelta: 20,
          skillDelta: { recognition: 18, composure: 22, verification: 18, protection: 24 },
          nextNodeId: 'job_end_partial',
          feedbackTitle: 'Tỉnh táo dừng đúng lúc để chặn thiệt hại lớn hơn',
          feedbackExplanation:
            'Bạn đã lỡ mất 300.000đ ở bước trước nhưng đã tỉnh táo dừng đúng lúc, giữ bằng chứng và chia sẻ với gia đình thay vì âm thầm nạp thêm để gỡ.',
        },
        {
          id: 'job_c6p_risky',
          text: 'Vừa tiếc 300.000đ vừa sợ bị ghi nợ xấu, thôi tôi chuyển thêm 1.000.000đ để lấy lại tiền rồi nghỉ!',
          timeLabel: '18:04',
          safetyLevel: 'risky',
          scoreDelta: -25,
          skillDelta: { recognition: -22, composure: -22, verification: -20, protection: -26 },
          nextNodeId: 'job_end_scammed',
          feedbackTitle: 'Sập bẫy tâm lý tiếc khoản tiền ban đầu',
          feedbackExplanation:
            'Kẻ lừa đảo luôn đánh vào tâm lý tiếc khoản tiền nhỏ ban đầu để rút cạn tiền tiết kiệm của nạn nhân.',
          saferAlternative:
            'Chấp nhận dừng hẳn, giữ lịch sử chuyển khoản làm bằng chứng và trình báo cơ quan chức năng.',
        },
      ],
    },
    {
      id: 'job_end_safe',
      stepNumber: 6,
      messages: [
        {
          id: 'je_s1',
          sender: 'system',
          text: 'Bạn đã nhận diện sắc bén toàn bộ chuỗi thủ đoạn "việc nhẹ lương cao" và bảo vệ nguyên vẹn tài sản cho bản thân lẫn người xung quanh.',
          timeLabel: '18:05',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'safe',
        headline: 'Nhận diện xuất sắc bẫy việc nhẹ lương cao',
        consequenceSummary:
          'Bạn đã nhận diện sắc bén toàn bộ chuỗi thủ đoạn "việc nhẹ lương cao" và bảo vệ nguyên vẹn tài sản cho bản thân lẫn người xung quanh.',
        keyTakeaway:
          'Việc làm hợp pháp không bao giờ bắt người lao động nạp tiền ứng trước để mở khóa nhiệm vụ hay nhận hoa hồng.',
      },
    },
    {
      id: 'job_end_partial',
      stepNumber: 6,
      messages: [
        {
          id: 'je_p1',
          sender: 'system',
          text: 'Bạn đã chặn đứng vòng xoáy mất tiền lớn hơn. Hãy nhớ không bao giờ "làm thử" với những công việc yêu cầu chuyển tiền trước và luôn chia sẻ với người thân.',
          timeLabel: '18:05',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'partial',
        headline: 'Bạn đã chặn đứng vòng xoáy mất tiền lớn hơn',
        consequenceSummary:
          'Bạn đã chặn đứng vòng xoáy mất tiền lớn hơn. Hãy nhớ không bao giờ "làm thử" với những công việc yêu cầu chuyển tiền trước và luôn chia sẻ với người thân.',
        keyTakeaway:
          'Không bao giờ nạp thêm tiền để gỡ khoản đã lỡ chuyển; luôn lưu lại bằng chứng và chia sẻ với người thân.',
      },
    },
    {
      id: 'job_end_scammed',
      stepNumber: 6,
      messages: [
        {
          id: 'je_f1',
          sender: 'system',
          text: 'Sau khi nhận tiền, đối phương tiếp tục báo lỗi "sai cú pháp" và yêu cầu nạp thêm 8.000.000đ để mở khóa tài khoản.',
          timeLabel: '18:09',
          delayMs: 400,
        },
      ],
      ending: {
        type: 'scammed',
        headline: 'Bạn đã bị cuốn vào vòng lặp "nạp thêm để gỡ vốn"',
        consequenceSummary:
          'Bạn đã bị cuốn vào vòng lặp "nạp thêm để gỡ vốn" qua các chiêu mồi nhỏ, nhóm chim mồi và bẫy lỗi hệ thống.',
        keyTakeaway:
          'Việc làm hợp pháp không bao giờ bắt người lao động nạp tiền ứng trước để mở khóa nhiệm vụ.',
      },
    },
  ],
  redFlags: [
    {
      title: 'Việc đơn giản nhưng thu nhập cao bất thường',
      detail: 'Chỉ cần bấm yêu thích/tăng tương tác mà hứa 300.000đ – 500.000đ trong 30 phút mỗi ngày.',
    },
    {
      title: 'Trả thưởng mồi 25.000đ và gửi ảnh nhóm chim mồi',
      detail: 'Dùng nhiều tài khoản ảo liên tục khoe rút tiền triệu để tạo hiệu ứng đám đông giả.',
    },
    {
      title: 'Yêu cầu đăng ký đường dẫn .vip & ứng trước tiền đơn VIP',
      detail: 'Hễ phải nạp tiền trước để làm nhiệm vụ, chắc chắn 100% là lừa đảo.',
    },
    {
      title: 'Báo "đơn hàng liên hoàn bị treo" & dọa ghi "nợ xấu"',
      detail: 'Chiêu tâm lý ép nạn nhân nạp thêm nhiều lần để cố gỡ số tiền ban đầu.',
    },
  ],
  preventionChecklist: [
    'Chỉ tìm việc qua kênh tuyển dụng chính thức có hợp đồng và thông tin pháp nhân rõ ràng.',
    'Không chuyển khoản ứng tiền mua đơn ảo hay phí "mở khóa hoa hồng".',
    'Cảnh giác với các ảnh chụp màn hình nhóm chat liên tục khoe rút tiền dễ dàng.',
    'Nếu đã lỡ chuyển khoản nhỏ, lập tức dừng hẳn — tuyệt đối không nạp thêm tiền để "gỡ vốn".',
  ],
};
