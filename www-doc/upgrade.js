console.log("executing upgrade.js");

class WWWSource_
{
    constructor()
    {
        this.www = "www.zacharywartell.net/zxw-editor";
        this.buildDate = "2026-12-20 10:40:08 -0500"; //#SCRIPT-BUILDDATE
        this.appVersion = "0.1.46"; //#SCRIPT-APPVERSION
    }    
}
const WWWSource = new WWWSource_();

if ((app.buildDate == undefined && app.appVersion == undefined) ||
    (app.buildDate != WWWSource.buildDate && app.appVersion != WWWSource.buildDate))
    {
        console.log(
            `An update is available:
                 Current:   BuildDate ${app.buildDate} Version: ${app.appVersion}
                    URL: ${document.URL}
                 Available: BuildDate ${WWWSource.buildDate} Version: ${WWWSource.appVersion}
                    URL: ${WWWSource.www}
            `);
    }