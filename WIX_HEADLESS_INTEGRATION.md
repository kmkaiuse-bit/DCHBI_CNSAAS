# Wix Headless 整合指南：React 前端與 Wix 後端對接

本指南適用於 **方案一（獨立部署）** 架構。在此架構下，React Minisite 部署在 Vercel (子網域)，而數據和業務邏輯保留在 Wix 主站。

---

## 核心概念：Wix Headless

Wix 提供了一套官方的 SDK (`@wix/sdk`)，允許外部的 React 應用程式直接與 Wix 後端通訊。這意味著你可以在 React 網站上：

- ✅ 讀取 Wix CMS (內容管理系統) 的文章/數據
- ✅ 提交表單到 Wix CRM (聯絡人列表)
- ✅ 使用 Wix Bookings 或 eCommerce 功能

---

## 方法一：使用官方 SDK (推薦用於 CMS 內容讀取)

這是最安全且現代的做法。

### 1. 安裝依賴 (在 React 專案中)

```bash
npm install @wix/sdk @wix/events @wix/crm @wix/data
```

根據你需要的功能安裝對應模組：
- `@wix/data` - 用於 CMS 數據讀取
- `@wix/crm` - 用於聯絡人管理
- `@wix/events` - 用於事件處理

### 2. 初始化 Wix Client

在 React 代碼中建立一個 Client 實例。你需要去 [Wix 開發者中心](https://dev.wix.com) 獲取 **Client ID**。

```javascript
// src/wixClient.js
import { createClient, OAuthStrategy } from '@wix/sdk';
import { items } from '@wix/data'; // 假設我們要讀取 CMS

const wixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: 'YOUR_WIX_CLIENT_ID', // 從 Wix Headless Setup 獲得
  }),
});

export default wixClient;
```

### 3. 在 React 頁面中獲取數據

例如，要在 Minisite 的 "What's New" 區塊顯示 Wix 後台的文章：

```jsx
// src/components/WhatsNew.jsx
import { useEffect, useState } from 'react';
import wixClient from '../wixClient';

const WhatsNew = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        // 查詢 Wix CMS 中名為 'News' 的集合
        const results = await wixClient.items.query('News').find();
        setNews(results.items);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {news.map(item => (
        <div key={item._id}>
          <h3>{item.title}</h3>
          <p>{item.shortDescription}</p>
          <img src={item.imageUrl} alt={item.title} />
        </div>
      ))}
    </div>
  );
};

export default WhatsNew;
```

---

## 方法二：使用 HTTP Functions (推薦用於表單提交)

對於設計圖中的 **Footer Contact Form (聯絡表單)**，我們希望將資料存入 Wix 的 "Contact List" 或發送通知給管理員。使用 **Wix Velo** 的 API 功能是最簡單的。

### 步驟 1：在 Wix 後台編寫 API (Velo)

1. 進入 **Wix 編輯器** → 開啟 **Dev Mode**
2. 在 **Public & Backend** 區域，新建檔案 `http-functions.js`
3. 編寫一個接收 POST 請求的函數

```javascript
// Wix Backend: http-functions.js
import { ok, badRequest, serverError } from 'wix-http-functions';
import wixCrm from 'wix-crm-backend';

export async function post_submitContactForm(request) {
  // 設定 CORS 標頭
  const headers = {
    "Access-Control-Allow-Origin": "https://minisite.dchbi.com", // 你的 React 網址
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };

  // 處理 OPTIONS 預檢請求
  if (request.method === "OPTIONS") {
    return {
      status: 200,
      headers: headers
    };
  }

  try {
    const body = await request.body.json();

    // 驗證必填欄位
    if (!body.name || !body.email) {
      return badRequest({
        headers: headers,
        body: { error: "Name and email are required" }
      });
    }

    // 1. 建立聯絡人
    const contactId = await wixCrm.createContact({
      "firstName": body.name,
      "emails": [body.email],
      "phones": body.phone ? [body.phone] : [],
    });

    // 2. (可選) 添加備註
    if (body.message) {
      await wixCrm.addNote(contactId, body.message);
    }

    // 3. (可選) 打標籤
    await wixCrm.labelContact(contactId, ["Minisite Inquiry"]);

    return ok({
      headers: headers,
      body: {
        message: "Success",
        contactId: contactId
      }
    });

  } catch (error) {
    console.error("Error creating contact:", error);
    return serverError({
      headers: headers,
      body: { error: error.message }
    });
  }
}
```

### 步驟 2：在 React 前端呼叫這個 API

在你的 React `DCHBIDesign.jsx` 的表單提交事件中：

```jsx
// src/components/DCHBIDesign.jsx
const [formData, setFormData] = useState({
  name: '',
  companyName: '',
  email: '',
  phone: '',
  message: ''
});
const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: null });

const handleInputChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitStatus({ loading: true, success: false, error: null });

  try {
    // 呼叫你剛剛在 Wix 建立的 API
    // URL 格式通常是: https://your-wix-site.com/_functions/submitContactForm
    const response = await fetch('https://www.dchbi.com/_functions/submitContactForm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      setSubmitStatus({ loading: false, success: true, error: null });
      // 重置表單
      setFormData({
        name: '',
        companyName: '',
        email: '',
        phone: '',
        message: ''
      });
      alert('Message sent successfully! We will contact you soon.');
    } else {
      throw new Error(data.error || 'Submission failed');
    }
  } catch (error) {
    console.error('Error:', error);
    setSubmitStatus({
      loading: false,
      success: false,
      error: error.message
    });
    alert('Failed to send message. Please try again.');
  }
};

// 在表單的 JSX 中使用
<form className="w-full space-y-4" onSubmit={handleSubmit}>
  <div>
    <label className="block text-white/80 text-xs mb-1">Name *</label>
    <input
      type="text"
      name="name"
      value={formData.name}
      onChange={handleInputChange}
      required
      className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
    />
  </div>
  <div>
    <label className="block text-white/80 text-xs mb-1">Company Name</label>
    <input
      type="text"
      name="companyName"
      value={formData.companyName}
      onChange={handleInputChange}
      className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
    />
  </div>
  <div>
    <label className="block text-white/80 text-xs mb-1">Email *</label>
    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleInputChange}
      required
      className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
    />
  </div>
  <div>
    <label className="block text-white/80 text-xs mb-1">Phone</label>
    <input
      type="tel"
      name="phone"
      value={formData.phone}
      onChange={handleInputChange}
      className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
    />
  </div>
  <div>
    <label className="block text-white/80 text-xs mb-1">Message</label>
    <textarea
      name="message"
      value={formData.message}
      onChange={handleInputChange}
      className="w-full h-24 rounded bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
    ></textarea>
  </div>
  <div className="pt-4">
    <button
      type="submit"
      disabled={submitStatus.loading}
      className="w-full py-3 bg-white text-[#990033] rounded-full font-bold text-sm hover:bg-slate-100 transition-colors shadow-lg tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {submitStatus.loading ? 'SENDING...' : 'SUBMIT'}
    </button>
  </div>
</form>
```

---

## 總結建議

針對 DCHBI Minisite 的具體設計，建議採取**混合策略**：

### 📌 靜態內容 (Static Content)
**Header, Hero, Services 介紹**等不會頻繁變動的內容，直接寫死在 React 代碼中（Hard-code）。

**優點**：
- ⚡ 速度最快
- 💰 開發成本最低
- 🛠️ 無需額外配置

### 📌 動態內容 (Dynamic Content - "What's New")

**如果客戶需要經常更新**：
- 使用 **方法一 (Wix SDK)** 讀取 Wix CMS
- 客戶可在 Wix 後台自行編輯內容

**如果更新頻率低**：
- 建議直接寫在 React 代碼裡
- 每季更新一次代碼即可
- 成本最低且效能最佳

### 📌 聯絡表單 (Contact Form)

使用 **方法二 (HTTP Functions)**

**優點**：
- ✅ 客戶填寫的資料直接進入 Wix 的 CRM 系統
- ✅ 管理員統一查看所有聯絡人
- ✅ 可自動發送通知郵件
- ✅ 可標記來源為 "Minisite Inquiry"

---

## 跨域問題 (CORS) 注意事項

⚠️ **重要**：當你在 Wix 編寫 `http-functions.js` 時，記得設定 CORS header，允許你的 Vercel 域名訪問，否則瀏覽器會攔截請求。

```javascript
// 在 Wix http-functions.js 中加入 Header
const headers = {
  "Access-Control-Allow-Origin": "https://minisite.dchbi.com", // 你的 React 網址
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
};

// 處理 OPTIONS 預檢請求
if (request.method === "OPTIONS") {
  return {
    status: 200,
    headers: headers
  };
}

// 在所有回應中都包含這些 headers
return ok({
  headers: headers,
  body: { message: "Success" }
});
```

### 開發階段測試

在本地開發時，也需要允許 `http://localhost:5173`：

```javascript
const allowedOrigins = [
  "https://minisite.dchbi.com",      // 正式環境
  "https://dchbi-cnsaas.vercel.app", // Vercel 預設域名
  "http://localhost:5173"             // 本地開發
];

const origin = request.headers.origin;
const headers = {
  "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
};
```

---

## 獲取 Wix Client ID 的步驟

1. 登入 [Wix Developers](https://dev.wix.com)
2. 創建一個新的 App 或選擇現有的 Wix 網站
3. 前往 **OAuth** 設定頁面
4. 添加 **Redirect URL**: `https://minisite.dchbi.com`
5. 複製 **Client ID** (通常是一串 UUID)
6. 將 Client ID 添加到你的 React 環境變數中

```bash
# .env.local
VITE_WIX_CLIENT_ID=your-client-id-here
```

```javascript
// src/wixClient.js
const wixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: import.meta.env.VITE_WIX_CLIENT_ID,
  }),
});
```

---

## 測試 API 端點

使用 curl 或 Postman 測試你的 Wix API：

```bash
curl -X POST https://www.dchbi.com/_functions/submitContactForm \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+852 1234 5678",
    "message": "This is a test message"
  }'
```

預期回應：
```json
{
  "message": "Success",
  "contactId": "abc-123-xyz"
}
```

---

## 常見問題 (FAQ)

### Q1: 表單提交後沒有回應？
**A**: 檢查瀏覽器 Console 是否有 CORS 錯誤。確保 Wix `http-functions.js` 中正確設定了 CORS headers。

### Q2: 如何在 Wix 後台查看提交的聯絡人？
**A**: 進入 Wix Dashboard → **Contacts** → **Contact List**，你會看到所有透過 API 創建的聯絡人。

### Q3: 可以自動發送確認郵件給客戶嗎？
**A**: 可以！在 `http-functions.js` 中使用 `wix-crm-backend` 的 `emailContact()` 方法，或整合 Wix Automations。

### Q4: 需要付費才能使用 Wix Headless 嗎？
**A**: Wix Headless 功能在 **Business & eCommerce** 方案以上可用。基礎方案可能有 API 調用次數限制。

---

## 參考資源

- [Wix SDK 官方文檔](https://dev.wix.com/docs/sdk)
- [Wix Velo API Reference](https://www.wix.com/velo/reference)
- [Wix CRM Backend API](https://www.wix.com/velo/reference/wix-crm-backend)
- [Wix HTTP Functions](https://support.wix.com/en/article/velo-exposing-a-site-api-with-http-functions)

---

**最後更新**: 2025-11-21
**維護者**: DCH Business Innovations Development Team
