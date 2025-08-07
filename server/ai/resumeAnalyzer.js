const { ChatOpenAI } = require('@langchain/openai');
const { PromptTemplate } = require('@langchain/core/prompts');

const llm = new ChatOpenAI({
  temperature: 0.3,
  modelName: 'gpt-4',
});

const prompt = PromptTemplate.fromTemplate(`
Analyze the following resume and suggest improvements:
---
{resumeText}
---
Give actionable suggestions for summary, skills, and achievements.
`);

async function analyzeResume(resumeText) {
  const chain = await prompt.pipe(llm);
  const result = await chain.invoke({ resumeText });
  return result.content;
}

module.exports = { analyzeResume };
