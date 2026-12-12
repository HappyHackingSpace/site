---
title: "PortSwigger “File path traversal, validation of file extension with null byte bypass” Lab — Çözüm…"
summary: "PortSwigger “File path traversal, validation of file extension with null byte bypass” Lab — Çözüm & Walkthrough Path Traversal Nedir? Path Traversal, uygulamada kullanılan dosya veya görsellere erişim sırasında dosya…"
publishedAt: "2025-09-14"
author: "Mirac Kayikci"
icon: "climb"
topic: "security"
tags: ["path-traversal", "web-security", "portswigger-lab", "walkthrough", "portswigger"]
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-01.webp)

### PortSwigger “File path traversal, validation of file extension with null byte bypass” Lab — Çözüm & Walkthrough

### **Path Traversal Nedir?**

Path Traversal, uygulamada kullanılan dosya veya görsellere erişim sırasında dosya yolunun doğrudan kullanıcı girdisiyle belirlenmesi nedeniyle ortaya çıkan bir güvenlik açığıdır. Dosya yolu içine özel payload’lar ekleyerek dizinler arasında gezebilir ve normalde erişilmemesi gereken sistem dosyalarına dışarıdan ulaşabilir.

> Daha fazla detay için: <https://portswigger.net/web-security/file-path-traversal>

### PortSwigger Web Security Academy üzerinden laboratuvarımızı incelemeye başlayalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-02.webp)

Bu laboratuvar, ürün görsellerinin görüntülenmesinde bir **path traversal** zafiyeti içermektedir. **Uygulama, kullanıcı tarafından sağlanan dosya adının beklenen dosya uzantısı ile bitip bitmediğini kontrol etmektedir.** Lab’ı çözmek için ***/etc/passwd*** dosyasının içeriğini elde etmemiz gerekiyor.

Lab’a başlamak için önce **ACCESS THE LAB** butonuna basıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-03.webp)

WE LIKE TO SHOP sayfasına geldik. Hedefimiz ürün görselleri olduğu için herhangi bir ürün görselinin üzerine gelip sağ tıklayıp **Resmi yeni sekmede aç** diyebiliriz. Harici olarak, sayfa içerisindeki görsel yoluna ulaşabileceğiniz farklı yöntemler de kullanılabilir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-04.webp)

Ardından karşımıza görsele ait bir URL çıkıyor.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-05.webp)

URL içerisindeki **filename** parametresini hedef alıyoruz. Bu noktada Burp Suite aracını açarak sayfa isteğini yakalıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-06.webp)

Sayfanın GET isteğini yakaladıktan Repeater sekmesine gönderebiliriz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-07.webp)

Şimdi labın asıl kısmına geldik. Lab açıklamasında belirtildiği gibi, uygulama kullanıcı tarafından sağlanan dosya adının beklenen dosya uzantısı ile bitip bitmediğini kontrol ediyor. Yani dosya uzantısının geçerli bir görsel uzantısı olması gerekiyor. Bu nedenle doğrudan ***../../../etc/passwd*** göndererek sonuca ulaşamıyoruz. ***../../../etc/passwd.jpg*** kullanmamız da mantıklı değil. Bu kontrolü **bypass** etmek için **null byte (%00)** kullanacağız.

Yani şöyle bir payload oluşturmamız gerekmekte:

***?filename=../../../etc/passwd%00.jpg***

Bu şekilde uygulama beklediği **.jpg** uzantısını görmüş olacak, ancak araya eklediğimiz **null byte** sayesinde aslında okunan dosya bizim istediğimiz */etc/passwd* dosyası olacaktır.

**Null byte (%00)**, birçok dilde string’in bittiğini gösteren özel bir karakterdir. Bu yüzden ***../../../etc/passwd%00.jpg*** ifadesi **.jpg** ile bitiyor gibi görünse de, dosya sistemi **%00** sonrası kısmı yok sayar ve **/etc/passwd** dosyası okunur.

> Daha fazla detay için: <https://en.wikipedia.org/wiki/Null_character>

Ardından isteği **Send** diyerek gönderdiğimizde, response içerisinde ***/etc/passwd*** dosyasının içeriği dönecektir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-08.webp)

Bu aşamada laboratuvarı çözmüş olduk. Lab’ın ana ekranına dönüp sayfayı yenilediğinizde ***Congratulations, you solved the lab!*** mesajını göreceksiniz

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-file-path-traversal-validation-of-file-extension-with-null-09.webp)

### Peki ne oldu?

Buraya kadarki süreç sadece **/etc/passwd** dosyası okundu gibi görünebilir.

Bir uygulamada path traversal açığı bulunduğunda ilk aşamada yalnızca sistem dosyaları okunur. Fakat uygulamanın **config dosyalarına** da erişilebilir. Bu dosyalarda veritabanı kullanıcı adı ve parolaları, **API key**’ler bulunabilir.

Elde edilen bilgilerle **veritabanına bağlanmak**, kullanıcı tablolarını okumak ve yönetici hesaplarına ait verileri görmek mümkün hale gelir. Bundan sonraki adımda ise uygulama üzerinde **yetki yükseltme**, **oturum devralma** hatta bazı senaryolarda **remote code execution (RCE)** gibi sonuçlara kadar gidebilecek bir zincir ortaya çıkar.

Sonuç olarak bir zafiyet üzerinden birden fazla **exploit chain** kurulabilir. Bu da bize uygulama güvenliğinin ne kadar kritik olduğunu gösterir.

---
