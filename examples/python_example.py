"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

官网: https://ahg.codes
"""

from openai import OpenAI

# 初始化客户端
# Initialize client
client = OpenAI(
    api_key="YOUR_API_KEY",  # 替换为您的API密钥
    base_url="https://ahg.codes/v1"
)


def chat_completion_example():
    """对话补全示例"""
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are a helpful assistant."},
                {"role": "user", "content": "你好，请介绍一下你自己。"}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        print("=" * 50)
        print("GPT-4o 回复:")
        print(response.choices[0].message.content)
        print("=" * 50)
    except Exception as e:
        print(f"Error: {e}")


def streaming_example():
    """流式输出示例"""
    try:
        stream = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": "讲一个短笑话"}],
            stream=True
        )
        print("流式输出:")
        for chunk in stream:
            if chunk.choices[0].delta.content:
                print(chunk.choices[0].delta.content, end="", flush=True)
        print("\n")
    except Exception as e:
        print(f"Error: {e}")


def claude_example():
    """Claude模型调用示例"""
    try:
        response = client.chat.completions.create(
            model="claude-3-5-sonnet-20241022",
            messages=[
                {"role": "user", "content": "用中文解释什么是人工智能"}
            ],
            max_tokens=2000
        )
        print("=" * 50)
        print("Claude 3.5 Sonnet 回复:")
        print(response.choices[0].message.content)
        print("=" * 50)
    except Exception as e:
        print(f"Error: {e}")


def gemini_example():
    """Gemini模型调用示例"""
    try:
        response = client.chat.completions.create(
            model="gemini-1.5-pro",
            messages=[
                {"role": "user", "content": "Explain quantum computing in simple terms"}
            ],
            max_tokens=1500
        )
        print("=" * 50)
        print("Gemini 1.5 Pro 回复:")
        print(response.choices[0].message.content)
        print("=" * 50)
    except Exception as e:
        print(f"Error: {e}")


def list_models():
    """获取可用模型列表"""
    try:
        models = client.models.list()
        print("可用模型列表:")
        for model in models.data:
            print(f"  - {model.id}")
    except Exception as e:
        print(f"Error: {e}")


if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 - Python示例\n")
    
    # 运行示例
    chat_completion_example()
    # streaming_example()
    # claude_example()
    # gemini_example()
    # list_models()
