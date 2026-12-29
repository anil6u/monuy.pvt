const fs = require('fs');
function edit(file, change) {
  const old = fs.readFileSync(file, 'utf8');
  fs.copyFileSync(file, file + '.bak');
  fs.writeFileSync(file, change(old));
  console.log(file, 'update ho gayi');
}

const form = `$('cf').onsubmit=async e=>{e.preventDefault();const f=e.target,[name,phone,message]=[...f.elements].map(x=>x.value);
try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone,message})});const d=await r.json();$('m1').textContent=d.ok?'Message bhej diya gaya!':d.error;if(d.ok)f.reset()}catch(err){$('m1').textContent='Server se connect nahi hua.'}};`;

edit('monuy.html', t => t.replace(/\$\('cf'\)\.onsubmit=.*This is a demo form.*/, () => form));
edit('server.js', t => t.replace(/messages/g, 'enquiries').replace(/\bemail\b/g, 'phone'));
edit('view.js', t => t.replace(/messages/g, 'enquiries'));