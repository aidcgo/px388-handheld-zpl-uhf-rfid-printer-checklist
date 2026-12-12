# PX-388 handheld label and UHF acceptance checklist

AIDC GO Team

Can the receiving system account for every physical label after an interrupted job? Run the same anonymized carton through your existing handheld plus belt printer and through the all-in-one sample. Count how many devices need charging, which connection the application recovers, how many labels emerge and how many host records commit. Retain the command bytes and independently measured results for each setup.

Use the [handheld and belt-printer TCO guide](https://www.aidcgo.com/resources/all-in-one-handheld-printer-vs-pda-plus-bluetooth-printer-tco/) to compare the same jobs on both setups. Record time spent changing rolls, restoring a connection and reconciling reprints.

## Fit the roll and the image

| Selected head | Stock including liner | Maximum image | Full-width raster at 8 dots/mm |
| --- | --- | --- | --- |
| 2 inch | 30–58 mm | 48 mm | 384 dots |
| 4 inch | 50–118 mm | 108 mm | 864 dots |

Both heads are direct thermal, nominally 203 dpi. Measure a full roll: outside diameter at most 60 mm, core inside diameter 25.4 mm, thickness 50–180 μm. Gap, centred black-mark and compatible thermal RFID stock have different registration requirements. A 54 mm web fits either stock range. A 52 mm image on that web needs 416 dots before allowing for any additional margins and exceeds the narrow head. Include quiet zones in the artwork width and measure the output after feeding near the start and the end of the roll.

![Print media and battery configuration](assets/media-power.svg)

## Reproduce the command stream

Capture one synthetic production-format job in each language the application actually emits. Keep the original bytes, template revision, character encoding, quantity and head selection. For ZPL, compare the width in dots and the last field position. For CPCL, check page height against the final baseline. For TSPL, confirm units, direction, gap or mark and print origin. Include an absent stored graphic, a long field and a leading zero. Decode the resulting symbol using the downstream scanner and compare it as text. A passing sample on one language says nothing about an untested template.

## Bind EPC to a single applied label

The encoder is optional. Specify ISO 18000-6C / EPC C1G2 and the approved destination build, 865–868 MHz **or** 902–928 MHz. With one isolated test tag, keep the expected barcode and EPC as separate fields in the fixture. Independently decode the print and read the applied tag with a second reader away from the remaining roll. Retain EPC length and leading zeros. Introduce a neighbouring test tag as a negative control. Multiple responses, a missing read or an unaccounted reprint puts the job on hold.

![Scan, print and optional tag verification sequence](assets/workflow.svg)

## Interrupt one job at a time

Charge a spare compatible pack. The published pack is 10.8 V, 3,000 mAh, 32.4 Wh and hot-swappable. Use the supplied exchange procedure at three points: queued, label feeding and host acknowledgement outstanding. Count physical outputs, record the application job identity after exchange and compare the number of host commits. Agree the allowable interruption with operations before the trial.

For roaming, cross between two configured access points with a uniquely identified job in flight. Repeat for the required 2.4 or 5 GHz profile. Save the device handover time, first successful application acknowledgement and count of duplicates. The published radio designation is Wi-Fi 6E; the listed bands are 2.4 and 5 GHz. Obtain written build-specific confirmation for 6 GHz. Likewise keep cellular service, ingress rating, automatic peeling, market documents, swap duration and software recovery open until evidenced on the quoted build. A drawing identifies the cover and release button; it cannot qualify a peeling workflow.

## Run the offline checks

Use Node.js 20 or later. No dependencies or network access are needed for these commands.

```sh
node --test
node layout.mjs 2 54 48
node layout.mjs 4 54 52
```

The arguments are the selected head in inches, stock width and total image width in millimetres. Exit code 2 means the supplied dimensions fail the nominal envelope. A pass only admits the layout to the physical trial. Copy [the bench checklist](checklist.csv), enter observed evidence against each applicable row and retain the disposition for blocked jobs. The supplied rows are unrun.

## Drawing and build references

[![PX-388 component locations and nominal 185 × 85 × 137 mm enclosure](assets/px-388-components-enclosure.webp)](assets/px-388-components-enclosure.svg)

Use the [product specification](https://www.aidcgo.com/product/aidcgo-px-388/) for head and power options and the [drawing on the product page](https://www.aidcgo.com/product/aidcgo-px-388/#engineering-drawings-title) to identify external features. The [all-in-one workflow](https://www.aidcgo.com/solutions/all-in-one-handheld-label-uhf-rfid-printer/) explains the device choice. The [template and EPC guide](https://www.aidcgo.com/resources/handheld-zpl-tspl-cpcl-uhf-rfid-label-printer-selection/) provides the detailed test sequence. Attach the [four-page technical reference (PDF)](https://www.aidcgo.com/wp-content/themes/aidcgo-blocks/assets/datasheets/aidcgo-px-388-detailed-technical-reference-en.pdf) to the sample record and identify the tested build. The artwork hashes in [assets.json](assets.json) identify the source copies. These materials describe proposed bench procedures; hardware outcomes must be measured on your own sample.

## Watch the peeler build

Follow the [32-second PX-388 setup video](https://www.aidcgo.com/product/aidcgo-px-388/#px388-setup-video) to see the battery latch, roll loading and label detection. The [same demonstration in the workflow acceptance guide](https://www.aidcgo.com/solutions/all-in-one-handheld-label-uhf-rfid-printer/#px388-setup-video) puts the dispensing check alongside the other sample tests.

Use the [peeler and tear-off comparison](https://www.aidcgo.com/resources/handheld-peeler-label-detection-vs-tear-off-warehouse/) to check when the next label feeds. For a roll change, use the [head width and dot-count guide](https://www.aidcgo.com/resources/two-inch-vs-four-inch-handheld-thermal-label-printer-sizing/) to check the artwork before loading stock.

## Workflow checks

- For [retail markdowns](https://www.aidcgo.com/solutions/retail-price-markdown-handheld-label-printer/), check whether the instruction applies to the shelf or to one marked-down pack before printing a label.
- For [replacement apparel hangtags](https://www.aidcgo.com/solutions/apparel-uhf-rfid-hangtag-handheld-encoding/), read the finished tag away from loose stock and compare its EPC with the value authorized for that item.
- For [3PL receiving and returns](https://www.aidcgo.com/solutions/3pl-warehouse-carton-relabeling-handheld-printer/), trace a replacement carton label back to its original identifier and check that the host recorded the relabeling once.

## Español (Latinoamérica)

- [Cambio de cliente en el andén: conciliar la caja con la etiqueta nueva](https://www.aidcgo.com/es/resources/reetiquetado-cajas-3pl-cambio-cliente-anden/)
- [Rebajas por caducidad: verificar lote y etiqueta en el anaquel](https://www.aidcgo.com/es/resources/etiquetas-anaquel-rebajas-caducidad-verificacion-tienda/)
- [Etiquetas de dos y cuatro pulgadas: comprobar el margen del último código](https://www.aidcgo.com/es/resources/impresora-etiquetas-dos-cuatro-pulgadas-validar-formato/)

## Português (Brasil)

- [Impressão no coletor ou na cintura: conferir o destino após a troca de turno](https://www.aidcgo.com/pt-br/resources/coletor-com-impressora-etiqueta-ou-impressora-de-cintura/)
- [Vestuário: gravar a etiqueta substituta e reler o EPC com outro leitor](https://www.aidcgo.com/pt-br/resources/gravacao-epc-etiqueta-vestuario-releitura-independente/)

## Deutsch (DACH) · Druckaufträge und Ersatzetiketten am PX-388

Use the same sample job for the shift handover and the print check. For EPC encoding, first confirm the regional UHF option and tag compatibility.

- [Schichtwechsel mit integriertem Drucker und mit Gürteldrucker vergleichen](https://www.aidcgo.com/de/resources/mde-geraet-etikettendrucker-schichtwechsel/)
- [Neuen EPC auf das Ersatzetikett schreiben und unabhängig gegenlesen](https://www.aidcgo.com/de/resources/rfid-etiketten-epc-schreiben-gegenlesen/)
- [ZPL auf zwei oder vier Zoll drucken und die Ruhezone am letzten Barcode messen](https://www.aidcgo.com/de/resources/etikettendrucker-druckbreite-zpl-rand-pruefen/)
