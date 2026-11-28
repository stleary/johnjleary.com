<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.maine.seaside2.php';
 document.write('<div style="font-size:30px"><b>Maine Seaside Part 2</b></div>');
  var images = new Array(
  'house-shore-maine-20x24',
  'house-lobster-traps-maine-14x18',
  'boats-at-pier-maine-16x20',
  'village-inlet-maine-18x24',
  'cadillac-mountain-20x24'
);

 var descr = new Array(
  'House near the shore.',

  'House with lobster traps.',

  'Boats at a pier.',

  'Village inlet.',
  'Cadillac Mountain Beach'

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
