(() => {
  const album=document.querySelector('.album');
  const prints=album.querySelector('.prints');
  const dots=album.querySelector('.dots');
  const images=[
    ['Watching the sunset together from a hillside','পাহাড়ে বসে একসঙ্গে সূর্যাস্ত দেখা'],
    ['A selfie beneath the trees','গাছের ছায়ায় দুজনের সেলফি'],
    ['Together beside a Christmas tree','বড়দিনের গাছের পাশে দুজনে'],
    ['A proposal beneath a floral arch','ফুলের তোরণের নীচে বিয়ের প্রস্তাব'],
    ['A mirror selfie in red light','লাল আলোয় আয়নার সামনে দুজনে'],
    ['Dressed up for an evening together','সন্ধ্যার সাজে দুজনে'],
    ['A sunny day at the beach','রোদেলা দিনে সমুদ্রের ধারে']
  ];
  let current=0;
  const cards=images.map((_,i)=>{
    const img=new Image();
    img.src='assets/gallery/'+String(i+1).padStart(2,'0')+'.jpg';
    img.draggable=false;
    img.decoding="async";
    prints.append(img);
    dots.append(document.createElement('i'));
    img.onclick=()=>{if(i!==current) move(Number(img.dataset.side))};
    return img;
  });
  function move(delta){
    const n=cards.length;
    current=(current+delta+n)%n;
    cards.forEach((img,i)=>{
      const offset=(i-current+n)%n;
      const side=offset===n-1?-1:offset;
      img.hidden=side>1;
      img.dataset.side=side;
      img.alt=images[i][document.documentElement.lang==='bn'?1:0];
      img.setAttribute('aria-hidden',String(side!==0));
      dots.children[i].classList.toggle('active',side===0);
    });
  }
  new MutationObserver(()=>move(0)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  album.querySelectorAll('.turn button').forEach((btn,i)=>btn.onclick=()=>move(i?1:-1));
  album.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
  };
  let start;
  prints.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  prints.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>35 && Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);
    start=null;
  },{passive:true});
  move(0);
})();
