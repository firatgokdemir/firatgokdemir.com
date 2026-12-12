# MORTEM — kaynak, hak ve üretim notları

Bu on kayıt ücretli dış servis kullanmadan yerelde üretilmiş sentetik,
enstrümantal çalışma düzenlemeleridir. Vokal içermez. Suno çıktısı değildir.

- Tarihsel beste ve metin anonim repertuvardır; yazarlığı bize mal edilmez.
- Modern nota okuması Ali Corbin ABC transkripsiyonundan aktarılmış geçici
  çalışma verisidir; Ad mortem önceki pilot okumasını kullanır. Modern ABC
  dosyası, modern edisyon düzeni ve tıpkıbasım görüntüleri dağıtılmaz.
- Modern edisyonun tüm hakları ve eleştirel okuma sorunları araştırma
  aşamasındadır. Ticari yayın onayı verilmemiştir. Kaynaklar sources.json'dadır.
- Yeni ses, örnek ses bankası veya başka icracının kaydı olmadan, matematiksel
  osilatörler ve deterministik vurmalı senteziyle üretildi. Eşlik ve stereo
  oda etkisi yeni editoryal katkılardır; tarihsel çalgılama iddiası yoktur.
- Ana ezginin perde, süre ve olay sırası korunur. Çevrim tekrarları ve dem
  seçimleri catalog.json ile her eserin planında görünür. Çok sesli eserler
  yalnızca üst/ana ezgi çizgisiyle temsil edilir. Tüm metin kıtaları seslendirilmez.
- Suno'nun sekiz yeni ses reddi ve O virgo söz reddi ayrı makbuzlarla tutulur.
  Bu alternatif kayıtlar aynı reddi farklı dosyayla aşmak için Suno'ya
  gönderilmemiştir. Harici üretim çağrısı bu yerel süreçte sıfırdır.

## Ücretsiz alternatiflerin gerçek durumu

1. Python yerel sentez motoru: kullanıldı; on eser için stereo WAV ve çok
   kanallı MIDI üretir. Hesap, abonelik, ağ veya SoundFont gerekmez.
2. FFmpeg: bu bilgisayarda bulundu; WAV'ları tarayıcı için MP3'e dönüştürmekte
   kullanılır. Kurulu değilse arşiv WAV ile yine çalışır.
3. MusicXML/MIDI dışa aktarımı: düzenleme için hazırdır. Ücretsiz MuseScore
   Studio bu biçimleri açabilir; bu bilgisayarda kurulu olmadığı için MuseScore
   içinde açılış/render denemesi yapılmadı. Resmî belgeler:
   https://handbook.musescore.org/file-management/opening-and-saving-scores
   https://musescore.org/en/handbook/musescore-product-description
4. Gerçekçi koro/vokal: bu ortamda tamamlanmadı. Var olmayan bir ücretsiz
   vokal üretimi veya Suno'da başarılı kayıt varmış gibi raporlanmaz.

Teknik testlerin geçmesi müzikolojik kritik edisyon doğrulaması değildir.
