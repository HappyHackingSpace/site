---
title: "PortSwigger “JWT authentication bypass via algorithm confusion” Lab Çözüm & Rehber"
summary: "Algorithm confusion attacks nedir? Algorithm confusion saldırıları (key confusion attacks olarak da bilinir), saldırganın sunucuyu bir JWT’nin imzasını geliştiricilerin amaçladığından farklı bir algoritma ile…"
publishedAt: "2026-04-20"
author: "Mirac Kayikci"
icon: "unlock"
topic: "security"
tags: ["portswigger", "jwt", "cybersecurity", "walkthrough", "hacking"]
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-01.webp)

### Algorithm confusion attacks nedir?

Algorithm confusion saldırıları (key confusion attacks olarak da bilinir), saldırganın sunucuyu bir JWT’nin imzasını geliştiricilerin amaçladığından farklı bir algoritma ile doğrulamaya zorladığı durumlarda ortaya çıkar. Sonuç: saldırgan, gizli anahtarı bilmeden geçerli token’lar üretebilir.

Saldırının temelinde iki algoritma arasındaki fark yatar:

- **RS256 (asimetrik):** Token private key ile imzalanır, public key ile doğrulanır. Public key herkese açıktır.
- **HS256 (simetrik):** Aynı secret hem imzalar hem doğrular ve gizli kalmalıdır.

Zafiyet, sunucunun doğrulama sırasında header’daki alg alanına körü körüne güvenmesinden doğar. Saldırgan alg değerini HS256 olarak değiştirdiğinde, sunucu RSA public key'i HMAC secret'ı olarak kullanmaya başlar. Public key zaten herkese açık olduğu için saldırgan bu anahtarla kendi token'ını imzalayıp sunucuya geçerli kabul ettirebilir.

### PortSwigger Web Security Academy üzerinden laboratuvarımızı incelemeye başlayalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-02.webp)

JWT tabanlı oturum mekanizması RSA anahtar çifti kullanır ancak implementasyon hatası nedeniyle algorithm confusion açığı vardır. Sunucunun public key’i elde edilip bu anahtar ile sahte bir JWT imzalanarak yetki yükseltilir (/admin erişimi) ve ardından carlos kullanıcısı silinir.

Verilen credentials: wiener:peter

**İpucu:** Sunucunun public key’ini bir X.509 PEM dosyası olarak sakladığını varsayabilirsiniz.

**Laboratuvara erişelim ve testlerimize başlayalım.**

Lab ortamımızı açtıktan sonra “My Account” sayfasına gidip verilen credentials ile giriş yapalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-03.webp)

Giriş yaptıktan sonra DevTools’un Storage sekmesi üzerinden set edilen cookie değerimize bakalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-04.webp)

Sistemin kimlik doğrulamasının JWT üzerinden çalıştığını görüyoruz.

[jwt.io](https://www.jwt.io/) üzerinden JWT’mizi decode edip inceleyelim.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-05.webp)

Header’daki **alg** alanından token'ın RS256 ile imzalandığını, payload'daki **sub** alanından ise oturum açan hesabın kullanıcı adının tutulduğunu görüyoruz.

Şimdi **algorithm confusion** saldırısına geçelim.

İlk hedefimiz sunucunun public key’ini bulabilmek. Sunucular genellikle public key’lerini /jwks.json veya /.well-known/jwks.json gibi standart endpoint'ler üzerinden JSON Web Key Set(JWKS) formatında herkese açık olarak sunarlar.

> Doğrudan /jwks.json denemeden önce metadata endpointine de bakmak bir seçenektir fakat laboratuvar ortamında direkt hedef odaklı ilerliyoruz

**/jwks.json** endpoint'ine gidip sunucunun JWKS'sını alalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-06.webp)

Bu public key’i oluşturacağımız HS256 imzalı token’da kullanacağız. Bunun için önce JWK’yı PEM formatına dönüştürmemiz gerekiyor.

[CyberChef](https://gchq.github.io/CyberChef/) üzerinden “JWK to PEM” işlemi ile PEM değerimizi alalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-07.webp)

Bundan sonraki adımlar için jwt\_tool kullanacağım.

Elde ettiğimiz PEM değerini bir dosyaya kaydedelim:

```
nano key.pem
```

Açılan nano editörüne PEM değerimizi yapıştırıp kaydediyoruz.

Ardından jwt\_tool'a geçeceğiz. Bunun için başa dönüp wiener hesabımıza set edilen JWT'yi alıyoruz ve aşağıdaki komutu hazırlıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-08.webp)

```
jwt_tool <JWT> -X k -pk key.pem -I -pc sub -pv administrator
```

Komutun parametrelerini açıklayalım:

- <JWT> — wiener hesabımızdan aldığımız orijinal token
- -X k — exploit türü olarak key confusion saldırısını seçiyoruz
- -pk key.pem — imzalama için kullanacağımız public key dosyasını belirtiyoruz
- -I — payload'a claim enjekte edeceğimizi belirtiyoruz
- -pc sub — değiştireceğimiz claim'i belirtiyoruz
- -pv administrator — sub claim'ine atayacağımız değeri belirtiyoruz

Bu komut, **sub** değeri **administrator** olan ve **public key** ile **HS256** imzalanmış yeni bir **JWT** üretir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-09.webp)

Yeni JWT oluştu. Şimdi bu token’ı laboratuvardaki oturumumuzun cookie değeri olarak girip sayfayı yenileyelim.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-10.webp)

Sayfada yeni beliren “Admin Panel” bağlantısına tıklayıp admin panele erişelim.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-11.webp)

Admin panele eriştikten sonra carlos kullanıcısını silelim.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-12.webp)

Laboratuvarı başarıyla tamamladık.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-jwt-authentication-bypass-via-algorithm-confusion-lab-cozum-13.webp)

Tüm bu adımları jwt\_tool yerine Burp Suite'in JWT Editor eklentisi üzerinden de birebir gerçekleştirebilirsiniz: <https://portswigger.net/burp/documentation/desktop/testing-workflow/vulnerabilities/session-management/jwts>

Bu laboratuvarda, günümüzde modern kütüphanelerle birlikte artık daha az karşılaşılan ancak legacy sistemlerde, custom implementasyonlarda ve karmaşık mikroservis mimarilerinde hâlâ var olan JWT güvenliğinin temel açıklarından biri olan algorithm confusion saldırısını birlikte inceledik ve Expert seviyeli laboratuvarı başarıyla tamamlamış olduk.

**Kaynaklar:**

- [Algorithm confusion attacks](https://portswigger.net/web-security/jwt/algorithm-confusion)
- [GitHub - ticarpi/jwt\_tool: :snake: A toolkit for testing, tweaking and cracking JSON Web Tokens](https://github.com/ticarpi/jwt_tool)
- [CyberChef](https://gchq.github.io/CyberChef/)
- [Working with JWTs in Burp Suite](https://portswigger.net/burp/documentation/desktop/testing-workflow/vulnerabilities/session-management/jwts)

---
