<!-- put page title here -->
<title>Stories of Ireland</title> 


<!-- put page-specific style here -->
<style type="text/css">
<!--
 .logo{
    position: absolute; 
	top: 10px; 
	left: 325px; 
	padding: 5px;
	font-family: "Times New Roman", Times, serif;
	font-size: 30px;

 }
-->
</style>

<!-- put inline scripts here -->
<script>
 function showTheFirstCasualty() {
	 var contents = document.getElementsByName("content");
	 var content = contents.item(0);
	 for (var node = content.firstChild(); node != null; node = node.nextSibling())     {
		 content.removeChild(node);
	 }
	 var n = document.createTextNode("Hello world");
	 content.appendChild(n);
	 
 }
 
function showWindow(str) {
	window.open(str)
	return false;
}


//Pictures to switch inbetween

var Rollpic1 = "files/images/snap2.jpg";
var Rollpic2 = "files/images/snap1.jpg";
var Rollpic3 = "files/images/snap3.png";
var Rollpic4 = "files/images/snap4.png";
var Rollpic5 = "files/images/snap5.png";

//Start at the what pic:
var PicNumber=1;
//Number of pics:
var NumberOfPictures=5;
//Time between pics switching in secs
var HowLongBetweenPic=5;

//SwitchPic Function
function SwitchPic(counter){

	if(counter < HowLongBetweenPic){
	
		counter++;
		
		//DEBUG in the status bar at the bottom of the screen
		// window.status="Switch picture at 5 : "+counter+" PicNumber: "+PicNumber+" ";
		
		//Display pic in what <IMG> tag roll is what I called the image
		document.roll.src = eval("Rollpic" + PicNumber);
		
		//function calls itself
		CallSwitchPic=window.setTimeout("SwitchPic("+counter+")",1500); 
		
		}
		
		else{
			//if its not the last picture goto the next picture
			if(PicNumber < NumberOfPictures){
				PicNumber++;
				SwitchPic(0);
			}
			//its the last picture go to the first one
			else{
				PicNumber=1;
				SwitchPic(0);
				}
	
		}

}



// Stop hiding from old browsers -->
</script>
<script type="text/javascript">var switchTo5x=true;</script><script type="text/javascript" src="http://w.sharethis.com/button/buttons.js"></script>
<script type="text/javascript">stLight.options({publisher:'3ba27d8b-7c64-4a99-8278-f98912eaa2e9'});</script>
</head>

<body onLoad="SwitchPic(0)">

<div class="container">
 <div class="header">
  <img src="snap1.jpg" name="roll"
    alt="John J Leary" 
    class="snap" 
    style="position: absolute; top: 10px; left: 75px; width: 200px"
   />
  <div class="logo">
   <h1>John J. Leary</h1>
   <h3>Stories Based on Irish History</h3>
  </div>
  <div style="position: absolute; top: 220px; right: 76px;">
   <span  class='st_facebook' ></span><span  class='st_gbuzz' ></span><span  class='st_twitter' ></span><span  class='st_sharethis' ></span>
  </div>
 </div>
 <div class="nav">
  <div class="navLink" style="position: absolute; top: 10px; left: 80px; width: 80px">
   <a href="index.php">
    <img src="files/images/books.png">
   </a>
  </div>
  <div class="navLink" style="position: absolute; top: 10px; left: 165px; width: 150px">
   <a href="paintings.overview.php">
    <img src="files/images/paintings.png" />
   </a>
  </div>
  <div class="navLink" style="position: absolute; top: 10px; left: 330px; width: 150px">
   <a href="timesUnionObit.pg1.php">
    <img src="files/images/theAuthor.png" />
   </a>
  </div>
  <div class="navLink" style="position: absolute; top: 8px; left: 500px; width: 400px">
   <img src="files/images/navBar400.png" />
  </div>
 </div>
  
 <div class="content" style="background-image:url(files/images/blend.png); " name="content">
