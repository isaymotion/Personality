#!/bin/sh
# Usage: tools/extract_chapter.sh BOOK.pdf FIRST_PDF_PAGE LAST_PDF_PAGE OUT.txt
# Book page = PDF page - 21 (Ch. 1 starts at book p. 2 = PDF p. 23). Never commit the output.
pdftotext -f "$2" -l "$3" "$1" "$4" && wc -w "$4"
