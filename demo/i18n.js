// SPDX-License-Identifier: GPL-3.0-only
"use strict";
var I18n=(()=>{
const dictionaries=typeof module!=="undefined"?{en:require("./locales/en.js"),zh:require("./locales/zh.js"),fr:require("./locales/fr.js"),de:require("./locales/de.js"),pt:require("./locales/pt.js"),it:require("./locales/it.js"),ja:require("./locales/ja.js"),pl:require("./locales/pl.js"),nl:require("./locales/nl.js"),ko:require("./locales/ko.js")}:AD5XLocales;
const {en:english,zh:chinese}=dictionaries;
let lang="es",nodes=[],attrs=[];
function t(s){
 if(lang==="es")return s;
 const dict=dictionaries[lang];
 if(Object.prototype.hasOwnProperty.call(dict,s))return dict[s];
 return Object.prototype.hasOwnProperty.call(english,s)?english[s]:s;
}
function pair(es,en){return lang==="en"?en:t(es);}
function locale(){return lang==="zh"?"zh-CN":lang==="en"?"en-GB":lang==="es"?"es-ES":lang;}
function nativeText(text){
 if(lang==="es"||typeof text!=="string")return text;
 if(Object.prototype.hasOwnProperty.call(english,text))return t(text);
 // Only app-owned native message formats; do not translate arbitrary printer or spool names.
 const templates=[
   [/^Respuesta HTTP (\d+)\. Comprueba la red local y el firmware\.$/,(m)=>t("Respuesta HTTP ")+m[1]+t(". Comprueba la red local y el firmware.")],
   [/^(.+) No se envió la orden\.$/,(m)=>nativeText(m[1])+t(" No se envió la orden.")],
   [/^(Pausar|Reanudar|Cancelar impresión|Apagar calentadores|Precalentar (?:PLA|PETG|TPU)|Velocidad \d+ %|Ventilador de capa \d+ %) · (comprobando estado actual…|confirmado por lectura de estado\.)$/,(m)=>{
     if(lang!=="en"){
       const label=m[1].replace(/^(Precalentar|Velocidad|Ventilador de capa) /,(_,k)=>k==="Precalentar"?t("Precalentar "):t(k)+" ");
       return t(label)+t(" · "+m[2]);
     }
     const label=m[1].replace(/^Precalentar /,"Preheat ").replace(/^Velocidad /,"Speed ").replace(/^Ventilador de capa /,"Part-cooling fan ");
     return t(label)+" · "+(m[2].startsWith("comprobando")?"checking current state…":"confirmed by state reading.");
   }]
 ];
 for(const [pattern,fn] of templates){const m=text.match(pattern);if(m)return fn(m);}
 return text;
}
function collect(){
 if(typeof document==="undefined")return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;while((n=walker.nextNode())){
   if(n.parentElement.closest("pre,script,style"))continue;
   const source=n.nodeValue.trim();
   if(source&&Object.prototype.hasOwnProperty.call(english,source))
     nodes.push([n,n.nodeValue,source]);
 }
 for(const el of document.querySelectorAll("[aria-label],[placeholder],[alt],[title]")){
   for(const a of ["aria-label","placeholder","alt","title"]){
     const v=el.getAttribute(a);if(v&&Object.prototype.hasOwnProperty.call(english,v))attrs.push([el,a,v]);
   }
 }
}
function apply(){
 if(typeof document==="undefined")return;
 document.documentElement.lang=lang==="zh"?"zh-Hans":lang;
 for(const [n,original,source] of nodes)if(n.isConnected)n.nodeValue=original.replace(source,t(source));
 for(const [el,a,v] of attrs)if(el.isConnected)el.setAttribute(a,t(v));
 const b=document.getElementById("languageButton");if(b){b.value=lang;b.setAttribute("aria-label",t("Cambiar idioma"));}
}
function set(v,persist=true){
 lang=v==="es"||Object.prototype.hasOwnProperty.call(dictionaries,v)?v:"en";apply();
 if(persist&&typeof NativePanel!=="undefined"&&typeof NativePanel.setUiLanguage==="function")try{NativePanel.setUiLanguage(lang);}catch(_){}
 if(persist&&typeof window!=="undefined")window.dispatchEvent(new Event("ad5xlang"));
}
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",()=>{
 collect();let initial="es";
 try{if(typeof NativePanel!=="undefined"&&typeof NativePanel.getUiLanguage==="function")initial=NativePanel.getUiLanguage();}catch(_){}
 set(initial,false);
});
return {t,pair,locale,nativeText,set,get:()=>lang,english,chinese};
})();
if(typeof module!=="undefined")module.exports=I18n;
