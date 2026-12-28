# Dropbox Image URL Extractor

[View the userscript](dropbox-image-bulk-url-extractor) · [Install](#how-to-install) · [Troubleshoot](#faq--troubleshooting)

**What gets copied?** The script scrolls through the listing, collects matching file links and writes one URL per line. It selects links by page markup and the `dl=0` parameter. It does not inspect file contents or restrict matches to images. Check a mixed folder before sharing the results.

If the count looks low, compare it with a small folder you control. The scan stops when a pass finds no new URLs, so a slow page can produce a partial list. Keep shared links out of screenshots and bug reports.

The script changes a trailing `?dl=0` to `?raw=1`. A link with other query parameters may stay unchanged.

## Screenshots

Floating button in the bottom right of your browser window:

<img width="183" alt="image" src="https://user-images.githubusercontent.com/16804423/235328108-d8626a80-460e-4f30-9c0e-de156ad63897.png">

Click the button and matching links are copied to your clipboard

<img width="380" alt="image" src="https://user-images.githubusercontent.com/16804423/235328460-ca13958b-c607-4cc4-802f-17598df1d44a.png">

Paste all your URLs:

<img width="1267" alt="CleanShot 2023-04-29 at 16 40 11@2x" src="https://user-images.githubusercontent.com/16804423/235328423-5da886c8-24bf-4087-a354-5f64b3f52820.png">


## How to Install

1.  Install the Tampermonkey browser extension from the [official website](https://www.tampermonkey.net/).
2.  Open the Tampermonkey dashboard and go to the "Utilities" tab.
3.  Under "URL," paste the raw URL of the script file (e.g., `https://raw.githubusercontent.com/tyhallcsu/dropbox-image-url-extractor/main/dropbox-image-bulk-url-extractor`) and click "Import."
4.  Confirm the installation when prompted.

## How to Use

1.  Navigate to a Dropbox folder page containing images.
2.  Click the "Copy all URLs" button that appears in the bottom right corner of the page.
3.  The script will scroll through the listing, collect matching links, and copy them to your clipboard.
4.  The button will display the number of URLs copied and will be temporarily disabled for 3 seconds before becoming active again.

## Downloads and history

[Current source](dropbox-image-bulk-url-extractor) · [Change history](https://github.com/tyhallcsu/dropbox-image-url-extractor/commits/main/) · [Greasy Fork listing](https://greasyfork.org/en/scripts/465164-bulk-export-dropbox-image-urls-2023)

## FAQ / Troubleshooting

Nothing appears bottom right:

-   Try again on another Dropbox folder page.
-   Make sure the Tampermonkey extension is enabled and the script is installed.
-   If issue persists, see [Viewing UserJS Logs](https://github.com/tyhallcsu/dropbox-image-url-extractor/#viewing-userjs-logs).

## Viewing UserJS Logs

-   Open your web browser's Inspect Element and navigate to its Console.
-   Locate the following **[UserScript] < message >** (you can filter your Console by entering **UserScript** or **[**).
-   Feel free to screenshot any error messages to the [GitHub](https://github.com/tyhallcsu/dropbox-image-url-extractor/issues) for additional help.
-   If nothing appears, this means the script is not executing at all.

## Configuration

You can adjust the `SECONDS_TO_WAIT_FOR_SCROLL` constant in the script to change the amount of time the script waits for new images to load after scrolling to the bottom of the page.

## Contacts

[GitHub](https://github.com/tyhallcsu)

[Twitter](https://twitter.com/sharmanhall)

[Greasy Fork](https://greasyfork.org/en/users/866731) [ALT](https://greasyfork.org/en/scripts/465164-bulk-export-dropbox-image-urls-2023)

[Sleazy Fork](https://sleazyfork.org/en/users/866731) [ALT](https://sleazyfork.org/en/scripts/465164-bulk-export-dropbox-image-urls-2023)

[OpenJS](https://www.openjs.com/scripts/)

[Open UserJS:](https://openuserjs.org/users/sharmanhall/scripts)

[Gist (GitHub):](https://gist.github.com/tyhallcsu/89d6c672f93e94cbd651354b587306b4)

[Dropbox](https://www.dropboxforum.com/t5/View-download-and-export/Export-Bulk-Dropbox-Image-Folder-URLs/td-p/677302)

Tyler Hall Tech

## Disclaimer

This script is provided "as is" without warranty of any kind. Use it at your own risk. The author is not responsible for any consequences resulting from the use of this script.

----------

## License

This project is licensed under the MIT License. See the [LICENSE](https://github.com/tyhallcsu/dropbox-image-url-extractor/blob/main/LICENSE) file for details.

## Author

-   Tyler Hall Tech
