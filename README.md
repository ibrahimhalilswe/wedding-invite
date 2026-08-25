# wedding-invite

React ve Vite ile geliştirilmiş, animasyonlu dijital düğün davetiyesi. Karşılama modalından başlayıp geri sayım, davet mesajı, kıyafet kodu (dress code), program (timeline), müzik çalar ve katılım bildirimi (RSVP) bölümlerini içeren tek sayfalık bir deneyim sunar.

## Bölümler

| Bileşen | Açıklama |
|---|---|
| `WelcomeModal` | Sayfa açılışında karşılama modalı |
| `Hero` | Ana başlık / kapak bölümü |
| `Countdown` | Düğüne kalan süre geri sayımı |
| `Message` | Davet mesajı |
| `Timeline` | Gün programı / akış |
| `DressCode` | Kıyafet kodu bilgisi |
| `MusicPlayer` | Arka plan müziği kontrolü |
| `RSVP` | Katılım bildirimi formu |
| `Contact` | İletişim bilgileri |

## Teknoloji Yığını

- React 19
- Vite
- Framer Motion (animasyonlar)
- Oxlint (linting)

## Kurulum

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

3. Üretim derlemesi almak için:
   ```bash
   npm run build
   ```

4. Derlenen çıktıyı yerelde önizlemek için:
   ```bash
   npm run preview
   ```
