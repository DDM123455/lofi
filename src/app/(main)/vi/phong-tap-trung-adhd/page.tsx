import { IntentLink as Link } from '@/components/layout/IntentLink'
import type { Metadata } from 'next'
import { JsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { RelatedPagesVi } from '@/components/seo/RelatedPagesVi'
import { LandingSoundBar } from '@/components/seo/LandingSoundBar'

export const metadata: Metadata = {
  title: { absolute: 'Phòng Tập Trung ADHD: Học Cùng Brown Noise & Lofi' },
  description:
    'Phòng tập trung miễn phí cho người ADHD với brown noise, tiếng mưa, nhạc lofi và đồng hồ Pomodoro. Cấu trúc rõ ràng, không gây quá tải giác quan. Không cần đăng ký.',
  keywords: [
    'phòng tập trung adhd', 'adhd học bài', 'brown noise adhd', 'nhạc tập trung adhd',
    'pomodoro cho adhd', 'tăng động giảm chú ý học tập', 'adhd người lớn tập trung',
    'tiếng ồn nâu adhd', 'white noise adhd tiếng việt', 'adhd làm việc',
  ],
  alternates: {
    canonical: 'https://www.focusworkspace.app/vi/phong-tap-trung-adhd',
    languages: {
      en: 'https://www.focusworkspace.app/adhd-focus-room',
      vi: 'https://www.focusworkspace.app/vi/phong-tap-trung-adhd',
      'x-default': 'https://www.focusworkspace.app/adhd-focus-room',
    },
  },
  openGraph: {
    // No route-level image here, and a page-level openGraph drops the site default: name it.
    images: ['/opengraph-image'],
    title: 'Phòng Tập Trung ADHD — Brown Noise, Lofi & Pomodoro | LofiSpace',
    description: 'Không gian học/làm việc miễn phí dành cho não bộ ADHD. Brown noise, tiếng mưa, cấu trúc Pomodoro, hệ thống streak. Không cần đăng ký.',
    url: 'https://www.focusworkspace.app/vi/phong-tap-trung-adhd',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Phòng Tập Trung ADHD | LofiSpace',
    description: 'Không gian miễn phí cho người ADHD — brown noise, đồng hồ Pomodoro, nhạc lofi, hình ảnh dịu mắt.',
  },
}

const FAQ = [
  {
    q: 'Vì sao brown noise (tiếng ồn nâu) lại giúp ích cho người ADHD?',
    a: 'Chưa ai chứng minh được là nó giúp. Nhiều người ADHD nói âm ù trầm làm họ dễ ngồi yên hơn. Một tổng hợp năm 2024 thấy tiếng ồn trắng và hồng có lợi một chút cho người trẻ ADHD, nhưng không tìm được nghiên cứu nào về tiếng ồn nâu. Nghe thử thì không mất gì.',
  },
  {
    q: 'Brown noise có tốt hơn white noise cho người ADHD không?',
    a: 'Chưa có so sánh đàng hoàng. White noise được nghiên cứu nhiều hơn, brown noise êm tai hơn. Cả hai đều có trong bộ trộn, bạn chọn loại nghe xong là quên.',
  },
  {
    q: 'Kỹ thuật Pomodoro có thực sự hiệu quả với người ADHD không?',
    a: 'Hợp với nhiều người, vì phiên ngắn dễ bắt đầu và đồng hồ cho thấy thời gian đang trôi. Nếu 25 phút là dài, hãy bắt đầu với 10 hoặc 15 phút. Nếu chuông làm bạn mất mạch, hãy đặt phiên dài hơn.',
  },
  {
    q: 'Nhạc lofi có giúp ích cho ADHD không?',
    a: 'Nó có thể làm việc chán dễ chịu hơn. Khi đọc và viết, bạn chọn nhạc không lời. Nếu nhạc bắt đầu cuốn bạn, hãy đổi sang mưa hoặc brown noise.',
  },
  {
    q: 'Âm thanh nào phù hợp nhất cho người ADHD?',
    a: 'Không có một đáp án chung. White noise có nghiên cứu ủng hộ phần nào, brown noise và tiếng mưa thì được nhiều người thích. Bạn dùng một loại vài ngày rồi hãy đổi.',
  },
  {
    q: 'Một phiên học/làm việc cho người ADHD nên kéo dài bao lâu?',
    a: 'Với hầu hết người ADHD, khối Pomodoro 25 phút là điểm khởi đầu tốt. Một số người thấy khối ngắn hơn (15-20 phút) dễ duy trì hơn. Số khác khi vào trạng thái hyperfocus có thể kéo dài đến 45-50 phút. Điều quan trọng là luôn có một điểm kết thúc rõ ràng — phiên học không giới hạn thời gian rất khó duy trì với não bộ ADHD.',
  },
  {
    q: 'LofiSpace có miễn phí cho học sinh, sinh viên ADHD không?',
    a: 'Hoàn toàn miễn phí. Không cần tài khoản, không có gói trả phí, không giới hạn thời gian sử dụng. Toàn bộ âm thanh, các phòng học, đồng hồ Pomodoro và bộ trộn âm thanh nền đều miễn phí cho tất cả mọi người.',
  },
]

const ADHD_TIPS = [
  {
    emoji: '🔊',
    title: 'Bắt đầu với brown noise hoặc mưa lớn',
    desc: 'Mở bảng Âm thanh, bật Tiếng ồn nâu 50–60% hoặc Mưa 70%. Giữ nguyên vài buổi để nó thành một phần của thói quen.',
  },
  {
    emoji: '📝',
    title: 'Viết ĐÚNG MỘT việc trước khi bắt đầu',
    desc: 'Trong to-do list, ghi ra đúng một nhiệm vụ cho phiên Pomodoro này. Một việc thôi, không phải một danh sách. Ví dụ "Viết phần mở bài" thay vì "làm xong cả bài luận". Càng cụ thể càng dễ khởi động.',
  },
  {
    emoji: '⏱️',
    title: 'Luôn bật đồng hồ Pomodoro',
    desc: 'Đồng hồ đếm ngược cho bạn thấy thời gian đang trôi. Khi chuông reo, ít nhất hãy đứng dậy và tự hỏi có còn muốn làm việc này không.',
  },
  {
    emoji: '📱',
    title: 'Để điện thoại ở phòng khác',
    desc: 'Phải đi mới lấy được thì bạn sẽ ít cầm lên hơn. Cách này dễ hơn việc phải cố nhịn vài phút một lần.',
  },
  {
    emoji: '🌡️',
    title: 'Giữ phòng hơi mát',
    desc: 'Phòng bí và nóng làm ai cũng buồn ngủ, nhất là sau bữa trưa. Bạn mở cửa sổ hoặc bật quạt.',
  },
  {
    emoji: '🔄',
    title: 'Nghỉ thật sự khi hết giờ',
    desc: 'Khi chuông reo, bạn đứng dậy, uống nước, nhìn ra cửa sổ. Bỏ giờ nghỉ thấy năng suất được một tiếng, rồi mệt cả buổi chiều.',
  },
]

export default function PhongTapTrungAdhdPage() {
  const workspaceUrl = '/workspace?at=brown:50,rain:25&pom=1&pw=15&clk=1&note=1&ls=lofi1'

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: 'https://www.focusworkspace.app' },
        { name: 'Phòng Tập Trung ADHD', url: 'https://www.focusworkspace.app/vi/phong-tap-trung-adhd' },
      ]} />
      <JsonLd
        type="WebApplication"
        name="LofiSpace Phòng Tập Trung ADHD"
        description="Phòng tập trung miễn phí cho người ADHD với brown noise, tiếng mưa, nhạc lofi, đồng hồ Pomodoro và hình ảnh dịu mắt."
        url="https://www.focusworkspace.app/vi/phong-tap-trung-adhd"
        keywords={['phòng tập trung adhd', 'adhd học bài', 'brown noise adhd', 'pomodoro cho adhd']}
      />
      <FaqJsonLd items={FAQ} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <Breadcrumb items={[
          { name: 'Home', url: 'https://www.focusworkspace.app' },
          { name: 'Phòng Tập Trung ADHD', url: 'https://www.focusworkspace.app/vi/phong-tap-trung-adhd' },
        ]} />

        {/* Hero */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-amber-900/30 px-4 py-1 text-sm text-amber-300 ring-1 ring-amber-500/20">
            🧠 ADHD · Brown noise · Pomodoro · Miễn phí
          </span>
          <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl leading-tight">
            <span className="text-amber-400">Phòng Tập Trung ADHD</span>
          </h1>
          <p className="mb-8 mx-auto max-w-2xl text-lg text-white/60 leading-relaxed">
            Một không gian học/làm việc được thiết kế dựa trên cách não bộ ADHD thực sự vận hành.
            Mưa lớn hoặc brown noise để tạo điểm neo giác quan, nhạc lofi không lời gây xao nhãng,
            đồng hồ Pomodoro để cảm nhận thời gian rõ ràng hơn, và một không gian hình ảnh đủ dịu
            để bạn dễ tập trung. Miễn phí, không cần đăng ký, không giới hạn thời gian.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={workspaceUrl}
              className="rounded-full bg-amber-600 px-8 py-3 font-semibold text-white shadow-lg shadow-amber-900/40 hover:bg-amber-500 transition-colors"
            >
              Mở Phòng Tập Trung ADHD →
            </Link>
            <Link
              href="/vi/khong-gian-deep-work"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              Không Gian Deep Work
            </Link>
          </div>
          <LandingSoundBar lang="vi" lead={['brown', 'white']} />
        </div>

        {/* Why sounds help ADHD */}
        <section className="mb-16 rounded-2xl border border-amber-500/15 bg-amber-950/10 p-8">
          <h2 className="mb-4 text-xl font-bold text-white">Âm thanh và đồng hồ giúp được gì</h2>
          <div className="space-y-3 text-white/60 text-sm leading-relaxed">
            <p>
              Âm thanh đều che bớt những tiếng động nhỏ kéo bạn đi. Với một số người ADHD, nó có thể giúp
              thêm một chút: <a href="https://pubmed.ncbi.nlm.nih.gov/38428577/" target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">một tổng hợp năm 2024 từ 13 nghiên cứu</a> thấy tiếng ồn
              trắng hoặc hồng giúp trẻ em và người trẻ ADHD làm bài tốt hơn đôi chút.
            </p>
            <p>
              Mức cải thiện nhỏ, brown noise chưa được nghiên cứu, và người không ADHD lại làm kém đi một
              chút. Vì vậy hãy tự thử: một buổi có âm thanh, một buổi không, cùng một loại việc.
            </p>
            <p>
              Đồng hồ giúp theo cách khác. Nhiều người ADHD khó cảm nhận thời gian trôi, và đồng hồ đếm
              ngược đưa nó ra trước mắt. “Chỉ làm đến khi chuông reo” cũng dễ hứa hơn “làm đến khi xong”.
              Trang này là công cụ học tập, không phải lời khuyên y tế.
            </p>
          </div>
        </section>

        {/* Tips for ADHD */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Cách Thiết Lập Một Phiên Tập Trung Cho ADHD</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ADHD_TIPS.map(tip => (
              <div key={tip.title} className="flex gap-4 rounded-xl border border-white/8 bg-white/4 p-5">
                <span className="mt-0.5 text-2xl">{tip.emoji}</span>
                <div>
                  <h3 className="mb-1 font-semibold text-white text-sm">{tip.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended sounds */}
        <section className="mb-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">Combo Âm Thanh Tốt Nhất Cho ADHD</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { title: '🌧️ Mưa Lớn Tập Trung', recipe: 'Mưa lớn 80% + Nhạc lofi 50%', desc: 'Che phủ xao nhãng tối đa. Bắt đầu với combo này nếu môi trường xung quanh ồn ào hoặc bạn vừa trải qua một ngày dễ mất tập trung.' },
              { title: '🔉 Brown Noise Cho Việc Sâu', recipe: 'Brown Noise 70% + Mưa 30%', desc: 'Tạo cảm giác "neo" tần số thấp mà không có giai điệu. Phù hợp nhất với các việc cần xử lý ngôn ngữ nhiều.' },
              { title: '⛈️ Chế Độ Deadline Gấp', recipe: 'Giông bão 75% + Mưa 55% + Lofi 40%', desc: 'Mức kích thích cao. Hữu ích khi cần cảm giác gấp gáp hoặc muốn kích hoạt trạng thái hyperfocus.' },
              { title: '☕ Không Khí Quán Cà Phê', recipe: 'Mưa 50% + Quán cà phê 30% + Lofi 60%', desc: 'Mức kích thích vừa phải, cảm giác ấm áp như có người xung quanh. Phù hợp cho các việc nhẹ đến trung bình.' },
            ].map(item => (
              <div key={item.title} className="rounded-xl border border-white/8 bg-white/4 p-5">
                <h3 className="mb-1 font-semibold text-white text-sm">{item.title}</h3>
                <p className="text-xs font-mono text-amber-300/70 mb-2">{item.recipe}</p>
                <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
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
        <div className="mb-16 rounded-2xl bg-gradient-to-r from-amber-900/40 to-orange-900/20 border border-amber-500/25 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Mở Phòng Tập Trung ADHD</h2>
          <p className="mb-6 text-white/55">
            Mở ra đã có tiếng ồn nâu, mưa nhẹ và đồng hồ 15 phút. Đổi gì cũng được, không cần đăng ký.
          </p>
          <Link
            href={workspaceUrl}
            className="inline-block rounded-full bg-amber-600 px-10 py-3 font-semibold text-white hover:bg-amber-500 transition-colors shadow-lg shadow-amber-900/30"
          >
            Mở Phòng Tập Trung ADHD — Miễn Phí →
          </Link>
        </div>

        <RelatedPagesVi current="/vi/phong-tap-trung-adhd" />
      </div>
    </>
  )
}
