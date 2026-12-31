const OWNER_EMAIL='qazfitzgerald@gmail.com';
const DEADLINE=new Date('2027-01-21T00:00:00+08:00').getTime();
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const isOwner=req=>Boolean(req.headers.get('oai-authenticated-user-id'))&&req.headers.get('oai-authenticated-user-email')?.toLowerCase()===OWNER_EMAIL;
const serve=(path,privateRoute=false)=>{const file=ASSETS[path];if(!file)return new Response('Not found',{status:404});const body=Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0));return new Response(body,{headers:{'Content-Type':file[0],'Cache-Control':privateRoute?'no-store':path.startsWith('/assets/')?'public,max-age=86400':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'}});};
async function rsvp(req,env){
 if(req.method!=='POST')return json({error:'Method not allowed'},405);
 if(Date.now()>=DEADLINE)return json({error:'The RSVP deadline has passed. Please contact the couple directly.'},400);
 const origin=req.headers.get('Origin');if(origin&&origin!==new URL(req.url).origin)return json({error:'Invalid origin.'},403);
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Invalid content type.'},415);
 const raw=await req.text();if(raw.length>12000)return json({error:'Response too long.'},413);
 let d;try{d=JSON.parse(raw)}catch{return json({error:'Invalid response.'},400)}
 if(!d||typeof d!=='object')return json({error:'Invalid response.'},400);
 const clean=(v)=>typeof v==='string'?v.trim():'';
 const name=clean(d.name),email=clean(d.email).toLowerCase(),attending=clean(d.attending),message=clean(d.message);
 const guests=attending==='No'?0:Number(d.guests);
 if(!name||name.length>160||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||!['Yes','No'].includes(attending)||!Number.isSafeInteger(guests)||(attending==='Yes'&&guests<1)||message.length>2000)return json({error:'Please check the required information and guest count.'},400);
 try{await env.DB.prepare('INSERT INTO wedding_rsvp (id,name,email,attending,guests,message,created_at) VALUES (?,?,?,?,?,?,?)').bind(crypto.randomUUID(),name,email,attending,guests,message,new Date().toISOString()).run();return json({ok:true},201);}catch(e){console.error('RSVP insert failed',String(e));return json({error:'Unable to save your RSVP. Please try again.'},503);}
}
export default {async fetch(req,env){
 const {pathname}=new URL(req.url);
 if(pathname==='/api/rsvp')return rsvp(req,env);
 if(pathname==='/api/admin/rsvps'){
  if(!isOwner(req))return json({error:'Unauthorized'},403);
  if(req.method!=='GET')return json({error:'Method not allowed'},405);
  try{const {results}=await env.DB.prepare('SELECT id,name,email,attending,guests,message,created_at FROM wedding_rsvp ORDER BY created_at DESC').all();return json({rows:results});}catch(e){console.error('RSVP query failed',String(e));return json({error:'Unable to read responses.'},503);}
 }
 if(['/admin','/admin/','/admin.html','/admin.css','/admin.js'].includes(pathname)){
  if(!isOwner(req))return new Response('This dashboard is private.',{status:403,headers:{'Cache-Control':'no-store'}});
  return serve(pathname==='/admin'||pathname==='/admin/'?'/admin.html':pathname,true);
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return new Response('Method not allowed',{status:405});
 return serve(pathname==='/'?'/index.html':pathname);
}};
