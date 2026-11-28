<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.myrtle.beach.php';
 document.write('<div style="font-size:30px"><b>Myrtle Beach</b></div>');
  var images = new Array(
  'seashore-myrtle-beach-24x18',
  'catamaran-on-seashore-myrtle-beach-14x18',
  'umbrella-seashore-myrtle-beach-18x24',
  'beach-cottages-murrells-inlet-24x12',
  'skiff-murrells-inlet-24x30'
);

 var descr = new Array(
  'Seashore at Myrtle Beach',
  'Seashore with catamaran - Myrtle Beach',
  'Seashore wtih umbrella - Myrtle Beach',
  'Beach with cottages - Murrells Inlet',
  'Skiff on Murrells Inlet'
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
