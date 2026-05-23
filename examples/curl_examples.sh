#!/bin/bash
# 蓝鹰AI网关 - cURL调用示例
# BlueEagle AI Gateway - cURL Usage Examples
#
# 官网: https://ahg.codes

API_KEY="YOUR_API_KEY"  # 替换为您的API密钥
BASE_URL="https://ahg.codes/v1"

echo "🦅 蓝鹰AI网关 - cURL示例"
echo "=========================="

# 1. 对话补全示例 (GPT-4o)
echo -e "\n1. GPT-4o 对话补全:"
curl -s ${BASE_URL}/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello! Can you introduce yourself?"}
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content'

# 2. 流式输出示例
echo -e "\n\n2. GPT-4o-mini 流式输出:"
curl -s ${BASE_URL}/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "Tell me a short joke"}],
    "stream": true
  }'

# 3. Claude 3.5 Sonnet 示例
echo -e "\n\n3. Claude 3.5 Sonnet:"
curl -s ${BASE_URL}/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [{"role": "user", "content": "What is machine learning?"}],
    "max_tokens": 1000
  }' | jq -r '.choices[0].message.content'

# 4. Gemini 1.5 Pro 示例
echo -e "\n\n4. Gemini 1.5 Pro:"
curl -s ${BASE_URL}/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-1.5-pro",
    "messages": [{"role": "user", "content": "Explain neural networks in simple terms"}],
    "max_tokens": 1000
  }' | jq -r '.choices[0].message.content'

# 5. 获取模型列表
echo -e "\n\n5. 可用模型列表:"
curl -s ${BASE_URL}/models \
  -H "Authorization: Bearer ${API_KEY}" | jq -r '.data[].id'

# 6. 文本嵌入示例
echo -e "\n\n6. 文本嵌入 (Embeddings):"
curl -s ${BASE_URL}/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "text-embedding-3-small",
    "input": "The quick brown fox jumps over the lazy dog"
  }' | jq '.data[0].embedding[:5]'  # 只显示前5个维度

echo -e "\n\n✅ 示例执行完成!"
