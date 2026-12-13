'use strict';
(async function auricCodeRelease(){
  const link=document.querySelector('a[data-platform="windows"]');
  const status=document.getElementById('downloadStatus');
  const info=document.getElementById('windows-info');
  function unavailable(message){if(link){link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.textContent='Descarga no disponible';}if(status)status.textContent=message;}
  unavailable('Comprobando versión disponible…');
  try{
    const response=await fetch('./release.json',{cache:'no-store'});
    if(!response.ok)throw Error('Manifiesto inaccesible');
    const release=await response.json();
    if(release.publicDownloads!==true || !/^\d+\.\d+\.\d+$/.test(release.version||''))throw Error('Versión no publicada');
    const file='Auric-Code-Setup-'+release.version+'.exe';
    const expected='https://github.com/MIDASYT/AuricCode-Web/releases/download/v'+release.version+'/'+file;
    if(release.installerUrl!==expected || release.publicDownloadUrl!==expected || !/^[a-f0-9]{64}$/i.test(release.sha256||'') || !Number.isSafeInteger(release.bytes) || release.bytes<100000)throw Error('Publicación inválida');
    link.href=expected;
    link.removeAttribute('aria-disabled');
    link.textContent='Descargar EXE · '+release.version+' ';
    const arrow=document.createElement('span');
    arrow.setAttribute('aria-hidden','true');
    arrow.textContent='↓';
    link.appendChild(arrow);
    if(info)info.textContent='v'+release.version+' · '+(release.bytes/1048576).toFixed(1)+' MB · Instalador de 64 bits';
    if(status)status.textContent='Cuenta Auric opcional para sincronización; tus proyectos permanecen en tu PC.';
  }catch(error){unavailable('No se pudo comprobar la descarga oficial.');}
})();