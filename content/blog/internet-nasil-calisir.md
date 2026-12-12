---
title: "İnternet Nasıl Çalışır?"
summary: "Tarayıcıyı açtınız, www.google.com yazıp Enter’a bastınız. Arka planda neler olup bittiğini hiç merak ettiniz mi?! İnternette bir şey araştırırken — ya da tabiri caizse ‘internette sörf yaparken’ — çoğumuzun bir kez…"
publishedAt: "2025-04-15"
author: "Mirac Kayikci"
icon: "network"
topic: "code"
tags: ["dns", "three-way-handshake", "nasıl-çalışır", "internet", "tcp"]
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/internet-nasil-calisir-01.webp)

**Tarayıcıyı açtınız, www.google.com yazıp Enter’a bastınız. Arka planda neler olup bittiğini hiç merak ettiniz mi?!**  
 İnternette bir şey araştırırken — ya da tabiri caizse ‘internette sörf yaparken’ — çoğumuzun bir kez olsun merak ettiği bir konu bu. Bu yazıda, denizlerin ötesinden geçen ve zaman zaman köpek balıkları tarafından dişlenip koparılan internet kablolarından değil; bu sürecin bilgisayarımızda başlayan teknik ayrıntılarından bahsedeceğiz.

**Biraz daha geriye alalım:**

Bilgisayarımızın başına geçtik, güç tuşuna basarak sistemimizi başlattık. İşte internet bağlantımız da tam burada devreye giriyor.

Bilgisayarımız açıldığında, henüz yerel ağda bir IP adresi olmadığı için ilk olarak **DHCP protokolünü** kullanarak ağdan bir IP adresi talep eder. Bu DHCP talebi yerel ağda yayın (broadcast) şeklinde gönderilir ve özel bir MAC adresi (FF:FF:FF:FF:FF:FF) kullanılır, böylece ağdaki tüm cihazlara ulaşır.

“Merhaba, ben MAC adresi 00:1A:2B:3C:4D:5E olan bilgisayarım, bana bir IP adresi ver.”

Yayını alan **modem/router** gibi bir DHCP sunucusu, bilgisayara bir IP adresi önerir. Bilgisayar bu IP adresini kabul ettiğinde, artık yerel ağda bir kimliğe sahip olur. Modem (veya ağdaki ayrı bir DHCP sunucusu), DHCP havuzundan boş bir IP adresini (örneğin 192.168.1.10) seçerek bilgisayara gönderir. Bu işlem sırasında ayrıca DNS sunucusu adresi, varsayılan ağ geçidi (Gateway) ve alt ağ maskesi (Subnet Mask) gibi bilgileri de sağlar.

IP adresini aldıktan sonra, bilgisayar ağdaki diğer cihazlarla iletişim kurmak istediğinde, fiziksel katmanda iletişim kurabilmek için **MAC** adreslerine ihtiyaç duyar. Çünkü ağ katmanında iletişim IP adresleri üzerinden gerçekleşse de, **fiziksel katmanda** cihazlar MAC adresleri ile tanımlanır.

Bu durumda, bilgisayar belirli bir IP adresine sahip cihazın MAC adresini öğrenmek için **ARP** (Address Resolution Protocol) protokolünü kullanır. Öncelikle ARP tablosunu kontrol eder, eğer istenen IP’ye karşılık gelen MAC adresi tabloda yoksa, ağ içinde bir ARP isteği yayınlar. İlgili cihaz (örneğin modem) bu isteğe kendi MAC adresiyle yanıt verir ve bilgisayar, bu eşleşmeyi ARP tablosuna kaydeder.

Böylece bilgisayar, ağdaki cihazlarla etkin bir şekilde iletişim kurabilir hale gelir ve gerektiğinde modeme veya diğer cihazlara veri gönderebilir

Bilgisayarımız artık internete bağlanmaya hazırdır. Kullanıcı bir web adresi (örneğin [www.google.com](http://www.google.com)) yazdığında bilgisayar bu alan adının (Domain) hangi IP adresine karşılık geldiğini bilmez. Zira internet iletişimi IP adresleri üzerinden gerçekleşir; alan adları sadece insanlar için kolaylık sağlar. Bu yüzden bilgisayarımızın, bu alan adını bir IP adresine dönüştürmesi gerekir.

İlk adım olarak, işletim sistemi kendi içinde bulunan **hosts** dosyasını kontrol eder. Bu dosya, alan adları ile IP adreslerinin manuel olarak eşlendiği yerel bir listedir. Eğer www.google.com için burada bir karşılık bulunursa, DNS sorgusu yapılmadan doğrudan bu IP adresi kullanılır.

Eğer hosts dosyasında karşılık bulunamazsa, bilgisayar DHCP ile alınmış olan DNS adresine bir UDP paketi göndererek alan adının IP adresini sorar:

“www.google.com için IP adresini verir misin?”

Modem, gelen DNS sorgularını kendi üzerinden **ISP’nin** (İnternet Servis Sağlayıcısı) DNS sunucularına veya kullanıcı tarafından elle tanımlanmış (örneğin **CloudFlare DNS: 1.1.1.1**) DNS sunucularına yönlendirir.

DNS sunucusu bu isteğe **UDP protokolü** üzerinden “203.0.113.42” gibi bir IP adresiyle yanıt verir. Ancak bazı durumlarda DNS sunucusu istenilen alan adı için bir karşılık bulamazsa (örneğin alan adı hatalı yazılmışsa veya sunucu DNS kayıtlarına sahip değilse), **NXDOMAIN** (Non-Existent Domain) yanıtı döner. Bu durumda bilgisayarımız eğer birden fazla DNS sunucusu tanımlıysa (örneğin birincil ve ikincil DNS), ikinci DNS sunucusuna aynı sorguyu ileterek doğru yanıtı almaya çalışır.

Eğer bu ikincil sunucu da bir kayıt bulamazsa, DNS hiyerarşisindeki çözümleyici süreç devreye girer. **DNS çözümleyici** (recursive resolver), sorguyu **root DNS** sunucularına yönlendirir. Root sunucular, doğrudan IP adresini bilmez ancak ilgili **üst düzey alan adı sunucusuna** (Top-Level Domain, TLD) yönlendirir. Örneğin .com uzantılı bir alan adı sorgulanıyorsa, root sunucu bu sorguyu **.com TLD** sunucularına iletir.

TLD sunucuları, ilgili alan adının **yetkili isim sunucusunun** (authoritative name server) nerede olduğunu bildirir. Yetkili isim sunucusu, sorgulanan alan adına ait tüm DNS kayıtlarını barındıran ve bu kayıtları sağlayabilecek otoriteye sahip olan sunucudur. **Çözümleyici** (resolver) bu **authoritative** DNS sunucusuna ulaşarak nihayetinde doğru IP adresini alır ve bilgisayara döner. Bu işlem sonucunda DNS önbelleğinde (cache) saklanan veri sayesinde sonraki benzer sorgularda doğrudan yanıt verilebilir.

Hedef sunucunun IP adresini öğrenen bilgisayarımız artık bağlantı kurmaya hazırdır. Bilgisayar, www.google.com adresine bir istek göndermek üzere bir TCP bağlantısı başlatır.

Bu noktada oluşturulan veri iletişiminde hem **IP paketi** hem de **TCP segmenti** kullanılır:

**IP Başlığı alanları:**

- **Source IP (SIP):** Bilgisayarın IP adresi (örneğin 192.168.1.10)
- **Destination IP (DIP):** Hedef sunucunun IP adresi (örneğin 203.0.113.42)

**TCP Başlığı alanları:**

- **Source Port (SPort):** Bilgisayar tarafından rastgele seçilen bir port (örneğin 49152)
- **Destination Port (DPort):** Web sunucusu için genellikle 80 (HTTP) veya 443 (HTTPS)

Bu IP paketi, bilgisayarın yerel ağ geçidi olan modem/router üzerinden internete çıkarken **Network Address Translation (NAT)** işlemine tabi tutulur. Modem, iç ağdaki IP adresini (örneğin 192.168.1.10) kendi WAN IP adresiyle (örneğin 198.51.100.17) değiştirerek paketi dış ağa iletir. Bu işlem NAT (Network Address Translation) olarak adlandırılır. Kullanılan NAT türüne bağlı olarak, yalnızca kaynak IP adresi değiştirilebilir (**SNAT**), ya da hem kaynak IP adresi hem de kaynak port numarası değiştirilebilir (**PAT — Port Address Translation**).

Modem, NAT tablosuna iç IP ve port ile WAN IP ve port eşlemesini kaydeder (örneğin NAT tablosuna: **192.168.1.10:49152 →** 198.51.100.17**:62000** gibi).

Modem/Router’dan çıkan bu ilk SYN paketi internet üzerinden hedef sunucuya ulaşır. Sunucu bu SYN paketine yanıt olarak bir **SYN-ACK** paketi gönderir. Bu paketin alanları şöyledir:

- **Source IP:** 203.0.113.42 (Sunucu IP’si)
- **Destination IP:** 198.51.100.17 (Modem’in WAN IP’si)
- **Source Port:** 80
- **Destination Port:** 62000 (Modem tarafından NAT sırasında atanan dış port numarası)

Bu SYN-ACK paketi, modem/router üzerinde tutulan NAT tablosu aracılığıyla tanınır ve doğru iç IP’ye (192.168.1.10) ve orijinal porta (49152) yönlendirilir. Bilgisayar bu SYN-ACK paketine karşılık olarak bir ACK paketi gönderir ve böylece **üçlü el sıkışma** **(three-way handshake)** tamamlanır. Artık TCP bağlantısı kurulmuştur.

Three-way handshake’in temel amacı, bağlantı kuracak iki tarafın da aktif ve iletişim kurmaya hazır olduğunu doğrulamaktır. İlk **SYN** paketi bağlantı isteğini bildirir, gelen **SYN-ACK** yanıtı hem bağlantının kabul edildiğini hem de sunucunun bağlantıya hazır olduğunu gösterir. Son **ACK** paketi ise istemci bilgisayarın sunucunun hazır olduğunu doğruladığını ve veri alışverişine hazır olduğunu bildirir. Bu süreç sayesinde TCP bağlantısı güvenilir ve kontrollü bir şekilde oluşturulur ve TCP’nin güvenilir veri iletimi ilkesi yerine getirilmiş olur.

Bağlantı sağlandıktan sonra bilgisayarımız **HTTP** veya **HTTPS** protokolünü kullanarak web sitesinin içeriğini talep eder. HTTP (HyperText Transfer Protocol) veriyi açık şekilde iletirken, HTTPS (HTTP Secure) protokolü veriyi **TLS** (Transport Layer Security) ile şifreleyerek güvenli bir iletişim sağlar. HTTPS ile bağlantı kurulurken, sunucunun kimliği bir **SSL/TLS sertifikası** ile doğrulanır ve istemci ile sunucu arasında şifreli bir oturum başlatılır:

HTTP bağlantısı için, bilgisayarımız **“GET / HTTP/1.1”** gibi bir istek gönderir. HTTPS bağlantısında ise bu istek, **TLS şifrelemesi** altında şifreli biçimde iletilir. HTTPS’te önce **TLS el sıkışması** (TLS handshake) gerçekleştirilir; bu süreçte şifreleme anahtarları belirlenir ve tarafların kimlikleri doğrulanır. TLS oturumu kurulduktan sonra, HTTP isteği güvenli bir tünel üzerinden gönderilir.

Sunucu,HTTP bağlantısında bu talebe **“200 OK”** durum kodu ve web sitesinin içeriği (HTML, CSS, JavaScript, resimler gibi dosyalar) ile yanıt verir. HTTPS bağlantısında ise bu yanıt, şifreli olarak geri döner ve istemci tarafından çözülerek tarayıcıya sunulur. Tüm bu içerik TCP paketleri şeklinde parçalara ayrılarak bilgisayarımıza ulaşır.

Bilgisayarımız aldığı bu verileri birleştirip, tarayıcımızda görüntüleyerek kullanıcıya sunar.

Böylelikle internetteki veri alışverişinin detaylı ve teknik sürecini adım adım tamamlamış oluruz.

Görünüşte basit bir **‘web sitesine girme’** eyleminin arkasında; adres çözümleme, kimlik doğrulama, veri şifreleme, yönlendirme ve güvenilir bağlantı kurma gibi birçok farklı katmanda işleyen karmaşık ve koordineli bir sistem yer almaktadır. İnternetin bu yapı taşlarını anlamak, yalnızca kullanıcı olarak değil, aynı zamanda teknik bilgiye sahip bir birey olarak da bilinçli hareket etmenin temelini oluşturur.

---
