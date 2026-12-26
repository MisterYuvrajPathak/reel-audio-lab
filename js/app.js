let last=null;
function show(r,samples){last=r;document.getElementById('score').textContent=r.score+'/100';
document.getElementById('stats').innerHTML=['Duration '+r.durationSec+'s','Peak '+r.peakDb+' dB','Loudness est. '+r.loudnessEstimate,'Suggested gain '+r.suggestedGainDb+' dB','Silence gaps '+r.gaps.length].map(x=>'<span class=pill>'+x+'</span>').join('');
document.getElementById('fixes').innerHTML=r.fixes.map(f=>'<li>'+f+'</li>').join('');
let cv=document.getElementById('wave'),ctx=cv.getContext('2d');ctx.clearRect(0,0,900,240);ctx.fillStyle='#22d3ee';
let step=Math.max(1,Math.floor(samples.length/450));for(let x=0;x<450;x++){let m=0;for(let i=0;i<step;i++)m=Math.max(m,Math.abs(samples[x*step+i]||0));ctx.fillRect(x*2,120-m*110,1.6,m*220)}}
document.getElementById('demo').onclick=()=>{let sr=8000,s=new Float32Array(sr*4);for(let i=0;i<s.length;i++)s[i]=(i>sr&&i<sr*1.8)?0:Math.sin(i/18)*0.28;show(ReelAudioCore.analyseSamples(s,sr),s)};
document.getElementById('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;let ctx=new AudioContext();let buf=await ctx.decodeAudioData(await f.arrayBuffer());let s=buf.getChannelData(0);show(ReelAudioCore.analyseSamples(s,buf.sampleRate),s)};
document.getElementById('balance').onclick=()=>{let v=ReelAudioCore.voiceMusicVerdict(+voice.value,+music.value);verdict.textContent=v.verdict+' Difference: '+v.diffDb+' dB.'};
document.getElementById('copy').onclick=()=>{if(last)navigator.clipboard.writeText(last.fixes.join('\n'))};
