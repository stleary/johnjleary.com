Recovery in case this account gets hacked (again): 
cd ~/public_html
rm -r -f *
tar xvf johnjleary.tar
Use the tar file on my home pc.


How to convert a painting image:

File name convention: 
You must follow this convention when naming painting files.
The large file should be called something like
16x20-heron.S20.png.  S20= resized to 10%. 
16x20-heron.S20.th.png th= thumbnail
If you change .S20.png to another value 
then recode the for loop
to create the new name from the array name.

1. Start with the .tif file provided by the imaging company. 
This file may be 2x or 4x the size needed to actually store
the image data. This file should have been saved using no 
compression, although that does not appear to be critical. 
Use FastStone to save the file in .png format.

2. The .png file should not have lost any detail from the original
.tif. For example the image detail information will show the same
pixel dimensions as the original. Rename, resize and save another
.png version of this file. The resize should be to 10% or 20%
of the original size. For example, a 10% resize will reduce
a 14x18 image which is 5400x7200 pixels to about 540x720 pixels.
Maintain the existing aspect ratio for this image.
This will be your large image which is shown when the viewer clicks
the thumbnail.

3. Rename, resize and save another .png version from the 10%  
resized image that was the output of step 2. Resize to a fixed
number of pixels: 200 px in height.  This is your thumbnail image
and the resize will give all of the thumbnails a uniform appearance 
on the page. Maintain the existing aspect ratio for this image too.
This should reduce the image to less than 100k. It is a fairly
substantial size for a thumbnail, but provides an easily viewed image.

4. The individual painting pages are named paintings.*.php.
Flow centered layout is used, so the actual number of images that
will fit depends on the width of the thumbnails. The paintings are
organized by location. Once a location page fills up, just add
another with a page indicator (1, 2...). New pages are tracked in
pageLinks.php. Each page has to be entered into 2 arrays: php filename
and display name.

5. Within each page, new paintings are added to the images array
and the descr array. Images contains the filenames, truncated just
before the S20 substring. Descr contains whatever descriptive info
you can come up with. You won't know if you have overflowed a page
until you upload it and view it.

Notes:
If you need to resize the paintings page, the only way to do this
is to edit commonStart.php and increase the .content height attribute.
This increases the size of all other pages as well.
 
  
