# MAXX COFFEE — Web Sitesi

Statik site (HTML/CSS/JS), derleme gerektirmez.

## Eklemeniz gerekenler
- **Fotoğraflar:** `assets/img/` içinde; galeriye yenisini eklemek için `index.html`'deki `.mason` bölümüne bir `<figure>` satırı ekleyin (≈1000px genişlik, JPG, ≤250 KB).
- **Meta Pixel:** `js/tracking.js` — `META_PIXEL_ID` ve Meta'nın resmi base kodu. Yalnızca çerez onayından sonra çalışır.
- **Meta alan adı doğrulaması:** tüm sayfaların `<head>` bölümünde yorum satırıyla işaretli yer (en azından `index.html`).
- **Google Analytics:** `js/tracking.js` içinde `GA_MEASUREMENT_ID`.
- **Harita:** `index.html` > `.map` iframe `src`.
- **Yasal metinler:** `gizlilik-politikasi.html`, `cerez-politikasi.html` içindeki `[ ... ]` alanlarını doldurun, hukukçuya kontrol ettirin.
- Alan adı `maxxcoffeebakery.com` dışında olacaksa tüm dosyalarda (canonical, og:url, sitemap, robots) değiştirin.

## Yayınlama (Netlify veya Cloudflare Pages — ücretsiz, otomatik HTTPS)
1. Klasörü GitHub'a yükleyin veya Netlify'da "Add new site > Deploy manually" ile sürükleyip bırakın.
2. Netlify: Domain management > Add a domain > alan adınızı yazın. Cloudflare Pages: Custom domains > Set up.
3. Alan adını aldığınız kayıt firmasında DNS'i panelin gösterdiği değerlere ayarlayın (kök alan için A/ALIAS, `www` için CNAME) veya nameserver'ları devredin.
4. DNS yayıldıktan sonra HTTPS sertifikası otomatik gelir; `_headers` ve `netlify.toml` HTTPS yönlendirmesini ve güvenlik başlıklarını ekler.
5. Meta Business Suite > Marka Güvenliği > Alan Adları'ndan alan adını ekleyip etiketi `<head>`'e yapıştırın, yayınladıktan sonra doğrulayın.
