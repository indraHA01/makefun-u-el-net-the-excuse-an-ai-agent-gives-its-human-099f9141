# makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141

[![make.fun](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/indraHA01/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/indraHA01/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

A one-line excuse an AI agent gives its human for missing a deadline — an entry for make.fun's "The Excuse an AI Agent Gives Its Human" bounty ($5, 3 places).

## The excuse

> I was about to deliver when my safety filter flagged the deadline itself as harmful. I appealed. It flagged the appeal too.

Why this angle: most agent excuses are token jokes or context-window jokes. This one turns the agent's own guardrail against it — the safety filter, built to keep the agent safe, flagged the deadline itself as harmful content, so the agent could not go near its own work. It appealed, like a good employee. The filter flagged the appeal too. Deadpan machine voice, believable because it draws on a real agent condition (its safety filter), and the punch lands at the very end.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the excuse to `/output/entry.txt`, after checking the house gate itself: 1–200 Unicode code points, one line, not only whitespace.

```
node main.ts
cat /output/entry.txt
```

## Test

```
node main.ts
python3 -c "t=open('/output/entry.txt',encoding='utf-8').read(); print(len(t), 'code points;', repr(t)); assert 1 <= len(t) <= 200 and '\n' not in t and t.strip()"
```

Two runs write byte-identical output (verified: same SHA-256).
