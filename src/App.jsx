import React, { useMemo, useState } from 'react'
import { Search, CalendarDays, UserRound, ChevronRight, MapPin, Clock3, Users, CheckCircle2, Upload, MessageSquare, ClipboardCheck, RotateCcw, Bell, ArrowLeft, ExternalLink, CreditCard, ShieldCheck, Menu, X } from 'lucide-react'

const initialClasses = [
  { id:'c1', academy:'한빛수학 교습소', teacher:'김한빛', name:'예비고1 개념반 A', grade:'예비 고1', level:'기초', unit:'다항식', days:'화·목', time:'저녁 19:00', fee:250000, capacity:8, enrolled:5, room:'1관', link:'', status:'모집 중', costText:'4주 25만원, 전체 50만원' },
  { id:'c2', academy:'대구미래학원', teacher:'박서연', name:'예비고1 기본반', grade:'예비 고1', level:'기본', unit:'다항식', days:'월·수', time:'저녁 18:30', fee:250000, capacity:7, enrolled:6, room:'2관', link:'https://meet.example.com/future-math', status:'소수 가능', costText:'4주 25만원, 전체 50만원' },
  { id:'c3', academy:'서안수학 교습소', teacher:'이서안', name:'수학Ⅰ 선행반', grade:'예비 고1', level:'심화', unit:'지수와 로그', days:'토', time:'오후 14:00', fee:280000, capacity:6, enrolled:6, room:'본관', link:'', status:'대기 접수', costText:'월 수강료 28만원' },
  { id:'c4', academy:'한빛수학 교습소', teacher:'정민호', name:'개념 복습반', grade:'중3', level:'기초', unit:'이차방정식', days:'화·토', time:'저녁 20:00', fee:220000, capacity:8, enrolled:3, room:'2관', link:'', status:'모집 중', costText:'4주 22만원' },
  { id:'c5', academy:'대구미래학원', teacher:'박서연', name:'고1 유형 완성반', grade:'예비 고1', level:'보통', unit:'연립방정식', days:'수·금', time:'저녁 19:30', fee:260000, capacity:6, enrolled:4, room:'3관', link:'https://meet.example.com/type-complete', status:'모집 중', costText:'월 수강료 26만원' },
  { id:'c6', academy:'서안수학 교습소', teacher:'이서안', name:'주말 집중반', grade:'중3·예비 고1', level:'보통', unit:'다항식과 인수분해', days:'토', time:'오전 10:00', fee:240000, capacity:8, enrolled:7, room:'본관', link:'', status:'소수 가능', costText:'월 수강료 24만원' }
]

const seed = {
  classes: initialClasses,
  consultations: [
    { id:'q1', studentId:'s1', student:'윤서준', grade:'예비 고1', unit:'중3 다항식', difficulty:'인수분해가 헷갈림', time:'화·목 저녁', classId:'c1', status:'체험 예정', payment:'미확인', memo:'기초 개념 확인 후 배정 검토', trial:'2026-12-15 19:00', updated:'2026-12-09 10:30' },
    { id:'q2', studentId:'s2', student:'한지민', grade:'예비 고1', unit:'중3 이차방정식', difficulty:'식 세우기', time:'월·수 저녁', classId:'c2', status:'신청 접수', payment:'미확인', memo:'', trial:'', updated:'2026-12-09 09:10' }
  ],
  assignments:[
    { id:'a1', studentId:'s1', classId:'c1', title:'다항식 곱셈 12문항', due:'2026-12-11', submitted:'2026-12-09 08:40', file:'다항식_풀이.pdf', feedback:'식 전개 과정은 확인했습니다. 다음 문항의 공통 인수 묶기를 다시 보세요.', status:'피드백 완료' }
  ],
  questions:[
    { id:'k1', studentId:'s1', classId:'c1', text:'괄호를 풀 때 부호가 헷갈립니다.', answer:'공식 적용 전에 각각의 부호를 먼저 한 줄로 적어보세요.', confirmed:false, created:'2026-12-09 11:20' }
  ],
  newsletters:[
    { id:'n1', studentId:'s1', classId:'c1', title:'12월 1주차 수업 안내', attendance:'출석 2회', progress:'다항식 곱셈·항등식 개념 학습', homework:'과제 제출 완료 · 피드백 공개', question:'질문 1건 답변 완료', next:'다음 주 인수분해 개념 시작', status:'공개', updated:'2026-12-09 12:00' }
  ]
}

function loadData(){
  try { return JSON.parse(localStorage.getItem('classdock-demo')) || seed } catch { return seed }
}

export default function App(){
  const [data,setData]=useState(loadData)
  const [role,setRole]=useState('student')
  const [view,setView]=useState('home')
  const [selectedClass,setSelectedClass]=useState(initialClasses[0])
  const [filters,setFilters]=useState({grade:'전체',level:'전체',unit:'',days:'전체',fee:'전체',q:''})
  const [toast,setToast]=useState('')
  const [mobileMenu,setMobileMenu]=useState(false)

  const persist=(next)=>{ setData(next); localStorage.setItem('classdock-demo',JSON.stringify(next)) }
  const notify=(text)=>{ setToast(text); setTimeout(()=>setToast(''),3200) }
  const go=(next)=>{ setView(next); setMobileMenu(false); window.scrollTo({top:0,behavior:'smooth'}) }
  const currentStudent='s1'

  const filtered=useMemo(()=>data.classes.filter(c=>
    (filters.grade==='전체'||c.grade.includes(filters.grade)) &&
    (filters.level==='전체'||c.level===filters.level) &&
    (filters.days==='전체'||c.days.includes(filters.days)) &&
    (filters.unit===''||c.unit.includes(filters.unit)) &&
    (filters.fee==='전체'||(filters.fee==='25만원 이하' ? c.fee<=250000 : c.fee>250000)) &&
    (!filters.q||(c.academy+c.name+c.unit).toLower.includes(filters.q.toLower()))
  ),[data.classes,filters])

  const navRole=(name,key)=> <button className={`role-btn ${role===key?'active':''}`} onClick={()=>{setRole(key);go(key==='teacher'?'teacher':key==='guardian'?'guardian':'student')}}>{name}</button>

  return <div className="app">
    <header className="topbar">
      <button className="brand" onClick={()=>go('home')} aria-label="클래스독 홈"><span className="brandmark">C</span><span>클래스독</span></button>
      <nav className="mainnav" aria-label="주요 메뉴">
        <button onClick={()=>go('search')}>반 찾기</button>
        <button onClick={()=>go('student')}>학습 공간</button>
        <button onClick={()=>go('teacher')}>학원 운영</button>
      </nav>
      <div className="demo-switch">
        <span className="demo-badge">데모 체험</span>
        <div className="role-menu">
          {navRole('학생','student')}{navRole('보호자','guardian')}{navRole('교사·원장','teacher')}
        </div>
      </div>
      <button className="mobile-menu" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="메뉴 열기">{mobileMenu?<X/>:<Menu/>}</button>
    </header>
    {mobileMenu&&<div className="mobile-nav"><button onClick={()=>go('search')}>반 찾기</button><button onClick={()=>go('student')}>학습 공간</button><button onClick={()=>go('teacher')}>학원 운영</button></div>}

    <main>
      {view==='home'&&<Home go={go} classes={data.classes.slice(0,3)} openClass={(c)=>{setSelectedClass(c);go('detail')}} />}
      {view==='search'&&<SearchView filters={filters} setFilters={setFilters} filtered={filtered} openClass={(c)=>{setSelectedClass(c);go('detail')}} />}
      {view==='detail'&&<DetailView cls={selectedClass} go={go} />}
      {view==='counseling'&&<Counseling cls={selectedClass} data={data} persist={persist} notify={notify} go={go} />}
      {view==='student'&&<StudentView data={data} go={go} selected={selectedClass} notify={notify} persist={persist} />}
      {view==='teacher'&&<TeacherView data={data} persist={persist} notify={notify} />}
      {view==='guardian'&&<GuardianView data={data} studentId={currentStudent} />}
    </main>

    {toast&&<div className="toast" role="status"><CheckCircle2/> {toast}</div>}
  </div>
}

function Home({go,classes,openClass}){
  return <>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">예비 고1 수학 정규반 시범 운영</div>
        <h1>나에게 맞는 학원 정규반,<br/>이제 집에서.</h1>
        <p>수준과 진도, 가능한 시간에 맞는 반을 찾고<br/>같은 선생님에게 꾸준히 배우세요.</p>
        <div className="hero-actions"><button className="primary" onClick={()=>go('search')}>나에게 맞는 반 찾기 <ChevronRight/></button><button className="secondary" onClick={()=>go('teacher')}>학원 운영 화면 체험</button></div>
      </div>
      <div className="process" aria-label="수강 과정">
        <div><span>01</span><strong>반 찾기</strong></div><i/><div><span>02</span><strong>상담·체험</strong></div><i/><div><span>03</span><strong>등록</strong></div><i/><div><span>04</span><strong>수업 참여</strong></div>
      </div>
    </section>
    <section className="section">
      <div className="section-head"><div><div className="eyebrow">시범 운영 반</div><h2>조건에 맞는 정규반을 확인하세요</h2></div><button className="text-btn" onClick={()=>go('search')}>전체 반 보기 <ChevronRight/></button></div>
      <div className="class-grid">{classes.map(c=><ClassCard key={c.id} cls={c} onOpen={()=>openClass(c)}/>)}</div>
      <p className="demo-note"><ShieldCheck/> 모든 학원·반·학생은 시연 데이터입니다. 실제 제휴나 확정 수강 조건을 나타내지 않습니다.</p>
    </section>
  </>
}

function ClassCard({cls,onOpen}){
  return <article className="class-card"><div className="card-top"><span className="status"><span/> {cls.status}</span><span className="grade">{cls.grade}</span></div><h3>{cls.name}</h3><p className="academy">{cls.academy} · {cls.teacher} 선생님</p><div className="card-detail"><div><strong>배우는 단원</strong><span>{cls.unit} 개념부터</span></div><div><strong>수업 시간</strong><span>{cls.days} {cls.time}</span></div><div><strong>정원</strong><span>{cls.enrolled}/{cls.capacity}명</span></div><div><strong>수강료</strong><span>{cls.fee/10000}만원</span></div></div><button onClick={onOpen}>반 자세히 보기 <ChevronRight/></button></article>
}

function SearchView({filters,setFilters,filtered,openClass}){
  const reset=()=>setFilters({grade:'전체',level:'전체',unit:'',days:'전체',fee:'전체',q:''})
  const set=(k,v)=>setFilters({...filters,[k]:v})
  return <section className="section search-page"><div className="section-head"><div><div className="eyebrow">반 찾기</div><h2>학년과 시간에 맞는 반을 찾아보세요</h2></div></div>
    <div className="search-layout"><aside className="filters"><div className="filter-title"><h3>검색 조건</h3><button onClick={reset}>초기화</button></div><label>학원명·반명·단원 검색<input value={filters.q} onChange={e=>set('q',e.target.value)} placeholder="예: 다항식, 한빛수학"/></label><label>학년<select value={filters.grade} onChange={e=>set('grade',e.target.value)}><option>전체</option><option>예비 고1</option><option>중3</option></select></label><label>현재 학습 수준<select value={filters.level} onChange={e=>set('level',e.target.value)}><option>전체</option><option>기초</option><option>보통</option><option>심화</option></select></label><label>시작 단원<input value={filters.unit} onChange={e=>set('unit',e.target.value)} placeholder="예: 다항식"/></label><label>가능 요일<select value={filters.days} onChange={e=>set('days',e.target.value)}><option>전체</option><option>월</option><option>화</option><option>수</option><option>목</option><option>금</option><option>토</option></select></label><label>수강료<select value={filters.fee} onChange={e=>set('fee',e.target.value)}><option>전체</option><option>25만원 이하</option><option>25만원 초과</option></select></label></aside>
    <div className="results"><div className="result-count"><strong>{filtered.length}개 반</strong><span>검색 조건과 일치하는 시범 운영 반</span></div>{filtered.length?filtered.map(c=><article className="result-card" key={c.id}><div><span className="status"><span/> {c.status}</span><h3>{c.name}</h3><p>{c.academy} · {c.teacher} 선생님</p></div><div className="result-info"><span><b>{c.grade}</b> 대상</span><span><b>{c.unit}</b>부터 시작</span><span><b>{c.days} {c.time}</b></span><span><b>{c.fee/10000}만원</b> · 정원 {c.capacity}명</span></div><button onClick={()=>openClass(c)}>상세 보기</button></article>):<div className="empty"><Search/><h3>조건에 맞는 반이 없습니다</h3><p>필터를 조금 넓혀보거나 희망 조건을 남겨주세요.</p><button className="secondary" onClick={reset}>필터 조정하기</button><button className="text-btn">희망 조건 남기기</button></div>}</div></div>
  </section>
}

function DetailView({cls,go}){
  return <section className="detail-page"><button className="back" onClick={()=>go('search')}><ArrowLeft/> 반 목록</button><div className="detail-layout"><div className="detail-main"><span className="status"><span/> {cls.status}</span><h1>{cls.name}</h1><p className="detail-academy">{cls.academy} · 담당 {cls.teacher} 선생님</p><section className="detail-section"><h2>학원 및 담당 교사</h2><p>{cls.academy}은 소규모 정규반을 운영하며, 담당 교사가 개념 설명부터 과제 피드백까지 지도합니다.</p></section><section className="detail-section"><h2>수업 대상과 시작 단원</h2><div className="info-grid"><div><b>대상</b><span>{cls.grade} · {cls.level} 수준</span></div><div><b>필요한 선행 학습</b><span>중학교 기본 연산과 상담 시 확인</span></div><div><b>시작 단원</b><span>{cls.unit}</span></div></div></section><section className="detail-section"><h2>8주 진도표</h2><div className="timeline">{['개념 진입','기본 유형','개념 정리','유형 연습','단원 응용','오답 정리','종합 문제','최종 점검'].map((x,i)=><span key={x}><b>{i+1}주</b>{x}</span>)}</div></section><section className="detail-section"><h2>수업 방식과 준비</h2><p>주 2회 90분 온라인 정규 수업. 교사가 공지한 외부 화상 링크를 사용하며, 노트와 연필, 화상 수업이 가능한 기기가 필요합니다.</p></section></div><aside className="detail-aside"><h3>수업 조건</h3><dl><div><dt>일정</dt><dd>{cls.days} · {cls.time}</dd></div><div><dt>정원</dt><dd>{cls.enrolled}/{cls.capacity}명</dd></div><div><dt>개강 예정</dt><dd>상담 시 안내</dd></div><div><dt>수강료</dt><dd>{cls.costText}</dd></div><div><dt>교재비</dt><dd>상담 시 안내</dd></div><div><dt>과정 비용</dt><dd>{cls.costText}</dd></div><div><dt>녹화 복습</dt><dd>제공이 확인된 수업에만 안내</dd></div></dl><button className="primary wide" onClick={()=>go('counseling')}>상담·체험 신청</button><p className="fee-note">수강료 계약과 수납 확인은 학원에서 담당합니다.</p></aside></div></section>
}

function Counseling({cls,data,persist,notify,go}){
  const [form,setForm]=useState({grade:'예비 고1',unit:'',difficulty:'',time:'화·목 저녁',classId:cls.id,contact:''})
  const [submitted,setSubmitted]=useState(null)
  const set=(k,v)=>setForm({...form,[k]:v})
  const submit=(e)=>{e.preventDefault(); if(!form.unit.trim()||!form.difficulty.trim()||!form.contact.trim()){notify('필수 항목을 모두 입력해 주세요.');return}; if(!/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/.test(form.contact.replace(/[^0-9]/g,''))&&form.contact!=='demo'){notify('연락처 형식을 확인해 주세요. 데모에서는 demo를 입력할 수 있습니다.');return}; const target=data.classes.find(c=>c.id===form.classId); if(target.enrolled>=target.capacity){notify('해당 반은 정원이 마감되었습니다. 다른 반을 선택해 주세요.');return}; const same=data.consultations.find(q=>q.studentId==='s1'&&q.classId===form.classId&&q.status!=='배정 완료'&&q.status!=='취소'); if(same){notify('이미 해당 반에 상담 신청이 있습니다. 신청 상태를 확인해 주세요.');return}; const item={id:'q'+Date.now(),studentId:'s1',student:'윤서준',grade:form.grade,unit:form.unit,difficulty:form.difficulty,time:form.time,classId:form.classId,status:'신청 접수',payment:'미확인',memo:'',trial:'',updated:new Date().toLocaleString('ko-KR')}; persist({...data,consultations:[...data.consultations,item]}); setSubmitted(item); notify('상담 신청을 접수했습니다.') }
  return <section className="form-page">{submitted?<div className="success-state"><div className="success-icon"><CheckCircle2/></div><h1>상담 신청이 접수되었습니다</h1><p>신청만으로 수강이 완료되지는 않습니다. 학원의 확인과 체험 안내를 기다려 주세요.</p><div className="status-track"><span className="done">신청 접수</span><span>상담 중</span><span>체험 예정</span><span>체험 완료</span><span>배정 완료</span></div><div className="submit-summary"><div><b>희망 반</b><span>{data.classes.find(c=>c.id===submitted.classId)?.name}</span></div><div><b>현재 상태</b><span>{submitted.status}</span></div><div><b>결제 상태</b><span>{submitted.payment}</span></div></div><button className="primary" onClick={()=>go('student')}>학생 학습 공간 보기</button></div>:<><div className="form-head"><div className="eyebrow">상담 신청</div><h1>희망 반 상담을 신청하세요</h1><p>{cls.academy} · {cls.name}</p></div><form className="counseling-form" onSubmit={submit}><div className="form-grid"><label>학년 *<select value={form.grade} onChange={e=>set('grade',e.target.value)}><option>예비 고1</option><option>중3</option><option>고1</option></select></label><label>최근 배운 단원 *<input value={form.unit} onChange={e=>set('unit',e.target.value)} placeholder="예: 중3 다항식"/></label><label className="full">어려운 부분 *<textarea value={form.difficulty} onChange={e=>set('difficulty',e.target.value)} placeholder="예: 인수분해 공식 적용이 헷갈립니다."/></label><label>가능한 시간 *<select value={form.time} onChange={e=>set('time',e.target.value)}><option>화·목 저녁</option><option>월·수 저녁</option><option>주말 오전</option><option>주말 오후</option></select></label><label>희망 반 *<select value={form.classId} onChange={e=>set('classId',e.target.value)}>{data.classes.map(c=><option value={c.id} key={c.id}>{c.academy} · {c.name}</option>)}</select></label><label className="full">연락처 *<input value={form.contact} onChange={e=>set('contact',e.target.value)} placeholder="데모: demo 또는 가상 전화번호 입력"/><small>데모에서는 실제 개인정보를 입력하지 마세요.</small></label></div><div className="form-actions"><button type="button" className="secondary" onClick={()=>go('detail')}>반 정보로 돌아가기</button><button type="submit" className="primary">신청 접수하기</button></div></form></>}</section>
}

function StudentView({data,go,selected,notify,persist}){
  const [tab,setTab]=useState('overview')
  const c=data.classes.find(x=>x.id===selected.id)||data.classes[0]
  const consultation=data.consultations.find(q=>q.studentId==='s1')
  const assigned=consultation?.status==='배정 완료'
  const assignments=data.assignments.filter(a=>a.studentId==='s1')
  const questions=data.questions.filter(q=>q.studentId==='s1')
  const newsletters=data.newsletters.filter(n=>n.studentId==='s1'&&n.status==='공개')
  const submitQuestion=(e)=>{e.preventDefault(); const text=new FormData(e.currentTarget).get('question')?.trim(); if(!text){notify('질문 내용을 입력해 주세요.');return}; persist({...data,questions:[...data.questions,{id:'k'+Date.now(),studentId:'s1',classId:c.id,text,answer:'',confirmed:false,created:new Date().toLocaleString('ko-KR')}]}); e.currentTarget.reset(); notify('질문을 교사에게 전달했습니다.') }
  const upload=(e)=>{const file=e.target.files?.[0]; if(!file)return; if(!['application/pdf','image/jpeg','image/png'].includes(file.type)){notify('PDF 또는 JPG, PNG 파일만 첨부할 수 있습니다.');e.target.value='';return}; if(file.size>10*1024*1024){notify('파일 용량은 10MB 이하만 가능합니다.');e.target.value='';return}; persist({...data,assignments:[...data.assignments,{id:'a'+Date.now(),studentId:'s1',classId:c.id,title:'새 과제 제출',due:'2026-12-13',submitted:new Date().toLocaleString('ko-KR'),file:file.name,feedback:'',status:'검토 대기'}]}); notify(`${file.name} 과제를 제출했습니다.`) }
  return <section className="dashboard"><aside className="side-nav"><div className="profile"><span>윤</span><div><b>윤서준 학생</b><small>예비 고1</small></div></div>{[['overview','오늘의 학습'],['class','내 수강반'],['assignment','과제'],['question','질문'],['newsletter','주간 안내']].map(([k,t])=><button className={tab===k?'active':''} key={k} onClick={()=>setTab(k)}>{t}</button>)}</aside><div className="dashboard-main">{tab==='overview'&&<><div className="dash-head"><div><div className="eyebrow">학습 공간</div><h1>오늘의 학습</h1></div><span className="date">2026년 12월 9일 수요일</span></div><div className="today-grid"><article className="today-card"><span>다음 수업</span><h2>다항식 곱셈·항등식</h2><p>{c.days} {c.time} · {c.academy}</p><button className="primary" disabled={!c.link} onClick={()=>c.link&&window.open(c.link,'_blank')}>{c.link?<><ExternalLink/> 수업 입장</>:<><Clock3/> 링크 준비 중</>}</button></article><article className="summary-card"><span>이번 주 진도</span><h3>다항식 곱셈 개념</h3><div className="progress"><i style={{width:'60%'}}/></div><p>교사가 이번 주 실제 진도를 기록합니다.</p></article></div><div className="task-grid"><div><h3>해야 할 과제</h3>{assignments.map(a=><article className="task-row" key={a.id}><ClipboardCheck/><div><b>{a.title}</b><small>제출 시각 {a.submitted}</small></div><span>{a.status}</span></article>)}</div><div><h3>답변을 기다리는 질문</h3>{questions.map(q=><article className="task-row" key={q.id}><MessageSquare/><div><b>{q.text}</b><small>{q.answer?'교사 답변 완료':'교사 확인 대기'}</small></div><span>{q.confirmed?'확인':'미확인'}</span></article>)}</div></div></>} {tab==='class'&&<><div className="dash-head"><h1>내 수강반</h1></div>{assigned?<article className="wide-class"><div><span className="status"><span/> 수강 승인</span><h2>{c.name}</h2><p>{c.academy} · {c.teacher} 선생님</p></div><div className="result-info"><span><b>{c.days} {c.time}</b></span><span><b>{c.unit}</b> 과정</span><span>학원 수납 확인</span></div></article>:<div className="empty compact"><Clock3/><h3>아직 수강 승인이 완료되지 않았습니다</h3><p>상담 신청과 체험 후 교사 배정을 기다려 주세요.</p><button className="secondary" onClick={()=>go('search')}>반 찾기</button></div>}</>} {tab==='assignment'&&<><div className="dash-head"><h1>과제 제출</h1></div><label className="upload-box"><Upload/><b>사진 또는 PDF 첨부</b><span>JPG, PNG, PDF · 최대 10MB</span><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={upload}/></label>{assignments.map(a=><article className="record-card" key={a.id}><div><b>{a.title}</b><small>{a.file} · {a.submitted}</small></div><span className={a.status==='피드백 완료'?'done-tag':'wait-tag'}>{a.status}</span><p>{a.feedback||'교사 피드백을 기다리고 있습니다.'}</p></article>)}</>} {tab==='question'&&<><div className="dash-head"><h1>질문하기</h1></div><form className="question-form" onSubmit={submitQuestion}><label>질문 내용<textarea name="question" placeholder="수업에서 막힌 내용을 구체적으로 적어주세요."/></label><button className="primary">교사에게 질문하기</button></form>{questions.map(q=><article className="record-card" key={q.id}><b>학생 질문</b><p>{q.text}</p>{q.answer&&<><b>교사 답변</b><p>{q.answer}</p><button className="secondary" onClick={()=>{const next={...data,questions:data.questions.map(x=>x.id===q.id?{...x,confirmed:true}:x)};persist(next);notify('교사 답변을 확인했습니다.')}}>{q.confirmed?'확인 완료':'답변 확인'}</button></>}</article>)}</>} {tab==='newsletter'&&<><div className="dash-head"><h1>주간 안내</h1></div>{newsletters.length?newsletters.map(n=><article className="newsletter"><span className="status"><span/> 공개 안내</span><h2>{n.title}</h2><dl><div><dt>출결</dt><dd>{n.attendance}</dd></div><div><dt>학습 진도</dt><dd>{n.progress}</dd></div><div><dt>과제</dt><dd>{n.homework}</dd></div><div><dt>질문</dt><dd>{n.question}</dd></div><div><dt>다음 주</dt><dd>{n.next}</dd></div></dl></article>):<div className="empty compact"><Bell/><h3>아직 공개된 주간 안내가 없습니다</h3></div>}</>}</div></section>
}

function TeacherView({data,persist,notify}){
  const [tab,setTab]=useState('dashboard')
  const [selectedStudent,setSelectedStudent]=useState('s1')
  const updateConsult=(id,key,value)=>persist({...data,consultations:data.consultations.map(q=>q.id===id?{...q,[key]:value,updated:new Date().toLocaleString('ko-KR')}:q)})
  const assign=(q)=>{const cls=data.classes.find(c=>c.id===q.classId); if(cls.enrolled>=cls.capacity){notify('정원이 초과되어 배정할 수 없습니다.');return}; if(data.consultations.some(x=>x.studentId===q.studentId&&x.classId===q.classId&&x.status==='배정 완료'&&x.id!==q.id)){notify('이미 해당 반에 배정된 학생입니다.');return}; persist({...data,consultations:data.consultations.map(x=>x.id===q.id?{...x,status:'배정 완료',payment:'학원 수납 확인',updated:new Date().toLocaleString('ko-KR')}:x),classes:data.classes.map(c=>c.id===q.classId?{...c,enrolled:c.enrolled+1}:c)});notify('반 배정과 수납 확인을 완료했습니다.') }
  const createDraft=()=>{const existing=data.newsletters.find(n=>n.studentId===selectedStudent&&n.status==='초안'); if(existing){notify('이미 검토할 초안이 있습니다.');return}; const draft={id:'n'+Date.now(),studentId:selectedStudent,classId:'c1',title:'12월 2주차 수업 안내 초안',attendance:'출결 기록을 교사가 확인해 주세요',progress:'실제 수업 진도를 입력해 주세요',homework:'과제 제출 현황을 확인해 주세요',question:'질문 처리 현황을 확인해 주세요',next:'다음 주 계획을 입력해 주세요',status:'초안',updated:new Date().toLocaleString('ko-KR')};persist({...data,newsletters:[...data.newsletters,draft]});notify('템플릿 초안을 생성했습니다.')}
  return <section className="dashboard"><aside className="side-nav"><div className="profile"><span>김</span><div><b>김한빛 원장</b><small>한빛수학 교습소</small></div></div>{[['dashboard','오늘 할 일'],['classes','반 관리'],['consult','신규 상담'],['students','학생 이력'],['records','수업 기록']].map(([k,t])=><button className={tab===k?'active':''} key={k} onClick={()=>setTab(k)}>{t}</button>)}</aside><div className="dashboard-main"><div className="dash-head"><div><div className="eyebrow">학원 운영</div><h1>{tab==='dashboard'?'오늘 할 일':tab==='classes'?'반 관리':tab==='consult'?'신규 상담':tab==='students'?'학생 이력':'수업 기록'}</h1></div><button className="secondary reset-btn" onClick={()=>{localStorage.removeItem('classdock-demo');window.location.reload()}}><RotateCcw/> 데모 초기화</button></div>{tab==='dashboard'&&<><div className="task-grid teacher-tasks"><div><h3>오늘 수업</h3><article className="task-row"><CalendarDays/><div><b>예비고1 개념반 A</b><small>19:00 · 5명 수강 중</small></div><span>오늘</span></article></div><div><h3>처리할 업무</h3><article className="task-row"><Bell/><div><b>신규 상담 2건</b><small>체험 일정 확인 필요</small></div><span>대기</span></article><article className="task-row"><MessageSquare/><div><b>답변 대기 질문 1건</b><small>윤서준 학생</small></div><span>확인</span></article></div></div><h3 className="subhead">검토할 주간 안내</h3>{data.newsletters.filter(n=>n.status!=='공개').map(n=><article className="record-card"><b>{n.title}</b><p>{n.status}</p><button className="secondary" onClick={()=>persist({...data,newsletters:data.newsletters.map(x=>x.id===n.id?{...x,status:'교사 검토',updated:new Date().toLocaleString('ko-KR')}:x)})}>검토 완료</button><button className="primary" onClick={()=>persist({...data,newsletters:data.newsletters.map(x=>x.id===n.id?{...x,status:'공개',updated:new Date().toLocaleString('ko-KR')}:x)})}>안내 공개</button></article>)}</>} {tab==='classes'&&<div className="admin-table"><table><thead><tr><th>반 이름</th><th>대상</th><th>일정</th><th>정원</th><th>수강료</th><th>수업 링크</th></tr></thead><tbody>{data.classes.map(c=><tr key={c.id}><td><b>{c.name}</b><small>{c.academy}</small></td><td>{c.grade}</td><td>{c.days} {c.time}</td><td>{c.enrolled}/{c.capacity}</td><td>{c.fee/10000}만원</td><td>{c.link?<span className="done-tag">등록됨</span>:<button className="text-btn" onClick={()=>persist({...data,classes:data.classes.map(x=>x.id===c.id?{...x,link:'https://meet.example.com/'+c.id}:x)})}>링크 등록</button>}</td></tr>)}</tbody></table></div>} {tab==='consult'&&<div className="consult-list">{data.consultations.map(q=>{const cls=data.classes.find(c=>c.id===q.classId);return <article className="consult-card" key={q.id}><div className="consult-head"><div><b>{q.student}</b><span>{q.grade} · {q.status}</span></div><strong>{cls?.name}</strong></div><div className="consult-info"><span><b>배운 단원</b>{q.unit}</span><span><b>어려운 부분</b>{q.difficulty}</span><span><b>가능 시간</b>{q.time}</span></div><label>상담 상태<select value={q.status} onChange={e=>updateConsult(q.id,'status',e.target.value)}><option>신청 접수</option><option>상담 중</option><option>체험 예정</option><option>체험 완료</option><option>배정 완료</option><option>대기</option><option>취소</option></select></label><label>체험 일정<input value={q.trial} onChange={e=>updateConsult(q.id,'trial',e.target.value)} placeholder="예: 2026-12-15 19:00"/></label><label>결제 상태<select value={q.payment} onChange={e=>updateConsult(q.id,'payment',e.target.value)}><option>미확인</option><option>학원 수납 확인</option><option>환불 확인</option></select></label><label className="full">상담 메모<textarea value={q.memo} onChange={e=>updateConsult(q.id,'memo',e.target.value)} placeholder="학생 상담 내용을 기록하세요"/></label><button className="primary" onClick={()=>assign(q)}>수강 승인·반 배정</button></article>})}</div>} {tab==='students'&&<><select className="student-select" value={selectedStudent} onChange={e=>setSelectedStudent(e.target.value)}><option value="s1">윤서준</option><option value="s2">한지민</option></select><div className="consult-card"><h3>학생 이력</h3><p>상담 신청 → 체험 예정 → 배정 여부를 이 화면에서 확인합니다.</p>{data.consultations.filter(q=>q.studentId===selectedStudent).map(q=><div className="history-row" key={q.id}><b>{q.updated}</b><span>{q.status}</span><small>{q.memo||'상담 메모 없음'}</small></div>)}</div></>} {tab==='records'&&<><div className="records-layout"><div><h3>수업 회차 기록</h3>{[1,2,3,4].map(n=><button className="record-row" key={n}><b>{n}회차</b><span>{n===4?'예정':'다항식 학습 기록'}</span></button>)}</div><div><h3>과제·질문</h3>{data.assignments.map(a=><article className="record-card" key={a.id}><b>{a.title}</b><small>{a.studentId==='s1'?'윤서준':'한지민'} · {a.submitted}</small><textarea defaultValue={a.feedback} placeholder="피드백을 입력하세요" onBlur={e=>persist({...data,assignments:data.assignments.map(x=>x.id===a.id?{...x,feedback:e.target.value,status:'피드백 완료'}:x)})}/></article>)}{data.questions.map(q=><article className="record-card" key={q.id}><b>질문</b><p>{q.text}</p><textarea defaultValue={q.answer} placeholder="답변을 입력하세요" onBlur={e=>persist({...data,questions:data.questions.map(x=>x.id===q.id?{...x,answer:e.target.value}:x)})}/></article>)}</div></div><button className="primary" onClick={createDraft}>주간 안내 초안 만들기</button><p className="demo-note">데모에서는 템플릿 초안을 생성합니다. 실제 AI 서비스나 실적 분석은 연결되지 않았습니다.</p></>}</div></section>
}

function GuardianView({data,studentId}){
  const newsletters=data.newsletters.filter(n=>n.studentId===studentId&&n.status==='공개')
  const assigned=data.consultations.find(q=>q.studentId===studentId&&q.status==='배정 완료')
  return <section className="section guardian-page"><div className="section-head"><div><div className="eyebrow">보호자 화면</div><h2>윤서준 학생의 공개 안내</h2></div><span className="demo-badge">연결된 자녀 1명</span></div>{assigned&&<article className="guardian-summary"><div><b>수강반</b><span>{data.classes.find(c=>c.id===assigned.classId)?.name}</span></div><div><b>상담 상태</b><span>{assigned.status}</span></div><div><b>결제 상태</b><span>{assigned.payment}</span></div></article>}{newsletters.length?newsletters.map(n=><article className="newsletter" key={n.id}><span className="status"><span/> 공개 안내</span><h2>{n.title}</h2><dl><div><dt>출결</dt><dd>{n.attendance}</dd></div><div><dt>학습 진도</dt><dd>{n.progress}</dd></div><div><dt>과제</dt><dd>{n.homework}</dd></div><div><dt>질문</dt><dd>{n.question}</dd></div><div><dt>다음 주</dt><dd>{n.next}</dd></div></dl></article>):<div className="empty"><Bell/><h3>공개된 주간 안내가 없습니다</h3><p>교사가 검토를 완료하고 공개한 안내만 표시됩니다.</p></div>}</section>
}
