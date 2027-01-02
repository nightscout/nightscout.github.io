# MongoDB Atlas Database

</br>

```{admonition} Too complicated? Not what you're looking for?
:class: seealso
Consider a hosted Nightscout service! Check for easier solutions [here](/index.md#nightscout-as-a-service).
```

</br>

```{card}
## MongoDB Atlas Database
![MongoDB Atlas](/vendors/img/Atlas.png)
^^^
MongoDB bought [mLab](https://twitter.com/chrisckchang/status/506959446753284096) in 2018 and shutdown its service in 2020. Most users migrated to MongoDB Atlas, using a free M0 database with a limited 512MB capacity. Leaving the database grow uncontrolled usually leads to a Nightscout crash.

**Pros**:
* The M0 cluster is free
* Nightscout was adapted to MongoDB Atlas

**Cons**:
* M0 clusters are designed for learning and testing, not production
* There is no warranty the M0 cluster will remain in the future
* A larger Flex cluster (5GB) costs up to 15$ per month (consider hosted Nightscout)
* A full M0 database crashes Nightscout, this is a common issue for DIY closed loop system users
```

</br>

```{note}
MongoDB Atlas regularly changes the site aspect. If you encounter a page not matching this documentation search for keywords like `not now`, `skip` or `later` to continue. Report discrepancies [here](https://github.com/nightscout/nightscout.github.io/issues/new).
```

</br>

## Create an Atlas database

a) Open a browser tab at: [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)

b) Enter your information, click `Continue` then `Create account`

<img src="./img/NewNS18.png"  width="400px" />

</br>

MongoDB Atlas will send you an email, if you don't receive it check your Spam folder.

<img src="./img/NewNS18b.png" width="400px" />

</br>

In the email you received from **MongoDB Atlas** (mongodb-atlas @ mongodb.com), click on `Verify email`

<img src="./img/NewNS18c.png" width="400px" />

</br>

Another browser tab will open with your confirmed MongoDB account, `Continue`.

<img src="./img/NewNS18d.png" width="400px" />

</br>

Enter some information (like below) and click `Finish`.

<img src="./img/NewNS18e.png" width="600px" />

</br>

If Atlas asks you to create an organization and a project first, give each of them a name (for example `Nightscout`), leave the other options as they are and click `Next` then `Create Organization` (or `Create Project`).

</br>

c) In your project overview, click `Create` below `Create a cluster`.

<img src="./img/NewNS19.png" width="300px" />

```{admonition} If you ever see this, just STOP
:class: danger
We're building a free cluster: you don't need to provide any billing information.
<img src="./img/NewNS19b.png" width="400px" />
```

</br>

d) Select `Free` (Atlas selects a paid cluster by default), make sure `Preload sample dataset` is not ticked, leave all other default values and click `Create Deployment`.

```{admonition} Free cluster only
:class: warning
Check the price shows `$0/hour` and `Free forever!` before you continue.
Do not preload the sample dataset: it uses space in your 512MB database.
```

<img src="./img/NewNS20.png" width="600px" />

</br>

e) Atlas creates your cluster, allows your current IP address and creates a database user for you. Copy the database `Username` and `Password` and keep them in a safe place.

```{admonition} Database credentials
:class: warning
These are not your Atlas **account** credentials.
Copy the password now: Atlas will not show it again.
```

<img src="./img/NewNS25.png" width="600px" />

Write down the password in the line below (yes, in this browser window you're reading now, unless you're reading a printed version). You’ll need it later.

<!-- <b>Database username</b> (write here ->) <input type="text" id="myUsr" value="click here, delete and put your own" size="30"> -->

| <b>Database password</b> (write here ->) <input type="text" id="myPwd" value="" size="30"> |
| ------------------------------------------------------------ |

</br>

Then click `Choose a connection method`.

f) Select `Drivers and Client Libraries`

<img src="./img/NewNS27.png" width="600px" />

</br>

g) Scroll down (do not change any value) and copy the connection string: click the `Copy` icon and paste it somewhere to edit it (like Notepad). Then click `Done`.

<img src="./img/NewNS28.png" width="600px" />

</br>

h) Paste the string in the line below (yes, in this browser window you're reading now, unless you're reading a printed version).

(paste here ->) <input type="text" id="myAtlas" value="" size="100">

</br>

```{hint}
It should be similar to this (the user name and `xxxxx` will be different):

`mongodb+srv://johndoe_db_user:<db_password>@cluster0.xxxxx.mongodb.net/`
```

</br>

i) In the left menu select `Database & Network Access` then `IP Access List`. Atlas only allowed your own IP address: click `Edit`.

<img src="./img/NewNS23.png" width="600px" />

</br>

j) In `Access List Entry` write `0.0.0.0/0` (mind these are all zeroes, not the letter O) then click `Confirm`.

```{warning}
If you don't allow access from anywhere (IP 0.0.0.0/0) Nightscout will not be able to access your database.
```

<img src="./img/NewNS24.png" width="600px" />

</br>

k) Wait until the status changes from `Pending` to `Active`.

<img src="./img/NewNS24b.png" width="500px" />

</br>

l) (Optional) Invent a name for your database, this is not a critical information (for example `myCGMitc`). Only letters and numbers, no spaces.

| Database Name (write here ->) <input type="text" id="mydB" value="" size="30"> |
| ------------------------------------------------------------ |

</br>

m) Click on the button `Generate` (just here below this line: in this browser window you're reading):

<button onclick="Generate()">⇒ Generate</button>

<p style="font-size:18px" id="result">The connection string will appear here</p>

</br>

<script>
var sFinalString = "Not defined yet";
function Generate()
{
  var sString = "Looks good!";
  var bAtlas = 0;
  var sAtlas = document.getElementById("myAtlas").value.trim();
  var sPwd = document.getElementById("myPwd").value;
  var sdB = document.getElementById("mydB").value;
  var iAS = sAtlas.search("://");
  if(iAS!=11) { sString = "Atlas URI should start with mongodb+srv://"; }
  else
  {
    var aPwd = sAtlas.match(/<(db_)?password>/);
    var iNet = sAtlas.search("mongodb.net");
    if(aPwd==null) { sString = "Atlas URI should contain &lt;db_password&gt;"; }
    else if(iNet==-1) { sString = "Atlas URI should contain mongodb.net"; }
    else
    {
      var sHead = sAtlas.substring(0, aPwd.index) + sPwd;
      var sHost = sAtlas.substring(aPwd.index + aPwd[0].length, iNet + 11);
      var sRest = sAtlas.substring(iNet + 11);
      if(sRest.charAt(0)=="/") sRest = sRest.substring(1);
      var iQm = sRest.indexOf("?");
      var sOptions = (iQm==-1) ? "" : sRest.substring(iQm);
      var sOlddB = (iQm==-1) ? sRest : sRest.substring(0, iQm);
      if(sOlddB=="<dbname>") sOlddB = "";
      sFinalString = sHead + sHost + "/" + (sdB!="" ? sdB : sOlddB) + sOptions;
      bAtlas = 1;
    }
  }
  if(bAtlas) document.getElementById("result").textContent = sFinalString;
  else document.getElementById("result").innerHTML = sString;
}
</script>
</br>

```{warning}
Keep this string safely aside, it is called your `MONGODB_URI`
```

</br>

n) If you want to do it manually: replace `<db_password>` with your database password as noted previously (in the example below `soo5ecret`) and add any database name you want at the end of the string, say `myCGMitc` for example. The result will be like this:

`mongodb+srv://johndoe_db_user:soo5ecret@cluster0.xxxxx.mongodb.net/myCGMitc`

```{hint}
**There should be NO `<` and NO `>` characters in the final string, neither for password nor for database name.**
```

</br>

You have completed a MongoDB Atlas database creation.
Now that you have **copied** the resulting `MONGODB_URI` string to a **safe place**, go back to the instructions page you were following.

</br>
