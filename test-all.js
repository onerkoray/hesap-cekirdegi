#!/usr/bin/env node
/*!
 * Pakette bulunan BUTUN testleri kosar.   node test-all.js
 *
 * Tek komut olmasinin sebebi: bu paket bir AYNA, site deposundan
 * uretiliyor. Uretim sirasinda bir yol duzeltmesi atlanirsa paket
 * sessizce bozuk cikabiliyor. Tuketici de katkici da tek komutla
 * butunun saglam oldugunu gorebilmeli.
 */
"use strict";
var fs = require("fs");
var path = require("path");
var cp = require("child_process");

function bul(dizin, out) {
  fs.readdirSync(dizin, { withFileTypes: true }).forEach(function (d) {
    var p = path.join(dizin, d.name);
    if (d.isDirectory()) { if (d.name !== "node_modules") bul(p, out); }
    else if (/test\.js$/.test(d.name)) out.push(p);
  });
  return out;
}

var dosyalar = bul(__dirname, []).sort();
var kalan = 0;
dosyalar.forEach(function (p) {
  var ad = path.relative(__dirname, p).split(path.sep).join("/");
  var r = cp.spawnSync(process.execPath, [p], { encoding: "utf8" });
  var son = (r.stdout || "").trim().split("\n").pop() || "";
  if (r.status !== 0) {
    kalan++;
    console.log("  BASARISIZ  " + ad);
    console.log((r.stderr || r.stdout || "").trim().split("\n").slice(-6)
      .map(function (x) { return "      " + x; }).join("\n"));
  } else {
    while (ad.length < 42) { ad += " "; }
    console.log("  tamam      " + ad + son);
  }
});
console.log("\n" + dosyalar.length + " test dosyasi, " + kalan + " basarisiz.");
process.exit(kalan ? 1 : 0);
