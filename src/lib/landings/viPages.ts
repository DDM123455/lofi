import type { LocalLanding } from './types'

type Page = Omit<LocalLanding, 'kind'>

export const VI_CUTE: Page = {
  path: '/vi/dong-ho-pomodoro-cute',
  metaTitle: 'Đồng Hồ Pomodoro Cute, Anime: Học Bài Cùng Mèo Nhỏ',
  metaDesc: 'Đồng hồ Pomodoro cute chạy ngay trên web: chú mèo đọc sách khi bạn học, ngủ khi bạn nghỉ. Có nền anime, tiếng mưa và nhạc lofi. Miễn phí, không cần đăng ký.',
  crumb: 'Đồng hồ Pomodoro cute',
  h1: 'Đồng Hồ Pomodoro Cute',
  tagline: 'Bạn học thì mèo đọc sách. Bạn nghỉ thì mèo ngủ.',
  intro: 'Bấm Bắt đầu, chú mèo mở sách ra đọc cùng bạn. Hết 25 phút chuông reo nhẹ, mèo nhảy lên mừng rồi ngủ suốt 5 phút giải lao. Bên dưới vẻ dễ thương vẫn là một đồng hồ Pomodoro đủ chức năng: chọn 25, 45 hoặc 50 phút, nghỉ dài sau 4 hiệp và lưu lại hôm nay bạn đã học gì.',
  sections: [
    {
      h2: 'Vì sao đồng hồ dễ thương lại dễ dùng lâu',
      body: [
        'Ngồi vào bàn là đoạn khó nhất. Một trang có chú mèo đang đợi thì dễ mở hơn một con số đếm ngược trơ trọi, mà đã mở ra rồi thì nút Bắt đầu ở ngay đó.',
        'Mèo cũng không trách ai. Bạn tạm dừng thì nó chờ, bỏ một hiệp thì nó vẫn học tiếp với bạn ở hiệp sau. Hôm nào mệt, chỉ xong một hiệp cũng là đã học được 25 phút.',
      ],
    },
    {
      h2: 'Thích anime thì đổi nền',
      body: [
        'Phần Khung cảnh có ban công lúc chạng vạng với đèn lồng, phòng ngủ lofi ban đêm, góc học bài và biển đêm. Nền đứng yên và đủ tối để số giờ luôn dễ đọc.',
        'Bạn có thể học kiểu Animedoro: chọn 45 hoặc 50 phút tập trung, sau đó xem một tập anime khoảng 20 phút thay cho giờ nghỉ. Nhớ bật tab Đếm ngược 15 hoặc 30 phút cho giờ nghỉ, vì “thêm một tập nữa” là cách buổi tối biến mất.',
      ],
    },
    {
      h2: 'Mẹo cho mùa thi',
      body: [
        'Viết môn và phần cụ thể vào ô “Bạn đang học gì?”, ví dụ “Hoá: este, bài 1–10”. Mỗi hiệp xong sẽ hiện trong danh sách Hôm nay, tối nhìn lại là biết môn nào đang bị bỏ quên.',
        'Bắt đầu bằng môn bạn ngại nhất, khi đầu óc còn tỉnh. Sau 4 hiệp đồng hồ sẽ cho nghỉ 15 phút: đứng dậy, uống nước, đừng mở điện thoại nằm lướt.',
        'Muốn để đồng hồ trên iPad cạnh sách thì bấm Toàn màn hình và tắt chế độ tự khoá màn hình.',
      ],
    },
  ],
  stepsTitle: 'Cách dùng',
  steps: [
    { title: 'Ghi việc cần học', desc: 'Một việc nhỏ, làm được trong 25 phút.' },
    { title: 'Bấm Bắt đầu', desc: 'Úp điện thoại xuống. Mèo đã đọc rồi.' },
    { title: 'Nghỉ cho đàng hoàng', desc: 'Chuông reo thì rời màn hình 5 phút rồi quay lại.' },
  ],
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'Đồng hồ có mất phí hay cần tải app không?', a: 'Không. Đây là một trang web miễn phí, mở lên là dùng, không cần tài khoản. Trên điện thoại bạn có thể thêm trang vào màn hình chính từ menu trình duyệt.' },
    { q: 'Chuyển sang tab khác chuông có reo không?', a: 'Trên máy tính thì có. Trên điện thoại, khi khoá màn hình trình duyệt có thể bị tạm dừng, nên hãy để màn hình sáng.' },
    { q: 'Có bấm giờ học kiểu đếm lên không?', a: 'Có. Chọn tab Bấm giờ, học xong bấm Tạm dừng rồi Lưu vào nhật ký.' },
    { q: 'Danh sách buổi học lưu ở đâu?', a: 'Chỉ trong trình duyệt của bạn và làm mới mỗi ngày. Chúng tôi không nhận dữ liệu này.' },
  ],
  closing: 'Mèo để sẵn chỗ cho bạn rồi.',
  cta: 'Mở phòng học đầy đủ',
}

export const VI_COUNTDOWN: Page = {
  path: '/vi/dong-ho-dem-nguoc',
  metaTitle: 'Đồng Hồ Đếm Ngược Online Có Nhạc Chill, Có Chuông Báo',
  metaDesc: 'Đồng hồ đếm ngược online 15, 30, 45 phút, 1 tiếng, 2 tiếng có chuông báo. Bật kèm tiếng mưa hoặc nhạc lofi chill để học bài. Miễn phí, xem toàn màn hình.',
  crumb: 'Đồng hồ đếm ngược',
  h1: 'Đồng Hồ Đếm Ngược Có Nhạc Chill',
  tagline: '15 phút, 1 tiếng hay 2 tiếng. Hết giờ có chuông.',
  intro: 'Chọn thời gian, bấm Bắt đầu, bật thêm tiếng mưa hoặc nhạc lofi nếu thích. Đồng hồ đếm theo giờ thật của máy nên mở tab khác vẫn đúng, và chuông vẫn reo khi hết giờ.',
  sections: [
    {
      h2: 'Đếm ngược 1 tiếng để học, đếm ngược 90 phút để luyện đề',
      body: [
        'Làm đề thử mà không bấm giờ thì gần như chỉ là làm bài tập. Đặt đúng thời gian của môn thi, cất điện thoại, làm một mạch đến khi chuông reo. Vài lần như vậy bạn sẽ quen cảm giác “còn 20 phút” trông như thế nào.',
        'Với bài học thường ngày, 45 phút đến 1 tiếng là vừa cho Toán, Lý hoặc viết văn. Học từ vựng hay công thức thì 15 đến 30 phút là đủ, ngắn mà đều hơn dài mà chán.',
      ],
    },
    {
      h2: 'Chọn nhạc nền thế nào để không xao nhãng',
      body: [
        'Tiếng mưa, tiếng quán cà phê và lò sưởi được tạo ngay trong trình duyệt nên bật là có, không bị khựng giữa chừng. Chúng hợp với lúc đọc và ghi nhớ vì không có lời.',
        'Nút Nhạc lofi mở một luồng phát trực tiếp trên YouTube, hợp khi làm bài tập quen tay. Nếu bạn thấy mình đang nghe nhạc nhiều hơn đang học, tắt nhạc và để lại tiếng mưa.',
      ],
    },
    {
      h2: 'Dùng cho lớp học, họp nhóm, nấu ăn',
      body: [
        'Bấm Toàn màn hình rồi chiếu lên là cả lớp hay cả nhóm cùng thấy thời gian còn lại. Chữ số to, nền tối, nhìn từ cuối phòng vẫn rõ.',
        'Cần một mốc rất cụ thể như 7 phút hay 12 phút? Các trang hẹn giờ theo phút của LofiSpace có sẵn từ 1 đến 120 phút, chỉnh thêm bớt từng phút và chọn được kiểu chuông.',
      ],
    },
  ],
  stepsTitle: 'Ba bước là xong',
  steps: [
    { title: 'Chọn thời gian', desc: '15, 30, 45, 60, 90 hoặc 120 phút.' },
    { title: 'Bật âm thanh', desc: 'Mưa, quán cà phê, lò sưởi hoặc nhạc lofi.' },
    { title: 'Bấm Bắt đầu', desc: 'Hết giờ chuông reo đến khi bạn tắt.' },
  ],
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'Đồng hồ có chạy đúng khi tôi mở tab khác không?', a: 'Có. Thời gian còn lại được tính từ giờ của máy, không phải đếm từng giây, nên không bị chậm.' },
    { q: 'Tôi có thể tạm dừng không?', a: 'Có. Bấm Tạm dừng rồi Tiếp tục, hoặc Đặt lại để đếm từ đầu.' },
    { q: 'Đồng hồ có đếm ngược tới một ngày như kỳ thi không?', a: 'Không. Trang này đếm tối đa 2 tiếng cho một buổi học. Để theo dõi nhiều phiên trong ngày, hãy ghi tên môn học trước khi bấm Bắt đầu.' },
    { q: 'Có dùng được trên điện thoại không?', a: 'Có. Bạn nên để màn hình sáng, vì một số điện thoại tạm dừng trình duyệt khi khoá máy.' },
  ],
  closing: 'Chọn một mốc thời gian và bắt đầu thôi.',
  cta: 'Mở phòng học đầy đủ',
}
