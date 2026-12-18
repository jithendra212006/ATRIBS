"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ---------------------------------------------------------------
   ATRIBS logo loader (cinematic)

   The logo is drawn as vector shapes traced from the logo image,
   so it needs no image file and no font.

   Opening
   1. A diamond frame draws itself, the white fills in.
   2. The red figure sweeps up, the head drops in and bounces,
      the smile draws on.
   3. A thin line of light runs along the wordmark, then the red
      and teal blocks open out of it like a shutter.
   4. A T R I B S rise out of the blocks, one after another.
   5. One streak of light crosses the wordmark.

   Ending
   The camera dives into the diamond: the logo scales up from the
   diamond centre, blurs and fades while the dark screen splits
   (top half up, bottom half down) and the page is revealed.

   A vignette sits behind the logo and fine film grain over it.
---------------------------------------------------------------- */

const RED = "#e50e1e";
const TEAL = "#0d4457";
const BG = "#05070a";
const EASE = [0.16, 1, 0.3, 1];
const SPLIT = [0.76, 0, 0.24, 1];

// Everything below is drawn inside a 2560 x 812 box
const VB_W = 2560;
const VB_H = 812;

// diamond frame, centre line of the stroke (starts at the left corner)
const DIAMOND = "M17.2 427.0 L347.5 96.7 L675.3 424.5 L345.0 754.8 Z";
const DIAMOND_STROKE = 20.1;
const DIAMOND_CX = 346.2;
const DIAMOND_CY = 425.8;

const FIGURE =
  "M442 146 L433 146 L432 147 L430 147 L421 153 L418 154 L413 159 L410 160 L406 164 L402 166 L399 166 L399 168 L397 172 L392 177 L385 187 L376 197 L356 227 L348 243 L342 252 L334 269 L332 271 L331 275 L323 290 L323 292 L320 297 L320 299 L316 306 L316 308 L314 311 L312 318 L309 323 L312 330 L312 336 L311 337 L311 339 L305 346 L299 349 L297 353 L295 361 L291 369 L290 374 L288 377 L288 380 L287 381 L285 389 L283 392 L283 394 L280 401 L280 404 L277 410 L274 421 L272 424 L271 431 L270 432 L270 434 L269 435 L269 437 L268 438 L268 440 L267 441 L267 443 L266 444 L266 446 L265 447 L265 449 L257 471 L256 479 L255 480 L255 482 L247 504 L247 507 L244 514 L244 517 L243 518 L243 520 L240 527 L240 530 L236 540 L236 543 L232 553 L232 556 L229 563 L227 573 L225 576 L225 579 L224 580 L223 587 L220 594 L220 597 L217 604 L214 607 L215 609 L215 615 L208 631 L207 641 L199 663 L198 671 L193 683 L192 691 L191 692 L191 696 L185 711 L184 719 L183 720 L179 734 L177 737 L177 741 L176 742 L173 757 L172 758 L172 760 L169 767 L169 770 L168 771 L168 775 L167 776 L167 780 L166 781 L166 786 L167 786 L172 780 L173 777 L176 773 L177 769 L181 764 L185 755 L190 749 L199 732 L205 724 L209 715 L219 700 L224 689 L227 686 L239 667 L242 664 L247 655 L252 650 L255 649 L255 647 L257 643 L261 639 L264 634 L273 624 L277 618 L285 610 L285 609 L293 601 L293 600 L310 584 L311 584 L320 576 L330 571 L334 571 L335 570 L344 570 L345 571 L349 571 L359 576 L363 579 L388 605 L388 606 L395 614 L401 624 L413 639 L421 652 L424 655 L428 652 L426 648 L426 639 L425 638 L425 624 L424 623 L424 610 L423 609 L422 557 L421 556 L421 462 L422 461 L422 428 L423 427 L423 404 L424 403 L424 390 L425 389 L426 362 L425 362 L419 356 L417 351 L417 345 L419 340 L424 335 L427 334 L431 330 L430 328 L431 308 L432 307 L432 299 L433 298 L433 293 L434 292 L434 287 L435 286 L435 280 L436 279 L436 272 L437 271 L437 265 L438 264 L439 250 L440 249 L440 244 L441 243 L441 239 L442 238 L444 221 L446 216 L448 214 L447 212 L447 196 L448 195 L448 192 L450 187 L450 180 L451 179 L451 173 L452 172 L452 161 L448 151Z";
const SMILE =
  "M278 319 L279 325 L281 327 L281 328 L292 339 L293 339 L300 346 L301 348 L302 348 L304 350 L309 351 L315 354 L319 358 L323 359 L324 360 L326 360 L327 361 L329 361 L338 366 L340 366 L341 367 L346 367 L347 368 L351 368 L352 369 L356 369 L357 370 L366 370 L367 371 L382 371 L386 369 L391 369 L392 368 L407 367 L408 366 L411 366 L415 364 L417 362 L419 362 L420 361 L426 361 L430 356 L433 355 L435 353 L442 349 L449 343 L450 343 L454 335 L454 333 L452 329 L448 325 L445 325 L443 324 L442 325 L438 326 L435 329 L432 330 L427 335 L420 338 L415 343 L411 344 L410 345 L403 346 L395 350 L392 350 L391 351 L380 351 L379 352 L377 351 L357 351 L347 346 L344 346 L340 344 L337 344 L334 342 L332 342 L330 340 L328 340 L322 337 L319 334 L318 334 L310 325 L308 324 L305 324 L293 312 L291 311 L284 311 L282 312 L280 314 L279 318Z";
const HEAD = { cx: 479.7, cy: 66.8, r: 56.8 };

// wordmark blocks
const BOX_Y = 164;
const BOX_H = 540;
const RED_BOX = { x: 726, w: 676 };
const TEAL_BOX = { x: 1402, w: 1153 };
const BAND_X = 726;
const BAND_W = 1829;
const SEAM_Y = BOX_Y + BOX_H / 2;

const LETTERS = [
  {
    ch: "A",
    d: "M957 212 L955 212 L951 218 L951 220 L948 225 L948 227 L929 265 L928 270 L924 276 L924 278 L912 302 L912 304 L900 327 L900 329 L896 336 L894 343 L891 349 L889 351 L887 358 L876 379 L876 381 L873 386 L873 388 L867 400 L865 402 L865 404 L861 411 L861 413 L845 445 L843 452 L825 488 L825 490 L821 497 L821 499 L817 506 L817 508 L807 527 L807 529 L800 542 L800 544 L787 570 L787 572 L785 574 L784 579 L780 585 L780 587 L777 592 L777 594 L772 603 L772 605 L768 611 L768 614 L760 629 L760 631 L754 643 L754 645 L753 646 L753 650 L754 651 L761 651 L762 652 L765 652 L766 651 L800 651 L801 652 L813 652 L814 651 L818 651 L819 652 L826 652 L827 651 L829 651 L832 647 L833 642 L836 637 L838 630 L843 621 L843 619 L855 594 L855 592 L857 589 L859 582 L863 575 L863 573 L864 571 L868 568 L1036 568 L1039 570 L1043 578 L1044 583 L1048 590 L1050 597 L1056 609 L1059 619 L1070 641 L1070 643 L1072 646 L1073 650 L1077 652 L1114 652 L1115 651 L1135 651 L1136 652 L1140 652 L1141 651 L1150 651 L1151 650 L1151 646 L1149 643 L1147 636 L1142 627 L1140 620 L1135 611 L1135 609 L1132 604 L1132 602 L1127 593 L1127 591 L1119 575 L1117 568 L1105 544 L1105 542 L1103 539 L1103 537 L1101 534 L1099 527 L1087 503 L1086 498 L1079 484 L1077 477 L1066 455 L1066 453 L1059 439 L1059 437 L1056 432 L1056 430 L1050 419 L1050 417 L1047 412 L1047 410 L1042 401 L1042 399 L1036 388 L1036 386 L1032 379 L1032 377 L1023 359 L1022 354 L1015 341 L1015 339 L1012 334 L1012 332 L1007 323 L1007 321 L1002 312 L1002 310 L991 288 L990 283 L984 272 L983 268 L981 266 L981 264 L978 259 L978 257 L975 252 L975 250 L972 245 L972 243 L966 232 L966 230ZM952 370 L953 370 L957 374 L960 384 L965 393 L965 395 L968 400 L968 402 L971 407 L971 409 L975 416 L976 421 L980 427 L981 432 L983 434 L984 439 L990 451 L990 453 L996 464 L996 466 L1000 474 L1001 479 L1007 490 L1007 492 L1011 500 L1011 502 L1008 505 L897 505 L894 502 L895 495 L898 490 L900 483 L905 474 L905 472 L910 463 L911 458 L918 444 L918 442 L927 424 L927 422 L931 414 L931 412 L939 397 L939 395 L942 390 L943 385 L948 376 L948 374Z",
  },
  {
    ch: "T",
    d: "M1094 231 L1090 234 L1090 294 L1094 297 L1185 297 L1189 301 L1189 649 L1191 651 L1194 651 L1195 652 L1257 652 L1258 651 L1261 651 L1263 649 L1263 302 L1264 300 L1268 297 L1358 297 L1362 294 L1362 289 L1363 288 L1363 256 L1362 255 L1362 250 L1363 249 L1363 237 L1362 236 L1362 234 L1358 231Z",
  },
  {
    ch: "R",
    d: "M1454 231 L1451 234 L1451 648 L1452 650 L1455 652 L1464 652 L1465 651 L1520 651 L1522 649 L1522 495 L1525 491 L1527 490 L1532 490 L1533 491 L1535 491 L1542 499 L1545 506 L1547 508 L1549 513 L1554 520 L1557 527 L1559 529 L1564 539 L1566 541 L1570 550 L1575 557 L1577 562 L1579 564 L1581 569 L1587 578 L1590 585 L1595 592 L1601 605 L1605 610 L1609 619 L1611 621 L1616 631 L1618 633 L1625 648 L1628 651 L1631 651 L1632 652 L1634 651 L1693 651 L1694 652 L1700 652 L1701 651 L1702 652 L1706 652 L1707 651 L1709 651 L1710 649 L1706 643 L1704 638 L1702 636 L1695 623 L1691 618 L1687 610 L1683 605 L1679 596 L1675 591 L1668 578 L1664 573 L1662 568 L1656 560 L1653 553 L1643 538 L1641 533 L1633 521 L1631 516 L1625 508 L1623 503 L1616 493 L1614 488 L1610 483 L1610 480 L1612 477 L1629 470 L1631 468 L1636 466 L1638 464 L1647 459 L1669 438 L1680 422 L1690 401 L1691 395 L1694 388 L1695 376 L1696 375 L1696 340 L1695 339 L1694 327 L1691 319 L1691 316 L1686 305 L1686 303 L1683 298 L1683 296 L1670 277 L1656 263 L1651 260 L1646 255 L1630 246 L1628 246 L1615 240 L1612 240 L1605 237 L1597 236 L1596 235 L1591 235 L1590 234 L1586 234 L1585 233 L1579 233 L1578 232 L1565 232 L1564 231ZM1525 296 L1527 295 L1566 295 L1567 296 L1573 296 L1574 297 L1583 298 L1591 302 L1593 302 L1603 308 L1616 322 L1623 337 L1623 341 L1624 342 L1624 346 L1625 347 L1625 369 L1624 370 L1623 380 L1613 400 L1597 415 L1581 423 L1571 425 L1567 427 L1562 427 L1561 428 L1531 428 L1530 429 L1527 429 L1523 426 L1522 424 L1522 300Z",
  },
  {
    ch: "I",
    d: "M1770 231 L1767 235 L1767 499 L1768 500 L1768 637 L1767 638 L1767 647 L1769 651 L1776 651 L1777 652 L1782 652 L1783 651 L1838 651 L1840 649 L1840 233 L1837 231Z",
  },
  {
    ch: "B",
    d: "M1913 233 L1913 650 L1918 652 L1924 652 L1925 651 L2059 651 L2060 650 L2069 650 L2070 649 L2076 649 L2077 648 L2083 648 L2084 647 L2092 646 L2096 644 L2099 644 L2100 643 L2111 640 L2124 634 L2126 632 L2131 630 L2134 627 L2140 624 L2145 619 L2146 619 L2160 604 L2166 595 L2168 590 L2170 588 L2171 584 L2175 577 L2175 575 L2179 565 L2179 561 L2180 560 L2180 556 L2181 555 L2181 550 L2182 549 L2182 522 L2181 521 L2181 513 L2179 508 L2178 500 L2175 494 L2174 489 L2172 487 L2171 483 L2168 479 L2167 476 L2162 470 L2160 466 L2142 449 L2120 437 L2112 435 L2109 432 L2109 430 L2112 427 L2117 425 L2119 423 L2125 420 L2134 411 L2135 411 L2145 400 L2155 383 L2155 381 L2159 371 L2160 363 L2161 362 L2161 358 L2162 357 L2162 331 L2161 330 L2161 325 L2160 324 L2160 320 L2159 319 L2159 314 L2156 308 L2155 302 L2147 286 L2138 273 L2120 256 L2117 255 L2112 251 L2103 247 L2099 244 L2097 244 L2091 241 L2089 241 L2079 237 L2076 237 L2075 236 L2071 236 L2070 235 L2066 235 L2065 234 L2061 234 L2060 233 L2054 233 L2053 232 L2034 232 L2033 231 L1916 231ZM1987 468 L2047 468 L2048 469 L2052 469 L2057 471 L2065 472 L2082 480 L2086 484 L2087 484 L2093 490 L2099 499 L2104 512 L2104 518 L2105 519 L2105 540 L2104 541 L2104 546 L2101 552 L2101 554 L2094 566 L2081 578 L2074 581 L2072 583 L2070 583 L2067 585 L2065 585 L2061 587 L2058 587 L2057 588 L2051 588 L2050 589 L2044 589 L2043 590 L1992 590 L1991 591 L1987 590 L1984 586 L1984 472ZM1987 296 L1989 295 L2036 295 L2037 296 L2046 296 L2047 297 L2051 297 L2068 304 L2082 317 L2085 323 L2087 325 L2087 327 L2089 330 L2089 332 L2091 336 L2091 344 L2092 345 L2091 364 L2090 365 L2089 370 L2083 381 L2070 395 L2054 403 L2048 404 L2047 405 L2037 406 L2036 407 L1995 407 L1994 408 L1991 408 L1990 407 L1987 407 L1984 403 L1984 300Z",
  },
  {
    ch: "S",
    d: "M2398 228 L2391 228 L2390 227 L2376 226 L2375 225 L2349 225 L2348 226 L2338 226 L2337 227 L2327 228 L2326 229 L2319 230 L2318 231 L2312 232 L2306 235 L2301 236 L2292 241 L2290 241 L2282 245 L2264 257 L2245 277 L2240 286 L2237 289 L2236 293 L2230 304 L2230 306 L2228 310 L2228 313 L2227 314 L2227 317 L2226 318 L2226 322 L2225 323 L2225 327 L2224 328 L2224 337 L2223 338 L2224 365 L2225 366 L2225 370 L2228 377 L2229 384 L2236 397 L2236 399 L2238 401 L2244 412 L2253 422 L2253 423 L2261 431 L2262 431 L2268 437 L2273 440 L2281 447 L2290 452 L2304 462 L2309 464 L2311 466 L2316 468 L2318 470 L2323 472 L2325 474 L2342 483 L2347 487 L2350 488 L2358 494 L2367 499 L2371 503 L2377 507 L2387 518 L2388 521 L2390 523 L2392 527 L2393 532 L2395 535 L2395 540 L2396 541 L2396 552 L2395 553 L2395 558 L2388 572 L2376 584 L2373 585 L2371 587 L2359 592 L2356 592 L2351 594 L2346 594 L2345 595 L2337 595 L2336 596 L2313 596 L2312 595 L2304 595 L2299 593 L2288 592 L2282 589 L2276 588 L2273 586 L2271 586 L2268 584 L2261 582 L2256 579 L2254 579 L2246 575 L2244 573 L2240 572 L2231 566 L2228 566 L2227 568 L2227 634 L2231 638 L2235 639 L2240 642 L2245 643 L2250 646 L2252 646 L2259 649 L2262 649 L2266 651 L2269 651 L2273 653 L2280 654 L2281 655 L2287 655 L2288 656 L2292 656 L2293 657 L2297 657 L2298 658 L2315 659 L2316 660 L2353 660 L2354 659 L2362 659 L2363 658 L2368 658 L2369 657 L2373 657 L2378 655 L2383 655 L2389 652 L2395 651 L2403 647 L2405 647 L2419 640 L2432 631 L2438 625 L2439 625 L2454 609 L2462 597 L2470 581 L2471 575 L2474 567 L2474 564 L2475 563 L2475 557 L2476 556 L2476 526 L2475 525 L2475 518 L2474 517 L2473 510 L2472 509 L2469 498 L2458 477 L2451 469 L2451 468 L2436 453 L2435 453 L2422 442 L2418 440 L2409 433 L2404 431 L2394 424 L2379 416 L2377 414 L2372 412 L2356 401 L2343 394 L2323 380 L2308 364 L2303 355 L2303 353 L2301 349 L2301 343 L2300 342 L2301 331 L2302 330 L2303 324 L2309 313 L2321 302 L2333 296 L2343 294 L2344 293 L2348 293 L2349 292 L2378 292 L2379 293 L2385 293 L2390 295 L2394 295 L2395 296 L2406 298 L2414 302 L2419 303 L2439 313 L2441 315 L2443 315 L2448 319 L2452 319 L2453 317 L2453 252 L2450 248 L2442 244 L2440 244 L2436 241 L2434 241 L2426 237 L2418 235 L2415 233 L2405 231Z",
  },
];

const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
)}")`;

const EXIT_AT = 4700; // ms until the camera dives into the logo
const DONE_AT = 6100; // ms when the loader is removed

const fill = { position: "absolute", left: 0, right: 0 };

export default function AtribsLogoLoader({ onComplete }) {
  const reduce = useReducedMotion();
  const [exit, setExit] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setGone(true);
      onComplete?.();
      return;
    }
    const t1 = setTimeout(() => setExit(true), EXIT_AT);
    const t2 = setTimeout(() => {
      setGone(true);
      onComplete?.();
    }, DONE_AT);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduce]);

  if (gone || reduce) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        overflow: "hidden",
      }}
    >
      {/* ------------ dark screen, two halves ------------ */}
      <motion.div
        style={{ ...fill, top: 0, height: "50%", background: BG }}
        animate={{ y: exit ? "-100%" : "0%" }}
        transition={{ duration: 0.95, delay: exit ? 0.3 : 0, ease: SPLIT }}
      />
      <motion.div
        style={{ ...fill, bottom: 0, height: "50%", background: BG }}
        animate={{ y: exit ? "100%" : "0%" }}
        transition={{ duration: 0.95, delay: exit ? 0.3 : 0, ease: SPLIT }}
      />

      {/* soft light behind the logo */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(38% 26% at 50% 50%, rgba(13,68,87,0.5), transparent 70%), radial-gradient(18% 16% at 36% 48%, rgba(229,14,30,0.2), transparent 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: exit ? 0 : 1 }}
        transition={{ duration: exit ? 0.4 : 1.6, delay: exit ? 0 : 0.3 }}
      />

      {/* vignette sits under the logo so the logo colours stay exact */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.7) 100%)",
        }}
        animate={{ opacity: exit ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      />
      {/* ------------ the logo ------------ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          style={{
            width: "min(86vw, 1180px)",
            transformOrigin: `${(DIAMOND_CX / VB_W) * 100}% ${(DIAMOND_CY / VB_H) * 100}%`,
          }}
          initial={{ scale: 0.94, opacity: 1, filter: "blur(0px)" }}
          animate={
            exit
              ? { scale: 5, opacity: 0, filter: "blur(14px)" }
              : { scale: 1, opacity: 1, filter: "blur(0px)" }
          }
          transition={
            exit
              ? { duration: 1.05, ease: [0.7, 0, 0.84, 0] }
              : { duration: 5, ease: "linear" }
          }
        >
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              overflow: "visible",
            }}
          >
            <defs>
              <clipPath id="atribs-band">
                <rect x={BAND_X} y={BOX_Y} width={BAND_W} height={BOX_H} />
              </clipPath>
              <clipPath id="atribs-figure">
                <motion.rect
                  x="0"
                  width="1000"
                  initial={{ attrY: 830, height: 0 }}
                  animate={{ attrY: 120, height: 710 }}
                  transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
                />
              </clipPath>
              <clipPath id="atribs-smile">
                <motion.rect
                  x="250"
                  y="280"
                  height="150"
                  initial={{ width: 0 }}
                  animate={{ width: 260 }}
                  transition={{ duration: 0.5, delay: 1.6, ease: EASE }}
                />
              </clipPath>
              <linearGradient id="atribs-shine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="atribs-seam" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.12" stopColor="#fff" stopOpacity="1" />
                <stop offset="0.88" stopColor="#fff" stopOpacity="1" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <filter
                id="atribs-glow"
                x="-5%"
                y="-2000%"
                width="110%"
                height="4100%"
              >
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>

            {/* diamond: white fill fades in */}
            <motion.path
              d={DIAMOND}
              fill="#ffffff"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            />

            {/* diamond frame draws itself */}
            <motion.path
              d={DIAMOND}
              fill="none"
              stroke={TEAL}
              strokeWidth={DIAMOND_STROKE}
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
            {/* same frame, solid, so the closing corner is clean */}
            <motion.path
              d={DIAMOND}
              fill="none"
              stroke={TEAL}
              strokeWidth={DIAMOND_STROKE}
              strokeLinejoin="miter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.01, delay: 1.06 }}
            />

            {/* red figure sweeps up */}
            <g clipPath="url(#atribs-figure)">
              <path d={FIGURE} fill={RED} fillRule="evenodd" />
            </g>

            {/* smile draws on */}
            <g clipPath="url(#atribs-smile)">
              <path d={SMILE} fill={TEAL} />
            </g>

            {/* head drops in and bounces */}
            <motion.circle
              cx={HEAD.cx}
              r={HEAD.r}
              fill={RED}
              initial={{ cy: -360, opacity: 0 }}
              animate={{ cy: HEAD.cy, opacity: 1 }}
              transition={{
                cy: { type: "spring", stiffness: 110, damping: 9, delay: 1.25 },
                opacity: { duration: 0.15, delay: 1.25 },
              }}
            />

            {/* line of light along the wordmark */}
            <motion.rect
              x={RED_BOX.x}
              y={SEAM_Y - 12}
              width={BAND_W}
              height="24"
              fill="url(#atribs-seam)"
              filter="url(#atribs-glow)"
              style={{ transformOrigin: "0% 50%", transformBox: "fill-box" }}
              initial={{ scaleX: 0, opacity: 0.9 }}
              animate={{ scaleX: 1, opacity: [0.9, 0.9, 0] }}
              transition={{
                scaleX: { duration: 0.6, delay: 1.7, ease: EASE },
                opacity: { duration: 1.3, delay: 1.7, times: [0, 0.6, 1] },
              }}
            />
            <motion.rect
              x={RED_BOX.x}
              y={SEAM_Y - 2}
              width={BAND_W}
              height="4"
              fill="url(#atribs-seam)"
              style={{ transformOrigin: "0% 50%", transformBox: "fill-box" }}
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: [1, 1, 0] }}
              transition={{
                scaleX: { duration: 0.6, delay: 1.7, ease: EASE },
                opacity: { duration: 1.1, delay: 1.7, times: [0, 0.65, 1] },
              }}
            />

            {/* red and teal blocks open out of the line */}
            <motion.rect
              x={RED_BOX.x}
              y={BOX_Y}
              width={RED_BOX.w + 1}
              height={BOX_H}
              fill={RED}
              style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 2.0, ease: EASE }}
            />
            <motion.rect
              x={TEAL_BOX.x}
              y={BOX_Y}
              width={TEAL_BOX.w}
              height={BOX_H}
              fill={TEAL}
              style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 2.1, ease: EASE }}
            />

            {/* letters rise out of the blocks */}
            <g clipPath="url(#atribs-band)">
              {LETTERS.map((l, i) => (
                <motion.g
                  key={l.ch}
                  initial={{ y: 560 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 2.5 + i * 0.08,
                    ease: EASE,
                  }}
                >
                  <path d={l.d} fill="#ffffff" fillRule="evenodd" />
                </motion.g>
              ))}
            </g>

            {/* one streak of light across the wordmark */}
            <g clipPath="url(#atribs-band)">
              <g transform="skewX(-18)">
                <motion.rect
                  y={BOX_Y - 20}
                  width="300"
                  height={BOX_H + 40}
                  fill="url(#atribs-shine)"
                  initial={{ x: 700, opacity: 0 }}
                  animate={{ x: 3000, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 3.6,
                    ease: [0.45, 0, 0.55, 1],
                  }}
                />
              </g>
            </g>
          </svg>
        </motion.div>
      </div>

      {/* ------------ film grain ------------ */}
      <motion.div
        style={{
          position: "absolute",
          inset: "-20%",
          pointerEvents: "none",
          backgroundImage: GRAIN,
          backgroundSize: "220px 220px",
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: exit ? 0 : 0.07,
          x: [0, -37, 24, -12, 40, 0],
          y: [0, 22, -31, 38, -18, 0],
        }}
        transition={{
          opacity: { duration: 0.4 },
          x: { duration: 0.6, repeat: Infinity, ease: "linear" },
          y: { duration: 0.6, repeat: Infinity, ease: "linear" },
        }}
      />
    </div>
  );
}
