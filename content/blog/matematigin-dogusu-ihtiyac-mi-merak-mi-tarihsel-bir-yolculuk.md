---
title: "Matematiğin Doğuşu: İhtiyaç mı, Merak mı ? Tarihsel bir yolculuk"
summary: "Matematiğin Doğuşu: İhtiyaç mı, Merak mı ? Tarihsel bir yolculuk Matematik sözcüğü, M.Ö. 500'lü yıllarda Pisagorcular tarafından kullanılmaya başlanarak hayatımıza girdi. Kelime anlamı “öğrenilmesi gereken şey”, yani…"
publishedAt: "2025-03-19"
author: "Büşra Balıkçıoğlu"
icon: "piheptomino"
topic: "ideas"
tags: ["algorithms", "mathematics", "math", "math-history", "matrix"]
---

### Matematiğin Doğuşu: İhtiyaç mı, Merak mı ? Tarihsel bir yolculuk

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/matematigin-dogusu-ihtiyac-mi-merak-mi-tarihsel-bir-yolculuk-01.webp)

Matematik sözcüğü, M.Ö. 500'lü yıllarda Pisagorcular tarafından kullanılmaya başlanarak hayatımıza girdi. Kelime anlamı “öğrenilmesi gereken şey”, yani bilgidir. Bu tarihten önce matematik için “yer ölçümü” anlamına gelen “geometri” kelimesi kullanılıyordu ve eski uygarlıklar farklı terimler tercih ediyordu.

Ancak değişmeyen bir şey var: Matematik, özünde evreni nicel özellikleriyle algılama yeteneğine dayanır ve insan deneyiminin ayrılmaz bir parçası olarak günlük yaşamın pratik ihtiyaçlarına çözüm sunar. Bu yüzden, insanlığın başlangıcından itibaren matematiğin varlığından söz edebiliriz.

Arkeolojik bulgulara, yani yazılı metinlere baktığımızda ise matematiğin M.Ö. 3000–2000 yılları arasında Mısır ve Mezopotamya’da sistematik hale geldiğini görüyoruz. İlginçtir ki, Mezopotamya matematiği hakkında Antik Mısır matematiğinden daha fazla bilgiye sahibiz. Bunun sebebi, Mezopotamyalıların yazılarını kil tabletlere kazımış olmalarıdır. Bu tabletler incelendiğinde, Mezopotamya matematiğinin lise 2 düzeyinde olduğu anlaşılıyor.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/matematigin-dogusu-ihtiyac-mi-merak-mi-tarihsel-bir-yolculuk-02.webp)*İstanbul Arkeoloji Müzesi’ nde sergilenen bir kil tablet*

Kayıtlar, bu uygarlıkların matematiği yalnızca günlük hayatta değil, bilim ve mühendislik gibi alanlarda da kullandığını gösteriyor. Sümerler tarafından temelleri atılan ve Babilliler tarafından geliştirilen bu matematik mirası, günümüzde kullandığımız birçok sistemin öncüsü oldu. Öyle ki, Pisagor teoremini Pisagor’dan yaklaşık 1000 yıl önce bildiklerini, trigonometrinin temellerini attıklarını ve bazı ikinci dereceden polinomların çözümlerini yaptıklarını biliyoruz. Ancak negatif ve irrasyonel sayılar henüz keşfedilmediği için yalnızca belirli türdeki denklemler çözülebiliyordu. Mezopotamyalılar, 60 tabanlı bir sayı sistemi kullanmışlardı. Bu sistem, işlemleri hızlandırdığı için Mezopotamya’da matematiğin Mısır’dakinden daha hızlı gelişmesine katkı sağlamış olabilir. Ayrıca bugün kullandığımız 60 dakika, 60 saniye gibi zaman ölçümleri de buradan geliyor. Bu da matematiğin tarih boyunca tüm insanlık için ortak bir kültür oluşturduğunu gösteriyor.

Antik Mısır matematiği hakkında elimizde daha az bilgi var. Bunun sebebi, İskenderiye Kütüphanesi’nin tahrip edilmesi ve Mısırlıların yazılarını papirüsler üzerine kaydetmiş olması. Papirüs, ortalama 300 yıl dayanabildiği için pek çok belge günümüze ulaşamamıştır. Ancak özel koşullarda korunmuş ve günümüze kadar gelmiş iki önemli papirüs sayesinde Mısır matematiği hakkında az da olsa bilgi sahibiyiz. Bunlardan biri Rhind (Ahmes) Papirüsü’dür ve şu anda British Museum’da sergilenmektedir. Diğeri ise Moskova Müzesinde bulunan Moskova Papirüsü’dür.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/matematigin-dogusu-ihtiyac-mi-merak-mi-tarihsel-bir-yolculuk-03.webp)*Rhind(Ahmes) Parpirüsünden bir görsel*

Bu papirüsler, matematik öğrenmek ve öğretmek amacıyla yazılmış problemlere ve çözümlerine yer vermektedir. İçerik bakımından günümüzdeki sekizinci sınıf matematiği düzeyindedir: birim kesirler, doğrusal denklemler, üçgen ve dörtgenlerin alanları, trigonometriye giriş, dairenin alanı ve benzer üçgenler gibi konular içerir.

Örneğin, Rhind Papirüsü’nde yer alan 64. soru, ekmek paylaşımı ile ilgilidir:

100 ekmek, 10 işçi arasında paylaştırılacaktır. Ancak işçilerin her biri farklı oranlarda ekmek alacaktır. En az ekmek alan işçi 1 ekmek alırken, diğerleri belirli bir orana göre artan miktarda ekmek alacaktır. Peki, her işçinin alacağı ekmek miktarını nasıl hesaplarız?

Çözüm:

Sabit oranı n olarak alırsak:

1 + (1+n) + (1+2n) + … + (1+9n) = 100

10 + 45n = 100

n = 2

Buna göre ekmek dağılımı: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 şeklinde olacaktır.

Bu paylaşımı bir algoritma ile ifade edecek olsak nasıl sorardık? Muhtemelen şöyle:

Bir firavun, N işçiye toplam T ekmeği dağıtmak istiyor. Ancak işçiler eşit ekmek almayacak. En az ekmek alan işçi 1 ekmek alacak ve her sonraki işçi, önceki işçiden belirli bir oranda daha fazla ekmek alacak. İşçilerin alacağı ekmek miktarlarını hesaplayan bir fonksiyon yazın.

Matematiğin doğuşu hakkında kesin bir yanıtımız olmasa da, en çok bilinen iki görüş şunlardır:

Birinci görüş, M.Ö. 800 yıllarında Mısır’ı gezen Yunan tarihçi Herodotos’a aittir. Ona göre, matematik Mısır’da doğmuştur. Nil Nehri’nin her yıl taşmasıyla toprak sahiplerinin sınırları belirsiz hale gelir ve vergilendirme için devletin “geometrici”leri ölçümler yaparak bu sınırları yeniden belirlerdi. Yani, geometri ihtiyaca dayalı olarak gelişmiştir. Eğer Antik Mısır’a bir zaman makinesiyle gitseydik, büyük ihtimalle aşağıdakine benzer bir problemin içinde kendimizi bulurduk:

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/matematigin-dogusu-ihtiyac-mi-merak-mi-tarihsel-bir-yolculuk-04.webp)

Antik Mısır’da, Nil Nehri her yıl taşarak toprak sahiplerinin sınırlarını değiştiriyor. Su çekildiğinde, matematikçilerin yeni sınırları hesaplayıp vergi miktarlarını belirlemesi gerekiyor. Geçen yıl her 10 m² toprak için 1 çuval mısır vergi alınırken, bu yıl her 8 m² toprak için 1 çuval mısır alınacak.

Girdi: Geçen seneki vergi miktarı (çuval mısır)

Çıktı: Yaklaşık toprak alanı (m²) ve ödenmesi gereken vergi (çuval mısır)

İkinci görüş ise Aristoteles’e aittir. Ona göre de matematik Mısır’da doğmuştur ancak bunun sebebi tarımsal ihtiyaçlar değil, rahiplerin can sıkıntısıdır. O dönemde Mısır’daki entelektüel sınıf rahiplerdi ve geçimleri halk veya devlet tarafından sağlandığı için düşünmeye, keşfetmeye bolca vakitleri vardı. Başkalarının satranç gibi oyunlar icat ettiği gibi, onlar da geometri ve aritmetiği geliştirmiş olabilirler. Örneğin, Rhind Papirüsü’nde d çapındaki bir dairenin alanını yaklaşık olarak hesaplamak için kullanılan yöntem şöyledir:

d kenarlı bir kare, her kenarı üç eşit parçaya bölünecek şekilde bölünür. Dört köşedeki alanlar atıldığında, geriye kalan bölge d çapındaki dairenin alanına yaklaşık olarak eşit olur.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/matematigin-dogusu-ihtiyac-mi-merak-mi-tarihsel-bir-yolculuk-05.webp)

Bu yöntemi kullanarak dairenin alanını yaklaşık olarak hesaplayan bir fonksiyon yazacak olsak, soruyuşu şekilde sorabilirdik:

Girdi: d (çap)

Çıktı: Dairenin yaklaşık alanı

Dairenin alanının nasıl hesaplanacağının bilinmemesi bir kenara muhtemelen düzgün bir daire çizmenin bile mümkün olmadığı bir dönemde, “Dairenin yaklaşık alanını nasıl hesaplarız?” Sorusundan yola çıkılarak bu şekilde pratik bir yöntemi ortaya koymak gibi bir uğraş, birinin can sıkıntısından kendine görev edindiği bir keşif veya bir toprak sahibinin ihtiyacından doğmuş yeni bir meslek dalının işi olabilir.

Aristo’ nun görüşünün Heredotos’ un görüşünden daha doğru olduğunu gösteren hiç bir kanıt yok. Yine de ben can sıkıntısından kurtulmanın en doğru ve kalıcı yolunun sadece merak ve öğrenme isteğinin tatmin edilmesinin keşfi olarak kabul ediyorum bu olayı. Çünkü çok eskiden beri kafamı meşgul eden bir soruya güzel bir yanıt olabilir. Uğrunda sonsuza kadar yaşamaya değer bir uğraş varsa bu nedir? Eğer şu anda bir iksir içip ölümsüz olacağınızı söylesem çok mutlu olurdunuz eminim, peki sonra? Sonsuza kadar ne yapabilirsiniz, sonsuza kadar ne yapılabilir hayatta ? Değerlerimiz , inançlarımız, milli duygularımız, insanlarla kurduğumuz tüm ilişkiler, tüm duygularımız ve düşüncelerimiz… Yaşamımızı anlamlı kıldığını düşündüğümüz her şey bu kadar uzun bir süre söz konusu olduğunda, bir gün anlamsızlaşacaktır. Bana göre insana sonsuza kadar zevk verecek, can sıkıntısı ve anlam arayışından uzak tutacak iki şey var sadece; “Sanat” ve “Bilim”. Bu iki uğraş da ihtiyaçlara hitap eder, etmelidir de. Ancak sanat ve bilimi icra etmemizin altında ihtiyaçtan önce bu ilkel dürtü yatar. Sonsuza kadar kalsa bile, anlamını yitirmeyecek bir “şey” üretmek ve sonsuza kadar uğraşsak dahi yaşamımızı anlamlı kılmaya devam edecek o uğraş.

---
