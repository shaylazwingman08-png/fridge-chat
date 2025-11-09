// Basic interactivity to mimic original behavior
document.addEventListener('DOMContentLoaded', function(){
  // buttons that scroll to and focus the iframe
  document.querySelectorAll('.btn[data-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const el = document.getElementById(targetId);
      if(el){
        el.scrollIntoView({behavior:'smooth', block:'start'});
        // give an outline to show focus
        el.style.boxShadow='0 0 0 3px rgba(43,108,176,0.15)';
        setTimeout(()=> el.style.boxShadow='', 2000);
      }
    });
  });

  // simple demo form handler (no backend) using localStorage
  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const msg = document.getElementById('message').value.trim();
    if(!name && !msg){ result.textContent='Please enter something.'; return; }
    const data = {name, msg, time: new Date().toISOString()};
    let arr = JSON.parse(localStorage.getItem('fridge_messages')||'[]');
    arr.push(data);
    localStorage.setItem('fridge_messages', JSON.stringify(arr));
    result.textContent = 'Saved locally — this is a demo for GitHub Pages.';
    form.reset();
  });
});