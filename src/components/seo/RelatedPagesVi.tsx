import { IntentLink as Link } from '@/components/layout/IntentLink'

// Vietnamese pages used to end with a grid of 31 English pages, so most /vi pages had no link
// from any other page's content (SEO crawl, Dec 2026). Keep this list in step with /vi.
const GROUPS: { title: string; pages: [href: string, label: string][] }[] = [
  { title: 'Đồng hồ học bài', pages: [
    ['/vi/dong-ho-lofi-hoc-bai', 'Đồng hồ học bài lofi'],
    ['/vi/dong-ho-pomodoro-cute', 'Đồng hồ Pomodoro cute'],
    ['/vi/dong-ho-pomodoro', 'Đồng hồ Pomodoro online'],
    ['/vi/dong-ho-dem-nguoc', 'Đồng hồ đếm ngược có nhạc'],
    ['/vi/dong-ho-lofi-pomodoro', 'Lofi Pomodoro'],
    ['/vi/dong-ho-tap-trung-am-thanh', 'Đồng hồ tập trung có âm thanh'],
    ['/vi/theo-doi-chuoi-pomodoro', 'Theo dõi chuỗi Pomodoro'],
    ['/vi/bang-thong-ke-hoc-tap', 'Bảng thống kê học tập'],
    ['/vi/gioi-thieu-bang-thong-ke', 'Giới thiệu bảng thống kê'],
  ] },
  { title: 'Phòng học', pages: [
    ['/vi/phong-hoc-online', 'Phòng học online'],
    ['/vi/hoc-cung-nhau-online', 'Study with me, học cùng nhau'],
    ['/vi/phong-hoc-anime', 'Phòng học anime'],
    ['/vi/phong-hoc-ao', 'Phòng học ảo'],
    ['/vi/website-hoc-bai-mien-phi', 'Website học bài miễn phí'],
    ['/vi/khong-gian-tap-trung', 'Không gian tập trung'],
    ['/vi/khong-gian-deep-work', 'Không gian deep work'],
    ['/vi/phong-tap-trung-adhd', 'Phòng tập trung cho người ADHD'],
    ['/vi/phong-hoc-lap-trinh', 'Phòng lập trình'],
  ] },
  { title: 'Âm thanh nền', pages: [
    ['/vi/tieng-mua-hoc-bai', 'Tiếng mưa học bài'],
    ['/vi/am-thanh-trang-tap-trung', 'Tiếng ồn trắng học bài'],
    ['/vi/tieng-on-nau', 'Tiếng ồn nâu'],
    ['/vi/am-thanh-quan-cafe', 'Âm thanh quán cà phê'],
    ['/vi/am-thanh-lo-suoi', 'Âm thanh lò sưởi'],
    ['/vi/am-thanh-mua-bao', 'Âm thanh mưa bão'],
    ['/vi/am-thanh-rung', 'Âm thanh rừng'],
    ['/vi/am-thanh-nen', 'Bộ trộn âm thanh nền'],
  ] },
  { title: 'Nhạc và tiện ích', pages: [
    ['/vi/nhac-lofi-hoc-bai', 'Nhạc lofi học bài'],
    ['/vi/nhac-hoc-bai', 'Nhạc học bài'],
    ['/vi/nhac-tap-trung', 'Nhạc tập trung'],
    ['/vi/nhac-lap-trinh', 'Nhạc lập trình'],
    ['/vi/widget-notion', 'Widget lofi cho Notion'],
    ['/vi/widget-pomodoro-notion', 'Widget Pomodoro cho Notion'],
    ['/vi/ve-nha', 'Về nhà: thư giãn buổi tối'],
    ['/vi/dieu-tot-van-den', 'Điều tốt vẫn đến'],
  ] },
]

export function RelatedPagesVi({ current }: { current: string }) {
  return (
    <nav aria-labelledby="vi-related" className="mt-16 border-t border-white/10 pt-12">
      <h2 id="vi-related" className="mb-6 text-center text-xl font-bold text-white">Xem thêm trên LofiSpace</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map(g => (
          <div key={g.title}>
            <h3 className="mb-2 text-sm font-semibold text-white/80">{g.title}</h3>
            <ul className="text-sm text-white/55">
              {g.pages.filter(([href]) => href !== current).map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-block py-1.5 transition-colors hover:text-violet-300">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
