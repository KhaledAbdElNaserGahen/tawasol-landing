(function(){
  var root=document.documentElement;if(location.search.indexOf('still=1')>-1)root.classList.add('still');
  var saved=null;try{saved=localStorage.getItem('tw-lang')}catch(e){}
  function setLang(l){root.lang=l;root.dir=l==='ar'?'rtl':'ltr';try{localStorage.setItem('tw-lang',l)}catch(e){}
    document.title=l==='ar'?'تواصل | صندوق واحد لكل محادثات عملائك':'Tawasol | One inbox for every customer conversation';}
  var q=new URLSearchParams(location.search).get('lang');
  setLang(q==='en'||q==='ar'?q:(saved||'ar'));
  document.getElementById('lang').addEventListener('click',function(){setLang(root.lang==='ar'?'en':'ar')});
  var nav=document.getElementById('nav');
  addEventListener('scroll',function(){nav.classList.toggle('sc',scrollY>10)},{passive:true});

  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){if(location.search.indexOf('all=1')>-1)el.classList.add('in');else io.observe(el)});

  // count up
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,to=+el.dataset.count,t0=performance.now();
    (function step(t){var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0)})},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)});

  // hero chat loop
  var box=document.getElementById('msgs'),prev=document.getElementById('cvPrev');
  var script=[
    {c:'v',t:'Do you deliver on Sundays?'},
    {c:'b',t:'Orders placed before 2pm are delivered the same day inside the city.',s:'Bot · from "Delivery times"',typing:1},
    {c:'v',t:'Great. Can I change the address?'},
    {c:'n',t:'Private note · Omar: confirm the address before 3pm'},
    {c:'b',t:'Yes, of course. Send me the new address and I will update it.',s:'Omar · team'}
  ];
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function add(m){var d=document.createElement('div');d.className='m '+m.c;d.innerHTML=(m.s?'<small>'+m.s+'</small>':'')+m.t;box.appendChild(d);while(box.children.length>5)box.removeChild(box.firstChild);if(m.c==='v')prev.textContent=m.t}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
  async function run(){
    if(reduce||location.search.indexOf('still=1')>-1){script.forEach(add);return}
    for(;;){
      box.innerHTML='';
      for(var i=0;i<script.length;i++){var m=script[i];
        if(m.typing||m.c==='b'){var t=document.createElement('div');t.className='m t';t.innerHTML='<i></i><i></i><i></i>';box.appendChild(t);await wait(1100);box.removeChild(t)}
        else if(i>0)await wait(900);
        add(m);await wait(1300)}
      await wait(3500)}
  }
  run();
})();
