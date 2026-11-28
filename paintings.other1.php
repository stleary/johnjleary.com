<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.other1.php';
 document.write('<div style="font-size:30px"><b>Other Paintings, Part 1</b></div>');
  var images = new Array(
    'serenity-evening-at-champlain-18x12',
    'monet-Argenteuil-study-16x20',
    'egret-myrtle-beach-16x20',
    'bridge-with-skiffs-study-18x24'
  );

 var descr = new Array(
    'This may be dad\'s best work. Probably a<br>'+
    'recent work based on a Lake Champlain photo.',

    'Dad was never fond of this picture. It is a study based <br>'+
    'on Monet\'s &quot;Late Afternoon at Argenteuil&quot;.',

    'This is the mystery painting. Is it an egret or some other bird%3F<br>'+
    'Was it a classroom exercise or did it originate somewhere else%3F<br>'+
    'Dad placed this painting prominently in his home in Myrtle Beach, <br>'+
    'so he must have liked it.',

    'This may be another study. It does not look like any scene<br>'+
    'from the places where mom and dad lived.'
 );


<?php
 include 'renderPaintings.php';
?>
</script>
</div>
<?php
 include 'pageLinks.php';
 include 'commonEnd.php';
?>
