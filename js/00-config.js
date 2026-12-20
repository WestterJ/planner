'use strict';
/* Planner Escolar Familiar — configuração e versão. Ver ARQUITETURA.md */
const APP_VERSION='v2.3.1';
const PDF_WORKER_URL='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
// v2.3.1: o leitor de PDF (~95 KB comprimido) é baixado só na primeira importação de PDF, não na abertura.
const PDF_LIB_URL='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
let _pdfCarregando=null;
function carregarPdfJs(){
  if(window.pdfjsLib)return Promise.resolve();
  return _pdfCarregando||(_pdfCarregando=new Promise((ok,falha)=>{const s=document.createElement('script');s.src=PDF_LIB_URL;s.async=true;
    s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PDF_WORKER_URL;ok();};
    s.onerror=()=>{_pdfCarregando=null;s.remove();falha(new Error('Não foi possível baixar o leitor de PDF. Confira a conexão e tente de novo.'));};
    document.head.appendChild(s);}));
}
const cfg=window.NUTRI_SUPABASE_CONFIG||window.SUPABASE_CONFIG||{};
const supabaseConfig={url:cfg.url||'https://ytsabhbkywymtevkeokg.supabase.co',key:cfg.key||cfg.anonKey||'sb_publishable_cyIolmmdF5zKN0rAOJQOXg_ECcSq7z6'};
const ROLE_LABEL={leitor:'Leitor',editor:'Editor',admin:'Admin'};
const TABS=['home','records','import','users','settings'];
document.getElementById('version').textContent=APP_VERSION;
document.getElementById('version-top').textContent=APP_VERSION;
