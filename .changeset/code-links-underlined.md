---
'@whatsaaaa/design-system': patch
---

A link in prose whose text is code, such as the name of a package, keeps its underline, as every other link in prose does. It had only the link color, which is too close to the color of plain code to tell the two apart: 1.19:1 on the light theme and 1.29:1 on the dark one. The underline is drawn under the code, as thick and as far below the text as under any other link, and shows in forced colors too.
