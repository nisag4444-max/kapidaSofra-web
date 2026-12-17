<div align="center">
  <img src="./public/logo.png" alt="Kapında Sofra Logo" width="320" />
</div>

# Kapında Sofra

**Kapında Sofra**, kullanıcıların yakındaki restoranları listeleyebildiği, restoran menülerini inceleyip ürünleri sepete ekleyebildiği, sepet ürün adetlerini güncelleyip toplam sipariş tutarını takip edebildiği React ve Redux Thunk tabanlı bir yemek sipariş uygulamasıdır.

## Önizleme

![Kapında Sofra Demo](./Zight%20Recording%202026-12-17%20at%2013.11.42.gif)

## Özellikler

- Restoranları listeleme (minimum tutar, tahmini teslimat süresi, puan, mesafe ve ücretsiz teslimat bilgisi)
- Restoran detay sayfası ve menüdeki ürünleri görüntüleme
- Sepete ürün ekleme, miktar artırma/azaltma ve sepetten ürün kaldırma
- Sepetteki toplam ürün adedi ve toplam tutar hesaplama (`Sipariş Detayları`)
- API istekleri için yükleniyor (`Loader`) ve yeniden denenebilir hata (`Error`) ekranları

## Kullanılan Kütüphaneler

- `react` & `react-dom`
- `react-router-dom`
- `redux`, `react-redux`, `redux-thunk`
- `axios`
- `json-server`
- `react-icons`
- `tailwindcss`
- `vite`

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Mock API sunucusunu (`db.json` — port `3000`) başlatın:
   ```bash
   npm run server
   ```

3. Uygulamayı geliştirme modunda başlatın:
   ```bash
   npm run dev
   ```

---

## Redux & Thunk Notları

### Middleware Nedir?
- Arayazılım (middleware), iki olayın arasında çalışan koddur.
- Örneğin bir API isteğinin bir uçtan diğer uca iletilirken araya girip bu isteği işleyen, loglayan veya dönüştüren bir middleware yazılabilir.

### Thunk Middleware'i Nedir?
- Redux Thunk, Redux'ta kullanılan middleware'lerden biridir.
- Normalde sadece düz nesne (plain object) döndüren aksiyonlar yerine, içerisinde asenkron API isteği atabilen ve ardından `dispatch` ile reducer'a haber gönderebilen fonksiyon aksiyonlar yazmamızı sağlar.

### Redux Hata Tespiti
- **"Butona tıkladıktan sonra veriler ekrana gelmiyor ama sayfayı yenileyince ekrana geliyor"**
  - Store'un doğru şekilde güncellenmediğini gösterir.
  - Arayüzde ekrana basılan veriler doğrudan API'dan değil, store'daki state'ten okunur.

- **"Butona tıkladıktan sonra veriler ekrana geliyor ama sayfayı yenileyince gidiyor"**
  - API'ı güncelleme işleminde bir sorun olduğunu gösterir.
  - Arayüzün güncellenmesi store'un başarıyla güncellendiği anlamına gelir; ancak sayfa yenilendiğinde veriler tekrar API'dan çekildiği için API güncellenmemişse son eklenen veri kaybolur.
