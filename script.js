const levels=[
{start:[0,3],dir:[1,0],target:[3,0],mirrors:[[3,3,'\\']]},
{start:[0,1],dir:[1,0],target:[6,4],mirrors:[[2,1,'/'],[2,4,'/']]},
{start:[0,5],dir:[1,0],target:[5,6],mirrors:[[1,5,'\\'],[1,1,'\\'],[5,1,'/']]}];
let li=0,moves=0,mirrors=[];const $=id=>document.getElementById(id);
function reflect(dir,m){let[x,y]=dir;return m==='/'?[-y,-x]:[y,x]}
function trace(){let L=levels[li],pos=[...L.start],dir=[...L.dir],path=[[...pos]],seen=new Set();for(let s=0;s<80;s++){pos=[pos[0]+dir[0],pos[1]+dir[1]];if(pos[0]<0||pos[0]>6||pos[1]<0||pos[1]>6)break;path.push([...pos]);if(pos[0]===L.target[0]&&pos[1]===L.target[1])return{path,hit:true};let m=mirrors.find(m=>m[0]===pos[0]&&m[1]===pos[1]);if(m){let key=pos+dir;if(seen.has(key))break;seen.add(key);dir=reflect(dir,m[2])}}return{path,hit:false}}
function render(){let L=levels[li],t=trace(),pathSet=new Set(t.path.map(p=>p.join(',')));$('board').innerHTML='';for(let y=0;y<7;y++)for(let xx=0;xx<7;xx++){let d=document.createElement('button');d.className='cell';if(pathSet.has(xx+','+y))d.classList.add('beam');let m=mirrors.find(m=>m[0]===xx&&m[1]===y);if(xx===L.start[0]&&y===L.start[1]){d.textContent='▶';d.classList.add('source')}else if(xx===L.target[0]&&y===L.target[1]){d.textContent='◎';d.classList.add(t.hit?'won':'target')}else if(m){d.textContent=m[2];d.classList.add('mirror');d.onclick=()=>{m[2]=m[2]==='/'?'\\':'/';moves++;render()}}else d.textContent='·';$('board').appendChild(d)}
$('moves').textContent=moves;$('levelNo').textContent=(li+1)+' / 3';$('levelTitle').textContent='Level '+(li+1);$('status').textContent=t.hit?'Cleared ✓':'Aiming';$('message').textContent=t.hit?'Target lit. Beautiful shot — move to the next level.':'Tap a mirror to rotate it.';$('next').disabled=!t.hit;$('next').style.opacity=t.hit?1:.45}
function load(){mirrors=levels[li].mirrors.map(m=>[...m]);moves=0;render()}
$('reset').onclick=load;$('next').onclick=()=>{li=(li+1)%3;load()};load();
