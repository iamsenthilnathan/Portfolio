(()=>{
 const file=document.querySelector('#file08'),get=s=>file.querySelector(s)
 const svg=get('svg'),ink=get('path'),alias=get('input'),submit=get('[type=submit]'),form=get('form'),result=get('.file-result')
 const key='desk-alibi-v1'
 let id=null,d=''
 function refresh(){
   ink.setAttribute('d',d)
   submit.disabled=!(d||alias.value.trim())
 }
 const sign=get('#sign-here')
 sign.onclick=()=>{form.hidden=false;sign.hidden=true;form.scrollIntoView({block:'nearest'});get(".clear").focus({preventScroll:true})}
 function mode(done){
   form.hidden=true;result.hidden=!done
   sign.hidden=done
   if(!done)sign.parentElement.querySelectorAll('svg,div').forEach(el=>el.remove())
   document.querySelector('.dossier').setAttribute('aria-label',done?'View alibi':'Open confidential letter')
 }
 function clear(){d='';alias.value='';refresh()}
 function draw(ev,first){
   const point=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse())
   const x=Math.round(point.x),y=Math.round(point.y)
   if(d.length>50000)return
   d+=(first?'M':'L')+x+' '+y+(first?'l.1 0':'')
   refresh()
 }
 svg.onpointerdown=ev=>{
   if(id!==null||ev.button!==0)return
   alias.value="";id=ev.pointerId;svg.setPointerCapture(id);draw(ev,true)
 }
 svg.onpointermove=ev=>{if(ev.pointerId===id)draw(ev,false)}
 svg.onlostpointercapture=()=>{id=null}
 alias.oninput=()=>{if(alias.value)d='';refresh()}
 get('.clear').onclick=clear
 get('.dismiss').onclick=()=>file.close()
 file.onclose=()=>{clear();form.hidden=true;sign.hidden=!result.hidden}
 file.onclick=e=>{if(e.target===file&&!file.matches(':hover'))file.close()}
 form.onsubmit=ev=>{
   ev.preventDefault()
   if(submit.disabled)return
   try{localStorage.setItem(key,JSON.stringify({d,name:d?"":alias.value.trim()}))}catch{result.title='Available until reload'}
   show({d,name:d?"":alias.value.trim()})
   get('.file-result button').focus()
 }
 function show(mark){
   const copy=svg.cloneNode(true)
   copy.querySelector('path').setAttribute('d',mark.d)
   copy.style.cssText='display:block;width:100%;pointer-events:none'
   if(mark.d)sign.after(copy)
   if(mark.name){
     const name=document.createElement('div')
     name.textContent=mark.name
     name.style.cssText='font:26px Caveat,cursive;color:#2345ac;overflow-wrap:anywhere'
     sign.after(name)
   }
   mode(true)
 }
 get('.file-result button').onclick=()=>{
   try{localStorage.removeItem(key)}catch{}
   result.querySelectorAll('svg,div').forEach(el=>el.remove())
   clear();mode(false);sign.focus()
 }
 try{const mark=JSON.parse(localStorage.getItem(key));if(mark)show(mark)}catch{}
})()
