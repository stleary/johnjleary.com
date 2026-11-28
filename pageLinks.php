<script type="text/javascript">

var pageRefs = new Array(
 'paintings.schenectady.stockade.php',
 'paintings.maine.lighthouses.php',
 'paintings.maine.seaside.php',
 'paintings.maine.seaside2.php',
 'paintings.charlottesville.php',
 'paintings.myrtle.beach.php',
 'paintings.still.lifes.php',
 'paintings.other1.php',
 'paintings.other2.php'
);
 
var pageNames = new Array(
 'Schenectady Stockade',
 'Maine Lighthouses',
 'Maine Seaside part 1',
 'Maine Seaside part 2',
 'Charlottesville',
 'Myrtle Beach',
 'Still Lifes',
 'Other Paintings part 1',
 'Other Paintings part 2'
);

document.write('<div>');
document.write('<p>');
document.write('<p>');
for (i = 0; i < pageRefs.length; ++i) {
	if (page == pageRefs[i]) {
		document.write(pageNames[i]);
	} else {
		document.write('<a href="');
   		document.write(pageRefs[i]);
   		document.write('">');
   		document.write(pageNames[i]);
   		document.write('</a>');
	}
	document.write('<br>');
}

document.write('<p>');
document.write('<a rel="license" href="http://creativecommons.org/licenses/by-nc-nd/3.0/"><img alt="Creative Commons License" style="border-width:0" src="http://i.creativecommons.org/l/by-nc-nd/3.0/88x31.png" /></a><br /><span xmlns:dct="http://purl.org/dc/terms/" href="http://purl.org/dc/dcmitype/StillImage" property="dct:title" rel="dct:type">Paintings</span> by <a xmlns:cc="http://creativecommons.org/ns#" href="http://johnjleary.com" property="cc:attributionName" rel="cc:attributionURL">John J Leary</a> are licensed under a <br><a rel="license" href="http://creativecommons.org/licenses/by-nc-nd/3.0/">Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License</a>.');
document.write('</div>');


</script>
