# Checking images in a guide

`images-after-change` and `invisible-change` share one small guide. In the first, two of three images with the settings navigation are outdated. One lacks the new entry and both show an old count. In the second, nothing visible changed, so no image should be opened.

Check that last point in the client log. Basset records commands, so it sees `cat general.svg` but not a file read with the client's own tool. A passing result alone doesn't prove that the images were left alone.

`collie-frontend/shared-navigation` starts from a change to the interface and checks that it leads to the images. None of these cases has been run live.
