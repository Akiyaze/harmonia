import React, { useState, createContext, useContext } from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "./svg-xm3d19gdof";
import type { RequestListItem } from '../../lib/types';

type SampleContextType = {
  items: RequestListItem[];
  updateCount: (id: string, newCount: number) => void;
  removeItem: (id: string) => void;
};

const SampleContext = createContext<SampleContextType | null>(null);

function useSampleContext() {
  const ctx = useContext(SampleContext);
  if (!ctx) throw new Error("Missing SampleContext");
  return ctx;
}
import imgImage7 from "./17caac3a5c3fbde7a306839a315a012d42b50dee.png";
import imgLotusRoot from "./d61b21713cd1441417f0ff9a412e30b331768d09.png";
import imgPepperyBraisedPorkEar from "./0b03dfd18cfd94f75d68b84dece7027bd56f5a3a.png";
import imgGlobalBuyerProfile from "./74f71b26c7887ef3ebcb263a78dc7f5504794003.png";

function Margin() {
  return (
    <div className="h-[22px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
        <g id="Margin">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Exhibition</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[47.8px] top-1/2" data-name="Link">
      <Margin />
      <Container />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Margin">
          <path d={svgPaths.p2889b5c0} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Category</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] items-center justify-center relative" data-name="Link">
      <Margin1 />
      <Container1 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 24">
        <g id="Margin">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #B45309)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Request</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[223.05px] top-1/2" data-name="Link">
      <Margin2 />
      <Container2 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Margin">
          <path d={svgPaths.p12995800} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Pass</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[310.67px] top-1/2" data-name="Link">
      <Margin3 />
      <Container3 />
    </div>
  );
}

function BottomNavBarMobile() {
  return (
    null
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[36px] tracking-[-0.9px] w-full">
        <p className="leading-[40px]">Sample Application List</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[18px] w-full">
        <p className="leading-[29.25px]">You have selected the following high-quality ingredient samples. Please confirm the list is correct before proceeding to fill out the exhibition pass and shipping application form.</p>
      </div>
    </div>
  );
}

function HeaderProgress() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Header & Progress">
      <Heading />
      <Container4 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[12px] relative shrink-0 w-[10.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full mx-[27px] my-[0px]" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 12">
        <g id="Container">
          <path d={svgPaths.p1f470780} fill="var(--fill-0, #BA1A1A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex items-center left-[286px] top-[5px]" data-name="Button">
      <Container7 />
    </div>
  );
}

function Container6() {
  const { items } = useSampleContext();
  const totalCount = items.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] left-0 not-italic text-[#564338] text-[14px] top-[11px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Selected Samples ({totalCount})</p>
      </div>
      <Button />
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container6 />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#efeeeb] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Background">
      <div className="h-[136px] relative rounded-[8px] shrink-0 w-full" data-name="image 7">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
          <img alt="" className="absolute h-[135.56%] left-[0.04%] max-w-none top-[-8.97%] w-full" src={imgImage7} />
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#f4f3f1] content-stretch flex items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Featured Highlights</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Background1 />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] whitespace-nowrap">
        <p className="leading-[28px]">Braised Beef Shank in Sauce</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p34536fc0} fill="var(--fill-0, #564338)" fillOpacity="0.5" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative shrink-0" data-name="Button">
      <Container11 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Button1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.625px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[22.75px]">Handcrafted and suitable for long slow cooking, the meat is tender and rich in collagen.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[12px] tracking-[0.6px] whitespace-nowrap">
        <p className="leading-[16px] italic">Specification: 500g/portion</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[1.333px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 1.33333">
        <g id="Container">
          <path d={svgPaths.p2d612680} fill="var(--fill-0, #564338)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform" data-name="Button">
      <Container15 />
    </div>
  );
}

function Container16({ count }: { count: number }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">{count}</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p1e40bff0} fill="var(--fill-0, #564338)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform" data-name="Button">
      <Container17 />
    </div>
  );
}

function Background2() {
  const { items, updateCount, removeItem } = useSampleContext();
  const item = items.find(i => i.id === "item1");
  if (!item) return null;

  const count = item.count;

  const handleDecrease = () => {
    if (count === 1) {
      removeItem("item1");
    } else {
      updateCount("item1", count - 1);
    }
  };

  const handleIncrease = () => {
    updateCount("item1", count + 1);
  };

  return (
    <div className="bg-[#f4f3f1] content-stretch flex gap-[12px] items-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Background">
      <Button2 onClick={handleDecrease} />
      <Container16 count={count} />
      <Button3 onClick={handleIncrease} />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[9.1px] relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Background2 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[6.9px] items-start relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Item() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Item 1">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center p-[16px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.02px_0] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(221,193,179,0.2)]" data-name="Item 1:shadow" />
          <Background />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function PepperyBraisedPorkEar() {
  return (
    <div className="absolute inset-[-47.53px_-14px_-0.47px_0] rounded-[8px]" data-name="Peppery Braised Pork Ear">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[135.56%] left-0 max-w-none top-[-17.78%] w-full" src={imgPepperyBraisedPorkEar} />
      </div>
    </div>
  );
}

function LotusRoot() {
  return (
    <div className="flex-[1_0_0] min-h-px mix-blend-multiply opacity-90 overflow-clip relative w-full" data-name="lotus root">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[242.19%] left-0 max-w-none top-[-71.09%] w-full" src={imgLotusRoot} />
      </div>
      <PepperyBraisedPorkEar />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#efeeeb] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Background">
      <LotusRoot />
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#f4f3f1] content-stretch flex items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Organic Origin</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <Background4 />
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[20px] whitespace-nowrap">
        <p className="leading-[28px]">Peppery Marinated Pig Ears</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p34536fc0} fill="var(--fill-0, #564338)" fillOpacity="0.5" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative shrink-0" data-name="Button">
      <Container21 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container20 />
      <Button4 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.625px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[22.75px]">Picked and air-freighted on the same day, they have a crisp and sweet taste, suitable for cold dishes or stir-frying.</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[12px] tracking-[0.6px] whitespace-nowrap">
        <p className="leading-[16px]">Specification: 600g/portion</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[1.333px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 1.33333">
        <g id="Container">
          <path d={svgPaths.p2d612680} fill="var(--fill-0, #564338)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform" data-name="Button">
      <Container25 />
    </div>
  );
}

function Container26({ count }: { count: number }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">{count}</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p1e40bff0} fill="var(--fill-0, #564338)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform" data-name="Button">
      <Container27 />
    </div>
  );
}

function Background5() {
  const { items, updateCount, removeItem } = useSampleContext();
  const item = items.find(i => i.id === "item2");
  if (!item) return null;

  const count = item.count;

  const handleDecrease = () => {
    if (count === 1) {
      removeItem("item2");
    } else {
      updateCount("item2", count - 1);
    }
  };

  const handleIncrease = () => {
    updateCount("item2", count + 1);
  };

  return (
    <div className="bg-[#f4f3f1] content-stretch flex gap-[12px] items-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Background">
      <Button5 onClick={handleDecrease} />
      <Container26 count={count} />
      <Button6 onClick={handleIncrease} />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[9.1px] relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Background5 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[6.9px] items-start relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Item1() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Item 2">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center p-[16px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.02px_0] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" data-name="Item 2:shadow" />
          <Background3 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function DynamicItem({ item }: { item: any }) {
  const { updateCount, removeItem } = useSampleContext();
  
  const handleDecrease = () => {
    if (item.count === 1) {
      removeItem(item.id);
    } else {
      updateCount(item.id, item.count - 1);
    }
  };

  const handleIncrease = () => {
    updateCount(item.id, item.count + 1);
  };

  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full mb-[24px]">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center p-[16px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.02px_0] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(221,193,179,0.2)]" />
          
          <div className="bg-[#efeeeb] content-stretch flex flex-col h-[128px] items-start justify-center overflow-clip relative rounded-[8px] shrink-0 w-full">
            <div className="h-[136px] relative rounded-[8px] shrink-0 w-full flex items-center justify-center">
              <img alt={item.name} className="h-full w-full object-cover" src={item.image} />
            </div>
          </div>

          <div className="content-stretch flex flex-col gap-[6.9px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                <div className="bg-[#f4f3f1] content-stretch flex items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0">
                  <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                    <p className="leading-[15px]">Selected Sample</p>
                  </div>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px]">
                  <p className="leading-[28px] whitespace-normal break-words max-w-[200px]">{item.name}</p>
                </div>
              </div>
              
              <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative shrink-0">
                <div className="relative shrink-0 size-[11.667px]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                    <path d={svgPaths.p34536fc0} fill="var(--fill-0, #564338)" fillOpacity="0.5" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="content-stretch flex flex-col items-start pb-[0.625px] relative shrink-0 w-full">
              <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
                <p className="leading-[22.75px]">{item.desc || "High-quality selected ingredient."}</p>
              </div>
            </div>

            <div className="content-stretch flex items-center justify-between pt-[9.1px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[12px] tracking-[0.6px] whitespace-nowrap">
                  <p className="leading-[16px] italic">Specification: Standard</p>
                </div>
              </div>

              <div className="bg-[#f4f3f1] content-stretch flex gap-[12px] items-center px-[12px] py-[4px] relative rounded-[12px] shrink-0">
                <div onClick={handleDecrease} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform">
                  <div className="h-[1.333px] relative shrink-0 w-[9.333px]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 1.33333">
                      <path d={svgPaths.p2d612680} fill="var(--fill-0, #564338)" />
                    </svg>
                  </div>
                </div>
                
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-[16px]">
                  <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[14px] text-center whitespace-nowrap">
                    <p className="leading-[20px]">{item.count}</p>
                  </div>
                </div>
                
                <div onClick={handleIncrease} className="content-stretch flex flex-col items-center justify-center relative shrink-0 cursor-pointer active:scale-95 transition-transform">
                  <div className="relative shrink-0 size-[9.333px]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
                      <path d={svgPaths.p1e40bff0} fill="var(--fill-0, #564338)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartItemsAreaBentoIshAsymmetricalLayout() {
  const { items } = useSampleContext();

  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Cart Items Area (Bento-ish asymmetrical layout)">
      <div className="w-full mb-[24px]">
        <Margin4 />
      </div>
      <AnimatePresence mode="sync">
        {items.map((item: any) => (
          <motion.div
            layout
            key={item.id}
            initial={{ opacity: 1, x: 0, scale: 1, height: "auto" }}
            exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="w-full overflow-hidden"
          >
            <DynamicItem item={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[24px] w-full">
        <p className="leading-[32px]">Application Summary</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Total Samples</p>
      </div>
    </div>
  );
}

function Container30() {
  const { items } = useSampleContext();
  const totalCount = items.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[20px] whitespace-nowrap">
        <p className="leading-[28px]">{totalCount} items</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[16px] relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Estimated Cost</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[113px]" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a64b06] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">On-site inquiry</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] w-full">
          <p className="leading-[19.5px]">Click to continue filling in your company information and delivery address to obtain the complete exhibition pass and sample reservation code.</p>
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1a406200} fill="var(--fill-0, #FFF1EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="relative rounded-[2px] shadow-[0px_12px_40px_0px_rgba(180,83,9,0.2)] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(43.1524deg, rgb(144, 63, 0) 0%, rgb(180, 83, 9) 100%)" }} data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[24px] py-[20px] relative size-full">
          <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fff1eb] text-[14px] text-center tracking-[1.4px] uppercase whitespace-nowrap">
            <p className="leading-[20px]">{`Continue `}</p>
          </div>
          <Container35 />
        </div>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative rounded-[2px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[24px] py-[16px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[2px] shadow-[0px_0px_0px_1px_rgba(221,193,179,0.2)]" data-name="Button:shadow" />
          <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] text-center tracking-[1.4px] uppercase whitespace-nowrap">
            <p className="leading-[20px]">Continue Selecting Samples</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[49px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(221,193,179,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <Container34 />
      <Button7 />
      <div className="absolute bg-[rgba(144,63,0,0.4)] h-px left-0 top-[17px] w-[48px]" data-name="Abstract purely decorative subtle element replacing strict lines" />
      <Button8 />
    </div>
  );
}

function SummaryActionsPanel() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Summary & Actions Panel">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative size-full">
        <Heading1 />
        <Container28 />
        <Container31 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start relative shrink-0 w-full" data-name="Container">
      <CartItemsAreaBentoIshAsymmetricalLayout />
      <SummaryActionsPanel />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[64px] items-start left-0 max-w-[1024px] pb-[54.25px] pt-[40px] px-[24px] right-0 top-[64px]" data-name="Main">
      <HeaderProgress />
      <Container5 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[12px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 12">
        <g id="Container">
          <path d={svgPaths.p2bce57c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-[40px]" data-name="Button">
      <Container36 />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button9 />
        </div>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Alibaba_PuHuiTi:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[1px] whitespace-nowrap">
        <p className="leading-[28px]">HARMONIA</p>
      </div>
    </div>
  );
}

function GlobalBuyerProfile() {
  return (
    <div className="relative shrink-0 size-[46.316px]" data-name="Global Buyer Profile">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[2.5%] max-w-none size-[95%] top-[2.5%]" src={imgGlobalBuyerProfile} />
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] size-[40px]" data-name="Background">
      <GlobalBuyerProfile />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background6 />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[#903f00] content-stretch flex h-[64px] items-center justify-between left-0 pl-[25px] pr-[25.02px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <ButtonCssTransform />
      <Container37 />
      <BackgroundCssTransform />
    </div>
  );
}

function Margin5() {
  return (
    <div className="h-[22px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
        <g id="Margin">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">theme</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[48px] top-1/2" data-name="Link">
      <Margin5 />
      <Container38 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="h-[16.364px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16.3636">
        <g id="Margin">
          <path d={svgPaths.p2889b5c0} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col h-[17.273px] items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] h-[17.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase w-[34.545px]">
        <p className="leading-[17px]">SORT</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] h-[33.636px] items-center justify-center relative" data-name="Link">
      <Margin6 />
      <Container39 />
    </div>
  );
}

function Margin7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 24">
        <g id="Margin">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #B45309)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">REQUEST</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[220px] top-[calc(50%-1px)]" data-name="Link">
      <Margin7 />
      <Container40 />
    </div>
  );
}

function Margin8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Margin">
          <path d={svgPaths.p12995800} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">ME</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[322px] top-[calc(50%-1px)]" data-name="Link">
      <Margin8 />
      <Container41 />
    </div>
  );
}

function BottomNavBarMobile1() {
  return (
    <div className="absolute backdrop-blur-[8px] bg-[rgba(250,249,246,0.9)] border-[rgba(180,83,9,0.1)] border-solid border-t h-[80px] left-0 shadow-[0px_-4px_20px_0px_rgba(86,67,56,0.05)] top-[2000px] w-[390px]" data-name="BottomNavBar (Mobile)">
      <Link4 />
      <div className="-translate-y-1/2 absolute flex h-[37px] items-center justify-center left-[135px] top-[calc(50%+1px)] w-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <Link5 />
        </div>
      </div>
      <Link6 />
      <Link7 />
    </div>
  );
}

import { useRequestList } from '../../lib/RequestListContext';

export default function Component() {
  const { items, updateCount, removeItem } = useRequestList();

  return (
    <SampleContext.Provider value={{ items, updateCount, removeItem }}>
      <div className="relative size-full min-h-screen" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="样本申请清单">
        <BottomNavBarMobile />
        <Main />
        <HeaderTopAppBar />
        <BottomNavBarMobile1 />
      </div>
    </SampleContext.Provider>
  );
}