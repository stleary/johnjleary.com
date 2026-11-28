<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 page = "paintings.maine.lighthouses.php"
 document.write('<div style="font-size:30px"><b>Maine Lighthouses</b></div>');
 /*
 page = pageRefs[1];
 document.write('<div style="font-size:30px"><b>');
 document.write(pageNames[1]);
 document.write('</b></div>');
 */

 var images = new Array(
  'cape-neddick-lighthouse-maine-28x22',
  'portland-head-lighthouse-maine-36x32',
  'pemaquid-point-lighthouse-maine-16x20',
  'grindle-point-lighthouse-maine-16x20'
 );

 var descr = new Array(
  'The Cape Neddick lighthouse is identified by the white<br>'+
  'fence which follows the contour of the hill',

  'The Portland Head lighthouse is identified by the <br>'+
  'distinctive white house in the foreground',

  'Each lighthouse painting was intended to solve a particular<br>'+
  'technical problem. The Pemaquid lighthouse problem was to <br>'+
  'work on the representation of the rocks along the shore.',

  'The Grindle Point lighthouse identification may or may not be correct. <br>'+
  'But few Maine lighthouses are found in village settings. The nearby<br>'+
  'house, which in real life is connected to the lighthouse, was another clue.'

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
