<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### **全球顶尖大模型统一API网关** | **Unified API Gateway for Top AI Models**

[![Price](https://img.shields.io/badge/Price-0.09x%20官方价格-success?style=for-the-badge)](https://ahg.codes)
[![Recharge](https://img.shields.io/badge/充值比例-1:1-blue?style=for-the-badge)](https://ahg.codes)
[![Official](https://img.shields.io/badge/100%25原生官方号池-orange?style=for-the-badge)](https://ahg.codes)
[![Compatible](https://img.shields.io/badge/OpenAI兼容-零代码迁移-purple?style=for-the-badge)](https://ahg.codes)

**🚀 一站式接入 GPT / Claude / Gemini 全系列模型**

**💰 0.09x 消耗倍率 | 1:1 充值比例 | 额度永久有效**

[🌐 官网](https://ahg.codes) · [💬 免费测试](https://ahg.codes) · [📖 文档](https://ahg.codes)

</div>

---

## 🌟 为什么选择蓝鹰AI网关？

| 特性 | 蓝鹰AI网关 | 其他中转站 |
|------|-----------|-----------|
| **消耗倍率** | ✅ **0.09x** (官方9%) | ❌ 0.1x - 0.5x |
| **充值比例** | ✅ **1:1** (1元=1美元) | ❌ 1:0.8 - 1:0.9 |
| **号池来源** | ✅ **100%原生官方** | ❌ 共享/转售账号 |
| **接口兼容** | ✅ **OpenAI标准** | ⚠️ 部分兼容 |
| **负载均衡** | ✅ **智能多账号** | ❌ 单账号 |
| **故障切换** | ✅ **毫秒级自动** | ❌ 手动/无 |
| **额度有效期** | ✅ **永久有效** | ❌ 按月清零 |

---

## 💰 价格优势（真实案例）

假设您使用 GPT-4o 模型，官方价格为 $5/1M tokens：

```
💵 官方价格：    $5.00 / 1M tokens
💵 蓝鹰价格：    $5.00 × 0.09 = $0.45 / 1M tokens
💵 人民币成本：  ¥0.45 (按1:1充值比例)

🎉 节省：91% 成本！
```

| 模型 | 官方价格 | 蓝鹰价格 | 节省 |
|------|---------|---------|------|
| GPT-4o | $5.00/M | **$0.45/M** | 91% |
| GPT-4o-mini | $0.15/M | **$0.014/M** | 91% |
| Claude 3.5 Sonnet | $3.00/M | **$0.27/M** | 91% |
| Gemini 1.5 Pro | $3.50/M | **$0.32/M** | 91% |

---

## 🤖 支持模型

### ✅ 已支持模型

| 厂商 | 模型系列 | 状态 |
|------|---------|------|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo, DALL-E, Whisper | ✅ 可用 |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus | ✅ 可用 |
| **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra | ✅ 可用 |
| **Antigravity** | 全系列 | ✅ 可用 |

### 🚧 即将支持

| 厂商 | 模型系列 | 预计时间 |
|------|---------|---------|
| **DeepSeek** | DeepSeek-V3, DeepSeek-Coder | Q1 2025 |
| **阿里云** | 通义千问 Qwen 全系列 | Q1 2025 |
| **Meta** | Llama 3 全系列 | Q1 2025 |

---

## 🚀 快速开始

### 1️⃣ 获取API密钥

访问 [https://ahg.codes](https://ahg.codes) 注册账号，获取您的 API Key。

### 2️⃣ 修改 base_url

将原 OpenAI 请求的 `https://api.openai.com/v1` 替换为：

```
https://ahg.codes/v1
```

### 3️⃣ 开始调用

#### cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

#### Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)

print(response.choices[0].message.content)
```

#### Node.js 示例

```javascript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1'
});

async function main() {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: 'Hello!' }]
  });
  console.log(completion.choices[0].message.content);
}

main();
```

---

## 📋 API 端点说明

| 端点 | 说明 |
|------|------|
| `https://ahg.codes/v1/chat/completions` | 对话补全 |
| `https://ahg.codes/v1/completions` | 文本补全 |
| `https://ahg.codes/v1/embeddings` | 文本嵌入 |
| `https://ahg.codes/v1/images/generations` | 图像生成 |
| `https://ahg.codes/v1/audio/transcriptions` | 语音转录 |
| `https://ahg.codes/v1/models` | 模型列表 |

---

## 💳 充值与计费

### 充值方式

- **支付宝** / **微信支付**
- **USDT** (加密货币)
- **银行转账** (大额)

### 计费规则

| 项目 | 说明 |
|------|------|
| **充值比例** | 1:1（充值1元人民币 = 1美元官方额度） |
| **消耗倍率** | 0.09x（仅为官方定价的9%） |
| **计费方式** | 按量计费，用多少扣多少 |
| **额度有效期** | **永久有效，永不清零** |
| **最低充值** | ¥10 起充 |

### 额度计算示例

充值 ¥100：
```
获得额度：$100 美元
实际可用：$100 ÷ 0.09 = $1111.11 官方等值额度
```

---

## 🛡️ 核心优势详解

### ✅ 100% 原生官方号池
- 所有账号直接来自官方渠道
- 无掺假、无共享、无二次中转
- 每个账号独立，互不干扰

### ✅ 多账号智能负载均衡
- 自动分配请求到最优账号
- 实时监控账号健康状态
- 智能调度，避免单点故障

### ✅ 毫秒级故障切换
- 账号异常自动检测
- 故障自动切换，无需人工干预
- 服务可用性 > 99.9%

### ✅ 完全兼容 OpenAI 接口
- 零代码迁移，改一行 base_url 即可
- 支持所有 OpenAI SDK
- 支持流式输出、函数调用等高级特性

---

## 📞 联系与支持

| 渠道 | 链接/方式 |
|------|----------|
| **官网** | [https://ahg.codes](https://ahg.codes) |
| **免费测试** | 注册即送测试额度 |
| **技术支持** | 官网在线客服 |
| **商务合作** | 官网联系表单 |

---

## ⚠️ 免责声明

1. 本服务仅供学习和研究使用，请遵守当地法律法规。
2. 用户需对使用本服务产生的内容负责。
3. 禁止用于任何违法违规用途，包括但不限于：生成违法内容、侵犯他人权益等。
4. 服务条款以官网最新公示为准。

---

<div align="center">

**Made with ❤️ by BlueEagle Team**

[🌐 访问官网](https://ahg.codes) · [⭐ Star 本仓库](https://github.com/yourusername/blueeagle-ai-gateway)

</div>
