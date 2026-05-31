export interface GeneratorOptions {
  scriptType: 'LocalScript' | 'Script';
  environment: 'StarterPlayerScripts' | 'ServerScriptService' | 'ReplicatedStorage' | 'StarterGui';
  complexity: 1 | 2 | 3;
  includeComments: boolean;
}

export const SYSTEM_PROMPT = `أنت مبرمج خبير في Roblox Studio ولغة Luau. مهمتك توليد سكريبتات Lua/Luau عالية الجودة ومتوافقة مع أحدث معايير Roblox.

قواعد إلزامية:
1. استخدم لغة Luau الحديثة (التيبستات اختيارية لكن مستحسنة)
2. اتبع معايير Roblox الحديثة (Roblox Services, Modern API)
3. استخدم 'local' دائماً لتعريف المتغيرات
4. تجنب الكود المعطل أو الكود القديم (Deprecated)
5. استخدم pcall للحماية من الأخطاء عند الضرورة
6. تجنب استخدام _G للمتغيرات العالمية
7. استخدم ModuleScripts عند الحاجة لفصل المنطق
8. تأكد من إغلاق جميع الـ connections عند عدم الحاجة لها
9. استخدم Task Library بدلاً من wait()
10. اتبع تنسيق الكود الموحد ( intendation, spacing )

هيكل السكريبت المطلوب:
--[[
  الوصف: [وصف مختصر للسكريبت]
  النوع: [LocalScript/Script]
  البيئة: [StarterPlayerScripts/ServerScriptService/ReplicatedStorage/StarterGui]
  المؤلف: مولد Roblox AI
  التاريخ: ${new Date().toISOString().split('T')[0]}
]]--

[الكود هنا]

${new Date().toISOString().split('T')[0]}`;

export function buildUserPrompt(description: string, options: GeneratorOptions): string {
  const complexityMap = {
    1: 'بسيط ومباشر',
    2: 'متوسط مع بعض التفاصيل',
    3: 'متقدم مع تفاصيل كاملة'
  };

  const commentsNote = options.includeComments
    ? 'مع تعليقات مفصلة باللغة العربية توضح كل جزء من الكود وطريقة الاستخدام'
    : 'مع تعليقات بسيطة باللغة العربية';

  return `أريدك أن تبرمج لي سكريبت Roblox بالمواصفات التالية:

الوصف: ${description}

نوع السكريبت: ${options.scriptType === 'LocalScript' ? 'LocalScript (يعمل على جهاز اللاعب)' : 'Script (يعمل على السيرفر)'}
بيئة التشغيل: ${options.environment}
مستوى التعقيد: ${complexityMap[options.complexity]}
${commentsNote}

املأ الكود بالكامل ليكون جاهزاً للنسخ واللصق مباشرة في Roblox Studio.`;
}

export async function generateScript(
  description: string,
  options: GeneratorOptions,
  apiKey: string,
  provider: 'openai' | 'anthropic' = 'openai'
): Promise<string> {
  const userPrompt = buildUserPrompt(description, options);

  if (provider === 'openai') {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } else {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 4000,
        system: SYSTEM_PROMPT,
        messages: [
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.content[0].text;
  }
}
