# Hamit Kağıncı — Site Yayınlama & Hızlı Düzenleme Notu

Bu klasör (`acadmey`) hiçbir derleme (build) veya sunucu kurulumu gerektirmeyen, doğrudan yayınlanabilir statik funnel sitesidir.

## Yayına Almadan Önce Yapılacak 2 Hızlı Güncelleme

### 1. WhatsApp Numarası (Yapılandırıldı ✓)
`app.js` dosyasının en üstündeki `SITE_CONFIG.whatsappNumber` alanı `+905437852239` (`"905437852239"`) olarak ayarlanmıştır. İleride değiştirmek isterseniz ülke koduyla, boşluksuz ve `+` olmadan güncelleyebilirsiniz.

### 2. Hamit Kağıncı Gerçek Portre Fotoğrafını Ekleyin (`index.html`)
- Kendi saha/spor fotoğrafınızı (tercihen dikey `3:4` oranında) `assets/images/hamit-kaginci.jpg` adıyla kaydedin.
- `index.html` dosyasında `coach-field-discipline.jpg` satırını `assets/images/hamit-kaginci.jpg` olarak değiştirin.

## Ücretsiz & Hızlı Yayınlama
- **Netlify Drop:** `app.netlify.com/drop` adresine girip `acadmey` klasörünü sürükleyip bırakmanız yeterlidir.
- **Vercel / GitHub Pages / cPanel:** Klasörün tamamını olduğu gibi yükleyin (`index.html` ana dosyadır).
- **Yerel Önizleme:** `index.html` dosyasına çift tıklayarak tarayıcınızda anında açabilirsiniz.
