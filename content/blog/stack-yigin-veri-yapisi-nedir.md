---
title: "Stack(Yığın) Veri Yapısı Nedir?"
summary: "Stack , Türkçede “yığın” olarak adlandırılan soyut bir veri yapısıdır ve gerçek hayattaki sandıklar ya da saklama kaplarına benzetilebilir. Bu yapıda veriler, üzerine üst üste konulan tabaklar gibi sıralanır; yani en…"
publishedAt: "2025-07-14"
author: "hevidar tekin"
icon: "layers"
topic: "code"
tags: []
---

***Stack****, Türkçede “yığın” olarak adlandırılan soyut bir veri yapısıdır ve gerçek hayattaki sandıklar ya da saklama kaplarına benzetilebilir. Bu yapıda veriler, üzerine üst üste konulan tabaklar gibi sıralanır; yani en son eklenen veri her zaman en üstte yer alır ve ilk erişilen eleman olur. Bu çalışma prensibine* ***LIFO (Last In, First Out)****, yani “son giren ilk çıkar” denir. Stack, temel olarak bir diziye (array) benzer şekilde sıralı veri tutabilir; ancak en önemli farkı, veri ekleme ve çıkarma işlemlerinin yalnızca yığının en üstünden yapılabilmesidir. Böylece Stack, programlamada sıralı verilerle çalışırken, verilerin eklenme ve çıkarılma düzenini kontrol etmek için sıkça kullanılır.*

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/stack-yigin-veri-yapisi-nedir-01.webp)

*Stack veri yapısında bazı terimler vardır. Bu terimleri bilmek sizin için oldukça iyi olacaktır.*

***1-Top/Peek:*** Stack’in en üstündeki elemanı çıkarmaz, sadece gösterir. Yani veri yığından kaldırılmaz, yalnızca değeri döndürülür.

***2-Push:*** Stack’e yeni bir veri eklemek için kullanılır. Eklenen veri her zaman en üste (top’a) yerleştirilir.

***3-Pop:***Stack’in en üstündeki veriyi (top) çıkarmak için kullanılır. Bu işlem, hem veriyi döndürür hem de yığından çıkarır.

***4-isEmpty:*** *Yığının boş olup olmadığını kontrol eder.*

#### ***Stack Yapısı Nerelerde Kullanılır?***

*Stack yapısı, günlük hayatta aslında fark etmeden sıkça kullandığımız bir mantığı temsil eder. Örneğin, bir yazılımda geri alma (undo) işlemi yaparken en son yaptığınız işlem ilk geri alınır; bu tam bir Stack örneğidir. Web tarayıcılarında ziyaret ettiğiniz sayfalar da Stack şeklinde tutulur ve “geri” tuşuna bastığınızda en son girdiğiniz sayfa ekrandan çıkar. Kitapları veya tabakları üst üste dizdiğinizde, en üsttekini ilk alırsınız; bu da gerçek hayatta Stack mantığına bir örnektir. Telefonlarda uygulama geçmişi (Back Stack) de aynı şekilde işler; bir önceki uygulama ekranına dönebilmek için en son açtığınız ekran kapatılır. Bilgisayarlarda fonksiyon çağrıları, oyunlardaki hamle geri alma işlemleri ya da programlama dillerinde parantez kontrolü gibi işlemler de yine Stack yapısı kullanılarak gerçekleştirilir. Kısacası, Stack mantığı hem yazılımda hem günlük yaşantımızda karşımıza çıkan temel bir sistemdir.*

```
using System;  
  
class Node{  
public int Data;  
public Node Next;  
  
public Node(int data){  
this.Data=data;  
this.Next=null;  
}  
}  
class Stack{  
private Node top;  
    // Push: Eleman ekleme  
public void push(int data){  
Node newNode = new Node(data);  
newNode.Next=top;  
top=newNode;  
}  
    // Pop: Eleman çıkarma  
public void pop(){  
if(IsEmpty()){  
 throw new InvalidOperationException("Stack boş!");  
}  
int value= top.Data;  
top=top.Next;  
return value;  
  
}  
 // Peek (Top): En üstteki elemana bakma  
public void peek(){  
if(IsEmpty()){  
throw new InvalidOperationException("Stack boş");  
}  
return top.Data;  
  
}  
public bool IsEmpty()  
    {  
        return top == null;  
    }  
}  
class program{  
static void main(){  
Stack stack = new Stack();  
stack.push(86);  
stack.push(21);  
stack.push(11);  
console.WritLine("Top element"+ stack.peek()); // 11  
  
console.WritLine("Pop"+ stack.Pop()); //11 çıkarılır  
  
console.WritLine("Top element after pop "+ stack.peek()); // 21  
  
  
}  
  
}  
  
  
}
```

---
