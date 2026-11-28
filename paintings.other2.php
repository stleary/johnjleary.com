<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'commonStart.php';
   include 'jjlearyStart.php';
?>


<div>
<script type="text/javascript">
 var page = 'paintings.other2.php';
 document.write('<div style="font-size:30px"><b>Other Paintings, Part 2</b></div>');
  var images = new Array(
    'portrait-of-dad-by-hodgins-20x16',
    'prison-basketball-unfinished-york-24x30',
    'warners-hill-altamont-unfinished-24x18',
    'daysailer-inlet-champlain-16x20',
    'death-of-jfk-24x36'
  );

 var descr = new Array(

    'This is a portrait of dad by one his teachers. The lesson was, <br>'+
    '&quot;First find some distinctive features, then the rest of the portrait<br>'+
    'will follow&quot;. For dad, the features were his hat, glasses and beard.',

    'This unfinished work is the only painting we know came from York PA. <br>'+
    'Dad rarely sketched scenes in real life, but this was an exception.<br>'+
    'As it turns out, the guards came out to challenge him for hanging around <br>'+
    'the prison where the basketball game was being played.',

    'This was one of dad\'s last works. He painted Warner\'s Hill from memory, <br>'+
    'as seen from the family home. Anyone who has been in Altamont around Christmas <br>'+
    'will recognize this scene. This is an unfinished work.',

    'This painting may have been based on a picture, but it looks like<br>'+
    'it could have come from Lake Champlain.',

    'The task in this painting was to show emotion on people\'s faces.<br>'+
    'Dad chose the assasination of John Kennedy as his subject.'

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
