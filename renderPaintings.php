  for (i = 0; i < images.length; ++i) {
     var altName = images[i].replace(/-/g,' ');
     document.write('<a href="painting.php?name=');
     document.write(images[i]);
     document.write('.S20.png&back=');
     document.write(page); 
     document.write('&descr=');
     document.write(descr[i]);
     document.write('"> ');
     document.write('<img ');
     document.write('style="border:6px ridge #545565;" '); 
     document.write('src="files/images/paintings/');
     document.write(images[i]);
     document.write('.S20.th.png" ');
     document.write('alt="');
     document.write(altName);
     document.write('" ');
     document.write('title="');
     document.write(altName);
     document.write('" ');
     document.write('hspace=50 vspace=40 /></a> ');
  }
