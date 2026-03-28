import { executeTool } from './executor.js';

async function runDemo() {
  console.log('User: I spent ₹200 on taxi yesterday. Add it and show summary.\n');

  // Step 1
  console.log('🔧 Step 1: categorize_expense');
  console.log('🤖 Agent: categorizing expense...');
  const categoryRes = await executeTool('categorize_expense', {
    description: 'taxi ride',
  });

  console.log('→ category:', categoryRes.category);

  // Step 2
  console.log('🔧 Step 2: add_expense');
  console.log('\n🤖 Agent: adding expense...');
  await executeTool('add_expense', {
    user_id: 'demo-user',
    amount: 200,
    category: categoryRes.category,
    description: 'taxi ride',
    date: '2026-03-28',
  });

  // Step 3
  console.log('🔧 Step 3: get_monthly_summary');
  console.log('\n🤖 Agent: fetching summary...');
  const summary = await executeTool('get_monthly_summary', {
    user_id: 'demo-user',
    month: '2026-03',
  });

  console.log('\n📊 Final Result:');
  console.log(summary);
}

runDemo();
