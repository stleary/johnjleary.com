<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.still.lifes.php';
 document.write('<div style="font-size:30px"><b>Still Lifes</b></div>');
  var images = new Array(
  'inglenook-still-life-24x18',
  'lillies-still-life-20x24',
  'mums-still-life-18x24',
  'tea-still-life-16x20'
);

 var descr = new Array(
  'Still life with wine. The task in this painting was to represent bottles <br>'+
  'and fruit realistically',

  'Still life with lillies',

  'Still life with mums',

  'Still life with tea. After the painting was completed, the cat ran across the<br>'+
  'table and broke every piece except the vase. Mom had wanted to keep all of these<br>'+
  'pieces, so dad was very apologetic.'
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
