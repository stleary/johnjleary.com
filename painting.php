<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<?php
   include 'paintingStart.php';
?>
<script type="text/javascript">
function getValue(varname)
{
  // First, we load the URL into a variable
  var url = window.location.href;

  // Next, split the url by the ?
  var qparts = url.split("?");

  // Check that there is a querystring, return "" if not
  if (qparts.length == 0)
  {
    return "";
  }

  // Then find the querystring, everything after the ?
  var query = qparts[1];

  // Split the query string into variables (separates by &s)
  var vars = query.split("&");

  // Initialize the value with "" as default
  var value = "";

  // Iterate through vars, checking each one for varname
  for (i=0;i<vars.length;i++)
  {
    // Split the variable by =, which splits name and value
    var parts = vars[i].split("=");
    
    // Check if the correct variable
    if (parts[0] == varname)
    {
      // Load value into variable
      value = parts[1];

      // End the loop
      break;
    }
  }
  
  // Convert escape code
  value = unescape(value);

  // Convert "+"s to " "s
  value.replace(/\+/g," ");

  // Return the value
  return value;
}
function writeText() {
 var name = getValue("name");
 var back = getValue("back");
 var descr = getValue("descr");
 document.write('<div style="font-size:30px"><img src="files/images/paintings/');
 document.write(name);
 document.write('" style="border-style: double; border-color:#000"/>');
 document.write('<p><p>');
 document.write(descr)
 document.write('<p><p>');
 document.write('<a href="');
 document.write(back);
 document.write('">Back</a></div>');

}
</script>
</head>

<body onload="writeText()">


<?php
   include 'commonEnd.php';
?>
