const plans=JSON.parse(document.getElementById('plan-data').textContent);
const dialog=document.getElementById('plan-dialog');
let opener=null;
function openPlan(id,trigger){
  const plan=plans.find(item=>item.id===id);
  if(!plan)return;
  opener=trigger||document.activeElement;
  document.getElementById('plan-title').textContent=plan.title;
  document.getElementById('plan-price').textContent=plan.price;
  document.getElementById('plan-description').textContent=plan.description;
  const image=document.getElementById('plan-image');image.src=plan.image;image.alt=plan.title+'完整 EDM';
  document.getElementById('plan-book').setAttribute('aria-label','透過官方 LINE 詢問'+plan.title);
  dialog.showModal();dialog.scrollTop=0;
}
document.querySelectorAll('[data-plan]').forEach(button=>button.addEventListener('click',()=>openPlan(button.dataset.plan,button)));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>opener?.focus());
const requested=new URLSearchParams(location.search).get('plan');
if(requested)openPlan(requested);
