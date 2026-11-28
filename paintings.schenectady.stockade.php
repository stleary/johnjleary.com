<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 page = 'paintings.schenectady.stockade.php';
 document.write('<div style="font-size:30px"><b>Schenectady Stockade</b></div>');
 
 var images = new Array(
  'saint-georges-church-stockade-12x16',
  'house-schenectady-17x20',
  'backyard-view-stockade-24x20',
  'flags-street-stockade-18x24',
  'storefront-stockade-14x18',
  'mohawk-river-walk-stockade-16x20',
  'mom-and-dad-walk-schenectady-36x25'
 );
 var descr = new Array(
   "St George's Episcopal church. Built in 1759 and<br>"+
   "used as a barracks for Continental troops during the Revolution.",

   'House on the Mohawk River in Schenectady. <br>'+
   'Light is reflected off the river and plays on the light <br>'+
   'and shadows of  the house. If you look for awhile, you may <br>'+
   'be able to see this.',

   'View from the back of mom and dad\'s apartment in the Stockade.<br>'+
   'A neighbor in the top floor of the yellow house used to leave<br>'+
   'by the fire escape at 3:00 am.',

   'One of the historical markers in the Stockade neighborhood.',

   'Storefront, Stockade neighborhood.',

   'Mom and dad walking along the Mohawk River.',

   'Mom and dad walking in downtown Schenectady. This was a summer <br>'+
   'painting but mom thought dad made her look too fat so he made it <br>'+
   'winter and put them in bulky clothing.'
 )

<?php
 include 'renderPaintings.php';
?>
</script>
</div>
<?php
 include 'pageLinks.php';
 include 'commonEnd.php';
?>
