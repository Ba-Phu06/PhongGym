export const SPACES = [
  {
    id: 'strength',
    label: 'Khu tạ tự do',
    title: 'Khoảng sàn rộng rãi cho từng bài tập nặng',
    description:
      'Mỗi khung squat và ghế tập được bố trí cách nhau tối thiểu hai mét rưỡi. Bạn không cần xin tập ghép hay lo va chạm khi di chuyển giữa các hiệp.',
    details: [
      'Tạ đơn hiệu chuẩn độ chính xác cao từ 2 kg đến 45 kg',
      'Sàn cao su đá tiêu âm dày 30 mm, sạch bụi và không ám mùi cao su',
      'Kệ khăn bông riêng và dung dịch lau tay cầm hữu cơ tại từng trụ tập',
    ],
    image: './assets/images/space-strength.jpg',
    alt: 'Khu vực tạ tự do thoáng rộng với sàn đá tối màu và ánh sáng tự nhiên tại Lặng Đà Nẵng',
  },
  {
    id: 'private-suite',
    label: 'Phòng tập riêng 1:1',
    title: 'Không gian khép kín cho buổi tập tập trung tuyệt đối',
    description:
      'Hai phòng tập tách biệt hoàn toàn bằng cửa kính sọc mờ và trần gỗ tiêu âm. Phù hợp khi bạn muốn tập một mình hoặc đồng hành riêng cùng huấn luyện viên.',
    details: [
      'Trang bị giàn cáp đa năng, ghế đa góc, tạ tay và thảm kéo giãn riêng',
      'Tự chọn nhiệt độ điều hòa và danh sách nhạc nhẹ trong phòng',
      'Đặt giữ phòng trực tiếp trên lịch hội viên không phát sinh phụ phí cho hạng 1:1',
    ],
    image: './assets/images/space-private-suite.jpg',
    alt: 'Phòng tập khép kín 1:1 với tường đá sáng màu, trần gỗ tiêu âm và giàn cáp tối giản',
  },
  {
    id: 'recovery',
    label: 'Khu phục hồi',
    title: 'Phòng xông khô, bể ngâm lạnh và buồng tắm cá nhân',
    description:
      'Kết thúc buổi tập mà không phải chờ buồng tắm hay dùng chung bồn rửa. Mọi phòng tắm đều khép kín hoàn toàn và được dọn khô ngay sau mỗi lượt dùng.',
    details: [
      'Phòng xông hơi gỗ tuyết tùng duy trì nhiệt độ ổn định 82 độ C',
      'Bể ngâm nước lạnh đá bazan giữ nhiệt độ 10 độ C, lọc tuần hoàn liên tục',
      'Sữa tắm tinh dầu tự nhiên, máy sấy êm và khăn bông trắng dệt dày thay mới từng lượt',
    ],
    image: './assets/images/space-recovery.jpg',
    alt: 'Khu phục hồi với phòng xông hơi gỗ tuyết tùng, bể ngâm lạnh đá bazan và khăn bông sạch',
  },
  {
    id: 'cardio',
    label: 'Góc cardio hướng xanh',
    title: 'Nhịp chạy êm ái nhìn ra mảng xanh ven biển Mỹ An',
    description:
      'Đặt sát hệ cửa kính cao chạm trần đón ánh sáng sớm tự nhiên. Máy chạy bộ cơ cong không dùng động cơ giúp hạn chế tối đa tiếng ồn cơ học.',
    details: [
      'Máy chạy bộ không động cơ phản hồi tự nhiên theo sải chân',
      'Máy chèo thuyền nước khung gỗ sồi với nhịp chuyển động êm và đều',
      'Luồng khí tươi lọc bụi mịn PM2.5 thổi đều, giữ nhiệt độ mát dịu 22 độ C',
    ],
    image: './assets/images/space-cardio.jpg',
    alt: 'Góc máy chạy bộ và máy chèo thuyền hướng ra cửa kính lớn nhìn ra mảng cây xanh tại Đà Nẵng',
  },
];

export const SCHEDULE_WINDOWS = {
  morning: {
    label: 'Buổi sáng',
    range: '05:30 đến 11:00',
    slots: [
      { time: '05:30 đến 07:00', booked: 5, max: 12, note: 'Ánh sáng sớm dịu, nhịp tập yên tĩnh' },
      { time: '07:00 đến 08:30', booked: 8, max: 12, note: 'Khung giờ tập trước giờ làm, còn suất thoáng' },
      { time: '08:30 đến 10:00', booked: 4, max: 12, note: 'Rất thưa người, thuận tiện dùng khu phục hồi' },
      { time: '10:00 đến 11:00', booked: 3, max: 12, note: 'Yên tĩnh gần như toàn bộ mặt sàn' },
    ],
  },
  midday: {
    label: 'Buổi trưa',
    range: '11:00 đến 15:30',
    slots: [
      { time: '11:00 đến 12:30', booked: 3, max: 12, note: 'Phù hợp tập nhanh giữa ngày và tắm sạch trở lại văn phòng' },
      { time: '12:30 đến 14:00', booked: 2, max: 12, note: 'Khung giờ tĩnh lặng nhất trong ngày' },
      { time: '14:00 đến 15:30', booked: 4, max: 12, note: 'Vừa hoàn tất đợt khử khuẩn giữa ca lúc 13:45' },
    ],
  },
  evening: {
    label: 'Buổi chiều tối',
    range: '15:30 đến 21:30',
    slots: [
      { time: '15:30 đến 17:00', booked: 6, max: 12, note: 'Nhịp tập nhẹ trước giờ tan tầm' },
      { time: '17:00 đến 18:30', booked: 10, max: 12, note: 'Khung giờ cao điểm, luôn khóa ở mức 12 người' },
      { time: '18:30 đến 20:00', booked: 8, max: 12, note: 'Không gian thoáng đều, đầy đủ khăn và phòng tắm riêng' },
      { time: '20:00 đến 21:30', booked: 4, max: 12, note: 'Ánh đèn ấm dịu, thích hợp tập phục hồi và xông khô' },
    ],
  },
};

export const MEMBERSHIP_TIERS = [
  {
    id: 'off-peak',
    name: 'Khung giờ tĩnh',
    monthly: '1.800.000đ',
    quarterly: '1.530.000đ',
    summary: 'Tập luyện mỗi ngày từ 09:00 đến 15:30 trong không gian thưa người nhất.',
    features: [
      'Sử dụng đầy đủ khu tạ tự do và góc cardio hướng xanh',
      'Buồng tắm riêng tư, tủ khóa sinh trắc học và khăn bông mỗi buổi',
      'Miễn phí gửi ô tô và xe máy tại hầm có mái che',
    ],
  },
  {
    id: 'all-access',
    name: 'Toàn thời gian',
    monthly: '2.900.000đ',
    quarterly: '2.465.000đ',
    summary: 'Ra vào linh hoạt từ 05:30 đến 21:30 mỗi ngày kèm trọn gói khu phục hồi.',
    features: [
      'Toàn quyền đặt trước mọi khung giờ trong ngày',
      'Sử dụng không giới hạn phòng xông khô gỗ tuyết tùng và bể ngâm lạnh',
      'Hai buổi đánh giá thể trạng và thiết kế giáo án cá nhân mỗi quý',
    ],
  },
  {
    id: 'private-suite',
    name: 'Phòng riêng 1:1',
    monthly: '6.500.000đ',
    quarterly: '5.525.000đ',
    summary: 'Ưu tiên đặt phòng tập khép kín cùng tám buổi kèm riêng mỗi tháng.',
    features: [
      'Toàn bộ đặc quyền của hạng Toàn thời gian và khu phục hồi',
      'Đặt trước phòng tập kín 1:1 không phát sinh chi phí thuê phòng',
      'Tủ đồ cá nhân cố định và dịch vụ giặt ủi trang phục tập trong ngày',
    ],
  },
];
