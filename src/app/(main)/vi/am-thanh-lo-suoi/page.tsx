import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPagesVi } from '@/components/seo/RelatedPagesVi'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Âm Thanh Lò Sưởi Miễn Phí: Ấm Cúng Cho Học Tập & Thư Giãn' },
  description:
    'Nghe âm thanh lò sưởi miễn phí — tiếng lửa nổ lách tách ấm áp cho học tập và thư giãn. Kết hợp nhạc lofi. Không cần đăng ký.',
  keywords: [
    'âm thanh lò sưởi', 'tiếng lửa nổ lách tách', 'âm thanh lửa trại ấm cúng',
    'fireplace sounds tiếng việt', 'âm thanh lò sưởi học bài', 'tiếng lửa cháy thư giãn',
    'âm thanh lò sưởi miễn phí', 'âm thanh mùa đông ấm cúng',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi',
    languages: {
      en: 'https://www.focusworkspace.app/fireplace-sounds',
      vi: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi',
      'x-default': 'https://www.focusworkspace.app/fireplace-sounds',
    },
  },
  openGraph: {
    // No route-level image here, and a page-level openGraph drops the site default: name it.
    images: ['/opengraph-image'],
    title: 'Âm Thanh Lò Sưởi Miễn Phí | LofiSpace',
    description: 'Tiếng lửa nổ lách tách ấm áp tạo không gian học tập ấm cúng. Kết hợp nhạc lofi. Miễn phí.',
    url: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Âm Thanh Lò Sưởi Miễn Phí | LofiSpace',
    description: 'Âm thanh lò sưởi trực tuyến — lửa nổ lách tách cho những phiên học ấm cúng.',
  },
}

const FAQ = [
  {
    q: 'Vì sao âm thanh lò sưởi lại thư giãn đến vậy?',
    a: 'Tiếng lách tách nhẹ trên nền âm trầm đều, không có lời và không có tiếng bất ngờ. Nhiều người còn gắn nó với hơi ấm và buổi tối ở nhà. Trong một nghiên cứu năm 2014, huyết áp giảm khi người ta xem video lửa có tiếng.',
  },
  {
    q: 'Âm thanh lò sưởi có giúp ích cho việc học tập không?',
    a: 'Nó che bớt tiếng động nhỏ và làm góc học ấm cúng hơn. Chưa có bằng chứng tốt cho thấy tiếng lửa giúp nhớ bài hay tăng điểm. Nếu nó giúp bạn ngồi lại bàn học thì cứ dùng.',
  },
  {
    q: 'Âm thanh lò sưởi có tốt cho giấc ngủ không?',
    a: 'Nhiều người thích nghe trước khi ngủ. Bạn để âm lượng nhỏ và tắt nhạc. Nếu im lặng bạn vẫn dễ ngủ thì không cần đến nó.',
  },
  {
    q: 'Tổ hợp âm thanh nào kết hợp tốt nhất với lò sưởi?',
    a: 'Lửa và gió cho không khí nhà gỗ mùa đông, lửa và mưa cho đêm bão, hoặc lửa và nhạc lofi khi học. Cảnh nhà gỗ mùa đông mở sẵn lửa 65% và gió 30%.',
  },
  {
    q: 'Âm thanh lò sưởi có giúp giảm lo âu không?',
    a: 'Có thể giúp bạn dịu lại một lúc, nhưng không chữa được lo âu. Nếu lo lắng ảnh hưởng đến cuộc sống, bạn nên gặp bác sĩ hoặc chuyên gia tâm lý.',
  },
  {
    q: 'Nghe âm thanh lò sưởi trên LofiSpace có mất phí không?',
    a: 'Không. Hoàn toàn miễn phí, không cần tài khoản, không cần tải ứng dụng. Mở trình duyệt và bắt đầu phiên học ấm cúng của bạn ngay lập tức.',
  },
]

const VIBES = [
  { emoji: '🏔️', label: 'Cabin trên núi', desc: 'Lửa nổ lách tách cùng tiếng gió gào bên ngoài. Không khí học tập mùa đông kinh điển — ấm bên trong, hoang dại bên ngoài.' },
  { emoji: '🌧️', label: 'Buổi tối mưa', desc: 'Lửa cùng tiếng mưa trên cửa sổ. Hai âm thanh ấm áp kinh điển hoà quyện thành một tổ hợp cực kỳ thư giãn.' },
  { emoji: '📚', label: 'Lò sưởi thư viện', desc: 'Tiếng nổ nhẹ nhàng, âm thanh nền tối thiểu. Phòng đọc sách kiểu cổ điển — tập trung và tinh tế.' },
  { emoji: '☕', label: 'Lò sưởi quán cà phê', desc: 'Lửa nhẹ nhàng cùng tiếng rì rào quán cà phê xa xa. Ấm áp xã hội mà không gây xao nhãng.' },
  { emoji: '🎄', label: 'Đêm mùa đông', desc: 'Lửa nổ lách tách cùng tuyết rơi nhẹ bên ngoài. Ấm cúng thuần khiết — đọc sách, viết nhật ký, những buổi tối chậm rãi.' },
  { emoji: '🌙', label: 'Lửa đêm khuya', desc: 'Nhà yên tĩnh, chỉ còn tiếng lửa. Thiền định và tập trung — hoàn hảo cho công việc sáng tạo lúc khuya.' },
]

export default function AmThanhLoSuoiPage() {
  const workspaceUrl = '/workspace?at=fire:70,wind:30&ls=lofi4&lv=55&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Âm Thanh Lò Sưởi', url: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Âm Thanh Lò Sưởi"
        description="Nghe âm thanh lò sưởi miễn phí — tiếng lửa nổ lách tách ấm cúng cho học tập, thư giãn và giấc ngủ."
        url="https://www.focusworkspace.app/vi/am-thanh-lo-suoi"
        keywords={['âm thanh lò sưởi', 'tiếng lửa nổ lách tách', 'fireplace sounds', 'âm thanh ấm cúng']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Âm Thanh Lò Sưởi', url: 'https://www.focusworkspace.app/vi/am-thanh-lo-suoi' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-orange-900/30 px-4 py-1 text-sm text-orange-300 ring-1 ring-orange-500/20">
            🔥 Lửa nổ lách tách · Ấm cúng · Miễn phí
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Âm Thanh Lò Sưởi Cho <span className="text-orange-400">Tập Trung & Thư Giãn</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Âm thanh lò sưởi nổ lách tách miễn phí, tạo không gian học tập ấm cúng dù bạn
            ở đâu. Kết hợp lửa với gió, mưa và nhạc lofi trong bộ trộn âm thanh của chúng
            tôi. Không cần đăng ký, không cần tải ứng dụng, miễn phí mãi mãi.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-orange-700 px-8 py-3 font-semibold text-white shadow-lg shadow-orange-900/40 hover:bg-orange-600 transition-colors"
            >
              Nghe Âm Thanh Lò Sưởi →
            </Link>
            <Link
              href="/vi/am-thanh-nen"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Xem Tất Cả Âm Thanh Nền
            </Link>
          </div>
          <LandingSoundBar lang="vi" stream="lofi4" />
        </div>

        {/* Vibes */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Không Khí Lò Sưởi — Chọn Bối Cảnh Ấm Cúng</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VIBES.map(v => (
              <div key={v.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <div className="mb-2 text-3xl">{v.emoji}</div>
                <h3 className="mb-1 font-semibold text-white text-sm">{v.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Science */}
        <section className="mb-16 rounded-2xl border border-orange-500/15 bg-orange-950/10 p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Vì sao dễ học bên tiếng lửa</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm text-white/55 leading-relaxed">
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Một nghiên cứu đã đo gì</h3>
              <p>Một nhà nghiên cứu ở Đại học Alabama <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10429110/" target="_blank" rel="noopener noreferrer" className="text-orange-300 hover:text-orange-200">thử với 226 người lớn</a> xem video lửa. Huyết áp giảm khi video có tiếng, và xem càng lâu càng giảm rõ. Bản không tiếng thì không như vậy.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Hai lớp âm thanh</h3>
              <p>Âm trầm lấp đầy phía sau, tiếng lách tách nhẹ ở trên. Âm trầm che tiếng ồn trong nhà, tiếng lách tách làm nó bớt giống tiếng máy.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Đánh dấu buổi học</h3>
              <p>Bật lửa lên là bắt đầu, tắt đi là xong. Nhiều người để dành nó cho buổi tối.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Ghép với một cảnh</h3>
              <p>Các cảnh nhà gỗ trong tuyết hợp nhất với âm thanh này. Nếu học khuya, bạn giảm sáng hình nền.</p>
            </div>
          </div>
        </section>

        {/* Mixes */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white text-center">Những Tổ Hợp Âm Thanh Lò Sưởi Tốt Nhất</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: '🏠 Học tập trong cabin ấm cúng', combo: 'Lửa 70% + Gió 30% + Lofi 60%', best: 'Đọc sách, học tập, những phiên dài' },
              { label: '🌧️ Đêm giông bão', combo: 'Lửa 65% + Mưa 55% + Gió 25%', best: 'Viết lách, công việc sáng tạo, viết nhật ký' },
              { label: '😴 Ngủ bên lò sưởi', combo: 'Lửa 75% + Gió 20%', best: 'Dễ ngủ, thư giãn sâu' },
              { label: '☕ Lò sưởi quán cà phê', combo: 'Lửa 50% + Quán cà phê 35% + Lofi 65%', best: 'Học nhẹ nhàng, phiên học buổi sáng' },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                <p className="text-xs text-orange-300/70 font-mono mb-2">{item.combo}</p>
                <p className="text-xs text-white/40">Phù hợp nhất: {item.best}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">Câu Hỏi Thường Gặp</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <h3 className="mb-2 font-semibold text-white text-sm">{q}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-orange-900/40 to-amber-900/20 border border-orange-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Ngồi ấm cúng và bắt đầu tập trung</h2>
          <p className="mb-6 text-white/55">Miễn phí mãi mãi. Không cần tài khoản. Chạy trên mọi trình duyệt. Mở trong 10 giây.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-orange-700 px-10 py-3 font-semibold text-white hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/30"
          >
            Nghe Âm Thanh Lò Sưởi — Miễn Phí →
          </Link>
        </div>

        <RelatedPagesVi current="/vi/am-thanh-lo-suoi" />
      </div>
    </>
  )
}
