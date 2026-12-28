import type { LandingPack } from './types'

const pack: LandingPack = {
  lang: 'tr',
  ogLocale: 'tr_TR',
  home: 'Ana sayfa',
  related: 'Türkçe diğer sayfalar',
  timer: {
    pomodoro: 'Pomodoro', stopwatch: 'Kronometre', countdown: 'Geri sayım',
    focus: 'Odak', shortBreak: 'Kısa mola', longBreak: 'Uzun mola',
    start: 'Başlat', pause: 'Duraklat', resume: 'Devam et', reset: 'Sıfırla', skip: 'Atla', stopAlarm: 'Alarmı kapat', timeUp: 'Süre doldu!',
    minutes: 'dk', scene: 'Sahne',
    scenes: { room: 'Lofi oda', city: 'Anime balkonu', rain: 'Çalışma köşesi', beach: 'Mehtaplı sahil', cat: 'Ders çalışan kedi' },
    sounds: 'Sesler', rain: 'Yağmur', cafe: 'Kafe', fire: 'Şömine', lofi: 'Lofi müzik', volume: 'Ses düzeyi',
    subject: 'Ne çalışıyorsun?', subjectPlaceholder: 'Örn. Biyoloji, 4. ünite',
    save: 'Listeye kaydet', today: 'Bugün', empty: 'Biten oturumların burada görünür.', clear: 'Temizle',
    openRoom: 'Çalışma odasının tamamını aç', fullscreen: 'Tam ekran',
  },
  pages: [
    {
      kind: 'pomodoro',
      path: '/tr/pomodoro-sayaci',
      metaTitle: 'Pomodoro Sayacı: Anime Temalı, Ücretsiz ve Online',
      metaDesc: 'Anime temalı ücretsiz pomodoro sayacı. 25, 45 veya 50 dakika odaklan, molada kedi uyusun. Yağmur, kafe sesi ve lofi müzik aynı sayfada. Üyelik yok.',
      crumb: 'Pomodoro sayacı',
      h1: 'Pomodoro sayacı',
      tagline: 'Anime sahneleri ve ders çalışan bir kediyle, üyeliksiz',
      intro: 'Sayaç yukarıda, hazır bekliyor. Ne çalışacağını yaz, bir sahne seç ve başlat. 25 dakika sonra alarm çalar, 5 dakika mola verirsin.',
      sections: [
        {
          h2: 'Dört tur, bir uzun mola',
          body: [
            'Pomodoro İtalyancada domates demek. Yöntem de adı kadar sade: 25 dakika tek bir iş, ardından 5 dakika mola. Dördüncü turdan sonra 15 dakikalık uzun mola gelir. Sayaç bu sırayı kendisi takip eder, sen kaçıncı turda olduğunu düşünmezsin.',
            'Kural tek: tur sürerken başka işe geçmek yok. Aklına kargo, mesaj ya da yarınki ödev gelirse kenara not al. Molada bakarsın.',
            'Tur bitince gerçekten dur. “Şu soruyu da bitireyim” diye başlayan molalar genelde hiç gelmiyor. Alarmı kapattığında mola süresi başlar, 5 dakika sonra yeniden haber verir.',
          ],
        },
        {
          h2: 'YKS, LGS, vize haftası: süreyi derse göre seç',
          body: [
            'Paragraf soruları, kelime ezberi ve tarih tekrarı 25 dakikaya rahat sığar. AYT matematik ya da uzun bir fizik konusu için odak süresini 45 veya 50 dakikaya çıkarabilirsin. Tam çözüme yaklaşmışken alarm çalması can sıkıcıdır.',
            'Branş denemesi çözerken geri sayımı kullan. Süreyi seç, telefonu uzağa koy, alarm çalana kadar kitapçığı kapatma. Bir konunun sana gerçekte kaç dakikaya mal olduğunu merak ediyorsan kronometre daha uygun.',
            'KPSS’ye işten sonra çalışanlar için de küçük bir öneri: eve gelince üç tur hedefle. Üç turu her akşam yapmak, pazar günü on saat planlayıp masaya hiç oturmamaktan iyidir.',
          ],
        },
        {
          h2: 'Neden anime, neden kedi?',
          body: [
            'Çünkü sayaca gün boyu bakıyorsun, bari güzel olsun. Alacakaranlıkta bir anime balkonu, lofi bir yatak odası, sakin bir çalışma köşesi ve mehtaplı bir sahil var. Hepsi arkada sessizce durur, dikkatini istemez.',
            'Beşinci sahnede çizim bir kedi ders çalışıyor. Sen odaktayken o da defterinin başında, mola başlayınca uykuya dalıyor. Kedi uyuyorsa sen de masadan kalk: su iç, pencereyi aç, omuzlarını gevşet.',
            'Sahneye yağmur, kafe ya da şömine sesi ekleyebilir, istersen bir lofi yayını açabilirsin. Sözlü şarkılar paragraf çözerken aklını çeliyorsa yalnızca yağmuru dene.',
          ],
        },
      ],
      stepsTitle: 'İlk turu başlat',
      steps: [
        { title: 'Tek bir hedef yaz', desc: '“Kimya” yerine “mol kavramından 15 soru” gibi.' },
        { title: 'Sahneyi ve sesi ayarla', desc: 'Balkon ve yağmur iyi anlaşır. Sessizlik istersen sesleri kapalı bırak.' },
        { title: 'Başlat’a bas', desc: 'Biten turlar “Bugün” listesine ders adıyla eklenir.' },
      ],
      faqTitle: 'Sayaç hakkında sorular',
      faq: [
        { q: 'Pomodoro kaç dakika olmalı?', a: 'Klasik düzen 25 dakika çalışma, 5 dakika moladır. Kısa geliyorsa bu sayaçta 45 ya da 50 dakikayı seçebilirsin.' },
        { q: 'Başka sekmedeyken alarm çalar mı?', a: 'Evet. PDF okurken ya da soru çözerken sayaç arka planda çalışır ve süre bitince alarm çalar. Sekmeyi kapatmaman ve sesi açık tutman yeterli.' },
        { q: 'Üye olmam gerekiyor mu?', a: 'Hayır. Sayaç ücretsiz, hesap da istemiyor.' },
        { q: 'Lofi müzikte reklam çıkar mı?', a: 'Çıkabilir. Müzik YouTube yayınından geliyor ve reklamları biz yönetmiyoruz. Yağmur, kafe ve şömine seslerini ise tarayıcı üretiyor, onlarda reklam olmaz.' },
        { q: 'Çalıştığım süreler kaydediliyor mu?', a: 'Biten oturumlar “Bugün” başlığı altında, yalnızca kullandığın cihazda durur. İstediğin zaman silebilirsin.' },
      ],
      closing: 'Bir tur 25 dakika. Kitabı aç, gerisini sayaç saysın.',
      cta: 'Çalışma odasının tamamını aç',
    },
    {
      kind: 'withme',
      path: '/tr/birlikte-ders-calis',
      metaTitle: 'Birlikte Ders Çalış: Ücretsiz Study With Me Odası',
      metaDesc: 'Kamerasız, sohbetsiz bir study with me odası: sakin bir sahne, yağmur sesi, sayaç ve arkadaşına yollayacağın bir link. Yalnız çalış, yalnız hissetme.',
      crumb: 'Birlikte ders çalış',
      h1: 'Birlikte ders çalış',
      tagline: 'Kamera yok, sohbet yok. Sessiz bir oda ve sen',
      intro: 'Kütüphanede kimse seninle konuşmaz ama orada olmak işe yarar. Bu sayfa o duyguyu kendi masana getirmek için var: yanında duran sakin bir sahne, hafif bir ses ve işleyen bir sayaç.',
      sections: [
        {
          h2: 'Evde çalışmak neden bu kadar zor?',
          body: [
            'Çünkü evde her şey seni çağırır. Buzdolabı, yatak, salondan gelen dizi sesi. Etütte ya da kütüphanede herkes önüne baktığı için sen de bakarsın. Evde o hava yok, onu kendin kurman gerekir.',
            'Bunun için büyük bir düzene gerek yok. Laptopu masanın köşesine koy, sahneyi tam ekran yap, kafe sesini kısık aç. Köşede yanan bir ekran ve hafif bir uğultu, odayı daha az boş hissettirir.',
          ],
        },
        {
          h2: 'Study with me videosundan farkı',
          body: [
            'Videoda başkasının temposuna uyarsın. O mola verince sen de durursun, video bitince yenisini ararsın ve kendini bambaşka bir şey izlerken bulursun.',
            'Burada tempo senin. Sayacı sen başlatırsın, molayı istersen atlarsın. Sahnedeki kedi bile sana uyar: sen odaktayken çalışır, sen moladayken uyur.',
            'Açık konuşalım, ekranın öbür ucunda gerçek biri yok. Canlı yayın, görüntülü görüşme ya da sohbet odası sunmuyoruz. Bazı günler zaten istediğin tam olarak budur: kimseye görünmeden, kimseye cevap vermeden çalışmak.',
          ],
        },
        {
          h2: 'Arkadaşınla aynı odayı kurmak',
          body: [
            'Biriniz İzmir’de, biriniz Ankara’da olabilir. Odanın tamamında sahneni ve seslerini seç, paylaşım linkini kopyala, arkadaşına gönder. O da açınca aynı düzenle karşılaşır.',
            'Sayaçlar birbirine bağlı değil, herkes kendininkini başlatır. “Sekizde başlıyoruz” diye yazışmanız yeter. İlk uzun molada birbirinize ne bitirdiğinizi söyleyin. Söz verdiğin biri varken masadan kalkmak biraz daha zor.',
            'Aynı sınava hazırlanmanız da şart değil. Biriniz LGS matematiği çözerken diğeriniz tez yazabilir. Ortak olan saat ve sessizlik.',
          ],
        },
        {
          h2: 'Başlamak için küçük bir ritüel',
          body: [
            'Çayını al, aynı sahneyi aç, aynı sesi seç. Her akşam aynı sırayla yaparsan başlamak için ayrıca karar vermen gerekmez. Yağmur sesi gelince elin deftere gider.',
            'Bitirirken “Bugün” listesine bir göz at. Yarına ne kaldığını yaz ve sekmeyi kapat.',
            'Kötü geçen günler de olacak. O akşam tek bir kısa tur yap, en kolay dersi seç ve bırak. Ertesi gün masaya dönmek, uzun bir aradan sonra dönmekten daha kolaydır.',
          ],
        },
      ],
      stepsTitle: 'Masana otur',
      steps: [
        { title: 'Sahneni seç', desc: 'Yanında biri olsun istersen kedi, manzara istersen sahil.' },
        { title: 'Dersini yaz', desc: 'Bir cümle yeter: “Edebiyat, Tanzimat dönemi.”' },
        { title: 'Sayacı başlat', desc: 'Pomodoro ile bölerek ya da kronometreyle akışına bırakarak.' },
      ],
      faqTitle: 'Merak edilenler',
      faq: [
        { q: 'Burada başka öğrencilerle mi çalışıyorum?', a: 'Hayır. Bu, kendi ekranında açılan sessiz bir oda. Başkalarını görmezsin, onlar da seni görmez.' },
        { q: 'Arkadaşımla birlikte nasıl kullanırız?', a: 'Odanın tamamını açıp düzenini paylaşım linkiyle gönder. İkiniz de aynı sahne ve seslerle, ama kendi sayacınızla çalışırsınız.' },
        { q: 'Kamera ya da mikrofon açmam gerekir mi?', a: 'Gerekmez. Hesap açman da gerekmez, sayfa ücretsiz.' },
        { q: 'Telefondan olur mu?', a: 'Olur, telefonun tarayıcısında açılır. Yine de imkânın varsa laptop ya da tablet kullan, telefonu gözünün önünden kaldır.' },
      ],
      closing: 'Yanındaki sandalye boş değil, kedi çoktan oturdu.',
      cta: 'Odanın tamamına gir',
    },
  ],
}

export default pack
