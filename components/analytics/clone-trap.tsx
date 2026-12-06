// Qarovul klon tələsi: bu səhifə başqa hostda (və ya saxlanmış fayl kimi) açılarsa, siqnal göndərir.
// Token açıq dəyərdir və yalnız fitnest.az üçün siqnal yaza bilir. Kod sessiyada bir dəfə işləyir.
const CLONE_TRAP_TOKEN =
  "MWIzYzJiZmItYTNkMi00MWI5LTgxNjAtY2Y4Y2JlMzQwNTM0CmZpdG5lc3QuYXo.NIjIUI_um47lc4u3z6XDJQ";

const cloneTrapSnippet = `(function(){var l=location,f=l.protocol==="file:",d="fitnest.az",e=encodeURIComponent,h=f?"local-file":l.hostname.toLowerCase().replace(/\\.$/,""),k="_t_"+h,s;try{s=sessionStorage}catch(x){}if((f||(h.indexOf(".")>0&&h!=="127.0.0.1"&&h!==d&&h.slice(-d.length-1)!=="."+d))&&!(s&&s.getItem(k))){try{s&&s.setItem(k,1)}catch(x){}var i=new Image();i.referrerPolicy="no-referrer";i.src="https://app.qarovul.com/api/trap/hit?t=${CLONE_TRAP_TOKEN}&h="+e(h)+(f?"":"&p="+e(l.pathname)+"&r="+e(document.referrer.split(/[?#]/)[0]))}})();`;

// Oddi <script> teqi kimi HTML-ə yazılır (next/script deyil): next/script kodu yalnız brauzerdə JS işləyəndən sonra əlavə edir,
// saxlanmış nüsxədə isə Next-in JS fayllarına (/_next/...) çatmaq olmur və tələ heç vaxt işləmir.
export function CloneTrap() {
  return <script dangerouslySetInnerHTML={{ __html: cloneTrapSnippet }} />;
}
