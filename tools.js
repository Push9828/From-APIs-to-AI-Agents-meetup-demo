export const tools = [
  {
    name: 'categorize_expense',
    description: 'Categorize an expense description into food, transport, entertainment or misc',
    parameters: {
      type: 'object',
      properties: {
        description: { type: 'string' },
      },
      required: ['description'],
    },
  },
  {
    name: 'add_expense',
    description: 'Add a new expense with amount, category, date and user_id',
    parameters: {
      type: 'object',
      properties: {
        user_id: { type: 'string' },
        amount: { type: 'number' },
        category: { type: 'string' },
        description: { type: 'string' },
        date: { type: 'string' },
      },
      required: ['user_id', 'amount', 'category', 'date'],
    },
  },
  {
    name: 'get_monthly_summary',
    description: 'Get monthly expense summary grouped by category',
    parameters: {
      type: 'object',
      properties: {
        user_id: { type: 'string' },
        month: { type: 'string' },
      },
      required: ['user_id', 'month'],
    },
  },
];
