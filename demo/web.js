document.addEventListener('DOMContentLoaded',()=>{
 const l=location.hash.slice(1);
 if(['es','en','zh'].includes(l))I18n.set(l);
});
