"use client";

import { useDesign } from "@/components/DesignProvider";
import IntroTypeOne from "@/components/IntroTypeOne";
import IntroTypeTwo from "@/components/IntroTypeTwo";
import IntroTypeThree from "@/components/IntroTypeThree";
import IntroTypeFour from "@/components/IntroTypeFour";
import IntroTypeFive from "@/components/IntroTypeFive";

// 전체 디자인 선택을 따르며, 같은 타입을 다시 누르면 인트로를 재생합니다.
export default function IntroHero({
  typeOne = {},
  typeTwo = {},
  typeThree = {},
  typeFour = {},
  typeFive = {},
}) {
  const TYPES = [
    { id: 1, label: "TYPE 1", Component: IntroTypeOne, props: typeOne },
    { id: 2, label: "TYPE 2", Component: IntroTypeTwo, props: typeTwo },
    { id: 3, label: "TYPE 3", Component: IntroTypeThree, props: typeThree },
    { id: 4, label: "TYPE 4", Component: IntroTypeFour, props: typeFour },
    { id: 5, label: "TYPE 5", Component: IntroTypeFive, props: typeFive },
  ];

  const { type, runId } = useDesign();

  const active = TYPES.find((t) => t.id === type) || TYPES[0];
  const Active = active.Component;

  return (
    <div className="intro-stage">
      <Active key={`t${active.id}-${runId}`} {...active.props} />
    </div>
  );
}
