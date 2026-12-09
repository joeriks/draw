(function () {
  'use strict';

  var cocoa = '#654337';
  var peach = '#f6c9af';
  var cream = '#fff3e7';

  function pen(ctx, width) {
    ctx.strokeStyle = cocoa;
    ctx.lineWidth = width || 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }
  function ellipse(ctx, x, y, rx, ry, fill) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.stroke();
  }
  function path(ctx, points, fill) {
    ctx.beginPath(); ctx.moveTo(points[0], points[1]);
    for (var i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
  }
  function line(ctx, x1, y1, x2, y2, width) {
    pen(ctx, width); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function face(ctx, x, y, scale, happy) {
    pen(ctx, 3.3); ellipse(ctx, x - 15 * scale, y + 5 * scale, 8 * scale, 5 * scale, peach);
    ellipse(ctx, x + 15 * scale, y + 5 * scale, 8 * scale, 5 * scale, peach);
    ctx.fillStyle = cocoa;
    ctx.beginPath(); ctx.arc(x - 8 * scale, y - 4 * scale, 2.5 * scale, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 8 * scale, y - 4 * scale, 2.5 * scale, 0, Math.PI * 2); ctx.fill();
    path(ctx, [x - 3 * scale, y + 2 * scale, x + 3 * scale, y + 2 * scale, x, y + 6 * scale], peach);
    ctx.beginPath(); ctx.arc(x, y + 7 * scale, 6 * scale, happy ? 0.1 : 0.3, Math.PI - 0.3); ctx.stroke();
  }
  function ears(ctx, x, y, s) {
    path(ctx, [x - 30*s,y - 12*s, x - 27*s,y - 44*s, x - 5*s,y - 22*s], peach);
    path(ctx, [x + 5*s,y - 22*s, x + 27*s,y - 44*s, x + 30*s,y - 12*s], peach);
  }
  function whiskers(ctx, x, y, s) {
    line(ctx, x - 24*s, y + 7*s, x - 49*s, y + 2*s, 2); line(ctx, x - 24*s, y + 13*s, x - 49*s, y + 18*s, 2);
    line(ctx, x + 24*s, y + 7*s, x + 49*s, y + 2*s, 2); line(ctx, x + 24*s, y + 13*s, x + 49*s, y + 18*s, 2);
  }
  function paws(ctx, a, b, c, d) { line(ctx, a, b, c, d, 4); line(ctx, a + 10, b, c + 10, d, 4); }
  function finish(ctx, x, y, s) { whiskers(ctx, x, y, s); line(ctx, x - 10*s, y + 22*s, x - 5*s, y + 29*s, 2); line(ctx, x, y + 22*s, x + 5*s, y + 29*s, 2); }

  function sitting(ctx, step) {
    pen(ctx); if (step >= 1) { ellipse(ctx, 160, 116, 42, 39); ellipse(ctx, 160, 183, 59, 54); line(ctx, 205, 200, 250, 208); line(ctx, 250, 208, 251, 168); }
    if (step >= 2) { ears(ctx,160,116,1); ellipse(ctx,160,183,57,55,cream); paws(ctx,137,211,137,229); paws(ctx,173,211,173,229); }
    if (step >= 3) { face(ctx,160,116,1,true); }
    if (step >= 4) { finish(ctx,160,116,1); line(ctx,208,199,244,207,4); line(ctx,244,207,252,193,4); }
  }
  function lying(ctx, step) {
    pen(ctx); if (step >= 1) { ellipse(ctx,142,151,78,40); ellipse(ctx,211,124,40,37); line(ctx,82,160,47,182); line(ctx,47,182,62,205); }
    if (step >= 2) { ellipse(ctx,142,151,77,39,cream); ears(ctx,211,124,.9); ellipse(ctx,118,177,25,16,cream); ellipse(ctx,155,179,25,15,cream); }
    if (step >= 3) { face(ctx,211,124,.9,false); }
    if (step >= 4) { finish(ctx,211,124,.9); line(ctx,77,157,53,178,4); line(ctx,53,178,61,193,4); line(ctx,112,177,130,177,2); line(ctx,150,179,169,179,2); }
  }
  function stretch(ctx, step) {
    pen(ctx); if (step >= 1) { ellipse(ctx,151,143,68,35); ellipse(ctx,217,106,38,36); line(ctx,105,161,76,213); line(ctx,76,213,97,218); line(ctx,171,164,186,213); line(ctx,186,213,207,216); }
    if (step >= 2) { ellipse(ctx,151,143,67,34,cream); ears(ctx,217,106,.85); line(ctx,109,161,78,211,4); line(ctx,166,162,186,211,4); }
    if (step >= 3) { face(ctx,217,106,.85,true); }
    if (step >= 4) { finish(ctx,217,106,.85); line(ctx,86,217,101,217,2); line(ctx,195,216,211,216,2); line(ctx,89,145,58,124,4); line(ctx,58,124,59,102,4); }
  }
  function walking(ctx, step) {
    pen(ctx); if (step >= 1) { ellipse(ctx,145,142,65,41); ellipse(ctx,215,118,37,35); line(ctx,117,170,109,216); line(ctx,109,216,126,216); line(ctx,157,171,168,211); line(ctx,168,211,187,211); line(ctx,91,141,61,119); }
    if (step >= 2) { ellipse(ctx,145,142,64,40,cream); ears(ctx,215,118,.85); paws(ctx,109,190,109,216); paws(ctx,166,187,166,211); }
    if (step >= 3) { face(ctx,215,118,.85,true); }
    if (step >= 4) { finish(ctx,215,118,.85); line(ctx,89,140,61,118,4); line(ctx,61,118,55,94,4); line(ctx,129,135,140,144,2); line(ctx,144,133,155,142,2); }
  }
  function ball(ctx, step) {
    pen(ctx); if (step >= 1) { ellipse(ctx,159,148,66,61); ellipse(ctx,149,111,39,36); line(ctx,204,161,235,174); line(ctx,235,174,245,151); }
    if (step >= 2) { ellipse(ctx,159,148,65,60,cream); ears(ctx,149,111,.9); ellipse(ctx,127,177,29,23,cream); ellipse(ctx,179,177,29,23,cream); }
    if (step >= 3) { face(ctx,149,111,.9,false); }
    if (step >= 4) { finish(ctx,149,111,.9); line(ctx,205,161,233,173,4); line(ctx,233,173,243,157,4); line(ctx,119,178,136,181,2); line(ctx,171,181,188,178,2); }
  }

  window.POSES = [
    { id:'sittande', title:'Sittande katt', level:'Nybörjare', steps:[
      {title:'Rita ytterkonturen',description:'Följ kattens yttre form, från öronspetsarna ner till tassarna och runt svansen.'},
      {title:'Lägg till innerlinjer',description:'Rita linjerna som skiljer huvudet från kroppen och smalbenen från tassarna. Lägg till tåstrecken.'},
      {title:'Lägg till ansiktet',description:'Rita två runda ögon, en liten nos och munnen mellan morrhåren.'},
      {title:'Färglägg katten',description:'Färglägg katten orange och lägg till ränder och rosiga kinder.'}], draw:sitting },
    { id:'liggande', title:'Liggande katt', level:'Nybörjare', steps:[
      {title:'Rita ytterkonturen',description:'Följ den låga formen runt öronen, ryggen, svansen och tassarna.'},
      {title:'Lägg till innerlinjer',description:'Rita där huvudet möter kroppen och där svansen ligger framför kroppen. Lägg till tåstrecken.'},
      {title:'Lägg till ansiktet',description:'Rita ögon, nos och mun. Lägg till morrhåren på kinden till höger.'},
      {title:'Färglägg katten',description:'Färglägg katten orange och placera ränder längs rygg och svans.'}], draw:lying },
    { id:'stracker', title:'Katt som sträcker sig', level:'Lite svårare', steps:[
      {title:'Rita ytterkonturen',description:'Följ formen från de utsträckta framtassarna upp över ryggen och runt den höga svansen.'},
      {title:'Lägg till innerlinjer',description:'Rita huvudets kant och linjerna mellan benen. Lägg till tåstrecken på tassarna.'},
      {title:'Lägg till ansiktet',description:'Rita ögon, nos och mun på det lutande huvudet. Fyll i de sista morrhåren.'},
      {title:'Färglägg katten',description:'Färglägg katten orange. Lägg ränder på ryggen och svansen och låt tassarna vara ljusa.'}], draw:stretch },
    { id:'gaende', title:'Gående katt', level:'Lite svårare', steps:[
      {title:'Rita ytterkonturen',description:'Följ formen från nosen över ryggen och runt svansen. Följ sedan de fyra benen och den lyfta tassen.'},
      {title:'Lägg till innerlinjer',description:'Rita linjerna som skiljer huvudet och benen från kroppen. Lägg till tåstrecken.'},
      {title:'Lägg till ansiktet',description:'Rita det synliga ögat och de två morrhåren på kinden.'},
      {title:'Färglägg katten',description:'Färglägg katten orange och lägg ränder på rygg och svans.'}], draw:walking },
    { id:'boll', title:'Katt som en boll', level:'Nybörjare', steps:[
      {title:'Rita ytterkonturen',description:'Följ formen runt öronen, den runda ryggen och tassarna längst ner.'},
      {title:'Lägg till innerlinjer',description:'Rita huvudets kant, tassarna och svansen som böjer sig framför kroppen.'},
      {title:'Lägg till ansiktet',description:'Rita två böjda streck för de slutna ögonen och lägg till nos och mun.'},
      {title:'Färglägg katten',description:'Färglägg katten orange, lägg ränder på pannan och svansen och låt tassarna vara ljusa.'}], draw:ball }
  ];
}());
