'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {companies,cases}=PORTFOLIO;
// 재직기간은 data.js의 startDate·endDate에서 계산한다. 첫날과 마지막 날을 모두 재직일로 세고,
// 기준일은 방문자 시계의 시간대와 무관하게 한국 시간(KST)의 오늘로 잡는다.
const DAY_MS=86400000;
function parseYMD(value){
 const found=/^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})$/.exec(String(value??'').trim());
 return found?{y:+found[1],m:+found[2],d:+found[3]}:null;
}
function todayInKorea(){
 const kst=new Date(Date.now()+9*3600000);
 return {y:kst.getUTCFullYear(),m:kst.getUTCMonth()+1,d:kst.getUTCDate()};
}
function daysInMonth(year,month){return new Date(Date.UTC(year,month,0)).getUTCDate();}
function addOneDay(date){
 const next=new Date(Date.UTC(date.y,date.m-1,date.d)+DAY_MS);
 return {y:next.getUTCFullYear(),m:next.getUTCMonth()+1,d:next.getUTCDate()};
}
function calendarSpan(from,to){
 let y=to.y-from.y,m=to.m-from.m,d=to.d-from.d;
 if(d<0){const previousMonth=to.m===1?12:to.m-1,previousYear=to.m===1?to.y-1:to.y;d+=daysInMonth(previousYear,previousMonth);m-=1;}
 if(m<0){y-=1;m+=12;}
 return {y,m,d};
}
function tenureOf(company,today){
 const from=parseYMD(company.startDate),to=company.endDate?parseYMD(company.endDate):today;
 if(!from||!to)return null;
 return calendarSpan(from,addOneDay(to));
}
function tenureText(span){
 const parts=[];
 if(span.y)parts.push(`${span.y}년`);
 if(span.m)parts.push(`${span.m}개월`);
 if(span.d||!parts.length)parts.push(`${span.d}일`);
 return parts.join(' ');
}
function periodText(company){
 const from=parseYMD(company.startDate),to=company.endDate?parseYMD(company.endDate):null;
 if(!from)return company.period||'';
 const stamp=value=>`${value.y}.${String(value.m).padStart(2,'0')}.${String(value.d).padStart(2,'0')}`;
 return `${stamp(from)} ~ ${to?stamp(to):'현재'}`;
}
function totalTenureText(today){
 const dayNumber=date=>Date.UTC(date.y,date.m-1,date.d)/DAY_MS;
 const ranges=companies.flatMap(company=>{
  const start=parseYMD(company.startDate);
  const end=company.endDate?parseYMD(company.endDate):today;
  if(!start||!end)return [];
  const from=dayNumber(start), through=dayNumber(end);
  return from<=through?[[from,through+1]]:[];
 }).sort((a,b)=>a[0]-b[0]);
 let days=0, countedThrough=-Infinity;
 for(const [start,end] of ranges){
  days+=Math.max(0,end-Math.max(start,countedThrough));
  countedThrough=Math.max(countedThrough,end);
 }
 // 서로 떨어진 재직 구간의 합계는 그레고리력의 평균 월 길이로 환산해 표시한다.
 const months=Math.floor(days/(365.2425/12));
 return tenureText({y:Math.floor(months/12),m:months%12,d:0});
}
const careerToday=todayInKorea();
companies.forEach(c=>{const span=tenureOf(c,careerToday);c.periodText=periodText(c);c.tenureText=span?tenureText(span):(c.duration||'');});
document.querySelectorAll('[data-career-total]').forEach(node=>{node.textContent=totalTenureText(careerToday);});
const careerSummaries = {
 kakao: '대화분석 에이전트 기획·고도화 및 개인화 메모리 기획·출시',
 samsung: '모니모 증권 대출 서비스 이관 및 대출 상태 안내·연장·상환 동선 설계',
 toss: '대출 플랫폼 성장 전략·서비스 고도화 및 주택담보대출 중개 규제 특례 기획',
 nhn: '광고 플랫폼 수익성·운영 효율 개선, 국내외 광고 플랫폼 연동 및 상품 출시',
 socialup: '광고주 인터뷰 기반 시장 검증, SNS 광고 거래 서비스 출시 및 투자 유치'
};
const career=document.querySelector('#career-list');
career.innerHTML=companies.map(c=>`<a class="career-row" href="#${esc(c.entryId||`case-${c.start}`)}"><span class="date">${esc(c.periodText)}<small>${esc(c.tenureText)}</small></span><strong>${esc(c.name)}</strong><span class="role"><span class="role-heading">${esc(c.role)}${c.rank?`<span class="rank-tag">${esc(c.rank)}</span>`:""}</span><small>${esc(careerSummaries[c.key] ?? c.intro)}</small></span><span class="arrow">→</span></a>`).join('');
const filters=document.querySelector('#filters');
filters.innerHTML=[{key:'all',name:'전체'},...companies].map(c=>`<button type="button" data-company="${c.key}" aria-pressed="${c.key==='all'}">${esc(c.name)}</button>`).join('');
function evaluationGuideHTML(guide){
 if(!guide)return '';
 return `<aside class="evaluation-guide" aria-label="${esc(guide.title)}"><p class="evaluation-guide-title">${esc(guide.title)}</p><dl>${guide.rows.map(row=>`<div><dt>${esc(row.label)}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl>${guide.note?`<p class="evaluation-guide-note">${esc(guide.note)}</p>`:''}</aside>`;
}
function supportingDetailsHTML(details){
 if(!details)return '';
 return `<details class="supporting-details"><summary>${esc(details.title)}</summary><dl>${details.rows.map(row=>`<div><dt>${esc(row.label)}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl></details>`;
}
function growthResultsHTML(c){
 if(!c.growthResults)return '';
 return `<div class="growth-results"><table><thead><tr><th scope="col">개선 내용</th><th scope="col">성과</th></tr></thead><tbody>${c.growthResults.map(row=>`<tr><td>${esc(row.change).replaceAll('\n',' ')}</td><td><span class="growth-metric">${esc(row.metric)}</span><strong class="growth-result">${esc(row.result)}</strong></td></tr>`).join('')}</tbody></table><p class="growth-summary"><span>${esc(c.growthSummary.title)}</span><strong>${c.growthSummary.items.map(esc).join(' · ')}</strong></p></div>`;
}
function accentHTML(value,pattern){
 return String(value).split(pattern).map((part,i)=>i%2?`<strong>${esc(part)}</strong>`:esc(part)).join('');
}
function resultHTML(value,c){
 const terms=(c.emphasis||[]).filter(Boolean).sort((a,b)=>b.length-a.length);
 if(!terms.length)return esc(value);
 const quoted=terms.map(s=>Array.from(s).map(ch=>'.*+?^${}()|[]'.includes(ch)||ch.charCodeAt(0)===92?String.fromCharCode(92)+ch:ch).join(''));
 const pattern=new RegExp('((?<![0-9.])(?:'+quoted.join('|')+')(?![0-9]))','g');
 return accentHTML(value,pattern);
}
function planningEvidenceHTML(planning){
 if(!planning)return '';
 const required=/(미끄럼 방지 필수|미끄럼 방지는 필수)/g;
 function table(headers,rows,label,variant=''){
  const rowHeading=variant==='distribution'?1:0;
  const body=rows.map(row=>`<tr>${row.map((cell,i)=>i===rowHeading
   ? `<th scope="row">${esc(cell)}</th>`
   : `<td>${accentHTML(cell,required)}</td>`).join('')}</tr>`).join('');
  return `<table class="planning-table${variant ? ' planning-'+variant : ''}" aria-label="${esc(label)}"><thead><tr>${headers.map(header=>`<th scope="col">${esc(header)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
 }
 return `<div class="planning-evidence">
  <p class="planning-method">${esc(planning.distributionNote)}</p>
  ${table(planning.distributionHeaders,planning.distribution,planning.distributionTitle,'distribution')}
  <h6 class="planning-example-heading">${esc(planning.caseTitle)}</h6>
  ${table(planning.caseHeaders,planning.caseRows,planning.caseTitle,'result')}
  <h6 class="planning-example-heading">${esc(planning.promptTitle)}</h6>
  ${table(planning.promptHeaders,planning.promptRows,planning.promptTitle,'example')}
  <div class="planning-goal">
   <h6>저장 목표</h6>
   <p>“${accentHTML(planning.goal,required)}”</p>
   <p class="planning-method">${esc(planning.goalNote)}</p>
  </div>
 </div>`;
}
function mediaGroups(pictures){
 const groups=[];
 for(const picture of pictures){
  const previous=groups.at(-1);
  const key=picture.galleryGroup||null;
  const sharedGroup=key&&previous?.key===key;
  const matchingLoosePair=!key&&previous?.key===null&&!picture.displayWide&&!previous.pictures[0].displayWide;
  const rowLimit=sharedGroup&&picture.mediaType==='screen'&&previous.pictures.every(p=>p.mediaType==='screen')?3:2;
  if((sharedGroup||matchingLoosePair)&&previous.pictures.length<rowLimit)previous.pictures.push(picture);
  else groups.push({
   key,
   title:picture.groupTitle,
   layout:picture.groupLayout==='comparison'?'comparison':'collection',
   pictures:[picture]
  });
 }
 return groups;
}
function imagePreviews(pictures){
 return pictures.flatMap(p=>p.views?.length
  ? p.views.map(view=>({...p,...view,views:undefined,label:view.heading}))
  : [p]);
}
function cropProperties(width,[left,top,cropWidth,cropHeight]){
 return `--crop-width:${cropWidth}px;--crop-aspect:${cropWidth}/${cropHeight};--crop-image-width:${100*width/cropWidth}%;--crop-left:${-100*left/cropWidth}%;--crop-top:${-100*top/cropHeight}%`;
}
function mediaHTML(p,c){
 const type=p.mediaType||'document';
 const dimensions=p.width&&p.height?`width="${p.width}" height="${p.height}"`:'';
 const nativeWidth=p.viewport?`${p.viewport[2]}px`:p.width&&!/\.svg(?:\?|$)/i.test(p.src)?`${p.width}px`:'100%';
 const previewWidth=p.previewWidth?`;--evidence-width:${p.previewWidth}px`:'';
 const crop=p.viewport;
 const width=crop?.[2]||p.width||4;
 const height=crop?.[3]||p.height||3;
 const aspect=`${width}/${height}`;
 const frameStyle=` style="--preview-aspect:${aspect};${crop?cropProperties(p.width,crop):''}"`;
 const focusAttrs=p.focusRegion?` data-focus-style="${cropProperties(p.width,p.focusRegion)}" data-focus-label="${esc(p.focusLabel)}"`:'';
 return `<div class="case-media" data-media-type="${esc(type)}"${p.displayWide?' data-preview="wide"':''} style="--media-native-width:${nativeWidth};--media-ratio:${width/height}${previewWidth}">
  <div class="case-media-context">${p.heading?`<p class="case-media-heading">${esc(p.heading)}</p>`:''}
  ${p.prompt?`<p class="case-media-prompt">${esc(p.prompt)}</p>`:''}
  ${p.ctr?`<p class="response-stats"><span>클릭률 <b>${esc(p.ctr)}</b></span><span>${esc(c.shareLabel||'추정 공유율')} <b>${esc(p.share)}</b></span></p>`:''}
  </div>
  <button type="button" class="case-image-button" data-image="${esc(p.src)}" data-title="${esc(p.label)}"${focusAttrs} aria-label="${esc(p.label)} 자료 확대">
   <span class="case-image-frame${crop?' case-image-frame--crop':''}" data-state="loading"${frameStyle}>
    <img src="${esc(p.src)}" alt="${esc(p.label)}" ${dimensions} loading="lazy" decoding="async">
    <span class="case-image-status" aria-hidden="true">자료 불러오는 중</span>
   </span>
  </button>
  ${p.caption?`<p class="case-media-caption">${esc(p.caption)}</p>`:''}
 </div>`;
}
function imageGalleryHTML(pictures,c){
 if(!pictures.length)return '';
 const previews=imagePreviews(pictures);
 return `<div class="case-gallery">${mediaGroups(previews).map(group=>{
  const layout=group.pictures.length===1?'single':group.layout;
  const documents=layout!=='single'&&group.pictures.every(p=>['diagram','document','analysis','report'].includes(p.mediaType));
  const readingLayout=documents?(previews.length===2?'rows':'pair'):'';
  return `<div class="case-gallery-group" data-gallery-layout="${esc(layout)}">
   ${group.title?`<p class="case-gallery-title">${esc(group.title)}</p>`:''}
   <div class="case-gallery-row case-gallery-row--${esc(layout)}" data-gallery-columns="${group.pictures.length}"${readingLayout?` data-reading-layout="${readingLayout}"`:''}>${group.pictures.map(p=>mediaHTML(p,c)).join('')}</div>
  </div>`;
 }).join('')}</div>`;
}
function casePictures(c){
 return c.originals||(c.image?[{src:c.image,label:c.title}]:[]);
}
function evidenceNotesHTML(c){
 return `${c.evidenceNote?`<p class="case-evidence-note breakdown">${esc(c.evidenceNote)}</p>`:''}
 ${c.evidenceLink?`<p class="case-evidence-note case-related-link"><a href="${esc(c.evidenceLink.href)}">${esc(c.evidenceLink.label)} →</a></p>`:''}
 ${c.disclaimer?`<p class="case-evidence-note">${esc(c.disclaimer)}</p>`:''}`;
}
function evidenceTextHTML(c){
 const steps=c.evaluationSteps?.length?`<ol class="evaluation-steps">${c.evaluationSteps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:'';
 return `${planningEvidenceHTML(c.planningEvidence)}${evaluationGuideHTML(c.evaluationGuide)}${steps}${growthResultsHTML(c)}${supportingDetailsHTML(c.supportingDetails)}`;
}
function caseGalleryRailHTML(c){
 const extra=c.additionalEvidence;
 const pictures=casePictures(c);
 const extraPictures=extra?casePictures(extra):[];
 const previewCount=imagePreviews(pictures).length+imagePreviews(extraPictures).length;
 const screensOnly=previewCount<=2&&pictures.length>0&&pictures.every(p=>p.mediaType==='screen')&&!extraPictures.length;
 return `<div class="case-gallery-rail"${screensOnly?` data-screen-count="${previewCount}"`:''}>
  <figure class="case-evidence case-image-evidence" data-image-density="${previewCount>=5?'dense':previewCount===1?'single':'standard'}">
   ${c.evidenceTitle?`<figcaption class="case-evidence-title">${esc(c.evidenceTitle)}</figcaption>`:''}
   ${imageGalleryHTML(pictures,c)}
   ${extra?`<div class="case-gallery-extra">
    <p class="case-gallery-title">${esc(extra.title)}</p>
    ${imageGalleryHTML(extraPictures,extra)}
    ${evidenceNotesHTML(extra)}${evidenceTextHTML(extra)}
   </div>`:''}
   ${evidenceNotesHTML(c)}
  </figure>
 </div>`;
}
function caseTextEvidenceHTML(c,hasImages){
 const content=evidenceTextHTML(c)+(hasImages?'':evidenceNotesHTML(c));
 return content.trim()?`<div class="case-evidence case-text-evidence">
  ${!hasImages&&c.evidenceTitle?`<p class="case-evidence-title">${esc(c.evidenceTitle)}</p>`:''}
  ${content}
 </div>`:'';
}
function metaHTML(c){
 return c.role?`<dl class="project-meta"><dt>담당 역할</dt><dd>${esc(c.role)}</dd>${c.team?`<dt>${esc(c.teamLabel||'협업 구성')}</dt><dd>${esc(c.team)}</dd>`:''}</dl>`:'';
}
function contextHTML(options,c){
 if(options.scenario)return '';
 const company=companies.find(x=>x.key===c.company);
 return options.product?`<div class="case-kicker"><a class="product-badge" href="#${esc(options.product.id)}">${esc(options.product.title)}</a><span class="detail-label">${esc(options.label||'')}</span></div>`:`<p class="eyebrow">${esc(company.name)}${c.position?`: ${esc(c.position)}`:''}</p>`;
}
function caseMetricsHTML(pairs){
 return pairs.filter(pair=>pair.metrics?.length).map(pair=>`<div class="case-outcome-group">
  ${pair.work?`<p class="case-outcome-work">${esc(pair.work)}</p>`:''}
  <ul class="case-metric-list">${pair.metrics.map(metric=>`<li><span>${esc(metric.label)}</span> <strong>${esc(metric.value)}</strong></li>`).join('')}</ul>
 </div>`).join('');
}
function isOutcome(section){
 return section.title==='핵심 성과'||section.title==='결과/성과';
}
function sectionText(section,c,showHighlights=false){
 const entries=section.paragraphs||section.items||[];
 const render=showHighlights?text=>resultHTML(text,c):esc;
 if(section.paragraphs?.length===1)return `<p>${render(entries[0])}</p>`;
 return entries.length?`<ul>${entries.map(text=>`<li>${render(text)}</li>`).join('')}</ul>`:'';
}
function resultSectionHTML(section,c,heading){
 const pairs=section.outcomePairs||[];
 const metrics=pairs.flatMap(pair=>pair.metrics||[]);
 const metricNotes=metrics.filter(metric=>metric.basis).map(metric=>`${metric.label}: ${metric.basis}`);
 const detailNotes=[...new Set([...metricNotes,...section.notes||[],...section.observation?[section.observation]:[]])];
 const related=section.relatedLink;
 return `<section class="case-results">
  <${heading} class="detail-label-heading">핵심 성과</${heading}>
  ${caseMetricsHTML(pairs)}
  ${sectionText(section,c,true)}
  ${detailNotes.length?`<details class="case-measurement"><summary>측정 기준</summary><ul>${detailNotes.map(note=>`<li>${esc(note)}</li>`).join('')}</ul></details>`:''}
  ${related?`<p class="case-related-link"><a href="${esc(related.href)}">${esc(related.label)} →</a></p>`:''}
 </section>`;
}
function caseTextBlocks(sections,c,heading,meta,results,evidence){
 const followUp=sections.filter(section=>section.title==='출시 후 운영 지표 분석');
 const [first,...later]=sections.filter(section=>!followUp.includes(section));
 const sectionHTML=s=>{
  const title=s.title==='문제 의식 및 목표'?'문제 정의 및 목표':s.title;
  return `<section><${heading} class="detail-label-heading">${esc(title)}</${heading}>${sectionText(s,c)}</section>`;
 };
 return {
  context:`${first?sectionHTML(first):''}${meta}`,
  body:`${later.length?`<div class="case-work">${later.map(sectionHTML).join('')}</div>`:''}
   ${results}${followUp.map(sectionHTML).join('')}${evidence}`
 };
}
function additionalWorkHTML(c){
 const extra=c.additionalWork;
 return extra?`<details class="additional-work" id="${esc(extra.id)}" open><summary>${esc(extra.title)}<span>대출·보험 공통 실행 관리</span></summary>${caseHTML(extra,{scenario:true,id:extra.id+'-content'})}</details>`:'';
}
function caseHTML(c,options={}){
 const detail=options.detail,scenario=options.scenario,tag=detail||scenario?'section':'article';
 const heading=scenario?'h6':detail?'h5':'h4', sectionHeading=scenario?'p':detail?'h6':'h5';
 const cls=scenario?'scenario-case':detail?'project-detail':'project';
 const aliases=(c.anchorAliases||[]).map(id=>`<span class="case-anchor" id="${esc(id)}"></span>`).join('');
 const overview=c.sections[0]?.title==='프로젝트 개요'?c.sections[0]:null;
 const sections=c.sections.filter(s=>s!==overview&&!isOutcome(s));
 const results=c.sections.filter(isOutcome).map(s=>resultSectionHTML(s,c,sectionHeading)).join('');
 const grouped=Boolean(c.parts?.length);
 const hasEvidence=!c.textOnly&&!grouped;
 const hasImages=hasEvidence&&Boolean(casePictures(c).length||c.additionalEvidence?.originals?.length);
 const textEvidence=hasEvidence?caseTextEvidenceHTML(c,hasImages):'';
 const tableBesideCopy=!hasImages&&Boolean(c.planningEvidence);
 const tableBelow=hasImages&&Boolean(c.growthResults||c.evaluationGuide);
 const {context,body}=caseTextBlocks(sections,c,sectionHeading,options.hideMeta?'':metaHTML(c),grouped?'':results,tableBesideCopy||tableBelow?'':textEvidence);
 const layout=hasImages?' case-layout--with-images':tableBesideCopy?' case-layout--comparison':grouped?' case-layout--grouped':'';
 const side=grouped?`<div class="case-copy case-group-results">${results}</div>`:tableBesideCopy?textEvidence:'';
 const copy=hasImages?`<div class="case-copy case-context">${context}</div>${caseGalleryRailHTML(c)}<div class="case-copy">${body}</div>`
  :`<div class="case-copy"><div class="case-context">${context}</div>${body}</div>${side}`;
 return `<${tag} class="${cls} ${c.parts?'grouped-project':''}" id="${esc(options.id||c.id)}">${aliases}
  <header class="project-header">${contextHTML(options,c)}<${heading} class="case-title">${esc(c.title)}</${heading}>
  ${overview?`<div class="case-intro">${sectionText(overview,c)}</div>`:''}</header>
  <div class="case-layout${layout}">${copy}${tableBelow?textEvidence:''}</div>
  ${c.parts?`<div class="grouped-examples">${c.parts.map(part=>caseHTML(part,{scenario:true,hideMeta:true})).join('')}</div>`:''}
  ${additionalWorkHTML(c)}
 </${tag}>`;
}
const projectsByCompany={kakao:PORTFOLIO.kakaoProjects||[],toss:PORTFOLIO.tossProjects||[]};
const directProjectLabels={
 'case-11':'대출 관리',
 'case-23':'플랫폼 연동','case-24':'비용·수익 개선','case-25':'운영 도구',
 'case-26':'관심사 광고','case-27':'입찰 개선','case-28':'행동 데이터 분석',
 'case-29':'광고 오픈마켓'
};
const directProjectsByCompany=Object.fromEntries(companies
 .filter(company=>['삼성증권','NHN DATA','소셜업'].includes(company.name))
 .map(company=>[company.key,cases.filter(item=>item.company===company.key)
  .map(item=>({id:item.id,title:directProjectLabels[item.id]||item.title}))]));
function navigationProjects(key){return projectsByCompany[key]||directProjectsByCompany[key]||[];}
const coreProjects=Object.values(projectsByCompany).flat();
function detailId(p,id){return id===p.id?`${id}-detail`:id;}
function coreProjectHTML(p){
 const company=companies.find(c=>c.key===p.company);
 const summary=p.id==='case-5'?''
  : `<p class="product-status"><strong>${esc(p.outcomes[0].value)}</strong><span>${esc(p.outcomes[0].label)}</span></p>`;
 const role=p.roleItems?.length
  ? `<div class="product-role"><b>담당 역할</b><ul class="product-role-list">${p.roleItems.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></div>`
  : `<p class="product-role"><b>담당 역할</b>${esc(p.role)}</p>`;
 return `<article class="project core-project" id="${esc(p.id)}" data-product-company="${esc(p.company)}"><header class="project-header core-header"><p class="eyebrow">${esc(company.name)}: ${esc(p.position)}</p><h4 class="product-title">${esc(p.title)}</h4><p class="core-intro">${esc(p.intro)}</p>${summary}${role}<nav class="case-index" aria-label="${esc(p.title)} 하위 사례">${p.detailIds.map((id,i)=>`<a href="#${esc(detailId(p,id))}">${esc(p.labels[i])}</a>`).join('')}</nav></header><div class="core-details">${p.detailIds.map((id,i)=>caseHTML(cases.find(c=>c.id===id),{detail:true,label:p.labels[i],product:p,id:detailId(p,id)})).join('')}</div></article>`;
}
function companyProjectsHTML(company){
 const groups=projectsByCompany[company.key]||[];
 if(!groups.length)return cases.filter(c=>c.company===company.key).map(c=>caseHTML(c)).join('');
 return groups.map(coreProjectHTML).join('');
}
document.querySelector('#case-list').innerHTML=companies.map(c=>`<div class="company-group" data-group="${esc(c.key)}" id="company-${esc(c.key)}" tabindex="-1"><header class="company-heading"><div><div class="company-title"><h3>${esc(c.name)}</h3><span>${esc(c.role)}${c.rank?` (${esc(c.rank)})`:''}</span></div><p class="company-period">${esc(c.periodText)} (${esc(c.tenureText)})</p><p>${esc(c.intro)}</p></div></header>${companyProjectsHTML(c)}</div>`).join('');
const portfolioCases=document.getElementById('case-list');
function syncMediaStatus(img){
 const frame=img.closest('.case-image-frame');
 if(!frame||!img.complete)return;
 const failed=img.naturalWidth===0;
 frame.dataset.state=failed?'error':'ready';
 if(failed)frame.querySelector('.case-image-status').textContent='자료를 불러오지 못함';
}
portfolioCases.addEventListener('load',e=>syncMediaStatus(e.target),true);
portfolioCases.addEventListener('error',e=>syncMediaStatus(e.target),true);
portfolioCases.querySelectorAll('.case-image-frame img').forEach(syncMediaStatus);
if('IntersectionObserver' in window){
 const nearbyMedia=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   entry.target.loading='eager';
   nearbyMedia.unobserve(entry.target);
  }
 },{rootMargin:'640px 0px'});
 portfolioCases.querySelectorAll('.case-image-frame img').forEach(img=>nearbyMedia.observe(img));
}
function loadLeadingEvidence(target){
 const ownGallery=target.querySelector(':scope > .case-layout > .case-gallery-rail');
 const images=ownGallery?.querySelectorAll('.case-image-frame img')||Array.from(target.querySelectorAll('.case-image-frame img')).slice(0,3);
 images.forEach((img,index)=>{
  if(!img.complete){
   if(index===0)img.fetchPriority='high';
   img.loading='eager';
  }
 });
}
const productNav=document.querySelector('#product-links');
let locationKey='';
function updateScrollOffset(){
 const topbar=document.querySelector('.topbar');
 const nav=document.querySelector('.project-nav');
 document.documentElement.style.setProperty('--topbar-height',`${topbar.offsetHeight}px`);
 document.documentElement.style.setProperty('--portfolio-scroll-offset',`${topbar.offsetHeight+nav.offsetHeight+14}px`);
}
function selectCompany(key,productId){
 filters.querySelectorAll('[data-company]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.company===key)));
 const groups=navigationProjects(key),nextKey=`${key}:${productId||''}`;
 if(nextKey!==locationKey){
  productNav.hidden=!groups.length;
  productNav.innerHTML=groups.map(p=>`<a href="#${esc(p.id)}"${p.id===productId?' aria-current="location"':''}>${esc(p.title)}</a>`).join('');
  if(groups.length)productNav.setAttribute('aria-label',`${companies.find(c=>c.key===key).name} 제품 위치로 이동`);
  locationKey=nextKey;updateScrollOffset();
 }
}
function revealContainers(target){
 let node=target;
 while(node){if(node.tagName==='DETAILS')node.open=true;node=node.parentElement;}
}
function focusSection(id,behavior='instant'){
 const target=document.getElementById(id);if(!target)return;
 revealContainers(target);loadLeadingEvidence(target);target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':behavior,block:'start'});
}
function revealHash(options={}){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 let target=document.getElementById(id);if(!target)return;
 if(target.classList.contains('case-anchor'))target=target.closest('.project-detail,.scenario-case')||target;
 revealContainers(target);
 const company=target.closest('.company-group'),product=target.closest('.core-project')||target.closest('.project');
 selectCompany(company?.dataset.group||'all',product?.id);focusSection(target.id,options.behavior||'instant');
}
filters.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const key=b.dataset.company;selectCompany(key);const id=key==='all'?'projects':`company-${key}`;history.replaceState(null,'',`#${id}`);focusSection(id);});
window.addEventListener('hashchange',revealHash);
let trackingFrame=0;
function trackLocation(){
 trackingFrame=0;const nav=document.querySelector('.project-nav'),cursor=nav.getBoundingClientRect().bottom+22;
 if(!document.querySelector('#all-projects').open){selectCompany('all');return;}
 const company=[...document.querySelectorAll('.company-group')].find(el=>{const r=el.getBoundingClientRect();return r.top<=cursor+80&&r.bottom>cursor;});
 if(!company){selectCompany('all');return;}
 const product=[...company.querySelectorAll(projectsByCompany[company.dataset.group]?.length?'.core-project':'.project')].find(el=>{const r=el.getBoundingClientRect();return r.top<=cursor&&r.bottom>cursor;});
 selectCompany(company.dataset.group,product?.id);
}
window.addEventListener('scroll',()=>{if(!trackingFrame)trackingFrame=requestAnimationFrame(trackLocation);},{passive:true});
const navResize=new ResizeObserver(updateScrollOffset);
navResize.observe(document.querySelector('.project-nav'));
navResize.observe(document.querySelector('.topbar'));
selectCompany('all');if(location.hash)requestAnimationFrame(()=>revealHash({behavior:'instant'}));
const dialog=document.querySelector('#viewer');
const viewerImg=document.querySelector('#viewer-image');
const viewerBody=dialog.querySelector('.viewer-body');
const viewerSize=document.querySelector('#viewer-size');
const viewerFocus=document.querySelector('#viewer-focus');
const viewerFrame=document.querySelector('#viewer-frame');
const viewerNavigation=document.querySelector('#viewer-navigation');
const viewerPrevious=document.querySelector('#viewer-previous');
const viewerNext=document.querySelector('#viewer-next');
const viewerPosition=document.querySelector('#viewer-position');
let lastTrigger;
let lastScroll={left:0,top:0};
let viewerImages=[];
let viewerIndex=0;

function setViewerMode(mode){
 viewerBody.classList.toggle('is-original-size',mode==='original');
 viewerFrame.classList.toggle('is-focus-region',mode==='focus');
 viewerSize.setAttribute('aria-pressed',String(mode==='original'));
 viewerFocus.setAttribute('aria-pressed',String(mode==='focus'));
 viewerBody.scrollTop=0;
 viewerBody.scrollLeft=0;
}
function showViewerImage(index){
 const button=viewerImages[index];
 if(!button)return;
 viewerIndex=index;
 viewerImg.src=button.dataset.image;
 viewerImg.alt=button.dataset.title;
 document.querySelector('#viewer-title').textContent=button.dataset.title;
 document.querySelector('#original-link').href=button.dataset.image;
 viewerFocus.hidden=!button.dataset.focusStyle;
 viewerFocus.textContent=button.dataset.focusLabel||'';
 viewerFrame.style.cssText=button.dataset.focusStyle||'';
 viewerPrevious.disabled=index===0;
 viewerNext.disabled=index===viewerImages.length-1;
 viewerPosition.textContent=`${index+1} / ${viewerImages.length}`;
 setViewerMode('fit');
}
portfolioCases.addEventListener('click',e=>{
 const button=e.target.closest('[data-image]');
 if(!button)return;
 lastTrigger=button;
 lastScroll={left:window.scrollX,top:window.scrollY};
 viewerImages=[...button.closest('.case-layout').querySelectorAll('[data-image]')];
 viewerNavigation.hidden=viewerImages.length<2;
 showViewerImage(viewerImages.indexOf(button));
 dialog.showModal();
 document.body.style.overflow='hidden';
});
viewerPrevious.addEventListener('click',()=>showViewerImage(viewerIndex-1));
viewerNext.addEventListener('click',()=>showViewerImage(viewerIndex+1));
viewerSize.addEventListener('click',()=>setViewerMode(viewerSize.getAttribute('aria-pressed')==='true'?'fit':'original'));
viewerFocus.addEventListener('click',()=>setViewerMode(viewerFocus.getAttribute('aria-pressed')==='true'?'fit':'focus'));
document.querySelector('#close-viewer').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
});
dialog.addEventListener('close',()=>{
 document.body.style.overflow='';
 lastTrigger?.focus({preventScroll:true});
 window.scrollTo({...lastScroll,behavior:'instant'});
});
