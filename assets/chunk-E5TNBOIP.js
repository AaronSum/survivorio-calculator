import{a as de,b as ue,c as Y,d as pe,e as H,f as N,g as W,h as ge,i as fe,j as $e,k as ye,l as he,m as be,n as ke}from"./chunk-SKALUMRA.js";import{c as ie}from"./chunk-NBUI3W6Z.js";import{b as ve}from"./chunk-QQQT64EP.js";import{b as J,f as re,g as ce,h as A,i as le,j as me}from"./chunk-VNCBWH4P.js";import"./chunk-YKPBIKT7.js";import"./chunk-U6PKSXSZ.js";import"./chunk-FNDP5PVF.js";import{c as ae}from"./chunk-6GJZFUKJ.js";import{e as oe}from"./chunk-OGAXGRU4.js";import{d as R,e as $,f as U,h as X,p as se}from"./chunk-5HUIM3KN.js";function je(n,u,b){let{audit:d,stock:C,best:l,targets:M,free:p}=n,m=n.moduleMatch,q=m?`<p>待核实 · 当前导出模组为 ${m.from} 级。若实际为 ${m.to} 级，恰好能解释差额。模组能量 ${m.energy}，门槛 ${m.required}。请核实等级和零件，试算沿用导出值。</p>`:"",v=Object.keys(C).length>0;if(!M.length&&!v&&p.damage<=u&&!p.energy)return"";let k=e=>e===void 0?"未填":U(e),O="升星 "+d.stars+" 枚 · 通用模组 "+d.module+" 枚"+(d.used===null?" · 填总量和可用量可对账":" · 游戏已用 "+d.used+" 枚"),E=d.delta?`<p class="coach-alert">载具核心差额 ${d.delta>0?"+":""}${d.delta} 枚（游戏已用减模型投入）。请核实星级、模组和游戏实扣，差额不进预算。</p>`:"",s=(e,r)=>r>0?U((e/r-1)*100,3)+"%":"待核实";function o(e,r=!1,g=p){let c=e.changes.map(a=>$(a.name)+" "+a.from+" → "+a.to+" 星").join("、"),i=e.changes.map(a=>`${$(a.name)} · 专属 ${a.fixed} ＋ 自选 ${a.choice} ＝ ${a.shards} 片<br>${ce(e,a)}`);if(e.energy!==g.energy&&i.push(`载具能量 ${g.energy} → ${e.energy}`),e.module){let a=e.module;c+=(c?"，再升":"")+`通用模组 ${a.from} → ${a.to} 级`;let T=n.beforeModule;e.changes.length&&i.push(`只完成升星 · ${T.cores} 枚核心，增伤 ${s(T.damage,u)}`),i.push(`通用模组 · 需能量 ${a.required}，用 ${a.cores} 枚核心，再提升 ${s(e.damage,T.damage)}`)}return i.push(`出战 ${$(e.config.mounts.active??"无")} · 需载具核心 ${e.cores} 枚`),e.ready?i.push("升后剩余 · 自选 "+k(e.remaining.mountChoice)+" · 核心 "+k(e.remaining.mountCores)):(e.coreGap&&i.push(C.mountCores===void 0?"可用核心未填":"还缺核心 "+e.coreGap),e.choiceGap&&i.push("按已填库存还需 "+e.choiceGap+" 片对应专属或自选")),g!==p?i.push("比库存方案再提升 "+s(e.damage,g.damage)):p.damage>u&&i.push("比免费换车再提升 "+s(e.damage,p.damage)),b((r?"库存最优 · ":"")+c,e.config,e.damage,i.join("<br>"))}let y=l?n.nextModules:n.modules,x=(l??p).config.mounts.universalModule?.level??0,B=y.length?`<details class="stock"><summary>${l?"执行后":"当前"} · 模组 ${x} 级继续升级</summary>
    <small>各档从 ${x} 级累计。能量只检查门槛，核心按剩余量核算。</small>
    ${y.map(e=>`<p><b>${e.to} 级 · ${re(e.to)?"载具爆发":"扩展零件行"}</b><br>需能量 ${e.required}、核心 ${e.cores} 枚<br><small>${e.energyGap?"还差 "+e.energyGap+" 能量":"能量已达标"} · ${C.mountCores===void 0?"核心未填":e.coreGap?"还差 "+e.coreGap+" 枚核心":"核心充足"}</small></p>`).join("")}</details>`:"",I=l&&n.next.length?`<details class="stock"><summary>升完后，下一星还差多少？</summary>
 <p>从库存方案继续，各车独立比较。材料只列本步，伤害相对原档。</p>
 ${n.next.map(e=>o(e,!1,l)).join("")}</details>`:"",L=[...new Set(M.map(e=>e.changes[0].name))].map(e=>{let r=M.filter(i=>i.changes[0].name===e),g=r[0],c=ve("mounts",e);return`<details class="stock"><summary>${c?'<img class="mount-thumb" width="28" height="28" alt="" src="'+c+'">':""}${$(e)} · ${g.changes[0].from} 星起 · 下一星 ${s(g.damage,u)}</summary>${r.map(i=>o(i)).join("")}</details>`}).join(""),h=l?"可提升 "+s(l.damage,u):M.length||n.modules.length?"查看各档收益":"暂无可升级项目";return`<details class="stock" ${v?"open":""}><summary>载具升星与模组 · ${h}</summary>
 <button type="button" data-mount-stock>填写载具库存</button>
 <p>载具能量 ${p.energy} · 通用模组 ${p.config.mounts.universalModule?.level??0} 级${n.modules[0]?.energyGap?" · 下一档差 "+n.modules[0].energyGap+" 能量":""}</p>
 <p>${O}</p>${E}${q}
 ${p.damage>u?b("仅换出战 · "+$(p.config.mounts.active),p.config,p.damage,"不花碎片和核心"):""}
 ${l?o(l,!0):"<p>"+(M.length||n.modules.length?"按已填库存，暂不追加投入。":"暂无可升级项目。")+"</p>"}
 ${l?.module&&n.starsOnly?`<details class="stock"><summary>只升星的最佳方案 · ${s(n.starsOnly.damage,u)}</summary>${o(n.starsOnly)}</details>`:""}
 ${B}
 ${I}
 <small>专属优先，空白不计入。组合共用核心，新增零件行不预填属性。下方单车目标只升星，独立比较出战。新横线需实际连满，战甲部分星级伤害为估算值。</small>
 ${L}</details>`}function Se(n,u,b,d,C){let{recommended:l,milestones:M,alternatives:p}=n.strategy,m=s=>d(s,u),q=s=>s?"第 "+s+" 天":"今天",v=l.route[0];function k(s){return s.map(o=>C(q(o.day)+" · "+N(o),o.config,o.damage,(o.reserved?"已等到矩阵材料也足够<br>":"")+"本步 "+H(o.spend)+"<br>累计 "+H(o.extra)+(o.group==="synergy"?"<br>"+W:""))).join("")}let O=M.map(({day:s,earned:o,breakdown:y,remaining:x,spent:B,damage:I,average:L,best:h},e)=>{let r=l.route.filter(c=>c.day>s-30||c.day===0&&e===0).filter(c=>c.day<=s),g=h.damage>I*1.000000000001;return`<div data-period="${s}" ${e?"hidden":""}>
      <h3>${e?"第 "+(s-29)+" 至 "+s+" 天":"今天至第 30 天"}</h3>
      ${k(r)||"<p>本阶段先攒材料，已知预算内没有新增升级。</p>"}
      <details class="stock"><summary>截至第 ${s} 天的材料账</summary>
        <p>累计到账　${H(o)||"暂无"}</p>
        ${y.map(c=>"<p>"+c.name+" · "+c.count+" 次　"+(H(c.total)||"无新增")+"</p>").join("")}
        <p>累计投入　${H(B)||"无"}</p><p>预计剩余　${H(x)||"无已知余额"}</p>
      </details>
      <details class="stock"><summary>只冲第 ${s} 天　${m(h.damage)}</summary>
        <p>前 ${s} 天日均增伤 · 连续培养 ${m(L)}，冲榜 ${m(h.average)}。</p>
        <p>${g?"只看截止日，可比连续路线多提升 "+d(h.damage,I)+"。":"连续路线已达到本次搜索的同日最高伤害。"}以下从原档独立试算，不能接在推荐路线之后。</p>
        ${k(h.route)}
      </details>
    </div>`}).join(""),E=p.map(s=>{let o=s.route[0],y=Math.abs(s.average-l.average)<=l.average*1e-12;return`<details class="stock"><summary>先升${J[o.group]} · 日均 ${m(s.average)}</summary>
      <p>${y?"日均收益持平。":""}第 90 天　${b(s.damage)}　${m(s.damage)}</p>${k(s.route)}</details>`}).join("");return`<section class="income-result">
    <h3>90 天连续培养 · 日均增伤 ${m(l.average)}</h3>
    <div class="coach-lead">${v?q(v.day)+"先升 "+N(v)+"<br>需要 "+H(v.spend):"暂时攒材料，先核对库存与收入。"}</div>
    <div class="plan-days">${M.map(({day:s,damage:o},y)=>`<button type="button" aria-pressed="${!y}" data-day="${s}">第 ${s} 天<strong>${b(o)}</strong>${m(o)}</button>`).join("")}</div>
    <p>点天数查看本阶段步骤。增伤均与原档比较，各步结果已包含此前投入。</p>
    ${n.unknownStock.length?'<p class="coach-alert">余额未填，暂未计入预算　'+n.unknownStock.map(s=>A[s]).join("、")+"</p>":""}
    ${O}
    ${E?"<h3>换个顺序会怎样</h3>"+E:""}
    <details class="stock"><summary>与今天的库存方案比较</summary>
      <p>今天用库存　${b(n.todayDamage)}　${m(n.todayDamage)}</p>
      <p>30 天截止日方案　${b(n.damage)}　较今日方案 ${d(n.damage,n.todayDamage)}</p>
      <p>每个方案都从原档起算。连续路线比较第 1 至 90 天每天结束时的平均模拟伤害。每轮最多保留 10 套配装，最多 12 步。结果只覆盖已知材料和本次搜索。</p>
    </details>
  </section>`}function Me(n){let u=n.querySelectorAll("[data-day]");u.forEach(b=>{b.onclick=()=>{u.forEach(d=>d.setAttribute("aria-pressed",String(d===b))),n.querySelectorAll("[data-period]").forEach(d=>d.hidden=d.dataset.period!==b.dataset.day)}})}function Ie(n){n.querySelector("details.stock").open=!0;let u=n.querySelector("[data-mount-fields]");u.open=!0,u.scrollIntoView({block:"start"})}function we(n,{show:u,commit:b,diff:d,delta:C,damage:l},M={}){let p=Object.keys(A),m={...M},q=n.meta.gameMode,v=me(n,m),k=v.scenes[q].damage,O=e=>l(e)+"　"+C(e,k),E=e=>p.filter(r=>e[r]).map(r=>A[r]+" "+e[r]).join("、"),s=Object.entries(v.scenes).map(([e,r])=>`<div class="${e===q?"chosen":""}">${$(e)}<strong>${l(r.damage)}</strong></div>`).join("");u("培养助手 · "+$(q),`<div class="coach-baseline">${s}</div>
    <p>${$(n.meta.mainHero)}　回响首领 ${$(n.meta.eeBoss??"normal")}　对手远征之证 ${R(n.meta.lmeTestaments??0)}</p>
    ${v.warnings.map(e=>`<p class="coach-alert">${R(e)}</p>`).join("")}
    ${ke(v.awakening)}
    <div class="coach-links">${X("opt","同预算重排","sparkles")}${X("questions","玩法问答","work-book")}</div>
    <details class="stock"><summary>填写库存与收入 · 含载具升星</summary>
    ${de(m)}</details>
    ${oe()}<div id="coach-plan" aria-live="polite"></div>`);let o=document.querySelector("dialog form");pe(o);let y=o.querySelector("#coach-plan");function x(e){let{adjustments:r,singles:g,route:c,matrix:i,findings:a,goals:T,reserve:z}=e,Z=[];function D(t,f,j,S){let F=Z.push({config:f,value:j})-1;return`<div class="coach-option"><div><b>${t}</b><div>${O(j)}</div><small>${S}</small></div><button type="button" data-plan="${F}">看差异</button></div>`}let _=t=>{if(["stars","synergyLevel","matrixLevel"].includes(t.field))return N(t);if(t.field==="mult"||t.field==="overload"){let f=Object.values(t.config.techs).find(j=>j.deployed&&j.mode===t.name);if(f)return $(t.name)+" · 谐振 "+f.resonance+" · 倍率 "+(f.mult??1)+" · 超载 "+(f.overload??0)}return $(t.name)+" · "+le[t.field]+" → "+t.to},K=(t,f=!1)=>{let j=Object.entries(t.gap).filter(([,G])=>G!==0).map(([G,V])=>A[G]+(V===null?"未填":"缺 "+V)),S=t.periods?" · 能量还需 "+t.periods+" 期":"",F=t.group==="matrix"?Object.entries(t.config.heroes).filter(([G,V])=>n.heroes[G]?.stars!==V.stars).map(([G,V])=>N({name:G,field:"stars",to:V.stars})):[],xe=[F.length?"含 "+F.join("、"):"",f?"":"本步 "+E(t.spend),"累计 "+E(t.extra),f?(j.join("、")||"已填库存覆盖")+S:"",t.group==="synergy"?W:"",Y(t.timing)];return D(_(t),t.config,t.damage,xe.filter(Boolean).join("<br>"))},w=Object.entries(J).map(([t,f])=>{let j=T.filter(S=>S.group===t);return j.length?`<details class="stock"><summary>${f} · ${j.length} 个目标</summary>${j.map(S=>K(S,!0)).join("")}</details>`:""}).join(""),ee=r.map(t=>D(t.kind+" · "+$(t.title),t.config,t.damage,"单独换位，其他配置保持原样")).join(""),Ee=a.map(t=>`<div class="coach-finding"><b>${t.kind} · ${$(t.name)}</b><div>${R(t.message)}</div><small>依据　${R(t.source.replace("#"," · "))}</small></div>`).join(""),te=e.priority.steps.map(t=>D(N(t),t.config,t.damage,fe(t)+"<br>"+$e(t)+"<br>"+ye(t)+(t.timing&&!t.ready?"<br>"+Y(t.timing):""))).join(""),Q=e.forecast,Le=Q?Se(Q,k,l,C,D):"",P=c.at(-1),Ce=e.blocked?"请先修正配置，再安排投入。":P?`库存路线可走 ${c.length} 步，预计 ${O(P.damage)}`:e.priority.deferred.length&&e.priority.matrix?.periods?`先攒矩阵能量，还需 ${e.priority.matrix.periods} 期。暂缓低回报投入。`:r.length?"先试换位，再决定是否追加投入。":"先看培养门槛，填写库存后再选升级顺序。",{active:Te,eligible:qe,red:He,nodes:Oe}=i,ne=Oe.filter((t,f)=>!f||t.applies).map(t=>[t.level+" 级 · "+t.stars+" 红星",(t.damage===null?"资格不足":O(t.damage))+"<br><small>"+(t.need?E(t.need):"累计消耗待核对")+(t.gap?.awakening!=null?" · 缺觉醒核心 "+t.gap.awakening:"")+(t.gap?.energy!=null?" · 缺能量 "+t.gap.energy:"")+(t.periods!=null?" · 能量还需 "+t.periods+" 期":"")+"</small>"]);y.innerHTML=`
      ${e.mountPlan?je(e.mountPlan,k,D):""}
      ${Le}
      ${Q?"<h3>今天单独试算</h3><p>以下仅用现有库存，若采用连续路线，请按上方步骤投入。</p>":""}
      <div class="coach-lead">装备、科技与特工 · ${Ce}</div>
      ${te?"<h3>短期培养 · 各自从当前配装试算</h3>"+te+he(e.priority,k)+be:""}
      ${ge(e.priority,k,D)}
      ${ee?"<h3>换位建议 · 独立试算</h3>"+ee:""}
      <details class="stock" ${a.some(t=>t.kind==="核查")&&!P?"open":""}><summary>培养诊断 · ${a.length} 项</summary>${Ee}</details>
      <h3>库存路线 · 装备、科技与特工</h3>
      ${P?c.map(t=>K(t)).join("")+"<p>已填库存剩余　"+(E(P.remaining)||"无余额")+"</p>":"<p>"+(e.blocked?"当前配置暂缓推荐。":Object.keys(m).length?"考虑材料预留和投入回报后，建议先攒材料。请核对材料、技能格和前置。":"填写可用库存后，最多连续试算五步，每轮保留四种候选。")+"</p>"}
      ${z?`<h3>先留觉醒核心 · 独立方案</h3><p>按上面的库存路线投入后，再到矩阵 ${z.plan.to} 级会缺 ${z.shortage} 枚觉醒核心。保留装备与科技调整，只做矩阵所需升星，可比较以下结果。</p>${K(z.plan,!0)}`:""}
      ${w?`<h3>长期路线</h3><p>各方向从${P?"库存路线终点":"当前配置"}独立出发。同方向后档包含前档。累计消耗和提升均相对原档。</p>${w}`:""}
      <details class="stock"><summary>单项增伤对照 · 未计成本排序</summary>
      ${g.length?g.slice(0,3).map(t=>D(_(t),t.config,t.damage,"新增 "+E(t.extra)+(t.field==="synergyLevel"?"<br>"+W:""))).join(""):"<p>暂无可推荐的单项升级。</p>"}
      </details>
      <p>有限搜索只比较当前玩法。实际升档请核实专属碎片、红色配件与重置代价。</p>
      <h3>矩阵 · 已激活 ${Te} 级</h3>
      <p>${He} 红星 · ${qe?"满足入队条件":"请核对协同、S 主战和三名黄六 S 特工"}。仅升矩阵的独立对照，不含库存路线和新增红星。材料从当前等级累计，能量期数按每期等量领取估算。</p>
      ${ne.length?se(ne):"<p>已到本地规则表最高级。</p>"}`,Me(y),y.querySelector("[data-mount-stock]")?.addEventListener("click",()=>Ie(o)),y.querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{let{config:f,value:j}=Z[Number(t.dataset.plan)],S=o.closest("dialog"),F=S.scrollTop;u("试算配装",ie(k,j,{damage:l,delta:C})+d(n,f)+'<p>只更新当前页面配装，可撤销。账号档案保持原样。</p><button type="button" data-return>返回培养路线</button>',()=>b(f,"已应用培养试算，可撤销"),"应用到当前配装"),S.querySelector("[data-return]").onclick=()=>{S.replaceChildren(o),t.focus({preventScroll:!0}),S.scrollTop=F}})}x(v);let B=o.querySelectorAll("details.stock .primary");function I(e){for(let r of B)r.disabled=e,r.textContent=e?"正在比较培养顺序…":"按库存重新试算"}let L;function h(){L?.terminate(),L=void 0,I(!1)}o.closest("dialog").addEventListener("close",h,{once:!0}),o.querySelector("[data-load]")?.addEventListener("click",h),o.addEventListener("input",()=>{L&&h()}),o.onsubmit=e=>{e.preventDefault();let r=new FormData(o);for(let i of p){let a=r.get(i);a===""||a===null?delete m[i]:m[i]=Number(a)}let g=o.querySelector("[data-income-error]");function c(i){h(),g.textContent=i,g.hidden=!1,g.scrollIntoView({block:"nearest"})}h(),g.hidden=!0;try{let i=ue(r),a=ae();L=a,I(!0),a.onmessage=({data:T})=>{if(L===a&&(h(),!!o.isConnected)){if(T.error)return c(T.error);x(T.result),o.querySelector("details.stock").open=!1,y.scrollIntoView({block:"start"})}},a.onerror=()=>{L===a&&c("后台计算未完成，请重新试算。")},a.postMessage({coaching:!0,config:n,stock:m,income:i})}catch(i){c(i instanceof Error?i.message:"请检查收入与库存")}}}export{we as coaching,Ie as openMountStock};
