---
title: "Yapay Zeka ve DLP Sistemleri"
summary: "DLP (Data Loss Prevention); Bir ağ yöneticisi tarafından kullanıldığında- hassas verilere yetkisiz kullanıcılar tarafından erişilmesini, bu verilerin kötüye kullanılmasını ve kaybedilmesini önlemek için kullanılan araç…"
publishedAt: "2025-03-07"
author: "Sena Ekmen"
icon: "network"
topic: "security"
tags: ["ai", "dlp", "cybersecurity", "data-science", "veri-güvenliği"]
---

DLP (Data Loss Prevention); Bir ağ yöneticisi tarafından kullanıldığında- hassas verilere yetkisiz kullanıcılar tarafından erişilmesini, bu verilerin kötüye kullanılmasını ve kaybedilmesini önlemek için kullanılan araç veya stratejiler bütünüdür.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/yapay-zeka-ve-dlp-sistemleri-01.webp)

DLP ile kullanıcılar hassas veya kritik bilgileri kuruluşun ağının dışına göndermezler. Ağ kullanıcıları, ağın ait olduğu kuruluşa zarar verebilecek verileri yanlışlıkla veya kötü niyetle paylaşma olasılığına sahiptir. Örnek olarak, iş e-postalarını kurumsal etki alanının dışına iletmek veya hassas dosyaları Dropbox gibi ticari bir bulut depolama hizmetine yüklemek verilebilir. Şirket içi ulaşılmak istenen verilerin kim tarafından, hangi amaçla ve yetki ile ulaşılabilirliğini sorgulayarak verilerin sızdırılmasını önler. DLP yazılımı, ister iş açısından kritik, ister gizli veya yasal düzenlemelere tabi olsun, hassas verileri kategorize eder ve korur.

Günümüzde veri ihlalleri giderek yaygınlaşmakta ve büyük bir tehdit oluşturmaktadır. Bu noktada, Veri Kaybı Önleme (DLP — Data Loss Prevention) sistemleri, kurumsal bilgi güvenliğinin temel taşı haline gelmiştir. Son yıllarda Yapay Zeka (AI — Artificial Intelligence) teknolojilerinin bu sistemlere entegre edilmesi, DLP’nin çok daha etkili ve esnek bir yapıya kavuşmasını sağlamıştır. Özellikle AI destekli veri sınıflandırma teknikleri, hassas bilgilerin korunmasında devrim niteliğinde ilerlemeler sunmaktadır. Bu makalede, DLP ve AI’nın DLP sistemlerine entegrasyonuna veri sınıflandırmalarına ve bu teknolojinin getirdiği yeniliklere değineceğiz

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/yapay-zeka-ve-dlp-sistemleri-02.webp)

**DLP’de Veri Sınıflandırmanın Temel Rolü**

DLP sistemleri, hassas verileri belirlemek, korumak ve yetkisiz erişimi önlemek amacıyla kullanılır. Geleneksel DLP yöntemleri, belirli kurallar ve önceden tanımlanmış desenleri kullanarak verileri algılar. Ancak, büyük hacimli ve karmaşık verileri işleme konusunda bu yöntemler zaman zaman yetersiz kalabilmektedir. İşte burada yapay zeka devreye girerek, veri sınıflandırma sürecini daha akıllı, esnek ve dinamik hale getirir.

**İçerik Tabanlı Sınıflandırma**

Belirli anahtar kelimeler, düzenli ifadeler (regex) veya veri desenleri kullanılarak veri sınıflandırılır. Belgelerin ve e-postaların içerikleri analiz edilerek hassas veri içeriği tespit edilir. Hassas verilere yetkisiz erişimi tespit etmek ve engellemek için fingerprinting kullanılır.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/yapay-zeka-ve-dlp-sistemleri-03.webp)

**Kontekst Tabanlı Sınıflandırma**

Meta Veriler: Dosya türleri, yazar bilgileri, oluşturma tarihi gibi meta veriler kullanılarak sınıflandırma yapılır.

Kullanıcı ve Grup Bilgileri: Veriyi oluşturan veya erişen kullanıcıların kimlikleri ve rolleri dikkate alınır.

**Kullanıcı Davranışı Tabanlı Sınıflandırma**

Kullanıcı davranışları izlenerek anormal aktiviteler tespit edilir. Örneğin, bir kullanıcının aniden büyük miktarda veri indirmesi şüpheli olarak değerlendirilebilir.

Erişim Modelleri: Kullanıcıların normal erişim modelleri belirlenir ve bu modellerden sapmalar izlenir.

**Yapay Zeka Destekli Veri Sınıflandırma**

Veri sınıflandırma, verilerin hassasiyet düzeyine ve içeriğine göre kategorilere ayrılması işlemi olarak tanımlanabilir. Bu süreç, veri güvenliği, erişim kontrolü ve mevzuata uyum sağlamak için kritik bir öneme sahiptir. Geleneksel yöntemlerde sınıflandırma genellikle statik kurallar ve düzenli ifadelerle yapılırken, yapay zeka bu süreci otomatikleştirerek çok daha esnek hale getirir.

**Makine Öğreniminin Rolü**

Makine öğrenimi modelleri, büyük veri setleri üzerinde eğitilerek farklı veri türlerini algılayabilir ve bu verilere ilişkin desenleri tanıyabilir. AI destekli DLP sistemlerinde makine öğrenimi aşağıdaki kritik faydaları sunar:

1. **İleri Düzey Desen Tanıma**

- AI, insan gözüyle fark edilmesi zor olan kompleks desenleri algılayabilir.
- Farklı formatlardaki verileri tarayarak hassas bilgileri çok daha yüksek bir doğruluk oranıyla belirleyebilir.

1. **Bağlamsal Analiz**

- Yapay zeka, verilerin yalnızca içeriğine değil, kullanım bağlamına da bakarak hassasiyet düzeyini belirleyebilir.
- Doğal Dil İşleme (NLP) sayesinde yanlış pozitif ve yanlış negatif oranlarını azaltabilir.

1. **Uyarlanabilir Öğrenme**

- AI, zamanla daha fazla veri analiz ettikçe kendini geliştirir ve daha iyi sınıflandırma yapar.
- Veri kullanımındaki yeni trendleri ve tehditleri fark ederek dinamik olarak uyum sağlar.

1. **Gerçek Zamanlı İşleme**

- AI destekli DLP sistemleri, veri sınıflandırma ve koruma işlemlerini anlık olarak gerçekleştirir.
- Bu sayede veri sızıntılarının oluşmadan önlenmesi sağlanır.

1. **Ölçeklenebilirlik**

- Kurumlar büyüdükçe veri miktarı da artar. Yapay zeka, artan veri hacimlerini verimli bir şekilde işleyebilir.
- Kaynak kullanımını optimize ederek performans kaybı yaşamaz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/yapay-zeka-ve-dlp-sistemleri-04.webp)

**PARMAK İZİ**

Bir veri setinin benzersiz bir dijital kimlik oluşturmasını sağlar. Bu, verilerin içeriği analiz edilerek ve bir hash (dijital parmak izi) oluşturularak gerçekleştirilir. Bu dijital parmak izi, verinin herhangi bir yerde tekrar kullanılması durumunda tanımlanmasını kolaylaştırır.

**Fingerprinting Türleri**

Statik Parmak İzi

Hash Fonksiyonları: MD5, SHA-1 gibi hash fonksiyonları kullanılarak verinin benzersiz bir dijital parmak izi oluşturulur. Bu yöntem, verinin içeriği değişmediği sürece aynı hash değerini üretir.

Checksum: Dosyaların bütünlüğünü doğrulamak için kullanılan bir yöntemdir. Verinin belirli bir algoritma kullanılarak hesaplanan toplam değeri, fingerprint olarak kullanılır.

MD5 (Message-Digest Algorithm 5): MD5, bir veri parçasından 128-bitlik (16 byte) bir hash değeri üreten bir hash fonksiyonudur. Veri bütünlüğü kontrolleri, checksum hesaplamalarında kullanılır fakat artık güvenli kabul edilmemektedir çünkü hash çakışmaları (iki farklı veri parçasının aynı hash değerini üretmesi durumu) kolayca bulunabilmektedir.

SHA-1 (Secure Hash Algorithm 1) Ta: SHA-1: Bir veri parçasından 160-bitlik (20 byte) bir hash değeri üreten bir hash fonksiyonudur. Veri bütünlüğü kontrolleri, dijital imzalar, sertifika otoriteleri gibi alanlarda kullanılır fakat o da artık güvenli kabul edilmemektedir. 2005'ten bu yana çeşitli güvenlik açıkları ve çakışma bulma yöntemleri keşfedilmiştir.

SHA-256 (Secure Hash Algorithm 256-bit): 256-bitlik (32 byte) bir hash değeri üreten bir hash fonksiyonudur. Veri bütünlüğü kontrolleri, dijital imzalar, sertifika otoriteleri, kripto para birimleri (örneğin Bitcoin) gibi birçok alanda kullanılabilir. SHA-256, günümüzde güvenli kabul edilmektedir ve geniş çapta kullanılmaktadır. SHA-1 ve MD5'e kıyasla çok daha güçlüdür.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/yapay-zeka-ve-dlp-sistemleri-05.webp)

**Dinamik Parmak İzi**

Makine Öğrenmesi ve AI: Makine öğrenmesi algoritmaları ve yapay zeka kullanılarak dinamik fingerprinting yapılabilir. Bu, verilerin içeriklerini ve kullanımlarını analiz ederek benzersiz kimlikler oluşturur.

Davranışsal Fingerprinting: Kullanıcıların veya sistemlerin belirli veri parçalarıyla nasıl etkileşimde bulunduğunu analiz ederek fingerprinting yapılır. Bu, daha karmaşık ve dinamik veri tespitine olanak tanır.

**Fingerprinting Süreci**

· Veri Toplama: Fingerprinting yapılacak veri toplanır ve analiz edilir.

· Hash Oluşturma: Verinin içeriklerine dayanarak bir hash değeri oluşturulur.

· Veri Depolama: Oluşturulan hash değerleri güvenli bir şekilde depolanır ve referans alınır.

· İzleme ve Tespit: DLP sistemleri, verinin nerede ve nasıl kullanıldığını izler ve oluşturulan hash değerleriyle karşılaştırarak hassas verileri tespit eder.

· Raporlama ve Müdahale: Tespit edilen ihlaller raporlanır ve gerekli müdahaleler yapılır.

Fingerprinting sayesinde, DLP sistemleri verinin içeriğini değiştirilmiş olsa bile izleyebilir. Bu, özellikle dosyaların yeniden adlandırıldığı ya da kısmen değiştirildiği durumlarda büyük fayda sağlar.

**AI Destekli DLP Sistemlerinde Karşılaşılan Zorluklar ve Çözümler**

1. **Veri Gizliliği**

- Veri maskeleme ve anonimleştirme yöntemleri kullanılmalıdır.
- Erişim kontrolleri ve şifreleme önlemleri uygulanmalıdır.

1. **Önyargı ve Doğruluk**

- AI modellerinin eğitildiği veri setleri çeşitlendirilerek önyargı riskleri azaltılmalıdır.
- Eğitim verisi sürekli güncellenmelidir.

1. **Şeffaflık ve Hesap Verebilirlik**

- AI kararlarının açıklamaları insanlar tarafından anlaşılabilir hale getirilmelidir.
- AI sistemlerinin kararları düzenli olarak denetlenmelidir.

1. **Etik ve Yasal Uyumluluk**

- AI kullanımına yönelik etik ilkeler belirlenmelidir.
- Yerel ve uluslararası veri koruma yasalara uyulmalıdır.

Yapay zeka destekli DLP sistemleri, hassas verilerin korunmasında devrim niteliğinde iyileşmeler sağlamaktadır. Ancak, bu sistemlerin başarılı bir şekilde uygulanabilmesi için gizlilik, doğruluk ve etik kuralların dikkatlice ele alınması gerekmektedir. AI, siber güvenlik dünyasında kritik bir yenilik olarak varlığını sürdürecektir.

---
