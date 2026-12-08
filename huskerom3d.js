// Huskerommet i 3D: seks rom på rekke, bygd med three.js (vendor/three.min.js).
// Denne fila tegner bare huset og flytter kameraet. Hva som spørres om og når døra åpnes, styres fra index.html.
// Bruk: const hus = Husk3D.lag(container, window.HUSKEROM, {skjult:true}); await hus.gaaTil(rom, plass); hus.vis(rom, plass); hus.aapneDor(rom); hus.stopp();
window.Husk3D = (function(){
  const B = 8, D = 8, HOY = 3.2, DOR_B = 1.5, DOR_H = 2.2, OYE = 1.6;
  // Plassene i lokale romkoordinater (x fra -4 til 4, z fra 0 ved inngangen til -8 innerst): hvor tingen står, og hvor du står når du ser på den
  const PLASS = [
    {ting:[-1.9, 1.25, -0.75], kam:[0.7, OYE, -2.9]},     // døra: rett innenfor, til venstre for døra du kom inn
    {ting:[-3.55, 1.45, -3.0], kam:[-1.0, OYE, -3.0]},    // vinduet: venstre vegg
    {ting:[0, 1.25, -4.3], kam:[0, OYE, -2.1]},           // bordet: midt i rommet
    {ting:[3.5, 1.6, -5.2], kam:[1.0, OYE, -5.2]},        // hylla: høyre vegg
    {ting:[-2.3, 1.6, -7.7], kam:[-1.5, OYE, -5.4]},      // veggen: innerst, til venstre for døra ut
  ];
  function lag(el, H, valg){
    const T = window.THREE, o = Object.assign({skjult:false}, valg || {});
    const renderer = new T.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement); renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;cursor:grab';
    const scene = new T.Scene(); scene.background = new T.Color(0xdfe7ee);
    const kamera = new T.PerspectiveCamera(68, 1, 0.1, 80);
    scene.add(new T.HemisphereLight(0xffffff, 0x9a938a, 0.95));
    const farge = (hex, mot, t) => new T.Color(hex).lerp(new T.Color(mot), t);
    const mat = c => new T.MeshLambertMaterial({color:c});
    const boks = (w, h, d, c, x, y, z, forelder) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), c.isMaterial ? c : mat(c)); m.position.set(x, y, z); (forelder || scene).add(m); return m; };
    const tegn = (tekst, px, bakgrunn, tekstfarge, w, h) => { const c = document.createElement('canvas'); c.width = w || 256; c.height = h || 256; const g = c.getContext('2d');
      if(bakgrunn){ g.fillStyle = bakgrunn; g.fillRect(0, 0, c.width, c.height); }
      g.font = `${px}px system-ui, "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = tekstfarge || '#1b1f24';
      const linjer = String(tekst).split('\n'); linjer.forEach((l, i)=>g.fillText(l, c.width/2, c.height/2 + (i - (linjer.length-1)/2) * px * 1.15 + px*0.04));
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    const skilt = (tekst, w, h, x, y, z, rotY, bak, forgr) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map:tegn(tekst, 54, bak || '#ffffff', forgr || '#1b1f24', 1024, Math.round(1024*h/w))})); m.position.set(x, y, z); m.rotation.y = rotY || 0; scene.add(m); return m; };
    // Navnelapp over hver ting: plassnummer og temaet i klartekst (bare plassnavnet så lenge tingen er skjult)
    const lapp = (nr, tekst, c) => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 192; const g = cv.getContext('2d'), F = px=>`600 ${px}px system-ui, "Segoe UI", sans-serif`;
      let linjer = [tekst], px = 76; g.font = F(px); const maks = 1024 - 190;
      while(px > 52 && g.measureText(tekst).width > maks){ px -= 4; g.font = F(px); }
      if(g.measureText(tekst).width > maks){ const ord = tekst.split(' '); let best = 1, min = Infinity; for(let i = 1; i < ord.length; i++){ const d = Math.abs(ord.slice(0,i).join(' ').length - ord.slice(i).join(' ').length); if(d < min){ min = d; best = i; } }
        linjer = [ord.slice(0,best).join(' '), ord.slice(best).join(' ')]; px = 58; g.font = F(px); while(px > 34 && Math.max(...linjer.map(l=>g.measureText(l).width)) > maks){ px -= 3; g.font = F(px); } }
      const bredde = Math.min(1024 - 8, Math.max(...linjer.map(l=>g.measureText(l).width)) + 178), x0 = (1024 - bredde)/2;
      g.fillStyle = 'rgba(255,255,255,.96)'; g.strokeStyle = c; g.lineWidth = 8; g.beginPath(); g.roundRect(x0, 6, bredde, 180, 40); g.fill(); g.stroke();
      g.fillStyle = c; g.beginPath(); g.arc(x0 + 78, 96, 52, 0, Math.PI*2); g.fill();
      g.fillStyle = '#ffffff'; g.font = F(68); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(nr), x0 + 78, 100);
      g.fillStyle = '#1b1f24'; g.font = F(px); g.textAlign = 'left'; linjer.forEach((l, i)=>g.fillText(l, x0 + 148, 100 + (i - (linjer.length-1)/2) * px * 1.12));
      const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    // Tavle med animert scene (huskerom_anim.js). Uten scene for posten brukes ikonet som før.
    const ANIM = window.HUSK_ANIM || {};
    const tavle = (an, c) => { const cv = document.createElement('canvas'); cv.width = 900; cv.height = 570; const g = cv.getContext('2d'), tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
      const tegnT = t => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 900, 570); g.fillStyle = '#ffffff'; g.strokeStyle = c; g.lineWidth = 10; g.beginPath(); g.roundRect(5, 5, 890, 560, 26); g.fill(); g.stroke();
        g.save(); g.beginPath(); g.roundRect(10, 10, 880, 550, 22); g.clip(); g.setTransform(1.5, 0, 0, 1.5, 0, 0); let tekst = ''; try{ tekst = an.f(g, t) || ''; }catch(e){ console.warn(e); } g.restore(); tex.needsUpdate = true; return tekst; };
      return {tex, tegnT, an}; };
    let akt = null, sisteTekst = null;
    const dorer = [], ting = [];
    // Vegg på tvers med døråpning i midten
    const dorvegg = (z, c) => { const side = (B - DOR_B)/2; boks(side, HOY, 0.16, c, -(DOR_B/2 + side/2), HOY/2, z); boks(side, HOY, 0.16, c, DOR_B/2 + side/2, HOY/2, z); boks(DOR_B, HOY - DOR_H, 0.16, c, 0, DOR_H + (HOY - DOR_H)/2, z); };
    H.rom.forEach((r, i)=>{
      const z0 = -i*D, vegg = farge(r.farge, 0xffffff, 0.55), gulv = farge(r.farge, 0xd9cfbf, 0.62), mork = farge(r.farge, 0x222222, 0.25);
      boks(B, 0.1, D, gulv, 0, -0.05, z0 - D/2); boks(B, 0.1, D, new T.MeshBasicMaterial({color:0xf4f2ee}), 0, HOY + 0.05, z0 - D/2);
      boks(0.16, HOY, D, vegg, -B/2, HOY/2, z0 - D/2); boks(0.16, HOY, D, vegg, B/2, HOY/2, z0 - D/2);
      if(i===0) dorvegg(z0, vegg);
      dorvegg(z0 - D, vegg);
      const lys = new T.PointLight(0xfff4e0, 22, 14); lys.position.set(0, HOY - 0.4, z0 - D/2); scene.add(lys);
      // Gulvlist i romfargen gjør rommene lette å skille fra hverandre
      boks(0.05, 0.14, D, mork, -B/2 + 0.1, 0.07, z0 - D/2); boks(0.05, 0.14, D, mork, B/2 - 0.1, 0.07, z0 - D/2);
      // Dørblad i enden av rommet, hengslet i venstre kant
      const hengsel = new T.Group(); hengsel.position.set(-DOR_B/2, 0, z0 - D + 0.02); scene.add(hengsel);
      boks(DOR_B - 0.04, DOR_H - 0.03, 0.07, mork, DOR_B/2, DOR_H/2, 0, hengsel); boks(0.06, 0.06, 0.16, 0xd8b44a, DOR_B - 0.2, 1.05, 0.03, hengsel);
      dorer.push({hengsel, mal:0, aapen:0});
      const neste = H.rom[i+1];
      skilt(neste ? `${i+2}  ${neste.navn} · ${neste.steg}` : 'Ut av huset', 3.2, 0.42, 0, DOR_H + 0.42, z0 - D + 0.1, 0, '#ffffff', '#1b1f24');
      skilt(`${i+1}  ${r.navn}`, 2.4, 0.5, B/2 - 0.1, 2.5, z0 - 1.6, -Math.PI/2, r.farge, '#ffffff');
      // Møbler på de fem plassene
      boks(0.5, 0.95, 0.5, mork, -1.9, 0.475, z0 - 0.75);                                   // sokkel ved døra
      boks(0.06, 1.5, 2.2, 0xbfe3f5, -B/2 + 0.12, 1.75, z0 - 3.0); boks(0.3, 0.06, 2.4, 0xffffff, -B/2 + 0.25, 0.97, z0 - 3.0);   // vindu med karm
      boks(0.08, 1.6, 0.08, 0xffffff, -B/2 + 0.14, 1.75, z0 - 3.0); boks(0.08, 0.08, 2.2, 0xffffff, -B/2 + 0.14, 1.75, z0 - 3.0);
      boks(1.7, 0.08, 1.0, 0x9b6b43, 0, 0.82, z0 - 4.3); [[-0.75,-0.4],[0.75,-0.4],[-0.75,0.4],[0.75,0.4]].forEach(([dx,dz])=>boks(0.08, 0.8, 0.08, 0x7a5232, dx, 0.4, z0 - 4.3 + dz));   // bord
      boks(0.34, 0.05, 1.8, 0x9b6b43, B/2 - 0.27, 1.15, z0 - 5.2); boks(0.34, 0.05, 1.8, 0x9b6b43, B/2 - 0.27, 2.25, z0 - 5.2);   // hylle
      boks(1.5, 1.2, 0.05, 0xfafafa, -2.3, 1.65, z0 - D + 0.12); boks(1.6, 1.3, 0.03, mork, -2.3, 1.65, z0 - D + 0.1);            // tavle på veggen
      ting.push(r.ting.map((t, k)=>{ const p = PLASS[k], an = ANIM[r.id + '-' + k], tv = an ? tavle(an, r.farge) : null; if(tv && !o.skjult) tv.tegnT(an.p);
        const s = new T.Sprite(new T.SpriteMaterial({map:o.skjult ? tegn('?', 170, null, r.farge) : tv ? tv.tex : tegn(t.ikon, 180), transparent:true}));
        s.position.set(p.ting[0], p.ting[1] + 0.25, z0 + p.ting[2]); s.scale.set(0.95, 0.95, 1); scene.add(s);
        const nr = new T.Sprite(new T.SpriteMaterial({map:lapp(k+1, o.skjult ? H.plasser[k].navn : t.tittel, r.farge), transparent:true}));
        nr.position.set(p.ting[0], p.ting[1] + 0.98, z0 + p.ting[2]); nr.scale.set(1.8, 0.3375, 1); scene.add(nr);
        return {sprite:s, lapp:nr, ikon:t.ikon, tittel:t.tittel, y:s.position.y, ly:nr.position.y, tv, skjult:!!o.skjult, a:0}; }));
    });
    // Kamera: glir mellom faste ståsteder, og kan dreies med mus eller finger
    const pos = new T.Vector3(0, OYE, 1.6), mot = new T.Vector3(0, 1.4, -4), fraP = pos.clone(), fraM = mot.clone(), tilP = pos.clone(), tilM = mot.clone();
    let t0 = 0, varighet = 0, ferdig = null, yaw = 0, pitch = 0, levende = true, peker = null;
    const sted = (rom, plass) => { const z0 = -rom*D;
      if(plass==='inn') return {p:[0, OYE, z0 - 0.9], m:[0, 1.4, z0 - 5]};
      if(plass==='ut') return {p:[0, OYE, z0 - D + 2.4], m:[0, 1.5, z0 - D]};
      if(plass==='gjennom') return {p:[0, OYE, z0 - D - 0.9], m:[0, 1.4, z0 - D - 5]};
      const q = PLASS[plass]; return {p:[q.kam[0], q.kam[1], z0 + q.kam[2]], m:[q.ting[0], q.ting[1] + 0.2, z0 + q.ting[2]]}; };
    function gaaTil(rom, plass, ms){ const s = sted(rom, plass); fraP.copy(pos); fraM.copy(mot); tilP.set(...s.p); tilM.set(...s.m);
      const lengde = fraP.distanceTo(tilP); varighet = ms != null ? ms : Math.min(1700, 500 + lengde*170); t0 = performance.now(); yaw = 0; pitch = 0;
      akt = typeof plass === 'number' ? {rom, k:plass, t0:t0 + varighet + 250} : null;
      if(ferdig) ferdig(); return new Promise(res=>{ ferdig = res; if(varighet===0){ pos.copy(tilP); mot.copy(tilM); ferdig = null; res(); } }); }
    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', e=>{ peker = {x:e.clientX, y:e.clientY, yaw, pitch}; dom.setPointerCapture(e.pointerId); dom.style.cursor = 'grabbing'; });
    dom.addEventListener('pointermove', e=>{ if(!peker) return; yaw = Math.max(-2.6, Math.min(2.6, peker.yaw + (e.clientX - peker.x)*0.005)); pitch = Math.max(-0.6, Math.min(0.6, peker.pitch + (e.clientY - peker.y)*0.004)); });
    const slipp = ()=>{ peker = null; dom.style.cursor = 'grab'; }; dom.addEventListener('pointerup', slipp); dom.addEventListener('pointercancel', slipp);
    function storrelse(){ const w = el.clientWidth || 600, h = el.clientHeight || 400; renderer.setSize(w, h, false); kamera.aspect = w/h; kamera.fov = w < h ? 82 : 68; kamera.updateProjectionMatrix(); }
    const ro = window.ResizeObserver ? new ResizeObserver(storrelse) : null; if(ro) ro.observe(el); storrelse();
    const retning = new T.Vector3(), mal = new T.Vector3();
    function bilde(naa){
      if(!levende) return; if(!document.body.contains(dom)){ stopp(); return; }
      if(ferdig){ const u = varighet ? Math.min(1, (naa - t0)/varighet) : 1, e = u < 0.5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2)/2; pos.lerpVectors(fraP, tilP, e); mot.lerpVectors(fraM, tilM, e);
        if(u >= 1){ const f = ferdig; ferdig = null; f(); } }
      dorer.forEach(d=>{ d.aapen += (d.mal - d.aapen)*0.08; d.hengsel.rotation.y = -d.aapen*1.75; });
      // Tavla ved posten du står ved, vokser og spiller av scenen sin. De andre viser et stillbilde.
      let tekst = '';
      ting.forEach((rad, ri)=>rad.forEach((t, k)=>{ const aktiv = !!(akt && akt.rom === ri && akt.k === k && !t.skjult && t.tv); t.a += ((aktiv ? 1 : 0) - t.a)*0.1;
        const full = 1.06*Math.hypot(PLASS[k].kam[0] - PLASS[k].ting[0], PLASS[k].kam[2] - PLASS[k].ting[2]), bred = t.skjult || !t.tv ? 0.95 : 1.5 + (full - 1.5)*t.a, hoy = t.skjult || !t.tv ? 0.95 : bred*570/900; t.sprite.scale.set(bred, hoy, 1); t.sprite.position.y = t.y + (t.tv && !t.skjult ? 0.12*t.a : Math.sin(naa/900 + k)*0.035); t.lapp.position.y = t.tv && !t.skjult ? t.ly + (t.sprite.position.y + hoy/2 + 0.2 - t.ly)*t.a : t.ly;
        t.sprite.material.depthTest = !aktiv; t.sprite.renderOrder = aktiv ? 5 : 0; t.lapp.material.depthTest = !aktiv; t.lapp.renderOrder = aktiv ? 6 : 0;
        if(aktiv){ const s = Math.max(0, (naa - akt.t0)/1000); tekst = t.tv.tegnT(s % t.tv.an.d); } else if(t.spilte && t.tv && !t.skjult){ t.tv.tegnT(t.tv.an.p); } t.spilte = aktiv; }));
      if(tekst !== sisteTekst){ sisteTekst = tekst; if(o.tekst) o.tekst(tekst); }
      kamera.position.copy(pos); retning.subVectors(mot, pos); const lengde = retning.length() || 1, grunnYaw = Math.atan2(retning.x, -retning.z), grunnPitch = Math.asin(retning.y/lengde), a = grunnYaw - yaw, b = Math.max(-1.2, Math.min(1.2, grunnPitch - pitch));
      mal.set(pos.x + Math.sin(a)*Math.cos(b)*lengde, pos.y + Math.sin(b)*lengde, pos.z - Math.cos(a)*Math.cos(b)*lengde); kamera.lookAt(mal);
      renderer.render(scene, kamera); requestAnimationFrame(bilde); }
    requestAnimationFrame(bilde);
    function vis(rom, k){ const t = ting[rom][k], r = H.rom[rom]; visIkon(rom, k); t.lapp.material.map = lapp(k+1, t.tittel, r.farge); t.lapp.material.needsUpdate = true; }
    function skjul(rom, k){ const t = ting[rom][k], r = H.rom[rom]; t.skjult = true; t.sprite.material.map = tegn('?', 170, null, r.farge); t.sprite.material.needsUpdate = true; t.lapp.material.map = lapp(k+1, H.plasser[k].navn, r.farge); t.lapp.material.needsUpdate = true; }
    function visIkon(rom, k){ const t = ting[rom][k]; t.skjult = false; if(t.tv){ t.tv.tegnT(t.tv.an.p); t.sprite.material.map = t.tv.tex; } else t.sprite.material.map = tegn(t.ikon, 180); t.sprite.material.needsUpdate = true; }
    function aapneDor(rom, aapen){ dorer[rom].mal = aapen===false ? 0 : 1; }
    function stopp(){ if(!levende) return; levende = false; if(ro) ro.disconnect(); if(ferdig){ ferdig(); ferdig = null; } renderer.dispose(); if(dom.parentNode) dom.parentNode.removeChild(dom); }
    return {gaaTil, vis, visIkon, skjul, aapneDor, stopp, renderer};
  }
  return {lag};
})();
