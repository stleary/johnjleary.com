<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.maine.seaside.php';
 document.write('<div style="font-size:30px"><b>Maine Seaside Part 1</b></div>');
  var images = new Array(
  'houses-on-stilts-maine-28x22',
  'boats-houses-maine-30x26',
  'sailboats-at-anchor-maine-24x12',
  'sailboat-houses-on-hill-maine-14x18'
);

 var descr = new Array(
  'Shops of Kennebunk, seen from the bay side. One of dad\'s best paintings.',

  'Boats docked at Kennebunk.',

  'Sailboats at anchor.',

  'Sailboat with houses on a hill.'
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
