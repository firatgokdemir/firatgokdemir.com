# Fransa — kaynak, nota ve üretim raporu

11 Aralık 2026. Bu tam nota partisinde Suno çağrısı ve kredi tüketimi: **0**.

## Tamamlanan kapsam

Kalan dokuz eserin Aubry 1907 baskısındaki çalışma okumaları kodlandı. Mevcut La Septime ile koleksiyonda **9 tam edisyon çalışma okuması ve 1 korunmuş parça** var. Prime'ın kayıp başlangıcı ve tam sonları tamamlanmış gibi sunulmuyor. Bu sayı bir Suno albümünün veya kritik edisyonun tamamlandığı anlamına gelmez.

Her okuma için bağımsız full-score.json, kaynak ve editoryal karar kaydı, MIDI, MusicXML, tek sesli WAV/MP3 ve aynı ezgiyi koruyan modern sentetik çalgılı sürüm hazırlanır. Kodlanan notaların dışa aktarımlara ve düzenlemeye doğru taşınması teknik testlerle kontrol edilir; kaynak transkripsiyonunun doğru olması ayrı bir müzikolojik denetimdir. Bütün okumalar **geçici** durumdadır.

## Eserler ve edisyon kararları

| Eser | Aubry sayfa | Kodlanan kapsam | Özellikle incelenecek nokta |
|---|---|---|---|
| La Prime | 14–15 | Korunmuş Y/Z ve iki ölçülük son ipuçları | Başlangıç ve tam açık/kapalı sonlar kayıp; tam beste değildir |
| La Seconde | 15–17 | Aubry'nin 5 punctum'u, ortak sonlar, IV öneli | Modern altı bölümlü ayrımdan farklı; clos ve IV ouvert başı Aubry tamamlaması |
| La Tierche | 17–19 | 6 punctum, bas/tenor do anahtarı değişimleri | Gövde uzunlukları 10/8/8/8/8/7 ölçü; III/V son konturları ve alterasyonlar |
| La Quarte | 19–20 | 7 punctum, ortak 7 ölçü ouvert / 8 ölçü clos | Parantezli si bemoller, VI nokta düzeltmesi ve çift çizgi |
| La Quinte | 21 | 4 punctum ve açık/kapalı sonlar | Alto do anahtarı; Aubry/Wolf ritim yorumları |
| La Sexte | 21–22 | 4 punctum ve I/II/IV önelleri | IV si doğalın ölçü kapsamı; Aubry ritmi modern karşılaştırmadan farklı |
| La Septime | 22–23 | Mevcut 4 punctum, III öneli ve sonlar | Önceden kodlanan 194 perde olayı aynen korundu |
| La Uitime | 23–24 | 5 punctum ve I/II/III önelleri | II donanımı, mi bemol / si doğal; IV/V clos Aubry tarafından tekleştirilmiş |
| Danse | 14 | 3 clausule ve basılı sonlar | Önceki adsız eser dışarıda; alto do anahtarı ve si bemol |
| Dansse Real | 24 | 3 clausule, tek refrain ve II uzatması | Açık/kapalı son çifti uydurulmadı; si bemol donanımı korundu |

La Tierche'nin ön kaynak haritasındaki “alto” etiketi, do anahtarının konumu Quarte ile yan yana incelenerek **tenor** olarak düzeltildi. Kanonik notalar gerçek yazılı perdeyle çözüldü; dinleme için +12 yarım ses aktarım ayrıca kaydedilir. Seconde'nin Aubry'deki uzun V bölümü, modern bir altı bölüm ayrımına sessizce dönüştürülmedi.

Bağ ve artikülasyon birebir aktarılmadı. Özellikle Tierche I içindeki iki bağlı uzun Mi ölçüsü mevcut basit seslendiricide yeniden artiküle edilir; perde ve süre korunur. Modern karşılaştırma edisyonlarıyla farklı görünen Tierche III/V ve Sexte kadansları bağımsız denetimde önceliklidir. Bu sürüm bir uzman icrası veya hatasız kritik transkripsiyon olarak sunulmamalıdır.

## Eski kısa referanslardan ayrım

| Eser | Eski girdide bulunan sorun | Yeni çalışma okuması |
|---|---|---|
| La Prime | Alto do anahtarı tenor gibi okunmuş | Z açılışı Do–Do–Do |
| La Quinte | Alto do anahtarı tenor gibi okunmuş | Açılış Do–Do–Si |
| Danse | Alto do anahtarı ve donanım | Açılış Do–Do; devamında Si bemol |
| Dansse Real | Si bemol atlanmış | Fa–Sol–La–Si bemol |

Eski score.json, yükleme WAV'ları ve hashler korunur. Bunlar geçmiş Suno işlemlerinin girdileridir; yeni tam okumaların otoritesi değildir. Önceden üretilen 20 Suno adayının tamamlanması tarihsel doğruluk kanıtı sayılmaz. Tam La Septime yükleme reddi sürer; dosya değiştirilerek içerik reddi aşılmadı. Yeni ücretli üretim veya indirme yapılmadı.

## Açık işler ve engeller

- Bütün yazmayla bağımsız nota/anahtar/alterasyon kollasyonu ve uzman icra denetimi.
- Bağların, ligatürlerin ve artikülasyonun ayrıntılı gösterimi; şu an bazıları yeniden artiküle edilir.
- Suno'nun tam referans reddinin destek tarafından çözülmesi; toplu ücretli üretim için ayrı bütçe.
- İnsan dinleyişi, ses sonlandırması, ticari hak incelemesi ve canlı Pages yayını.
- Ana Vox_Antiqua.md erişim eksikliği; tam şartname uyumu iddia edilmez.

Bilgisayar bağlantısı bu çalışma sırasında kesildi. Üç ara okuma yerel dosyalara kaydedilmişti; bağlantı yeniden kurulduktan sonra kalan iki okuma aynı dosyalardan sürdürüldü. Kaynak ve ses dosyaları kaybolmuş gibi yeniden oluşturulmadı; bekleyen işlemler tamamlanmadan başarı iddia edilmedi.

## Dosyalar ve tekrar üretim

- research/FRANCE_FULL_BATCH_09.json/.csv: dokuz yeni okumanın kapsam ve görev kayıtları.
- research/FRANCE_FULL_READINGS.json: ölçüler, süreler, olay sayıları ve kanonik hashler.
- collection/works/*/full-score.json: eski kısa referanslardan ayrı çalışma notaları.
- archive/full-readings/: MIDI, MusicXML, WAV/MP3, kaynak denetimi ve üretim verisi.
- archive/FRANSA_Tam_Nota.html: kapağı, sesleri ve nota indirmeleri gömülü taşınabilir dinleme sayfası.

```sh
python3 scripts/prepare_france_full.py
python3 scripts/build_france_full_batch.py --reuse
python3 -m unittest discover -s tests -v
```

Bu komutlar yerel çalışır; Suno çağrısı veya maliyet başlatmaz. Eşlik, tempo, A4=440 Hz ve sentetik ses rengi modern editoryal tercihlerdir.

## Kaynak ve hak kaydı

Temel kaynak Pierre Aubry, *Estampies et danses royales*, Paris 1907:
https://archive.org/details/estampiesetdans01aubrgoog

Yazma: BnF français 844:
https://gallica.bnf.fr/ark:/12148/btv1b84192440/

Karşılaştırma için yaratıcıların kendi yayımları:
https://earlymusicmuse.com/french-estampies/
https://www.hilbricht.net/estampienchansonnierduroi/

Aubry PDF SHA-256: b2d721c037fc3643b270a9336551e1b678603880518dfa733fed2f696e0c6a36. Araştırmada basılı s.14–24 ve açıklama s.25–27 kullanıldı. Archive metadata'sı ABD için NOT_IN_COPYRIGHT belirtir; bu kayıt bütün modern düzenlemelerin veya platform koşullarının aynı olduğu anlamına gelmez. Kaynak PDF, modern gravür/nota görüntüleri veya üçüncü taraf performans kaydı dağıtılmaz. Nota olayları Aubry çalışma okumasından kodlanır; yeni sesler kendi sentezimizdir. Modern görseller ve kayıtlar üzerindeki haklar besteden ayrıdır; ticari yayın incelemesi açıktır. Kapak çağdaş illüstrasyon olarak etiketlidir.

## Teknik doğrulama

30 test geçti: bütün 10 okumanın MIDI/MusicXML perde ve süre geri okuması, önellerin iki geçişte korunması, tam form sayıları, düzenlemede ezginin korunması ve eski yükleme hashleri. Bütün 20 WAV/MP3 biçim/süre/tepe kontrolü geçti; dijital taşma yok. Tarayıcıda 10 eser / 20 oynatıcı; 1280/390/320 px taşmasız düzen, gerçek La Seconde rehber/çalgılı oynatma ve otomatik duraklatma doğrulandı. Bu teknik sonuçlar bağımsız nota doğruluğu veya uzman icra onayı değildir. Ayrıntı research/FRANCE_FULL_AUDIO_QA.json ve research/FRANCE_FULL_DELIVERY_QA.json.
