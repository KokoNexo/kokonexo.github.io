const content={
es:[
'Funciones','Instalación','Comunidad','Tu vieja tablet,','tu nuevo panel.','Sigue las impresiones de tus Flashforge AD5X desde Android, con hasta 12 impresoras en la misma app. Consulta el progreso, la temperatura y el filamento por tu red local, sin cuenta de Flashforge.','Descargar APK','Probar demo','Android 8.0+ · v0.7.0, versión recomendada · Detalles','Vista simulada','Ver vídeo en español','Elige cómo seguir tu impresión','De la descarga a tu primera conexión','Mantén la impresora en una red de confianza. No abras sus puertos a Internet. El panel no sustituye la supervisión presencial.','De la comunidad, para la comunidad.','¿Has probado la app? Cuéntanos qué dispositivo usas, propón una mejora o ayúdanos con una traducción. Los comentarios en GitHub son públicos. No compartas tu PIN, número de serie ni IP.','Quiero colaborar','Guía y hoja de ruta','Créditos','Proyecto independiente sin afiliación con Flashforge.',
['Gratis y de código abierto','11 idiomas en la app','Sin anuncios','Sin suscripciones'],
[['Modo instrumentos','Consulta el avance y la hora estimada de fin desde el otro lado del taller.'],['Panel personalizable','Cambia el color y la posición de las columnas. Elige qué detalles quieres ver.'],['Taller','Registra tus bobinas y calcula el coste aproximado de cada pieza.']],
[['Instala la APK','Descarga la APK desde GitHub y comprueba su SHA-256. Si Android pide permiso para instalarla, retíralo después.'],['Prepara la AD5X','Activa Solo LAN en la impresora y conecta la tablet o el móvil a la misma red local.'],['Conecta desde la app','En Ajustes introduce la IP local, el número de serie, con las letras SN del principio si las lleva, y el PIN de la impresora. Pulsa Guardar y conectar.']],
'Beta abierta 0.8.0 en GitHub, con vigilancia por IA y más. Puede tener fallos →'],
en:[
'Features','Setup','Community','Old tablet,','new dashboard.','Track your Flashforge AD5X from Android, with up to 12 printers in one app. Check print progress, temperatures and filament over your local network without a Flashforge account.','Download APK','Try demo','Android 8.0+ · v0.7.0, recommended version · Details','Simulated preview','Watch video','Choose your view','From download to first connection','Use a trusted network. Never expose printer ports to the internet. Monitoring does not replace in-person supervision.','By the community, for the community.','Tried the app? Tell us about your device, suggest a feature or help review a translation. GitHub issues are public. Keep your PIN, serial number and IP private.','Get involved','Guide and roadmap','Credits','Independent project, unaffiliated with Flashforge.',
['Free and open source','11 app languages','No ads','No subscriptions'],
[['Instrument view','Read progress and estimated finish time from across the workshop.'],['Custom dashboard','Choose your accent colour, swap columns and decide how much detail to show.'],['Workshop','Track your spools and estimate the cost per part.']],
[['Install the APK','Download from GitHub and check the SHA-256 digest. If Android requests permission to install, revoke it afterwards.'],['Prepare your AD5X','Enable LAN-only mode on the printer. Connect your phone or tablet to the same local network.'],['Connect in the app','Enter the local IP, serial number (including the SN at the start, if shown) and printer PIN in Settings. Tap Save and connect.']],
'Open beta 0.8.0 on GitHub, with AI watch and more. It may have bugs →'],
zh:[
'功能','安装','社区','让旧平板变身','打印控制台。','在安卓设备上通过局域网查看闪铸 AD5X（最多可添加 12 台打印机）的打印进度、温度和耗材信息，无需闪铸账号。','下载 APK','体验演示','Android 8.0+ · v0.7.0 推荐版本 · 详情','模拟界面','观看英文视频','选择合适的监控视图','从下载到首次连接','请使用可信网络，切勿将打印机端口暴露到公网。远程监控不能替代现场看护。','源于社区，服务社区。','欢迎分享设备使用体验、建议新功能或校对翻译。GitHub 上的问题公开可见，请勿透露 PIN 码、序列号或 IP 地址。','参与贡献','使用指南与路线图','致谢','独立社区项目，与闪铸无隶属关系。',
['免费开源','应用支持 11 种语言','无广告','无需订阅'],
[['仪表模式','远距离也能看清打印进度和预计完成时间。'],['个性化面板','选择主题色，交换栏目位置，按需显示详细信息。'],['工具箱','记录耗材库存，估算每件打印品的成本。']],
[['安装应用','从 GitHub 下载 APK 并核对 SHA-256。若安卓要求授权安装，请在安装后关闭该权限。'],['准备打印机','在 AD5X 上启用仅局域网模式，将手机或平板连接到同一局域网。'],['通过应用连接','在设置中输入打印机的局域网 IP 地址、序列号（如有 SN 前缀请一并输入）和 PIN 码，保存并连接。']],
'GitHub 上的 0.8.0 公开测试版，新增 AI 监看等功能，可能存在问题 →']};
const q=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
let current=0;
function render(l){
 if(!Object.prototype.hasOwnProperty.call(content,l))l='en';
 const t=content[l];q('#tagline').textContent={es:'Tus impresoras. Tu red. Tu control.',en:'Your printers. Your network. Your control.',zh:'你的打印机。你的网络。你的控制。'}[l];q('select').value=l;document.documentElement.lang=l==='zh'?'zh-Hans':l;
 if(q('#join'))q('#join').textContent={es:'Colaborar',en:'Contribute',zh:'参与贡献'}[l];
 all('a[href^="community/"]').forEach(a=>a.href='community/index.html?lang='+l);
 all('[data-i]').forEach(e=>e.textContent=t[e.dataset.i]);
 all('.demo').forEach(e=>e.href='demo/index.html#'+l);
 q('#screen').src=l+'.png';
 q('#video').href='https://youtu.be/'+(l==='es'?'AQIsibElUVw':'UGFJkInTYJ4');
 q('#docs').href='https://github.com/kokozero/ad5x-control-center/blob/main/README'+({es:'.es',en:'',zh:'.zh-CN'}[l])+'.md';
 q('#benefits').innerHTML=t[20].map(v=>'<span>'+v+'</span>').join('');
 q('ol').innerHTML=t[22].map(([h,v],i)=>'<li><strong>0'+(i+1)+' · '+h+'</strong>'+v+'</li>').join('');
 q('#options').innerHTML=t[21].map(([h,v])=>'<button><strong>'+h+'</strong>'+v+'</button>').join('');
 function view(i){current=i;all('#options button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));q('#shot').src=l+'-'+['instruments','custom-dashboard','workshop'][i]+'.png';q('#shot').alt=t[21][i][0]}
 all('#options button').forEach((b,i)=>b.onclick=()=>view(i));view(current);
}
let lang=navigator.language.slice(0,2);
try{lang=localStorage.lang||lang}catch{}
render(lang);q('select').onchange=e=>{render(e.target.value);try{localStorage.lang=e.target.value}catch{}};
