---
title: "PortSwigger “Forced OAuth profile linking” Lab - Çözüm & Walkthrough"
summary: "OAuth Zafiyeti Nedir? Kısacası OAuth , üçüncü taraf uygulamalara belirli kaynaklara erişim izni vermek için kullanılan bir yetkilendirme protokolüdür. Örneğin, bir web sitesine Google veya Facebook hesabınızla giriş…"
publishedAt: "2025-09-07"
author: "Mirac Kayikci"
icon: "unlock"
topic: "security"
tags: ["walkthrough", "portswigger", "portswigger-lab", "web-security", "oauth"]
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-01.webp)

### OAuth Zafiyeti Nedir?

Kısacası **OAuth**, üçüncü taraf uygulamalara belirli kaynaklara erişim izni vermek için kullanılan bir yetkilendirme protokolüdür. Örneğin, bir web sitesine Google veya Facebook hesabınızla giriş yaparken OAuth kullanılır.

Bir **OAuth zafiyeti**, uygulamanın bu yetkilendirme sürecini doğru şekilde uygulamamasıyla ortaya çıkar. Böyle durumlarda, örneğin **yetkisiz hesap erişimi** gerçekleşebilir. Bu da kullanıcının hesabının başka bir hesaba bağlanmasına olanak tanıyabilir. Bu yazıda inceleyeceğimiz senaryo da tam olarak bu tip bir durumdur: **Forced OAuth Linking**

*Daha detaylı bilgi için:* [*PortSwigger — W*hat is OAuth?](https://portswigger.net/web-security/oauth#what-is-oauth)

### Şimdi, **PortSwigger Web Security Academy** üzerinden laboratuvarımızı incelemeye başlayalım.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-02.webp)

Bu lab’da hatalı OAuth flow nedeniyle CSRF kullanarak kendi sosyal medya profilimizi admin hesabına bağlıyoruz. Ardından admin paneline erişip *carlos* kullanıcısını siliyoruz. Admin, exploit server’dan gönderilen her şeyi açar ve blog sitesinde her zaman oturumu aktiftir.

Giriş Bilgileri

- Blog hesabı: wiener : peter
- Sosyal medya profili: peter.wiener : hotdog

Öncelikle **ACCESS THE LAB** butonuna basarak zafiyet bulunduran web sitesine giriş yapıyoruz.  
Sağ üst köşede yer alan **My Account** → **Login** kısmına geliyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-03.webp)

Blog hesabı bilgilerini (wiener : peter) kullanarak gerekli alanları dolduruyoruz ve **Log in** butonuna basıyoruz. Başarılı girişten sonra **My Account** sayfasına yönlendiriliyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-04.webp)

Hesap detaylarında henüz bir **social profile username** bulunmadığını ve rolümüzün **normal user** olduğunu görüyoruz.

**Attach a Social Profile** seçeneğine tıklayarak OAuth sürecini başlatıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-05.webp)

Karşımıza çıkan sayfada bir **Social account Sign-in** ekranı yer almakta. Burada verilen sosyal medya profili bilgileri (peter.wiener : hotdog) ile giriş yapıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-06.webp)

Login sonrası karşımıza çıkan **Authorize** sayfası oldukça kritik bir noktadır. Burada uygulamanın sosyal medya hesabından almak istediği bilgileri görebiliriz ve normalde bu adımda onay vermemiz gerekir. Ancak bizim için önemli olan, OAuth sürecinde gönderilen isteği yakalayarak analiz etmektir.

Bu aşamada **Burp Suite**’i açıyor ve **Intercept on** durumuna getiriyoruz. Ardından Authorize sayfasındaki **Continue** butonuna bastığımızda istekler yakalanmaya başlar. İstekleri tek tek forward ederken, içerisinde **code** parametresinin bulunduğu GET isteğini yakalarız. Bu özel **code** değeri bizim için kritik olduğu için saklamamız gerekir. Bunun için isteğin üzerinde sağ tıklayıp **Copy URL** diyerek tam URL’yi kopyalayabilir veya yalnızca code parametresini not edebilirsiniz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-07.webp)

Code değerini aldıktan sonra isteği **Drop** ederek bağlantının tamamlanmasını engelliyoruz. Böylece ilgili sosyal medya profili kendi hesabımıza bağlanmamış olur. Çünkü bu profili birazdan admin hesabına bağlamak için kullanacağız.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-08.webp)

Ardından blog uygulamasının ana sayfasına dönüyor ve *Go to exploit server* butonuna tıklayarak exploit server’ı açıyoruz. Bu noktadan itibaren exploit hazırlama aşamasına geçiyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-09.webp)

Exploit server’ın içindeki **Craft a response** bölümünde öncelikle **Head** kısmını düzenleyerek işe başlıyoruz. Varsayılan 200 OK durum kodunu 302olarak değiştiriyor ve ek olarak bir Location parametresi ekliyoruz. Bu parametreye, bir önceki aşamada elde ettiğimiz code değerini içeren URL’yi yerleştiriyoruz. Böylece yönlendirme istediğimiz şekilde gerçekleşmiş oluyor.

200 OK yerine 302 kullanıyoruz çünkü header’da Location eklediğimiz için admin’i belirlediğimiz URL’ye yönlendirmemiz gerekiyor. Eğer 200 olarak kalsaydı, yanıt normal bir sayfa yüklemesi olarak işlenecek ve tarayıcı Location header’ını dikkate almayacağı için yönlendirme gerçekleşmeyecekti.

Bu işlem response’un **Head** kısmında yapıldığı için **Body** size kalmış. Ben örnek olarak ***Happy Hacking!*** yazdım.:)

> Diğer bir yöntem ise header’da 302 kullanmak yerine yanıtı 200 OK ile göndermektir. Bu durumda yönlendirmeyi Location header’ı ile değil, body içinde yapabiliriz. Örneğin aşağıdaki gibi bir iframe kullanarak elde ettiğimiz code parametresini içeren URL’i **src** ile gömebiliriz:

> <iframe src="YOUR-URL"></iframe>

> Bu yöntem de aynı amaca hizmet eder; admin sayfayı açtığında iframe sayesinde ilgili URL’e yönlendirilmiş olur.

Sonrasında hazırladığımız response’u **Store** butonuna basarak kaydediyoruz. Ardından **Deliver exploit to victim** seçeneğiyle hazırladığımız exploit’i admin kullanıcısına gönderiyoruz.

Ardından Access log kısmını kontrol edersek

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-10.webp)

10.0.4.73 gibi bir IP adresine sahip admin kullanıcısının hazırladığımız URL’i açtığını ve 302 durum kodu ile loglara düştüğünü görebiliriz.

Bir sonraki adım admin olarak giriş yapmak. Bunun için önce **My Account** sayfasına gidip, daha önce wiener : peter ile giriş yaptığımız blog hesabından **Log out** butonuna basarak çıkış yapıyoruz. Ardından tekrar **My Account** sayfasına gelerek bu kez **Login with social media** seçeneğini kullanıyoruz. Böylece admin yetkileriyle giriş yapmış oluyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-11.webp)

Artık bize verilen görevi tamamlamak için **Admin paneli**ni açıyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-12.webp)

Buradaki **Users** tablosunda bulunan *carlos* isimli kullanıcıyı **Delete** diyerek siliyoruz.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/portswigger-forced-oauth-profile-linking-lab-cozum-walkthrough-13.webp)

Sonrasında ekranda **“Congratulations, you solved the lab!”** mesajını görerek lab’ı başarıyla tamamlamış oluyoruz.

Bu uygulama ile birlikte **OAuth Profile Linking** zafiyetini pratikte test etmiş ve öğrenmiş olduk.

---
