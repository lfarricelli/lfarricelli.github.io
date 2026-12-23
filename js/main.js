(function(){
  var root=document.documentElement;
  var body=document.body;
  var preloader=document.getElementById('preloader');
  if(preloader){
    var loaderProgress=0;
    var advanceLoader=function(){
      loaderProgress=Math.min(100,loaderProgress+Math.floor(Math.random()*12)+4);
      preloader.style.setProperty('--p',loaderProgress+'%');
      if(loaderProgress<100){
        setTimeout(advanceLoader,70+Math.random()*80);
      }else{
        setTimeout(function(){
          preloader.classList.add('done');
          setTimeout(function(){preloader.remove()},850);
        },260);
      }
    };
    setTimeout(advanceLoader,180);
  }
  var langBtn=document.getElementById('lang');
  var translatable=Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  var T={
    it:['Lorenzo Farricelli – Tecnico sistemista e sviluppatore web','Portfolio di Lorenzo Farricelli: tecnico sistemista, sviluppo siti web, assistenza PC e server, backup e sicurezza IT.'],
    en:['Lorenzo Farricelli – Systems technician and web developer','Portfolio of Lorenzo Farricelli: systems technician, website development, PC and server support, backup and IT security.']
  };

  translatable.forEach(function(el){
    if(!el.getAttribute('data-it'))el.setAttribute('data-it',el.tagName==='IMG'?el.getAttribute('alt'):el.innerHTML);
  });

  function setLang(lang){
    root.lang=lang;
    translatable.forEach(function(el){
      var value=el.getAttribute('data-'+lang)||el.getAttribute('data-it');
      if(el.tagName==='IMG')el.setAttribute('alt',value);
      else el.innerHTML=value;
    });
    document.title=T[lang][0];
    var meta=document.querySelector('meta[name="description"]');
    if(meta)meta.setAttribute('content',T[lang][1]);
    langBtn.textContent=lang==='it'?'EN':'IT';
    langBtn.setAttribute('aria-label',lang==='it'?'Switch to English':"Passa all'italiano");
    try{localStorage.setItem('lang',lang)}catch(e){}
  }

  var saved=null;
  try{saved=localStorage.getItem('lang')}catch(e){}
  var initial=(saved==='it'||saved==='en')?saved:((navigator.language||'it').slice(0,2)==='it'?'it':'en');
  if(initial==='en')setLang('en');
  langBtn.addEventListener('click',function(){setLang(root.lang==='it'?'en':'it')});

  var menuToggle=document.getElementById('menu-toggle');
  var nav=document.getElementById('main-nav');
  function closeMenu(){
    body.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded','false');
    menuToggle.setAttribute('aria-label','Apri menu');
  }
  menuToggle.addEventListener('click',function(){
    var open=body.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded',open?'true':'false');
    menuToggle.setAttribute('aria-label',open?'Chiudi menu':'Apri menu');
  });
  nav.addEventListener('click',function(event){if(event.target.closest('a'))closeMenu()});
  window.addEventListener('keydown',function(event){if(event.key==='Escape')closeMenu()});

  var header=document.querySelector('[data-header]');
  function syncHeader(){header.classList.toggle('is-scrolled',window.scrollY>24)}
  syncHeader();
  window.addEventListener('scroll',syncHeader,{passive:true});

  var revealItems=document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window){
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    revealItems.forEach(function(el){observer.observe(el)});
  }else{
    revealItems.forEach(function(el){el.classList.add('is-visible')});
  }

  var navLinks=Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sectionMap=navLinks.map(function(link){return{link:link,section:document.querySelector(link.getAttribute('href'))}}).filter(function(item){return item.section});
  function syncActiveNav(){
    var current='';
    sectionMap.forEach(function(item){
      var top=item.section.getBoundingClientRect().top+window.scrollY;
      if(window.scrollY>=top-180)current=item.link.getAttribute('href');
    });
    navLinks.forEach(function(link){link.classList.toggle('is-active',link.getAttribute('href')===current)});
  }
  syncActiveNav();
  window.addEventListener('scroll',syncActiveNav,{passive:true});

  if(window.matchMedia('(pointer:fine)').matches){
    window.addEventListener('pointermove',function(event){
      root.style.setProperty('--cursor-x',event.clientX+'px');
      root.style.setProperty('--cursor-y',event.clientY+'px');
    },{passive:true});
  }

  var footerWord=document.querySelector('[data-footer-word]');
  if(footerWord){
    var footerWordBase=footerWord.querySelector('.footer-word-base');
    var fitFooterWord=function(){
      if(!footerWordBase)return;
      footerWord.style.removeProperty('--footer-font-size');
      var range=document.createRange();
      range.selectNodeContents(footerWordBase);
      var textWidth=range.getBoundingClientRect().width;
      var fontSize=parseFloat(window.getComputedStyle(footerWordBase).fontSize);
      var maxWidth=footerWord.clientWidth*.92;
      if(textWidth>maxWidth&&textWidth>0){
        footerWord.style.setProperty('--footer-font-size',(fontSize*maxWidth/textWidth)+'px');
      }
    };
    fitFooterWord();
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitFooterWord);
    window.addEventListener('resize',fitFooterWord,{passive:true});
    var trackFooterWord=function(event){
      var rect=footerWord.getBoundingClientRect();
      footerWord.style.setProperty('--fx',(event.clientX-rect.left)+'px');
      footerWord.style.setProperty('--fy',(event.clientY-rect.top)+'px');
      footerWord.style.setProperty('--fo','1');
    };
    footerWord.addEventListener('pointerenter',trackFooterWord,{passive:true});
    footerWord.addEventListener('pointermove',trackFooterWord,{passive:true});
    footerWord.addEventListener('pointerleave',function(){
      footerWord.style.setProperty('--fo','0');
    });
  }

  var year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
})();
