console.log("executing update.js");

class WWWSource_
{
    constructor()
    {
        //this.www = "www.zacharywartell.net/zxw-editor";
        this.www = "127.0.0.1:8082/zxw-editor";
        this.buildDate = "2026-12-20 23:12:48 -0500"; //BUILDDATE
        this.appVersion = "0.1.69"; //APPVERSION
    }    
}
const WWWSource = new WWWSource_();

if ((app.buildDate == undefined && app.appVersion == undefined) ||
    (app.buildDate != WWWSource.buildDate && app.appVersion != WWWSource.buildDate))
    {        
        const message=
            `An update is available:
                 Current:   BuildDate ${app.buildDate} Version: ${app.appVersion}
                    URL: ${document.URL}
                 Available: BuildDate ${WWWSource.buildDate} Version: ${WWWSource.appVersion}
                    URL: ${WWWSource.www}
            `;
        console.log(message);
        let doUpdate=confirm(message);
        if (doUpdate)
        {
            console.log("User chose update.");            
        }
        else
        {
            console.log("User chose no update.");
        }
    }