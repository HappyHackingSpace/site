---
title: "HASH FONKSİYONLARI: TEK YÖNLÜ BİLETLE GÜVENLİK YOLCULUĞU"
summary: "1- BİLETİNİZİ ALDINIZ MI? HASH NEDİR? a- Hash Fonksiyonlarının Genel Tanımı Hashing kavramı siber güvenliğin ana etmenlerinden biridir. Parolalardan, hassas verilere kadar birçok formatta verilerin, özetini alan bir…"
publishedAt: "2025-03-14"
author: "Furkan Özmen"
icon: "crack"
topic: "security"
tags: ["siber-guvenlik"]
---

**1- BİLETİNİZİ ALDINIZ MI? HASH NEDİR?**

**a- Hash Fonksiyonlarının Genel Tanımı**

Hashing kavramı siber güvenliğin ana etmenlerinden biridir. Parolalardan, hassas verilere kadar birçok formatta verilerin, özetini alan bir uygulamadır. Genellikle şifreleme ile karıştırılır. Şifreleme yaptığımızda bir anahtar kullanılarak bu verileri geri çevirip dosyanın ya da şifrelenmiş metnin orjinaline ulaşabiliriz. Fakat çeşitli hashing algoritmaları elde edilmiş veriler geri döndürülemez.

**b- Hash Fonksiyonları günlük hayatta nerelerde kullanılır?**

Hash fonksiyonları günlük hayatta sandığımızdan çok daha fazla yerde karşımıza çıkıyor. İşte bazı yaygın kullanım alanları:

**🔒 1. Şifreleme ve Parola Saklama**

- Web sitelerine giriş yaptığımızda parolalar doğrudan saklanmaz, hash’lenmiş haliyle veri tabanında tutulur.
- Örneğin, bir kullanıcı, login esnasında “123456” parolasını girdiğinde sistem bunu SHA-256 veya bcrypt gibi algoritmalarla hashleyerek kayıt olunurken girilmiş parolanın aynı hash algoritması ile alınmış ve saklanmış hashi ile karşılaştırır.

**📧 2. Veri Bütünlüğü ve Dosya Doğrulama**

- Dosya İndirme: Bir dosyanın bütünlüğünü korumak için hash kullanılır. Örneğin, bir yazılımı indirirken SHA-256 hash değeri paylaşılır. İndirdiğiniz dosyanın hash değeriyle karşılaştırarak dosyanın değiştirilip değiştirilmediğini kontrol edebilirsiniz.
- E-posta ve Dijital Belgeler: E-posta içeriklerinin veya belgelerin bütünlüğünü korumak için hash’ler kullanılır.

**🔑 3. Dijital İmzalar ve Blockchain Teknolojisi**

- Dijital imzalar, bir belgenin değişmediğini kanıtlamak için hash kullanır.
- Blockchain teknolojisi, blokların hash’lenmiş verilerle zincirlenmesi prensibine dayanır. Bitcoin ve diğer kripto paralar SHA-256 gibi algoritmaları kullanarak işlemleri güvenli hale getirir.

**🏦 4. Güvenli Ödeme Sistemleri**

- Kredi kartı bilgileri gibi hassas veriler hash’lenerek saklanır ve kimlik doğrulama süreçlerinde kullanılır.
- Online alışverişlerde ödeme sağlayıcıları, kart bilgilerinin kötüye kullanılmasını önlemek için hash fonksiyonlarından faydalanır.

**🏢 5. Veri Tabanları ve Arama Optimizasyonu**

- Büyük veri tabanlarında verileri hızlı bir şekilde bulmak için hash tabloları (hash maps) kullanılır.
- Örneğin, telefon rehberindeki isimleri alfabetik sıraya göre taramak yerine, hash fonksiyonları ile hızlı erişim sağlanabilir.

**🎮 6. Oyun Geliştirme ve Hile Önleme**

· Oyunlarda, kullanıcıların hile yapmasını önlemek için hash algoritmaları kullanılır. Örneğin, oyun içi dosyaların değiştirilip değiştirilmediğini kontrol etmek için hash değerleri hesaplanır.

**🏥 7. Sağlık ve Kimlik Doğrulama**

- Hasta bilgileri ve sağlık kayıtları anonim hale getirilerek hashlenir.
- Hastaneler veya sigorta şirketleri, kişisel verileri doğrudan saklamak yerine hash kullanarak gizliliği koruyabilir.

**🚀 8. URL Kısaltma ve Veri Sıkıştırma**

- URL kısaltma servisleri (Bit.ly, TinyURL) uzun bağlantıları kısa hale getirirken hash benzeri algoritmalar kullanır.
- Büyük veri setlerinde tekrar eden verileri azaltmak için hash fonksiyonları kullanılarak depolama alanı tasarrufu sağlanır.

**2- TEK YÖNLÜ BİR YOLCULUK: HASH FONKSİYONLARI NASIL ÇALIŞIR?**

**a- Verilerin Hashlenme Süreci**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/hash-fonksiyonlari-tek-yonlu-biletle-guvenlik-yolculugu-01.webp)

**b- Özetleme ve Tek Yönlülük: Hash Fonksiyonlarının Temelleri**

**Güvenlik:** Hash metodu kullandığımızda parolaların orijinal halini depolamadığımızdan dolayı güvenlik açıkları önemli ölçüde azalır. Eğer bir saldırgan parola yerine hash değerlerine ulaşırsa parolanın gerçek değerini öğrenemez ya da çok zor öğrenir.

**Tersine Mühendislik:** Hash fonksiyonları, genel olarak tek yönlü olarak çalışır. Bu yüzden hash değerleri kullanılarak parolanın kendisine ulaşılması çok zordur. Parola ele geçirildiğinde (hash) bile kullanıcının hesabı güvende kalır.

Bu noktada aklımıza ‘peki hash değerleri bulunduğunda parolaları tahmin etmek de bu olasılığın bir parçası değil midir?’ sorusu gelebilir. Bu noktada Hash sistemlerinde **SALTING** işlemi devreye girer. **SALTING** işlemi hash değerlerinin tahmin edilmesini zorlaştırarak saldırganda hash tabloları bulunsa dahi bu parolaların çözümlenmesini zorlaştıran bir işlemdir. Her kullanıcı için benzersiz bir salt işlemi uygulanarak her kullanıcının parolası ayrı olarak hashlenir. Bu da olasılıkları en aza indirerek bireylerin güvenliğini en üst düzeye çıkarır.

- Salting işleminde iki kullanıcının parolası aynı olsa dahi hash değerleri farklı olur.

Salting aynı kullanıcının farklı platformlardaki hesaplarının şifreleri aynı olsa dahi saldırgan tarafından görülen hash değerlerinin farklı olduğunu gösterir. Yani saldırgan parolalar aynı olsa bile parolaları farklı olarak algılar.

**c- Hash İşlemleri**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/hash-fonksiyonlari-tek-yonlu-biletle-guvenlik-yolculugu-02.webp)

Bu noktada HashCalc programı kullanılarak yapılan bir Hash işlemi görmektesiniz. Data format olarak Text girdiğimizde ‘Furkan.21’ yazısının ‘MD5’ ‘SHA1’ vb. formatlarına nasıl çevrildiğini görmekteyiz.

Her hash türünde farklı bir dilde çevrilen ‘Furkan.21’ verisini daha güvenli kılmak için ‘Salting’ işlemi’ uygulayalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/hash-fonksiyonlari-tek-yonlu-biletle-guvenlik-yolculugu-03.webp)![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/hash-fonksiyonlari-tek-yonlu-biletle-guvenlik-yolculugu-04.webp)

Hashing(‘Furkan.21’) = f94b871bd6eaac42460cbc7ec08d3202

Hashing(‘Furkan.21’ + **‘AB2B3BA’**) = a89a880cf2cb460b689ddf6f2f09ef5c

Görüldüğü gibi parolalara salt işlemi uygulandığında hash değerleri de değişecektir. Bu yüzden parolaları tahmin etme işlemi zorlaşacaktır.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/hash-fonksiyonlari-tek-yonlu-biletle-guvenlik-yolculugu-05.webp)

Bu noktada aynı parolayı iki kere girdiğimizde farklı password hash değerleriyle karşılaşmaktayız.

Sonuç olarak Salt işlemi uygulandığında parolaların bulunma olasılığını azaltmakta olup ve her parola için farklı bir hash işlemi gerçekleşmektedir. Bu sayede bireylerin kişisel verileri daha iyi bir şekilde korunmaktadır.

**Peki Olasılığı en aza indirmek çarpışmamızı engeller mi ? :)**

Bir sonraki yazımızda;

1- Güvenlik Kontrolü: İyi bir hash fonksiyonu özellikleri

2-Tehlikeli Duraklar: Hash Çarpışmaları ve Zayıf Algoritmalar

3- Yolculuğun Dönüşü Var Mı ? Hash ve Tersine Çevrilmezlik

yazılarıyla serimizi tamamlayacağız.

Herkese iyi okumalar :)

**Kaynakça:**

[Hashcat ile Hash’ler Nasıl Kırılır — Pratik Bir Sızma Testi Kılavuzu](https://www.freecodecamp.org/news/hacking-with-hashcat-a-practical-guide/)

[Hashcat nedir? — Siber olarak](https://www.cyberly.org/en/what-is-hashcat/index.html)

[Introduction to Hashing — GeeksforGeeks](https://www.geeksforgeeks.org/introduction-to-hashing-2/)

[Hashing ve Salting Kavramları Nedir? Azure AD Parola Güvenliği Nasıl Sağlanır? | Blog Arksoft](https://blog.arksoft.com.tr/mayis-2023/hashing-ve-salting-kavramlari-nedir-azure-ad-parola-guvenligi-nasil-saglanir)

<https://aykutmertpekdemir.medium.com/kriptografik-hash-fonksiyonlar%C4%B1-54273e4d512a?utm_source=chatgpt.com>

<https://teknoteleskop.com/2024/07/20/hash-nedir-ve-ne-ise-yarar/?utm_source=chatgpt.com>

<https://medium.com/%40gokhansengun/kriptografik-hash-fonksiyonu-nedir-ve-hangi-ama%C3%A7larla-kullan%C4%B1l%C4%B1r-94bdee56fa93?utm_source=chatgpt.com>

<https://www.elektrikport.com/makale-detay/kriptogrofide-hash-fonksiyonlari-1-bolum/23154?utm_source=chatgpt.com>

<https://www.beyaz.net/tr/guvenlik/makaleler/hash_fonksiyonu_ozetleme_fonksiyonu_ve_birthday_attack.html?utm_source=chatgpt.com>

<https://haktanbozer.com.tr/nedir/hash-fonksiyonlarinin-kullanim-alanlari/?utm_source=chatgpt.com>

<https://burakucuncu.com.tr/bilisim-hukuku-kavramlari-2-ip-adresi-log-kaydi-hash-nedir?utm_source=chatgpt.com>

<https://rankia.com.tr/hash-fonksiyonu-nedir/?utm_source=chatgpt.com>

[Kullanıcı Parola Güvenliği için Hashing ve Salting Kullanımı | Devnot](https://devnot.com/2020/kullanici-parola-guvenligi-icin-hashing-ve-salting-kullanimi/)

---
