---
title: "Python’ın Yapı Taşları: Değişkenler, Veri Tipleri ve Operatörler"
summary: "Merhaba bu yazımda sizlere Python’ın temel konusu olan değişkenlerin, bazı özelliklerinden ve değişken isimlendirmelerinden bahsedeceğim. DEĞİŞKENLER(VARIABLES) Bir veriyi içerisinde depolayan birime değişken denir.…"
publishedAt: "2025-11-21"
author: "İbrahim Şahin"
icon: "code"
topic: "code"
tags: ["programming-languages", "variables", "python"]
---

Merhaba bu yazımda sizlere Python’ın temel konusu olan değişkenlerin, bazı özelliklerinden ve değişken isimlendirmelerinden bahsedeceğim.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/pythonin-yapi-taslari-degiskenler-veri-tipleri-ve-operatorler-01.webp)

#### DEĞİŞKENLER(VARIABLES)

Bir veriyi içerisinde depolayan birime değişken denir. Değişkeni bir kutuya benzetebilirsiniz. Bir değişken oluşturduğunuzda, değer bu kutunun içerisine atılır ve orada sizin için saklanır.

Python, dinamik yapıda bir yazım modeline sahiptir. Bu model sayesinde, bir satırda **string** (metin) olarak tanımladığınız bir değeri, bir sonraki kod satırında bambaşka bir türe dönüştürebilirsiniz. Değişkenlerin başlangıçta belirli bir tipe sabitlenme zorunluluğu yoktur.

Python’da değişkenlerin ve ifadelerin tipleri kod yazılırken değil, **run-time** (çalışma esnasında) belirlenir. Böylece her işlem sırasında değişkenler farklı değerler ve türler alabilir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/pythonin-yapi-taslari-degiskenler-veri-tipleri-ve-operatorler-02.webp)

### Değişken Oluşturma Sözdizimi (Syntax)

Python’da bir değişken oluşturmak, diğer dillere kıyasla oldukça zahmetsizdir. Bir değişkeni oluşturmak için şu basit formülü izleriz:

[Değişken İsmi] = [Değer]

Burada dikkat etmeniz gereken en önemli parça **atama operatörü** olan eşittir (=) işaretidir. Matematikteki "eşitlik" anlamından farklı olarak yazılımda bu işaret, **"sağdaki değeri al ve soldaki ismin içine koy"** anlamına gelir.

```
name= "HHS"  
age= 21
```

- **İsim (Sol Taraf):** Kutunun üzerindeki etikettir. Çağırmak istediğimizde bu ismi kullanırız.
- **Değer (Sağ Taraf):** Kutunun içine konulan veridir (HHS veya 21).
- **Veri Tipi:** Eğer atadığınız değer metinsel bir ifadeyse (string), mutlaka tırnak işaretleri ("" veya '') içerisinde yazılmalıdır. Sayısal değerlerde tırnak kullanılmaz.

### Değişken İsimlendirmede “Olmazsa Olmaz” Kurallar

Python yorumlayıcısının (interpreter) kodunuzu hatasız çalıştırabilmesi için bazı katı kurallara uymanız gerekir:

- **Sayı ile Başlayamaz:** Değişken isminin ilk karakteri mutlaka bir harf veya alt çizgi (\_) olmalıdır.
- ✅ ogrenci1 (Doğru)
- ❌ 1ogrenci (Hatalı - SyntaxError verir)
- **Boşluk İçeremez:** Değişken isimleri tek parça olmalıdır. Kelimeleri ayırmak için boşluk yerine alt çizgi kullanılır.
- ✅ kullanici\_adi
- ❌ kullanici adi
- **Özel Karakterler Yasaktır:** Sadece harf, rakam ve alt çizgi (\_) kullanabilirsiniz. (@, $, % gibi işaretler kullanılamaz).
- **Büyük/Küçük Harf Duyarlıdır (Case Sensitive):** age, Age ve AGE Python için üç farklı değişkendir.

### Kritik Konu: Türkçe Karakter Kullanımı

Python 3 ile birlikte teknik olarak Türkçe karakterler (ç, ş, ğ, ü, ö, ı) değişken isimlerinde kullanılabilse de, profesyonel dünyada bu **kesinlikle önerilmez.**

Neden Türkçe Karakter Kullanmamalıyız?

1. **Evrensellik:** Yazdığınız kodun dünyanın başka bir ucundaki (veya farklı klavye düzenine sahip) bir geliştirici tarafından da görüntülenebilmesi gerekir.
2. **Kütüphane Çakışmaları:** Bazı harici kütüphaneler veya sunucu ortamları ASCII karakter seti dışında kalan harfleri yanlış yorumlayabilir.

**Doğrusu Nedir?** Değişken isimlerinde İngilizce karakter setini kullanın.

- ❌ müşteri\_yaşı = 30
- ✅ musteri\_yasi = 30 (Veya daha iyisi İngilizce: customer\_age)

### Python’ın Tercihi: Snake Case

Kodun okunabilirliğini artırmak için Python topluluğunun kabul ettiği bir standart vardır: **Snake Case**. Bu standarda göre tüm harfler küçük yazılır ve kelimeler birbirinden alt çizgi (\_) ile ayrılır.

Snake Casekullanici\_giris\_tarihiPython Değişkenleri (Önerilen)

Camel CasekullaniciGirisTarihiGenellikle JavaScript/Java

Pascal CaseKullaniciGirisTarihiPython Sınıf (Class) İsimleri

Medium yazınızın devamı niteliğinde, int, float ve str kavramlarını net ve akılda kalıcı bir şekilde anlatan bölümü hazırladım.

### Python’ın Yapı Taşları: Temel Veri Tipleri

Değişkenleri birer kutu olarak hayal etmiştik. Peki, bu kutuların içine ne tür eşyalar koyabiliriz? Python’da en sık kullanacağınız üç temel “eşya” (veri) tipi vardır. Python dinamik bir dil olduğu için bu tipleri ezberlemenize gerek yoktur, ancak ne olduklarını bilmek hayati önem taşır.

### 1.Tamsayılar (Integer — int)

Matematikte bildiğimiz, kesirli kısmı olmayan sayılardır. Pozitif, negatif veya sıfır olabilirler.

**Kullanım Alanı:** Adet sayarken, yaş belirtirken veya sosyal medyada bir gönderinin beğeni sayısını gösterirken kullanılır.

- **Örnek:** 5, -12, 2000

### 2. Ondalıklı Sayılar (Float — float)

İçerisinde küsurat barındıran sayılardır. Python’da ondalık kısmı ayırmak için **virgül değil, nokta (.)** kullanılır.

- **Kullanım Alanı:** Para birimleri, ölçümler (kilo, boy), ortalamalar veya hassas matematiksel hesaplamalarda kullanılır.
- **Örnek:** 3.14, 19.99, 0.005

### 3. Metinsel İfadeler (String — str)

Yazı, karakter veya sembol dizileridir. Python’un bir veriyi string olarak algılaması için o verinin mutlaka **tırnak işaretleri** (“ “ veya ‘ ‘) içine yazılması gerekir.

- **Kullanım Alanı:** İsimler, mesajlar, adresler, e-postalar.
- **Örnek:** "Merhaba", 'Python', "123"

```
x1= 21 #int  
x2= 100.101 #float   
x3= "HappyHackingSpace" #str  
x4= "72" #str
```

### Dikkat: “10” ile 10 Aynı Şey Değildir!

Yeni başlayanların en sık düştüğü tuzak buradadır.

- x = 10 (Bu bir **int** değeridir, matematiksel işleme girer. 10 + 5 = 15 eder.)
- y = "10" (Bu bir **str** değeridir, bir resim veya kelime gibidir. "10" + "5" derseniz Python bunları yan yana yapıştırır ve size "105" sonucunu verir.)

Python’da bir verinin tipini merak ediyorsanız type() fonksiyonunu kullanarak kutunun içinde ne tür bir veri olduğunu sorabilirsiniz:

```
sayi = 50  
print(type(sayi))   
# Output: <class 'int'>
```

### Operatörler: Verilerle İşlem Yapmak

Operatörler, değişkenler ve değerler üzerinde işlem yapmamızı sağlar. Python’da verileri manipüle etmek için kullandığımız temel araçlardır.

#### 1. Aritmetik Operatörler

Bunlar temel matematiksel işlemler için kullanılır:

```
a = 10  
b = 3  
  
print(a + b)  # Toplama: 13  
print(a - b)  # Çıkarma: 7  
print(a * b)  # Çarpma: 30  
print(a / b)  # Bölme: 3.333…  
print(a % b)  # Mod (Bölümden kalan): 1  
print(a ** b) # Üs Alma: 1000 (10 üzeri 3)
```

#### 2. Karşılaştırma Operatörleri

Bunlar iki değeri karşılaştırır ve sonuç olarak **True** (Doğru) veya **False** (Yanlış) değerini döndürür:

```
x = 5  
y = 10  
  
print(x == y) # Eşittir: False  
print(x != y) # Eşit Değildir: True  
print(x > y)  # Büyüktür: False  
print(x < y)  # Küçüktür: True  
print(x >= y) # Büyük veya eşittir: False  
print(x <= y) # Küçük veya eşittir: True
```

#### 3. Mantıksal Operatörler

Bunlar koşulları birleştirmek için kullanılır:

```
is_sunny = True       # hava_gunesli  
is_weekend = False    # hafta_sonu  
  
print(is_sunny and is_weekend) # AND (VE): False (Her ikisi de True olmalı)  
print(is_sunny or is_weekend)  # OR (VEYA): True (En az biri True olmalı)  
print(not is_sunny)            # NOT (DEĞİL): False (Değeri tersine çevirir)
```

Gerçek hayat örneği:

```
is_raining = False # yagmur_yagiyor mu? Hayır.  
print(not is_raining)   
# Çıktı: True (Yağmur yağmadığı için, 'not' operatörü durumu tersine çevirip True yapar)
```

### Hepsini Bir Araya Getirelim

Şimdi değişkenleri, veri tiplerini ve operatörleri kullanan basit bir program yazalım:

**Bir dikdörtgenin alanını hesaplama:**

```
length = 10.5  # Uzunluk  
width = 5.2    # Genişlik  
  
area = length * width  # Alan hesabı  
  
print("Dikdörtgenin alanı:", area)
```

**Output:** Dikdörtgenin alanı: 54.6

### Veri Tipi Dönüşümleri (Type Casting)

Python’da kod yazarken bazen elinizdeki verinin tipi, yapmak istediğiniz işlem için uygun olmayabilir. Örneğin, matematiksel bir toplama işlemi yapmak istiyorsunuzdur ancak elinizdeki sayı aslında bir “metin” (string) formatındadır.

İşte bu gibi durumlarda, bir veri tipini başka bir veri tipine manuel olarak çevirmemiz gerekir. Buna **Type Casting** denir.

Python’da en sık kullanacağınız 3 dönüşüm fonksiyonu şunlardır:

#### A. String’den Sayıya Dönüşüm (int() ve float())

Genellikle kullanıcıdan veri aldığımızda veya dosya okuduğumuzda, sayılar bize string (metin) olarak gelir ("50", "3.14" gibi). Bunlarla matematiksel işlem yapabilmek için onları sayıya çevirmeliyiz.

- **int()**: Veriyi tamsayıya çevirir.
- **float()**: Veriyi ondalıklı sayıya çevirir

```
number_1 = "20"  
number_2 = "5"  
  
# Dönüşüm yapmadan toplarsak (String birleştirme):  
print(sayi_1 + sayi_2)   
# Output: 205 (Metinleri yan yana yapıştırdı!)  
  
# Dönüşüm yaparak toplarsak (Matematiksel toplama):  
toplam = int(sayi_1) + int(sayi_2)  
print(toplam)  
# Output: 25 (Gerçek toplama işlemi yaptı)
```

#### B. Sayıdan String’e Dönüşüm (str())

Bazen de sayısal bir sonucu, bir metin mesajının içine eklemek isteriz. Python, metinlerle (string) sayıları (int/float) doğrudan toplamanıza (yan yana yazmanıza) izin vermez. Hata almamak için sayıyı metne çevirmeliyiz.

- **str()**: Veriyi metne çevirir.

```
age = 21  
message = "Benim yaşım: " + age   
# HATA! (TypeError: String ile int toplanamaz)  
  
# DOĞRUSU:  
message = "Benim yaşım: " + str(age)  
print(mesaj)  
# Output: Benim yaşım: 21
```

#### Float ve Int Arasındaki Dönüşüm

- Bir **Float**’ı **Int**’e çevirirseniz, Python virgülden sonraki kısmı **atıp** sadece tamsayıyı alır (Yuvarlama yapmaz, siler).
- Bir **Int**’i **Float**’a çevirirseniz, sonuna .0 ekler.

```
pi = 3.14159  
tam_sayi_hali = int(pi)  
print(tam_sayi_hali)  
# Output: 3 (Küsürat silindi)  
  
puan = 90  
ondalikli_hali = float(puan)  
print(ondalikli_hali)  
# Output: 90.0
```

**⚠️ Kritik Uyarı:** Dönüşüm yapacağınız verinin mantıklı olması gerekir. Örneğin "100" metnini sayıya çevirebilirsiniz, ancak "Merhaba" metnini sayıya çevirmeye çalışırsanız Python hata (ValueError) verir. Çünkü "Merhaba"nın matematikte bir karşılığı yoktur.

### Kullanıcıdan Veri Alma: input() Fonksiyonu

Şu ana kadar yazdığımız kodlarda değişkenlerin değerlerini (isim, yaş, sayı) kodun içine elle yazdık. Buna “Statik Kod” denir. Ancak gerçek hayatta programlar, kullanıcı ile etkileşime geçer.

Python’da kullanıcıdan bilgi almak için input() fonksiyonunu kullanırız. Bu fonksiyon, programı durdurur, kullanıcının klavyeden bir şeyler yazıp Enter tuşuna basmasını bekler ve yazılan değeri alıp bir değişkenin içine atar.

**Kullanımı:**

```
isim = input("Lütfen adınızı giriniz: ")  
print("Hoşgeldin " + isim)
```

Bu kod çalıştığında:

- Ekrana “Lütfen adınızı giriniz: “ yazar.
- Kullanıcı ismini yazana kadar bekler.
- Yazılan ismi isim değişkenine atar.

#### ⚠️ Çok Önemli Kural: Her Şey Bir String’dir!

input() fonksiyonu, kullanıcı sayı bile girse, bu veriyi programın içine **her zaman String (metin)** türünde alır.

Eğer kullanıcıdan aldığınız sayılarla matematiksel işlem yapacaksanız, bir önceki başlıkta öğrendiğimiz **Type Casting (Dönüştürme)** işlemini yapmanız zorunludur.

**Hatalı Örnek:**

```
number1 = input("Birinci sayıyı girin: ") # Kullanıcı 10 girsin  
number2 = input("İkinci sayıyı girin: ")  # Kullanıcı 20 girsin  
  
print(number1 + number2)  
# Output: 1020 (Çünkü metin olarak yan yana yapıştırdı!)
```

**Doğru Örnek (Dönüştürme Yapılmış):** Kullanıcıdan veriyi alırken hemen o anda int() veya float() parantezine alarak sorunu çözeriz.

```
# int(input(...)) yapısına dikkat edin  
sayi1 = int(input("Birinci sayıyı girin: "))   
sayi2 = int(input("İkinci sayıyı girin: "))  
  
toplam = sayi1 + sayi2  
print("Toplama Sonucu:", toplam)  
# Çıktı: Toplama Sonucu: 30
```

**Kısa Bir Özet:**

- Metin alacaksanız -> input()
- Tamsayı alacaksanız -> int(input())
- Ondalıklı sayı alacaksanız -> float(input())

### Modern Çıktı Alma Yöntemi: f-strings

Kod yazarken en sık yaptığımız işlemlerden biri, elimizdeki değişkenleri anlamlı bir cümlenin içine yerleştirmektir.

Eskiden (veya acemi yönteminde) değişkenleri ve metinleri birleştirmek için + işareti kullanılırdık. Bu yöntem hem yorucudur hem de hata yapmaya çok açıktır. Çünkü sayısal değişkenleri str() ile çevirmeyi unutursanız program hata verir. Ayrıca boşlukları elle ayarlamak gerekir.

Python 3.6 ile hayatımıza giren **f-strings** (formatted strings), bu işi inanılmaz derecede kolaylaştırdı.

#### Nasıl Kullanılır?

Tek yapmanız gereken, tırnak işaretinden hemen önce kodun başına küçük bir f harfi koymak ve değişkenleri süslü parantez {} içine yazmaktır.

**Eski ve Zor Yöntem (****+ ile):**

```
isim = "HHS"  
yas = 21  
  
# Sürekli tırnak aç-kapa yapmalı ve boşluklara dikkat etmelisiniz.  
# Ayrıca 'yas' değişkenini str() içine almazsanız hata verir!  
print("Merhaba, benim adım " + isim + " ve " + str(yas) + " yaşındayım.")
```

Yeni ve Pratik Yöntem (f-string ile):

```
isim = "HHS"  
yas = 21  
  
# Değişkenleri { } içine koymanız yeterli.  
# Tip dönüşümü yapmanıza bile gerek kalmaz!  
print(f"Merhaba, benim adım {isim} ve {yas} yaşındayım.")
```

#### Sadece Değişken Değil, İşlem de Yapabilirsiniz!

f-string’lerin süslü parantezleri { } içine sadece değişken değil, doğrudan matematiksel işlem veya Python kodu da yazabilirsiniz.

```
number = 5  
  
# Parantez içinde çarpma işlemi yapıyoruz  
print(f"Sayının 3 katı: {number * 3} eder.")  
# Çıktı: Sayının 3 katı: 15 eder.
```

**Özetle:** Kodunuzda metin ve değişkeni birleştirecekseniz, hiç düşünmeden f-string kullanın. Hem kodunuz daha temiz görünür hem de yazması çok daha hızlıdır.

### Kodun Görünmeyen Kahramanları: Yorum Satırları (Comments)

Kod yazmak sadece bilgisayara emir vermek değildir; aynı zamanda o kodu okuyacak olan insanlara (veya 6 ay sonraki kendinize) rehberlik etmektir. Bazen yazdığımız bir formülün neden orada olduğunu veya karmaşık bir işlemin mantığını not düşmek isteriz.

Python’da bu notlara **Yorum Satırı (Comment)** denir. Yorum satırları, program çalıştırıldığında Python yorumlayıcısı (interpreter) tarafından **tamamen görmezden gelinir.** Yani programın hızına veya çalışmasına hiçbir etkisi yoktur; onlar sadece insanlar içindir.

#### Nasıl Kullanılır?

Python’da yorum satırı eklemek için **# (diyez/hash)** işareti kullanılır. Bu işaretten sonra satır sonuna kadar yazılan her şey "yorum" olarak kabul edilir.

1. **Tek Satırlık Yorumlar:** Genellikle kodun üzerine veya yanına kısa açıklamalar yapmak için kullanılır.

```
# Bu satır program tarafından okunmaz.  
print("Python harika!") # Burası da okunmaz.
```

**2. Çok Satırlık Yorumlar:** Eğer çok uzun bir açıklama yapacaksanız, her satıra # koymak yerine üç tırnak (""" veya ''') kullanabilirsiniz.

```
"""  
Bu program kullanıcıdan vize ve final  
notlarını alarak, üniversite not ortalamasını  
hesaplamak için yazılmıştır.  
"""  
print("Hesaplama Başlıyor...")
```

#### İyi Yorum vs. Kötü Yorum (Best Practices)

Yorum satırı kullanmak bir sanattır. Her satıra yorum yazmak kodunuzu kirletir. Kod zaten **ne** yaptığını söyler, yorum satırı **neden** yaptığını söylemelidir.

**❌ Kötü Kullanım (Gereksiz):**

```
x = 5 # x'e 5 değerini ata  
# (Bunu zaten kodu okuyan herkes görüyor)
```

✅ İyi Kullanım (Açıklayıcı):

```
# Sunucu zaman aşımına uğramasın diye bekleme süresini artırdık  
time.sleep(10)
```

**Özetle**

Bu yazıda Python dünyasına hızlı bir giriş yaparak değişkenlerin mantığını, veri tiplerinin önemini ve temiz kod yazma kurallarını inceledik. Artık değişkenleri (variables) nasıl yöneteceğinizi ve kullanıcıdan nasıl veri alacağınızı biliyorsunuz.

Umarım bu rehber, Python öğrenme serüveninizde size sağlam bir temel oluşturmuştur.

---
