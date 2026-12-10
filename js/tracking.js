/* =====================================================================
   İZLEME ENTEGRASYONU (Meta Pixel + Google Analytics)
   Bu dosya YALNIZCA ziyaretçi çerezleri kabul ettikten sonra yüklenir
   (bkz. js/main.js). Şu anda hiçbir izleme kodu AKTİF DEĞİLDİR.

   META PIXEL KURULUMU
   1. Meta Events Manager > Veri Kaynakları > Piksel'den kendi Pixel ID'nizi alın.
   2. Aşağıdaki META_PIXEL_ID değerine yazın (yalnızca rakamlar).
   3. Meta'nın verdiği "base code"u aşağıdaki işaretli bloğa, resmi haliyle yapıştırın.
   Not: Pixel ID uydurmayın; boş bırakılırsa hiçbir şey çalışmaz.
   ===================================================================== */
var META_PIXEL_ID = '';          // örn: '1234567890' (kendi ID'niniz)
var GA_MEASUREMENT_ID = '';      // örn: 'G-XXXXXXXXXX' (Google Analytics 4)

(function(){
  if(META_PIXEL_ID){
    /* ---- META PIXEL BASE CODE: Meta'nın resmi kodunu buraya yapıştırın ---- */
    // !function(f,b,e,v,n,t,s){...}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    // fbq('init', META_PIXEL_ID);
    // fbq('track', 'PageView');
    /* ---- META PIXEL BASE CODE SONU ---- */
  }
  if(GA_MEASUREMENT_ID){
    /* ---- GOOGLE ANALYTICS 4: Google'ın resmi gtag.js kodunu buraya ekleyin ---- */
  }
})();
