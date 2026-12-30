# PackDelta

**A cheaper box can cost more per portion.** Compare two package sizes offline, then check what the difference means for a month of orders.

[Open the calculator](https://dante9k.github.io/packdelta/#en) · [中文比价](https://dante9k.github.io/packdelta/#zh) · [Download the standalone page](https://github.com/Dante9k/packdelta/releases/latest/download/packdelta.html)

|  | Old carton | New carton |
| --- | ---: | ---: |
| Paid per carton | 120 | 114 |
| Bags | 12 × 500 g | 10 × 500 g |
| Cost per kg | 20.00 | 22.80 |

The box price drops 5%. The unit price rises 14%. If you buy 20 new boxes per month, the same 100 kg now costs 280 more. These numbers are fictional.

## Use it

1. Choose the currency for this comparison. It labels prices only.
2. Enter the total paid per carton including comparable fees. Enter the number of items and the net quantity per item. For single packs, use one item.
3. Set the monthly number of **new** boxes. Add the result to the comparison list. Saving an existing name updates that row.
4. Export CSV before refreshing, or print to PDF. For local use, open the downloaded HTML file in a browser. No installation or network is required.

Weight converts to kilograms, liquid volume to litres, and pieces stay separate. Ounces mean weight. The calculator compares equal consumption, excluding whole-box rounding, spoilage and differences in quality. Use the same currency and tax basis for both entries.

## For kitchens, shops and homes

[Compare two deliveries](https://dante9k.github.io/packdelta/freight.html#en) · [对比含运费的到店成本](https://dante9k.github.io/packdelta/freight.html#zh)

If the supplier changes item codes, first match the same product and grade yourself. Enter both case sizes, the goods subtotal of each invoice and its freight charge. The tool estimates delivery cost by the item's share of total goods value. An earlier case at 120 for 6 kg with 2% freight costs 20.40/kg delivered. A replacement at 114 for 5 kg with 5% freight costs 23.94/kg. At 100 kg a month, 280 of the increase comes from goods and 74 from freight. The sample figures are fictional. The fee allocation is a comparison assumption. Use your own billed amounts where charges are item-specific.

新旧货号由使用者核对。输入两次包装规格、整单货款和运费，按货值占比分摊费用。例中每月等量使用 100 公斤，货价变化带来 280 的差额，运费变化另加 74。此处仅用虚构数据演示。页面可单独下载为 HTML，填写后可打印。请勿公开真实发票。

Try the pasta, oats and guest soap examples. To request support for a supplier's pack format, [open an issue with a fictional row](https://github.com/Dante9k/packdelta/issues/new). Issues are public. Leave out invoices, account details, customer names and contact details.

## 中文

一箱从 12 袋减为 10 袋，箱价从 120 降到 114，每袋仍为 500 克。按相同重量比较，单价上涨 14%。每月用 100 公斤时，多花 280。可添加多个品项、更新同名行、导出 CSV、打印或存成 PDF。网页在本机计算，刷新即清空，请及时导出。

## Verification

Run `node test.cjs` with Node.js 18 or later. No installation steps or hosted APIs are needed.
Run `node test-freight.cjs` to check conversions, cost components and the two delivery examples.

All rights reserved. You may download the public HTML file and run it unmodified for your own comparisons. No permission to redistribute or resell the software is granted.
