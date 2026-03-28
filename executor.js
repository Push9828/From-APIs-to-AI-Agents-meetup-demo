import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

function normalizeLambdaResponse(res) {
  const data = res.data;

  if (data && typeof data === 'object' && 'body' in data) {
    if (typeof data.body === 'string') {
      try {
        return JSON.parse(data.body);
      } catch {
        return data.body;
      }
    }
    return data.body;
  }

  return data;
}

export async function executeTool(name, args) {
  let res;

  switch (name) {
    case 'categorize_expense':
      res = await axios.post(process.env.CATEGORIZE_URL, args, {
        headers: { 'Content-Type': 'application/json' },
      });
      return normalizeLambdaResponse(res);

    case 'add_expense':
      res = await axios.post(process.env.ADD_URL, args, {
        headers: { 'Content-Type': 'application/json' },
      });
      return normalizeLambdaResponse(res);

    case 'get_monthly_summary':
      res = await axios.post(process.env.SUMMARY_URL, args, {
        headers: { 'Content-Type': 'application/json' },
      });
      return normalizeLambdaResponse(res);

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
