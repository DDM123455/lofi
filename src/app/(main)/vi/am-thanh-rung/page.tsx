import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPagesVi } from '@/components/seo/RelatedPagesVi'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Âm Thanh Rừng Miễn Phí: Tập Trung & Thư Giãn' },
  description:
    'Nghe âm thanh rừng miễn phí — tiếng chim hót, lá xào xạc, gió qua tán cây. Âm thanh thiên nhiên cho học tập, thư giãn và giấc ngủ. Không cần đăng ký.',
  keywords: [
    'âm thanh rừng', 'âm thanh thiên nhiên tập trung', 'tiếng chim hót thư giãn',
    'forest sounds tiếng việt', 'âm thanh rừng online', 'tiếng rừng học bài',
    'âm thanh rừng miễn phí', 'tiếng lá xào xạc', 'âm thanh thiên nhiên online',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/vi/am-thanh-rung',
    languages: {
      en: 'https://www.focusworkspace.app/forest-sounds',
      vi: 'https://www.focusworkspace.app/vi/am-thanh-rung',
      'x-default': 'https://www.focusworkspace.app/forest-sounds',
    },
  },
  openGraph: {
    // No route-level image here, and a page-level openGraph drops the site default: name it.
    images: ['/opengraph-image'],
    title: 'Âm Thanh Rừng Miễn Phí | LofiSpace',
    description: 'Tiếng chim hót, lá xào xạc và âm thanh thiên nhiên giúp phục hồi sự tập trung và giảm căng thẳng.',
    url: 'https://www.focusworkspace.app/vi/am-thanh-rung',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Âm Thanh Rừng Miễn Phí | LofiSpace',
    description: 'Âm thanh rừng trực tuyến — thiên nhiên cho học tập, thư giãn và giấc ngủ.',
  },
}

const FAQ = [
  {
    q: 'Vì sao âm thanh rừng lại tốt cho việc học tập?',
    a: 'Tiếng lá xào xạc nhẹ, đều và không có lời, nên che được tiếng động nhỏ mà không đòi bạn chú ý. Nhiều người thấy dễ chịu hơn tiếng ồn trắng.',
  },
  {
    q: 'Thuyết Phục Hồi Sự Chú Ý (Attention Restoration Theory) là gì?',
    a: 'Đây là ý tưởng của hai nhà tâm lý học Rachel và Stephen Kaplan: thiên nhiên giúp sự chú ý đã mệt được nghỉ, vì cảnh thiên nhiên thu hút ta mà không cần gắng sức. Phần lớn bằng chứng là về việc ra ngoài trời hoặc ngắm cảnh. Bản ghi âm chỉ là liều nhỏ, nên lúc nghỉ bạn hãy ra ngoài đi dạo nếu được.',
  },
  {
    q: 'Âm thanh rừng có tốt cho giấc ngủ không?',
    a: 'Có người thích nghe ban đêm. Bạn để âm lượng nhỏ và tắt nhạc. Nếu có tiếng là khó ngủ thì im lặng vẫn tốt hơn.',
  },
  {
    q: 'Âm thanh thiên nhiên có giúp giảm căng thẳng thật không?',
    a: 'Có thể giúp bạn thư giãn một lúc. Một nghiên cứu nhỏ năm 2017 ở Brighton (Anh) thấy nhịp tim của người nghe âm thanh thiên nhiên ở trạng thái nghỉ ngơi hơn so với khi nghe âm thanh nhân tạo. Đó không phải cách chữa căng thẳng hay lo âu.',
  },
  {
    q: 'Âm thanh thiên nhiên nào tốt nhất để học tập?',
    a: 'Loại mà bạn quên mất là nó đang bật. Tiếng lá nhẹ và thoáng, tiếng mưa che giọng nói tốt hơn, còn tiếng sóng lên xuống nhiều nên có người thấy phân tâm.',
  },
  {
    q: 'Nghe âm thanh rừng trên LofiSpace có mất phí không?',
    a: 'Không. Hoàn toàn miễn phí, không cần tài khoản, không cần tải ứng dụng. Âm thanh rừng cùng toàn bộ bộ trộn âm thanh nền chạy trên mọi trình duyệt.',
  },
]

const SCENES = [
  { emoji: '🌿', label: 'Chỉ tiếng lá', desc: 'Bật Rừng 60%, không thêm gì. Nhẹ và thoáng, hợp để đọc sách trong phòng vốn đã khá yên.' },
  { emoji: '🍃', label: 'Đồi lộng gió', desc: 'Rừng 50% cùng Gió 40%. Dày và trầm hơn, như đứng giữa hàng cây cao.' },
  { emoji: '🌧️', label: 'Mưa trên tán lá', desc: 'Rừng 45% cùng Mưa 50%. Nên chọn khi bạn cần che tiếng người nói.' },
  { emoji: '🔥', label: 'Lửa trại', desc: 'Rừng 45% cùng Lửa trại 35%. Ấm và nhỏ, hợp đọc sách buổi tối.' },
  { emoji: '⛈️', label: 'Giông ở xa', desc: 'Rừng 40%, Mưa 40% và Sấm 25%. Trầm hơn, hợp những buổi viết dài.' },
  { emoji: '🎧', label: 'Tiếng lá và lofi', desc: 'Rừng 40% dưới nhạc lofi 50%. Dễ nghe, nên thử đầu tiên.' },
]

export default function AmThanhRungPage() {
  const workspaceUrl = '/workspace?at=forest:70,wind:30&ls=lofi4&lv=55&clk=1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Âm Thanh Rừng', url: 'https://www.focusworkspace.app/vi/am-thanh-rung' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Âm Thanh Rừng"
        description="Nghe âm thanh rừng miễn phí để học tập, thư giãn và ngủ ngon. Âm thanh thiên nhiên — chim hót, gió, lá xào xạc."
        url="https://www.focusworkspace.app/vi/am-thanh-rung"
        keywords={['âm thanh rừng', 'âm thanh thiên nhiên', 'forest sounds', 'tiếng chim hót']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Âm Thanh Rừng', url: 'https://www.focusworkspace.app/vi/am-thanh-rung' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-green-900/30 px-4 py-1 text-sm text-green-300 ring-1 ring-green-500/20">
            🌿 Âm thanh rừng · Thiên nhiên · Miễn phí
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            Âm Thanh Rừng Cho <span className="text-green-400">Tập Trung & Thư Giãn</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Không gian âm thanh rừng sống động — tiếng chim, lá xào xạc, gió luồn qua tán cây —
            được khoa học chứng minh giúp phục hồi sự tập trung và giảm căng thẳng.
            Kết hợp với nhạc lofi trong bộ trộn miễn phí của chúng tôi. Không cần đăng ký.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-green-700 px-8 py-3 font-semibold text-white shadow-lg shadow-green-900/40 hover:bg-green-600 transition-colors"
            >
              Nghe Âm Thanh Rừng →
            </Link>
            <Link
              href="/vi/am-thanh-nen"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Xem Tất Cả Âm Thanh Nền
            </Link>
          </div>
          <LandingSoundBar lang="vi" lead="forest" stream="lofi4" />
        </div>

        {/* Scene types */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Sáu Tổ Hợp Tiếng Rừng Nên Thử</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SCENES.map(s => (
              <div key={s.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <div className="mb-2 text-3xl">{s.emoji}</div>
                <h3 className="mb-1 font-semibold text-white text-sm">{s.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ART section */}
        <section className="mb-16 rounded-2xl border border-green-500/15 bg-green-950/10 p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Những gì đã biết về âm thanh thiên nhiên</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm text-white/55 leading-relaxed">
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Thư giãn hơn, trong một nghiên cứu nhỏ</h3>
              <p>Năm 2017, nhóm nghiên cứu ở Brighton <a href="https://www.nature.com/articles/srep45273" target="_blank" rel="noopener noreferrer" className="text-green-300 hover:text-green-200">so sánh âm thanh thiên nhiên với âm thanh nhân tạo</a>. Khi nghe âm thanh thiên nhiên, nhịp tim cho thấy cơ thể nghỉ ngơi hơn.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Chú ý và thiên nhiên</h3>
              <p>Thuyết của vợ chồng Kaplan nói thiên nhiên giúp sự chú ý hồi phục. Bằng chứng rõ nhất là khi ở ngoài trời, nên hãy nghe lúc ngồi bàn và ra ngoài lúc nghỉ.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Êm hơn tiếng ồn trắng</h3>
              <p>Tiếng lá lúc dày lúc thưa. Nếu tiếng ồn trắng làm bạn thấy gắt, đây là cách nhẹ hơn để che tiếng ồn.</p>
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-white text-sm">Bạn sẽ nghe thấy gì</h3>
              <p>Tiếng lá và gió nhẹ. Âm thanh rừng ở đây không có tiếng chim, nhờ vậy đủ đều để làm việc.</p>
            </div>
          </div>
        </section>

        {/* Mixes */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white text-center">Những Tổ Hợp Âm Thanh Rừng Tốt Nhất</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: '📚 Mix học tập trong rừng', combo: 'Rừng 70% + Gió 25% + Lofi 55%', best: 'Đọc sách, ôn bài, học tập nói chung' },
              { label: '😴 Mix ngủ trong rừng', combo: 'Rừng 65% + Gió 35%', best: 'Dễ ngủ, thiền định, thư giãn' },
              { label: '🌧️ Mix rừng mưa', combo: 'Rừng 60% + Mưa 50% + Lofi 50%', best: 'Viết lách, viết nhật ký, công việc sáng tạo' },
              { label: '🧘 Nghỉ giải lao phục hồi', combo: 'Rừng 80% + Gió 30%', best: 'Giải lao giữa buổi học, chánh niệm, giảm căng thẳng' },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                <p className="text-xs text-green-300/70 font-mono mb-2">{item.combo}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-green-900/40 to-green-800/10 border border-green-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Bước vào khu rừng — ngay từ bàn học của bạn</h2>
          <p className="mb-6 text-white/55">Miễn phí mãi mãi. Không cần tài khoản. Chạy trên mọi trình duyệt. Mở trong 10 giây.</p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-green-700 px-10 py-3 font-semibold text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-900/30"
          >
            Nghe Âm Thanh Rừng — Miễn Phí →
          </Link>
        </div>

        <RelatedPagesVi current="/vi/am-thanh-rung" />
      </div>
    </>
  )
}
