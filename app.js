import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.95.0';
import {SUPABASE_URL,SUPABASE_KEY,ITEM_VERSION} from './config.js';
const sb=createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
const app=document.getElementById('app'),opts=[105,120,135,180,240],circles=['①','②','③','④','⑤'];
let step=0,role=null,choice=null,busy=false;
function progress(n){return '<div class="steps">'+['참여자 선택','문항 풀이','해설 확인','피드백'].map((s,i)=>'<div class="step '+(i<=n?'active':'')+'">'+s+'</div>').join('')+'</div>'}
function show(){
if(step===0)app.innerHTML='<section class="hero"><div class="eyebrow">NUMERACY · PILOT STUDY</div><h1>수리력 진단평가<br>문항 예비검사</h1><p class="muted">더 좋은 수리력 진단 문항을 개발하기 위해<br>교사와 학생 여러분의 의견을 듣습니다.</p><p>중등 수리 · 모양과 측정</p></section><section class="panel"><h2>참여 안내</h2><p>개발 중인 문항의 적절성과 완성도를 확인하기 위한 예비검사입니다. 성적이나 교사 평가에 반영되지 않습니다.</p><p class="sub">약 3~5분 · 문항 1개 · 익명 참여</p><p class="sub">참여자 구분, 선택 답안, 난이도, 자유 의견, 제출 시각을 문항 개선 목적으로 저장합니다. 이름·학교·학번·연락처 등 개인정보를 입력하지 마세요. 제출된 응답은 등록된 개발자만 조회할 수 있습니다. 제출 전 언제든 참여를 중단할 수 있습니다.</p><label><input type="checkbox" id="agree" style="width:auto"> 위 내용을 읽고 응답 수집에 동의합니다.</label><button id="start" class="primary" disabled>참여하기 →</button></section>';
if(step===1)app.innerHTML=progress(0)+'<section class="panel"><h2>참여자 유형을 선택해 주세요.</h2><p class="muted">응답 분석을 위한 구분입니다.</p><div class="roles"><button class="role '+(role==='teacher'?'active':'')+'" data-role="teacher">교사<small>문항의 교육적 적절성 검토</small></button><button class="role '+(role==='student'?'active':'')+'" data-role="student">학생<small>문항 풀이 및 이해도 의견</small></button></div><button id="question" class="primary" '+(role?'':'disabled')+'>문항 풀기 →</button></section>';
if(step===2)app.innerHTML=progress(1)+'<section class="panel"><p class="sub">문항 1 / 1 · '+(role==='teacher'?'교사':'학생')+'</p><h2>로봇청소기의 장애물 탐지 모드</h2><p>로봇청소기는 레이저 센서를 이용하여 주변 장애물의 위치를 파악한다. 다음은 개발 중인 로봇청소기의 두 가지 탐지 모드에서 탐지할 수 있는 영역을 단순화하여 나타낸 것이다.</p><img class="question-figure" src="diagram.svg" alt="탐지 모드 A: 탐지 거리 4m, 탐지 각도 120도. 탐지 모드 B: 탐지 거리 3m, 탐지 각도 240도. 두 부채꼴은 동일한 축척으로 그려졌다."><p class="figure-cap">색칠한 부분은 각 모드의 탐지 영역이다. (동일한 축척)</p><p>개발자는 같은 넓이의 영역에서 탐지 거리와 탐지 각도의 조합에 따라 장애물 탐지 결과가 어떻게 달라지는지 알아보고자 한다.</p><p>탐지 모드 A는 탐지 거리를 유지한 채 탐지 각도를 조절할 수 있다.</p><p class="question-stem">두 탐지 영역의 넓이가 같아지려면 탐지 모드 A의 탐지 각도를 얼마로 설정해야 하는가?</p>'+opts.map((v,i)=>'<button class="option '+(choice===i?'active':'')+'" data-choice="'+i+'">'+circles[i]+'　'+v+'°</button>').join('')+'<button id="check" class="primary" '+(choice===null?'disabled':'')+'>답안 확정 및 해설 보기</button><p class="sub center">제출 후 답안을 변경할 수 없습니다.</p></section>';
if(step===3)app.innerHTML=progress(2)+'<section class="panel"><div class="result '+(choice===2?'':'wrong')+'"><strong>'+(choice===2?'정답입니다!':'정답을 확인해 보세요.')+'</strong><p>선택한 답안: '+circles[choice]+' '+opts[choice]+'°<br>정답: ③ 135°</p></div><h2 style="margin-top:25px">정답 및 해설</h2><p>탐지 모드 B는 반지름이 3m이고 중심각이 240°인 부채꼴이므로 넓이는</p><div class="formula">3² × π × 240/360 = 6π (m²)</div><p>탐지 모드 A는 반지름 4m를 유지한다. 이때 원 전체의 넓이는 16π m²이므로 탐지 영역의 필요한 비율은</p><div class="formula">6π / 16π = 3/8</div><p>따라서 필요한 탐지 각도는</p><div class="formula"><b>360° × 3/8 = 135°</b></div><p>135°로 설정하면 두 탐지 영역의 넓이가 같다.</p><button id="tofeedback" class="primary">문항에 대한 피드백 작성 →</button></section>';
if(step===4)app.innerHTML=progress(3)+'<section class="panel"><h2>문항에 대한 피드백</h2><p class="muted">문항 개선에 활용할 의견을 들려주세요.</p><label for="difficulty">체감 난이도 (선택)</label><select id="difficulty"><option value="">선택하지 않음</option><option value="very_easy">매우 쉬움</option><option value="easy">쉬움</option><option value="normal">보통</option><option value="hard">어려움</option><option value="very_hard">매우 어려움</option></select><label for="feedback">자유 의견 (선택)</label><p class="muted">'+(role==='teacher'?'교육과정 적합성, 실생활 맥락, 문항의 명확성, 오답 설계 및 그림에 관한 의견을 남겨 주세요.':'문제나 그림 중 어려웠던 부분, 헷갈렸던 선택지 및 개선할 점을 적어 주세요.')+'</p><textarea maxlength="3000" id="feedback" placeholder="의견을 자유롭게 작성해 주세요."></textarea><p class="sub">이름·학교·학번·전화번호는 작성하지 마세요.</p><div class="status" id="status" role="status"></div><button id="submit" class="primary">최종 제출하기</button></section>';
if(step===5)app.innerHTML='<section class="panel center" style="padding:48px 20px"><h2>응답이 제출되었습니다.</h2><p>예비검사에 참여해 주셔서 감사합니다.</p><p class="muted">제출된 응답은 개발자 전용 화면에서만 확인할 수 있습니다.</p><button id="restart" class="primary">처음으로 돌아가기</button></section>';
}
app.addEventListener('change',e=>{if(e.target.id==='agree')document.getElementById('start').disabled=!e.target.checked});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
if(b.id==='start'){step=1;show();return}
if(b.dataset.role){role=b.dataset.role;show();return}
if(b.id==='question'){step=2;show();return}
if(b.dataset.choice!==undefined){choice=Number(b.dataset.choice);show();return}
if(b.id==='check'){step=3;show();return}
if(b.id==='tofeedback'){step=4;show();return}
if(b.id==='restart'){role=null;choice=null;step=0;show();return}
if(b.id==='submit'&&!busy){busy=true;b.disabled=true;const status=document.getElementById('status');status.textContent='제출 중…';
try{
const {error}=await sb.from('numeracy_responses').insert({participant_type:role,selected_option:choice+1,difficulty:document.getElementById('difficulty').value||null,feedback:document.getElementById('feedback').value.trim(),item_version:ITEM_VERSION});
if(error)throw error;
step=5;show();
}catch(err){status.textContent='제출에 실패했습니다. 연결을 확인한 후 다시 시도해 주세요. ('+(err.message||'오류')+')';status.className='status error';b.disabled=false}
finally{busy=false}
}});
show();