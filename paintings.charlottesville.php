<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.charlottesville.php';
 document.write('<div style="font-size:30px"><b>Charlottesville</b></div>');
  var images = new Array(
  'historical-home-charlottesville-22x28',
  'wheat-field-virginia-18x24',
  'barn-road-virginia-24x18',
  'farm-with-house-and-tree-virginia-20x30',
  'barn-pond-18x24'
);

 var descr = new Array(
  'Historical home in Charlottesville. The instructor did not like the way<br>'+
  'dad painted the tree on the left, and made him paint it over again',
  'Virginia byways - wheat field.',
  'Virginia byways - barn. Notice how much the trees have improved.',
  'Virginia byways - farmhouse with car',
  'Virginia byways - barn with pond'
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
