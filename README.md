# Görev 1
## Gün Projesi: Friends Database

Sosyal Medya hesaplarında Workintech ile ilgili yazdığın bir yazıyı gören biri de senin gibi Workintech'de eğitim almaya başlamış. Geçen gün sana ulaştı ve beraber kahve içmeye gittiniz. Sana süper bir fikri olduğunu söyledi. 

Bir platform kurmak istiyor: Üye olanlar arkadaşlarını da ekleyebilecek. Mesaj atabilecek, istediği bir yazıyı post edebilecek. Başkalarının yazdıklarını görebilecek. Sana çok tanıdık geldi :) Kendi de bir şeyler yapmaya başlamış ama tam tamamlayamamış. Senden de eksik yerlerde yardımcı olmanı istedi. Beraber oturup listeyi hazırladınız.

### 🛣️ ADIM 1: Routing Ekle
- [ ] `main.jsx` dosyasında uygulamayı `BrowserRouter` ile sarmala.
- [ ] `App.jsx`'de routeları ekle:
  - `/friends` -> `FriendsList` componentini render etsin.
  - `/login` -> `LoginForm` componetini render etsin.
  - `/friends/add` -> `AddForm` componentini render etsin.
  - `/` -> `FriendsList` componentini render etsin.

### 🔐 ADIM 2: LoginForm Componentini Oluştur
- [ ] `AddFriend.jsx`'den tasarım için referans alabilirsin.
- [ ] `username` inputunda placeholder **Username** olsun.
- [ ] `password` inputunda placeholder **Password** olsun.
- [ ] Submit butonunda metin olarak **SUBMIT** yazsın.
- [ ] Form submit edildiğinde `https://nextgen-project.onrender.com/api/s11d2/login` adresine form datasını POST etsin.
- [ ] **Test Kimlik Bilgileri:** `username: workintech` ve `password: wecandoit`

### 🏗️ ADIM 3: AuthContext Oluştur
- [ ] `contexts` klasörü yaratıp içinde `AuthContext.jsx` dosyası oluştur.
- [ ] `AuthContext` adıyla bir context create et.
- [ ] `AuthContext.Provider` return eden `AuthContextProvider` isimli Context Provider componenti oluştur.
- [ ] İçinde Auth için gerekli fonksiyonları ve state değişkenlerini tanımla (login post, isLoggedIn, authUserInfo vb.).
- [ ] `AuthContext.Provider`'a bunları value olarak vermeyi unutma.
- [ ] `App.jsx`'de uygulamayı bu provider ile sarmala.

### 💾 ADIM 4: Local Storage
- [ ] `hooks` klasörü içinde tanımlı `useLocalStorage` hookunu kullanarak gerekli bilgileri `s11d2` anahtarı ile localstorageda sakla ve gerekli durumlarda al.

### 🖼️ ADIM 5: Header Kontrolleri
- [ ] `Header.jsx`'de kullanıcı authenticated değil ise sadece **LOGIN** butonunu göster.
- [ ] Authenticated ise **FRIENDS LIST**, **ADD FRIEND**, **LOGOUT** butonlarını göster.
- [ ] Butonların ilgili routeları açmasını sağla.

### 👥 ADIM 6: FriendsList Componentinde Listeyi Göster
- [ ] `https://nextgen-project.onrender.com/api/s11d2/friends` adresine GET isteği at.
- [ ] Requestin headerında `authorization` anahtarının değeri olarak `token` bilgisini gönder.
- [ ] Gelen datayı ekranda göster.

### ➕ ADIM 7: Yeni Arkadaş Ekleme
- [ ] `AddFriend.jsx`'de yeni arkadaş için atılan isteğin headerında loginden gelen `token`ı gönder.

### 🛡️ ADIM 8: PrivateRoute (Korumalı Rotalar)
- [ ] Component klasörü içinde `PrivateRoute.jsx` isminde Protected route componenti oluştur.
- [ ] Authenticated user değilse `/login` sayfasına yönlendir (Redirect).

---

**Çalışma Dosyaları:**
`src/contexts/AuthContext.jsx`, `src/components/PrivateRoute.jsx`, `src/components/AddFriend.jsx`, `src/components/FriendsList.jsx`, `src/components/Header.jsx`, `src/components/LoginForm.jsx`, `src/App.jsx`, `src/main.jsx`