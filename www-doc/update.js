console.log("executing upgrade.js");

class WWWSource_
{
    constructor()
    {
        this.www = "www.zacharywartell.net/zxw-editor";
        this.buildDate = "2026-12-20 13:35:55 -0500"; //BUILDDATE
        this.appVersion = "0.1.64"; //APPVERSION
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