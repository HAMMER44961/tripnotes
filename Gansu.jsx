import React,{useState,useRef} from 'react'

const regions=[
['兰州','中山桥','黄河晚风与城市漫游','全年','中山桥、白塔山、甘肃省博物馆、黄河风情线', '归零者','4.0','Zhongshan_Bridge,_Lanzhou_banner.jpg'],
['敦煌','莫高窟','丝路遗产与沙漠日落','4—10月','莫高窟、鸣沙山月牙泉、敦煌市博物馆、沙州夜市','Kunwang1990','3.0','敦煌莫高窟.JPG'],
['嘉峪关','关城','长城关隘与历史记忆','4—10月','嘉峪关关城、长城博物馆、悬壁长城、长城第一墩','三猎','4.0','嘉峪关_Jiayuguan_banner.jpg'],
['张掖','七彩丹霞','丹霞摄影与河西绿洲','5—10月','七彩丹霞、大佛寺、马蹄寺、张掖湿地公园','Dcpeets','4.0','Zhangye_Qicai_Danxia_banner.jpg'],
['天水','麦积山石窟','石窟艺术与伏羲文化','春秋','麦积山石窟、麦积山植物园、伏羲庙、天水古城','Tgasrio','0','Maijishan_grottoes.jpg'],
['甘南','拉卜楞寺','草原风光与藏地文化','6—9月','拉卜楞寺、夏河街区、桑科草原、甘加草原','cardboardbird','3.0','Labrang.JPG'],
['平凉','崆峒山','道教名山与山间漫步','春秋','崆峒山、崆峒古镇、平凉市博物馆、柳湖公园','DarthVachel','4.0','Kongtongshan_banner.jpg'],
['临夏','城市天际线','黄河峡谷与多民族文化','春夏','八坊十三巷、东公馆、刘家峡、炳灵寺石窟','User:Vmenkov','3.0','Linxia_banner_Skyline.jpg']
]
const image=r=>'./gansu/'+r[0]+'-'+r[1]+'.jpg'
export default function Gansu(){
 const [selected,S]=useState(0),[days,D]=useState(2),[plan,P]=useState([]),[query,Q]=useState(''),[message,M]=useState(''),[saved,V]=useState(()=>{try{return JSON.parse(localStorage.getItem('tn-gansu-plans')||'[]')}catch{return []}})
 const dialog=useRef(null),r=regions[selected]
 function generate(i,n){S(i);D(n);const spots=regions[i][4].split('、');P(Array.from({length:n},(_,d)=>spots.slice(Math.floor(d*spots.length/n),Math.floor((d+1)*spots.length/n))));M('')}
 function open(i){generate(i,2);dialog.current.showModal()}
 function save(){try{const next=[{id:crypto.randomUUID(),selected,days,plan},...saved];localStorage.setItem('tn-gansu-plans',JSON.stringify(next));V(next);M('已保存到此浏览器，下次可继续编辑。')}catch{M('浏览器无法保存，请导出行程。')}}
 return <section id="gansu" className="max-w-7xl mx-auto px-5 md:px-12 pb-24"><div className="rounded-3xl bg-[#193e36] text-white p-8 md:p-12"><p className="text-sm tracking-widest text-orange-200">甘肃 · 丝路旅行手记</p><h2 className="mt-3 text-white">从黄河晚风，走进河西走廊</h2><p className="mt-4 max-w-2xl">用八座目的地串起石窟、关隘、丹霞与草原。选择一站，编排属于你的甘肃旅行。</p><a href="#gansu-cards" className="inline-block mt-5 underline underline-offset-4">开始策划 ↓</a></div>
 <label className="block my-6">寻找目的地或景点<input className="border rounded-xl px-4 mt-2" value={query} onChange={e=>Q(e.target.value)} placeholder="试试：敦煌、石窟、草原"/></label>
 <div id="gansu-cards" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{regions.map((x,i)=>(x.join(' ').includes(query)&&<article key={x[0]} className="rounded-2xl overflow-hidden border border-stone-200 bg-[#f4f0e8]"><button className="w-full text-left" onClick={()=>open(i)}><img src={image(x)} alt={x[0]+' · '+x[1]} loading="lazy" className="w-full aspect-[1.6] object-cover"/><div className="p-5"><h3 className="text-xl font-bold">{x[0]}</h3><p className="text-sm mt-2">{x[2]}</p><p className="text-sm text-stone-600 mt-2">适游参考：{x[3]}</p><span className="inline-block mt-4 text-teal-900 font-semibold">策划我的行程 ↗</span></div></button></article>))}</div>
 {!regions.some(x=>x.join(' ').includes(query))&&<p role="status">没有找到相关目的地，换个关键词试试。</p>}
 {saved.length>0&&<div className="mt-8"><h3 className="text-xl font-bold">已保存的甘肃行程</h3>{saved.map(p=><button key={p.id} className="border rounded-xl p-4 mr-3 mt-3" onClick={()=>{S(p.selected);D(p.days);P(p.plan);M('');dialog.current.showModal()}}>{regions[p.selected][0]} · {p.days} 天 · 继续编辑</button>)}</div>}
 <p className="mt-6 text-sm text-stone-500">资料与照片来自本组甘肃素材包，覆盖其中 8 个目的地。建议行程为策划草案，预约与交通请在出发前确认。</p>
 <dialog ref={dialog}><div className="flex items-center justify-between"><h2>{r[0]}旅行策划</h2><button aria-label="关闭甘肃策划" className="p-3" onClick={()=>dialog.current.close()}>✕</button></div><img src={image(r)} alt={r[1]} className="w-full max-h-60 object-cover rounded-2xl mt-4"/><p className="text-xs text-stone-500 mt-2">{r[5]} · {r[6]==='0'?'CC0':'CC BY-SA '+r[6]} · <a className="underline" href={'https://commons.wikimedia.org/wiki/File:'+r[7]} target="_blank" rel="noreferrer">图片来源与许可</a> · 页面展示经过裁切</p>
 <label className="block mt-5">旅行天数<select value={days} onChange={e=>generate(selected,+e.target.value)}>{[1,2,3,4].map(n=><option key={n} value={n}>{n} 天</option>)}</select></label><p className="text-sm text-stone-500">调整天数会重新编排景点；支持修改每日内容，补充住宿和交通安排。</p>
 {plan.map((items,i)=><label key={i} className="block mt-5 font-semibold">第 {i+1} 天<textarea aria-label={'第'+(i+1)+'天行程'} className="block w-full border border-stone-300 rounded-xl p-3 mt-2 font-normal" rows={3} value={items.join(' → ')} onChange={e=>{P(plan.map((v,k)=>k===i?e.target.value.split(' → '):v));M('')}}/></label>)}
 <p className="my-5 text-sm text-stone-600">每日景点顺序可按住宿位置调整；本行程未计算实时交通时间。甘南线路以夏河周边为主；莫高窟需提前确认预约，刘家峡至炳灵寺请核实船班与天气。</p>
 <button className="rounded-full bg-[#e95530] text-white px-5 py-3" onClick={save}>保存行程</button><a className="inline-block rounded-full bg-stone-100 px-5 py-3 ml-3" download={'旅笔-'+r[0]+'行程.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(r[0]+' '+days+'天旅行策划\n'+plan.map((v,i)=>'第'+(i+1)+'天：'+v.join(' → ')).join('\n'))}>导出行程</a><p role="status" className="mt-3">{message}</p></dialog></section>
}
