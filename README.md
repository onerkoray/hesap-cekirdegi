# Hesap Çekirdeği

<!-- project-logo -->
<img src="brand/logo.svg" alt="Bordro Motoru logo" width="72">

[korayoner.dev](https://korayoner.dev/) üzerindeki hesaplama araçlarını çalıştıran
bağımlılıksız çekirdek. Türkiye mevzuatına göre ücret bordrosu ve fatura tutarı
hesaplar. Tarayıcıda ve Node.js'te aynı kodla çalışır.
Geliştiren: [Koray Öner](https://korayoner.dev/hakkimda/).

**Bu depo bir aynadır.** Kaynak, sitenin kendi deposudur; buraya
`tools/cekirdek.py` ile üretilir. Katkı ve hata bildirimi için
[iletişim](https://korayoner.dev/iletisim/) sayfasını kullanın.

> **In English** — Payroll and tax calculation core for Turkish
> legislation: gross-to-net salary, severance and notice pay, pension,
> rental income tax, credit cost and more. No dependencies, no build
> step; the same code runs in the browser and in Node.js. Legal
> parameters are kept in one place per year and pinned by 2037
> tests. MIT licensed.

## Kurulum

```bash
npm install hesap-cekirdegi
```

Kurulum şart değil: dosyalar bağımlılıksız ve tek başına çalışır,
doğrudan indirip `<script>` ile de kullanabilirsiniz.

## Kullanım

```js
const Bordro = require("hesap-cekirdegi/bordro/motor.js");

const yil = Bordro.hesaplaYil(60000, 2026);   // 60.000 TL brüt, 2026
yil.aylar[0].net;        // Ocak neti
yil.aylar[11].net;       // Aralık neti — kümülatif vergi yüzünden daha düşük
yil.aylar[0].isverenMaliyeti;
```

Diğer alanlar aynı biçimde çağrılır:

```js
const Cikis = require("hesap-cekirdegi/bordro/cikis.js");      // kıdem, ihbar
const Gmsi  = require("hesap-cekirdegi/bordro/gmsi-motor.js"); // kira geliri
const Kredi = require("hesap-cekirdegi/kredi/hesap.js");       // kredi maliyeti
```

Tarayıcıda `<script>` ile yüklendiğinde aynı modüller `window` üzerinde
durur (`window.Bordro`, `window.BordroCikis`, ...).

## Testler

```bash
npm test          # paketteki bütün testler
node bordro/test.js   # tek bir paket
```

Testler bir bağımlılık kullanmaz; çıplak `node` ile koşar.

## Neden ayrı bir depo?

Site 80'den fazla sayfada "hesap yöntemi ve doğrulama testleri herkese açıktır"
diyor. Açık olması gereken şey tam olarak budur: **hesap yapan kod ve onu
doğrulayan testler.** Pazarlama metinleri, görsel üreteçleri ve içerik taslakları
bu iddianın parçası değil; onlar sitenin kendi deposunda kalıyor.

## İçerik

### `bordro/` — ücret bordrosu (?-?)
Kümülatif gelir vergisi tarifesi (GVK m.103), asgari ücret istisnası (m.32),
SGK taban ve tavanı (5510 m.82), damga vergisi, netten brüte iteratif çözüm,
kıdem ve ihbar tazminatı, işsizlik ödeneği, çalışma biçimi karşılaştırması.

### `kredi/` — kredi maliyeti
Eşit taksitli (annüite) kredi, KKDF ve BSMV ile brütleşmiş aylık maliyet oranı,
kuruş tamsayısı üzerinde amortisman, yıllık maliyet oranı (YMO), erken kapama,
ek ödeme senaryosu ve iki teklifin karşılaştırılması.

### `finans/` — ortak finans motorlari
Paranin zaman degeri (NPV, IRR, XNPV, XIRR, CAGR, annuite, amortisman),
enflasyon donusumleri (reel/nominal bolme yontemiyle, satin alma gucu),
marjinal nakit dagitimi ve kredi erken kapatma karari (TKHK m.27 ve m.37
tazminat kurallariyla). Ustlerindeki araclar bu motorlari paylasiyor;
ikinci bir uygulama yazilmiyor.

### `finansal-ikiz/` — yasam boyu projeksiyon
Finansal profilin sema ve dogrulama katmani (profil.js) ile ay ay yurutup
yil yil raporlayan projeksiyon motoru (ikiz-motoru.js). Belirsizlik
dagilim varsayilarak degil, UC ISIMLI SENARYOYLA temsil ediliyor;
varsayimlarin sahibi model degil kullanici. Ucret vergisi icin tarifenin
enflasyonla endekslendigi varsayiliyor ve bu varsayim motorun basinda
acikca yazili.

### `fatura/` — fatura ve teklif
Tam sayı kuruş aritmetiği, satır ve genel iskonto (en büyük artık yöntemiyle
dağıtım), KDV tevkifatı, tutar yazıyla, VKN/TCKN ve IBAN sağlaması, belge
arşivi ve teklif→fatura dönüşümü.

## Testler

```
node bordro/test.js                 # 197 test
node bordro/cikis-test.js           # 133 test
node bordro/calisma-bicimi-test.js  # 77 test
node kredi/test.js                  # 64 test
node fatura/test.js                 # 78 test
node fatura/arsiv-test.js           # 81 test
node finans/test.js                 # 11 test
node finans/zaman-test.js           # 47 test
node finans/enflasyon-test.js       # 32 test
node finans/dagitim-test.js         # 26 test
node finans/erken-kapatma-test.js   # 37 test
node bordro/emeklilik-test.js       # 20 test
node bordro/gmsi-test.js            # 59 test
node bordro/borc-test.js            # 28 test
node bordro/ek-odeme-test.js        # 63 test
node finans/nakit-akisi-test.js     # 69 test
node finans/kisisel-enflasyon-test.js # 53 test
node finans/profil-test.js          # 104 test
node finans/ikiz-test.js            # 82 test
node finans/hedef-test.js           # 43 test
node finans/karar-test.js           # 45 test
node finans/profil-kopru-test.js    # 47 test
```

Toplam **2037 test**. Bordro tarafındaki en güçlü referans şudur: brüt
asgari ücret girildiğinde motorun ürettiği net, Asgari Ücret Tespit
Komisyonu'nun ilan ettiği resmî net asgari ücrete eşit olmalıdır. Bu, tarife +
SGK + istisna + damga zincirinin tamamını tek seferde doğrular ve kapsanan her
yıl için bağımsız bir kontrol noktasıdır.

## Metodoloji

Hesapların adım adım açıklaması, kullanılan yasal parametreler ve dayanaklar:

- [Bordro Motoru metodolojisi](https://korayoner.dev/bordro/)
- [Fatura Merkezi metodolojisi](https://korayoner.dev/fatura-olusturma/metodoloji/)

## Sürüm

Bordro Motoru **1.3.0** · Kapsanan yıllar: ?-?

1.3.0 kaynak kodu · Software Heritage [`swh:1:rev:cb55d7c96093dcf70167e1ffd3b84a5be27efdb8`](https://archive.softwareheritage.org/swh:1:rev:cb55d7c96093dcf70167e1ffd3b84a5be27efdb8/)

## Lisans

MIT — bkz. [LICENSE](LICENSE).

Araçlar bilgilendirme amaçlıdır; mali müşavirlik, hukuki danışmanlık veya resmî
kurum görüşü yerine geçmez.
