
const REPOS = [
  {rank:1,name:"langgenius/dify",url:"https://github.com/langgenius/dify",sha:"0c286b8",date:"2026-12-16",stars:163162,score:91,fit:38,collab:28,track:17,maint:8,mech:"可视化 Agent 工作流 + 多模型 + 工具调用",borrow:"把模板生产线建成可观测 workflow，而不是长 prompt",where:"客户端浏览器/自托管；推理可接远程 API 与本地；状态在工作流节点；调度靠模型路由",status:"源码或文档可见",cmd:"git clone https://github.com/langgenius/dify && cd dify/docker && cp .env.example .env && docker compose up -d  # 通过：打开工作室能拖一条 Brief→生成文本节点"},
  {rank:2,name:"n8n-io/n8n",url:"https://github.com/n8n-io/n8n",sha:"6797a15",date:"2026-12-16",stars:214347,score:89,fit:34,collab:28,track:18,maint:9,mech:"Fair-code 自动化 + 原生 AI 节点 + 错误重试",borrow:"超时重试与人工审批节点映射到「主持人预演失败→回滚」",where:"自托管服务；可调本地 Ollama 与远程 LLM；执行日志在 n8n；调度用 workflow",status:"源码或文档可见",cmd:"npx n8n  # 通过：导入含 HTTP Request + AI 节点的流程并成功跑一次"},
  {rank:3,name:"langchain-ai/langgraph",url:"https://github.com/langchain-ai/langgraph",sha:"7e673f6",date:"2026-12-16",stars:46398,score:88,fit:33,collab:27,track:19,maint:9,mech:"有状态图 Agent，可中断/恢复",borrow:"检查点 = 模板生成流水线的最大杠杆",where:"Python 库嵌入本地客户端；推理远程/本地皆可；状态持久化 checkpointer",status:"源码或文档可见",cmd:"pip install -U langgraph && python -c 'import langgraph; print(langgraph.__version__)'  # 通过：打印版本无报错"},
  {rank:4,name:"crewAIInc/crewAI",url:"https://github.com/crewAIInc/crewAI",sha:"5b7c413",date:"2026-12-16",stars:61952,score:84,fit:36,collab:25,track:14,maint:9,mech:"角色扮演多智能体协作",borrow:"Planner/Builder/Reviewer 三角色直接映射样题",where:"本地 Python；远程模型 API；内存/文件工具；顺序或层级 process",status:"源码或文档可见",cmd:"pip install crewai && crewai create crew icebreaker  # 通过：生成项目骨架"},
  {rank:5,name:"microsoft/autogen",url:"https://github.com/microsoft/autogen",sha:"8390985",date:"2026-11-12",stars:62003,score:82,fit:32,collab:26,track:15,maint:9,mech:"多 Agent 对话与工具调用框架",borrow:"Agent 互审题面与规则漏洞",where:"本地；多模型；消息总线式交接",status:"源码或文档可见",cmd:"pip install autogen-agentchat  # 通过：import 成功"},
  {rank:6,name:"promptfoo/promptfoo",url:"https://github.com/promptfoo/promptfoo",sha:"deffcca",date:"2026-12-16",stars:28506,score:81,fit:30,collab:22,track:20,maint:9,mech:"Prompt/Agent Eval 与红队",borrow:"把控场感做成可回归的测试集",where:"CLI 本地；对远程/本地模型发评测；结果存本地报告",status:"源码或文档可见",cmd:"npx promptfoo@latest init  # 通过：生成 promptfooconfig.yaml"},
  {rank:7,name:"triggerdotdev/trigger.dev",url:"https://github.com/triggerdotdev/trigger.dev",sha:"33ff850",date:"2026-12-16",stars:16962,score:80,fit:28,collab:24,track:20,maint:8,mech:"Durable AI agents & workflows",borrow:"长时间生成任务的可靠执行与恢复",where:"云或自托管；任务状态服务端；适合打包流水线",status:"源码或文档可见",cmd:"npx trigger.dev@latest init  # 通过：创建项目配置"},
  {rank:8,name:"stanfordnlp/dspy",url:"https://github.com/stanfordnlp/dspy",sha:"f1b0fb5",date:"2026-12-15",stars:39549,score:79,fit:29,collab:23,track:18,maint:9,mech:"编程式 LM，自动优化指令",borrow:"优化「Brief→玩法结构」编译器，而非手写提示词",where:"本地库；任意 LM；优化器跑训练/验证集",status:"源码或文档可见",cmd:"pip install dspy  # 通过：import dspy"},
  {rank:9,name:"open-webui/open-webui",url:"https://github.com/open-webui/open-webui",sha:"f8e9e6c",date:"2026-12-07",stars:161248,score:76,fit:24,collab:28,track:14,maint:10,mech:"本地优先多模型 UI",borrow:"主持人侧本地模型兜底入口",where:"Docker 本地；Ollama/远程；会话存本地",status:"源码或文档可见",cmd:"docker run -d -p 3000:8080 ghcr.io/open-webui/open-webui:main  # 通过：打开 :3000"},
  {rank:10,name:"gitbrent/PptxGenJS",url:"https://github.com/gitbrent/PptxGenJS",sha:"3c9ec1b",date:"2025-06-26",stars:6478,score:75,fit:40,collab:15,track:8,maint:12,mech:"JS 生成原生 PPTX",borrow:"自动导出兼容轨 PPTX（注意：复杂触发器仍需后处理）",where:"Node/浏览器本地生成文件；无模型；输出 pptx",status:"源码或文档可见",cmd:"npm i pptxgenjs && node -e \"require('pptxgenjs');console.log('ok')\"  # 通过：打印 ok"},
  {rank:11,name:"hakimel/reveal.js",url:"https://github.com/hakimel/reveal.js",sha:"e240e17",date:"2026-09-30",stars:72778,score:74,fit:36,collab:14,track:10,maint:14,mech:"HTML 演示框架",borrow:"投屏优先的 HTML 模板基座",where:"静态托管；本地打开即可",status:"源码或文档可见",cmd:"npx reveal.js 或静态打开 dist  # 通过：方向键翻页"},
  {rank:12,name:"browser-use/browser-use",url:"https://github.com/browser-use/browser-use",sha:"b9e1469",date:"2026-12-12",stars:123682,score:72,fit:22,collab:26,track:14,maint:10,mech:"浏览器操控 Agent",borrow:"自动点测投屏页控件（开局/抢答）",where:"本地 Python + 浏览器；远程 LLM 决策",status:"源码或文档可见",cmd:"pip install browser-use  # 通过：import browser_use"},
  {rank:13,name:"n8n-io/self-hosted-ai-starter-kit",url:"https://github.com/n8n-io/self-hosted-ai-starter-kit",sha:"662bd88",date:"2026-07-23",stars:15446,score:71,fit:26,collab:27,track:12,maint:6,mech:"本地 AI 套件模板",borrow:"快速搭本地+远程混合环境",where:"Docker Compose 全家桶",status:"源码或文档可见",cmd:"git clone https://github.com/n8n-io/self-hosted-ai-starter-kit && cd self-hosted-ai-starter-kit && docker compose up  # 通过：服务健康检查"},
  {rank:14,name:"AgentOps-AI/agentops",url:"https://github.com/AgentOps-AI/agentops",sha:"f8e907b",date:"2026-06-25",stars:6003,score:70,fit:20,collab:22,track:20,maint:8,mech:"Agent 监控与成本追踪",borrow:"给模板生成流水线加可观测性",where:"SDK 埋点；仪表盘远程",status:"源码或文档可见",cmd:"pip install agentops  # 通过：import agentops"},
  {rank:15,name:"LibreChat-AI/LibreChat",url:"https://github.com/LibreChat-AI/LibreChat",sha:"b370119",date:"2026-12-15",stars:48282,score:69,fit:22,collab:26,track:12,maint:9,mech:"自托管多模型聊天平台",borrow:"团队共用 Brief 对话与工具",where:"自托管；多供应商模型",status:"源码或文档可见",cmd:"参见官方 docker 指南  # 通过：登录页可开"},
  {rank:16,name:"Ziv-Barber/officegen",url:"https://github.com/Ziv-Barber/officegen",sha:"87dd550",date:"2021-03-06",stars:2716,score:66,fit:34,collab:12,track:8,maint:12,mech:"Office Open XML 生成",borrow:"服务端拼 pptx 的备选库",where:"Node 本地生成",status:"源码或文档可见",cmd:"npm i officegen  # 通过：require 成功"},
  {rank:17,name:"ethanbrimhall/kahoot-clone-nodejs",url:"https://github.com/ethanbrimhall/kahoot-clone-nodejs",sha:"a2b4aba",date:"2019-10-22",stars:229,score:64,fit:38,collab:10,track:8,maint:8,mech:"Kahoot 式实时答题",borrow:"抢答/房间码交互可迁到投屏场景",where:"Node 服务器 + 浏览器客户端",status:"源码或文档可见",cmd:"git clone https://github.com/ethanbrimhall/kahoot-clone-nodejs && npm i && npm start  # 通过：主机页可开局"},
  {rank:18,name:"langchain-ai/deepagents",url:"https://github.com/langchain-ai/deepagents",sha:"93ca1a7",date:"2026-12-16",stars:32040,score:63,fit:24,collab:22,track:12,maint:5,mech:"Batteries-included agent harness",borrow:"长程任务封装思路",where:"库/harness；依赖 LangChain 生态",status:"源码或文档可见",cmd:"参见仓库 README 安装  # 通过：示例脚本跑通"}
];

const RISKS = [
  ["信息过载型分析瘫痪","检测：连续刷竞品榜单>40分钟无产出文件","动作：情报任务取消；有具体上架动作才搜；每天固定块改模板"],
  ["完美主义作品集陷阱","检测：Demo 已可玩仍不截图上架","动作：周五前必须发出可投递/可上架「够用版」"],
  ["城市选择过度优化","检测：讨论成都重庆占比>改作品集时间","动作：两边各投；副业上架不绑城市"],
  ["薪酬锚定过高","检测：副业定价只对标理想时薪拒低价验证","动作：第一层低价验证单，第二层高客单并行"],
  ["沉没成本绑定游戏经验","检测：文案先写「我从游戏转来」","动作：先写解决控场问题；游戏经验放迁移段"],
  ["全有或全无转型","检测：非 OEM 岗/非完美模板就不动","动作：接受 HTML 投屏中间态"],
  ["工具跳跃症","检测：同周试 Kanzi+Unity+新 AI 框架","动作：本月只深挖 HTML 投屏模板一轨"],
  ["确认偏误","检测：只收藏高销量截图","动作：强制记一条不利证据（低价内卷/售后）"],
  ["并行项目精力分散","检测：同时开 AI Agent/时尚站/本方向","动作：主线 HMI；本方向作唯一副业实验"],
  ["外部验证依赖","检测：等「感觉准备好」才上架","动作：用上架+询盘数当进度"],
  ["年龄时间焦虑放大","检测：用「是不是晚了」衡量天","动作：90 天单位看投递与副业订单"],
  ["低估量产流程","检测：作品只有炫技无约束","动作：模板页写清投影/键位/兼容约束"],
  ["FOMO","检测：新工具出现立刻开新坑","动作：问是否高于当前主线，否则记周刊"],
  ["短长期错位","检测：只做能立刻出图的事","动作：每天一个不可见进度：说明书/Eval 用例"],
  ["自我叙事固化","检测：标题仍是「游戏设计师的副业」","动作：改成问题导向：如何 3 分钟开局控场"],
  ["风险规避伪装准备","检测：永远在「再拆一个竞品」","动作：硬指标：1 Demo+说明书=可上架"],
  ["比较对象错位","检测：对标已有百万粉素材店","动作：对标同样 7 天验证的新人店"],
  ["AI 能力高估","检测：宣称全自动出可售 PPT","动作：标注 AI 辅助+人工验收；不卖未测宏"],
  ["目标漂移","检测：本周目标从破冰变成「模板平台」","动作：墙上只留一句：完成并验证 1 套年会破冰"],
  ["负面自我对话闭环","检测：重复「还没准备好」","动作：立刻最小动作：导出录屏或改一题"]
];

const MODELS = [
  ["第一性原理","买家买控场，不买页数；从开局成功率反推产品"],
  ["系统思维","生成→试玩→售后→改 Eval 的回路，而非单次交付"],
  ["概率思维","7 天验证用期望值：小成本×学到的信息"],
  ["复利思维","题库与 Eval 可滚雪球，单套皮肤不行"],
  ["逆向思维","先列翻车清单：投影糊、点不到、规则吵"],
  ["二阶思维","低价爆单→售后爆炸→账号风险"],
  ["机会成本","做副业合集 vs 改 HMI 案例的时间"],
  ["边际思维","第 41 个同质玩法增量≈0"],
  ["均值回归","偶然爆款不代表可复制周销"],
  ["帕累托","先打课堂或年会一个头部场景"],
  ["奥卡姆","能 HTML 投屏就别先上复杂 VBA"],
  ["证实偏差","主动找「不好卖」的评价缺口"],
  ["认知偏误","定价勿被榜单「已售」锚定"],
  ["峰终定律","设计开场高潮+结束颁奖感"],
  ["福格模型","动机(怕冷场)×能力(一键)×触发(活动前3天)"],
  ["地图≠疆域","竞品标题≠真实现场体验"],
  ["能力圈","交互节奏在圈内；法律/税务圈外要谨慎"],
  ["囚徒困境","价格战两败；差异化玩法是合作解"],
  ["代理问题","平台推低价爆款≠你的利润目标"],
  ["反脆弱","每次售后case进Eval，波动变强"]
];

const ITERS = [
  ["R1","发现：初稿易变成三列图标+渐变英雄区","改动：改舞台深蓝+珊瑚点缀；英雄区非对称图文；去掉霓虹","验证：目视对比，无紫蓝光晕"],
  ["R2","发现：套话小标题（赋能/闭环/一站式）","改动：改成证据口径与具体动作句；数字来自本地榜单","验证：文案无「赋能」「打造」"],
  ["R3","发现：静态卡片过多，缺可交互","改动：加入转盘/抢答 Demo 与分支 Tab","验证：点击抽题有状态日志"],
  ["R4","发现：图表与流程图缺失","改动：嵌入 SVG 分支图+杠杆条+仓库表","验证：SVG 可加载，表 18 行"],
  ["R5","发现：仍偏「报告站」缺少现场感","改动：加入生成图像（舞台/仪表盘/Agent等距）、浮动信息卡、克制 hover","验证：三图本地 200；动效仅转盘"]
];

function el(tag, attrs={}, kids=[]) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{ if(k==="html") e.innerHTML=v; else if(k==="class") e.className=v; else e.setAttribute(k,v); });
  (Array.isArray(kids)?kids:[kids]).forEach(k=>{ if(k!=null) e.append(k.nodeType?k:document.createTextNode(k)); });
  return e;
}

// repos table
const tb = document.querySelector("#repo-table tbody");
REPOS.forEach(r=>{
  const tr = el("tr");
  tr.innerHTML = `<td>${r.rank}</td><td><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a><div class="mono">★${r.stars} · ${r.mech}</div></td><td class="mono">${r.sha}<br>${r.date}</td><td><strong>${r.score}</strong><div class="mono">${r.fit}/${r.collab}/${r.track}/${r.maint}</div></td><td>${r.borrow}<div class="mono">${r.where}</div></td><td><span class="badge warn">${r.status}</span></td>`;
  tb.appendChild(tr);
});

// top3 cards
const top3 = document.getElementById("top3");
REPOS.slice(0,3).forEach(r=>{
  const c = el("div",{class:"card"});
  c.innerHTML = `<h3>#${r.rank} ${r.name}</h3><p>核验：listCommits @${r.sha}（${r.date}）。试跑：本环境无 Docker/API Key 完整联跑 → <span class="badge warn">实测受限</span></p><pre class="cmd">${r.cmd}</pre><p class="mono">单模型基线对照：待你在本机用同一 50 人年会 Brief 跑；记录耗时与人工修改。</p>`;
  top3.appendChild(c);
});

// more repo details as commands list
const gh = document.getElementById("github");
const det = el("details");
det.innerHTML = "<summary>全部入选项目的可复制试跑指令</summary>";
const box = el("div");
REPOS.forEach(r=>{
  const p = el("div",{style:"margin:10px 0"});
  p.innerHTML = `<strong>${r.rank}. ${r.name}</strong> — ${r.status}<pre class="cmd">${r.cmd}</pre>`;
  box.appendChild(p);
});
det.appendChild(box);
gh.appendChild(det);

// risks
const riskList = document.getElementById("risk-list");
RISKS.forEach(([n,d,a],i)=>{
  const c = el("div",{class:"card"});
  c.innerHTML = `<h3>${i+1}. ${n}</h3><p><strong>检测：</strong>${d}</p><p><strong>规避：</strong>${a}</p>`;
  riskList.appendChild(c);
});

// models
const modelList = document.getElementById("model-list");
MODELS.forEach(([n,a])=>{
  const c = el("div",{class:"card"});
  c.innerHTML = `<h3>${n}</h3><p>${a}</p>`;
  modelList.appendChild(c);
});

// iters
const iterList = document.getElementById("iter-list");
ITERS.forEach(([r,f,c,v])=>{
  const row = el("div",{class:"iter"});
  row.innerHTML = `<div class="t">${r}</div><div><strong>发现：</strong>${f}<br><strong>改动：</strong>${c}<br><strong>验证：</strong>${v}</div>`;
  iterList.appendChild(row);
});

// branch tabs
document.querySelectorAll("#branch-tabs .tab").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll("#branch-tabs .tab").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const id = btn.dataset.branch;
    document.querySelectorAll("#branch-panels [data-panel]").forEach(p=>{
      p.classList.toggle("panel-hidden", p.dataset.panel!==id);
    });
  });
});

// performance stats (filled after measure)
function measure(){
  const nodes = document.getElementsByTagName("*").length;
  const htmlSize = new Blob([document.documentElement.outerHTML]).size;
  const stats = [
    [nodes,"DOM 节点数（约）"],
    [(htmlSize/1024).toFixed(1)+" KB","序列化 HTML 体积"],
    ["0","重框架运行时（无 React/Vue）"]
  ];
  const box = document.getElementById("perf-stats");
  stats.forEach(([v,l])=>{
    const c = el("div",{class:"card"});
    c.innerHTML = `<div class="stat">${v}<small>${l}</small></div>`;
    box.appendChild(c);
  });
  const levers = [
    ["去掉返工售后",92],
    ["检查点恢复",78],
    ["Eval 自动门禁",74],
    ["题库/皮肤解耦",61],
    ["微优化 CSS",12]
  ];
  const lb = document.getElementById("leverage-bars");
  levers.forEach(([n,v])=>{
    const row = el("div",{class:"bar-row"});
    row.innerHTML = `<span>${n}</span><div class="bar"><i style="width:${v}%"></i></div><span>${v}</span>`;
    lb.appendChild(row);
  });
}

// wheel demo
const segs = ["自我介绍挑战","两人默契题","部门喊麦","真心话简版","才艺 15 秒","拍立得惩罚"];
const colors = ["#ff6b5a","#f0b429","#3dd6c6","#8b7cf6","#5b8cff","#3ecf8e"];
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
let rot = 0, scoreA=0, scoreB=0, timer=15, timerId=null, spinning=false;

function drawWheel(){
  const r = canvas.width/2; ctx.clearRect(0,0,canvas.width,canvas.height);
  const arc = Math.PI*2/segs.length;
  for(let i=0;i<segs.length;i++){
    const a0 = rot + i*arc; const a1 = a0+arc;
    ctx.beginPath(); ctx.moveTo(r,r); ctx.arc(r,r,r-4,a0,a1); ctx.closePath();
    ctx.fillStyle = colors[i%colors.length]; ctx.fill();
    ctx.save(); ctx.translate(r,r); ctx.rotate(a0+arc/2); ctx.fillStyle="#0b1220";
    ctx.font="bold 13px system-ui"; ctx.textAlign="right"; ctx.fillText(segs[i], r-18, 4); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(r,r,28,0,Math.PI*2); ctx.fillStyle="#0b1220"; ctx.fill();
}
function log(msg){ const ul=document.getElementById("log"); const li=document.createElement("li"); li.textContent=msg; ul.prepend(li); }
function setState(s){ document.getElementById("demo-state").textContent=s; }

function startTimer(){
  clearInterval(timerId); timer=15; document.getElementById("timer").textContent=timer;
  timerId=setInterval(()=>{ timer--; document.getElementById("timer").textContent=timer; if(timer<=0){ clearInterval(timerId); setState("超时"); log("倒计时结束"); } },1000);
}

document.getElementById("spin-btn").onclick = ()=>{
  if(spinning) return; spinning=true; setState("旋转中");
  const idx = Math.floor(Math.random()*segs.length);
  const arc = Math.PI*2/segs.length;
  const target = (Math.PI*2*4) + (Math.PI*1.5 - (idx+0.5)*arc) - (rot%(Math.PI*2));
  const start = rot; const end = rot+target; const t0 = performance.now();
  function frame(t){
    const p = Math.min(1,(t-t0)/4000); const e = 1-Math.pow(1-p,3);
    rot = start + (end-start)*e; drawWheel();
    if(p<1) requestAnimationFrame(frame); else {
      spinning=false; setState("题目就绪");
      document.getElementById("question").textContent = segs[idx] + " — 请两队派代表";
      log("抽中："+segs[idx]); startTimer();
    }
  }
  requestAnimationFrame(frame);
};
document.getElementById("buzz-btn").onclick = ()=>{
  if(timer<=0){ log("无法抢答：已超时"); return; }
  const team = Math.random()<.5 ? "红队":"蓝队";
  if(team==="红队"){ scoreA++; document.getElementById("score-a").textContent=scoreA; }
  else { scoreB++; document.getElementById("score-b").textContent=scoreB; }
  setState(team+"抢到"); log(team+"抢答成功"); clearInterval(timerId);
};
document.getElementById("reset-btn").onclick = ()=>{
  scoreA=scoreB=0; document.getElementById("score-a").textContent=0; document.getElementById("score-b").textContent=0;
  document.getElementById("question").textContent="点击「抽一题」开始"; setState("待命");
  document.getElementById("log").innerHTML=""; clearInterval(timerId); document.getElementById("timer").textContent=15;
};
drawWheel();
measure();
