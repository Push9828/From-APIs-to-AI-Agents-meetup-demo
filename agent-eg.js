import dotenv from 'dotenv';
import OpenAI from 'openai';
import { executeTool } from './executor.js';
import { tools } from './tools.js';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function runAgent() {
  const userInput = 'I spent 500 on pizza yesterday. Add it and show my monthly summary.';

  let messages = [{ role: 'user', content: userInput }];

  while (true) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      tools: tools.map((t) => ({
        type: 'function',
        function: t,
      })),
    });

    const msg = response.choices[0].message;

    if (msg.tool_calls) {
      for (const toolCall of msg.tool_calls) {
        const name = toolCall.function.name;
        const args = JSON.parse(toolCall.function.arguments);

        console.log('🔧 Calling tool:', name, args);

        const result = await executeTool(name, args);

        messages.push(msg);
        messages.push({
          role: 'tool',
          tool_call_id: toolCall.id,
          content: JSON.stringify(result),
        });
      }
    } else {
      console.log('🤖 Final response:\n', msg.content);
      break;
    }
  }
}

runAgent();
