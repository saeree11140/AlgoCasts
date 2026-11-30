// --- Directions (Markdown)
// `packetSizes` เก็บขนาดของแพ็กเก็ตแต่ละชิ้นเป็นทศนิยมตั้งแต่ 1.01 ถึง 3.00 ไบต์ หาจำนวนเที่ยวน้อยที่สุดที่ใช้ส่งทุกแพ็กเก็ต
//
// ### กติกา
//
// แต่ละเที่ยวบรรทุกได้รวมไม่เกิน 3.00 ไบต์ แพ็กเก็ตหนึ่งชิ้นต้องส่งทั้งชิ้นในเที่ยวเดียว ถ้ารายการว่างให้คืน `0`
//
// ### ตัวอย่าง
//
// ```ts
// findMinimumTripsByTikRouter([1.01, 1.99, 2.5]) // 2
// findMinimumTripsByTikRouter([1.5, 3, 1.5]) // 2
// findMinimumTripsByTikRouter([1.01, 1.99, 1.99, 1.01]) // 2
// ```
//
// ตัวอย่างแรกส่งแพ็กเก็ตขนาด `1.01` กับ `1.99` ไบต์ในเที่ยวเดียวกัน และส่งแพ็กเก็ตขนาด `2.5` ไบต์อีกเที่ยว
//
// [TikRouter Delivers บน FastPrep](https://www.fastprep.io/problems/tiktok-find-minimum-trips-by-tik-router)

// At most two packets fit. If the heaviest can pair with the lightest, an
// optimal packing can use that pair. Otherwise the heaviest must go alone.
function findMinimumTripsByTikRouter(packetSizes: number[]): number {
  const capacity = 3;
  const sizes = [...packetSizes].sort((a, b) => a - b);
  let lightest = 0;
  let heaviest = sizes.length - 1;
  let trips = 0;

  while (lightest <= heaviest) {
    // Compare against the remaining capacity to avoid rounding a sum down.
    if (lightest < heaviest && sizes[lightest] <= capacity - sizes[heaviest]) {
      lightest++;
    }
    heaviest--;
    trips++;
  }

  return trips;
}

export = findMinimumTripsByTikRouter;
