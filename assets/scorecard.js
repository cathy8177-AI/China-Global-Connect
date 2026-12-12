(()=>{'use strict';
const dimensions=[
 {key:'identity',label:'Legal identity & public registration',weight:20,check:'Validate official registry details, contracting entity and independent public evidence.'},
 {key:'fit',label:'Business and market fit',weight:25,check:'Confirm publicly documented product/service fit and relevant market experience.'},
 {key:'decision',label:'Decision-making structure',weight:15,check:'Clarify authorized decision-maker roles and signing authority.'},
 {key:'delivery',label:'Evidence of delivery capacity',weight:20,check:'Request evidence of relevant operations, insurance, safety processes and references.'},
 {key:'complement',label:'Complementary resources',weight:20,check:'Test the intended mutual value and resource commitments.'}
];
const $=id=>document.getElementById(id);
const fields=$('scorefields');
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
fields.innerHTML=dimensions.map(d=>`<fieldset class="scoreitem" style="border:0"><legend style="font-weight:700;font-size:13px">${esc(d.label)} · ${d.weight}%</legend><small>${esc(d.check)}</small><div class="scale"><label><input type="radio" name="${d.key}" value="" checked> Not assessed</label>${[0,1,2,3,4,5].map(n=>`<label><input type="radio" name="${d.key}" value="${n}"> ${n}</label>`).join('')}</div></fieldset>`).join('');
let latest='';
function current(){return dimensions.map(d=>{const checked=document.querySelector(`input[name="${d.key}"]:checked`);return {...d,rating:checked&&checked.value!==''?Number(checked.value):null};});}
function update(){let dims=current(),filled=dims.filter(x=>x.rating!==null).length,total=dims.reduce((sum,d)=>sum+(d.rating===null?0:d.weight*d.rating/5),0),unknown=dims.filter(x=>x.rating===null),weak=dims.filter(x=>x.rating!==null&&x.rating<3),issues=[...unknown.map(x=>`Not assessed: ${x.label}. ${x.check}`),...weak.map(x=>`Evidence gap: ${x.label} (${x.rating}/5). ${x.check}`)];
const all=filled===5;
$('scorevalue').textContent=all?`${Math.round(total)} / 100`:`— / 100`;
$('scoretext').textContent=!all?`${filled} of 5 dimensions assessed. Missing assessments cannot count toward a total.`:total>=80?'High-priority candidate for further verification — not certified.':total>=60?'Evidence review should continue before prioritization.':'Low screening priority on this heuristic scale. Verify the underlying evidence.';
$('scoregaps').innerHTML=issues.length?'<ul>'+issues.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'<p>All five dimensions have ratings of at least 3/5. This is not due diligence approval. Independently verify registrations, financial terms, insurance and performance claims.</p>';
const g=id=>$(id).value.trim();latest=`# Partner Screening · Local Research Draft\nOrganization: ${g('org')||'Not entered'}\nJurisdiction: ${g('country')||'Not entered'}\nOrganization type: ${g('kind')||'Not entered'}\nEvidence review date: ${g('evidenceDate')||'Not entered'}\nSource URL: ${g('evidenceUrl')||'Not entered'}\n${dims.map(d=>`${d.label}: ${d.rating===null?'NOT ASSESSED':d.rating+'/5'} (weight ${d.weight}%)`).join('\n')}\nOverall: ${all?Math.round(total)+'/100':'INCOMPLETE — no total'}\nReview: ${$('scoretext').textContent}\nEvidence questions:\n${issues.length?issues.map(x=>'- '+x).join('\n'):'- Independently verify legal identity, contract signatory, delivery evidence and commercial terms.'}\nNotes: ${g('notes')||'None'}\n\nNot a certification, credit rating, or legal due diligence opinion.`;
}
fields.addEventListener('change',update);
['org','country','kind','evidenceDate','evidenceUrl','notes'].forEach(k=>$(k).addEventListener('input',update));
$('scoreCalculate').addEventListener('click',update);
$('scoreReset').addEventListener('click',()=>{document.querySelectorAll('#scorefields input[type=radio]').forEach(x=>x.checked=x.value==='');['org','country','evidenceDate','evidenceUrl','notes'].forEach(k=>$(k).value='');$('kind').value='';update();});
$('scoreCopy').addEventListener('click',async()=>{update();let b=$('scoreCopy');try{await navigator.clipboard.writeText(latest);b.textContent='Copied ✓';}catch(e){let ta=document.createElement('textarea');ta.value=latest;document.body.append(ta);ta.select();document.execCommand('copy');ta.remove();b.textContent='Copied ✓';}});
update();
})();
