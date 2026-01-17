const fs = require("fs")
async function downloadFlag(countryCode){
    console.log("downloading " + countryCode)
    const fileName = countryCode + ".png"
    const flag = new DataView(await (await fetch("https://bonk.io/graphics/flags/" + fileName)).arrayBuffer())
    fs.writeFileSync("flags/" + fileName, flag)
}
if (!fs.existsSync("flags/")) fs.mkdirSync("flags/")
const code = fs.readFileSync("deobfuscated/alpha2s.js", {encoding: "utf8"}) // don't forget to add "noflags" after "node bonkdeobf.js" if it's the newest version
const varName = ((code.match(/[a-zA-Z0-9_\$]+\.europeanunion = true;/)[0]).split(".")[0]).trim()
for (const a of code.matchAll(new RegExp(varName + "\\.(.+) = ", "g"))){
    downloadFlag(a[1])
}