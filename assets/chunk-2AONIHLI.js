import{a as ge,b as fe,c as Z,d as $e,e as O,f as D,g as z,h as ye,i as he,j as be,k as ve,l as ke,m as je,n as Me}from"./chunk-T76JTEJT.js";import"./chunk-UBWFIGV7.js";import{c as ce,g as me}from"./chunk-K3VV2IGK.js";import{h as re}from"./chunk-SNCOL34H.js";import{b as K,c as le,d as de,e as ue,f as pe}from"./chunk-2MZEVUTB.js";import"./chunk-QOPJQICK.js";import"./chunk-FNDP5PVF.js";import"./chunk-IK2FKCXN.js";import"./chunk-QGW2Y55N.js";import"./chunk-NGOHL47J.js";import"./chunk-JOXHUQ6A.js";import{e as ie}from"./chunk-GDZIP3BR.js";import"./chunk-OET46T6L.js";import{b as Se}from"./chunk-M53SQNDB.js";import{b as B}from"./chunk-BUCNFLBK.js";import{i as oe}from"./chunk-4OLLL2V6.js";import"./chunk-JKEOGZ6I.js";import{b as W,c as h,d as X,f as Y,n as ae}from"./chunk-ZCP4E5J5.js";import"./chunk-SQE76S5B.js";function Ee(s,p,v){let{audit:u,stock:q,best:d,targets:E,free:g}=s,$=s.moduleMatch,j=$?`<p>待核实 · 当前导出模组为 ${$.from} 级。若实际为 ${$.to} 级，恰好能解释差额。模组能量 ${$.energy}，门槛 ${$.required}。请核实等级和零件，试算沿用导出值。</p>`:"",M=Object.keys(q).length>0;if(!E.length&&!M&&g.damage<=p&&!g.energy)return"";let S=t=>t===void 0?"未填":X(t),L="升星 "+u.stars+" 枚 · 通用模组 "+u.module+" 枚"+(u.used===null?" · 填总量和可用量可对账":" · 游戏已用 "+u.used+" 枚"),H=u.delta?`<p class="coach-alert">载具核心差额 ${u.delta>0?"+":""}${u.delta} 枚（游戏已用减模型投入）。请核实星级、模组和游戏实扣，差额不进预算。</p>`:"",n=(t,o)=>o>0?X((t/o-1)*100,3)+"%":"待核实";function c(t,o=!1,i=g){let r=t.changes.map(a=>h(a.name)+" "+a.from+" → "+a.to+" 星").join("、"),l=t.changes.map(a=>`${h(a.name)} · 专属 ${a.fixed} ＋ 自选 ${a.choice} ＝ ${a.shards} 片<br>${de(t,a)}`);if(t.energy!==i.energy&&l.push(`载具能量 ${i.energy} → ${t.energy}`),t.module){let a=t.module;r+=(r?"，再升":"")+`通用模组 ${a.from} → ${a.to} 级`;let f=s.beforeModule;t.changes.length&&l.push(`只完成升星 · ${f.cores} 枚核心，增伤 ${n(f.damage,p)}`),l.push(`通用模组 · 需能量 ${a.required}，用 ${a.cores} 枚核心，再提升 ${n(t.damage,f.damage)}`)}return l.push(`出战 ${h(t.config.mounts.active??"无")} · 需载具核心 ${t.cores} 枚`),t.ready?l.push("升后剩余 · 自选 "+S(t.remaining.mountChoice)+" · 核心 "+S(t.remaining.mountCores)):(t.coreGap&&l.push(q.mountCores===void 0?"可用核心未填":"还缺核心 "+t.coreGap),t.choiceGap&&l.push("按已填库存还需 "+t.choiceGap+" 片对应专属或自选")),i!==g?l.push("比库存方案再提升 "+n(t.damage,i.damage)):g.damage>p&&l.push("比免费换车再提升 "+n(t.damage,g.damage)),v((o?"库存最优 · ":"")+r,t.config,t.damage,l.join("<br>"))}let m=d?s.nextModules:s.modules,C=(d??g).config.mounts.universalModule?.level??0,G=m.length?`<details class="stock"><summary>${d?"执行后":"当前"} · 模组 ${C} 级继续升级</summary>
    <small>各档从 ${C} 级累计。能量只检查门槛，核心按剩余量核算。</small>
    ${m.map(t=>`<p><b>${t.to} 级 · ${le(t.to)?"载具爆发":"扩展零件行"}</b><br>需能量 ${t.required}、核心 ${t.cores} 枚<br><small>${t.energyGap?"还差 "+t.energyGap+" 能量":"能量已达标"} · ${q.mountCores===void 0?"核心未填":t.coreGap?"还差 "+t.coreGap+" 枚核心":"核心充足"}</small></p>`).join("")}</details>`:"",P=d&&s.next.length?`<details class="stock"><summary>升完后，下一星还差多少？</summary>
 <p>从库存方案继续，各车独立比较。材料只列本步，伤害相对原档。</p>
 ${s.next.map(t=>c(t,!1,d)).join("")}</details>`:"",N=[...new Set(E.map(t=>t.changes[0].name))].map(t=>{let o=E.filter(l=>l.changes[0].name===t),i=o[0],r=Se("mounts",t);return`<details class="stock"><summary>${r?'<img class="mount-thumb" width="28" height="28" alt="" src="'+r+'">':""}${h(t)} · ${i.changes[0].from} 星起 · 下一星 ${n(i.damage,p)}</summary>${o.map(l=>c(l)).join("")}</details>`}).join(""),b=d?"可提升 "+n(d.damage,p):E.length||s.modules.length?"查看各档收益":"暂无可升级项目";return`<details class="stock" ${M?"open":""}><summary>载具升星与模组 · ${b}</summary>
 <button type="button" data-mount-stock>填写载具库存</button>
 <p>载具能量 ${g.energy} · 通用模组 ${g.config.mounts.universalModule?.level??0} 级${s.modules[0]?.energyGap?" · 下一档差 "+s.modules[0].energyGap+" 能量":""}</p>
 <p>${L}</p>${H}${j}
 ${g.damage>p?v("仅换出战 · "+h(g.config.mounts.active),g.config,g.damage,"不花碎片和核心"):""}
 ${d?c(d,!0):"<p>"+(E.length||s.modules.length?"按已填库存，暂不追加投入。":"暂无可升级项目。")+"</p>"}
 ${d?.module&&s.starsOnly?`<details class="stock"><summary>只升星的最佳方案 · ${n(s.starsOnly.damage,p)}</summary>${c(s.starsOnly)}</details>`:""}
 ${G}
 ${P}
 <small>专属优先，空白不计入。组合共用核心，新增零件行不预填属性。下方单车目标只升星，独立比较出战。新横线需实际连满，战甲部分星级伤害为估算值。</small>
 ${N}</details>`}function Le(s,p,v,u,q){let{recommended:d,milestones:E,alternatives:g}=s.strategy,$=n=>u(n,p),j=n=>n?"第 "+n+" 天":"今天",M=d.route[0];function S(n){return n.map(c=>q(j(c.day)+" · "+D(c),c.config,c.damage,(c.reserved?"已等到矩阵材料也足够<br>":"")+"本步 "+O(c.spend)+"<br>累计 "+O(c.extra)+(c.group==="synergy"?"<br>"+z:""))).join("")}let L=E.map(({day:n,earned:c,breakdown:m,remaining:C,spent:G,damage:P,average:N,best:b},t)=>{let o=d.route.filter(r=>r.day>n-30||r.day===0&&t===0).filter(r=>r.day<=n),i=b.damage>P*1.000000000001;return`<div data-period="${n}" ${t?"hidden":""}>
      <h3>${t?"第 "+(n-29)+" 至 "+n+" 天":"今天至第 30 天"}</h3>
      ${S(o)||"<p>本阶段先攒材料，已知预算内没有新增升级。</p>"}
      <details class="stock"><summary>截至第 ${n} 天的材料账</summary>
        <p>累计到账　${O(c)||"暂无"}</p>
        ${m.map(r=>"<p>"+r.name+" · "+r.count+" 次　"+(O(r.total)||"无新增")+"</p>").join("")}
        <p>累计投入　${O(G)||"无"}</p><p>预计剩余　${O(C)||"无已知余额"}</p>
      </details>
      <details class="stock"><summary>只冲第 ${n} 天　${$(b.damage)}</summary>
        <p>前 ${n} 天日均增伤 · 连续培养 ${$(N)}，冲榜 ${$(b.average)}。</p>
        <p>${i?"只看截止日，可比连续路线多提升 "+u(b.damage,P)+"。":"连续路线已达到本次搜索的同日最高伤害。"}以下从原档独立试算，不能接在推荐路线之后。</p>
        ${S(b.route)}
      </details>
    </div>`}).join(""),H=g.map(n=>{let c=n.route[0],m=Math.abs(n.average-d.average)<=d.average*1e-12;return`<details class="stock"><summary>先升${K[c.group]} · 日均 ${$(n.average)}</summary>
      <p>${m?"日均收益持平。":""}第 90 天　${v(n.damage)}　${$(n.damage)}</p>${S(n.route)}</details>`}).join("");return`<section class="income-result">
    <h3>90 天连续培养 · 日均增伤 ${$(d.average)}</h3>
    <div class="coach-lead">${M?j(M.day)+"先升 "+D(M)+"<br>需要 "+O(M.spend):"暂时攒材料，先核对库存与收入。"}</div>
    <div class="plan-days">${E.map(({day:n,damage:c},m)=>`<button type="button" aria-pressed="${!m}" data-day="${n}">第 ${n} 天<strong>${v(c)}</strong>${$(c)}</button>`).join("")}</div>
    <p>点天数查看本阶段步骤。增伤均与原档比较，各步结果已包含此前投入。</p>
    ${s.unknownStock.length?'<p class="coach-alert">余额未填，暂未计入预算　'+s.unknownStock.map(n=>B[n]).join("、")+"</p>":""}
    ${L}
    ${H?"<h3>换个顺序会怎样</h3>"+H:""}
    <details class="stock"><summary>与今天的库存方案比较</summary>
      <p>今天用库存　${v(s.todayDamage)}　${$(s.todayDamage)}</p>
      <p>30 天截止日方案　${v(s.damage)}　较今日方案 ${u(s.damage,s.todayDamage)}</p>
      <p>每个方案都从原档起算。连续路线比较第 1 至 90 天每天结束时的平均模拟伤害。每轮最多保留 10 套配装，最多 12 步。结果只覆盖已知材料和本次搜索。</p>
    </details>
  </section>`}function Ce(s){let p=s.querySelectorAll("[data-day]");p.forEach(v=>{v.onclick=()=>{p.forEach(u=>u.setAttribute("aria-pressed",String(u===v))),s.querySelectorAll("[data-period]").forEach(u=>u.hidden=u.dataset.period!==v.dataset.day)}})}function Pe(s){s.querySelector("details.stock").open=!0;let p=s.querySelector("[data-mount-fields]");p.open=!0,p.scrollIntoView({block:"start"})}function ot(s,{show:p,commit:v,diff:u,delta:q,damage:d},E={},g){let $=Object.keys(B),j={...E},M=s.meta.gameMode,S=pe(s,j),L=S.scenes[M].damage,H=o=>d(o)+"　"+q(o,L),n=o=>$.filter(i=>o[i]).map(i=>B[i]+" "+o[i]).join("、"),c=Object.entries(S.scenes).map(([o,i])=>`<div class="${o===M?"chosen":""}">${h(o)}<strong>${d(i.damage)}</strong></div>`).join("");p("培养助手 · "+h(M),`<div class="coach-baseline">${c}</div>
    <p>${h(s.meta.mainHero)}　回响首领 ${h(s.meta.eeBoss??"normal")}　对手远征之证 ${W(s.meta.lmeTestaments??0)}</p>
    ${S.warnings.map(o=>`<p class="coach-alert">${W(o)}</p>`).join("")}
    ${Me(S.awakening)}
    <div class="coach-links">${Y("opt","同预算重排","sparkles")}${Y("questions","玩法问答","work-book")}</div>
    <details class="stock"><summary>填写库存与收入 · 含载具升星</summary>
    ${g?"<p>成功试算后，库存会同步到当前账号。空白表示未核对，0 表示确认为零。</p>":""}
    ${ge(j)}</details>
    ${ie()}<div id="coach-plan" aria-live="polite"></div>`);let m=document.querySelector("dialog form");$e(m);let C=m.querySelector("#coach-plan");function G(o){let{adjustments:i,singles:r,route:l,matrix:a,findings:f,goals:R,reserve:J}=o,_=[];function x(e,y,k,T){let V=_.push({config:y,value:k})-1;return`<div class="coach-option"><div><b>${e}</b><div>${H(k)}</div><small>${T}</small></div><button type="button" data-plan="${V}">看差异</button></div>`}let w=e=>{if(["stars","synergyLevel","matrixLevel"].includes(e.field))return D(e);if(e.field==="mult"||e.field==="overload"){let y=Object.values(e.config.techs).find(k=>k.deployed&&k.mode===e.name);if(y)return h(e.name)+" · 谐振 "+y.resonance+" · 倍率 "+(y.mult??1)+" · 超载 "+(y.overload??0)}return h(e.name)+" · "+ue[e.field]+" → "+e.to},Q=(e,y=!1)=>{let k=Object.entries(e.gap).filter(([,I])=>I!==0).map(([I,A])=>B[I]+(A===null?"未填":"缺 "+A)),T=e.periods?" · 能量还需 "+e.periods+" 期":"",V=e.group==="matrix"?Object.entries(e.config.heroes).filter(([I,A])=>s.heroes[I]?.stars!==A.stars).map(([I,A])=>D({name:I,field:"stars",to:A.stars})):[],Ge=[V.length?"含 "+V.join("、"):"",y?"":"本步 "+n(e.spend),"累计 "+n(e.extra),y?(k.join("、")||"已填库存覆盖")+T:"",e.group==="synergy"?z:"",Z(e.timing)];return x(w(e),e.config,e.damage,Ge.filter(Boolean).join("<br>"))},ee=Object.entries(K).map(([e,y])=>{let k=R.filter(T=>T.group===e);return k.length?`<details class="stock"><summary>${y} · ${k.length} 个目标</summary>${k.map(T=>Q(T,!0)).join("")}</details>`:""}).join(""),te=i.map(e=>x(e.kind+" · "+h(e.title),e.config,e.damage,"单独换位，其他配置保持原样")).join(""),qe=f.map(e=>`<div class="coach-finding"><b>${e.kind} · ${h(e.name)}</b><div>${W(e.message)}</div><small>依据　${W(e.source.replace("#"," · "))}</small></div>`).join(""),ne=o.priority.steps.map(e=>x(D(e),e.config,e.damage,he(e)+"<br>"+be(e)+"<br>"+ve(e)+(e.timing&&!e.ready?"<br>"+Z(e.timing):""))).join(""),U=o.forecast,Te=U?Le(U,L,d,q,x):"",F=l.at(-1),He=o.blocked?"请先修正配置，再安排投入。":F?`库存路线可走 ${l.length} 步，预计 ${H(F.damage)}`:o.priority.deferred.length&&o.priority.matrix?.periods?`先攒矩阵能量，还需 ${o.priority.matrix.periods} 期。暂缓低回报投入。`:i.length?"先试换位，再决定是否追加投入。":"先看培养门槛，填写库存后再选升级顺序。",{active:Oe,eligible:xe,red:Ie,nodes:De}=a,se=De.filter((e,y)=>!y||e.applies).map(e=>[e.level+" 级 · "+e.stars+" 红星",(e.damage===null?"资格不足":H(e.damage))+"<br><small>"+(e.need?n(e.need):"累计消耗待核对")+(e.gap?.awakening!=null?" · 缺觉醒核心 "+e.gap.awakening:"")+(e.gap?.energy!=null?" · 缺能量 "+e.gap.energy:"")+(e.periods!=null?" · 能量还需 "+e.periods+" 期":"")+"</small>"]);me(C,`
      ${o.mountPlan?Ee(o.mountPlan,L,x):""}
      ${Te}
      ${U?"<h3>今天单独试算</h3><p>以下仅用现有库存，若采用连续路线，请按上方步骤投入。</p>":""}
      <div class="coach-lead">装备、科技与特工 · ${He}</div>
      ${ne?"<h3>短期培养 · 各自从当前配装试算</h3>"+ne+ke(o.priority,L)+je:""}
      ${ye(o.priority,L,x)}
      ${te?"<h3>换位建议 · 独立试算</h3>"+te:""}
      <details class="stock" ${f.some(e=>e.kind==="核查")&&!F?"open":""}><summary>培养诊断 · ${f.length} 项</summary>${qe}</details>
      <h3>库存路线 · 装备、科技与特工</h3>
      ${F?l.map(e=>Q(e)).join("")+"<p>已填库存剩余　"+(n(F.remaining)||"无余额")+"</p>":"<p>"+(o.blocked?"当前配置暂缓推荐。":Object.keys(j).length?"考虑材料预留和投入回报后，建议先攒材料。请核对材料、技能格和前置。":"填写可用库存后，最多连续试算五步，每轮保留四种候选。")+"</p>"}
      ${J?`<h3>先留觉醒核心 · 独立方案</h3><p>按上面的库存路线投入后，再到矩阵 ${J.plan.to} 级会缺 ${J.shortage} 枚觉醒核心。保留装备与科技调整，只做矩阵所需升星，可比较以下结果。</p>${Q(J.plan,!0)}`:""}
      ${ee?`<h3>长期路线</h3><p>各方向从${F?"库存路线终点":"当前配置"}独立出发。同方向后档包含前档。累计消耗和提升均相对原档。</p>${ee}`:""}
      <details class="stock"><summary>单项增伤对照 · 未计成本排序</summary>
      ${r.length?r.slice(0,3).map(e=>x(w(e),e.config,e.damage,"新增 "+n(e.extra)+(e.field==="synergyLevel"?"<br>"+z:""))).join(""):"<p>暂无可推荐的单项升级。</p>"}
      </details>
      <p>有限搜索只比较当前玩法。实际升档请核实专属碎片、红色配件与重置代价。</p>
      <h3>矩阵 · 已激活 ${Oe} 级</h3>
      <p>${Ie} 红星 · ${xe?"满足入队条件":"请核对协同、S 主战和三名黄六 S 特工"}。仅升矩阵的独立对照，不含库存路线和新增红星。材料从当前等级累计，能量期数按每期等量领取估算。</p>
      ${se.length?ae(se):"<p>已到本地规则表最高级。</p>"}`),Ce(C),C.querySelector("[data-mount-stock]")?.addEventListener("click",()=>Pe(m)),C.querySelectorAll("[data-plan]").forEach(e=>e.onclick=()=>{let{config:y,value:k}=_[Number(e.dataset.plan)],T=m.closest("dialog"),V=re();p("试算配装",ce(L,k,{damage:d,delta:q})+u(s,y)+'<p>只更新当前页面配装，可撤销。账号档案保持原样。</p><button type="button" data-return>返回培养路线</button>',()=>v(y,"已应用培养试算，可撤销"),"应用到当前配装"),T.querySelector("[data-return]").onclick=()=>{V(),e.focus({preventScroll:!0})}})}G(S);let P=m.querySelectorAll("details.stock .primary");function N(o){for(let i of P)i.disabled=o,i.textContent=o?"正在比较培养顺序…":"按库存重新试算"}let b;function t(){b?.terminate(),b=void 0,N(!1)}m.closest("dialog").addEventListener("close",t,{once:!0}),m.querySelector("[data-load]")?.addEventListener("click",t),m.addEventListener("input",()=>{b&&t()}),m.onsubmit=o=>{o.preventDefault();let i=new FormData(m);for(let a of $){let f=i.get(a);f===""||f===null?delete j[a]:j[a]=Number(f)}let r=m.querySelector("[data-income-error]");function l(a){t(),r.textContent=a,r.hidden=!1,r.scrollIntoView({block:"nearest"})}t(),r.hidden=!0;try{let a=fe(i),f=oe();b=f,N(!0),f.onmessage=({data:R})=>{if(b===f&&(t(),!!m.isConnected)){if(R.error)return l(R.error);g?.({...j}),G(R.result),m.querySelector("details.stock").open=!1,C.scrollIntoView({block:"start"})}},f.onerror=()=>{b===f&&l("后台计算未完成，请重新试算。")},f.postMessage({coaching:!0,config:s,stock:j,income:a})}catch(a){l(a instanceof Error?a.message:"请检查收入与库存")}}}export{ot as coaching,Pe as openMountStock};
