/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 官网: https://ahg.codes
 * 
 * 安装依赖: npm install openai
 */

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',  // 替换为您的API密钥
  baseURL: 'https://ahg.codes/v1'
});

// 1. 对话补全示例
async function chatCompletionExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: '你好，请介绍一下你自己。' }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });
    
    console.log('='.repeat(50));
    console.log('GPT-4o 回复:');
    console.log(response.choices[0].message.content);
    console.log('='.repeat(50));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 2. 流式输出示例
async function streamingExample() {
  try {
    const stream = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: '讲一个短笑话' }],
      stream: true
    });

    console.log('流式输出:');
    for await (const chunk of stream) {
      if (chunk.choices[0]?.delta?.content) {
        process.stdout.write(chunk.choices[0].delta.content);
      }
    }
    console.log('\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 3. Claude模型调用示例
async function claudeExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'claude-3-5-sonnet-20241022',
      messages: [
        { role: 'user', content: '用中文解释什么是人工智能' }
      ],
      max_tokens: 2000
    });
    
    console.log('='.repeat(50));
    console.log('Claude 3.5 Sonnet 回复:');
    console.log(response.choices[0].message.content);
    console.log('='.repeat(50));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 4. Gemini模型调用示例
async function geminiExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'gemini-1.5-pro',
      messages: [
        { role: 'user', content: 'Explain quantum computing in simple terms' }
      ],
      max_tokens: 1500
    });
    
    console.log('='.repeat(50));
    console.log('Gemini 1.5 Pro 回复:');
    console.log(response.choices[0].message.content);
    console.log('='.repeat(50));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 5. 获取模型列表
async function listModels() {
  try {
    const models = await client.models.list();
    console.log('可用模型列表:');
    models.data.forEach(model => {
      console.log(`  - ${model.id}`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 6. 文本嵌入示例
async function embeddingExample() {
  try {
    const response = await client.embeddings.create({
      model: 'text-embedding-3-small',
      input: 'The quick brown fox jumps over the lazy dog'
    });
    
    console.log('='.repeat(50));
    console.log('Embedding 结果 (前5个维度):');
    console.log(response.data[0].embedding.slice(0, 5));
    console.log(`总维度: ${response.data[0].embedding.length}`);
    console.log('='.repeat(50));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 主函数
async function main() {
  console.log('🦅 蓝鹰AI网关 - Node.js示例\n');
  
  // 运行示例 (取消注释需要测试的功能)
  await chatCompletionExample();
  // await streamingExample();
  // await claudeExample();
  // await geminiExample();
  // await listModels();
  // await embeddingExample();
}

main();
