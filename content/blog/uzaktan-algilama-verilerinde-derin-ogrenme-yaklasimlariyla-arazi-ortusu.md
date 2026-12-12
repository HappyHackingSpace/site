---
title: "Uzaktan Algılama Verilerinde Derin Öğrenme Yaklaşımlarıyla Arazi Örtüsü Tanıma"
summary: "Özet — Bu araştırma, günümüzün öncelikli çevresel ve coğrafi sorunlarına çözüm getirmeyi hedefleyen bir perspektifle uydu görüntü analizine odaklanmaktadır. İklim değişikliği, sürdürülebilir kaynak yönetimi, orman…"
publishedAt: "2025-07-21"
author: "Muhammed ŞEN"
icon: "layers"
topic: "ai"
tags: ["vgg19", "convolutional-neural-net", "deep-learning"]
---

**Özet — Bu araştırma, günümüzün öncelikli çevresel ve coğrafi sorunlarına çözüm getirmeyi hedefleyen bir perspektifle uydu görüntü analizine odaklanmaktadır. İklim değişikliği, sürdürülebilir kaynak yönetimi, orman takibi ve kentsel genişleme gibi kritik konulara yönelik çözümler arayışındaki bu çalışma, NaSC-TG2 ve Eurosat veri setleri üzerinde VGG19 ve ResNet50 modelleri kullanılarak gerçekleştirilmiştir. Özellikle NaSC-TG2 veri setinde VGG19 modeli ile elde edilen %99.32 gibi çarpıcı bir başarı oranı dikkat çekmektedir. Bu başarı, özellikle çevresel sorunlara odaklanan veri setlerinde VGG19 modelinin etkinliğini vurgulamaktadır.**

**Anahtar Kelimeler — Uydu Görüntüleri, Arazi Sınıflandırma, Derin Öğrenme, Sınıflandırma**

**Abstract — This research focuses on satellite image analysis with a perspective aimed at addressing contemporary environmental and geographical challenges. In the pursuit of solutions for critical issues such as climate change, sustainable resource management, forest monitoring, and urban expansion, the study utilized VGG19 and ResNet50 models on the NaSC-TG2 and Eurosat datasets. Particularly noteworthy is the striking success rate of 99.32% achieved with the VGG19 model on the NaSC-TG2 dataset. This achievement underscores the effectiveness of the VGG19 model, especially when applied to datasets concentrating on environmental issues.**

**Keywords — Satellite Images, Land Classification, Deep Learning, Classification**

### I. GİRİŞ

Günümüzde, uzaktan algılama teknolojileri, dünya genelindeki değişen arazi özelliklerini incelemek ve anlamak amacıyla geniş bir kullanım alanına sahiptir. Bu teknolojiler arasında, uydu görüntüleme sistemleri, yüksek çözünürlüklü ve geniş kapsamlı veri sağlama kapasitesi ile öne çıkmaktadır. Uydu görüntülerinden elde edilen bu veriler, tarım, çevre izleme, kentsel planlama, felaket yönetimi ve askeri uygulamalar gibi birçok alanda önemli bilgiler sağlamaktadır. Bu bağlamda, arazi sahnesi sınıflandırması, uydu görüntü verilerinin analizi için temel bir öneme sahiptir. Arazinin farklı özelliklerini belirleme ve sınıflandırma yeteneği, tarım alanlarının izlenmesinden ormanlık alanların envanterine kadar birçok uygulama alanında değerli bilgiler sunmaktadır. Ayrıca, arazi sahnesi sınıflandırması, doğal kaynakları etkili bir şekilde yönetme, çevresel değişiklikleri izleme ve acil durum müdahalelerini optimize etme gibi önemli karar alma süreçlerinde kullanılmaktadır. Bu çalışma, uydu görüntü verileri kullanılarak arazi sahnesi sınıflandırması üzerine odaklanmaktadır. Uydu görüntülerinden elde edilen zengin ve büyük ölçekli veri setlerini kullanarak, farklı arazi tiplerini tanımlamak ve sınıflandırmak için geliştirilen yöntemler, çeşitli uygulama alanları için önemli bir potansiyele sahiptir. Bu bağlamda, çalışmanın amacı, uydu görüntülerinden arazi sahnesi sınıflandırmasının yöntemlerini geliştirmek ve bu teknolojinin pratik uygulamalarını artırmaktır.

A. Literatür Taraması

Uydu görüntülerinden arazi sahnesi sınıflandırması konusundaki literatürdeki çeşitli çalışmalar, farklı metodolojiler ve veri setleri kullanarak önemli katkılarda bulunmuştur. Bir çalışmada, karmaşık dokular, arka planlar ve küçük nesnelerle başa çıkabilen bir yöntem önerilmiştir. İki derin öğrenme modelinin içsel birleşimi ve özellik seçimi, Bayesian optimizasyon ile ayarlanan hiperparametrelerle eğitilerek elde edilen model, AID, UC-Merceds ve WHU-RS19 veri setlerinde state-of-the-art tekniklere göre daha iyi bir performans sergilemiştir [%96.3, %95.6 ve %97.8] [1]. Diğer bir çalışma, Tiangong-2 uzaktan algılama görüntülerinden oluşturulan geniş ölçekli “NaSC-TG2” veri setini sunmuştur. Bu veri seti, özellikle

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-01.webp)*Çalışmanın Akış Şeması*

doğal sahne sınıflandırma algoritmalarının gelişimine katkı sağlamak üzere tasarlanmış olup, 20,000 görüntüden oluşmaktadır. NaSC-TG2'nin büyük ölçekli olması, sınıflar arasında yüksek farklılık ve benzerlik içermesi, ve diğer veri setlerinden farklı bir uzaysal ölçek ve görüntüleme performansı sunması gibi avantajları bulunmaktadır [2]. Evrişimli sinir ağlarının zorluklarına çözüm getiren bir diğer çalışma, VGG-19 ağının son dört katmanını iyileştirerek sınıflandırma performansını artırmış ve model parametrelerini azaltarak etkinliği artırmıştır. Bu yöntemin başarısı, dört farklı genel veri seti üzerinde yapılan deneylerle doğrulanmıştır [3]. Uzaktan algılama sahne sınıflandırması için geliştirilmiş bir yöntem öne çıkaran bir diğer çalışmanın deneysel sonuçları, zaman serisi uydu görüntülerinden elde edilen mekânsal verileri kullanarak diğer sınıflandırma yöntemlerini %87 hedef doğrulukla aştığını göstermektedir [4]. Son olarak Sentinel-2 uydu görüntüleriyle yapılan bir çalışma, önerilen veri setiyle %98.57 başarı elde ederek yama tabanlı arazi sınıflandırma yöntemi geliştirdi. Bu sistem, yer gözlem uygulamalarına olanak tanımanın yanı sıra arazi kullanımı ve örtüsü değişikliklerini tespit etmede de kullanışlıdır [5]. Bu çalışmalar, uydu görüntüleri üzerinden yapılan arazi sahnesi sınıflandırmasının modern uzaktan algılama uygulamalarının geliştirilmesine ve çeşitli sektörlerdeki karar alıcılarına değerli bilgiler sunmaya yönelik önemli adımlar olduğunu vurgular. Ayrıca literatürde bu çalışmaya benzer birçok çalışma görüldüğünden farklı çalışmalardaki farklı veri setleri ve modellerdeki başarı oranları da aşağıda Tablo 1’de halinde verilmiştir NaSC-TG2 veri seti üzerinde farklı modellerle ulaşılan başarı oranları Tablo 2’ de verilmiştir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-02.webp)*Tablo 1: Farklı Veri Setler ve Modelleri üzerinde İki Farklı Modelin Başarı oranı[6]*![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-03.webp)*Tablo 2: NaSC-TG2 Veri Setinde Farklı Modellerin Başarı Oranları[2]*

**II. METOT**

Uzaktan algılama teknolojileri, dünya genelindeki değişen arazi özelliklerini incelemek ve anlamak amacıyla geniş bir kullanım alanına sahiptir. Bu teknolojiler arasında, uydu görüntüleme sistemleri, yüksek çözünürlüklü ve geniş kapsamlı veri sağlama kapasitesi ile öne çıkmaktadır. Uydu görüntülerinden elde edilen bu veriler, tarım, çevre izleme, kentsel planlama, gibi birçok alanda önemli bilgiler sağlamaktadır.

Bu çalışmada da belirli teknikler kullanarak anlatılan sorunlara çözüm sağlamak asıl amaçtır çalışmanın bu bölümünde teknik anlamda nelerin yapıldığı nasıl yapıldığı ve başlıca aşamaların ne olduğuyla alakalı bir akış şeması yukarıda verilmiştir. Akış şemasında çalışmanın adım adım nasıl ilerlediği gösterilmiştir.

A. Veri Seti

- NaSC-TG2 Tiangong-2 uzaktan algılanan görüntülerden oluşturulan NaSC-TG2 adlı yeni bir veri kümesinin doğal sahne sınıflandırması için kullanımı açıklanmaktadır. Bu veri kümesi, özellikle doğal sahne sınıflandırması için uzaktan algılama sınıflandırma algoritmalarını geliştirmeyi amaçlayarak açıklama verilerini genişletmek ve zenginleştirmek amacını taşımaktadır. NaSC-TG2, eşit olarak bölünmüş 10 farklı sahne sınıfına ait toplam 20,000 görüntü içermekte olup, her bir sahne sınıfına ait görüntüler 128x128 piksel boyutunda ve 100 m mekansal çözünürlüğe sahiptir. Google Earth’ten elde edilen diğer veri kümeleriyle karşılaştırıldığında, NaSC-TG2, yeni mekansal ölçeğe ve görüntüleme performansına sahip zengin doğal manzaralara odaklanmaktadır[2].

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-04.webp)*NaSC-TG2 Veri setinden Bir Görüntü*

- EuroSAT Eurosat, arazi kullanımı ve arazi örtüsü sınıflandırması için bir veri kümesi ve derin öğrenme ölçütüdür. Veri seti, 13 spektral bandı kapsayan ve 10 sınıftan oluşan toplam 27.000 etiketli ve coğrafi referanslı görüntüden oluşan Sentinel-2 uydu görüntülerine dayanmaktadır[7][8].

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-05.webp)*EuroSat Veri Seti*

B. Kullanılan Teknolojiler

Bu çalışmadada veri setleri üzerinde değerli sonuçlar elde edebilmek için bir çok model ve eğitim aşaması için yararlı olacağına inanılan kütüphaneler kullanılmıştır bunlar:

- Resnet50 (Residual Network 50): Derin öğrenme için popüler bir evrişimli sinir ağı mimarisidir. Geriye dönük bağlantılar ekleyerek, eğitim sırasında ortaya çıkan gradyan kaybını azaltarak daha derin ağların eğitilmesini kolaylaştırır[9].
- VGG19 (Visual Geometry Group 19): 19 katmanlı evrişimli sinir ağı mimarisi olan VGG19, basit, homojen bir yapıya sahiptir ve genellikle nesne tanıma ve sınıflandırma görevlerinde kullanılır[10].
- TensorFlow: Makine öğrenimi için uçtan uca açık kaynaklı bir platformdur. Araştırmacıların ML’deki en son teknolojiyi kullanmasına ve geliştiricilerin ML destekli uygulamaları kolayca oluşturup dağıtmasına olanak tanıyan kapsamlı ve esnek bir araç, kitaplık ve topluluk kaynakları ekosistemine sahiptir[11].
- Keras, yüksek seviyeli bir derin öğrenme API’sidir ve evrişimli sinir ağları (CNN) ve rekürren sinir ağları (RNN) gibi modellerin hızlı ve kolay bir şekilde oluşturulmasını sağlar. TensorFlow, Theano ve Microsoft Cognitive Toolkit gibi altta yatan düşük seviyeli kütüphaneleri destekler, araştırmacılar ve geliştiriciler için hızlı prototip oluşturmayı kolaylaştırır[12].
- Early Stopping: Eğitim sırasında modelin performansının belirli bir ölçüt üzerinden izlenmesini sağlayan bir tekniktir. Belirli bir noktada performansın artık iyileşmediği veya aşırı öğrenmeye yol açtığı durumda eğitimi durdurur[13].
- V100 GPU: NVIDIA® V100 Tensor Core, yapay zeka (AI), yüksek performanslı hesaplama (HPC), veri bilimi ve grafikleri hızlandırmak üzere geliştirilen en gelişmiş veri merkezi GPU’sudur. Bu GPU, NVIDIA Volta mimarisi kullanılarak tasarlanmıştır ve 16 ile 32GB bellek konfigürasyonlarına sahiptir. Tek bir GPU içinde 32 CPU’nun performansını sunarak, veri bilimcileri, araştırmacılar ve mühendislerin bellek kullanımını optimize etmek yerine bir sonraki AI yeniliğini tasarlamaya daha fazla zaman ayırmasına olanak tanır. Bu özellikleriyle V100 Tensor Core, ileri düzeyde GPU hızlandırma çözümleri sunmaktadır[14].

C. Model Seçimi

Bu çalışmada, iki farklı önceden eğitilmiş model olan ResNet50 ve VGG19 değerlendirildi. Her iki model de uygun özellik çıkarmak ve sahne sınıflandırması görevini gerçekleştirmek için kullanılan popüler derin öğrenme modelleridir.

Veri setleri üzerinde her iki modeli içeren deneyler gerçekleştirildi ve elde edilen sonuçlara göre, VGG19 modeli daha iyi performans gösterdi. VGG19 modeli, özellikle eklenen özel katmanlar ve eğitim parametreleri ile birlikte kullanıldığında, veri seti üzerinde daha etkili sonuçlar elde etti. Bu sonuçlar, VGG19'un bu özel uygulama için daha uygun olduğunu göstermektedir. VGG19'un seçilmesi ayrıca, modelin eğitim sürecindeki hızlı prototip oluşturma yetenekleri ve kolay anlaşılır yapısı nedeniyle tercih edilmiştir. Keras kütüphanesinin sunduğu kullanıcı dostu arayüz, modelin özelleştirilmesi ve uyarlanması sürecini kolaylaştırmıştır. Sonuç olarak, bu çalışmanın hedeflerine en iyi uygunluğu gösteren ve en iyi performansı sağlayan model olarak VGG19'un seçilmesine karar verildi.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-06.webp)*Tablo 3: Modellerin Veri Setleri Üzerindeki Başarı Oranları*

D. Eğitim

Bu araştırma kapsamında, NaSC-TG2 veri kümesi kullanılarak uzaktan algılanan uydu görüntülerinden arazi sahnelerini sınıflandırmak amacıyla VGG19 mimarisini içeren bir derin öğrenme modeli eğitildi. Veri kümesi, eğitim ve test veri kümeleri olarak iki bölüme ayrıldı ve modelin performansını değerlendirmek üzere çeşitli yöntemler kullanıldı.

Eğitim öncesi, model, ImageNet veri kümesinde önceden eğitilmiş ağırlıklarla başlatıldı. Bu başlangıç noktası, modelin temel özellikleri daha etkili bir şekilde öğrenmesini sağlamak amacıyla tercih edildi.

Eğitim süreci iki aşamada gerçekleştirildi. İlk aşamada, modelin tüm katmanları eğitildi ve en iyi performans elde edilen ağırlıklar kaydedildi. İkinci aşamada, modelin belirli katmanları “ince ayar” yapılarak eğitildi; bu, modelin daha spesifik özellikleri öğrenmesine olanak tanıdı. Eğitim süreci boyunca, modelin performansını izlemek ve aşırı öğrenmeyi önlemek için doğrulama veri kümesi kullanıldı. Ayrıca, eğitim sırasında erken durdurma ve en iyi modelin kaydedilmesi gibi stratejiler uygulandı. Bu şekilde de overfitting olma ihtimali büyük oranda engellendi.

Eğitim sonunda test verilerinde elde edilen %99.32'lik başarı oranı, modelin genel olarak yüksek doğruluk elde ettiğini göstermiştir. Bu başarı, NaSC-TG2 veri kümesi üzerinde derin öğrenme modelinin etkili bir şekilde eğitildiğini ve arazi sahnelerini başarıyla sınıflandırdığını vurgulamaktadır. Bu süreçte V100 GPU’nun yüksek performansı, eğitim sürecini hızlandırarak başarı oranına olumlu katkı sağlamıştır.

Eğitimin sonucunda veri setinde buluna 10 sınıfı içeren test veri setinde yapılan denemelerde ulaşılan başarı oranı, F-Score değerleri ve tek tek sınıflardan elde edilen sonuçlar aşağıdaki gibidir.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-07.webp)*Test Verilerinden Elde Edilen Sonuçlar*

Eğitim sonucunda, ayrıca elde edilen sonuçlara karşılık kayıp değerler ve her epochtaki başarı oranını gösteren grafikler ortaya çıkmıştır. Grafiklerde daha net şekilde de görülmüştür ki eğitimin artan bir başarı oranı ve buna karşılık azalan bir loss değer grafiği bulunmaktadır.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-08.webp)*Eğitim Başarı Oranı Grafiği*![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-09.webp)*Eğitimdeki Loss Değer Grafiği*

Test veri setinde yapılan denemelerde oluşturulan modelin görüntüleri yüksek oranda tanıdığı ve sonuçların kayda değer bir yükseklikte olduğu somut şekilde kanıtlanmıştır.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-10.webp)*Test Verileri Sonuçları — 1*![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-11.webp)*Test Verileri Sonuçları — 2*

Ayrıca dışardan farklı verilerle denemeler yapılmış ve bu denemelerde de yüksek oranda doğru tahmin yapmıştır. Aşağıdaki görselde sınıflandırmada numarası belirtilen sınıfı doğru bilmiş ve çöl olduğu tahmini doğru yapmıştır.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/uzaktan-algilama-verilerinde-derin-ogrenme-yaklasimlariyla-arazi-ortusu-12.webp)*WHU-RS19 Veri Setinden Çöl Görseli[15][16]*

**III. TARTIŞMA VE SONUÇ**

Bu araştırma, uzaktan algılanan uydu görüntülerinden arazi sahnelerini sınıflandırmak amacıyla VGG19 mimarisini kullanan bir derin öğrenme modeli üzerine odaklanmıştır. NaSC-TG2 veri kümesi üzerinde gerçekleştirilen eğitim süreci, başlangıçta ImageNet veri kümesinde önceden eğitilmiş ağırlıklar kullanılarak başlatılmıştır. İki aşamalı bir eğitim süreci uygulanmış, ilk aşamada tüm katmanlar eğitilmiş ve en iyi performans elde edilen ağırlıklar kaydedilmiştir. İkinci aşamada ise belirli katmanlarda ince ayar yapılarak modelin daha spesifik özellikleri öğrenmesi sağlanmıştır.

Eğitim süreci boyunca aşırı öğrenmeyi önlemek ve modelin performansını izlemek amacıyla doğrulama veri kümesi kullanılmıştır. Erken durdurma ve en iyi modelin kaydedilmesi gibi stratejiler uygulanarak modelin daha genelleştirilebilir özellikler öğrenmesi hedeflenmiştir.

Elde edilen %99.32'lik başarı oranı, modelin NaSC-TG2 veri kümesi üzerinde etkili bir şekilde eğitildiğini ve arazi sahnelerini başarıyla sınıflandırdığını göstermektedir. Bu başarı, V100 GPU’nun yüksek performansının eğitim sürecini hızlandırarak katkı sağladığını göstermektedir.

Sonuç olarak, bu çalışma, derin öğrenme modellerinin uzaktan algılamada etkili bir şekilde kullanılabilirliğini vurgulamakta olup, gelecekteki benzer araştırmalara ilham kaynağı olabilir.

Ayrıca ileride yapılacak benzer çalışmalarda daha çok sınıfa sahip daha büyük bir veri seti oluşturulursa tarım arazilerinin yıllık takibi, orman tahribi vb. gibi birçok önemli konunun çözümü de sağlanabilir.

**REFERANSLAR**

[1]. Hamza, Ameer, et al. “An Integrated Parallel Inner Deep Learning Models Information Fusion with Bayesian Optimization for Land Scene Classification In Satellite Images.” IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (2023).

[2]. Zhou, Zhuang, et al. “NaSC-TG2: Natural scene classification with Tiangong-2 remotely sensed imagery.” IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing 14 (2021): 3228–3242.

[3]. Liu, Zongyin, et al. “Scene classification for remote sensing images with self‐attention augmented CNN.” IET Image Processing 16.11 (2022): 3085–3096.

[4]. Xu, Xiaowei, et al. “A novel approach for scene classification from remote sensing images using deep learning methods.” European Journal of Remote Sensing 54.sup2 (2021): 383–395.

[5]. Helber, Patrick, et al. “Eurosat: A novel dataset and deep learning benchmark for land use and land cover classification.” IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing 12.7 (2019): 2217–2226.

[6]. Olga Russakovsky, Jia Deng, Hao Su, Jonathan Krause, Sanjeev Satheesh, Sean Ma, Zhiheng Huang, Andrej Karpathy, Aditya Khosla, Michael Bernstein, Alexander C. Berg, and Li Fei-Fei, “ImageNet Large Scale Visual Recognition Challenge,” International Journal of Computer Vision (IJCV), vol. 115, no. 3, pp. 211–252, 2015.

[7]. Helber, P., Bischke, B., Dengel, A., & Borth, D. (2019). Eurosat: A novel dataset and deep learning benchmark for land use and land cover classification. IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing.

[8]. Helber, P., Bischke, B., Dengel, A., & Borth, D. (2018). Introducing EuroSAT: A Novel Dataset and Deep Learning Benchmark for Land Use and Land Cover Classification. In IGARSS 2018–2018 IEEE International Geoscience and Remote Sensing Symposium (s. 204–207). IEEE.

[9]. He, Kaiming, et al. “Deep residual learning for image recognition.” Proceedings of the IEEE conference on computer vision and pattern recognition. 2016.

[10]. Simonyan, Karen, and Andrew Zisserman. “Very deep convolutional networks for large-scale image recognition.” arXiv preprint arXiv:1409.1556 (2014).

[11]. Developers, TensorFlow. “TensorFlow.” Zenodo (2022).

[12]. Ketkar, Nikhil, and Nikhil Ketkar. “Introduction to keras.” Deep learning with python: a hands-on introduction (2017): 97–111.

[13]. Prechelt, Lutz. “Early stopping-but when?.” Neural Networks: Tricks of the trade. Berlin, Heidelberg: Springer Berlin Heidelberg, 2002. 55–69.

[14]. NVIDIA. (n.d.). NVIDIA V100 Tensor Core. Retrieved April 20, 1993, from <https://www.nvidia.com/>

[15]. Xia, G.-S., Yang, W., Delon, J., Gousseau, Y., Sun, H., & MaÎtre, H. (2010). Structural high-resolution satellite image indexing. In Symposium: 100 Years ISPRS — Advancing Remote Sensing Science. Vienna, Austria.

[16]. Dai, D., & Yang, W. (2011). Satellite Image Classification via Two-Layer Sparse Coding With Biased Image Representation. IEEE Transactions on Geoscience and Remote Sensing, 8(1), 173–176

---
